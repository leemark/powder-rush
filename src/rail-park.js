import { Geo, tint } from './geometry.js';
import { PIPE } from './course.js';
import { BAY, GOLD_START, gapRail, railPoint, railTangent } from './gap-rails.js';

const steel='#263448', trim='#c4d4e7', gold='#ffbf0b', neon='#62ffdc';
const post={front:'#63758a',side:'#3f4856',top:'#d2dfed'};
const spans=25; // the last seven panels are exactly the gold section

// Sweep the cross-section along the grind curve. Derive the crossbar's
// heading from the tangent so the steel keeps its width through each turn.
function crossbar(c,rail,t){
  const {x,s,h}=railPoint(rail,t);
  const {dx}=railTangent(rail,t);
  const scale=1/Math.hypot(1,dx);
  return (width,dy=0)=>[x+width*scale,c.slope(s)+h+dy,-s+width*dx*scale];
}

function railBeam(g,c,rail) {
  let prev=crossbar(c,rail,0);
  const ink=tint(rail.color,steel,.34);
  const floor=c.bank(rail.mid);
  const floorWidth=PIPE.gap/2-(PIPE.radius-floor)/1.75-.04;
  const shadow=(u,side)=>{
    const {x,h,s}=railPoint(rail,u);
    const dx=x-rail.mid+(h-floor)*.49+side*.49;
    const clamped=Math.max(-floorWidth,Math.min(dx,floorWidth));
    return [rail.mid+clamped,floor+c.slope(s)+.034,-s];
  };
  const shade=tint(c.shadeDeep,'#647b99',.75);
  for(let i=1;i<=spans;i++) {
    const t=i/spans,a=(i-1)/spans;
    const p=crossbar(c,rail,t);
    const boost=a>=GOLD_START;
    // Brushed riding surface, light-catching bevels and recessed edges.
    const spec=.23+.23*Math.cos((t-.5)*8+rail.dir);
    g.quad(prev(-.34),prev(.34),p(.34),p(-.34),boost?'#fbae16':tint(steel,'#9fb5c5',spec));
    for(const sign of [-1,1]) {
      const u=sign*.34,b=sign*.44;
      const edge=sign===1?trim:'#f4f7ff';
      g.quad(prev(u),prev(b,-.075),p(b,-.075),p(u),boost?'#ffec8b':edge);
      g.quad(prev(b,-.075),prev(u,-.42),p(u,-.42),p(b,-.075),boost?gold:ink);
    }
    if(i===1||i===spans){
      const cap=i===1?prev:p;
      g.quad(cap(-.44),cap(.44),cap(.34,-.42),cap(-.34,-.42),boost?gold:steel);
    }
    g.quad(shadow(a,-1),shadow(a,1),shadow(t,1),shadow(t,-1),shade);
    prev=p;
  }
  for(const t of [.04,.28,.5,.72,.96]){
    if(rail.dir<0 && t===.5)continue;
    const {x,s,h}=railPoint(rail,t);
    const ground=c.slope(s)+c.bank(x),top=c.slope(s)+h-.31;
    g.box(x,(top+ground)*.5,-s,.28,top-ground,.3,post);
    g.box(x,ground+.08,-s,.83,.34,.82,steel);
    const y=top-.24;
    g.quad([x-.3,y,-s+.18],[x+.3,y,-s+.18],[x+.39,top,-s+.18],[x-.39,top,-s+.18],post.side);
  }
}

export function gapBridges(c,from,length,material,root) {
  for(let gap=0;gap<c.pipes-1;gap++){
    const g=new Geo();
    for(let slot=from/BAY;slot<(from+length)/BAY;slot++){
      for(const dir of [-1,1])railBeam(g,c,gapRail(c,gap,slot,dir));
    }
    g.mesh(material,root);
  }
}

// Light only the chosen branch. A ladder of arrows leads to the gold
// kicker. This is a separate mesh so a replay can select its original line.
export function guideRail(c,rail,material,preview=false) {
  const glow=preview?'#ff52c6':neon;
  const line=new Geo();
  let prev=crossbar(c,rail,0);
  for(let i=1;i<=spans;i++){
    const p=crossbar(c,rail,i/spans);
    const boost=!preview && (i-1)/spans>=GOLD_START;
    const ink=boost?gold:glow;
    line.quad(prev(-.33,.018),prev(.33,.018),p(.33,.018),p(-.33,.018),boost?'#ffaf00':preview?'#b40a85':'#075d99');
    for(const d of [-1,1]){
      const a=d*.34,b=d*.47;
      line.quad(prev(a,.028),prev(b,.01),p(b,.01),p(a,.028),ink);
      line.quad(prev(b,.01),prev(b,-.24),p(b,-.24),p(b,.01),boost?'#fffdbc':glow);
    }
    if(i%2===0){
      const mid=crossbar(c,rail,(i-.5)/spans);
      const col=boost?steel:'#f7ffff';
      line.tri(prev(-.31,.051),prev(.31,.051),mid(0,.051),col);
    }
    prev=p;
  }
  // Bright metal goal posts flag the catch and the start of the kicker.
  if(preview){
    const y=c.slope(rail.s)+railPoint(rail,0).h;
    // Floating chevrons mark the entry even across a second crossing.
    for(let i=0;i<2;i++){
      const p=(x,h)=>[rail.x+x,y+2.42+i*.89+h,-rail.s];
      for(const d of [-1,1]){
        line.quad(p(0,0),p(d*1.18,.55),p(d*1.18,.96),p(0,.42),i?'#fff1fb':glow);
      }
    }
  }
  for(const [t,col] of preview?[[0,glow]]:[[0,glow],[GOLD_START,gold]]){
    const {x,h,s}=railPoint(rail,t);
    for(const d of [-1,1]){
      const y=c.slope(s)+h;
      const sx=x+d*1.49;
      line.box(sx,y+.35,-s,.18,1.65,.18,steel);
      line.box(sx,y+1.06,-s,.23,.99,.22,col);
      line.box(sx,y+1.57,-s,.23,.12,.23,'#ffffff');
    }
  }
  return line.mesh(material);
}
