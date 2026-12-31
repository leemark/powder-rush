// A small rasterizer for machines without accelerated WebGL. It consumes
// the same Three scene, camera, instance transforms and textures. A shared
// depth buffer keeps the course, rider and jumps in the same 3D space.
import * as THREE from 'three';
import { clamp } from './course.js';

const table = new Uint8Array(4096);
for (let i=0;i<table.length;i++) {
  const x=i/(table.length-1);
  table[i]=Math.round(255*(x<=.0031308?12.92*x:1.055*x**(1/2.4)-.055));
}
const srgb = value=>table[Math.min(4095,value*4095|0)];
const packed = (r,g,b)=> (0xff000000 | b<<16 | g<<8 | r);
const mix8 = (a,b,w) => (a+((b-a)*w>>8))&255;
const pixels = (src,w,h)=>{
  const cvs=document.createElement('canvas');
  cvs.width=w;cvs.height=h;
  const ctx=cvs.getContext('2d',{willReadFrequently:true});
  ctx.imageSmoothingQuality='high';
  ctx.drawImage(src,0,0,w,h);
  return new Uint32Array(ctx.getImageData(0,0,w,h).data.buffer);
};
const temp=new THREE.Matrix4(), world=new THREE.Matrix4(), modelView=new THREE.Matrix4();
const normal=new THREE.Matrix3(),viewLight=new THREE.Vector3(),light=new THREE.Vector3();
const color=new THREE.Color();

export class SoftwareRenderer {
  constructor(canvas) {
    this.ctx=canvas.getContext('2d',{alpha:false});
    this.canvas=canvas;
    this.cache=new WeakMap();
    this.indexed=new WeakMap();
    this.info={render:{calls:0,triangles:0,frame:0}};
    this.translucent=[];
    this.opaque=[];
    this.frustum=new THREE.Frustum();
    this.bounds=new THREE.Box3();
    this.draw=node=>{
      if(!node.isMesh) return;
      if(Object.hasOwn(node,'onBeforeRender'))node.onBeforeRender(this,null,this.camera);
      if(node.isInstancedMesh) {
        for(let i=0;i<node.count;i++){
          node.getMatrixAt(i,temp);
          world.multiplyMatrices(node.matrixWorld,temp);
          if(node.instanceColor) node.getColorAt(i,color);
          this.mesh(node,world,node.instanceColor?color:node.material.color,node.geometry.attributes.fade?.array[i]);
        }
      } else this.mesh(node,node.matrixWorld,node.material.color);
    };
  }
  setSize(w,h) {
    if (this.width===w && this.height===h)return;
    this.canvas.width=this.width=w;
    this.canvas.height=this.height=h;
    this.image=this.ctx.createImageData(w,h);
    this.buffer=new Uint32Array(this.image.data.buffer);
    this.depth=new Float32Array(w*h);
    this.radial=new Float32Array(w);
    this.edgeLo=new Uint16Array(h);
    this.edgeHi=new Uint16Array(h);
    this.sky=null;
  }
  backdrop(map) {
    const w=this.width,h=this.height;
    const sw=Math.ceil(w/map.repeat.x);
    const sh=Math.ceil(h/map.repeat.y);
    if(this.sky!==map.image || this.skyVersion!==map.version || this.sw!==sw || this.sh!==sh) {
      this.skyVersion=map.version;
      this.sky=map.image;
      this.skyData=pixels(this.sky,sw,sh);
      this.sw=sw;this.sh=sh;
    }
    const x=clamp(Math.round(sw*map.offset.x),0,sw-w);
    const y=Math.round(sh*(1-map.offset.y-map.repeat.y));
    this.skyStart=x+y*sw;
    const bottom=Math.min(h,sh-y);
    for(let row=0;row<bottom;row++) {
      const start=x+Math.max(0,row+y)*sw;
      this.buffer.set(this.skyData.subarray(start,start+w),row*w);
    }
    this.buffer.fill(packed(this.fr,this.fg,this.fb),bottom*w);
  }
  // Match the WebGL skyline fade. Use the shared depth buffer to blend
  // only the visible surface, and leave airborne snow spray in front.
  horizon(near,far){
    const {width:w,height:h,buffer,depth,focal,sw,sh,skyData,skyStart}=this;
    const maxZ=this.horizonZ,radial=this.radial,near2=near*near,far2=far*far;
    for(let x=0;x<w;x++)radial[x]=((x-w*.5)/focal)**2;
    for(let y=0;y<h;y++){
      const start=this.edgeLo[y],end=this.edgeHi[y];
      if(start>=end)continue;
      const row=skyStart+y*sw;
      if(row<0 || row+w>sw*sh)continue;
      const dy=1+((y-h*.5)/focal)**2;
      for(let x=start,i=w*y+start;x<end;x++,i++){
        const z=depth[i];
        if(!z || z>=maxZ)continue;
        const r2=dy+radial[x],z2=z*z;
        if(r2<=near2*z2)continue;
        const sky=skyData[row+x];
        if(r2>=far2*z2){buffer[i]=sky;continue}
        const t=(Math.sqrt(r2)/z-near)/(far-near);
        const f=Math.round(256*t*t*(3-2*t)),p=buffer[i];
        buffer[i]=packed(mix8(p&255,sky&255,f),mix8((p>>8)&255,(sky>>8)&255,f),mix8((p>>16)&255,(sky>>16)&255,f));
      }
    }
  }
  render(scene,camera) {
    scene.updateMatrixWorld();
    camera.updateMatrixWorld();
    this.info.render.frame++;this.info.render.calls=0;this.info.render.triangles=0;
    this.camera=camera;
    this.frustum.setFromProjectionMatrix(temp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    this.focal=camera.projectionMatrix.elements[5]*.5*this.height;
    this.fr=srgb(scene.fog.color.r);this.fg=srgb(scene.fog.color.g);this.fb=srgb(scene.fog.color.b);
    this.near=scene.fog.near;this.span=scene.fog.far-scene.fog.near;
    this.backdrop(scene.background);
    this.depth.fill(0);
    const key=scene.children.find(n=>n.isDirectionalLight);
    viewLight.copy(key.position).normalize().transformDirection(camera.matrixWorldInverse);
    const range=scene.userData.horizon;
    this.opaque.length=this.translucent.length=0;
    this.horizonZ=range?Math.hypot(1,.5*this.width/this.focal,.5*this.height/this.focal)/range.x:0;
    this.edgeLo.fill(this.width);
    this.edgeHi.fill(0);
    scene.traverseVisible(node=>{
      if(!node.isMesh || (node.frustumCulled && !this.frustum.intersectsObject(node)))return;
      // The outer pipe sections include long, thin strips of hillside.
      // Their spheres can fill the view even with every vertex offscreen.
      let distance=0;
      if(range && node.frustumCulled && !node.isInstancedMesh && node.geometry.attributes.position.count>480){
        if(!node.geometry.boundingBox)node.geometry.computeBoundingBox();
        const box=this.bounds.copy(node.geometry.boundingBox).applyMatrix4(node.matrixWorld);
        distance=box.distanceToPoint(camera.position);
        if(distance>range.y || !this.frustum.intersectsBox(box))return;
      }
      if(node.material.transparent)this.translucent.push(node);
      else {
        node.userData.softwareDistance=distance;
        this.opaque.push(node);
      }
    });
    // Shade the nearest lanes first. The opaque snow wall often hides
    // almost the entire rail yard and several other pipes behind it.
    this.opaque.sort((a,b)=>a.userData.softwareDistance-b.userData.softwareDistance);
    for(const node of this.opaque)this.draw(node);
    if(range)this.horizon(range.x,range.y);
    this.horizonZ=0;
    for(const node of this.translucent)this.draw(node);
    this.ctx.putImageData(this.image,0,0);
  }
  mesh(node,transform,baseColor,fade=1) {
    let geom=node.geometry;
    const mat=node.material;
    this.additive=mat.blending===THREE.AdditiveBlending;
    if (geom.index) {
      if(!this.indexed.has(geom)) this.indexed.set(geom,geom.toNonIndexed());
      geom=this.indexed.get(geom);
    }
    const pos=geom.attributes.position.array, col=geom.attributes.color?.array;
    const uv=geom.attributes.uv?.array, norms=geom.attributes.normal?.array;
    const m=modelView.multiplyMatrices(this.camera.matrixWorldInverse,transform).elements;
    const lit=!!(norms && mat.isMeshLambertMaterial);
    const cull=mat.side===THREE.FrontSide;
    const finishes=mat.userData.finishes, lamp=mat.userData.lamp;
    const n=lit?normal.getNormalMatrix(modelView).elements:null;
    this.info.render.calls++;this.info.render.triangles+=pos.length/9;
    this.texture=null;
    this.raw=!!mat.map?.isDataTexture;
    this.mask=!!mat.userData.mask;
    this.opacity=mat.opacity*fade;
    this.depthWrite=mat.depthWrite;
    this.alphaTest=mat.alphaTest*255;
    this.snow=false;
    this.mipScale=0;
    if(mat.map?.isDataTexture && uv){
      const {width,height,data}=mat.map.image;
      this.tw=width;
      this.th=height;
      if(!this.cache.has(data))this.cache.set(data,new Uint32Array(data.buffer));
      this.texture=this.cache.get(data);
    } else if(mat.map && uv) {
      const source=mat.map.image;
      this.snow=mat.map.wrapS===THREE.RepeatWrapping;
      this.mipScale=mat.userData.mipScale||0;
      const w=this.snow?512:source.width, h=this.snow?512:source.height;
      if (!this.cache.has(source)){
        const data=this.snow || this.mipScale?[512,256,128].map(n=>pixels(source,n,n)):pixels(source,w,h);
        // Bake signed RGB offsets into each snow mip. A texel can then
        // shade a full packed pixel with one addition and no channel math.
        if(this.snow)for(const level of data)for(let i=0;i<level.length;i++){
          const f=level[i];
          const d=clamp(((f&255)-170)*.54+((f>>8&255)-170)*.19+((f>>16&255)-170)*.41|0,-47,14);
          level[i]=d+((d*.81)|0)*256+((d*.6)|0)*65536;
        }
        this.cache.set(source,data);
      }
      if(this.snow || this.mipScale)this.mips=this.cache.get(source);
      this.texture=this.snow || this.mipScale?this.mips[0]:this.cache.get(source);
      this.tw=w;this.th=h;
    }
    const minArea=this.snow?.002:lit?.78:finishes?1.3:.52;
    const cr=baseColor.r,cg=baseColor.g,cb=baseColor.b;
    const width=this.width,height=this.height,hw=width*.5,hh=height*.5;
    const f=this.focal;
    const fx=hw/f,fy=hh/f;
    for(let i=0,j=0;i<pos.length;i+=9,j+=6) {
      const x0=pos[i],y0=pos[i+1],z0=pos[i+2];
      const x1=pos[i+3],y1=pos[i+4],z1=pos[i+5];
      const x2=pos[i+6],y2=pos[i+7],z2=pos[i+8];
      let az=-m[2]*x0-m[6]*y0-m[10]*z0-m[14];
      let bz=-m[2]*x1-m[6]*y1-m[10]*z1-m[14];
      let cz=-m[2]*x2-m[6]*y2-m[10]*z2-m[14];
      if((az<=.08 && bz<=.08 && cz<=.08) || (az>238 && bz>238 && cz>238))continue;
      const ax=m[0]*x0+m[4]*y0+m[8]*z0+m[12];
      const bx=m[0]*x1+m[4]*y1+m[8]*z1+m[12];
      const cx=m[0]*x2+m[4]*y2+m[8]*z2+m[12];
      if(ax< -fx*az && bx< -fx*bz && cx< -fx*cz || ax>fx*az && bx>fx*bz && cx>fx*cz) continue;
      const ay=m[1]*x0+m[5]*y0+m[9]*z0+m[13];
      const by=m[1]*x1+m[5]*y1+m[9]*z1+m[13];
      const cy=m[1]*x2+m[5]*y2+m[9]*z2+m[13];
      if(ay< -fy*az && by< -fy*bz && cy< -fy*cz || ay>fy*az && by>fy*bz && cy>fy*cz)continue;
      // Perspective projection and trivial clipping. Triangles crossing the
      // near plane are rare, and use the clipped polygon path below.
      const crossing=az<=.08||bz<=.08||cz<=.08;
      const iz=1/az,jz=1/bz,kz=1/cz;
      const x=hw+ax*f*iz, y=hh-ay*f*iz;
      const u=hw+bx*f*jz, v=hh-by*f*jz;
      const q=hw+cx*f*kz, t=hh-cy*f*kz;
      const area=(u-x)*(t-y)-(q-x)*(v-y);
      if(!crossing && (cull ? area>-minArea : Math.abs(area)<minArea))continue;
      let power=1;
      if(lit) {
        const a=norms[i]+norms[i+3]+norms[i+6];
        const b=norms[i+1]+norms[i+4]+norms[i+7];
        const d=norms[i+2]+norms[i+5]+norms[i+8];
        light.set(n[0]*a+n[3]*b+n[6]*d,n[1]*a+n[4]*b+n[7]*d,n[2]*a+n[5]*b+n[8]*d).normalize();
        if(area>0)light.negate();
        power=.48+.22*light.y+.82*Math.max(0,light.dot(viewLight))+.2*Math.max(0,-light.z);
      }
      let r=cr*power,g=cg*power,b=cb*power;
      if(col) {
        if(this.snow || this.mipScale && !finishes){
          r*=(col[i]+col[i+3]+col[i+6])/3;
          g*=(col[i+1]+col[i+4]+col[i+7])/3;
          b*=(col[i+2]+col[i+5]+col[i+8])/3;
        } else {r*=col[i];g*=col[i+1];b*=col[i+2]}
      }
      const dist=(az+bz+cz)/3;
      if(lamp){
        const d=Math.hypot((ax+bx+cx)/3,(ay+by+cy)/3,dist);
        if(d>=100)continue;
        this.opacity=clamp((100-d)/48,0,1);
      }
      const a=clamp((dist-this.near)/this.span,0,1),fog=a*a*(3-2*a);
      const red=Math.round(srgb(r)*(1-fog)+this.fr*fog);
      const green=Math.round(srgb(g)*(1-fog)+this.fg*fog);
      const blue=Math.round(srgb(b)*(1-fog)+this.fb*fog);
      this.red=red;this.green=green;this.blue=blue;
      this.fill=this.snow?packed(Math.min(red,241),Math.min(green,244),Math.min(blue,247)):packed(red,green,blue);
      this.useTex=!!this.texture && (!this.snow||dist<53) && (!finishes||uv[j]>0 && dist<55);
      if(this.useTex && this.snow) {
        const level=dist>28?2:dist>14?1:0;
        this.tw=512>>level;
        this.texture=this.mips[level];
      }
      if(this.useTex && this.mipScale) {
        const range=dist/this.mipScale;
        const level=range>47?2:range>24?1:0;
        this.tw=512>>level;
        this.texture=this.mips[level];
      }
      this.texFog=this.useTex && !this.snow?fog:0;
      if (crossing) {
        const points=[[ax,ay,az,uv?.[j]||0,uv?.[j+1]||0],[bx,by,bz,uv?.[j+2]||0,uv?.[j+3]||0],
          [cx,cy,cz,uv?.[j+4]||0,uv?.[j+5]||0]];
        this.clip(points);continue;
      }
      if(this.useTex) {
        this.tri(x,y,iz,u,v,jz,q,t,kz,uv[j]*iz,uv[j+1]*iz,uv[j+2]*jz,uv[j+3]*jz,uv[j+4]*kz,uv[j+5]*kz);
      } else this.tri(x,y,iz,u,v,jz,q,t,kz,0,0,0,0,0,0);
    }
  }
  clip(points) {
    const verts=[];
    let last=points[2];
    for(const current of points){
      if((current[2]>.08)!==(last[2]>.08)){
        const k=(.08-last[2])/(current[2]-last[2]);
        verts.push(current.map((v,i)=>last[i]+k*(v-last[i])));
      }
      if(current[2]>.08)verts.push(current);
      last=current;
    }
    const uv = [];
    const coords = verts.map(([x,y,z,s,t])=>{
      uv.push(s/z,t/z);
      return [this.width*.5+this.focal*x/z,this.height*.5-this.focal*y/z,1/z];
    });
    for(let i=2;i<coords.length;i++) this.tri(...coords[0],...coords[i-1],...coords[i],uv[0],uv[1],...uv.slice(2*i-2,2*i+2));
  }

  // Scanline depth and texture coordinates are linear in reciprocal z.
  tri(x0,y0,z0,x1,y1,z1,x2,y2,z2,u0,v0,u1,v1,u2,v2) {
    const dx1=x1-x0,dy1=y1-y0,dx2=x2-x0,dy2=y2-y0;
    const area=dx1*dy2-dx2*dy1;
    if(Math.abs(area)<(this.snow?.002:.23))return;
    const minY=Math.max(0,Math.ceil(Math.min(y0,y1,y2)-.5));
    const maxY=Math.min(this.height,Math.ceil(Math.max(y0,y1,y2)-.5));
    if(minY>=maxY)return;
    // Only visit scanlines that might contain distant surfaces when
    // compositing the skyline. Most of the frame is nearby snow.
    if(Math.min(z0,z1,z2)<this.horizonZ){
      const left=Math.max(0,Math.min(x0,x1,x2)|0),right=Math.min(this.width,Math.ceil(Math.max(x0,x1,x2)));
      for(let y=minY;y<maxY;y++){
        if(left<this.edgeLo[y])this.edgeLo[y]=left;
        if(right>this.edgeHi[y])this.edgeHi[y]=right;
      }
    }
    const dzx=((z1-z0)*dy2-(z2-z0)*dy1)/area;
    const dzy=(dx1*(z2-z0)-dx2*(z1-z0))/area;
    const originX=x0,originY=y0;
    const w=this.width;
    let dux=0,dvx=0,duy=0,dvy=0;
    const tex=this.useTex?this.texture:null;
    // Texture colour modulates the surface, never the distant mist.
    const fr=this.fr*this.texFog,fg=this.fg*this.texFog,fb=this.fb*this.texFog;
    if(tex) {
      dux=((u1-u0)*dy2-(u2-u0)*dy1)/area;
      dvx=((v1-v0)*dy2-(v2-v0)*dy1)/area;
      duy=(dx1*(u2-u0)-dx2*(u1-u0))/area;
      dvy=(dx1*(v2-v0)-dx2*(v1-v0))/area;
    }
    let tmp;
    if(y0>y1){tmp=x0;x0=x1;x1=tmp;tmp=y0;y0=y1;y1=tmp}
    if(y1>y2){tmp=x1;x1=x2;x2=tmp;tmp=y1;y1=y2;y2=tmp}
    if(y0>y1){tmp=x0;x0=x1;x1=tmp;tmp=y0;y0=y1;y1=tmp}
    const left=(x2-x0)/(y2-y0);
    const top=(x1-x0)/(y1-y0||1);
    const lower=(x2-x1)/(y2-y1||1);
    const fill=this.fill, depth=this.depth, buf=this.buffer;
    const tw=this.tw, th=this.th;
    const snow=this.snow;
    const raw=this.raw;
    const opacity=this.opacity,alphaTest=this.alphaTest,write=this.depthWrite;
    const r=this.red,g=this.green,b=this.blue;
    const opaqueMap=this.mipScale;
    const mask=tw-1;
    const tintMask=this.mask;
    // Trees and cliffs share square power-of-two textures. Their
    // visible pixels are opaque, so they need no destination read.
    const red=r-fr|0,green=g-fg|0,blue=b-fb|0;
    const haze=packed(fr|0,fg|0,fb|0);
    for(let row=minY;row<maxY;row++) {
      const y=row+.5;
      const xp=x0+(y-y0)*left;
      const xq=y<y1?x0+(y-y0)*top:x1+(y-y1)*lower;
      const x=Math.max(0,Math.ceil(Math.min(xp,xq)-.5));
      const limit=Math.min(w,Math.ceil(Math.max(xp,xq)-.5));
      if(limit<=x) continue;
      const offset=x+.5-originX, dy=y-originY;
      const last=row*w+limit;
      let z=z0+offset*dzx+dy*dzy;
      let i=row*w+x;
      if(!tex && opacity===1) {
        for(;i<last;i++,z+=dzx) {
          if(depth[i]<z){buf[i]=fill;depth[i]=z}
        }
      } else if(tex && opaqueMap) {
        let u=u0+offset*dux+dy*duy;
        let v=v0+offset*dvx+dy*dvy;
        for(;i<last;i++,z+=dzx,u+=dux,v+=dvx) {
          if(depth[i]>=z)continue;
          const scale=tw/z;
          const pixel=tex[((u*scale)&mask)+((~(v*scale))&mask)*tw];
          if((pixel>>>24)<100)continue;
          buf[i]=haze+((pixel&255)*red>>8)+(((pixel>>>8)&255)*green&65280)+((((pixel>>>16)&255)*blue&65280)<<8);
          depth[i]=z;
        }
      } else if(tex && raw) {
        // Bilinear coverage keeps the small live silhouette smooth at
        // close range. The mask's RGB is always white.
        let u=u0+offset*dux+dy*duy;
        let v=v0+offset*dvx+dy*dvy;
        for(;i<last;i++,z+=dzx,u+=dux,v+=dvx) {
          if(depth[i]>=z)continue;
          const inv=1/z;
          const tx=tw*u*inv-.5,ty=th*v*inv-.5;
          const ix=tx|0,iy=ty|0,k=iy*tw+ix;
          if(tx<0 || ty<0 || ix>=tw-1 || iy>=th-1)continue;
          const aa=tex[k]>>>24,ab=tex[k+1]>>>24;
          const ba=tex[k+tw]>>>24,bb=tex[k+tw+1]>>>24;
          if(!(aa|ab|ba|bb))continue;
          const f=tx-ix,lo=aa+(ab-aa)*f,hi=ba+(bb-ba)*f;
          const alpha=(lo+(hi-lo)*(ty-iy))*opacity|0;
          const p=buf[i];
          buf[i]=packed(mix8(p&255,r,alpha),mix8(p>>8&255,g,alpha),mix8(p>>16&255,b,alpha));
        }
      } else if(tex && tintMask) {
        let u=u0+offset*dux+dy*duy;
        let v=v0+offset*dvx+dy*dvy;
        for(;i<last;i++,z+=dzx,u+=dux,v+=dvx) {
          if(depth[i]>=z)continue;
          const inv=tw/z;
          const a=(tex[(u*inv&mask)+(~(v*inv)&mask)*tw]>>>24)*opacity|0;
          if(a<3)continue;
          const p=buf[i];
          buf[i]=packed(mix8(p&255,r,a),mix8(p>>8&255,g,a),mix8(p>>16&255,b,a));
        }
      } else if(tex && snow) {
        let u=u0+offset*dux+dy*duy;
        let v=v0+offset*dvx+dy*dvy;
        for(;i<last;i++,z+=dzx,u+=dux,v+=dvx) {
          if(depth[i]>=z)continue;
          const scale=tw/z;
          buf[i]=fill+tex[((u*scale)&mask)+((-v*scale)&mask)*tw];
          depth[i]=z;
        }
      } else {
        let u=u0+offset*dux+dy*duy;
        let v=v0+offset*dvx+dy*dvy;
        for(;i<last;i++,z+=dzx,u+=dux,v+=dvx) {
          if(depth[i]>=z)continue;
          let alpha=255, out=fill;
          if(tex) {
            const tx=clamp(tw*u/z|0,0,tw-1);
            const ty=clamp(th*(1-v/z)|0,0,th-1);
            const sample=tex[ty*tw+tx];
            alpha=sample>>>24;
            if(!alpha||alpha<alphaTest)continue;
            out=packed(((sample&255)*(r-fr)/255+fr)|0,(((sample>>8)&255)*(g-fg)/255+fg)|0,
              (((sample>>16)&255)*(b-fb)/255+fb)|0);
          }
          if(opacity!==1 || alpha!==255) {
            const p=buf[i],a=alpha*opacity|0;
            if(this.additive) {
              out=packed(Math.min(255,(p&255)+((out&255)*a>>8)),
                Math.min(255,((p>>8)&255)+(((out>>8)&255)*a>>8)),Math.min(255,((p>>16)&255)+(((out>>16)&255)*a>>8)));
            }else out=packed(mix8(p&255,out&255,a),mix8((p>>8)&255,(out>>8)&255,a),mix8((p>>16)&255,(out>>16)&255,a));
          }
          buf[i]=out;
          if(write)depth[i]=z;
        }
      }
    }
  }
}

