import { Geo, tint } from './geometry.js';
import { BAY, GOLD_START, gapRail, railPoint, railTangent } from './gap-rails.js';

const steel='#132659', trim='#bddeff', gold='#ffcd0c', neon='#62ffdc';
const spans=36;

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
  const ink=tint(rail.color,steel,.24);
  for(let i=1;i<=spans;i++) {
    const p=crossbar(c,rail,i/spans);
    const boost=(i-1)/spans>=GOLD_START;
    const accent=boost?gold:ink;
    g.quad(prev(-.35),prev(.35),p(.35),p(-.35),boost?'#ffaf00':steel);
    for(const sign of [-1,1]) {
      const a=sign*.35,b=sign*.46;
      g.quad(prev(a),prev(b,-.075),p(b,-.075),p(a),boost?'#fff294':trim);
      g.quad(prev(b,-.075),prev(b,-.28),p(b,-.28),p(b,-.075),accent);
      g.quad(prev(b,-.28),prev(a,-.53),p(a,-.53),p(b,-.28),steel);
    }
    if(i===1||i===spans){
      const cap=i===1?prev:p;
      g.quad(cap(-.45),cap(.45),cap(.37,-.53),cap(-.37,-.53),accent);
    }
    prev=p;
  }
  // Braced pylons are anchored in the recessed deck below the rail.
  for(const t of [.02,.25,.5,.75,.98]){
    if(rail.dir<0 && t===.5)continue;
    const {x,s,h}=railPoint(rail,t);
    const ground=c.slope(s)+c.bank(x),top=c.slope(s)+h-.36;
    const height=top-ground, color=t>=GOLD_START?gold:ink;
    g.box(x,ground+.2,-s,1.28,.49,1.3,steel);
    g.box(x,(top+ground)*.5,-s,.37,height,.38,'#5676ac');
    g.box(x,ground+.61,-s,.62,.4,.62,color);
    g.box(x,top-.17,-s,.78,.39,.67,steel);
    if(height>2.4)g.box(x,top-.59,-s,.48,.22,.49,color);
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
export function guideRail(c,rail,material) {
  const line=new Geo();
  let prev=crossbar(c,rail,0);
  for(let i=1;i<=spans;i++){
    const p=crossbar(c,rail,i/spans);
    const boost=(i-1)/spans>=GOLD_START;
    const ink=boost?gold:neon;
    line.quad(prev(-.33,.018),prev(.33,.018),p(.33,.018),p(-.33,.018),boost?'#ffaf00':'#075d99');
    for(const d of [-1,1]){
      const a=d*.34,b=d*.47;
      line.quad(prev(a,.028),prev(b,.01),p(b,.01),p(a,.028),ink);
      line.quad(prev(b,.01),prev(b,-.24),p(b,-.24),p(b,.01),boost?'#fffdbc':neon);
    }
    if(i%2===0){
      const mid=crossbar(c,rail,(i-.5)/spans);
      const col=boost?steel:'#f7ffff';
      line.tri(prev(-.31,.051),prev(.31,.051),mid(0,.051),col);
    }
    prev=p;
  }
  // Bright metal goal posts flag the catch and the start of the kicker.
  for(const [t,col] of [[0,neon],[GOLD_START,gold]]){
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
