import { OPENING } from './regions.js';
import { SETTLE, failed, spinLeft, edgeLimit, verdict } from './landing.js';

const degree=Math.PI/180;
export const STRAIGHT=14*degree;

// A clean carve can travel across the hill. Measure the deck against
// its actual path, not the fall line. Either end can lead the board.
export function skew(r) {
  const angle=r.yaw-(r.pipe?0:Math.atan2(r.vx,r.speed));
  return angle-Math.round(angle/Math.PI)*Math.PI;
}

// The launch is frozen while the rider tries to recover. Nothing on
// this jump, including a queued bank, is credited until the board grips.
export function assess(r,hit,feature) {
  const a=r.air;
  const result=verdict(r);
  // A boardslide is deliberately sideways. The rail owns the catch.
  if(feature?.type==='rail' || feature?.type==='stunt')return result;
  const spin=result==='short' && (a.stomp==='good' || a.stomp==='perfect')?spinLeft(a):0;
  if(Math.abs(spin)>Math.PI/2)return result;
  const margin=a.t-a.lastTrick;
  const late=result==='late' && margin>=SETTLE/2;
  if(failed(result) && !spin && !late)return result;

  // A rider deflected at the middle ring can line up with the landing
  // flags to square the board. Staying wide requires a real skid save.
  const bump=a.hit && Math.abs(r.x)>OPENING ? Math.sign(r.x)*(r.difficulty==='chill'?19:32)*degree : 0;
  const angle=hit.angle+spin-(late?a.edge*.84:0)+bump;
  const limit=edgeLimit(r,hit.normal);
  if(Math.abs(angle)>=limit || Math.abs(spin)>limit) {
    a.catchAngle=Math.abs(angle)>=limit?angle:spin;
    return 'edge';
  }
  if(!late && !spin && Math.abs(angle)<STRAIGHT)return result;
  // A near miss still needs a short skid, even if the rider has already
  // started compensating in midair. Don't give it a perfect bonus.
  const side=Math.sign(angle)||1;
  const start=Math.max(STRAIGHT,Math.abs(angle));
  const pro=r.difficulty==='pro';
  const assisted=r.difficulty==='chill';
  const needsTap=!assisted && start>(pro?24:30)*degree;
  const left=(pro?.72:.91)-.15*start/limit;
  hit.angle=side*start;
  const direction=r.pipe?a.lastSteer:a.direction;
  r.balance={air:a,side,start,angle:hit.angle,limit,needsTap,assisted,spin:!!spin,
    left,corrected:false,leaning:!assisted && direction===side};
  return 'skid';
}

export function countersteer(b,direction) {
  if(direction===-b.side)b.corrected=true;
}

// Neutral steering lets a small skid run out. Leaning into the skid
// loads the leading edge. For a deep skid one opposite tap is enough,
// including a tap entirely between two simulation ticks.
export function balanceStep(b,direction,dt) {
  countersteer(b,direction);
  b.leaning=!b.assisted && !b.corrected && direction===b.side;
  const error=Math.abs(b.angle);
  if(b.corrected || !b.leaning && !b.needsTap) {
    const rate=b.corrected?3.4:1.1;
    b.angle=b.side*Math.max(0,error-rate*dt);
    if(!b.angle)return 'saved';
  } else {
    // Time and needle agree at the edge. Leaning into it loads the
    // board faster, but the clock still ticks in real seconds.
    const load=Math.min(1,dt/b.left*(b.leaning?1.5:1));
    b.angle=b.side*(error+(b.limit-error)*load);
    b.left=Math.max(0,b.left-dt);
    if(!b.left)return 'edge';
  }
}

// Keep the original flight immutable for rewind. Only a successful save
// earns credit for the final part of a Pro spin.
export function savedFlight(b) {
  const a=b.air;
  if(!b.spin)return a;
  const turn=a.spin;
  const spin={...turn,count:turn.count+1,positive:turn.positive+Number(turn.sign>0),angle:0,duration:0,t:0};
  return {...a,spin,combo:a.combo+1,alley:a.alley || turn.sign===-a.wall};
}
