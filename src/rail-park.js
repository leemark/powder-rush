import { Geo, panelUV, tint } from './geometry.js';
import { PIPE, clamp } from './course.js';
import { sun } from './light.js';
import { BAY, GOLD_START, gapRail, railPoint, railTangent } from './gap-rails.js';

const steel='#1d2c40', trim='#99aac2', gold='#ffb11b', neon='#55ffe0';
const post={front:'#8492a7',side:'#374963',top:'#e3ecf7'};
const spans=25; // the last seven panels are exactly the gold section

// Sweep the cross-section along the grind curve. Derive the crossbar's
// heading from the tangent so the steel keeps its width through each turn.
function crossbar(c,rail,t){
  const {x,s,h}=railPoint(rail,t);
  const {dx}=railTangent(rail,t);
  const scale=1/Math.hypot(1,dx);
  return (width,dy=0)=>[x+width*scale,c.slope(s)+h+dy,-s+width*dx*scale];
}

function railBeam(g,shadows,c,rail) {
  let prev=crossbar(c,rail,0);
  const ink=tint(rail.color,steel,.34);
  // Clip the projection to the flat part of the channel. Posts and
  // beams use the same sun vector, including the grade of the park.
  const floor=c.bank(rail.mid);
  const limit=PIPE.gap/2-(PIPE.radius-floor)/1.75-.04;
  const [sx,sy,sz]=sun(c);
  const floorPoint=(x,s)=>[rail.mid+clamp(x-rail.mid,-limit,limit),floor+c.slope(s)+.055,-s];
  const projected=(u,side)=>{
    const {x,h,s}=railPoint(rail,u);
    const t=(h-floor)/(sy+c.slope(sz));
    return floorPoint(x-sx*t+side*.64,s+sz*t);
  };
  const shade='#2f3966';
  for(let i=1;i<=spans;i++) {
    const t=i/spans,a=(i-1)/spans;
    const p=crossbar(c,rail,t);
    const boost=a>=GOLD_START;
    // Brushed riding surface, light-catching bevels and recessed edges.
    const spec=.43+.29*Math.cos((t-.5)*8+rail.dir);
    g.finish('steel',prev(-.34),prev(.34),p(.34),p(-.34),boost?gold:tint(steel,'#abbaca',spec),panelUV(i-1),panelUV(i));
    for(const sign of [-1,1]) {
      const u=sign*.34,b=sign*.44;
      const edge=sign===1?trim:'#f4f7ff';
      g.quad(prev(u),prev(b,-.075),p(b,-.075),p(u),boost?'#ffec8b':edge);
      g.finish('paint',prev(b,-.075),prev(u,-.42),p(u,-.42),p(b,-.075),boost?gold:ink,panelUV(i-1),panelUV(i));
    }
    if(i===1||i===spans){
      const cap=i===1?prev:p;
      g.quad(cap(-.44),cap(.44),cap(.34,-.42),cap(-.34,-.42),boost?gold:steel);
    }
    shadows.band(projected(a,-1),projected(a,1),projected(t,1),projected(t,-1),shade);
    prev=p;
  }
  for(const t of [.04,.28,.5,.72,.96]){
    if(rail.dir<0 && t===.5)continue;
    const {x,s,h}=railPoint(rail,t);
    const ground=c.slope(s)+c.bank(x),top=c.slope(s)+h-.31;
    g.box(x,(top+ground)*.5,-s,.28,top-ground,.3,post);
    g.box(x,ground+.08,-s,.83,.34,.82,steel);
    const project=(d,z)=>floorPoint(x-sx*d,s+sz*d+z*.28);
    const k=(h-floor)/(sy+c.slope(sz));
    shadows.band(project(0,-1),project(0,1),project(k,1),project(k,-1),shade);
    const y=top-.24;
    g.quad([x-.3,y,-s+.18],[x+.3,y,-s+.18],[x+.39,top,-s+.18],[x-.39,top,-s+.18],post.side);
  }
}

export function gapBridges(c,from,length,materials,root) {
  for(let gap=0;gap<c.pipes-1;gap++){
    const g=new Geo(),shadows=new Geo();
    for(let slot=from/BAY;slot<(from+length)/BAY;slot++){
      for(const dir of [-1,1])railBeam(g,shadows,c,gapRail(c,gap,slot,dir));
    }
    g.mesh(materials.static,root);
    shadows.mesh(materials.shade||materials.static,root);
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
    line.finish('steel',prev(-.33,.018),prev(.33,.018),p(.33,.018),p(-.33,.018),boost?'#ffb21b':preview?'#cb1c98':'#1975a6',panelUV(i-1),panelUV(i));
    for(const d of [-1,1]){
      const a=d*.34,b=d*.47;
      line.quad(prev(a,.028),prev(b,.01),p(b,.01),p(a,.028),ink);
      line.quad(prev(b,.01),prev(b,-.16),p(b,-.16),p(b,.01),boost?'#fffdbc':glow);
      line.quad(prev(b,-.16),prev(b,-.27),p(b,-.27),p(b,-.16),steel);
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
