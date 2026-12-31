import { rng } from './course.js';
import { tint } from './geometry.js';

// Keep landmarks in the terrain batch. They move against the distant
// panorama during a carve, with no per-building materials or draw calls.
function skyline(g,at,rand) {
  const w=4+rand()*3,d=w*.85,h=17+rand()*38;
  const bright=rand()>.5?'#fa59e9':'#3cd9ff';
  const glass=tint('#161538','#4951aa',rand()*.52);
  const panel=(x,z,y,width,height,col)=>{
    const p=(i,j)=>at(x+(z?i:0)*width,(z?d+.05:i*width),y+j*height);
    g.quad(p(0,0),p(1,0),p(1,1),p(0,1),col);
  };
  g.box(...at(0,0,h*.5-24),2*w,h+48,2*d,{front:glass,side:'#101b45',top:'#7686d1'});
  g.box(...at(0,0,h+.83),1.37*w,1.72,1.39*d,'#182755');
  // Vertical luminous fins, stepped crowns and floors of lit windows.
  panel(-w,1,-8,.26,h+8,bright);
  panel(w-.29,1,-8,.26,h+8,bright);
  panel(-w,1,h-.51,2*w,.42,'#c2e8ff');
  for(let y=h-3;y>-9;y-=2.55){
    const ink=rand()<.3?tint(bright,'#ffffff',rand()*.48):'#3c53a2';
    const split=w*rand();
    panel(-w+.48,1,y,w-.64+split,.46,ink);
    if(split<w*.55)panel(split+.4,1,y,w-.8-split,.46,bright);
    panel(-w-.05,0,y,d-.23,.44,rand()>.76?bright:'#303b8b');
    panel(w+.05,0,y,d-.23,.44,rand()>.76?bright:'#303b8b');
  }
  if(h>36){
    g.box(...at(0,0,h+4),.25,7,.25,'#875c9a');
    g.box(...at(0,0,h+7.5),.52,.71,.52,'#ff5b89');
  }
}

function icefall(g,at,rand) {
  const h=4+rand()*17;
  for(let j=-3;j<=3;j++){
    const top=h+rand()*3-Math.abs(j)*2.7;
    const inner=rand()*3,d=j*2.4;
    const tip=at(-inner+rand(),d,-10-rand()*35);
    const a=at(-inner-1,d-1.34,top-.8),b=at(-inner-1.6,d+.27,top+.48),c=at(-inner-.74,d+1.29,top);
    const peak=at(-inner+rand()*2,d,top+rand()*8);
    g.tri(a,b,tip,j%2?'#9aedff':'#279bcd');
    g.tri(b,c,tip,j%2?'#178dc6':'#40cef9');
    g.tri(a,b,peak,'#effdff');g.tri(b,c,peak,'#71deff');
    g.tri(a,tip,at(3,d-1,top),'#206eb1');
    g.tri(c,tip,at(3,d+1,top),'#48ccf1');
  }
}

function basalt(g,at,rand) {
  const h=1.4+rand()*9;
  for(let j=-2;j<=2;j++){
    const v=h-Math.abs(j)*1.3+rand()*3;
    const d=j*3.42,dx=rand()*4;
    const top=at(dx,d,v),ink=rand()>.6?'#522335':'#2a2035';
    const a=at(dx-2,d-2.2,v-1.13),b=at(dx-3.8,d+.27,v-1.85),c=at(dx-2,d+2.23,v-2.28);
    const base=at(dx-6.4,d,-29);
    g.tri(a,b,base,ink);g.tri(b,c,base,'#251a2e');
    g.tri(a,b,top,'#9a4843');g.tri(b,c,top,ink);
    g.tri(a,base,at(dx+5,d-1.5,-15),ink);
    g.tri(c,base,at(dx+6,d+1.45,-16),ink);
    // A narrow hot core in a wider orange fissure on the shadow side.
    if(j%2){
      let x=dx-3.98,z=d+.3,y=v-1.84;
      for(let k=0;k<6;k++){
        const nx=x-.69,nz=z+rand()-.44,ny=y-4.35;
        g.quad(at(x,z,y),at(x,z+.78,y),at(nx,nz+.76,ny),at(nx,nz,ny),'#ff410f');
        g.quad(at(x-.04,z+.23,y),at(x-.04,z+.54,y),at(nx-.04,nz+.51,ny),at(nx-.04,nz+.25,ny),'#ffca49');
        x=nx;y=ny;z=nz;
      }
    }
  }
}

const themes={afterglow:skyline,icefalls:icefall,caldera:basalt};

export function landmarks(g,c,from,length,side){
  const build=themes[c.region?.sky];
  if(!build)return;
  const rand=rng(c.seed+from*607+side*37057);
  for(let s=from+10;s<from+length;s+=20){
    const open=c.pipe || c.routes.every(o=>o.hand!==side||s<o.s-10||s>o.s+o.len+10);
    const gap=!c.pipe&&c.inGap(s);
    const x=c.pipe?68:open?(gap?36:31):60;
    const y=c.pipe?17:gap?-21:open?3:-14;
    const distance=x+rand()*7;
    const at=(dx,dz,h)=>[side*(distance+dx),c.slope(s)+y+h,-s+dz];
    build(g,at,rand);
  }
}
