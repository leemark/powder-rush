import * as THREE from 'three';
import { slopeLight, sun } from './light.js';
import { SECTION } from './mega.js';
import { buildJump } from './jump-park.js';
import { buildGrind } from './grind-park.js';
import { buildSecret } from './secret-park.js';
import { stuntTrack, ridge } from './mega-park.js';
import { junction } from './junction.js';
import { pipePark } from './pipe-park.js';
import { clamp, rng, APRON, rampHeight, railHeight } from './course.js';
import { Geo, panelUV, tint, paint } from './geometry.js';

const white='#fffef6', ink='#0b2343', orange='#ff4e16', lemon='#ffdf00';
export { SECTION };
export const point = (c,x,s,y=0) => [c.center(s)+x, c.slope(s)+y,-s];
export const ground = (c,x,s,offset=0) => [c.center(s)+x,c.floor(x,s)+offset,-s];

// The same mapping continues across the streamed section boundaries.
export function snowSurface() {
  const tex=new THREE.Texture();
  tex.colorSpace=THREE.NoColorSpace;
  tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  tex.anisotropy=4;
  return tex;
}
export function finishSign() {
  return paint(1024,128,(ctx,w,h) => {
    ctx.fillStyle=ink;ctx.fillRect(0,0,w,h);
    for(let i=0;i<32;i++)for(let j=0;j<4;j++) if((i<9||i>22)&&(i+j)%2) {
      ctx.fillStyle=white;ctx.fillRect(i*32,j*32,32,32);
    }
    ctx.fillStyle=lemon;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.font='italic 900 124px Race, sans-serif';
    ctx.fillText('FINISH',w/2,h/2-5,420);
  });
}

function piste(g,c,from) {
  const lanes = c.megaPark?[-32,-27,-22,-20,-18,-17.9,-17.6,-17,-16,-15,-14,-13,-10,-5,0,5,10,13,14,15,16,17,17.6,17.9,18,20,22,27,32]:[-100,-60,-44,-32,-27,-22,-20,-19,-18,-17.9,-17.6,-17,-16,-15,-14,-13,-11,-8,-5,-2,1,4,7,10,12,13,14,15,16,17,17.6,17.9,18,19,20,22,27,32,44,60,100];
  let prev;
  for(let s=from;s<=from+SECTION;s+=2) {
    const row = lanes.map(x=>{
      const side = Math.abs(x);
      const mound = clamp((side-19)/8,0,1);
      const extra = c.megaPark?0:mound*(Math.sin(x*.33+s*.071)*.86 + .54*Math.cos(x*.36-s*.193));
      return [ground(c,x,s,extra),slopeLight(c,x,s),[x/16,s/16]];
    });
    if(c.megaPark && c.inGap(s-1))prev=null;
    for(let i=1;prev && i<lanes.length;i++) {
      for(const vertex of [prev[i-1],prev[i],row[i],row[i],row[i-1],prev[i-1]]) g.vertex(...vertex);
    }
    prev=row;
  }
}
function stripe(g,c,x1,x2,s,dist,col,offset=.065) {
  const n=Math.ceil(dist/2);
  for (let i=0;i<n;i++){
    const a=s+i*dist/n,b=s+(i+1)*dist/n;
    g.quad(ground(c,x1,a,offset),ground(c,x2,a,offset),ground(c,x2,b,offset),ground(c,x1,b,offset),col);
  }
}
const penumbra=c=>c.index===2?'#152955':c.index===0||c.index===3?'#2a5289':'#393266';
function patch(g,c,x,s,w,d=w){
  const p=(i,j)=>ground(c,x+w*i,s+d*j,.059);
  (g.shadows??=new Geo()).panel(p(-1,-1),p(1,-1),p(1,1),p(-1,1),penumbra(c),
    [.015,.004],[.265,.004],[.265,.254],[.015,.254]);
}

// Pack the firs into one alpha-tested batch per section. A second
// crossed face keeps a nearby tree full as the camera passes its side.
function pine(g,c,rand,x,s,h,near=true) {
  const [px,py,pz]=ground(c,x,s,near?-.55:-1.35);
  const w=h*(.188+rand()*.068);
  const u0=rand()<.5?.002:.502, u1=u0+.496;
  const lean=Math.sign(x)*(.37+rand()*.51);
  const [sx,sy,sz]=sun(c);
  const dusk=c.region?c.region.light===6||c.region.light===1:c.index===1||c.megaPark;
  const light=tint(c.snow,c.shade,near?.21:rand()*.49+.22);
  const shade=tint(c.shade,c.shadeDeep,.39);
  const bright=dusk?'#ffd5ae':c.snow;
  const trees=g.forest??=new Geo();
  const face=(dx,dz,lit)=>{
    const p=(i,j)=>[px+i*dx,py+j*h,pz+i*dz];
    // Cut the empty corners away from the crown. The smaller canopy
    // area also avoids sampling hundreds of thousands of clear texels.
    const base=tint(lit,shade,.69);
    const vertex=(i,j)=>{
      const color=i*dx*sx>0?bright:lit;
      return [p(i,j),tint(base,color,j),[u0+(u1-u0)*(.5+.5*i),j]];
    };
    const a=vertex(-1,0),b=vertex(1,0),c=vertex(1,.31),d=vertex(-1,.31);
    const e=vertex(u0>.5?.25:.5,1),f=vertex(u0>.5?-.47:-.31,1);
    for(const point of [a,b,c,c,d,a,d,c,e,e,f,d])trees.vertex(...point);
  };
  face(w,w*lean,light);
  if(near && (Math.abs(x)<c.half||h>7))face(-w*lean,w,tint(light,shade,.18));
  if(!near||Math.abs(x)>28)return;
  patch(g,c,x,s,w*1.43);
  if(sx*x<0 && Math.abs(x)>c.half)return;
  // Project along the key light and drape the silhouette down the
  // side bank in short strips. Never cast a shadow over open canyon.
  const reach=(h+(Math.abs(x)>17?2:0))/(sy-sz*.145);
  const dx=-sx*reach,ds=sz*reach;
  const p=(i,t)=>ground(c,x+dx*t+w*i*sz/sx,s+ds*t+w*i,.087);
  const n=Math.ceil(Math.abs(dx)/1.44);
  const shadow=g.shadows??=new Geo();
  for(let i=0;i<n;i++){
    const a=i/n,b=(i+1)/n;
    if(c.inGap?.(s+ds*b-w))break;
    const va=.27+a*.723,vb=.27+b*.723;
    shadow.panel(p(-1,a),p(1,a),p(1,b),p(-1,b),penumbra(c),[u0,va],[u1,va],[u1,vb],[u0,vb]);
  }
}
function boulder(g,c,rand,x,s,w,h) {
  const [px,py,pz]=ground(c,x,s,-1.42);
  const tall=rand()>.46;
  const u=tall?.522:.002,v=tall?.999:.517;
  const details=g.details??=new Geo();
  const light=tint(c.snow,c.shade,.27);
  patch(g,c,x,s,w*1.41,w*.94);
  // Set the wide base into the bank so the silhouette meets the snow.
  const p=(i,j)=>[px+i*w,py+j*h,pz+Math.sign(x)*i*w*.48];
  details.panel(p(-1,0),p(1,0),p(1,1),p(-1,1),light,[u,.003],[v,.003],[v,.997],[u,.997]);
}
function pennant(g,c,x,s,side,col,tall=false) {
  const [xx,y,z] = ground(c,x,s);
  const h=tall?4.8:2.17;
  g.pipe([xx,y-.12,z],[xx,y+h,z],tall?.055:.035,ink,4);
  const u=xx+side*(tall?.9:.88);
  if (tall) {
    const f=(a,b,d=.04)=>[xx+side*a,y+b,z+d];
    g.finish('paint',f(0,1.01),f(.82,1.36),f(.82,h-.03),f(0,h),col);
    for(let i=0;i<3;i++){
      const v=1.4+.61*i;
      g.quad(f(.02,v,.062),f(.82,v+.44,.062),f(.82,v+.64,.062),f(.02,v+.2,.062),white);
    }
  } else {
    g.tri([xx,y+h,z],[u,y+h-.32,z-.16],[xx,y+h-.63,z],col);
  }
}
function lodge(g,c,x,s,side) {
  const [px,py,pz]=ground(c,x,s,-1);
  const p=(i,j,k)=>[px+i,py+j,pz+k];
  const wood={front:'#87432a',side:'#602e29',top:'#af6a35'};
  for(const f of [-1,1]){
    g.finish('timber',p(-4,-1,3*f),p(4,-1,3*f),p(4,4.75,3*f),p(-4,4.75,3*f),'#e2dfeb');
    g.finish('timber',p(4*f,-1,-3),p(4*f,-1,3),p(4*f,4.75,3),p(4*f,4.75,-3),'#c7c4de');
    g.box(...p(f*4,4.54,0),.19,.3,6.31,'#4c2819');
    for(const k of [-1,1])g.box(...p(f*4,2,k*3),.27,5.86,.21,'#48292a');
  }
  g.box(...p(0,4.75,0),8.65,.25,6.42,ink);
  for (const f of [1,-1]) {
    g.tri(p(0,7.23,3*f),p(-4,4.75,3*f),p(4,4.75,3*f),wood.side);
    g.quad(p(0,7.45,4),p(0,7.45,-4),p(4.83*f,4.92,-4),p(4.83*f,4.92,4),f>0?c.snow:c.shade);
    g.quad(p(4.83*f,4.92,4),p(4.83*f,4.92,-4),p(4.83*f,4.51,-4),p(4.83*f,4.51,4),c.shade);
    g.quad(p(4.83*f,4.92,4),p(0,7.45,4),p(0,7.11,4),p(4.83*f,4.51,4),c.snow);
  }
  g.box(...p(-2.2,6.8,-1),.82,2.6,.87,wood);
  g.box(...p(-2.2,8.1,-1),1.04,.18,1.04,white);
  for (let n=-1;n<2;n++) {
    const color=c.index===0?'#ffed98':'#ffc733';
    g.box(...p(n*2.6,3.35,3.1),1.36,1.36,.15,ink);
    g.box(...p(n*2.6,3.35,3.19),1.15,1.14,.14,color);
    g.box(...p(n*2.6,3.35,3.28),.074,1.23,.096,ink);
    g.box(...p(-4.12*side,2.9,n*1.7),.21,1.67,.97,color);
  }
}

function marker(g,at,x,s,w,len,col) {
  const p=(dx,ds)=>at(x+dx*w,s+ds*len);
  for(const a of [-1,1]) {
    g.finish('paint',p(0,.95),p(.5*a,.5),p(.5*a,.12),p(0,.57),col);
  }
}

function kicker(g,c,o,terrain) {
  const {x,s,w,len,mega} = o, start=s-len;
  const lipColor=o.gap?'#ff2861':o.xl?'#6521d1':mega?c.flags:c.second;
  const p=(i,j,k=0)=>point(c,i,j,rampHeight(o,j)+k);
  // Round off the shoulders where riders cut across onto the kicker.
  const apron=(i,j)=>point(c,i,j,rampHeight(o,j,i)+.043);
  const steps=[0,.23,.77,1];
  // A thick edge of painted ice and a pair of bright takeoff boards.
  for(let i=0;i<12;i++){
    const a=start+len*i/12, b=start+len*(i+1)/12, l=x-w*.5,r=x+w*.5;
    const top=tint(c.snow,c.shade,.16+.2*i/12);
    terrain.panel(p(l,a,.04),p(r,a,.04),p(r,b,.04),p(l,b,.04),top,
      [l/16,a/16],[r/16,a/16],[r/16,b/16],[l/16,b/16]);
    if(i===11)g.quad(p(l,b-.32,.058),p(r,b-.32,.058),p(r,b,.058),p(l,b,.058),lipColor);
    for(const u of [-1,1]){
      const k=x+u*w*.5;
      for(let j=1;j<steps.length;j++){
        const x0=k+u*APRON*steps[j-1],x1=k+u*APRON*steps[j];
        g.quad(apron(x0,a),apron(x0,b),apron(x1,b),apron(x1,a),
          i===11?lipColor:j===2?c.shadeDeep:c.shade);
        if(i===11)g.quad(point(c,x0,s),apron(x0,s),apron(x1,s),point(c,x1,s),c.shadeDeep);
      }
      g.quad(p(k,a,.064),p(k-u*.27,a,.064),p(k-u*.27,b,.064),p(k,b,.064),lipColor);
      g.quad(p(k-u*.31,a,.065),p(k-u*.43,a,.065),p(k-u*.43,b,.065),p(k-u*.31,b,.065),white);
      if(i===2 || i===6||i===9) {
        g.quad(p(k-u*.02,a,.077),p(k-u*.27,a,.077),p(k-u*.27,a+.36,.077),p(k-u*.02,a+.36,.077),white);
      }
    }
  }
  const at=(a,b)=>p(a,b,.093);
  for(let i=0;i<(o.xl?4:mega?3:2);i++) marker(g,at,x,s-5.56-2.52*i,w*.4,2.63,tint(lipColor,c.shade,.15));
  for (const side of [-1,1]) pennant(g,c,x+side*(w/2+.28),s-.35,side,lipColor,true);
  g.quad(p(x-w/2,s,.04),p(x+w/2,s,.04),point(c,x+w/2,s),point(c,x-w/2,s),c.shadeDeep);
}
function rail(g,c,o) {
  const {x,s,len}=o;
  const p=(dx,z,h)=>point(c,x+dx,z,railHeight(o,z)+h);
  for(let i=0;i<16;i++) {
    const a=s+len*i/16, b=s+len*(i+1)/16;
    const shade=i===0||i===15?lemon:c.rail;
    if(i%4===0 || i===15) {
      g.pipe(point(c,x,a,-.22),p(0,a,-.1),.115,ink,5);
      g.pipe(point(c,x-.58,a,.04),point(c,x+.58,a,.04),.103,ink,5);
    }
    for(const t of [-1,1]) {
      g.quad(p(.64*t,a,-.025),p(.64*t,b,-.025),p(.64*t,b,-.42),p(.64*t,a,-.42),shade);
      g.quad(p(.64*t,a,0),p(.64*t,b,0),p(.64*t,b,-.08),p(.64*t,a,-.08),white);
      g.quad(p(.44*t,a,.029),p(.44*t,b,.029),p(.64*t,b,.029),p(.64*t,a,.029),lemon);
    }
    g.finish('steel',p(-.64,a,0),p(.64,a,0),p(.64,b,0),p(-.64,b,0),i===0?lemon:'#485875',panelUV(i),panelUV(i+1));
  }
  g.quad(p(-.64,s,0),p(.64,s,0),p(.64,s,-.42),p(-.64,s,-.42),c.rail);
  const umbra=g.shadows??=new Geo();
  const [sx,sy,sz]=sun(c);
  const shadow=(side,z)=>{
    const h=railHeight(o,z)/sy;
    return ground(c,x+.97*side-sx*h,z+sz*h,.055);
  };
  for(let j=0;j<8;j++){
    const a=s+len*j/8,b=a+len/8;
    umbra.band(shadow(-1,a),shadow(1,a),shadow(1,b),shadow(-1,b),penumbra(c));
  }
  // Low, painted entry wedge.
  for(const side of [-1,1]){
    g.quad(point(c,x+side*1.73,s-3.6,.08),point(c,x+side*1.73,s,.08),
      point(c,x+side*1.13,s,1.06),point(c,x+side*1.13,s-3.6,.07),c.shade);
  }
  g.quad(point(c,x-1.16,s-3.6,.08),point(c,x+1.16,s-3.6,.08),
    point(c,x+1.16,s,1.06),point(c,x-1.16,s,1.06),c.rail);
}
function boost(g,c,o) {
  const {x,s,len,w}=o;
  const at=(i,j)=>point(c,i,j,.124);
  stripe(g,c,x-w/2,x+w/2,s,len,'#0070db');
  for (let i=0;i<3;i++) marker(g,at,x,s+len*i/3,w*.73,3.7,lemon);
  for (const d of [-1,1]) stripe(g,c,x+w*d/2,x+w*d*.43,s,len,'#2df7ff',.13);
}
function hazard(g,c,rand,o) {
  const {x,s,type} = o;
  if(type==='pine'){
    pine(g,c,rand,x,s,o.height);
    g.pipe(point(c,x,s,.04),point(c,x,s,1.35),.44,orange,8);
  } else {
    g.pipe(point(c,x-3.5,s,.49),point(c,x+3.5,s,.49),.54,'#783b28',8);
    g.pipe(point(c,x-3.42,s,.89),point(c,x+3.42,s,.89),.27,c.snow,8);
  }
  const center = x;
  const y = type==='pine'?1.15:.64;
  const p=(dx,dy)=>point(c,center+dx,s-(type==='pine'?1.72:.59),dy+y);
  g.quad(p(-1,-.52),p(1,-.52),p(1,.52),p(-1,.52),'#ff4e24');
  for(let i=-1;i<=1;i++)g.quad(p(i*.6-.25,-.37),p(i*.6,-.37),p(i*.6+.27,.37),p(i*.6+.02,.37),ink);
}
function finish(g,c,signs) {
  const s=c.length;
  const p=(x,y,z=0)=>point(c,x,s+z,y);
  for(const d of [-1,1]) {
    g.box(...p(19*d,8.1),1.12,14,1.3,ink);
    g.box(...p(19*d,5.1),1.44,8.25,1.46,c.flags);
    for(let i=0;i<4;i++)g.box(...p(19*d,4.2+i*1.28),1.5,.46,1.55,white);
    for(let i=0;i<7;i++)pennant(g,c,(16+i*.55)*d,s+12-i*5,d,i%2?c.flags:c.second,true);
  }
  for (let i=0;i<38;i++) {
    for (let j=0;j<3;j++) {
      const x=i-19;
      const d=s+j;
      g.quad(ground(c,x,d,.19),ground(c,x+1,d,.19),ground(c,x+1,d+1,.19),ground(c,x,d+1,.19),(i+j)%2?ink:white);
    }
  }
  signs.panel(p(-19,11,-.8),p(19,11,-.8),p(19,15,-.8),p(-19,15,-.8));
  g.box(...p(0,13),39.3,4.24,1.16,lemon);
}
function gondolas(g,c,s,materials,root) {
  const px=c.center(s);
  const lift=(x,h=0,d=0)=>[px+x,c.slope(s)+16+2*(x/47)**2+h,-s-x*.26+d];
  const cabin=g=>{
    const at=(a,b,d)=>[a,b,d];
    g.pipe(at(-.31,0,0),at(0,-1.27,0),.081,'#495761',5);
    g.pipe(at(-.32,-.06,0),at(-.11,-.86,0),.063,'#a4adc0',4);
    g.box(...at(-.31,0,0),.54,.24,.39,'#2c3c52');
    // Chamfer the corners and taper the glazed part of the cabin.
    // A sloping reflected horizon runs through all the panes.
    const corners=[[-1.34,1],[1.34,1],[1.65,.65],[1.65,-.65],[1.34,-1],[-1.34,-1],[-1.65,-.65],[-1.65,.65]];
    const profile=[[-3.98,.74,'#102338'],[-3.86,.87,'#8b2028'],[-3.55,.986,'#c4322c'],
      [-3.02,1,'#131d2c'],[-2.94,1,'#182d45'],[-2.37,1,'#426680'],
      [-2.23,1,'#88adc2'],[-1.69,.946,'#13273b'],[-1.53,.94,'#d13d2f'],
      [-1.36,.97,'#22304a'],[-1.24,.92,'#e8f1fa'],[-1.16,.8]];
    const edge=(i,j)=>{
      const [a,b]=corners[i%8],[height,scale]=profile[j];
      return at(a*scale,height+(j===5?.147*Math.sin(i%8*1.3):0),b*scale*1.19);
    };
    for(let i=0;i<8;i++){
      const shade=i===0?.02:i===4?.34:i<4?.23:.52;
      for(let j=0;j<profile.length-1;j++){
        const col=tint(profile[j][2],ink,shade);
        g.quad(edge(i,j),edge(i+1,j),edge(i+1,j+1),edge(i,j+1),col);
      }
      g.tri(edge(i,0),edge(i+1,0),at(0,-3.98,0),ink);
      g.tri(edge(i,11),edge(i+1,11),at(0,-1.16,0),white);
    }
    for(const side of [-1,1]){
      for(const t of [-1,-.33,.33,1]){
        const a=t*1.34;
        g.quad(at(a-.056,-2.97,1.2*side),at(a+.056,-2.97,1.2*side),
          at(a*.94+.056,-1.55,1.14*side),at(a*.94-.056,-1.55,1.14*side),'#102032');
      }
      g.quad(at(-1.21,-3.28,side*1.2),at(1.21,-3.28,side*1.2),
        at(1.21,-3.23,side*1.2),at(-1.21,-3.23,side*1.2),'#ffd19f');
    }
  };
  for(const x of [-42,42]){
    g.pipe(lift(x,-26),lift(x,.64),.38,ink);
    g.box(...lift(x,.29),1.45,.43,4.7,ink);
  }
  for(let x=-90;x<90;x+=9) {
    g.pipe(lift(x,0,0),lift(x+9,0,0),.087,ink,3);
    g.pipe(lift(x,.34,0),lift(x+9,.34,0),.063,ink,3);
  }
  // One instanced cabin follows the curve of the cable. Deriving the
  // phase from ride time keeps the cars in sync during replays/rewind.
  const model=new Geo();
  cabin(model);
  const cars=new THREE.InstancedMesh(model.geometry(),materials.static,8);
  const pivot=new THREE.Object3D();
  cars.boundingSphere=new THREE.Sphere(new THREE.Vector3(...lift(0)),95);
  root.add(cars);
  root.userData.lift=time=>{
    for(let i=0;i<cars.count;i++){
      const x=(i*22+time*4.2)%176-88;
      pivot.position.set(...lift(x));
      pivot.rotation.z=.016*Math.sin(time*1.88+i*4.3);
      pivot.updateMatrix();
      cars.setMatrixAt(i,pivot.matrix);
    }
    cars.instanceMatrix.needsUpdate=true;
  };
  root.userData.lift(0);
}

export function buildSection(c,idx,materials,span=SECTION) {
  if(c.pipe)return pipePark(c,idx,materials,span,pine,lodge);
  const from=idx*SECTION;
  const join=c.city && (from===c.pipeStart-SECTION || (c.tail && idx===0));
  const rngLocal=rng(c.seed+6394349*(idx+5));
  const root=new THREE.Group();
  const g=new Geo(), terrain=new Geo(), signs=new Geo();
  const cliffs=c.megaPark?new Geo():null;
  if(!join)piste(terrain,c,from);
  if(join){
    junction(g,terrain,signs,c,from,SECTION);
  }else if(cliffs){
    ridge(g,cliffs,c,from,SECTION,rngLocal,pine,boulder,pennant,stripe);
  }else for(const side of [-1,1]) {
    for(let i=0;i<(c.index===3?5:13);i++) {
      const s=from+(i+rngLocal())*SECTION/13;
      const x=side*(19.8+rngLocal()*9.8);
      const h=3.75+rngLocal()*8;
      if (i%5===2) boulder(g,c,rngLocal,x,s,1.3+rngLocal()*2,2.6+rngLocal()*3);
      else pine(g,c,rngLocal,x,s,h);
    }
    for(let i=0;i<(c.index===3?11:36);i++) {
      const s=from+rngLocal()*SECTION;
      const x=side*(30+rngLocal()*34);
      pine(g,c,rngLocal,x,s,4+rngLocal()*11,false);
    }
    if(c.index!==3 && (idx+side)%4===0) lodge(g,c,side*24,from+36,side);
    if((idx+side)%3===0) boulder(g,c,rngLocal,side*31,from+64,8.3,11.3);
    for(let i=0;i<4;i++) {
      const s=from+20*i;
      pennant(g,c,side*17.65,s,-side,i%2?c.flags:c.second,i===0);
      stripe(g,c,side*16.5,side*16.64,s+1,15,tint(c.second,c.shade,.42),.13);
    }
    if ((idx+side)%3===0) {
      for(let i=0;i<7;i++) {
        const s=from+6*i, x=side*18.15;
        const q=(d,y)=>ground(c,x,s+d,y);
        g.pipe(q(0,-.2),q(0,1.52),.069,c.flags,5);
        for (let k=0;k<4;k++)g.quad(q(0,.18+k*.34),q(6,.18+k*.34),q(6,.27+k*.34),q(0,.27+k*.34),c.flags);
      }
    }
  }
  if(!c.megaPark && c.index!==3 && idx>=0 && (idx===0 || idx%5===0) && from<c.length-130) gondolas(g,c,from+73,materials,root);
  for(const o of c.objects) {
    if(o.s<from || o.s>=from+SECTION) continue;
    if(o.runIn)buildGrind(g,terrain,o,materials,root);
    else if(o.secret)buildSecret(g,terrain,o,materials,root);
    else if(o.type==='stunt')stuntTrack(g,terrain,o);
    if(o.type==='ramp') kicker(g,c,o,terrain);
    if(o.type==='rail') rail(g,c,o);
    if(o.type==='boost') boost(g,c,o);
    if(o.type==='log')hazard(g,c,rngLocal,o);
    if(o.type==='pine'){
      // Separate the obstacle canopy so the chase camera can see past
      // it immediately after a collision or a close pass.
      const item=new Geo();
      hazard(item,c,rngLocal,o);
      const tree=item.forest.mesh(materials.pines,root);
      (root.userData.canopies??=[]).push({tree,s:o.s});
      item.mesh(materials.static,root);
      item.shadows?.mesh(materials.shade||materials.static,root);
    }
    if(o.type==='finish') finish(g,c,signs);
  }
  if(c.region)for(const gap of c.gaps){
    if(gap.s>=from && gap.s<from+SECTION)buildJump(g,gap,c,materials,root,pine);
  }
  terrain.mesh(materials.piste,root);
  g.mesh(materials.static,root);
  g.forest?.mesh(materials.pines,root);
  g.details?.mesh(materials.details,root);
  g.shadows?.mesh(materials.shade||materials.static,root);
  if(signs.p.length) signs.mesh(join?materials.junction:materials.sign,root);
  // Reject rock hidden by the slope before sampling its texture.
  if(cliffs?.p.length)cliffs.mesh(materials.cliff,root);
  return root;
}
