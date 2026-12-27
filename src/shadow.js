import * as THREE from 'three';
import { clamp, PIPE } from './course.js';
import { snow } from './loose-board.js';

// A single soft silhouette projected parallel to the sun. Rasterise the
// joint capsules into a small reusable mask. Intersecting limbs combine
// by coverage, so crossing the arms never makes a darker stripe.
const W=112,H=64;
const n=new THREE.Vector3(),u=new THREE.Vector3(),v=new THREE.Vector3();
const base=new THREE.Vector3(),work=new THREE.Vector3(),origin=new THREE.Vector3();
const basis=new THREE.Matrix4();

export class SunShadow {
  constructor(scene) {
    this.bytes=new Uint8Array(W*H*4).fill(255);
    const map=new THREE.DataTexture(this.bytes,W,H);
    map.minFilter=map.magFilter=THREE.LinearFilter;
    map.needsUpdate=true;
    // Share the 40 terrain samples across the 56 triangles. Both
    // renderers read the same expanded dynamic position buffer.
    const grid=new THREE.PlaneGeometry(1,1,7,4);
    this.indices=grid.index.array;
    this.grid=grid.attributes;
    const geo=grid.toNonIndexed();
    geo.attributes.position.setUsage(THREE.DynamicDrawUsage);
    this.mesh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({
      map,transparent:true,depthWrite:false,color:'#24447b',side:THREE.DoubleSide
    }));
    this.mesh.material.forceSinglePass=true;
    this.mesh.visible=false;
    this.mesh.frustumCulled=false;
    this.joints=Array.from({length:19},()=>new THREE.Vector3());
    scene.add(this.mesh);
  }
  stroke(a,b,size,stretch=1) {
    const pixels=this.bytes;
    const dx=(b.x-a.x)/stretch,dy=b.y-a.y;
    const inv=1/(dx*dx+dy*dy||1);
    const blur=.94+Math.min(3.4,.46*(a.z+b.z));
    const r=size+blur;
    const l=Math.max(0,Math.floor(Math.min(a.x,b.x)-r*stretch));
    const h=Math.min(W,Math.ceil(Math.max(a.x,b.x)+r*stretch));
    const top=Math.max(0,Math.floor(Math.min(a.y,b.y)-r));
    const end=Math.min(H,Math.ceil(Math.max(a.y,b.y)+r));
    for(let y=top;y<end;y++){
      for(let x=l,i=(y*W+l)*4+3;x<h;x++,i+=4){
        const px=(x-a.x)/stretch,py=y-a.y;
        const t=clamp((px*dx+py*dy)*inv,0,1);
        const d=(px-t*dx)**2+(py-t*dy)**2;
        if(d>=r*r)continue;
        const f=Math.min(1,(r-Math.sqrt(d))/(2*blur));
        pixels[i]=Math.max(pixels[i],255*f*f*(3-2*f));
      }
    }
  }
  update(r,rider,contact,light) {
    const {mesh,joints}=this;
    mesh.visible=false;
    if(!contact.visible)return;
    n.set(0,0,1).applyQuaternion(contact.quaternion);
    const sun=work.copy(light.position).normalize();
    const facing=n.dot(sun);
    if(facing<.25)return;
    const c=r.course;
    base.set(c.center(r.s)+r.x,contact.position.y,-r.s);
    if(r.pipe||r.fall)base.copy(contact.position);
    const altitude=Math.max(0,work.subVectors(rider.root.position,base).dot(n));
    if(altitude>=4.8)return;
    // Orient the longer texture axis down the projected light ray.
    u.copy(light.position).normalize().negate().addScaledVector(n,facing);
    const tan=u.length()/facing;
    if(tan<.001)return;
    u.normalize();
    v.crossVectors(n,u);
    const length=3.5+1.92*tan;
    const center=(altitude+.84)*tan;
    const sx=W/length,sy=H/3.42;
    origin.copy(base).addScaledVector(u,center);
    mesh.position.copy(origin);
    mesh.quaternion.setFromRotationMatrix(basis.makeBasis(u,v,n));
    const {position,uv}=this.grid;
    for(let k=0;k<position.count;k++){
      const x=(uv.getX(k)-.5)*length,y=(uv.getY(k)-.5)*3.42;
      const p=work.copy(origin).addScaledVector(u,x).addScaledVector(v,y);
      let lift=0;
      if(r.pipe){
        // The pipe curves away from a tangent decal, even when the
        // surface is vertical. Measure distance radially to the bowl.
        // Replays store the lane number, not the live pipe's getters.
        const dx=Math.max(0,Math.abs(p.x-c.centers[r.pipe.lane])-PIPE.flat);
        lift=Math.hypot(dx,PIPE.radius+c.slope(-p.z)-p.y)-PIPE.radius+.068;
      } else if(n.y>.55) {
        const h=snow(c,r.first,p.x,p.z);
        if(!Number.isFinite(h))return;
        lift=(h+.069-p.y)*n.y;
      }
      position.setXYZ(k,x,y,clamp(lift,-.29,.55));
    }
    const out=mesh.geometry.attributes.position;
    for(let k=0;k<this.indices.length;k++)out.copyAt(k,position,this.indices[k]);
    out.needsUpdate=true;
    for(let i=3;i<this.bytes.length;i+=4)this.bytes[i]=0;
    rider.root.updateWorldMatrix(true,true);
    let index=0;
    const project=(object,x=0,y=0,z=0)=>{
      const p=work.set(x,y,z).applyMatrix4(object.matrixWorld).sub(base);
      const dz=Math.max(0,p.dot(n));
      return joints[index++].set((p.dot(u)+dz*tan-center)*sx+W/2-.5,p.dot(v)*sy+H/2-.5,dz);
    };
    const bone=(a,b,radius)=>this.stroke(a,b,radius*sy,sx/sy);
    const head=project(rider.head,0,.16,.02);
    const hip=project(rider.body),chest=project(rider.body,0,.32);
    this.stroke(head,head,.168*sy,sx/sy/facing);
    bone(chest,head,.115);
    bone(chest,hip,.213);
    for(const limb of rider.limbs){
      const shoulder=project(limb.upper),elbow=project(limb.lower);
      const knee=project(limb.calf),ankle=project(limb.boot);
      bone(chest,shoulder,.131);
      bone(shoulder,elbow,.111);
      bone(elbow,project(limb.glove,0,.11),.094);
      const thigh=project(limb.top);
      bone(hip,thigh,.126);
      bone(thigh,knee,.139);
      bone(knee,ankle,.122);
      bone(ankle,project(limb.boot,0,-.079,.14),.106);
    }
    if(!r.fall?.loose)bone(project(rider.deck,-.8,.064),project(rider.deck,.8,.064),.147);
    mesh.material.map.needsUpdate=true;
    mesh.material.opacity=(c.index===2?.34:.52)*Math.min(1,(facing-.25)*5)*clamp(1-altitude/4.8,0,1);
    mesh.material.color.set(c.index===1||c.megaPark?'#362f66':c.pipe?'#142e6f':'#234875');
    mesh.visible=true;
  }
}
