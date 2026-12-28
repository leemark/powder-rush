import { TAU, GRAVITY, clamp, ease } from './course.js';

// The HUD and the simulation share one clock, measured in seconds to
// contact. It follows boosts and the actual lip height on a rail approach.
export const levels=['chill','sport','pro'];
export const WARNING=1.3;
export const RELEASE=.72;
export const SETTLE=.16;
export const STOMP=.46;
export const GOLD=.2;
export const BONUS=.25;
export const FALL=.98;
const MIN_AIR=.75;
const MIN_WINDOW=.23;
export const timed=r=>r.difficulty!=='chill';

// Flight fields are primitives so they rewind with the rest of the pose.
// A quick keydown + keyup between two physics steps counts as an input.
export function trickInput(a,left) {
  a.lastTrick=a.t;
  a.inputLeft=left;
  if(a.stomp && a.stomp!=='early')a.stomp='held';
}

export function stomp(r,held) {
  const a=r.air;
  if(r.difficulty!=='pro' || !a || a.stomp || r.crash)return;
  const left=r.remainingAir;
  // The first press during the countdown commits. Holding the brake on
  // takeoff and auto-repeat from a keyboard never trigger a landing.
  if(left>WARNING || a.t+left<MIN_AIR)return;
  a.stomp=left>STOMP?'early':held?'held':left<=GOLD?'perfect':'good';
}

export function resetApproach(a) {
  a.stomp='';
  a.window=0;
  a.edge=0;
  a.inputLeft=undefined;
}

// A heavy touchdown gives the downhill edge more bite. Bound this
// adjustment so a familiar landing stays readable at Rush speed.
export function edgeLimit(r,normal) {
  const base=r.difficulty==='chill'?68:r.difficulty==='pro'?41:48;
  return (base-clamp(.26*(r.speed-20)+.32*(normal-10),-3,6))*Math.PI/180;
}

// Use the same turn profile for the pose and the countdown. On Pro the
// last few degrees of a spin can slide out, but only on the snow.
export const turnAngle=u=>TAU*(u*.55+ease(u)*.45);

export function spinLeft(a,left=0) {
  const turn=a.spin;
  if(!turn.duration || turn.t+left>=turn.duration || a.flip.duration-a.flip.t>left ||
    a.special && a.specialLength-a.specialTime>left)return 0;
  const angle=left?turnAngle((turn.t+left)/turn.duration):Math.abs(turn.angle);
  return turn.sign*(TAU-angle);
}

// A boost can rescue a move that would otherwise hit the snow.
function timeNeeded(a){
  return Math.max(a.flip.duration-a.flip.t,a.spin.duration-a.spin.t,
    a.special?a.specialLength-a.specialTime:0);
}

export function approach(r,pressed,left,dt) {
  const a=r.air;
  if(pressed)trickInput(a,left);
  const pro=r.difficulty==='pro';
  if(left<=(pro?STOMP:RELEASE) && a.t+left>=MIN_AIR){
    if(!a.window && (pro || pressed))r.emit('landNow');
    a.window+=dt;
  }
  // A rider holding a trick keeps the board on edge. Level it over the
  // last fraction of a second after release, even on a tap or a boost.
  const since=a.t-(a.lastTrick??-1);
  const loading=Math.min(1,Math.max(0,1-left/RELEASE));
  a.edge=loading*Math.max(0,1-since/(pro?.10:SETTLE));
}

// A bank or rail can meet the board sooner than a flat landing. Require
// a visible green window, and honor a release the meter called safe.
export function verdict(r) {
  const a=r.air;
  if(!timed(r) || a.t<MIN_AIR || a.window<MIN_WINDOW)return 'safe';
  if(r.difficulty==='pro'){
    // Steering sideways onto a high rail can cut away the gold zone.
    if(!a.stomp && r.remainingAir>GOLD*.5)return 'safe';
    if(timeNeeded(a)>0)return 'short';
    return a.stomp || (a.lastTrick===a.t?'held':'missed');
  }
  const margin=a.t-(a.lastTrick??-1);
  if(!margin)return 'late';
  if(a.inputLeft>=SETTLE)return a.inputLeft<=STOMP?'perfect':'safe';
  return margin<SETTLE?'late':'safe';
}
export const failed=result=>Object.hasOwn(failureText,result);
export const failureText={
  late:'Release tricks sooner',
  early:'Wait for green',
  held:'Release tricks first',
  short:'Unfinished trick',
  missed:'Missed the landing',
  edge:'Caught an edge',
  obstacle:'Clipped an obstacle'
};

export function cue(r) {
  const a=r.air;
  if(!timed(r) || !a || r.crash)return '';
  const left=r.remainingAir;
  if(left>WARNING || a.t+left<MIN_AIR)return '';
  const held=a.lastTrick===a.t;
  const canSkid=!a.approach && !a.landingRail;
  if(r.difficulty==='pro'){
    const needed=timeNeeded(a);
    if(needed>left+.006) {
      const tail=canSkid && spinLeft(a,left);
      const drop=r.pipe?0:Math.max(0,GRAVITY*left-r.vh-a.gradeSpeed+r.speed*a.landingGrade+r.vx*a.landingCross);
      if(!tail || Math.abs(tail)>=edgeLimit(r,drop))return !a.approach && !a.boosted && left>.065?'rescue':'short';
      if(a.stomp)return failed(a.stomp)?a.stomp:'loose';
    }
    if(a.stomp)return needed>0 && !failed(a.stomp)?'finishing':a.stomp;
    if(held)return left>STOMP?'prepare':'release';
    return left>STOMP?'ready':'stomp';
  }
  if(a.lastTrick===undefined)return '';
  if(held)return left<SETTLE?(canSkid && left>=SETTLE/2?'hurry':'late'):left<=RELEASE?'release':'ride';
  const released=Math.max(a.inputLeft??0,left+a.t-a.lastTrick);
  if(released<SETTLE)return canSkid && released>=SETTLE/2?'loose':'late';
  return 'safe';
}
