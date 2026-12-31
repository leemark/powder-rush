import * as THREE from 'three';
import { OPENING } from './regions.js';
import { MEGA_GRADE, trackPoint } from './mega.js';
import { paint } from './geometry.js';
import { bannerTexture, cullPipes, lampMaterial, laneSigns } from './pipe-park.js';
import { junctionSigns } from './junction.js';
import { BAY, railPoint } from './gap-rails.js';
import { guideRail } from './rail-park.js';
import { SoftwareRenderer } from './software.js';
import { Haze, illuminate, snowShader, parkShader } from './light.js';
import { Weather } from './weather.js';
import { SunShadow } from './shadow.js';
import { Rider } from './rider.js';
import { snow } from './loose-board.js';
import { buildSection, finishSign, snowSurface, SECTION } from './scenery.js';
import { Collectibles, Spray, contactShadow, TipTrails } from './effects.js';
import { clamp, damp, mix, ease as smooth, rampHeight, PIPE } from './course.js';

const focus=new THREE.Vector3();
const separation=new THREE.Vector3();
function fallFocus(r) {
  const f=r.fall;
  focus.copy(f.centroid).applyQuaternion(f.surface);
  focus.x+=r.course.center(r.s)+r.x;
  focus.y+=r.course.slope(r.s)+r.h;
  focus.z-=r.s;
  return focus;
}

// Give the flying board room for its first arc. Once it skips away,
// ease back in on the rider, even if the deck is still moving.
function frameBoard(r,aim) {
  const f=r.fall;
  if(!f.loose || f.age>=2.4)return 0;
  const follow=smooth(clamp((2.4-f.age)/1.05,0,1))*smooth(clamp(f.age/.28,0,1));
  separation.subVectors(f.loose.position,aim).clampLength(0,5.8);
  // On a nearly vertical wall the rider can already be several metres
  // below the rim while the deck is still rising above the rail.
  aim.addScaledVector(separation,(r.pipe?.145:.34)*follow);
  return separation.length()*.54*follow;
}

// Catch a ridge between the lens and the rider too. Checking only the
// height at the camera misses the lip of a bank on a wide orbit.
function clearSight(c,eye,target) {
  for(let i=12;i>0;i--){
    const t=i/12,s=-mix(target.z,eye.z,t);
    const x=mix(target.x,eye.x,t)-c.center(s);
    const floor=c.floor(x,s);
    eye.y=Math.max(eye.y,target.y+(floor+.1-target.y)/t+.95);
  }
}

// Fade the far edges into the active panorama. The shared uniforms
// follow course switches without rebuilding materials or shaders.
function parkSky(materials,m){
  const {size,horizon,key:light}=m;
  for(const material of Object.values(materials).flat()){
    // The cliff and snow both use a map and vertex colours. Three
    // must still compile their different sampling paths separately.
    const cliff=material===materials.cliff;
    const kind=material===materials.piste?'snow':material===materials.static?'surfaces':
      cliff?'granite':material.userData.lamp?'lamps':'sky';
    material.customProgramCacheKey=()=>'park '+kind;
    material.onBeforeCompile=shader=>{
      if(material===materials.piste)snowShader(shader,light);
      if(material===materials.static)parkShader(shader,light);
      shader.uniforms.parkSky=m.skyMap;
      shader.uniforms.parkUV=m.skyUV;
      shader.uniforms.parkSize={value:size};
      shader.uniforms.horizon={value:horizon};
      const fogDepth=cliff?'varying float belowSnow;':'';
      shader.vertexShader=fogDepth+'varying vec3 parkView;\n'+shader.vertexShader.replace(
        '#include <project_vertex>',`#include <project_vertex>
          parkView=mvPosition.xyz;
          ${cliff?`vec3 crag=(modelMatrix*vec4(transformed,1.)).xyz;
          belowSnow=-crag.y-crag.z*(${MEGA_GRADE});`:''}
        `);
      // An additive lamp must go dark with its support. Blending its
      // RGB to the sky would leave bright spots in the distance.
      if(material.userData.lamp){
        shader.fragmentShader='varying vec3 parkView;\n'+shader.fragmentShader.replace(
          '#include <fog_fragment>','gl_FragColor.a*=1.-smoothstep(52.,100.,length(parkView));');
        return;
      }
      shader.fragmentShader=fogDepth+`varying vec3 parkView;
        uniform sampler2D parkSky;
        uniform mat3 parkUV;
        uniform vec2 parkSize;
        uniform vec2 horizon;
      `+shader.fragmentShader.replace('#include <fog_fragment>',`#include <fog_fragment>
        float fade=smoothstep(horizon.x,horizon.y,length(parkView));
        ${cliff?'fade=max(fade,smoothstep(3.,64.,belowSnow));':''}
        if (fade > 0.) {
          vec2 skyUV=(parkUV*vec3(gl_FragCoord.xy/parkSize,1.)).xy;
          vec3 backdrop=linearToOutputTexel(texture2D(parkSky,skyUV)).rgb;
          gl_FragColor.rgb=mix(gl_FragColor.rgb,backdrop,fade);
        }
      `);
    };
  }
}

export class Mountain {
  constructor(canvas,settings,media) {
    this.settings=settings;
    this.media=media;
    this.canvas=canvas;
    const test=document.createElement('canvas');
    const probe=test.getContext('webgl2',{powerPreference:'high-performance'});
    const ext=probe?.getExtension('WEBGL_debug_renderer_info');
    this.software=!probe || !!(ext && /swiftshader|llvmpipe|software renderer/i.test(probe.getParameter(ext.UNMASKED_RENDERER_WEBGL)));
    probe?.getExtension('WEBGL_lose_context')?.loseContext();
    if(this.software) this.renderer=new SoftwareRenderer(canvas);
    else this.renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
    this.camera=new THREE.PerspectiveCamera(60,1,.06,265);
    this.aim=new THREE.Vector3();
    this.scene=new THREE.Scene();
    this.materials={
      lamps:lampMaterial(),
      banner:new THREE.MeshBasicMaterial({map:bannerTexture(),side:THREE.DoubleSide}),
      cliff:new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}),
      static:new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}),
      piste:new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,map:snowSurface()}),
      shade:new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,transparent:true,depthWrite:false,opacity:.53}),
      pines:new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,alphaTest:.39}),
      sign:new THREE.MeshBasicMaterial({map:finishSign(),side:THREE.DoubleSide}),
    };
    // Software texture filtering accounts for how much ground each
    // map covers. A single cliff spans several stands of trees.
    this.materials.static.userData.mipScale=1;
    this.materials.static.userData.finishes=true;
    this.materials.shade.forceSinglePass=true;
    this.materials.shade.userData.mask=true;
    this.materials.pines.userData.mipScale=1;
    this.materials.cliff.userData.mipScale=4;
    this.materials.details=this.materials.pines.clone();
    this.materials.crowd=this.materials.pines.clone();
    this.ambient=new THREE.HemisphereLight('#fffaf1','#bccaf7',1.9);
    this.key=new THREE.DirectionalLight('#fff2d0',2.2);
    this.back=new THREE.DirectionalLight('#d1f4ff',.89);
    this.back.position.set(-4,3,-3);
    this.scene.add(this.ambient,this.key,this.back);
    this.sections=new Map();
    this.backgrounds=new Map();
    this.rider=new Rider(this.scene);
    // The CPU path keeps the glow already in the sky photograph.
    if(!this.software)this.haze=new Haze(this.scene);
    this.sunShadow=new SunShadow(this.scene);
    this.shadow=contactShadow(this.scene);
    this.boardShadow=this.shadow.clone();
    this.boardShadow.material=this.shadow.material.clone();
    this.boardShadow.visible=false;
    this.grindShadow=this.shadow.clone();
    this.grindShadow.material=this.shadow.material.clone();
    this.grindShadow.visible=false;
    this.scene.add(this.boardShadow,this.grindShadow);
    this.collect=new Collectibles(this.scene,this.materials.static);
    this.spray=new Spray(this.scene);
    this.trails=new TipTrails(this.scene);
    this.maxWidth=this.software?1190:1920;
    this.limit=this.maxWidth;
    this.count=0;this.average=0;this.smoothRuns=0;
    this.cameraState={};
    this.size=new THREE.Vector2();
    this.horizon=new THREE.Vector2(105,171);
    this.skyMap={value:null};
    this.skyUV={value:null};
    if(!this.software)parkSky(this.materials,this);
    this.resize();
  }
  resize() {
    const w=this.canvas.clientWidth||innerWidth,h=this.canvas.clientHeight||innerHeight;
    const quality=this.settings.quality;
    const budget=quality==='High'?2560:quality==='Low'?950:this.limit;
    const ratio=Math.min(devicePixelRatio||1,1.65,budget/w,budget*.78/h);
    this.renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
    this.size.set(this.canvas.width,this.canvas.height);
    this.camera.aspect=w/h;
    this.camera.updateProjectionMatrix();
    this.aspect=w/h;
  }
  performance(elapsed) {
    if(this.settings.quality!=='Auto' || elapsed>.24) return;
    this.count++;
    this.average+=elapsed;
    if(this.count>33) {
      const dt = this.average/this.count;
      // Respond quickly to a busy section. Wait for several smooth
      // samples before raising the resolution to prevent oscillation.
      this.smoothRuns=dt<1/58?this.smoothRuns+1:0;
      const slow=dt>1/(this.software?48:44);
      const budget=slow?Math.max(640,Math.round(this.limit*(dt>1/34?.8:.9))):
        this.smoothRuns>=5?Math.min(this.maxWidth,this.limit+80):this.limit;
      if(budget!==this.limit)this.smoothRuns=0;
      if(this.limit!==budget) {
        this.limit=budget; this.resize();
      }
      this.count=0;
      this.average=0;
    }
  }
  async prepare(c,images) {
    const texture=async name=>{
      const image=await images?.get(name);
      const tex=image?new THREE.Texture(image):await new THREE.TextureLoader().loadAsync(this.media(name+'.webp'));
      if(image)tex.needsUpdate=true;
      tex.colorSpace=THREE.SRGBColorSpace;
      return tex;
    };
    if(!this.surfaces) {
      this.surfaces=Promise.all([texture('snow'),texture('pines'),texture('shell'),texture('surfaces')]).then(([snow,trees,shell,surfaces])=>{
        this.materials.static.map=surfaces;
        this.rider.dress(shell);
        const {piste,pines,shade}=this.materials;
        piste.map.image=snow.image;
        piste.map.needsUpdate=true;
        // The packed snow map is sampled as data, in both renderers.
        pines.map=trees;
        // One soft mask for nearby conifers, plus an oval contact patch
        // and a band for the shadows under rails. The terrain and the
        // existing tracks show through every part of the projected mask.
        shade.map=paint(512,512,ctx=>{
          ctx.filter='blur(1.65px)';
          ctx.drawImage(pines.map.image,0,0,512,372);
          ctx.filter='none';
          ctx.globalCompositeOperation='source-in';
          ctx.fillStyle='#fff';
          ctx.fillRect(0,0,512,379);
          ctx.globalCompositeOperation='source-over';
          const f=ctx.createRadialGradient(72,445,0,72,445,64);
          f.addColorStop(0,'#fffffff0');f.addColorStop(.58,'#ffffff66');f.addColorStop(1,'#fff0');
          ctx.fillStyle=f;
          ctx.fillRect(4,381,136,131);
          const band=ctx.createLinearGradient(155,0,507,0);
          band.addColorStop(0,'#fff0');band.addColorStop(.19,'#fffffff3');
          band.addColorStop(.81,'#fffffff3');band.addColorStop(1,'#fff0');
          ctx.fillStyle=band;ctx.fillRect(155,389,352,121);
        });
      });
    }
    if(!c.pipe && !this.details) {
      this.details=texture('rocks').then(rocks=>{this.materials.details.map=rocks});
    }
    if(c.megaPark && !this.cliff){
      this.cliff=texture('cliff').then(map=>{this.materials.cliff.map=map});
    }
    const stadium=c.pipe||c.city;
    if(stadium && !this.crowd){
      this.crowd=texture('crowd').then(map=>{this.materials.crowd.map=map});
    }
    const skyName=c.region?.sky||c.id;
    if(!this.backgrounds.has(skyName)){
      const cached=this.weather?.ready.get(skyName);
      this.backgrounds.set(skyName,cached?Promise.resolve(cached):texture(skyName));
    }
    try {
      [this.sky]=await Promise.all([this.backgrounds.get(skyName),this.surfaces,
        c.pipe?null:this.details,c.megaPark?this.cliff:null,stadium?this.crowd:null]);
    } catch(error) {
      // Let the existing Try Again action fetch assets after reconnecting.
      this.backgrounds.delete(skyName);
      this.surfaces=this.details=null;
      if(c.megaPark)this.cliff=null;
      if(stadium)this.crowd=null;
      throw error;
    }
    this.scene.background=this.skyMap.value=this.sky;
    this.skyUV.value=this.sky.matrix;
    this.rider.reflect(this.sky);
    this.scene.fog=new THREE.Fog(c.fog,35,232);
    illuminate(this,c);
    this.rider.tilt=this.rider.lean=this.rider.slide=this.rider.rise=0;
    this.spray.reset();this.trails.reset();
    this.cameraState={};
    const multi=c.pipes>1;
    this.scene.userData.horizon=this.horizon;
    if(multi)this.horizon.set(105,171);
    else this.horizon.set(c.pipe?99:106,177);
    // Reuse the two park material sets across laps.
    const key=c.city?'mixed':'park';
    if(multi && !this[key]){
      const {piste,banner,pines,static:buildings,details,cliff,shade,lamps,crowd}=this.materials;
      const park=this[key]={piste:piste.clone(),static:buildings.clone(),banner:banner.clone(),
        pines:pines.clone(),shade:shade.clone(),crowd:crowd.clone(),lamps:lamps.clone(),lanes:laneSigns(c)};
      if(c.city)Object.assign(park,{cliff:cliff.clone(),details:details.clone(),
        glaze:new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,color:'#6fdefd'}),
        magma:new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,color:'#ff5d17'}),
        junction:new THREE.MeshBasicMaterial({map:junctionSigns(),side:THREE.DoubleSide})});
      if(!this.software)parkSky(park,this);
    }
    if(c.region)(this.weather??=new Weather(this)).prepare(c,texture);
    else if(this.weather)this.weather.flakes.visible=false;
    this.track(c,0);
    this.resize();
  }
  removeSection(i) {
    const section = this.sections.get(i);
    this.scene.remove(section);
    section.traverse(node=>{
      node.geometry?.dispose();
      if(node.isInstancedMesh)node.dispose();
    });
    this.sections.delete(i);
  }
  // Draw contiguous ranges in their own coordinate frames. In mixed
  // terrain use 40 m pipe bays, so the selected exit can line up with
  // either half of an 80 m downhill section. Reuse them after a rebase.
  range(c,from,to,materials,span=SECTION,x=0,origin=0) {
    if(from>=to)return;
    const source=c.megaPark && (c.city||c.pipe)?c:c.id;
    for(let i=Math.floor(from/span);i*span<to;i++){
      const key=(c.pipe?'wall':'slope')+i;
      let section=this.sections.get(key);
      if(section && section.userData.source!==source){
        this.removeSection(key);
        section=null;
      }
      if(!section){
        section=buildSection(c,i,materials,span);
        section.userData.source=source;
        this.sections.set(key,section);
        this.scene.add(section);
      }
      section.userData.active=true;
      section.position.set(x,c.slope(origin)-c.slope(0),-origin);
    }
  }
  track(c,s,replay=false,preview=null) {
    if(preview){
      c=preview;
      s-=c.tail.s;
    }
    const multi=c.pipes>1;
    // A stunt mesh lives in the section containing its entrance. Keep
    // it until its exit is safely behind the chase camera.
    const gap=c.city && c.gaps[0],feeder=c.feeder;
    const active=c.megaPark && c.tracks.find(o=>s>=o.s && s<=o.s+o.len+(c.city?48:16));
    const back=s-(c.city&&!replay?34:multi?182:replay||c.pipe?156:16);
    let first=active?Math.min(back,active.s):back;
    if(feeder && s>=feeder.s && s<=feeder.s+feeder.len+22)first=Math.min(first,feeder.s);
    if(gap && s>=gap.s && s<=gap.end+24)first=Math.min(first,gap.s);
    const end=s+(replay && !multi?150:182);
    if(c.city){
      const tail=c.tail,x=preview?tail.x:0,z=preview?tail.s:0;
      if(tail && first<0){
        this.range(tail.city,first+tail.s,Math.min(0,end)+tail.s,this.mixed,BAY,x-tail.x,z-tail.s);
      }
      this.range(c,tail?Math.max(0,first):first,Math.min(c.pipeStart,end),this.mixed,SECTION,x,z);
      this.range(c.city,Math.max(c.pipeStart,first),end,this.mixed,BAY,x,z);
    }else this.range(c,first,end,multi?this.park:this.materials);
    for(const [key,section] of this.sections){
      if(!section.userData.active){
        this.removeSection(key);
        continue;
      }
      section.userData.active=false;
      const trees=section.userData.canopies;
      if(trees)for(const item of trees)item.tree.visible=s<item.s+.2 || s>item.s+11;
    }
  }
  pose(r,dt) {
    if(!r.flow)return this.follow(r,dt);
    // Blend the boom relative to the board, not the world origin. That
    // keeps its motion continuous through a carve and a change of lane.
    const camera=this.camera,m=this.cameraState,pipe=!!r.pipe;
    const x=r.x,y=r.h+r.course.slope(r.s),z=-r.s;
    if(m.wasPipe!==pipe){
      if(m.boom){
        m.change={boom:m.boom.clone(),rotation:camera.quaternion.clone(),fov:camera.fov,t:0};
      }
      m.y=m.lead=m.yaw=m.follow=m.lift=m.span=m.fly=undefined;
      m.wasPipe=pipe;
    }
    this.follow(r,dt);
    const a=m.change;
    if(a){
      a.t=Math.min(1,a.t+dt/.66);
      const t=smooth(a.t);
      const pos=camera.position;
      pos.set(mix(x+a.boom.x,pos.x,t),mix(y+a.boom.y,pos.y,t),mix(z+a.boom.z,pos.z,t));
      camera.quaternion.slerp(a.rotation,1-t);
      camera.fov=mix(a.fov,camera.fov,t);
      camera.updateProjectionMatrix();
      if(t>=1)m.change=null;
    }
    (m.boom??=new THREE.Vector3()).set(camera.position.x-x,camera.position.y-y,camera.position.z-z);
    const width=clamp(.89*this.aspect/1.68,.33,.92);
    const pan=clamp(-camera.rotation.y*.14,-(1-width)*.48,(1-width)*.48);
    this.sky.repeat.set(width,.824);
    this.sky.offset.set((1-width)*.5+pan,clamp(.099+(camera.rotation.x+.39)*.36,.002,.176));
  }
  follow(r,dt) {
    const camera=this.camera,c=r.course, m=this.cameraState;
    const ease=(name,target,rate=8)=>m[name]=m[name]===undefined?target:damp(m[name],target,rate,dt);
    if(r.pipe)return this.pipeCamera(r,ease);
    const motions=this.settings.lowMotion ? 0 : 1;
    const s=r.s, turn=r.turn;
    const boost=ease('fast',r.rush?1:r.boost?.6:0,3);
    const curve = Math.atan((c.center(s+9)-c.center(s-6))/15);
    const heading=ease('head',curve,9);
    const jump=clamp(r.h/5,0,1);
    const d=4.87+jump*.48+Math.max(0,(1.2-this.aspect))*1.4;
    const pitch = -.398 + ((c.slope(s+9)-c.slope(s-7))/16+.218)*.5 - .025*jump;
    const roll = ease('roll',.05*turn*motions,6);
    const camY=c.slope(s) + 4.46 + ease('y',r.h*.885+Math.max(0,r.h-6)*.099,22) - (.25*boost+.15*(r.squat||0))*motions;
    const cx=c.center(s)+r.x;
    const lead=ease('lead',turn*.53,10);
    camera.position.set(cx-d*Math.sin(heading)-lead,camY,-s+d*Math.cos(heading));
    const vertical= ease('pitch',pitch,6);
    camera.rotation.set(vertical,-heading-turn*.066+clamp(r.x*.0045,-.07,.07),roll,'YXZ');
    camera.fov=60+Math.max(0,1-this.aspect)*9+motions*(boost*5.25+r.tuck*1.8+jump*1.75);
    if(c.megaPark)this.parkCamera(r);
    if(r.fall)this.tumbleCamera(r,curve);
    camera.updateProjectionMatrix();
    const sky=this.sky;
    const width=clamp(.89*(this.aspect/1.68),.33,.92);
    const height=c.megaPark?.824:1.99+Math.max(0,1.5-this.aspect)*.19;
    sky.repeat.set(width,height);
    const pan=c.megaPark?-camera.rotation.y*.14:-camera.rotation.y*.105;
    // The canyon has no floor. Use a taller image and keep the lower
    // cloud layer in frame even when looking down from a big jump.
    const bottom=c.megaPark?clamp(.099+(camera.rotation.x+.39)*.36,.002,1-height):
      1-height-.131+(camera.rotation.x+.397)*.63;
    sky.offset.set((1-width)*.5+clamp(pan,-(1-width)*.48,(1-width)*.48),bottom);
    this.placeShadow(r,curve);
  }
  tumbleCamera(r,curve) {
    const {camera,aspect}=this,{fall:f,course:c}=r;
    // Ease toward a low, three-quarter view. Stay inside a curved wall
    // and keep the horizon independent of the board's rotation.
    const t=smooth(clamp(f.age/.42,0,1))*smooth(clamp(r.crash/.57,0,1));
    const angle=(r.pipe?r.pipe.direction:f.cameraSide)*(.7+.32*f.age/f.duration)-curve;
    const target=fallFocus(r);
    const extra=frameBoard(r,target);
    const d=(4.36+.32*f.severity+extra)*Math.max(1,.86/aspect);
    const pos=camera.position;
    const aim=camera.getWorldDirection(this.aim).multiplyScalar(6).add(pos);
    if(this.settings.lowMotion){
      // Keep the chase camera in place. Re-centre on tall bounces,
      // especially at phone aspect ratios, without a swing or a kick.
      target.y+=.58;
      camera.lookAt(aim.lerp(target,.65*t));
      return;
    }
    const roll=camera.rotation.z;
    pos.x=mix(pos.x,target.x+d*Math.sin(angle),t);
    pos.z=mix(pos.z,target.z+d*Math.cos(angle),t);
    pos.y=mix(pos.y,target.y+d*.47-(f.centroid.y-.75)*.55,t);
    clearSight(c,pos,target);
    target.y+=.43;
    aim.lerp(target,t);
    camera.lookAt(aim);
    const hit=f.contacts.at(-1);
    const pulse=(f.age-hit.time)*28;
    const kick=Math.sin(pulse)*Math.exp(-pulse*.43)*hit.power;
    camera.rotateZ(roll*(1-t)+f.side*(.036*t+.105*kick));
    camera.fov=mix(camera.fov,54+Math.max(0,1-aspect)*8,t)+kick*4;
  }
  parkCamera(r,view=null) {
    const {camera,aspect}=this;
    const {s,x,h,rail}=r;
    if(view===null)camera.position.z+=.46;
    if(view===null && !this.settings.lowMotion && r.time<2.2) {
      const open=1-smooth(clamp((r.time-.2)/2,0,1));
      camera.position.z+=open*3.4;
      camera.position.y+=open*1.45;
      camera.rotation.x+=open*.145;
      camera.fov+=open*9;
    }
    if(r.air?.gap && view===null) {
      const high=smooth(clamp(r.air.t/.85,0,1))*smooth(clamp(h/12,0,1));
      camera.position.z+=high*3.5;
      camera.position.y+=high*2.8;
      camera.rotation.x-=high*.152;
      camera.fov+=high*5;
      const jump=r.air.gap.jump;
      if(jump){
        // Keep the board below the next ring on the way up. Tilt the
        // view over the trailing shoulder to reveal the river or train.
        const under=jump.id==='lava'||jump.id==='express';
        const pos=camera.position;
        const reveal=under&&!this.settings.lowMotion?high*smooth(clamp((r.air.gap.lastRing+30-s)/42,0,1)):0;
        const side=2.9*reveal;
        const gate=1-smooth(clamp((Math.abs(s-r.air.gap.gate)-12)/21,0,1));
        pos.x+=side*clamp((OPENING-1-x)/3,0,1)-gate*x*.49;
        pos.y+=reveal*(jump.id==='lava'?5.35:3.05)-gate*Math.abs(x)*.19;
        const aim=camera.getWorldDirection(this.aim).multiplyScalar(9).add(pos);
        const frame=clamp(.2+r.air.t*2,0,1)*smooth(clamp(h/7,0,1));
        aim.x=mix(aim.x,x,frame);
        aim.y=mix(aim.y,r.course.slope(s)+h+1.53,frame);
        aim.z=mix(aim.z,-s-1.24,frame);
        camera.lookAt(aim);
      }
    }
    if(!rail?.stunt)return;
    // Hold the horizon still as the rider inverts. Approach the loop
    // side-on, from outside the track. For spirals ride behind the rail.
    const g=r.grind;
    const blend=smooth(clamp(Math.min(g.progress,1-g.progress)/.175,0,1));
    const {lo,t}=trackPoint(rail,g.distance);
    const a=rail.path[lo].up,b=rail.path[lo+1].up;
    const nx=mix(a[0],b[0],t),ny=mix(a[1],b[1],t),nz=mix(a[2],b[2],t);
    const replay=view!==null;
    const radius=(replay?.82:1)*Math.max(1,.79/aspect);
    const y=r.course.slope(s)+h,hand=rail.hand;
    const swing=replay?(view===0?Math.sin(g.progress*Math.PI*2)*.28:view===2?-.21:.1):0;
    if(rail.runIn){
      // Sweep out over the drop. Keep the camera above the local
      // tangent, looking into the valley as the rail falls away.
      const ice=rail.runIn.jump.id==='falls';
      const dy=ny>0?nz/ny:0;
      const steep=ice?clamp(-dy/1.65,0,1):0;
      const boom=Math.min(1,g.distance/18)*smooth(clamp((rail.length-g.distance)/14,0,1));
      const alternate=ice||g.shortcut?-.88:-.12;
      const angle=(view===1?1.19:view===0?alternate:view===2?.24:this.settings.lowMotion?0:ice?.48:.29)*hand;
      const radius=ice?9.25:7.6;
      const d=radius*Math.cos(angle),pos=camera.position;
      const aim=replay?this.aim.set(x,y+.78,-s):camera.getWorldDirection(this.aim).multiplyScalar(6.3).add(pos);
      const back=trackPoint(rail,Math.max(0,g.distance-d),g.offset);
      const above=r.course.slope(back.s)+back.h-y;
      const lift=3.55+steep*2+Math.max(-1.7,above*.8);
      pos.x=mix(pos.x,x+radius*Math.sin(angle),boom);
      pos.y=mix(pos.y,y+lift,boom);
      pos.z=mix(pos.z,-s+d*(1-.51*steep),boom);
      aim.x=mix(aim.x,x,boom);
      aim.y=mix(aim.y,y+1.37+.52*steep,boom);
      aim.z=mix(aim.z,-s-.5,boom);
      camera.lookAt(aim);
      camera.fov=mix(camera.fov,(replay?52:67)+Math.max(0,1-aspect)*10,boom);
      return;
    }
    if(rail.secret){
      // Stay inside the bore on the inverted path. Look a few metres
      // down the actual line so the return to the main piste is legible.
      const tunnel=rail.secret==='ice';
      const back=tunnel?4.8:7;
      const behind=trackPoint(rail,Math.max(0,g.distance-back));
      const ahead=trackPoint(rail,Math.min(rail.length,g.distance+4.5));
      const boom=(tunnel?0:1.86)*hand;
      const pos=camera.position;
      const look=this.aim;
      if(replay)look.set(x,y+.72,-s);
      else camera.getWorldDirection(look).multiplyScalar(7).add(pos);
      const lift=tunnel?2.65:3.45;
      const shoulder=tunnel?0:boom*(replay?view===1?-1.77:view===0?1.32:-.48:.94);
      pos.x=mix(pos.x,behind.x+shoulder+lift*nx,blend);
      pos.y=mix(pos.y,r.course.slope(behind.s)+behind.h+lift*ny+(tunnel?.26:.84),blend);
      pos.z=mix(pos.z,-behind.s+lift*nz,blend);
      look.x=mix(look.x,mix(x,ahead.x,.25)+nx*.73,blend);
      look.y=mix(look.y,mix(y,r.course.slope(ahead.s)+ahead.h,.21)+ny*.7+.54,blend);
      look.z=mix(look.z,mix(-s,-ahead.s,.25),blend);
      camera.lookAt(look);
      camera.fov=mix(camera.fov,(tunnel?78:65)+Math.max(0,1-aspect)*10,blend);
      return;
    }
    const angle=rail.loop?1.47+swing:.13+swing;
    const distance=radius*(rail.loop?7.2:6.6);
    const side=Math.sin(angle)*hand*distance,back=Math.cos(angle)*distance;
    // Enforce a minimum clearance measured along the local surface
    // normal. Otherwise the descending loop can obscure the rider.
    const clearance=side*nx+.45*ny+back*nz;
    const lift=rail.loop?2.68-clearance*.81:Math.max(2.53,2.28-clearance);
    const dx=side+nx*lift,dy=.45+ny*lift,dz=back+nz*lift;
    const pos=camera.position;
    // Blend the point we're looking at, too. Interpolating raw yaw
    // would push the rider out of frame on a narrow display.
    const aim=replay?this.aim.set(x,y+.79,-s):camera.getWorldDirection(this.aim).multiplyScalar(6.1).add(pos);
    const roll=camera.rotation.z;
    pos.x=mix(pos.x,x+dx,blend);
    pos.y=mix(pos.y,y+dy,blend);
    pos.z=mix(pos.z,-s+dz,blend);
    aim.x=mix(aim.x,x+nx*.78,blend);
    aim.y=mix(aim.y,y+ny*.78+.45,blend);
    aim.z=mix(aim.z,-s+nz*.78,blend);
    camera.lookAt(aim);
    camera.rotateZ(roll*(1-blend));
    camera.fov=mix(camera.fov,(replay?49:62)+Math.max(0,1-aspect)*9,blend);
  }
  syncRail(r) {
    const rail=r.rail?.bridge?r.rail:r.air?.transfer?.rail;
    const next=r.grind?.next;
    if(rail!==this.litRail){
      this.litRail=rail;
      this.line=this.changeGuide(this.line,r.course,rail,false);
    }
    if(next!==this.previewRail){
      this.previewRail=next;
      this.preview=this.changeGuide(this.preview,r.course,next,true);
    }
  }
  changeGuide(old,c,rail,preview){
    if(old){
      this.scene.remove(old);
      old.geometry.dispose();
    }
    if(!rail)return null;
    const mesh=guideRail(c,rail,(c.city?this.mixed:this.park).static,preview);
    this.scene.add(mesh);
    return mesh;
  }
  pipeCamera(r,follow) {
    const {camera,sky,aspect}=this;
    const {course:c,s,x,pipe:p}=r;
    const normal=Math.sin(p.angle);
    const motion=this.settings.lowMotion?0:1;
    const tall=smooth(clamp(p.height/19,0,1));
    const grinding=r.rail?.bridge;
    const crossing=grinding?r.grind.incoming.transfer:r.air?.transfer;
    const onLine=follow('onLine',grinding?1:0,10);
    // Once the camera starts moving into the next pipe, a late boost
    // should keep the receiving wall in sight throughout the extra hang.
    const hop=r.air?.approach?.hop;
    const drop=this.cameraState.drop=(grinding||hop) ? .44 :
      crossing && !r.air.approach?
        Math.max(this.cameraState.drop||0,1-smooth(clamp((r.remainingAir-.065)/.86,0,1))):0;
    const outside=crossing ? p.direction*(1-2*drop) : clamp((x-p.offset)/PIPE.rim,-1,1);
    const wall=outside*outside;
    const opening=motion*(1-smooth(clamp((r.time-.32)/1.45,0,1)));
    const fast=follow('fast',r.rush?1:0,4);
    // Stay on the inside of the curve until the rider clears the lip.
    // As the air gets bigger swing over the deck to reveal both walls.
    const span=follow('span',tall,7);
    const swing=motion?span:0;
    // Pull in from above the whole park. During a transfer face the
    // receiving lip, then move inside the new pipe before the board lands.
    const intro=p.multi && motion ? 1-smooth(clamp((r.time-.25)/1.03,0,1)) : 0;
    if(p.multi)this.horizon.set(105+70*intro,171+62*intro);
    const fly=follow('fly',crossing?1:0,7)*motion;
    const retreat=6.45-wall*.91+opening*3.9+Math.max(0,1.25-aspect)*2.3+62*intro**1.6-fly*.24-onLine*.69;
    let aim=crossing?p.direction*mix(-.52-.45*swing,.39,drop):outside*(-.45*wall+swing*1.22);
    // Look a few metres ahead along the rail and then toward the catch.
    // Keep the boom behind the rider through rapid changes of heading.
    if(grinding){
      const next=railPoint(r.rail,r.grind.progress+8/r.rail.len);
      aim=Math.atan2(x-next.x,10)*(.34+motion*.57);
    } else if(hop) {
      const next=r.air.approach.rail;
      aim=Math.atan2(x-next.x,Math.max(17,next.s-s))*(.4+motion*.6);
    }
    const azimuth=follow('yaw',aim-r.turn*.091*motion,grinding||hop?5:8);
    const xt=x-normal*.61;
    const yt=c.slope(s)+r.h+.68*Math.cos(p.angle);
    // Keep the boom above the high point behind the rider in deep
    // troughs. The other two shapes get a lower view along the steel.
    const dip=[1,3,7].includes(crossing?.rail?.shape);
    const elevation=.615+span*(motion?.219:.08)-wall*.037+intro*.16+fly*.062+onLine*(dip?.174:-.114);
    const loft=follow('lift',elevation,10);
    const lead=follow('follow',r.turn*.119-.075*outside*wall,6)*motion;
    camera.position.set(xt+Math.sin(azimuth)*retreat,yt+Math.tan(loft)*retreat,-s+Math.cos(azimuth)*retreat);
    const framing=.156+opening*.065-span*.081+intro*.037;
    camera.rotation.set(-loft+framing,azimuth-lead,follow('roll',r.turn*.052*motion,6),'YXZ');
    camera.fov=64+Math.max(0,1-aspect)*8+motion*(opening*1.5+fast*3.1+wall*1.5+span*3+intro*10+fly);
    if(r.fall)this.tumbleCamera(r,0);
    camera.updateProjectionMatrix();
    const width=clamp(.91*aspect/1.75,.29,.94);
    const height=p.multi?1.66:1.75;
    sky.repeat.set(width,height);
    sky.offset.set((1-width)*.5+clamp(camera.rotation.y*-.17,-(1-width)*.49,(1-width)*.49),1-height-.165-span*.081);
    this.placeShadow(r,0);
  }
  looseShadow(r) {
    const {boardShadow:shadow}=this;
    shadow.visible=false;
    const b=r.fall?.loose;
    if(!b)return;
    const {x,y,z}=b.position;
    const floor=(x,z)=>snow(r.course,r.first||0,x,z);
    const h=floor(x,z),gap=Math.max(0,y-h);
    if(gap>7 || y<h-.22)return;
    const pitch=Math.atan((floor(x,z-.1)-floor(x,z+.1))/.2);
    const bank=Math.atan((floor(x+.1,z)-floor(x-.1,z))/.2);
    if(!Number.isFinite(pitch+bank))return;
    shadow.visible=true;
    shadow.position.set(x,h+.065,z);
    shadow.rotation.set(pitch,0,bank,'XYZ');
    shadow.rotateX(-Math.PI/2);
    const end=separation.set(1,0,0).applyQuaternion(b.orientation);
    shadow.rotateZ(Math.atan2(end.x,end.z));
    shadow.scale.set(.48+.08*gap,.4+.55*Math.hypot(end.x,end.z),1);
    shadow.material.opacity=.47/(1+gap)*(r.fall.recovery?.weight??1);
  }
  placeShadow(r,curve) {
    const {course:c,s}=r;
    const cx=c.center(s)+r.x;
    this.looseShadow(r);
    if(r.rail?.stunt||c.inGap?.(s)){
      this.shadow.visible=false;
      return;
    }
    if(r.fall){
      const {surface,centroid,clearance}=r.fall;
      const gap=Math.max(0,centroid.y+clearance-.47),scale=1.23+gap*.16;
      this.shadow.visible=true;
      this.shadow.scale.set(scale,scale*.93,1);
      this.shadow.position.set(centroid.x,.063,centroid.z).applyQuaternion(surface);
      this.shadow.position.add(this.aim.set(cx,c.slope(s)+r.h-clearance,-s));
      this.shadow.quaternion.copy(surface);
      this.shadow.rotateX(-Math.PI/2);
      this.shadow.material.opacity=.56/(1+gap*.8);
      return;
    }
    if(r.pipe){
      this.shadow.visible=!r.air && !r.rail;
      if(!this.shadow.visible)return;
      const a=r.pipe.angle;
      const pitch=Math.atan((c.slope(s+1)-c.slope(s-1))*.5);
      this.shadow.position.set(cx-Math.sin(a)*.055,c.slope(s)+r.h+Math.cos(a)*.06,-s);
      this.shadow.rotation.set(pitch,0,a,'XYZ');
      this.shadow.rotateX(-Math.PI/2);
      this.shadow.rotateZ(-r.turn*1.12);
      this.shadow.scale.set(1,1,1);
      this.shadow.material.opacity=.51;
      return;
    }
    const h = r.air || r.rail ? c.bank(r.x,s) : r.h;
    const gap=Math.max(0,r.h-h);
    this.shadow.scale.set(.73+gap*.087,.76+gap*.032,1);
    this.shadow.position.set(cx-this.key.position.x*(.019+gap*.032),c.slope(s)+h+.072,-s+.081+gap*.11);
    let lateral=c.bank(r.x+.5,s)-c.bank(r.x-.5,s);
    let gradient=c.floor(r.x,s+.5)-c.floor(r.x,s-.5);
    if(r.ramp) {
      const ramp=c.objects[r.ramp.id];
      lateral=rampHeight(ramp,s,r.x+.5)-rampHeight(ramp,s,r.x-.5);
      gradient+=rampHeight(ramp,s+.5,r.x)-rampHeight(ramp,s-.5,r.x);
    }
    gradient-=lateral*Math.tan(curve);
    const normal=new THREE.Vector3(-lateral,1,gradient).normalize();
    this.shadow.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),normal);
    this.shadow.rotateZ(curve+.22-(r.yaw??r.turn*.85));
    this.shadow.material.opacity=.42-clamp(gap*.054,0,.39);
    this.shadow.visible=true;
  }
  // Replays borrow the mountain and its textures. Hide transient objects
  // from the live run while the user views a different part of the trail.
  beginReplay() {
    const {tilt,rise,lean,slide}=this.rider;
    this.riderState={tilt,rise,lean,slide};
    const hidden=[this.spray.track,this.spray.puffs,this.collect.glow,this.collect.tokens,
      ...this.collect.hoops,...this.trails.sides.map(item=>item.mesh)];
    this.filmHidden=hidden.filter(node=>node.visible);
    for(const node of this.filmHidden)node.visible=false;
  }
  endReplay() {
    for(const node of this.filmHidden)node.visible=true;
    Object.assign(this.rider,this.riderState);
    this.filmHidden=this.riderState=null;
  }
  renderReplay(r,t,angle,side,transfer,stunt,fallSide) {
    const {course:c,s}=r;
    this.track(c,s,true,r.preview);
    this.syncRail(r);
    const curve=Math.atan((c.center(s+2)-c.center(s-2))*.25);
    this.placeShadow(r,curve);
    // A large dt resolves the pose from the recorded sample alone, so the
    // scrubber looks the same moving forward and backward.
    this.rider.update(r,2);
    const camera=this.camera;
    let spin=angle===0?(.68+3.22*t)*side:angle===1?1.24*side:.12;
    // Save the sweep around to the front for the jump out. During
    // an inversion the track itself determines the safe camera side.
    if(stunt && angle===0)spin=side*(.36+1.52*t+1.93*smooth(clamp((t-.74)/.26,0,1)));
    if(stunt && r.rail?.stunt && r.grind.distance<21){
      // On wide or tall displays the orbit can look through an entry
      // pylon. Follow the rider between them before swinging to the side.
      spin=mix(-Math.atan2(r.x-r.rail.x,5),spin,smooth(clamp((r.grind.distance-8)/13,0,1)));
    }
    // Stay behind the curved launch and keep the orbit inside the
    // throat of the rotor or the display, especially on a tall screen.
    if(r.rail?.runIn || r.air?.gap?.jump?.grind){
      const exit=r.rail?.runIn?.s??r.air.gap.s;
      spin*=smooth(clamp(Math.abs(s-exit)/17,0,1));
    }
    if(r.air?.gap?.jump){
      const d=Math.abs(s-r.air.gap.gate);
      const pass=smooth(clamp((d-18)/12,0,1));
      const centre=-.08*r.x+clamp(spin,-.33,.33);
      const wide=smooth(clamp((Math.abs(r.x)-11)/5,0,1));
      spin=mix(centre,spin,pass*(1-wide));
    }
    if(r.pipe)spin=angle===0?(.28+2.55*t)*side:angle===1?1.45*side:.52*side;
    if(transfer) {
      // The camera needs to be inside the departure wall at takeoff and
      // inside the receiving wall at touchdown. Use position so scrubbing,
      // boosts and changing targets mid-flight cannot shift the transition.
      const progress=transfer.rail ? clamp((t-.095)/.81,0,1)
        : clamp(1+(transfer.target-r.x)*side/transfer.distance,0,1);
      const turn=smooth(progress);
      if(angle===0)spin=(1.4+(Math.PI*2-2.8)*turn)*side;
      if(angle===1)spin=1.38*(1-2*smooth(clamp((progress-.52)/.44,0,1)))*side;
      if(angle===2)spin=.36*(1-2*turn)*side;
    }
    // A missed rail drops back into the pipe under the rider, which
    // can be opposite to the intended catch after a crisscross hop.
    if(fallSide)spin=(angle===0?.54+2.03*t:angle===1?1.44:.58)*fallSide;
    const direction=spin-curve;
    const lean=r.pipe?.angle||0;
    const aim=this.aim.set(c.center(s)+r.x-.78*Math.sin(lean),c.slope(s)+r.h+.85*Math.cos(lean),-s);
    const tumbling=r.fall?smooth(clamp(r.fall.age/.18,0,1))*smooth(clamp(r.crash/.52,0,1)):0;
    let extra=0;
    if(tumbling){
      const target=fallFocus(r);
      extra=frameBoard(r,target);
      aim.lerp(target,tumbling);
    }
    const d=((angle===2?5.5:5.1)+extra)*Math.max(1,.79/this.aspect);
    const height=(angle===2?2.52:.7+.78*Math.cos(spin))+(r.pipe?1.15*r.pipe.height/(r.pipe.height+9):0);
    // Orbit above the rim through the dips. Keep the camera radius fixed
    // and derive the clearance from position, even if the clip is scrubbed.
    let reach=d, lift=height;
    if(stunt?.secret && angle===2)lift+=Math.max(0,.82/this.aspect-1)*1.65;
    if(transfer?.rail){
      const line=r.rail||r.air?.transfer?.rail||transfer.rail;
      const gap=smooth(clamp(1+Math.min(s-line.s,line.s+line.len-s)/11,0,1))*
        (r.fall?1-smooth(clamp(r.fall.age/.65,0,1)):1);
      const depth=smooth(clamp((PIPE.radius+.85-r.h)/3.6,0,1));
      const deep=[1,3,7].includes(line.shape);
      const pitch=mix(Math.atan2(height,d),deep?.71+.28*depth:.38+.28*depth,gap);
      const boom=Math.hypot(d,height);
      reach=boom*Math.cos(pitch);
      lift=boom*Math.sin(pitch);
    }
    camera.position.set(aim.x+Math.sin(direction)*reach,aim.y+lift,aim.z+Math.cos(direction)*reach);
    if(r.fall || fallSide || r.pipe && !transfer && !r.rail)clearSight(c,camera.position,aim);
    camera.lookAt(aim.x,aim.y-.06,aim.z);
    camera.fov=(angle===2?51:47)+tumbling*3;
    if(r.rail?.stunt)this.parkCamera(r,angle);
    camera.updateProjectionMatrix();
    const width=clamp(this.aspect*.42,.26,.87);
    const h=c.megaPark?.69:angle===2?1.85:1.3;
    this.sky.repeat.set(width,h);
    this.sky.offset.set((1-width)*(.5-.43*Math.sin(direction)),c.megaPark?.25:1-h-.095);
    this.spray?.drawImpacts(r,camera,this.settings.lowMotion);
    this.draw(r);
  }
  event(r,name,e) {
    const fx=this.spray;
    if(name==='rebase'){
      fx.rebase(e);
      this.trails.reset();
    }
    if(name==='rail' && r.rail?.bridge)fx.spray(r,43,1.26,'rail');
    if(name==='railPop')fx.spray(r,e.sweet?69:33,1.25,'rail');
    if(name==='land') fx.spray(r,Math.round(14+82*e.impact),.55+.96*e.impact);
    if(name==='jump') fx.spray(r,29,.97);
    if(name==='clipGate')fx.spray(r,47,1.13,'rail');
    if(name==='signature' && !this.settings.lowMotion)fx.spray(r,27,1.35,'gold');
    if(name==='gust' && !this.settings.lowMotion)fx.spray(r,65,1.75);
    if(name==='airBoost') fx.spray(r,68,1.22,'rush');
    if(name==='linked' && !this.settings.lowMotion) fx.spray(r,62,1.92,'gold');
    if(name==='transfer') fx.spray(r,e.steps===2?65:32,1.3,'rush');
    if(name==='alley') fx.spray(r,15,.99,'rush');
    if(name==='specialDone') fx.spray(r,12,.74,'gold');
    if(name==='secretMove')fx.spray(r,54,1.56,'rush');
    if(name==='dareWin')fx.spray(r,e.jackpot?90:32,1.45,'gold');
    if(name==='hoop') fx.spray(r,37,1.69,'gold');
    if(name==='bolt') fx.spray(r,14,.75,'gold');
    if(name==='rush') fx.spray(r,40,1.33,'rush');
  }
  // A separate contact patch follows the transported track frame,
  // including the corkscrew and the upside-down half of each loop.
  grindContact(r) {
    const patch=this.grindShadow;
    patch.visible=!!r.rail && !r.grind.loft;
    if(!patch.visible)return;
    const {stunt,bridge,loop}=r.rail;
    const {root,slope}=this.rider;
    patch.quaternion.copy(root.quaternion);
    if(!stunt)patch.rotateX(bridge?r.grind.pitch:slope.rotation.x);
    patch.position.copy(root.position);
    patch.translateY(bridge?.019:.006);
    patch.rotateX(-Math.PI/2);
    patch.scale.set(loop?1:bridge?.45:.74,loop?.84:bridge?.35:.52,1);
    patch.material.opacity=bridge?.85:.72;
  }
  draw(r) {
    if(r.course.region)this.weather?.update(r);
    if(this.sections){
      if(r.course.pipes>1)cullPipes(this.sections,this.camera.position);
      for(const {userData} of this.sections.values()){
        userData.lift?.(r.time);
        userData.ride?.(r);
        userData.obstacle?.(r,!!this.settings?.lowMotion);
      }
    }
    if(this.grindShadow)this.grindContact(r);
    this.sunShadow?.update(r,this.rider,this.shadow,this.key);
    this.haze?.update(r.course,this.camera,this.sky);
    this.renderer.render(this.scene,this.camera);
  }
  scrub(r) {
    this.cameraState={};
    this.track(r.course,r.s,false,r.flow?.next);
    this.syncRail(r);
    this.pose(r,2);
    this.rider.update(r,2);
    this.collect.update(r);
    this.spray.puffs.count=0;
    this.spray.drawImpacts(r,this.camera,this.settings.lowMotion);
    this.draw(r);
  }
  render(r,dt) {
    this.track(r.course,r.s,false,r.flow?.next);
    this.syncRail(r);
    this.pose(r,dt);
    this.rider.update(r,dt);
    this.collect.update(r);
    this.spray.update(r,dt,this.settings.lowMotion,this.camera);
    this.trails.update(this.rider,r,dt,this.settings.lowMotion);
    this.draw(r);
  }
}
