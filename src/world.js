import * as THREE from 'three';
import { SoftwareRenderer } from './software.js';
import { Rider } from './rider.js';
import { buildSection, finishSign, snowSurface, SECTION } from './scenery.js';
import { Collectibles, Spray, contactShadow, TipTrails } from './effects.js';
import { clamp, damp, mix } from './course.js';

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
    this.resize();
  }
  resize() {
    const w=this.canvas.clientWidth||innerWidth,h=this.canvas.clientHeight||innerHeight;
    const quality=this.settings.quality;
    const budget=quality==='High'?2560:quality==='Low'?950:this.limit;
    const ratio=Math.min(devicePixelRatio||1,1.65,budget/w,budget*.78/h);
    this.renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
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
    this.track(c,0);
    this.resize();
  }
  removeSection(i) {
    const section = this.sections.get(i);
    this.scene.remove(section);
    section.traverse(node=>{if(node.geometry)node.geometry.dispose()});
    this.sections.delete(i);
  }
  track(c,s,replay=false) {
    const first=Math.floor((s-(replay?143:16))/SECTION),end=Math.floor((s+(replay?150:182))/SECTION);
    for (const [idx] of this.sections) if (idx<first || idx>end) this.removeSection(idx);
    for (let idx=first;idx<=end;idx++)if(!this.sections.has(idx)){
      const section=buildSection(c,idx,this.materials);
      this.sections.set(idx,section);this.scene.add(section);
    }
  }
  pose(r,dt) {
    const camera=this.camera,c=r.course, m=this.cameraState;
    const ease=(name,target,rate=8)=>m[name]=m[name]===undefined?target:damp(m[name],target,rate,dt);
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
  placeShadow(r,curve) {
    const {course:c,s}=r;
    const cx=c.center(s)+r.x;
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
  renderReplay(r,t,angle,side) {
    const {course:c,s}=r;
    this.track(c,s,true);
    const curve=Math.atan((c.center(s+2)-c.center(s-2))*.25);
    this.placeShadow(r,curve);
    // A large dt resolves the pose from the recorded sample alone, so the
    // scrubber looks the same moving forward and backward.
    this.rider.update(r,2);
    const camera=this.camera;
    const spin=angle===0?(.68+3.22*t)*side:angle===1?1.24*side:.12;
    const direction=spin-curve;
    const d=(angle===2?5.5:5.1)*Math.max(1,.79/this.aspect);
    const x=c.center(s)+r.x,y=c.slope(s)+r.h+.85;
    const height=angle===2?2.52:.7+.78*Math.cos(spin);
    camera.position.set(x+Math.sin(direction)*d,y+height,-s+Math.cos(direction)*d);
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
    if(name==='land') fx.spray(r,e.big?89:55,e.big?1.42:1.04);
    if(name==='jump') fx.spray(r,29,.97);
    if(name==='crash') fx.spray(r,150,1.79);
    if(name==='airBoost') fx.spray(r,68,1.22,'rush');
    if(name==='specialDone') fx.spray(r,12,.74,'gold');
    if(name==='hoop') fx.spray(r,37,1.69,'gold');
    if(name==='bolt') fx.spray(r,14,.75,'gold');
    if(name==='rush') fx.spray(r,40,1.33,'rush');
  }
  render(r,dt) {
    this.track(r.course,r.s);
    this.pose(r,dt);
    this.rider.update(r,dt);
    this.collect.update(r);
    this.spray.update(r,dt*r.airScale,this.settings.lowMotion);
    this.trails.update(this.rider,r,dt,this.settings.lowMotion);
    this.renderer.render(this.scene,this.camera);
  }
}
