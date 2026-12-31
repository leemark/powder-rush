import * as THREE from 'three';
import { Geo, tint } from './geometry.js';
import { rng, TAU, clamp } from './course.js';
import { MEGA_GRADE } from './mega.js';
import { OPENING } from './regions.js';
import { iceGorge } from './grind-park.js';
import { volcano } from './volcano.js';

const ink='#12203c',steel='#455575',white='#f4fbff',red='#ed1835';
const cyan='#13fcfc',pink='#ff168b';
const at=(x,s,h)=>[x,MEGA_GRADE*s+h,-s];

// The red electric train moves continuously across the truss bridge.
// One shared carriage, including recessed windows, roof and wheelsets.
function express(g,gap,mat,root){
  const {gate:s,eye}=gap,base=eye-17;
  const y=MEGA_GRADE*s+base;
  const p=(x,h,z)=>[x,y+h,-s+z];
  for(const side of [-1,1]){
    const bar=(a,b,w=.3,col=steel)=>g.pipe(p(...a),p(...b),w,col,5);
    const z=side*3.33;
    for(let i=-6;i<6;i++){
      const x=i*14;
      bar([x,0,z],[x+14,-10,z],.47,red);
      bar([x+14,0,z],[x,-10,z],.41,'#b3243a');
      bar([x,0,z],[x,-10,z],.29);
    }
    g.box(...p(0,-10,z),176,1.24,1.21,'#952035');
    g.box(...p(0,.17,side*1.32),176,.35,.21,white);
    g.box(...p(0,.26,z),176,.26,.34,red);
    for(const dx of [-42,42]){
      g.box(...p(dx,-41,z),8.2,62,3.9,steel);
      g.box(...p(dx,-10,z),11.5,2.2,6.1,ink);
    }
    // Striped towers leave the centre open for the flip over the cars.
    const x=(OPENING+3.25)*side;
    for(const dir of [-1,1]){
      const u=x+dir*1.68;
      bar([u,.3,-3.2],[u,29,-3.2],.39,red);
      bar([u,.3,3.2],[u,29,3.2],.39,ink);
      for(let i=0;i<7;i++){
        bar([u,.3+i*4,3.2],[u,4.3+i*4,-3.2],.19,white);
      }
    }
    for(let i=0;i<7;i++){
      const dy=4*i;
      bar([x-side*1.6,dy,3.32],[x+side*1.6,dy+4,3.32],.26,red);
      bar([x-side*1.6,dy+4,3.32],[x+side*1.6,dy,3.32],.18,white);
    }
    g.box(...p(x,29,0),4.86,1.28,7.44,red);
    g.box(...p(x,29.93,0),3.65,.6,6.48,white);
  }
  g.box(...p(0,-.59,0),176,1.4,7.6,{front:'#c92b3a',top:'#636980',side:ink});
  const car=new Geo();
  car.box(0,.72,0,15.95,1.07,3.43,ink);
  car.box(0,2.93,0,15.7,3.78,4.04,{front:red,side:'#991735',top:white});
  car.box(0,4.82,0,15.25,.28,3.91,'#fff7eb');
  car.box(.43,4.99,0,8.4,.24,2.24,'#738095');
  car.box(-5,5.06,0,2.31,.41,2.26,steel);
  for(const side of [-1,1]){
    // The glazing and paint are flush with the body. A single quad
    // per panel avoids thousands of hidden faces on a passing train.
    const panel=(x,h,z,w,d,color)=>{
      const pos=(u,v)=>[x+u*w,h+v*d,side*z];
      car.quad(pos(-.5,-.5),pos(.5,-.5),pos(.5,.5),pos(-.5,.5),color);
    };
    panel(0,2.12,2.032,15.71,.25,white);
    panel(0,3.4,2.038,15.72,1.92,ink);
    for(let i=-3;i<=3;i++){
      panel(i*1.92,3.45,2.08,1.67,1.57,i%3?'#3c6483':'#ffdf84');
      panel(i*1.92,3.97,2.13,1.67,.32,i%3?'#9ac8df':white);
    }
    for(const x of [-5.7,5.7]){
      car.pipe([x,.76,side*1.2],[x,.76,side*1.77],.67,'#1c2546',8);
      car.pipe([x,.76,side*1.76],[x,.76,side*1.81],.33,'#8297b5',8);
    }
    panel(-6.99,2.9,2.09,1.06,3.21,white);
    panel(-6.99,3.45,2.17,.66,1.34,ink);
  }
  const cars=new THREE.InstancedMesh(car.geometry(),mat.static,10);
  root.add(cars);
  cars.boundingSphere=new THREE.Sphere(new THREE.Vector3(...p(0,2,0)),94);
  const matrix=new THREE.Matrix4();
  root.userData.obstacle=(r,still)=>{
    const shift=still?0:r.time*18%16.35;
    for(let i=0;i<10;i++)cars.setMatrixAt(i,matrix.makeTranslation((i-5)*16.35+shift,y+.22,-s));
    cars.instanceMatrix.needsUpdate=true;
  };
}

// A ducted rotor has an open core large enough for a full cork. Sweep
// the blades around the safe area rather than through the player's line.
function cyclone(g,gap,mat,root) {
  const {gate:s,eye}=gap;
  const p=(x,y,z=0)=>at(x,s-z,eye+y);
  const accent='#fe4d12';
  for(const side of [-1,1]){
    const x=side*20;
    g.pipe(p(x,-85),p(x,-17),4.16,'#718da7',8,1.78);
    g.pipe(p(x,-20),p(x,-14),2.58,accent);
    for(let i=0;i<5;i++)g.box(...p(x,-29-i*3.6),4.6,.61,4.6,white);
  }
  const wheel=new Geo();
  for(let j=0;j<56;j++){
    const a=TAU*j/56,b=TAU*(j+1)/56;
    const ring=(t,r,z)=>[r*Math.sin(t),r*Math.cos(t),z];
    const strip=(R,Z,S,Y,col,turn=false)=>{
      const q=t=>turn?t:p(...t);
      (turn?wheel:g).quad(q(ring(a,R,Z)),q(ring(b,R,Z)),q(ring(b,S,Y)),q(ring(a,S,Y)),col);
    };
    strip(25,-4,25,4,steel);
    strip(25,4,27,4,j%14<2?accent:white);
    strip(27,4,28,2,'#86a3c6');
    strip(27,2,27,-2.5,ink);
    strip(OPENING+.6,-1.55,OPENING+.6,1.55,steel,true);
    strip(OPENING+.6,1.55,11.65,1.55,j%7<2?accent:white,true);
    strip(OPENING+.12,1.24,OPENING+.6,1.55,cyan,true);
    strip(11.65,1.55,11.65,-1.55,ink,true);
    if(j%4)continue;
    const face=(r,R,i,z,Z,k,col)=>wheel.quad(ring(a+i,r,z),ring(a+i+.205,r,Z),ring(a+k+.3,R,Z),ring(a+k,R,z),col);
    face(11,19.18,0,1,-1.2,.124,'#b4d6e6');
    face(19.18,21.08,.124,1,-1,.21,accent);
    wheel.tri(ring(a,11,1),ring(a+.18,19.18,1),ring(a+.36,19.18,-.6),'#eefeff');
  }
  const rotor=wheel.mesh(mat.static,root);
  rotor.scale.set(1.18,1.18,1);
  rotor.position.set(...p(0,0));
  root.userData.obstacle=(r,still)=>{rotor.rotation.z=still?0:-r.time*1.08};
}

// Two ancient cedars flank a split in the canopy. Snow settles on
// the top of each branch. Lanterns trace the opening in the dark.
function forest(g,gap,c,rand,pine) {
  const {gate:s,eye}=gap;
  for(const side of [-1,1]){
    // Stagger the wide crowns along the gorge to limit overdraw.
    const count=10;
    for(let j=0;j<count;j++){
      const pos=gap.start+(j+.15+.7*rand())/count*(gap.end-gap.start);
      pine(g,c,rand,side*(40+rand()*26),pos,36+rand()*48,true);
    }
    for(let j=0;j<7;j++){
      const x=side*(16+rand()*4);
      const upper=eye+21+rand()*16;
      const center=j===3;
      const d=s+(j-3)*22;
      const base=center?side*(OPENING+4.7):x+side*14;
      const root=at(base,d,-58),top=at(base+side*1.9,d,upper);
      g.pipe(root,top,center?8:5,(i,u)=>tint('#1f1836','#915245',.44+.38*u[0]),9,center?4.6:2);
      for(let k=0;k<5;k++){
        const dir=k%2?1:-1,y=upper-k*10-3;
        const p=at(base,d,y),q=at(base+side*(dir<0&&center?-3:8*dir),d+dir*7,y+3);
        g.pipe(p,q,1.9,'#5d3449',6,.58);
        g.pipe([p[0],p[1]+1.35,p[2]],[q[0],q[1]+.5,q[2]],.84,'#d3ebff',6,.35);
      }
    }
    for(let i=-1;i<=1;i++){
      const x=side*(OPENING+4.56),d=s+i*1.65;
      const p=at(x,d,eye-4),q=at(side*12.65,d,eye+10),v=at(side*6.8,d,eye+17);
      g.pipe(p,q,3.7,'#60374b',7,2.1);
      g.pipe(q,v,2.1,'#744132',7,1.62);
      g.pipe(v,at(0,d,eye+18),1.64,'#714147',7,1.12);
      g.pipe(at(side*6,d,eye+17),at(0,d,eye+19),1.01,'#c6e6ff',6,.85);
    }
    for(let j=0;j<14;j++){
      const d=gap.start+21+j*12,x=side*((d<s-32?16:d>s+10?22:12.8)+rand()*3);
      const h=d<s-32?6:eye+9*Math.sin(j);
      const p=at(x,d,h);
      g.pipe(p,at(x,d,h+8),.08,ink,4);
      g.ball(...p,.63,1.12,.63,'#ffb638',7,4);
      g.box(...p,1.45,.51,1.45,'#fff48d');
      g.box(x,p[1]+1,-d,1.56,.32,1.56,ink);
    }
  }
}

function neon(g,gap,mat,root,rand) {
  const {gate:s,eye}=gap;
  const p=(x,h,d=0)=>at(x,s+d,eye+h);
  for(const sign of [-1,1]){
    for(let j=-2;j<=2;j++){
      const w=10+rand()*6,z=j*24;
      const x=sign*((j?22+rand()*6:OPENING+1.5)+w/2);
      const windows=j%2?pink:cyan;
      const height=j?rand()*52+11:18;
      g.box(...p(x,height-87,z),w,174,16,{front:'#222563',side:'#101033',top:'#663287'});
      for(let i=-28;i<0;i++){
        const y=height+3*i;
        const side=(u,v)=>p(x+u,y+v,z-8.04);
        g.quad(side(.5-w/2,0),side(w*.5-.5,0),side(w*.5-.5,.67),side(.5-w/2,.67),
          i%8?rand()<.72?'#5372db':'#232567':windows);
        const face=(u,v)=>p(x-sign*(w*.5+.06),y+u,z+v);
        g.quad(face(0,-7),face(.29,-7),face(.29,7),face(0,7),i%8?'#373688':windows);
      }
      for(const u of [-1,1])g.box(...p(x+w*.5*u,height-43,z-8.1),.31,86,.4,windows);
      g.box(...p(x,height,z),w+.6,.73,16.8,windows);
    }
    // Light bars below the flight path make the city scroll vertically
    // as the rider clears the roofs.
    for(let i=0;i<7;i++){
      const z=-57+i*17;
      g.box(...p(0,-46-i*3,z),46,2.1,4.4,ink);
      g.box(...p(0,-45-i*3,z+2),45,.4,.5,i%2?pink:cyan);
    }
    for(const k of [-1,1]){
      const v=sign*(OPENING+1.26);
      g.box(...p(v,3,k*1.4),.62,25,.82,cyan);
      g.box(...p(0,sign*12.3+3,k*1.4),20.6,.76,.82,pink);
    }
  }
  // A pixel display built from a single instanced mesh. The hole in the
  // lightning bolt frames the ring. Spin to burst the pixels outwards.
  const pixel=new Geo();
  pixel.box(0,0,0,.91,.94,.29,white);
  const cells=[];
  for(let j=-8;j<=14;j++)for(let i=-9;i<=9;i++){
    if(i*i+j*j<19)continue;
    const bolt=Math.abs(i-.62*j+Math.sign(j)*1.4)<2.2 && Math.abs(j)<8;
    const chevrons=Math.abs(Math.abs(i)-5.3-.55*Math.abs(j))<1.08;
    const neon=bolt?'#fff990':chevrons?cyan:Math.abs(i)+Math.abs(j)%3>8?pink:
      tint('#380969','#fe24ca',.13+.18*Math.cos(j*.9+i*.22));
    cells.push({i,j,neon,r:rand(),s:rand()});
  }
  const tiles=new THREE.InstancedMesh(pixel.geometry(),mat.static,cells.length);
  tiles.position.set(...p(0,0,.48));
  tiles.boundingSphere=new THREE.Sphere(new THREE.Vector3(),55);
  const tmp=new THREE.Object3D();
  cells.forEach((cell,n)=>tiles.setColorAt(n,new THREE.Color(cell.neon)));
  root.add(tiles);
  let previous;
  root.userData.obstacle=(r,still)=>{
    const local=r.course.gaps?.[0]===gap;
    const crossed=local && r.s>=s;
    // A spin takes the centre of the sign with it. Raise the aperture
    // for a boosted approach and slide it aside for a wide pass.
    const a=r.air,spin=a?.spin;
    const smash=local && !still && (crossed?a?.signature:spin?.duration||spin?.count);
    const enter=local?clamp((r.s-s+14)/11,0,1):0;
    const height=clamp(((r.h||0)-eye-1.5)/4.5,0,1);
    const offLine=clamp((Math.abs(r.x)-1)/3,0,1);
    const open=smash?enter*Math.max(height,offLine):enter;
    const progress=crossed?clamp((r.s-s)/47,0,1):0;
    const burst=crossed && !!smash;
    tiles.visible=!crossed||burst && progress<1;
    if(!tiles.visible || open+progress===previous)return;
    previous=open+progress;
    for(let n=0;n<cells.length;n++){
      const {i,j,r:phase,s:speed}=cells[n];
      const d=burst?1+progress*(1.37+phase*2.3):1;
      const lift=open*Math.max(0,14-j)*(j>0?1:0);
      const split=open*Math.max(0,10-Math.abs(i))*Math.sign(i||1);
      tmp.position.set((i+split*.78)*d,(j+lift*.84)*d-progress*progress*8,burst?-progress*(17+64*speed):0);
      tmp.rotation.set(progress*phase*9,progress*speed*14,progress*speed*6);
      tmp.scale.setScalar(1-progress*.89);
      tmp.updateMatrix();
      tiles.setMatrixAt(n,tmp.matrix);
    }
    tiles.instanceMatrix.needsUpdate=true;
  };
}

export function buildJump(g,gap,c,mat,root,pine){
  const rand=rng(c.seed+317);
  switch(gap.jump.id){
    case 'express':express(g,gap,mat,root);break;
    case 'cyclone':cyclone(g,gap,mat,root);break;
    case 'timber':forest(g,gap,c,rand,pine);break;
    case 'neon':neon(g,gap,mat,root,rand);break;
    case 'falls':{
      const ice=new Geo();
      iceGorge(g,ice,gap,rand);
      ice.mesh(mat.glaze||mat.static,root);
      break;
    }
    case 'lava':volcano(g,gap,mat,root,rand);break;
  }
}
