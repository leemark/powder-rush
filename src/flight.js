import { GRAVITY, drag, distance } from './ballistics.js';
import { FIXED, clamp, damp, railContact, rampContact } from './course.js';
import { OPENING } from './regions.js';
import { surface } from './board.js';

const drift=(a,v,t)=>a.aim*t-(v-a.aim)*Math.expm1(-a.rate*t)/a.rate;

// Soften the playable boundary. Keep an unbounded trajectory for the
// current input, easing its last few metres toward the rim. Changing
// direction starts from the actual position and velocity immediately.
function inside(x,half,room) {
  if(!room)return clamp(x,-half,half);
  const extra=Math.abs(x)-half+room;
  return extra<=0?x:Math.sign(x)*(half-room*Math.exp(-extra/room));
}

// A centred launch aims at the centre of the landing zone, then goes
// straight in world space even if the piste bends underneath. Player
// momentum and steering are additive. Re-aim only when boosting.
function bearing(r) {
  const {course:c,s,h,speed,air:a}=r;
  if(c.megaPark)return 0;
  let t=(r.vh+Math.sqrt(r.vh*r.vh+2*GRAVITY*Math.max(0,h)))/GRAVITY;
  const vy=r.vh+a.gradeSpeed;
  for(let i=0;i<3;i++){
    const end=s+distance(speed,t);
    const above=h+vy*t-GRAVITY*t*t/2+c.slope(s)-c.slope(end);
    const descent=GRAVITY*t-vy+r.gradeAt(end)*speed/(1+drag*speed*t);
    t=Math.max(.04,t+above/Math.max(2,descent));
  }
  const run=distance(speed,t);
  return (c.center(s+run)-c.center(s)-a.bend)/run;
}

// Evaluate the same trajectory the board will follow. Cache it until
// a steering change or boost. Sampling at simulation ticks also catches
// a rail or the very end of a lip that is underfoot for only one tick.
function forecast(r) {
  const {course:c,air:a,speed}=r;
  const startX=c.center(r.s)+a.x;
  const startY=c.slope(r.s)+r.h;
  const vy=r.vh+a.gradeSpeed;
  const features=[];
  for(let i=r.first;i<c.objects.length;i++) {
    const o=c.objects[i];
    if(o.s>r.s+speed*10+34)break;
    if(o.type==='ramp'||o.type==='rail'||o.type==='stunt'){
      if(!r.collected.has(o.key))features.push(o);
    }
  }
  let previous=r.s;
  for(let tick=1;tick*FIXED<10;tick++){
    const t=tick*FIXED,ds=distance(speed,t),s=r.s+ds;
    const h=startY+vy*t-GRAVITY*t*t/2-c.slope(s);
    const x=inside(startX+ds*a.line+drift(a,a.vx,t)-c.center(s),c.half,a.room);
    const snow=c.bank(x,s);
    let hit=null, ground=snow;
    for(const o of features){
      if(o.s>s+34)break;
      const crossing=previous<o.s && s>=o.s;
      if(o.type==='ramp' && previous<o.s) {
        if(crossing && o.gap){hit=o;break}
        const height=rampContact(o,s,x,snow);
        if(height>ground && h<=height){ground=height;hit=o}
        continue;
      } else if(o.type==='rail' && o.s-s<3.6 && o.s+o.len>s) {
        const vh=vy-GRAVITY*t-r.gradeAt(s)*speed/(1+drag*speed*t);
        if(railContact(o,s,x,h,vh)!==null){hit=o;break}
      } else if(o.type==='stunt' && crossing && (o.runIn || Math.abs(x-o.x)<4.5 && h<=.25)){
        hit=o;
        break;
      }
    }
    if(hit || h<=ground){
      // Tip the deck onto the receiving plane before touchdown.
      const landing={course:c,x,s};
      surface(landing,hit);
      a.landingRail=hit?.type==='rail' || hit?.type==='stunt';
      a.landingGrade=r.gradeAt(s)+landing.along;
      a.landingCross=landing.across;
      return t;
    }
    previous=s;
  }
  return 10;
}

function aim(r,direction) {
  const a=r.air;
  a.x=r.x;
  a.vx=r.vx;
  a.room=clamp(r.course.half-Math.abs(r.x),0,3.4);
  a.direction=direction;
  a.aim=direction*Math.max(8.3,direction*r.vx);
  a.rate=direction?1.36:.12;
  a.remaining=forecast(r);
}

export function startFlight(r) {
  const a=r.air;
  a.gradeSpeed=r.speed*r.gradeAt(r.s);
  a.bend??=0;
  a.line=bearing(r);
  aim(r,a.direction||0);
}

export function fly(r,direction,dt) {
  const {course:c,air:a}=r;
  if(a.direction!==direction)aim(r,direction);
  const ds=distance(r.speed,dt);
  const next=r.s+ds;
  const bend=ds*a.line+c.center(r.s)-c.center(next);
  a.bend+=bend;
  a.x+=bend+drift(a,a.vx,dt);
  a.vx=damp(a.vx,a.aim,a.rate,dt);
  r.x=inside(a.x,c.half,a.room);
  a.scale=r.x===a.x?1:a.room?(c.half-Math.abs(r.x))/a.room:0;
  // The gorge narrows before the second hoop. Retain the free line in
  // a.x for the impact, while the board follows the actual inside face.
  if(a.gap?.jump){
    const limit=OPENING+.33*Math.max(0,Math.abs(next-a.gap.gate)-11);
    r.x=clamp(r.x,-limit,limit);
  }
  r.vx=a.vx*a.scale;
  const vy=r.vh+a.gradeSpeed;
  r.h+=vy*dt-.5*GRAVITY*dt*dt+c.slope(r.s)-c.slope(next);
  r.s=next;
  r.speed/=1+dt*drag*r.speed;
  a.gradeSpeed=r.speed*r.gradeAt(next);
  r.vh=vy-GRAVITY*dt-a.gradeSpeed;
  a.remaining=Math.max(0,a.remaining-dt);
  // The board can pivot sooner than the flight path can change. Release
  // to square up with the direction of travel before touching down.
  // An abrupt change of edge near the snow can swing the board farther
  // than the flight path. A sustained turn lines up as velocity catches
  // up. Use the free trajectory so the boundary assist can't cause a fall.
  const weight=clamp((.95-a.remaining)/.44,0,1);
  // As a phone levels out, release the edge progressively. A tiny trim
  // shouldn't pivot the deck against the full momentum of a hard carve.
  const load=Math.min(1,2*Math.abs(direction));
  const lead=load*(.34+.61*weight)*(direction-clamp(a.vx/8.3,-1,1));
  const target=Math.atan2(r.vx,r.speed)+(r.bankLock?0:clamp(lead,-1.45,1.45));
  r.yaw=damp(r.yaw,target,10,dt);
  r.edge=damp(r.edge,0,10,dt);
  r.skid=damp(r.skid,0,10,dt);
}
