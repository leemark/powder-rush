import { Geo, panelUV, tint } from './geometry.js';
import { MEGA_GRADE, GOLD, entryBlend } from './mega.js';
import { clamp, ease, rng } from './course.js';

const navy='#12214b',shadow='#0c1430',aqua='#2cffe9',blue='#0079b8',gold='#ffbe0d';
const snow='#f7fcff',slate='#566e8b',metal='#9cb7ce';
const pt=(x,s,h)=>[x,h+MEGA_GRADE*s,-s];
const on=(p,x=0,h=0)=>pt(p.x+x,p.s,p.h+h);
const offset=(p,d,h=0)=>[p.x+d*p.side[0]+h*p.up[0],
  MEGA_GRADE*p.s+p.h+d*p.side[1]+h*p.up[1],-p.s+d*p.side[2]+h*p.up[2]];

function diamond(g,x,s,h,r){
  const corner=(i,k)=>pt(x+r*k*Math.sin(i*Math.PI/2),s,h+r*k*Math.cos(i*Math.PI/2));
  for(let i=0;i<4;i++){
    for(const [a,b,color] of [[1.1,.6,navy],[1,.75,aqua],[.74,.69,snow]]) {
      const v=(j,f)=>{const p=corner(j,f);p[2]+=.1*(1.15-a);return p};
      g.quad(v(i,a),v(i+1,a),v(i+1,b),v(i,b),color);
    }
    g.tri(corner(i,.46),corner(i+1,.46),pt(x,s-.32,h),[aqua,blue,'#0e5fec',snow][i]);
  }
}

// An open arch around the actual catch width, with the same cyan
// diamond on every approach, including the approaches in a whiteout.
function gate(g,o) {
  const {s,x}=o;
  for(const hand of [-1,1]){
    const side=x+4.6*hand;
    const foot=pt(side,s,-.15),tip=pt(side,s,5.2);
    g.pipe(foot,tip,.245,navy,6);
    g.pipe(pt(side-hand*.15,s-.14,.5),pt(side-hand*.15,s-.14,5.12),.12,aqua,5);
    g.pipe(tip,pt(x,s,6.9),.236,navy,6);
    g.pipe(pt(side,s-.18,5.19),pt(x,s-.18,6.89),.12,aqua,5);
    g.box(...tip,.79,.34,.76,snow);
    const face=(w,d,h)=>pt(side+hand*w,s+d,h);
    g.finish('paint',face(-.1,-.21,1.15),face(.89,-.21,.7),face(.89,-.21,4.44),face(-.1,-.21,4.84),blue);
    for(let j=0;j<3;j++){
      const h=j*.85+1.42;
      g.quad(face(-.05,-.24,h),face(.89,-.24,h-.4),face(.89,-.24,h-.06),face(-.05,-.24,h+.34),aqua);
    }
    for(let j=0;j<5;j++){
      const d=s-24+j*5,w=x-1.7*hand;
      const v=(u,z)=>pt(w-1.37*hand*u,d+z,.11);
      g.quad(v(0,1),v(1,0),v(1,.61),v(0,1.58),blue);
      g.quad(v(0,1.57),v(1,.6),v(1,.87),v(0,1.84),aqua);
    }
  }
  diamond(g,x,s-.42,6.17,1.95);
}

function ribbon(g,o) {
  const {path,secret}=o;
  const cable=secret==='lift';
  const hidden=secret==='ice';
  const w=cable?.27:hidden?.83:1.19;
  for(let i=0;i<100;i++){
    if(hidden && i>=32 && i<76)continue;
    const a=path[i],b=path[i+1];
    const shade=i>=GOLD*100?gold:i>=10&&i<=31?aqua:'#0399d6';
    const edge=p=>w+(4.5-w)*entryBlend(p.at);
    const at=(p,x,h)=>offset(p,edge(p)*x,h);
    const strip=(x,y,h,k,col)=>g.finish('steel',at(a,x,h),at(a,y,k),at(b,y,k),at(b,x,h),col,panelUV(i),panelUV(i+1));
    strip(-1,1,0,0,i>=79?gold:cable?metal:hidden?'#8dcded':'#d4eaff');
    strip(1,-1,-.42,-.42,navy);
    for(const side of [-1,1]){
      strip(.78*side,side,.022,.022,shade);
      strip(side,side,0,-.36,i%6?blue:snow);
      if(i<32 || i>=79){
        const arrow=(u,d)=>offset(path[i+d],edge(path[i+d])*u*side,.04);
        if(i%4===1 && i<98)g.quad(arrow(.62,0),arrow(.62,1),arrow(0,2),arrow(0,1),i>=79?navy:snow);
      }
    }
    if(cable && i>9 && i%3===0)g.pipe(on(a,0,-.22),on(a,0,-.55),.32,shadow,5,.23);
  }
  // Ties under the launch and return curves stay below the deck.
  for(const i of [12,20,84,91]){
    const p=path[i];
    if(p.h<2)continue;
    g.pipe(on(p,0,-.33),pt(p.x,p.s,-.3),.34,slate,5,.53);
    g.box(...on(p,0,-.49),2.95,.24,1.05,navy);
  }
}

function gondola(g,hand,length) {
  const end=length/2;
  const at=(x,y,z)=>[x,y,z*end];
  // Chamfered red body, a continuous tinted window and a roof rack
  // bolted to the outer edge so the rider can actually cross the roof.
  const profile=[[-4.36,1.54,.81,navy],[-4.18,1.88,.94,'#b30f32'],[-3.29,2.08,1,'#ff3147'],
    [-2.98,2.11,1,shadow],[-2.78,2.08,1,'#244665'],[-1.82,2.04,.98,'#6da8c3'],
    [-1.59,2.01,.97,'#163857'],[-.65,1.92,.93,'#ee173e'],[-.3,1.95,.94,navy],[-.16,2.14,1,snow],[0,2.12,1]];
  const corner=(i,j)=>{
    const [h,w,d]=profile[j],k=i%8;
    const x=[-.83,.83,1,1,.83,-.83,-1,-1][k],z=[1,1,.83,-.83,-1,-1,-.83,.83][k];
    return at(x*w,h,z*d);
  };
  for(let i=0;i<8;i++){
    for(let j=0;j<10;j++){
      const color=tint(profile[j][3],shadow,i===0?.02:i<=3?.21:.37);
      g.quad(corner(i,j),corner(i+1,j),corner(i+1,j+1),corner(i,j+1),color);
    }
    g.tri(corner(i,0),corner(i+1,0),at(0,-4.36,0),navy);
    g.tri(corner(i,10),corner(i+1,10),at(0,0,0),'#d8eaff');
  }
  for(const side of [-1,1]){
    g.box(...at(side*1.8,.056,0),.18,.1,.86*length,aqua);
    for(const z of [-.81,-.35,0,.35,.81])g.pipe(at(side*2.09,-3,z),at(side*1.94,-.61,z),.07,shadow,4);
    for(const x of [-.76,.76])g.pipe(at(x,-3,side),at(x,-.62,.93*side),.074,navy,4);
    g.box(...at(side*1.11,-3.55,side),.59,.24,.13,'#ffef96');
  }
  g.pipe(at(hand*2,-.1,0),at(hand*2.83,4.5,0),.165,navy,6);
  g.box(...at(hand*2.83,4.5,0),.41,.49,1.6,slate);
}

function lift(g,o,root,mat) {
  const {s,len,hand,path}=o;
  const x=hand*37.6,top=24.8;
  for(const i of [28,65]){
    const p=path[i];
    const span=hand*41;
    g.pipe(pt(span,p.s,-5),pt(span,p.s,29.5),.55,slate,6,.32);
    g.box(...pt(span,p.s,29.5),3,.47,.94,navy);
    g.box(...pt(span,p.s,29.83),3,.24,1,snow);
    g.pipe(pt(p.x,p.s,0),on(p,0,-.52),.54,slate,7,.38);
    g.box(...on(p,0,-.54),3.82,.39,1.43,shadow);
    for(const shift of [-1,1]){
      g.pipe(on(p,0,-3.4),on(p,shift*1.76,-.67),.126,metal,5);
      g.box(...on(p,shift*1.64,-.23),.41,.28,.87,blue);
    }
  }
  for(const shift of [0,.27])g.pipe(pt(x+hand*2.83,s-16,top+4.58+shift),pt(x+hand*2.83,s+len+21,top+4.58+shift),.079,shadow,4);
  const car=new Geo();
  gondola(car,hand,len*.061);
  const cabin=car.mesh(mat,root);
  cabin.rotation.x=Math.atan(MEGA_GRADE);
  root.userData.ride=r=>{
    // During contact the car travels at just over half the board speed.
    // Its roof is coplanar with the rail sample across the whole catch.
    const mid=s+.54*len;
    const at=mid+clamp(r.s-mid,-.67*len,.66*len)*.57;
    cabin.position.set(...pt(x,at,top));
  };
}

function vault(g,terrain,o) {
  const rand=rng(938),{s,len,hand}=o;
  const edge=(u,a,r)=>{
    const exit=ease(clamp((u-.62)/.38,0,1));
    const height=11*(1-ease(clamp((u-.65)/.35,0,1)));
    return pt(hand*31*(1-exit)+r*Math.sin(a),s+u*len,height+6.8-r*Math.cos(a));
  };
  const n=24;
  for(let i=0;i<n;i++){
    const a=i*2*Math.PI/n,b=(i+1)*2*Math.PI/n;
    const col=tint('#14588a','#6dc7fb',Math.abs(Math.cos(a*1.5))*.6);
    for(let j=0;j<12;j++){
      const u=.28+j*.044,v=u+.044;
      const pale=tint(col,'#91faff',j%3?.24:rand()*.62);
      const crystal=(s,t)=>edge(s,t,7.09);
      const p=crystal(u,a),q=crystal(u,b),r=crystal(v,b),t=crystal(v,a);
      // Match every bend of the inner surface. A single long outer
      // chord would cut through the tunnel on the return curve.
      g.quad(edge(u,a,10.2),edge(v,a,10.2),edge(v,b,10.2),edge(u,b,10.2),tint(col,'#cefbff',i*.03));
      // A continuous ice grain follows the inside curve of the vault.
      // Split the facets into two tones for the refracted highlights.
      const uv=(i,j)=>[i/6,j*.42];
      const dark=tint(pale,navy,.065+rand()*.21);
      terrain.vertex(p,pale,uv(i,j));terrain.vertex(q,pale,uv(i+1,j));terrain.vertex(t,pale,uv(i,j+1));
      terrain.vertex(q,dark,uv(i+1,j));terrain.vertex(r,dark,uv(i+1,j+1));terrain.vertex(t,dark,uv(i,j+1));
      if(!(j%3))g.quad(edge(u,a,7.04),edge(u,b,7.04),edge(u+.003,b,7.04),edge(u+.003,a,7.04),j%2?aqua:snow);
    }
    const mouth=(t,y)=>edge(.28,t,y);
    g.quad(mouth(a,7.1),mouth(a,10.2),mouth(b,10.2),mouth(b,7.1),col);
    if(i>=6 && i<=18){
      const peak=edge(.26+rand()*.04,(a+b)*.5,11.6+rand()*3);
      g.tri(mouth(a,8.1),mouth(b,8.1),peak,i%2?snow:'#89edff');
      g.tri(mouth(b,8.1),edge(.39,b,10.4),peak,col);
    }
  }
  for(const line of [o,o.high]){
    for(let j=32;j<76;j+=2){
      const a=line.path[j],b=line.path[j+2];
      for(const d of [-1,1])g.quad(offset(a,d*.43),offset(a,d*.57),offset(b,d*.57),offset(b,d*.43),aqua);
    }
  }
}

function snowPanel(terrain,a,b,c,d,color){
  const uv=([x,,z])=>[x/9,z/9];
  terrain.panel(a,b,c,d,color,uv(a),uv(b),uv(c),uv(d));
}
function rooftops(g,terrain,o) {
  const {s,len,hand}=o;
  for(let i=0;i<4;i++){
    const u=.275+i*.11,x=31*hand,z=s+u*len,d=len*.098;
    const y=i===0?12.12:13;
    const pos=(dx,ds,h)=>pt(x+dx,z+ds,y+h);
    for(const side of [-1,1]){
      const e=side*d/2;
      g.finish('timber',pos(-6.2,e,-13),pos(6.2,e,-13),pos(6.2,e,-2.8),pos(-6.2,e,-2.8),'#9d5740');
      g.tri(pos(-6.2,e,-2.8),pos(6.2,e,-2.8),pos(0,e,0),'#582439');
      g.finish('timber',pos(6.2*side,-d/2,-13),pos(6.2*side,d/2,-13),pos(6.2*side,d/2,-2.8),pos(6.2*side,-d/2,-2.8),'#72423e');
      const roof=(dx,dz,h)=>pos(side*dx,dz*(d/2+.55),h);
      snowPanel(terrain,roof(0,-1,-.06),roof(0,1,-.06),roof(7,1,-3.08),roof(7,-1,-3.08),side>0?'#c2d7f7':snow);
      g.quad(roof(7,-1,-3.08),roof(7,1,-3.08),roof(7,1,-3.55),roof(7,-1,-3.55),navy);
      for(const h of [-5.06,-8.47])for(const dx of [-4.4,-1.48,1.48,4.4]){
        const window=(v,w)=>pos(dx+v,e+side*.038,h+w);
        g.quad(window(-.77,-.96),window(.77,-.96),window(.77,.96),window(-.77,.96),'#ffcf7a');
        g.pipe(pos(dx,e+side*.081,h-.96),pos(dx,e+side*.081,h+.96),.072,navy,4);
      }
    }
    const h=i===2?3.3:.81;
    g.box(...pos(hand*4.2,0,h-2.8),1.95,5.6,2.35,'#793f3d');
    g.box(...pos(hand*4.2,0,h),2.25,.38,2.62,navy);
    g.box(...pos(hand*4.2,0,h+.21),2.38,.13,2.73,snow);
  }
  const a=o.high.path[50],b=o.high.path[58];
  snowPanel(terrain,on(a,-1.88),on(a,1.88),on(b,1.88),on(b,-1.88),snow);
  for(const dx of [-1.76,1.76]){
    g.pipe(on(a,dx),on(b,dx),.16,aqua,5);
    g.pipe(on(a,dx,-.23),on(b,dx,-.23),.24,navy,5);
    for(const p of [a,b]){
      g.pipe(on(p,dx,-.23),on(p,hand*1.2,-2.1),.1,slate,5);
    }
  }
  for(const p of [a,b])g.pipe(on(p,hand*1.2,-2),on(p,hand*1.2,-9),.27,metal,6);
}

function avalanche(g,terrain,o,root,mat){
  const rand=rng(2701),wave=new Geo();
  const {s,len,hand}=o;
  for(let i=0;i<40;i++){
    const w=1.2+rand()*3.8,x=hand*(rand()*15+3.6),y=rand()*6,z=rand()*18;
    wave.ball(x,y,z,w,w*1.41,w,(j,k)=>tint('#769ac7',snow,clamp(j*.34+.066*Math.sin(k),0,1)),7,4);
  }
  const slide=wave.mesh(mat,root);
  root.userData.ride=r=>{
    const u=clamp((r.s-s)/len,.16,.87),high=r.grind?.shortcut && r.rail?.secret==='slide';
    const v=ease(clamp((u-.32)*2.6,0,1));
    const d=s+u*len-7+24*Math.sin(u*Math.PI)-(high?23*v:0);
    const x=hand*(49-15*v+(high?12*Math.sin(Math.PI*v):0));
    slide.position.set(...pt(x,d,14+1.92*Math.sin(r.time*3.2)));
    slide.rotation.x=Math.sin(8*u)*.42;
  };
  for(let i=43;i<65;i+=2){
    const a=o.high.path[i],b=o.high.path[i+2];
    for(const side of [-1,1]){
      const lip=p=>offset(p,side*1.72);
      const ridge=p=>on(p,side*(4.8+1.18*Math.cos(p.s)), -5.5+1.6*Math.sin(p.s));
      const top=lip(a),next=lip(b);
      snowPanel(terrain,offset(a,0),offset(b,0),next,top,side>0?'#c1ddfc':snow);
      const base=ridge(a),other=ridge(b);
      g.tri(top,next,base,'#94c4ec');g.tri(next,other,base,'#75acdf');
      g.finish('concrete',base,other,on(b,0,-26),on(a,0,-26),slate);
    }
  }
}

export function buildSecret(g,terrain,o,materials,root){
  gate(g,o);
  ribbon(g,o);
  if(o.secret==='lift')lift(g,o,root,materials.static);
  if(o.secret==='roofs')rooftops(g,terrain,o);
  if(o.secret==='ice')vault(g,terrain,o);
  if(o.secret==='slide')avalanche(g,terrain,o,root,materials.static);
  if(o.secret!=='ice'){
    const p=o.high.path[54];
    const badge=new Geo();
    diamond(badge,p.x,p.s,p.h+2.25,1.17);
    const target=badge.mesh(materials.static,root);
    const update=root.userData.ride;
    root.userData.ride=r=>{
      update?.(r);
      target.visible=r.s<p.s-2.7;
    };
  }
}
