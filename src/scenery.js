import * as THREE from 'three';
import { pipePark } from './pipe-park.js';
import { clamp, rng, mix, TAU, APRON, rampHeight, railHeight } from './course.js';
import { Geo, tint, rgb, paint, poly } from './geometry.js';

const white='#fffef6', ink='#0b2343', orange='#ff4e16', lemon='#ffdf00';
export const SECTION = 80;
export const point = (c,x,s,y=0) => [c.center(s)+x, c.slope(s)+y,-s];
export const ground = (c,x,s,offset=0) => [c.center(s)+x,c.floor(x,s)+offset,-s];

export function snowSurface() {
  const tex = paint(1024,1024,(ctx,w,h)=>{
    const rand = rng(199);
    ctx.fillStyle='#ffffff'; ctx.fillRect(0,0,w,h);
    // Grooming lines, granular ice and little blue scoops of windblown snow.
    for(let i=0;i<256;i++) {
      ctx.fillStyle='rgba(101,165,237,'+(.022+rand()*.035)+')';
      ctx.fillRect(i*4,0,1,h);
    }
    for(let i=0;i<5700;i++) {
      const x=rand()*w,y=rand()*h,a=rand()*.145,l=rand()**6;
      ctx.fillStyle='rgba(87,143,235,'+a+')';
      ctx.fillRect(x,y,1+1.8*rand(),2+l*22);
    }
    for(let i=0;i<370;i++) {
      const x=rand()*w,y=rand()*h,d=rand()**2;
      poly(ctx,'rgba(79,144,228,'+(.038+.07*rand())+')',
        [x,y,x+4*d,y-26*d,x+23*d,y-37*d,x+8*d,y-24*d,x+11*d,y-23*d]);
      poly(ctx,'#fff',[x,y,x+10*d,y-20*d,x+18*d,y-24*d,x+7*d,y]);
    }
    for (let k=0;k<3;k++) {
      for (let j=0;j<2;j++) {
        ctx.strokeStyle=j?'rgba(235,248,255,.72)':'rgba(101,167,247,.16)';
        ctx.lineWidth=j?3:6;
        ctx.beginPath();
        for (let y=0;y<=h;y+=8) {
          const x=200+320*k + 105*Math.sin(y/h*TAU+k*2.3) + j*3;
          ctx.lineTo(x,y);
        }
        ctx.stroke();
      }
    }
  });
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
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
  const lanes = [-100,-60,-44,-32,-27,-22,-20,-19,-18,-17,-16,-15,-14,-13,-11,-8,-5,-2,1,4,7,10,12,13,14,15,16,17,18,19,20,22,27,32,44,60,100];
  let prev;
  for(let s=from;s<=from+SECTION;s+=2) {
    const row = lanes.map(x=>{
      const side = Math.abs(x);
      const mound = clamp((side-19)/8,0,1);
      const rim = clamp((side-12)/6,0,1);
      const light = .052*Math.sin(x*.25+s*.09) + .04*Math.sin(x*.47-s*.26) + .036*Math.cos(s*.33+x*.06);
      const extra = mound*(Math.sin(x*.33+s*.071)*.86 + .54*Math.cos(x*.36-s*.193));
      let shadow = .23 + light*1.13 + rim * (x>0?.44:.07) + mound * .12;
      if (c.index === 1) shadow += rim*(x<0?.38:-.22);
      const color = tint(c.snow,c.shade,clamp(shadow,0,1));
      return [ground(c,x,s,extra),color,[x/24,s/24]];
    });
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
function shadow(g,c,x,s,w,h) {
  const sign = c.index===1?1:-1;
  const dx = sign*h*.56;
  const color = tint(c.shade,c.shadeDeep,.19);
  const a=(t,off)=>ground(c,x+dx*t,s-1.1*t+off,.078);
  g.tri(a(0,w*.55),a(0,-w*.55),a(1,0),color);
  if (h>2) {
    g.quad(a(.24,w*.85),a(.24,-w*.85),a(.56,-w*.37),a(.56,w*.37),color);
    g.tri(a(.37,w*.92),a(.39,-w*.92),a(1.21,-.12),color);
    g.tri(a(.67,w*.62),a(.69,-w*.62),a(1.15,.18),color);
  }
}

function pine(g,c,rand,x,s,h,near=true) {
  const [px,py,pz]=ground(c,x,s,near?-.54:-1.42);
  const w = h*(.159+rand()*.066);
  const bark = tint(c.tree,ink,.28);
  if (near) {
    g.box(px,py+.18*h,pz,w*.23,h*.45,w*.23,{front:'#493449',side:bark,top:ink});
    shadow(g,c,x,s,w,h);
  }
  const shift = rand()*6, n=near?8:5;
  const levels=near?4:3;
  const az=rand();
  for (let j=0;j<levels;j++) {
    const t=j/(levels-1), bottom=.14+t*.52;
    const size=w*(1.03-.55*t);
    let low,top;
    const peak=[px,py+(bottom+.405-.018*t)*h,pz];
    const tip=[px,py+(bottom+.44-.018*t)*h,pz];
    for(let i=0;i<=n;i++){
      const a=shift+j*.92+i*TAU/n;
      const cos=Math.cos(a), sin=Math.sin(a), alt = i%2;
      const branch=[px+sin*size*(1+alt*.13),py+(bottom+.057*alt)*h,pz+cos*size*(1+alt*.13)];
      const cap=[px+sin*size*(.83+alt*.16),py+(bottom+.088+.032*alt+Math.sin(a*3)*.025)*h,pz+cos*size*(.83+alt*.16)];
      const darkSide = sin*(c.index===1?-1:1) < -.04;
      if (i) {
        const shade = darkSide?tint(c.tree,ink,.2):tint(c.tree,c.shadeDeep,.25+az*.17);
        g.tri(low,branch,peak,shade);
        const pineSnow=darkSide ? tint(c.shade,c.shadeDeep,.21+alt*.20) : tint(c.snow,c.shade,alt*.3+.08);
        g.tri(top,cap,tip,pineSnow);
        if(near) {
          const topLip=[top[0],top[1]-h*.033,top[2]],capLip=[cap[0],cap[1]-h*.026,cap[2]];
          g.quad(top,cap,capLip,topLip,darkSide?c.shadeDeep:c.shade);
        }
      }
      low=branch;top=cap;
    }
  }
}
function boulder(g,c,rand,x,s,w,h) {
  const [px,py,pz]=ground(c,x,s,-.9), t=rand();
  const shade=tint(c.rock,c.tree,.47);
  g.rings([[py-.9,w,w*.91,px,pz],[py+h*.74,w*.86,w*.8,px-.24,pz],[py+h,w*.41,w*.37,px+.14,pz]],
    (j,i)=>tint(shade,c.rock,(i*1.7+j*.4+t)%1),7,t);
  g.rings([[py+h*.75,w*.89,w*.81,px-.28,pz],[py+h*.84,w*.88,w*.77,px-.20,pz],[py+h*1.05,w*.52,w*.43,px+.14,pz]],
    (j,i)=>!j?c.shade:tint(c.snow,c.shade,i%3*.31),7,t);
}
function pennant(g,c,x,s,side,col,tall=false) {
  const [xx,y,z] = ground(c,x,s);
  const h=tall?4.8:2.17;
  g.pipe([xx,y-.12,z],[xx,y+h,z],tall?.055:.035,ink,4);
  const u=xx+side*(tall?.9:.88);
  if (tall) {
    const f=(a,b,d=.04)=>[xx+side*a,y+b,z+d];
    g.quad(f(0,1.01),f(.82,1.36),f(.82,h-.03),f(0,h),col);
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
  g.box(...p(0,2,0),8,5.5,6,wood);
  for (let i=0;i<7;i++) g.box(...p(0,.4+i*.7,0),8.1,.07,6.1,'#452733');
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
    g.quad(p(0,.95),p(.5*a,.5),p(.5*a,.12),p(0,.57),col);
  }
}

function kicker(g,c,o) {
  const {x,s,w,len,mega} = o, start=s-len;
  const lipColor=o.xl?'#6521d1':mega?c.flags:c.second;
  const p=(i,j,k=0)=>point(c,i,j,rampHeight(o,j)+k);
  // A thick edge of painted ice and a pair of bright takeoff boards.
  for(let i=0;i<12;i++){
    const a=start+len*i/12, b=start+len*(i+1)/12, l=x-w*.5,r=x+w*.5;
    const top=i===11 ? lipColor : tint(c.snow,c.shade,.18+.27*i/12);
    g.quad(p(l,a,.04),p(r,a,.04),p(r,b,.04),p(l,b,.04),top);
    for(const u of [-1,1]){
      const k=x+u*w*.5;
      g.quad(p(k,a,.055),p(k,b,.055),point(c,k+u*APRON,b,.005),point(c,k+u*APRON,a,.005),
        i===11?lipColor:c.shadeDeep);
      g.quad(p(k,a,.064),p(k-u*.27,a,.064),p(k-u*.27,b,.064),p(k,b,.064),lipColor);
      g.quad(p(k-u*.31,a,.065),p(k-u*.43,a,.065),p(k-u*.43,b,.065),p(k-u*.31,b,.065),white);
      if(i===2 || i===6||i===9) {
        g.quad(p(k-u*.02,a,.077),p(k-u*.27,a,.077),p(k-u*.27,a+.36,.077),p(k-u*.02,a+.36,.077),white);
      }
    }
  }
  const at=(a,b)=>p(a,b,.093);
  for(let i=0;i<(o.xl?4:mega?3:2);i++) marker(g,at,x,s-5.56-2.52*i,w*.48,3.58,lipColor);
  for (const side of [-1,1]) pennant(g,c,x+side*(w/2+.28),s-.35,side,lipColor,true);
  for(const side of [-1,1]){
    const k=x+side*w*.5;
    g.tri(point(c,k,s),p(k,s,.055),point(c,k+side*APRON,s),c.shadeDeep);
  }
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
    g.quad(p(-.64,a,0),p(.64,a,0),p(.64,b,0),p(-.64,b,0),i===0?lemon:ink);
  }
  g.quad(p(-.64,s,0),p(.64,s,0),p(.64,s,-.42),p(-.64,s,-.42),c.rail);
  stripe(g,c,x-.87,x+.7,s,len,c.shade);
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
function gondolas(g,c,s) {
  const px=c.center(s);
  const lift=(x,h=0,d=0)=>[px+x,c.slope(s)+16+2*(x/47)**2+h,-s-x*.26+d];
  const cabin = x=>{
    const ct=(a,b,d)=>lift(x).map((n,i)=>n+[a,b,d][i]);
    g.pipe(ct(0,0,0),ct(0,-1.42,0),.095,ink);
    g.box(...ct(0,-1.23,0),2.87,.34,2.16,ink);
    g.box(...ct(0,-1.52,0),3.21,.48,2.46,'#f32820');
    g.box(...ct(0,-2.39,0),3.18,1.48,2.4,{front:'#09284c',side:'#164367',top:ink});
    g.box(...ct(0,-3.4,0),3.22,.86,2.46,{front:'#ff391d',side:'#a21235',top:ink});
    g.box(...ct(0,-3.94,0),2.99,.26,2.23,ink);
    for(const k of [-1,0,1]) {
      g.box(...ct(k*1.0,-2.37,1.225),.84,1.03,.09,k===0?'#185987':'#3c92bb');
      g.box(...ct(k*1.0,-2.64,1.28),.84,.3,.06,'#113963');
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
  for(let x=-66;x<65;x+=22)cabin(x);
}

export function buildSection(c,idx,materials) {
  if(c.pipe)return pipePark(c,idx,materials,SECTION,pine,lodge);
  const from=idx*SECTION;
  const rngLocal=rng(c.seed+6394349*(idx+5));
  const root=new THREE.Group();
  const g=new Geo(), terrain=new Geo(), signs=new Geo();
  piste(terrain,c,from);
  terrain.mesh(materials.piste,root);
  for(const side of [-1,1]) {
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
  if(c.index!==3 && idx>=0 && (idx===0 || idx%5===0) && from<c.length-130) gondolas(g,c,from+73);
  for(const o of c.objects) {
    if(o.s<from || o.s>=from+SECTION) continue;
    if(o.type==='ramp') kicker(g,c,o);
    if(o.type==='rail') rail(g,c,o);
    if(o.type==='boost') boost(g,c,o);
    if(o.type==='log'||o.type==='pine') hazard(g,c,rngLocal,o);
    if(o.type==='finish') finish(g,c,signs);
  }
  g.mesh(materials.static,root);
  if(signs.p.length) signs.mesh(materials.sign,root);
  return root;
}
