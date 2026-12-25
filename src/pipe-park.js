import * as THREE from 'three';
import { PIPE, pipeProfile, clamp, rng } from './course.js';
import { Geo, paint, poly, tint } from './geometry.js';

const {radius,flat,rim,arc}=PIPE;
const navy='#0c1b49',blue='#3065db',ice='#c9edff',gold='#ffdd09';
const wallColor=(c,sign)=>sign>0?c.flags:c.second;

export function bannerTexture() {
  return paint(1024,128,(ctx,w,h)=>{
    ctx.fillStyle='#0e1947';
    ctx.fillRect(0,0,w,h);
    ctx.font='italic 900 112px Race,sans-serif';
    ctx.textAlign='right';
    ctx.fillStyle='white';
    ctx.fillText('POWDER',535,103);
    ctx.textAlign='left';
    ctx.fillStyle=gold;
    ctx.fillText('RUSH',545,103);
    for(const side of [-1,1])for(let i=0;i<3;i++){
      const x=w*.5+side*(321+i*49);
      poly(ctx,i===0?gold:'#7eb8ff',[x-16,0,x+14,0,x-11,128,x-41,128]);
    }
  });
}

// Build the snow from the same arc-length function that drives the board.
// Along the curved walls use the surface normal for overlaid blue paint,
// so the stripes stay a constant thickness right up to vertical.
function snow(g,c,from,length) {
  const distances=[0,4,flat];
  for(let i=1;i<=32;i++)distances.push(flat+(arc-flat)*i/32);
  const lanes=distances.map(q=>({...pipeProfile(q),q}));
  for(const d of [2,6,12,25,45,72,130,240]){
    lanes.push({x:rim+d,h:c.bank(rim+d),q:arc+d,angle:0});
  }
  for(const sign of [-1,1]){
    let prev;
    for(let s=from;s<=from+length;s+=5){
      const row=lanes.map(({x,h,q,angle})=>{
        const u=Math.sin(angle);
        const variation=.025*Math.sin(s*.45+q*.18)+.03*Math.cos(s*.103-q*.38);
        const bank=x>rim?.26:.18+u*(sign>0?.46:.24);
        const under=clamp((x-rim-5)/20,0,1);
        const tilt=under*(Math.cos(s*.14+q)*.57-.15);
        const color=tint(c.snow,c.shade,clamp(bank+variation+under*.37,0,1));
        const xyz=[sign*x,c.slope(s)+h+tilt,-s];
        return [xyz,color,[q*sign/22,s/22]];
      });
      if(prev)for(let i=1;i<row.length;i++){
        for(const v of [prev[i-1],prev[i],row[i],row[i],row[i-1],prev[i-1]])g.vertex(...v);
      }
      prev=row;
    }
  }
}
function markings(g,c,from,length,side) {
  const ink=wallColor(c,side);
  const p=(q,s,lift=.038)=>{
    const {x,h,angle}=pipeProfile(q);
    return [side*(x-lift*Math.sin(angle)),c.slope(s)+h+lift*Math.cos(angle),-s];
  };
  function line(q,width,col,start=from,end=from+length) {
    g.quad(p(q,start),p(q+width,start),p(q+width,end),p(q,end),col);
  }
  line(flat-.14,.19,'#7ab5f3');
  line(flat+.22,.07,'#a6d0ff');
  line(arc-1.05,.15,blue);
  line(arc-.64,.63,ink);
  line(arc-.68,.06,navy);
  line(PIPE.popLine-.28,.45,'#368fff');
  line(PIPE.popLine+.21,.13,'#f0fcff');
  for(let s=from;s<from+length;s+=20){
    // Faint perpendicular bands and ticks make the speed legible on snow.
    for(let q=flat;q<arc-.9;q+=1) {
      const next=Math.min(arc-.9,q+1);
      const accent=q<=flat+1||q>=arc-4;
      const color=accent?'#498af8':'#91c1ff';
      g.quad(p(q,s),p(q,s+.32),p(next,s+.32),p(next,s),color);
    }
    for(let i=0;i<5;i++) {
      const z=s+i*4;
      line(arc-1.52,.46,navy,z,z+.17);
      line(flat-(i?.47:1.12),i?.3:.94,blue,z,z+.16);
    }
    for(let n=0;n<3;n++){
      const q=flat+13.3+n*2.32;
      const col=n===2?ink:blue;
      for(let k=0;k<8;k++){
        const u=k/8,v=(k+1)/8;
        const a=q-2.5*u,b=q-2.5*v;
        for(const d of [-1,1]) {
          const z=s+10+d*u*3.54,f=s+10+d*v*3.54;
          g.quad(p(a,z,.062),p(b,f,.062),p(b+1.36,f,.062),p(a+1.36,z,.062),col);
        }
      }
    }
    for(let i=0;i<4;i++)line(.03,.15,'#87baf9',s+i*5,s+i*5+1.75);
  }
}

function barriers(g,panels,c,from,length,side) {
  const color=wallColor(c,side);
  const p=(x,y,s)=>[side*(rim+x),c.slope(s)+radius+y,-s];
  g.quad(p(0,.02,from),p(.7,.02,from),p(.7,.02,from+length),p(0,.02,from+length),color);
  for(let s=from;s<from+length;s+=10){
    const h=1.29;
    const a=side>0?s+10:s,b=side>0?s:s+10;
    g.quad(p(4.45,-.09,a),p(4.45,-.09,b),p(4.45,h,b),p(4.45,h,a),navy);
    g.quad(p(4.4,h,a),p(4.4,h,b),p(4.4,h+.12,b),p(4.4,h+.12,a),color);
    if((s/10)%2===0){
      panels.panel(p(4.4,.09,a),p(4.4,.09,b),p(4.4,1.24,b),p(4.4,1.24,a));
    }else{
      for(let i=0;i<7;i++){
        const u=s+i*1.36+.24;
        g.quad(p(4.39,.12,u),p(4.39,.12,u+.6),p(4.39,1.18,u+1.2),p(4.39,1.18,u+.6),i===3?gold:color);
      }
    }
    g.pipe(p(4.36,0,s),p(4.36,1.41,s),.081,navy,4);
    if((s/10)%4===0){
      const x=4.95;
      g.pipe(p(x,-.1,s),p(x,7.42,s),.062,navy,4);
      const u=(off,y)=>p(x+off*.67,y,s+off*.81);
      g.quad(u(0,1.7),u(1.48,2.3),u(1.48,7.4),u(0,7.4),color);
      for(let i=0;i<3;i++) {
        const y=i*.68+2.42;
        g.quad(u(.038,y),u(1.45,y+.69),u(1.45,y+.97),u(.038,y+.28),ice);
      }
    }
  }
}
function floodlight(g,c,s,side) {
  const x=side*(rim+10.7),y=c.slope(s)+radius;
  const top=13.8;
  const p=(dx,h,z=0)=>[x+dx,y+h,-s+z];
  g.pipe(p(0,-.9),p(0,top),.145,navy,6);
  g.pipe(p(0,-.1),p(0,2.15),.43,wallColor(c,side),6);
  for(const n of [-1,1]){
    g.pipe(p(0,top-2.5),p(-.29*side,top,n*1.65),.072,navy,5);
  }
  const lamp=(u,v,a=0)=>p(u*.48-side*a,top+v,-side*u*.88+a*.5);
  g.quad(lamp(-2.29,-1.32),lamp(2.29,-1.32),lamp(2.29,1.32),lamp(-2.29,1.32),navy);
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){
    const u=(i-2)*.86,v=(j-1)*.8;
    for(const k of [0,1]){
      const w=k?.28:.39;
      const q=(a,b)=>lamp(u+w*a,v+w*b,k?.09:.045);
      g.quad(q(-1,-1),q(1,-1),q(1,1),q(-1,1),k?'#fffbd3':'#a4ecff');
    }
  }
}

function stands(g,c,s,side,random) {
  const p=(x,y,z)=>[side*(rim+x),c.slope(s+z)+radius+y,-s-z];
  const coats=['#263072','#19c7fd','#ee306a','#3b4dab','#ff9039','#fff6ee','#6241cf'];
  for(let i=0;i<4;i++){
    const x=5.4+i*1.42,y=.75*i;
    g.quad(p(x,-.34,0),p(x,y,0),p(x,y,25),p(x,-.34,25),navy);
    g.quad(p(x,y,0),p(x+1.43,y,0),p(x+1.43,y,25),p(x,y,25),'#687eb8');
    for(let n=0;n<23;n++){
      if(random()<.16)continue;
      const z=n*1.05+random()*.42+.35;
      const h=y+.91+.28*random();
      const coat=coats[Math.floor(random()*coats.length)];
      const u=(a,b)=>p(x+.72,h+b,z+a);
      g.quad(u(-.26,-.73),u(.26,-.73),u(.32,.05),u(-.31,.05),coat);
      g.quad(u(-.19,.05),u(.2,.05),u(.16,.44),u(-.16,.44),navy);
      g.quad(u(-.19,.29),u(.18,.29),u(.16,.49),u(-.16,.49),random()>.5?gold:coat);
      if(random()>.66)g.quad(u(.18,0),u(.31,-.2),u(.57,.54),u(.46,.58),coat);
    }
  }
}

// From above the deck the eye can see well behind the grandstands.
// A pair of overlapping alpine ridges bridges the piste and the distant sky.
// Sample in absolute metres so adjacent streamed sections share every edge.
function foothills(g,c,from,length,side,random) {
  const p=(x,s,y)=>[side*x,c.slope(s)+radius+y,-s];
  for(const row of [0,1]){
    const x=86+row*46;
    const ridge=s=>{
      const t=s*.066+row*4+side;
      const peak=-6+row*6+Math.sin(t*.58)*3+Math.sin(t*1.31)*4.3+Math.sin(t*3.4)*1.76;
      return p(x+6*Math.sin(t),s,peak);
    };
    for(let s=from;s<from+length;s+=5){
      const a=ridge(s),b=ridge(s+5);
      const light=a[1]<b[1];
      const l=p(x-24,s,-12-row*10),r=p(x-24,s+5,-12-row*10);

      const u=light?.23:.09,v=.11+random()*.3;
      const knee=(a,b,f)=>a.map((t,i)=>t+(b[i]-t)*f);
      const lo=knee(a,l,v),hi=knee(b,r,u);
      g.quad(l,lo,hi,r,light?'#5579c4':'#2654ac');
      g.quad(a,b,hi,lo,light?'#d3e9ff':'#789eff');
    }
  }
  // Narrow layers of spruce silhouettes add parallax at the top of a jump.
  for(let i=0;i<86;i++){
    const x=65+random()*15;
    const s=from+length*random();
    const base=c.bank(x)-radius-1.62;
    const h=6+random()*9+Math.cos(s*.19)*2;
    const w=h*(.21+random()*.08);
    const tip=p(x,s,base+h),left=p(x,s-w,base),right=p(x,s+w,base);
    const color=random()>.5?'#274087':'#183071';
    g.tri(left,tip,right,color);
    g.tri(left,p(x-w,s,base+.3),tip,'#496dc0');
  }
}

export function pipePark(c,idx,materials,length,pine,lodge) {
  const root=new THREE.Group();
  const g=new Geo(), terrain=new Geo(), panels=new Geo();
  const from=idx*length;
  const random=rng(c.seed+idx*6793);
  snow(terrain,c,from,length);
  terrain.mesh(materials.piste,root);
  for(const side of [-1,1]){
    markings(g,c,from,length,side);
    barriers(g,panels,c,from,length,side);
    foothills(g,c,from,length,side,rng(c.seed+idx*413+side*13));
    const offset=side===1?0:13;
    for(const z of [7,47])floodlight(g,c,from+z+offset,side);
    if((idx+side)%3!==0)stands(g,c,from+14+offset,side,random);
    if((idx+side)%3===0)lodge(g,c,side*45,from+29+offset,side);
    for(let i=0;i<18;i++){
      const s=from+length*random();
      const x=side*(43+random()*24);
      pine(g,c,random,x,s,6+random()*13,false);
    }
  }
  g.mesh(materials.static,root);
  panels.mesh(materials.banner,root);
  return root;
}
