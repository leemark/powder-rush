import * as THREE from 'three';
import { clamp, ease, rng } from './course.js';
import { paint } from './geometry.js';
import { illuminate } from './light.js';
import { regionAt } from './regions.js';

// Only the opening sky is on the critical path. Warm one image ahead,
// caching at most one for each of the six regions. All paths through
// the renderer, including replay and rewind, use the recorded position.
export class Weather {
  constructor(m) {
    this.m=m;
    this.ready=new Map();
    this.pending=new Map();
    this.prefetched=0;
    const map=paint(32,32,ctx=>{
      const halo=ctx.createRadialGradient(16,16,2,16,16,16);
      halo.addColorStop(0,'white');halo.addColorStop(.5,'#ffffffbc');halo.addColorStop(1,'#fff0');
      ctx.fillStyle=halo;ctx.fillRect(0,0,32,32);
    });
    const mat=new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false,fog:false});
    const flakes=this.flakes=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),mat,320);
    flakes.frustumCulled=false;
    flakes.renderOrder=3;
    flakes.visible=false;
    m.scene.add(flakes);
    this.particle=new THREE.Object3D();
    const random=rng(43415);
    this.seeds=Array.from({length:320},()=>[random(),random(),random(),random()]);
  }
  prepare(c,load) {
    this.load=load;
    this.region=c.region;
    this.reflection=this.m.sky;
    this.ready.set(c.region.sky,this.m.sky);
    this.prefetched=0;
    this.surface(c.region.sky);
    this.m.scene.fog.far=c.region.sky==='whiteout'?130:232;
  }
  // An unavailable material leaves a coloured surface. It never delays
  // the lift or stops play, and the next visit can request it again.
  surface(sky) {
    const key=sky==='icefalls'?'glaze':sky==='caldera'?'magma':null;
    if(!key || this.m.mixed[key].map)return;
    if(this.pending.has(key))return this.pending.get(key);
    const job=this.load(key).then(tex=>{
      const mat=this.m.mixed[key];
      tex.anisotropy=2;
      mat.map=tex;
      mat.color.set(0xffffff);
      mat.needsUpdate=true;
    }).catch(()=>{}).finally(()=>this.pending.delete(key));
    this.pending.set(key,job);
    return job;
  }
  warm(lap,startRegion=0) {
    this.prefetched=lap;
    const key=regionAt(lap+1+startRegion).sky;
    const surface=this.surface(key);
    if(this.ready.has(key))return surface;
    // Replays and rewinds can cross a lap while the image is still
    // in flight. Share the request, but never hold up the simulation.
    if(this.pending.has(key))return Promise.all([surface,this.pending.get(key)]);
    const image=(this.m.backgrounds.get(key)||this.load(key)).then(sky=>{
      this.ready.set(key,sky);
    }).catch(()=>{
      // A spotty connection should never end a run. Keep the last sky
      // and let the next lap through this region retry the request.
    }).finally(()=>this.pending.delete(key));
    this.pending.set(key,image);
    return Promise.all([surface,image]);
  }
  // A small transient map lets the fog at the horizon, the backdrop
  // and the software renderer see an identical dissolve at the exit.
  blend(from,to,t) {
    const frame=Math.round(t*30);
    if(frame<=0)return from;
    if(frame>=30)return to;
    if(!this.mix){
      const canvas=document.createElement('canvas');
      canvas.width=768;canvas.height=512;
      this.mix=new THREE.CanvasTexture(canvas);
      this.mix.colorSpace=THREE.SRGBColorSpace;
      this.mix.generateMipmaps=false;
      this.mix.minFilter=THREE.LinearFilter;
    }
    if(this.frame!==frame || this.to!==to || this.from!==from){
      const ctx=this.mix.image.getContext('2d');
      ctx.globalAlpha=1;
      ctx.drawImage(from.image,0,0,768,512);
      ctx.globalAlpha=ease(frame/30);
      ctx.drawImage(to.image,0,0,768,512);
      this.mix.needsUpdate=true;
      this.from=from;
      this.to=to;
      this.frame=frame;
    }
    return this.mix;
  }
  update(r) {
    const m=this.m,{course:c}=r;
    if(this.prefetched!==c.lap && r.s>32)this.warm(c.lap,c.startRegion);
    const key=c.region.sky;
    const prev=c.tail?.city;
    const old=this.ready.get(prev?.region.sky);
    const next=this.ready.get(key);
    const t=prev?clamp((r.s+27)/36,0,1):1;
    const light=t<.5?prev:c;
    if(this.region!==light.region){
      this.region=light.region;
      m.scene.fog.color.set(light.fog);
      m.scene.fog.far=light.region.sky==='whiteout'?130:232;
      illuminate(m,light);
    }
    const texture=this.ready.get(light.region.sky);
    if(texture && this.reflection!==texture){
      this.reflection=texture;
      m.rider.reflect(texture);
    }
    const sky=next&&old&&t<1?this.blend(old,next,t):next||old;
    if(sky && m.sky!==sky){
      sky.repeat.copy(m.sky.repeat);
      sky.offset.copy(m.sky.offset);
      sky.updateMatrix();
      m.sky=m.scene.background=m.skyMap.value=sky;
      m.skyUV.value=sky.matrix;
    }
    this.flurry(r,this.region.sky);
  }
  flurry(r,sky) {
    const {m,flakes,particle:p}=this;
    const progress=r.grind?.progress;
    const slide=r.rail?.secret==='slide' && progress>.21 && progress<.84;
    const storm=sky==='whiteout'||slide,fire=sky==='caldera'&&!slide;
    const count=storm?320:fire?76:sky==='moonwood'?64:sky==='icefalls'?42:0;
    const indoors=r.rail?.secret==='ice' && progress>.27 && progress<.8;
    flakes.visible=!!count && !indoors && !m.settings.lowMotion;
    if(!flakes.visible)return;
    const cam=m.camera;
    const t=r.time;
    flakes.material.color.set(fire?'#ff9f32':'#efffff');
    const intensity=slide?Math.sin(Math.PI*(progress-.21)/.63):1;
    flakes.material.opacity=(storm?.81:fire?.9:.68)*intensity;
    flakes.count=count;
    for(let i=0;i<count;i++){
      const [u,v,w,j]=this.seeds[i];
      const d=2+((w+12-t*(storm?.36:.21))%1+1)%1*29;
      // Keep the eye of the slide to the side of the board. A few
      // broad puffs of powder roll over each other behind the spray.
      const cloud=slide && i<44;
      const x=cloud?r.rail.hand*d*(.74+u*1.19-.26*intensity+.13*Math.sin(t*4+v*12)):
        ((u+t*(storm?.26:.026)*(1+j))%1-.5)*d*3.05;
      const y=cloud?d*(v*.68-.48+.2*Math.sin(t*3+j*12)):
        (((v+12-t*(fire?-.2:.13)*(1+j))%1+1)%1-.5)*d*1.49;
      p.position.set(x,y,-d).applyQuaternion(cam.quaternion).add(cam.position);
      p.quaternion.copy(cam.quaternion);
      p.rotateZ(storm?1.02:.04);
      const size=cloud?d*(.39+j*.33):Math.min(.019*d,.042+j*.064);
      p.scale.set(size,size*(cloud?1:storm?2:1.16),1);
      p.updateMatrix();
      flakes.setMatrixAt(i,p.matrix);
    }
    flakes.instanceMatrix.needsUpdate=true;
  }
}
