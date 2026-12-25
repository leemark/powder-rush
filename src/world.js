import * as THREE from 'three';
import { bannerTexture } from './pipe-park.js';
import { guideRail } from './rail-park.js';
import { SoftwareRenderer } from './software.js';
import { Rider } from './rider.js';
import { buildSection, finishSign, snowSurface, SECTION } from './scenery.js';
import { Collectibles, Spray, contactShadow, TipTrails } from './effects.js';
import { clamp, damp, mix, ease as smooth, PIPE } from './course.js';

// High transfers expose the entire width of the park. Blend its distant
// edges into the same scrolling panorama used behind the scene.
function parkSky(materials,sky,size,horizon){
  for(const material of Object.values(materials).flat()){
    material.onBeforeCompile=shader=>{
      shader.uniforms.parkSky={value:sky};
      shader.uniforms.parkUV={value:sky.matrix};
      shader.uniforms.parkSize={value:size};
      shader.uniforms.horizon={value:horizon};
      shader.vertexShader='varying vec3 parkView;\n'+shader.vertexShader.replace(
        '#include <project_vertex>','#include <project_vertex>\n parkView=mvPosition.xyz;');
      shader.fragmentShader=`varying vec3 parkView;
        uniform sampler2D parkSky;
        uniform mat3 parkUV;
        uniform vec2 parkSize;
        uniform vec2 horizon;
      `+shader.fragmentShader.replace('#include <fog_fragment>',`#include <fog_fragment>
        float fade=smoothstep(horizon.x,horizon.y,length(parkView));
        vec2 skyUV=(parkUV*vec3(gl_FragCoord.xy/parkSize,1.)).xy;
        vec3 backdrop=linearToOutputTexel(texture2D(parkSky,skyUV)).rgb;
        gl_FragColor.rgb=mix(gl_FragColor.rgb,backdrop,fade);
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
    this.scene=new THREE.Scene();
    this.materials={
      banner:new THREE.MeshBasicMaterial({map:bannerTexture(),side:THREE.DoubleSide}),
      static:new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}),
      piste:new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide,map:snowSurface()}),
      sign:new THREE.MeshBasicMaterial({map:finishSign(),side:THREE.DoubleSide}),
    };
    this.ambient=new THREE.HemisphereLight('#fffaf1','#bccaf7',1.9);
    this.key=new THREE.DirectionalLight('#fff2d0',2.2);
    this.back=new THREE.DirectionalLight('#d1f4ff',.89);
    this.back.position.set(-4,3,-3);
    this.scene.add(this.ambient,this.key,this.back);
    this.sections=new Map();
    this.backgrounds=new Map();
    this.rider=new Rider(this.scene);
    this.shadow=contactShadow(this.scene);
    this.collect=new Collectibles(this.scene,this.materials.static);
    this.spray=new Spray(this.scene);
    this.trails=new TipTrails(this.scene);
    this.limit=this.software?1190:1920;
    this.count=0;this.average=0;
    this.cameraState={};
    this.size=new THREE.Vector2();
    this.horizon=new THREE.Vector2(105,171);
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
      const budget = dt>1/39 ? Math.max(640,Math.round(this.limit*.8)) :
        (dt < 1/58 && !this.software ? Math.min(1920,this.limit+112):this.limit);
      if(this.limit!==budget) {
        this.limit=budget; this.resize();
      }
      this.count=0;
      this.average=0;
    }
  }
  async prepare(c) {
    if(!this.backgrounds.has(c.id)) {
      const tex=await new THREE.TextureLoader().loadAsync(this.media(c.id+'.webp'));
      tex.colorSpace=THREE.SRGBColorSpace;
      this.backgrounds.set(c.id,tex);
    }
    this.sky=this.backgrounds.get(c.id);
    this.scene.background=this.sky;
    this.scene.fog=new THREE.Fog(c.fog,47,190);
    this.key.color.set(c.sun);
    this.key.position.set(c.index===1?-5:5,7,3);
    this.ambient.color.set(c.index===2?'#d5eaff':'#fffdf8');
    this.key.intensity=c.index===2?1.78:2.25;
    this.rider.tilt=this.rider.lean=this.rider.slide=this.rider.rise=0;
    this.spray.reset();this.trails.reset();
    this.cameraState={};
    if(this.lastCourse!==c.id){
      for(const [i] of this.sections) this.removeSection(i);
      this.lastCourse=c.id;
    }
    const multi=c.pipes>1;
    this.scene.userData.horizon=multi?this.horizon:null;
    if(multi && !this.park){
      const {piste,banner,static:buildings}=this.materials;
      this.park={piste:piste.clone(),static:buildings.clone(),banner:banner.clone()};
      this.track(c,0);
      // The first section also creates the five numbered sign materials.
      if(!this.software)parkSky(this.park,this.sky,this.size,this.horizon);
    }else this.track(c,0);
    this.resize();
  }
  removeSection(i) {
    const section = this.sections.get(i);
    this.scene.remove(section);
    section.traverse(node=>{if(node.geometry)node.geometry.dispose()});
    this.sections.delete(i);
  }
  track(c,s,replay=false) {
    const multi=c.pipes>1;
    const first=Math.floor((s-(multi?182:replay||c.pipe?156:16))/SECTION);
    const end=Math.floor((s+(replay && !multi?150:182))/SECTION);
    for (const [idx] of this.sections) if (idx<first || idx>end) this.removeSection(idx);
    for (let idx=first;idx<=end;idx++)if(!this.sections.has(idx)){
      const section=buildSection(c,idx,multi?this.park:this.materials);
      this.sections.set(idx,section);this.scene.add(section);
    }
  }
  pose(r,dt) {
    const camera=this.camera,c=r.course, m=this.cameraState;
    const ease=(name,target,rate=8)=>m[name]=m[name]===undefined?target:damp(m[name],target,rate,dt);
    if(r.pipe)return this.pipeCamera(r,ease);
    const motions=this.settings.lowMotion ? 0 : 1;
    const s=r.s, turn=r.turn;
    const boost=ease('fast',r.rush?1:r.boost?.6:0,3);
    const curve = Math.atan((c.center(s+9)-c.center(s-6))/15);
    const heading=ease('head',curve,9);
    const jump=Math.min(1,r.h/5);
    const d=4.87+jump*.48+Math.max(0,(1.2-this.aspect))*1.4;
    const pitch = -.398 + ((c.slope(s+9)-c.slope(s-7))/16+.218)*.5 - .025*jump;
    const roll = ease('roll',(.05*turn + (r.crash? -.12:0))*motions,6);
    const camY=c.slope(s) + 4.46 + ease('y',r.h*.885+Math.max(0,r.h-6)*.099,22) - .25*boost*motions;
    const cx=c.center(s)+r.x;
    const lead=ease('lead',turn*.53,10);
    camera.position.set(cx-d*Math.sin(heading)-lead,camY,-s+d*Math.cos(heading));
    const vertical= ease('pitch',pitch,6);
    camera.rotation.set(vertical,-heading-turn*.066+clamp(r.x*.0045,-.07,.07),roll,'YXZ');
    camera.fov=60+Math.max(0,1-this.aspect)*9+motions*(boost*5.25+r.tuck*1.8+jump*1.75);
    camera.updateProjectionMatrix();
    const sky=this.sky;
    const width=clamp(.89*(this.aspect/1.68),.33,.92);
    const height=1.99+Math.max(0,1.5-this.aspect)*.19;
    sky.repeat.set(width,height);
    sky.offset.set((1-width)*.5+clamp(heading*.105,-(1-width)*.48,(1-width)*.48),1-height-.131+(vertical+.397)*.63);
    this.placeShadow(r,curve);
  }
  syncRail(r) {
    const rail=r.rail?.bridge?r.rail:r.air?.transfer?.rail;
    if(rail===this.litRail)return;
    if(this.line){
      this.scene.remove(this.line);
      this.line.geometry.dispose();
      this.line=null;
    }
    this.litRail=rail;
    if(rail){
      this.line=guideRail(r.course,rail,this.park.static);
      this.scene.add(this.line);
    }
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
    const drop=this.cameraState.drop=grinding?r.grind.progress*.44:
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
    const aim=grinding?p.direction*(-.31-.21*Math.sin(Math.PI*r.grind.progress)):crossing?p.direction*mix(-.52-.45*swing,.39,drop):outside*(-.45*wall+swing*1.22);
    const azimuth=follow('yaw',aim-r.turn*.113*motion,8);
    const xt=x-normal*.61;
    const yt=c.slope(s)+r.h+.68*Math.cos(p.angle);
    // Keep the boom above the high point behind the rider in deep
    // troughs. The other two shapes get a lower view along the steel.
    const dip=crossing?.rail?.shape===1||crossing?.rail?.shape===3;
    const elevation=.615+span*(motion?.219:.08)-wall*.037+intro*.16+fly*.062+onLine*(dip?.239:-.164);
    const loft=follow('lift',elevation,10);
    const lead=follow('follow',r.turn*.119-.075*outside*wall,6)*motion;
    camera.position.set(xt+Math.sin(azimuth)*retreat,yt+Math.tan(loft)*retreat,-s+Math.cos(azimuth)*retreat);
    const framing=.156+opening*.065-span*.081+intro*.037;
    camera.rotation.set(-loft+framing,azimuth-lead,follow('roll',r.turn*.052*motion,6),'YXZ');
    camera.fov=64+Math.max(0,1-aspect)*8+motion*(opening*1.5+fast*3.1+wall*1.5+span*3+intro*10+fly);
    camera.updateProjectionMatrix();
    const width=clamp(.91*aspect/1.75,.29,.94);
    const height=p.multi?1.66:1.75+span*.14;
    sky.repeat.set(width,height);
    sky.offset.set((1-width)*.5+clamp((azimuth-lead)*-.17,-(1-width)*.49,(1-width)*.49),1-height-.165-span*.081);
    this.placeShadow(r,0);
  }
  placeShadow(r,curve) {
    const {course:c,s}=r;
    const cx=c.center(s)+r.x;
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
    this.shadow.position.set(cx-.12,c.slope(s)+h+.097,-s);
    const lateral=(c.bank(r.x+.5,s)-c.bank(r.x-.5,s));
    const gradient=c.floor(r.x,s+.5)-c.floor(r.x,s-.5)-lateral*Math.tan(curve);
    const normal=new THREE.Vector3(-lateral,1,gradient).normalize();
    this.shadow.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),normal);
    this.shadow.rotateZ(-curve-.37+r.turn*.77);
    this.shadow.material.opacity=.61-clamp((r.h-h)*.044,0,.31);
    this.shadow.visible=!r.ramp;
    const size=1+clamp((r.h-h)*.04,0,.4);
    this.shadow.scale.set(size,size,1);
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
  renderReplay(r,t,angle,side,transfer) {
    const {course:c,s}=r;
    this.track(c,s,true);
    this.syncRail(r);
    const curve=Math.atan((c.center(s+2)-c.center(s-2))*.25);
    this.placeShadow(r,curve);
    // A large dt resolves the pose from the recorded sample alone, so the
    // scrubber looks the same moving forward and backward.
    this.rider.update(r,2);
    const camera=this.camera;
    let spin=angle===0?(.68+3.22*t)*side:angle===1?1.24*side:.12;
    if(r.pipe)spin=angle===0?(.28+2.55*t)*side:angle===1?1.45*side:.52*side;
    if(transfer) {
      // The camera needs to be inside the departure wall at takeoff and
      // inside the receiving wall at touchdown. Use position so scrubbing,
      // boosts and changing targets mid-flight cannot shift the transition.
      const progress=clamp(1+(transfer.target-r.x)*side/transfer.distance,0,1);
      const turn=smooth(progress);
      if(angle===0)spin=(1.4+(Math.PI*2-2.8)*turn)*side;
      if(angle===1)spin=1.38*(1-2*smooth(clamp((progress-.52)/.44,0,1)))*side;
      if(angle===2)spin=.36*(1-2*turn)*side;
    }
    const direction=spin-curve;
    const d=(angle===2?5.5:5.1)*Math.max(1,.79/this.aspect);
    const lean=r.pipe?.angle||0;
    const x=c.center(s)+r.x-.78*Math.sin(lean),y=c.slope(s)+r.h+.85*Math.cos(lean);
    const height=(angle===2?2.52:.7+.78*Math.cos(spin))+(r.pipe?1.15*r.pipe.height/(r.pipe.height+9):0);
    // Orbit above the rim through the dips. Keep the camera radius fixed
    // and derive the clearance from position, even if the clip is scrubbed.
    let reach=d, lift=height;
    if(transfer?.rail){
      const line=transfer.rail;
      const gap=smooth(clamp(1+Math.min(s-line.s,line.s+line.len-s)/11,0,1));
      const depth=smooth(clamp((PIPE.radius+.85-r.h)/3.6,0,1));
      const deep=line.shape===1||line.shape===3;
      const pitch=mix(Math.atan2(height,d),deep?.71+.28*depth:.38+.28*depth,gap);
      const boom=Math.hypot(d,height);
      reach=boom*Math.cos(pitch);
      lift=boom*Math.sin(pitch);
    }
    camera.position.set(x+Math.sin(direction)*reach,y+lift,-s+Math.cos(direction)*reach);
    camera.lookAt(x,y-.06,-s);
    camera.fov=angle===2?51:47;
    camera.updateProjectionMatrix();
    const width=clamp(this.aspect*.42,.26,.87);
    const h=angle===2?1.85:1.3;
    this.sky.repeat.set(width,h);
    this.sky.offset.set((1-width)*(.5-.43*Math.sin(direction)),1-h-.095);
    this.renderer.render(this.scene,camera);
  }
  event(r,name,e) {
    const fx=this.spray;
    if(name==='rail' && r.rail?.bridge)fx.spray(r,43,1.26,'rail');
    if(name==='railPop')fx.spray(r,e.sweet?69:33,1.25,'rail');
    if(name==='land') fx.spray(r,e.big?89:55,e.big?1.42:1.04);
    if(name==='jump') fx.spray(r,29,.97);
    if(name==='crash') fx.spray(r,150,1.79);
    if(name==='airBoost') fx.spray(r,68,1.22,'rush');
    if(name==='linked' && !this.settings.lowMotion) fx.spray(r,62,1.92,'gold');
    if(name==='transfer') fx.spray(r,e.steps===2?65:32,1.3,'rush');
    if(name==='alley') fx.spray(r,15,.99,'rush');
    if(name==='specialDone') fx.spray(r,12,.74,'gold');
    if(name==='hoop') fx.spray(r,37,1.69,'gold');
    if(name==='bolt') fx.spray(r,14,.75,'gold');
    if(name==='rush') fx.spray(r,40,1.33,'rush');
  }
  render(r,dt) {
    this.track(r.course,r.s);
    this.syncRail(r);
    this.pose(r,dt);
    this.rider.update(r,dt);
    this.collect.update(r);
    this.spray.update(r,dt*r.airScale,this.settings.lowMotion);
    this.trails.update(this.rider,r,dt,this.settings.lowMotion);
    this.renderer.render(this.scene,this.camera);
  }
}
