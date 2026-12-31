import * as THREE from 'three';
import { PIPE, pipeProfile, clamp, rng } from './course.js';
import { Geo, paint, poly, tint } from './geometry.js';
import { pipeLight } from './light.js';
import { landmarks } from './landmarks.js';
import { gapBridges } from './rail-park.js';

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
function snow(g,c,from,length,outer) {
  const distances=[0,4,flat];
  const resolution=c.colors?24:32;
  for(let i=1;i<=resolution;i++)distances.push(flat+(arc-flat)*i/resolution);
  const curve=distances.map(q=>({...pipeProfile(q),q}));
  for(const sign of [-1,1]){
    const lanes=[...curve];
    if(outer.includes(sign))for(const d of [2,6,12,25,45,72,130,240]){
      lanes.push({x:rim+d,h:c.bank(rim+d),q:arc+d,angle:0});
    }
    let prev;
    for(let s=from;s<=from+length;s+=c.colors?10:5){
      const row=lanes.map(({x,h,q,angle})=>{
        const under=clamp((x-rim-5)/20,0,1);
        const tilt=under*(Math.cos(s*.14+q)*.57-.15);
        const color=x>rim?tint(c.snow,c.shade,.17+.38*under):pipeLight(c,sign*x,h,sign*angle,s);
        const xyz=[sign*x,c.slope(s)+h+tilt,-s];
        return [xyz,color,[q*sign/16,s/16]];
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
  if(c.colors) {
    line(arc-2.45,1.24,tint(ink,c.shade,.14));
    line(arc-2.65,.21,navy);
    line(flat+.39,.14,ink);
  }
  line(PIPE.popLine-.28,.45,'#368fff');
  line(PIPE.popLine+.21,.13,'#f0fcff');
  for(let s=from;s<from+length;s+=20){
    // Faint perpendicular bands and ticks make the speed legible on snow.
    const step=c.colors?2:1;
    for(let q=flat;q<arc-.9;q+=step) {
      const next=Math.min(arc-.9,q+step);
      const accent=q<=flat+1||q>=arc-4;
      const color=accent?'#498af8':'#91c1ff';
      g.quad(p(q,s),p(q,s+.32),p(next,s+.32),p(next,s),tint(color,c.shade,.36));
    }
    for(let i=0;i<5;i++) {
      const z=s+i*4;
      line(arc-1.52,.46,navy,z,z+.17);
      line(flat-(i?.47:1.12),i?.3:.94,blue,z,z+.16);
    }
    for(let n=0;n<3;n++){
      const q=flat+13.3+n*2.32;
      const col=tint(n===2?ink:blue,c.shade,n===2?.12:.38);
      const div=c.colors?3:8;
      for(let k=0;k<div;k++){
        const u=k/div,v=(k+1)/div;
        const a=q-2.5*u,b=q-2.5*v;
        for(const d of [-1,1]) {
          const z=s+10+d*u*3.54,f=s+10+d*v*3.54;
          g.finish('paint',p(a,z,.062),p(b,f,.062),p(b+1.02,f,.062),p(a+1.02,z,.062),col);
        }
      }
    }
    if(!c.colors)for(let i=0;i<4;i++)line(.03,.15,'#87baf9',s+i*5,s+i*5+1.75);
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
// The lens glow and each reflector are baked into a single card.
// A lamp bank only needs a pair of triangles in the transparent pass.
export function lampMaterial() {
  const map=paint(256,160,ctx=>{
    const glow=(x,y,r,light)=>{
      const gr=ctx.createRadialGradient(x,y,0,x,y,r);
      gr.addColorStop(0,light);
      gr.addColorStop(.32,'#a2ceff84');
      gr.addColorStop(1,'#6294ff00');
      ctx.fillStyle=gr;
      ctx.fillRect(x-r,y-r,r*2,r*2);
    };
    ctx.globalCompositeOperation='lighter';
    glow(104,80,78,'#c1e8ffa0');
    glow(152,80,78,'#c1e8ffa0');
    for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){
      const x=128+i*20,y=80+j*18;
      glow(x,y,15,'#fff');
      ctx.fillStyle='#fffce8';
      ctx.beginPath();
      ctx.arc(x,y,6.8,0,Math.PI*2);
      ctx.fill();
    }
  });
  const mat=new THREE.MeshBasicMaterial({map,transparent:true,depthWrite:false,fog:false,
    side:THREE.DoubleSide,blending:THREE.AdditiveBlending});
  mat.forceSinglePass=true;
  mat.userData.lamp=true;
  return mat;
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
  // Tilt the bank down and towards riders coming up to the lip.
  const lamp=(u,v,a=0)=>p(u*.48-side*(a*.88+v*.22),top+.97*v-a*.25,side*u*.88+v*.12+a*.48);
  g.quad(lamp(-2.29,-1.32),lamp(2.29,-1.32),lamp(2.29,1.32),lamp(-2.29,1.32),navy);
  const q=(a,b)=>lamp(a*5.57,b*3.48,.11);
  (g.lamps??=new Geo()).panel(q(-1,-1),q(1,-1),q(1,1),q(-1,1));
}

function stands(g,c,s,side,random) {
  const p=(x,y,z)=>[side*(rim+x),c.slope(s+z)+radius+y,-s-z];
  const people=g.crowd??=new Geo();
  for(let i=0;i<4;i++){
    const x=5.4+i*1.42,y=.75*i;
    g.finish('concrete',p(x,-.34,0),p(x,-.34,25),p(x,y+.54,25),p(x,y+.54,0),'#637496');
    g.quad(p(x,y+.54,0),p(x+1.43,y+.54,0),p(x+1.43,y+.54,25),p(x,y+.54,25),'#90a2b6');
    // Sections of bleachers face the course. Small offsets, staggered
    // rows and reversed panels break up repetition as the camera passes.
    const offset=random()*.65;
    for(let n=0;n<4;n++){
      const near=n*6.06+offset,far=near+5.78;
      const bottom=(i+n)%2?.08:.546;
      const top=bottom+.381;
      const u=random()<.5?.003:.997,v=1-u;
      const a=x+.26+random()*.25;
      const h=y+1.97+random()*.097;
      const light=tint('#93aaf2','#fff1eb',.25+random()*.61);
      people.panel(p(a,y+.51,near),p(a,y+.51,far),p(a,h,far),p(a,h,near),light,
        [u,bottom],[v,bottom],[v,top],[u,top]);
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
      g.quad(l,lo,hi,r,light?'#6080b1':'#36548b');
      g.quad(a,b,hi,lo,light?'#cfdefb':'#83a4db');
    }
  }
  // Narrow layers of spruce silhouettes add parallax at the top of a jump.
  const forest=g.forest??=new Geo();
  for(let i=0;i<length*45/80;i++){
    const x=65+random()*15;
    const s=from+length*random();
    const base=c.bank(x)-radius-1.62;
    const h=6+random()*9+Math.cos(s*.19)*2;
    const w=h*(.21+random()*.08);
    const u=random()>.5?.002:.502,v=u+.496;
    const shade=tint('#455384','#bbd2ff',random()*.8);
    const at=(a,b)=>p(x+a*w*.54,s+a*w,base+h*b);
    forest.panel(at(-1,0),at(1,0),at(1,1),at(-1,1),shade,[u,0],[v,0],[v,1],[u,1]);
  }
}

// A ploughed channel between pipes keeps the fixed posts below the
// landing path. Snow and the closest pipe wall share a groomed surface.
function deck(g,terrain,c,from,length,side) {
  const p=(x,s,lift=0)=>[side*(rim+x),c.slope(s)+c.bank(side*(rim+x))+lift,-s];
  const ink=tint(c.flags,navy,.08);
  const base=5.5/1.75;
  const strip=(a,b,color,lift=0)=>g.quad(p(a,from,lift),p(b,from,lift),p(b,from+length,lift),p(a,from+length,lift),color);
  strip(0,.26,ink);

  strip(.32,.56,'#d5e4f4',.045);
  strip(base,base+.38,navy);
  const floor=tint(c.shade,'#9daec4',.63);
  for(let s=from;s<from+length;s+=10){
    const a=base+.38,b=10;
    const light=side===1?'#9fa8bb':'#8995ae';
    g.finish('concrete',p(base,s),p(base,s+10),p(.26,s+10),p(.26,s),light);
    terrain.panel(p(a,s),p(b,s),p(b,s+10),p(a,s+10),floor,
      [a*side/16,s/16],[b*side/16,s/16],[b*side/16,(s+10)/16],[a*side/16,(s+10)/16]);
    g.quad(p(.56,s,.055),p(.56,s+.14,.055),p(base,s+.14,.055),p(base,s,.055),'#34455d');
    g.quad(p(.59,s,.06),p(.59,s+2.7,.06),p(.79,s+2.7,.06),p(.79,s,.06),ink);
  }
  strip(9.86,10,'#849ab5',.024);
}

export const laneSigns=c=>c.colors.map((ink,i)=>numberPlate(i+1,ink));

function numberPlate(number,ink) {
  const map=paint(512,384,(ctx,w,h)=>{
    ctx.fillStyle=navy;
    poly(ctx,navy,[52,0,510,0,460,384,2,384]);
    poly(ctx,ink,[64,13,495,13,448,370,17,370]);
    for(let i=0;i<4;i++){
      const x=44+i*40;
      poly(ctx,navy,[x,370,x+13,370,x+63,309,x+50,309]);
    }
    ctx.fillStyle='#fff';
    ctx.font='italic 900 363px Race,sans-serif';
    ctx.textAlign='center';
    ctx.fillText(String(number).padStart(2,'0'),261,285);
    for(let i=0;i<3;i++){
      const x=248+i*52;
      poly(ctx,'#ffec6b',[x,349,x+24,349,x+56,303,x+32,303]);
    }
  });
  return new THREE.MeshBasicMaterial({map,side:THREE.DoubleSide,alphaTest:.42});
}

function wayfinding(c,from,length,lane,root,g,materials) {
  const numbers=new Geo();
  const p=(x,s,lift=.042)=>[x,c.slope(s)+lift,-s];
  const stripe=(x,w,s,z,color)=>g.quad(p(x,s),p(x+w,s),p(x+w,z),p(x,z),color);
  for(let s=from;s<from+length;s+=40){
    numbers.panel(p(-3.32,s+12),p(3.32,s+12),p(3.32,s+20),p(-3.32,s+20));
    for(const sign of [-1,1]){
      stripe(sign*4.67,.17,s+4,s+28,c.flags);
      stripe(sign*4.99,.07,s+8,s+24,blue);
      stripe(sign*1.4,.19,s+26,s+36,c.flags);
      for(let i=0;i<3;i++)stripe(sign*5.48,.33,s+10+i*4,s+11+i*4,blue);
      // Lane IDs face downhill riders on both walls.
      const pos=(q,z)=>{
        const {x,h,angle}=pipeProfile(q);
        return [sign*(x-.068*Math.sin(angle)),c.slope(z)+h+.068*Math.cos(angle),-z];
      };
      const anchor=s+15;
      const near=sign>0?anchor+4:anchor,far=near-sign*4;
      const lo=arc-8.17;
      for(let n=0;n<5;n++){
        const a=n/5,b=(n+1)/5;
        const q=lo+4*a,u=lo+4*b;
        numbers.panel(pos(q,near),pos(q,far),pos(u,far),pos(u,near),'#fff',[0,a],[1,a],[1,b],[0,b]);
      }
    }
  }
  materials.lanes??=laneSigns(c);
  numbers.mesh(materials.lanes[lane],root);
}

function buildLane(c,idx,materials,length,pine,lodge,lane,outer,root){
  const g=new Geo(), terrain=new Geo(), panels=new Geo();
  const from=idx*length;
  const random=rng(c.seed+idx*6793);
  snow(terrain,c,from,length,outer);
  if(c.colors)wayfinding(c,from,length,lane,root,g,materials);
  for(const side of [-1,1]){
    markings(g,c,from,length,side);
    if(!outer.includes(side)){
      deck(g,terrain,c,from,length,side);
      continue;
    }
    barriers(g,panels,c,from,length,side);
    foothills(g,c,from,length,side,rng(c.seed+idx*413+side*13));
    landmarks(g,c,from,length,side);
    const offset=side===1?0:13;
    for(let z=7;z<length;z+=40)floodlight(g,c,from+z+offset,side);
    const short=length<80;
    if((idx+side)%3!==0)stands(g,c,from+(short?6:14+offset),side,random);
    else lodge(g,c,side*45,from+(short?21:29+offset),side);
    for(let i=0;i<length*18/80;i++){
      const s=from+length*random();
      const x=side*(43+random()*24);
      pine(g,c,random,x,s,6+random()*13,false);
    }
  }
  terrain.mesh(materials.piste,root);
  g.mesh(materials.static,root);
  g.forest?.mesh(materials.pines,root);
  g.crowd?.mesh(materials.crowd||materials.pines,root);
  g.lamps?.mesh(materials.lamps||materials.static,root);
  if(panels.p.length)panels.mesh(materials.banner,root);
}

export function pipePark(c,idx,materials,length,pine,lodge) {
  const root=new THREE.Group();
  if(c.pipes===1){
    buildLane(c,idx,materials,length,pine,lodge,0,[-1,1],root);
    return root;
  }
  // Each lane is built in local coordinates and translated as a unit.
  // Only the two outside walls get spectator stands and light towers.
  c.centers.forEach((offset,i)=>{
    const group=new THREE.Group();
    group.position.x=offset;
    root.add(group);
    const outer=i===0?[-1]:i===c.pipes-1?[1]:[];
    const bank=x=>c.bank(offset+x);
    const local={...c,bank,floor:(x,s)=>c.slope(s)+bank(x),flags:c.colors[i],second:c.colors[i]};
    buildLane(local,idx,materials,length,pine,lodge,i,outer,group);
  });
  gapBridges(c,idx*length,length,materials,root);
  // Cache the nearest possible edge and the maximum height *above
  // the slope* for each batch. This remains valid when laps rebase.
  const batches=[];
  for(const child of root.children) {
    for(const node of child.isGroup?child.children:[child]){
      const xyz=node.geometry.attributes.position.array;
      let left=Infinity,right=-Infinity,top=-Infinity;
      for(let i=0;i<xyz.length;i+=3){
        left=Math.min(left,xyz[i]);
        right=Math.max(right,xyz[i]);
        top=Math.max(top,xyz[i+1]-c.slope(-xyz[i+2]));
      }
      const dx=child.position.x;
      batches.push({node,left:left+dx,right:right+dx,top});
    }
  }
  root.userData.pipeBatches={batches,from:idx*length,to:(idx+1)*length,slope:c.slope,spacing:c.spacing,half:c.half};
  return root;
}

// Below a lip, whole neighbouring lanes can be invisible. Compare
// each batch to the plane through the eye and the top of that wall.
// A camera looking in from the junction needs to see all lanes.
export function cullPipes(sections,eye) {
  let source;
  for(const section of sections.values()){
    const park=section.userData.pipeBatches;
    if(!park)continue;
    const s=section.position.z-eye.z;
    if(s>=park.from && s<park.to){
      source=section.userData.source;
      break;
    }
  }
  for(const section of sections.values()){
    const park=section.userData.pipeBatches;
    if(!park)continue;
    const {batches,slope,spacing,half}=park;
    const x=eye.x-section.position.x;
    const h=eye.y-section.position.y-slope(section.position.z-eye.z);
    const lane=spacing*Math.round(x/spacing);
    const l=lane-rim,r=lane+rim;
    const dx=Math.max(0,Math.abs(x-lane)-flat);
    const inside=source!==undefined && section.userData.source===source && Math.abs(x)<half &&
      h<radius-.2 && dx*dx+(radius-h)**2<radius*radius;
    for(const {node,left,right,top} of batches){
      node.visible=!inside ||
        (left<r || (top-h)*(r-x)>=(radius-h-.12)*(left-x)) &&
        (right>l || (top-h)*(x-l)>=(radius-h-.12)*(x-right));
    }
  }
}
