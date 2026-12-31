import { clearEdges } from './board.js';
import { PIPE, clamp, damp, makeCourse } from './course.js';
import { Halfpipe } from './pipe.js';
import { BAY } from './gap-rails.js';
import { passGates } from './double.js';

// A run is a continuous score and a small rolling piece of mountain.
// All counters live on the ride, outside the replaceable course geometry.
export function newRun() {
  return {distance:0,moves:0,best:0,walls:0,transfers:0,hops:0,rails:0,armed:false,next:null,
    signatures:0,mastered:0,stop:0,pot:0,streak:0,bestStreak:0,wins:0,cashed:0,jackpots:0,secrets:0,discovered:0,shortcuts:0};
}

export function linkLanding(r,a,carry) {
  const f=r.flow;
  if(a.combo){
    f.moves+=a.combo;
    f.best=Math.max(f.best,f.moves);
  } else if(!carry) {
    f.moves=r.chain=r.combo=0;
  }
  if(r.pipe){
    f.walls++;
    if(a.transfer)f.transfers++;
    if(a.entry){
      f.rails+=a.entry.rails;
      f.hops+=a.entry.rails-1;
    }
  }
}

function enterPipes(r,k) {
  clearEdges(r);
  const c=r.course,p=r.pipe=new Halfpipe(c.city);
  // Invert the same circular cross-section as pipeProfile. A rider who
  // carved wide, or boosted late over the canyon, keeps their contact point.
  const edge=Math.max(0,Math.abs(r.x)-PIPE.flat);
  p.q=edge?Math.sign(r.x)*(PIPE.flat+PIPE.radius*Math.asin(edge/PIPE.radius)):r.x;
  p.angle=Math.sign(r.x)*Math.asin(edge/PIPE.radius);
  const steer=Number(!!k.right)-Number(!!k.left);
  p.direction=steer || (Math.abs(r.x)>4?-Math.sign(r.x):c.lap%2?1:-1);
  p.speed=Math.max(0,p.direction*r.vx);
  p.target=p.energy=clamp(8+r.speed*.22+(r.rush?2:0),11,19);
  // The centre line naturally rides the first crossing. Steering at
  // the lip instead gives a free transfer or a regular wall air.
  p.autoRail=true;
  p.armed=r.flow.armed;
  r.flow.armed=false;
  r.bankLock=0;
}

// Show the next gate from the last air, while it is still near the
// horizon. Predict downhill travel using the same exponential relaxation
// as Ride.advanceSpeed. A late boost, skip or rail hop can move the exit.
function planExit(r) {
  const {course:c,pipe:p,air:a,flow:f}=r;
  const lane=a?.transfer?.to??p.lane;
  const t=a?r.remainingAir:0;
  const cruise=c.city.speed+r.tuck*2.5-r.brake*4+(r.rush?2:0);
  const landing=r.s+cruise*t+(r.speed-cruise)*(1-Math.exp(-.24*t))/.24;
  const margin=f.next?.tail.s-landing;
  if(f.next && lane===f.next.tail.lane && margin>=28 && margin<=86)return;
  const s=Math.ceil((landing+38)/BAY)*BAY;
  const tail={city:c.city,s,x:p.centers[lane],lane};
  f.next=makeCourse(c.index,{lap:c.lap+1,tail,startRegion:c.startRegion});
}

// At touchdown, move the origin to the receiving lane on a rail-bay
// boundary. This bounds coordinates and GPU precision even hours later.
function nextStretch(r) {
  planExit(r);
  const p=r.pipe,tail=r.flow.next.tail;
  const {x,s}=tail;
  r.course=r.flow.next;
  r.flow.stop=0;
  r.flow.next=null;
  r.x-=x;
  r.s-=s;
  p.centers=p.centers.map(center=>center-x);
  r.first=0;
  r.collected=new Set();
  r.emit('rebase',tail);
}

export function advancePark(r,k,dt) {
  passGates(r);
  const p=r.pipe;
  if(!p){
    if(r.s>=r.course.pipeStart && !r.air && !r.rail)enterPipes(r,k);
    return;
  }
  if(!p.ending){
    if(p.hits===p.walls-1){
      if(r.air && !r.air.approach)planExit(r);
      else r.flow.next=null;
    }
    return;
  }
  if(r.s>=r.course.pipeStart)nextStretch(r);
  if(!p.done)return;
  r.turn=damp(r.turn,0,9,dt);
  p.crouch=damp(p.crouch,0,9,dt);
  if(r.s>=0){
    r.pipe=null;
    r.emit('lap',r.course.lap);
  }
}
