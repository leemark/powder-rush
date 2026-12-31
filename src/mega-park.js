import { landmarks } from './landmarks.js';
import { Geo, panelUV, tint } from './geometry.js';
import { GOLD, MEGA_GRADE, entryBlend } from './mega.js';

const ink='#132450',steel='#425f8c',white='#f8fcff',gold='#ffbc08',acid='#fff25a';
const paintFor=o=>o.loop?['#f92c62','#940863','#ff7c3e']:['#15ffe3','#1851e8','#91fcff'];
const onSnow=(x,s,h=0)=>[x,s*MEGA_GRADE+h,-s];
const vertex=(p,d,h)=>[p.x+d*p.side[0]+h*p.up[0],
  MEGA_GRADE*p.s+p.h+d*p.side[1]+h*p.up[1],-p.s+d*p.side[2]+h*p.up[2]];

// Sweep brushed steel and painted edges along the same transported frame
// as the board. A crossbar is defined in the local contact plane, including
// the sections that face straight down at the snow.
export function stuntTrack(g,snow,o) {
  const {path,loop}=o;
  const [bright,deep,rim]=paintFor(o);
  const w=loop?2.54:.69,d=loop?.63:.43;
  const last=path.length-1;
  const flare=p=>(4.5-w)*entryBlend(p.at);
  const umbra=g.shadows??=new Geo();
  // Project onto the flat run-in. Limit the reach to its edge, where
  // rising banks and trees take over from the groomed snow.
  const shadow=(p,sign)=>{
    const u=sign*(w+flare(p)+.32);
    const h=Math.max(0,p.h+u*(p.side[1]+MEGA_GRADE*p.side[2]));
    const x=p.x+u*p.side[0]+h*1.19;
    return onSnow(Math.min(13.5,x),p.s-u*p.side[2]-h*.715,.068);
  };
  const deck=(p,u,h)=>vertex(p,u+Math.sign(u)*Math.min(Math.abs(u)/w,1)*flare(p),h);
  for(let i=0;i<last;i++) {
    const a=path[i],b=path[i+1];
    const pa=(u,h=0)=>deck(a,u,h),pb=(u,h=0)=>deck(b,u,h);
    const strip=(u,h,v,y,col,metal)=>metal?
      g.finish(metal,pa(u,h),pa(v,y),pb(v,y),pb(u,h),col,panelUV(i),panelUV(i+1)):
      g.quad(pa(u,h),pa(v,y),pb(v,y),pb(u,h),col);
    const end=a.at/o.length>=GOLD,signal=end?gold:bright;
    const sun=Math.min(1,Math.max(0,.39+.48*a.up[1]-.38*a.up[0]-.26*a.up[2]));
    const fill=end?'#ffc417':loop?tint('#647faf','#fff2df',sun):tint('#122058','#3b78af',sun);
    if(loop&&!end) {
      const v=a.at/12,y=b.at/12;
      snow.panel(pa(-w),pa(w),pb(w),pb(-w),fill,[0,v],[.44,v],[.44,y],[0,y]);
    }else strip(-w,0,w,0,fill,'steel');
    strip(w,-d,-w,-d,i%9===0?'#4a5872':'#293958','steel');
    for(const sign of [-1,1]){
      const r=sign*w,k=r+sign*(loop?.38:.165);
      strip(r,0,k,.045,signal,'paint');
      strip(k,.045,k,-.095,i%7===0?white:end?acid:rim);
      strip(k,-.095,k,-d,end?'#ff8209':i%9===0?signal:deep,'paint');
      strip(k,-d,r,-d,ink);
      if(loop)strip(r,-.64,sign*(w-.47),-.99,i%9===0?bright:'#213970');
      if(i%8<3)strip(r-sign*.15,.014,r-sign*.28,.014,end?ink:bright);
      // Recessed bracing under the broad loop track.
      if(loop && i%4===0) {
        const j=Math.min(i+4,last);
        g.quad(pa(sign*1.65,-.65),pa(sign*1.78,-.65),
          vertex(path[j],sign*.12,-1.19),vertex(path[j],0,-1.19),steel);
      }
    }
    if(i%6===0 || i===last-1){
      const edge=loop?w+.38:w+.165;
      g.quad(pa(-edge,-.12),pa(edge,-.12),pa(edge,-d),pa(-edge,-d),ink);
    }
    if(i%7===1 && i+2<=last) {
      const col=end?ink:loop?'#3263ce':white;
      const pc=(u,h)=>deck(path[i+2],u,h);
      for(const sign of [-1,1]){
        const v=sign*w*.51;
        g.finish('paint',pa(v,.041),pb(v,.041),pc(0,.041),pb(0,.041),col);
      }
    }
    if(a.h<17 || b.h<17)
      umbra.band(shadow(a,-1),shadow(a,1),shadow(b,1),shadow(b,-1),'#384478');
  }
  // Trestles carry the run-in and exit. Keep open air inside the loop.
  const supports=loop?[.082,.123,.88,.92]:o.turns===2?[.115,.5,.885]:[.154,.846];
  for(const at of supports) {
    const p=path[Math.round(last*at)];
    if(p.h<.35)continue;
    for(const side of [-1,1]){
      const x=p.x+side*(loop?2:1.4);
      g.pipe(onSnow(x,p.s,-.06),vertex(p,side*w*.77,-d*.68),.17,steel,5);
      g.box(x,MEGA_GRADE*p.s+.13,-p.s,.69,.27,.95,ink);
    }
  }
  // Centre guide and paired entrance pylons.
  for(const side of [-1,1]){
    const x=side*4.9;
    const at=(u,v,z=0)=>onSnow(x+side*u,o.s+z,v);
    g.pipe(at(0,0),at(.58,6.5),.17,ink,5);
    g.pipe(at(.08,.3),at(.58,6.1),.117,bright,5);
    g.finish('paint',at(.12,1.1),at(1.35,1.76),at(1.76,6.4),at(.53,5.9),deep);
    for(let j=0;j<4;j++){
      const h=1.68+j*.95,dx=.2+j*.077;
      g.quad(at(dx,h,-.05),at(dx+1,.5+h,-.05),at(dx+1,.85+h,-.05),at(dx,.35+h,-.05),j===3?acid:white);
    }
    g.quad(at(0,.12,-18),at(-.28,.12,-18),at(-1.8,.12),at(-1.4,.12),bright);
  }
}

// A snow cap joins the groomed strip to an irregular granite ridge.
// Both the long sides and canyon faces use these same corner vertices.
const levels=[0,3.5,11,26,50,85,152];
const layers=[1,.956,.86,.715,.51,.27,0];
function flank(s,side,j) {
  const depth=levels[j],seed=s+side*351;
  const block=Math.sin(seed*.177)+.7*Math.sin(seed*.097)+.45*Math.sin(seed*.438);
  const spur=.88*Math.sin(seed*.82)+.53*Math.sin(seed*2.33)+.94*Math.cos(seed*.29);
  const ridge=3.1+Math.max(0,block+.74)**1.56*1.5+spur;
  const h=ridge*(1-j/levels.length)**2-depth;
  const x=43+block*3.1+spur+depth*(.53+.071*block);
  return onSnow(side*x,s,h);
}
export function cliffEdge(g,cliffs,gap,receiving) {
  const s=receiving?gap.end:gap.start;
  const sign=receiving?-1:1;
  const rim=receiving?'#3edcfc':'#fa4070';
  const point=(x,y,z)=>onSnow(x,s+z*sign,y);
  function wall(i,j) {
    if(i<0||i>20)return flank(s,Math.sign(i),j);
    const f=(i-10)/10;
    const ledge=Math.cos(i*.78)*.67+Math.sin(i*1.7+.6+s*.37);
    const rock=Math.sin(s*.12+i*2+j)*.6+ledge;
    const d=levels[j],scale=Math.sqrt(d);
    // The foot of each crag fans out below the cloud deck. The lip
    // itself lines up with the exact collision boundary of the gap.
    const x=f*(32+.33*d)+.39*scale*rock;
    const apron=f**6;
    const z=scale*(1+.82*rock)+d*.12+apron*(1.44+ledge)*Math.min(1,d);
    return point(x,-d+scale*ledge*.43,z);
  }
  for(let i=-1;i<=20;i++) {
    for(let j=0;j<levels.length-1;j++){
      const a=wall(i,j),b=wall(i+1,j),c=wall(i+1,j+1),d=wall(i,j+1);
      const u=(i+1)/22,v=u+1/22;
      const glow=Math.sin(i*.7)>.36;
      const col=j===0?'#fbf6ff':j>=4?'#b1a8cc':glow?'#dcedff':'#b1cbf9';
      cliffs.panel(a,b,c,d,col,[u,layers[j]],[v,layers[j]],[v,layers[j+1]],[u,layers[j+1]]);
    }
  }
  // Marking the rim makes the landing readable against the cloud layer.
  g.quad(point(-18,-.04,.035),point(18,-.04,.035),point(18,-.82,.89),point(-18,-.82,.89),rim);
  if(!receiving)return;
  const gate=(x,d,h)=>onSnow(x,s+d,h);
  for(let i=-8;i<8;i++){
    const x=i*2;
    g.quad(gate(x,0,.09),gate(x+2,0,.09),gate(x+2,1.3,.09),gate(x,1.3,.09),i%2?ink:rim);
  }
  for(const side of [-1,1]){
    const x=side*14;
    g.pipe(gate(x,1,-.2),gate(x,1,7),.22,ink,6);
    for(let i=0;i<3;i++){
      g.box(x,s*MEGA_GRADE+3+i*1.23,-s-1,.69,.84,.68,i===1?white:rim);
    }
    for(let i=0;i<5;i++){
      const d=8+i*5;
      g.quad(gate(side*11,d,.1),gate(side*8,d+2,.1),gate(side*8,d+3,.1),gate(side*11,d+1,.1),'#258dd9');
    }
  }
}

// Stream only actual ground. Flags, trees and their long shadows all
// stop before the edge. Each rock face joins the exact snow boundary.
export function ridge(g,cliffs,c,from,length,rand,pine,boulder,pennant,stripe) {
  const to=from+length;
  for(const gap of c.gaps){
    if(gap.start>=from && gap.start<to)cliffEdge(g,cliffs,gap,false);
    if(gap.end>=from && gap.end<to)cliffEdge(g,cliffs,gap,true);
  }
  const clear=(s,pad)=>c.gaps.every(gap=>s+pad<gap.start||s-pad>gap.end);
  for(const side of [-1,1]){
    landmarks(g,c,from,length,side);
    const open=(s,pad)=>clear(s,pad)&&c.routes.every(o=>side!==o.hand||s+pad<o.s||s-pad>o.s+o.len);
    const snow=s=>onSnow(side*32,s,c.bank(side*32,s));
    for(let s=from;s<to;s+=2){
      if(c.inGap(s+1))continue;
      const u=(s-from)/length,v=u+2/length;
      cliffs.panel(snow(s),snow(s+2),flank(s+2,side,0),flank(s,side,0),
        '#f8faff',[u,1],[v,1],[v,.88],[u,.88]);
      for(let j=0;j<levels.length-1;j++){
        cliffs.panel(flank(s,side,j),flank(s+2,side,j),flank(s+2,side,j+1),flank(s,side,j+1),
          side>0?'#dbe4ff':'#a9bce8',[u,layers[j]],[v,layers[j]],[v,layers[j+1]],[u,layers[j+1]]);
      }
    }
    // Broken rock shoulders soften the edge of the groomed run.
    for(let i=0;i<6;i++){
      const s=from+7+i*13.1+3.6*Math.sin(i*13+side*3+from);
      if(open(s,5))boulder(g,c,()=>.5+.5*Math.cos(s*.9),side*(31+3.2*Math.cos(s)),s,
        3.1+1.5*Math.sin(s*.38),6.4+3.1*Math.cos(s*.47));
    }
    for(let i=0;i<17;i++) {
      const s=from+(i+rand())*length/17,x=side*(20.5+rand()*9);
      if(!open(s,6))continue;
      if(c.region && ['caldera','afterglow','icefalls'].includes(c.region.sky) && i%3)continue;
      if(i%4===0)boulder(g,c,rand,x,s,1.7+rand()*1.7,3+rand()*4.7);
      else pine(g,c,rand,x,s,(4+rand()*9.5)*(c.region?.sky==='moonwood'?1.39:1));
    }
    for(let i=0;i<4;i++){
      const s=from+i*20;
      if(!open(s,4) || c.gaps.some(gap=>gap.s>s&&gap.s-s<32))continue;
      pennant(g,c,side*17.65,s,-side,i%2?c.flags:c.second,i%2===1);
      if(clear(s+8,9))stripe(g,c,side*16.5,side*16.69,s+1,14,c.second,.13);
    }
  }
}
