import * as THREE from 'three';

// All scenery in a section is packed into a handful of static buffers.
// Shapes can use either linear RGB triples or standard sRGB color strings.
const palette = new Map();
export function rgb(c) {
  if (Array.isArray(c)) return c;
  if (!palette.has(c)) palette.set(c, new THREE.Color(c).toArray());
  return palette.get(c);
}
export function tint(a,b,t) {
  a = rgb(a); b = rgb(b);
  return [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t];
}
export const plus = (a, b) => [a[0]+b[0], a[1]+b[1], a[2]+b[2]];
export const sub = (a, b) => [a[0]-b[0], a[1]-b[1], a[2]-b[2]];
export const mul = (a, k) => [a[0]*k,a[1]*k,a[2]*k];
export const norm = a => mul(a, 1 / (Math.hypot(...a) || 1));
export const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const uv0=[0,0],uv1=[1,0],uv2=[1,1],uv3=[0,1];
// Mirror long surfaces at each atlas boundary to hide repeat seams.
export const panelUV=i=>Math.abs(1-(i%8)*.25);
export class Geo {
  constructor() { this.p = []; this.c = []; this.tex = null; }
  vertex(p, shade, uv) {
    if (uv) {
      if (!this.tex) this.tex = [];
      while(this.tex.length<this.p.length/3*2)this.tex.push(0,0);
      this.tex.push(...uv);
    }
    this.p.push(...p);
    this.c.push(...rgb(shade));
  }
  tri(a,b,c,color) {
    const col = rgb(color);
    this.p.push(...a,...b,...c);
    this.c.push(...col,...col,...col);
  }
  quad(a,b,c,d,color) {
    this.tri(a,b,c,color);
    this.tri(c,d,a,color);
  }
  panel(a,b,c,d,color='#ffffff',t0=uv0,t1=uv1,t2=uv2,t3=uv3) {
    this.vertex(a,color,t0); this.vertex(b,color,t1); this.vertex(c,color,t2);
    this.vertex(c,color,t2); this.vertex(d,color,t3); this.vertex(a,color,t0);
  }
  // Solids and mapped panels share a single draw. UV (0,0) is
  // reserved for solid colour. The four inset patches avoid bleeding
  // the adjacent material into a rail as it recedes down the slope.
  finish(kind,a,b,c,d,color,lo=0,hi=1) {
    const u=kind==='paint'||kind==='timber'?.51:.01;
    const v=kind==='timber'||kind==='concrete'?.01:.51;
    const bottom=v+.48*lo,top=v+.48*hi;
    this.panel(a,b,c,d,color,[u,bottom],[u+.48,bottom],[u+.48,top],[u,top]);
  }
  // UVs of the soft strip in the lower half of the shadow atlas.
  band(a,b,c,d,color) {
    this.panel(a,b,c,d,color,[.304,.04],[.99,.04],[.99,.19],[.304,.19]);
  }
  box(x,y,z,w,h,d,color, angle=0) {
    const cs = Math.cos(angle), sn = Math.sin(angle);
    const p = (i,j,k) => [x+(cs*i*w+sn*k*d)*.5,y+j*h*.5,z+(cs*k*d-sn*i*w)*.5];
    const a=p(-1,-1,1),b=p(1,-1,1),c=p(1,1,1),e=p(-1,1,1);
    const f=p(-1,-1,-1),g=p(1,-1,-1),l=p(1,1,-1),m=p(-1,1,-1);
    const multi = typeof color === 'object' && color.top;
    const front = multi ? color.front : color, side = multi ? color.side : color;
    this.quad(a,b,c,e,front); this.quad(g,f,m,l,front);
    this.quad(b,g,l,c,side); this.quad(f,a,e,m,side);
    this.quad(e,c,l,m,multi ? color.top : color);
    this.quad(f,g,b,a,side);
  }
  // A row is [height, half width, half depth, x offset, z offset].
  // Passing a callback lets clothing seams and snow layers share vertices.
  rings(rows, color, n = 12, offset = Math.PI/n) {
    let prev;
    for (let j=0;j<rows.length;j++) {
      const [y,rx,rz=rx,cx=0,cz=0] = rows[j];
      const ring=[];
      for (let i=0;i<n;i++) {
        const a = i * 2 * Math.PI / n + offset;
        ring.push([cx + rx*Math.sin(a),y,cz+rz*Math.cos(a)]);
      }
      if (prev) for (let i=0;i<n;i++) {
        const k=(i+1)%n;
        const fill = typeof color === 'function' ? color(j-1,i) : color;
        if (fill) this.quad(prev[i],prev[k],ring[k],ring[i],fill);
      }
      if (j === 0 || j === rows.length-1) for (let i=2;i<n;i++) {
        const fill = typeof color === 'function' ? color(j===0?0:j-1,i) : color;
        if (fill) this.tri(ring[0],ring[j?i-1:i],ring[j?i:i-1],fill);
      }
      prev=ring;
    }
  }
  ball(x,y,z,rx,ry,rz,c,n=10,levels=6) {
    const rows=[];
    for (let j=0;j<=levels;j++) {
      const t = (j/levels-.5)*Math.PI;
      rows.push([y+ry*Math.sin(t),rx*Math.cos(t),rz*Math.cos(t),x,z]);
    }
    this.rings(rows,c,n);
  }
  pipe(a,b,r,color,n=6,r2=r) {
    const axis = norm(sub(b,a));
    const u = norm(cross(axis, Math.abs(axis[2])>.92 ? [1,0,0] : [0,0,1]));
    const v = cross(u,axis);
    let prev,prev2;
    for (let i=0;i<=n;i++) {
      const angle=i*Math.PI*2/n;
      const dir=plus(mul(u,Math.cos(angle)),mul(v,Math.sin(angle)));
      const x=plus(a,mul(dir,r)), y=plus(b,mul(dir,r2));
      const col=typeof color === 'function'? color(i,dir) : color;
      if (i) {
        this.quad(prev,x,y,prev2,col);
        this.tri(a,x,prev,col); this.tri(b,prev2,y,col);
      }
      prev=x;prev2=y;
    }
  }
  geometry(normals=false) {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));
    geom.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));
    if (this.tex) {
      while(this.tex.length<this.p.length/3*2)this.tex.push(0,0);
      geom.setAttribute('uv',new THREE.Float32BufferAttribute(this.tex,2));
    }
    if (normals) {
      geom.computeVertexNormals();
      // Share lighting around the rider's curved surfaces while keeping
      // sharp creases at the boot edges, vents and bindings. This runs
      // once at construction and adds no vertices to the rendered mesh.
      const faces=new Map();
      const attr=geom.attributes.normal;
      const n=attr.array.slice();
      for(let i=0;i<this.p.length;i+=3) {
        const key=this.p.slice(i,i+3).map(x=>Math.round(x*100000)).join(',');
        if(!faces.has(key))faces.set(key,[]);
        faces.get(key).push(i);
      }
      for(const group of faces.values())for(const i of group) {
        let x=0,y=0,z=0;
        for(const j of group) {
          if(n[i]*n[j]+n[i+1]*n[j+1]+n[i+2]*n[j+2]<.48)continue;
          x+=n[j];y+=n[j+1];z+=n[j+2];
        }
        const length=Math.sqrt(x*x+y*y+z*z)||1;
        attr.setXYZ(i/3,x/length,y/length,z/length);
      }
    }
    geom.computeBoundingSphere();
    return geom;
  }
  mesh(material,parent) {
    const mesh = new THREE.Mesh(this.geometry(!material.isMeshBasicMaterial),material);
    if (parent) parent.add(mesh);
    return mesh;
  }
}

export function group(parent, x=0,y=0,z=0) {
  const node = new THREE.Group();
  parent.add(node); node.position.set(x,y,z);
  return node;
}
export function paint(w,h,draw) {
  const canvas = document.createElement('canvas');
  canvas.width=w; canvas.height=h;
  draw(canvas.getContext('2d'),w,h);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;
  return texture;
}
export function poly(ctx, color, coordinates) {
  ctx.beginPath();
  for(let i=0;i<coordinates.length;i+=2) ctx.lineTo(coordinates[i], coordinates[i+1]);
  ctx.closePath();
  ctx.fillStyle=color;
  ctx.fill();
}
