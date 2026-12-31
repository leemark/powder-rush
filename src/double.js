// A Double or Nothing offer belongs to a feature, not a time limit.
// Pause, replay and the five-second rewind all share the ride's clock.
export const FIRST_PRIZE=5000;
export const LAST_ROUND=8;
export const JACKPOT=FIRST_PRIZE*2**(LAST_ROUND-1);
const goal=(label,test)=>({label,test});
const spin=goal('Spin',m=>m.spins>0);
const flip=goal('Flip',m=>m.flips>0);
const front=goal('Frontflip',m=>m.front);
const back=goal('Backflip',m=>m.back);
const grab=goal('Grab',m=>m.grab);
const wild=goal('Wild',m=>m.wild);
const rings=goal('2 rings',m=>m.rings>=2);
const perfect=goal('3 rings',m=>m.rings===3);
const two=goal('2 flips',m=>m.flips>=2);
const triple=goal('3 flips',m=>m.flips>=3);
const rails=goal('Link 2 rails',m=>m.rails>=2);
const three=goal('Link 3 rails',m=>m.rails>=3);
const transfer=goal('Transfer',m=>m.transfer);
const exit=goal('Gold pop',m=>m.gold);

const stunts=[[spin],[spin,grab],[spin,wild],[front,spin],[exit,grab],[two,spin],[exit,wild],[exit,front,spin]];
const canyons=[[rings,spin],[rings,flip],[perfect,spin],[perfect,front],[perfect,two],[perfect,two,grab],[rings,triple,spin],[perfect,triple,spin]];
const crossings=[[back],[spin,grab],[rails],[rails,back],[rails,wild],[rails,spin],[three],[three,front]];
const walls=[[grab],[front],[wild,spin],[back,grab],[front,spin],[spin,grab,wild],[front,grab],[back,spin,grab]];
const jumps=[[back,transfer],[front,transfer],[transfer,wild],[transfer,spin,grab]];

export function challenge(r,landing=null) {
  const {course:c,flow:f,pipe:p}=r;
  const round=f.streak;
  const feature=c.stops[f.stop];
  if(feature){
    const gap=!!feature.width;
    // All stunts have a diamond detour with the same gold takeoff.
    return {where:gap?'Canyon':'Stunt',goals:(gap?canyons:stunts)[round]};
  }
  const landingWall=!!(landing||r.balance?.air.wall);
  const wall=p && (!p.ending || landingWall) ? p.hits-Number(landingWall) : 0;
  if(!wall)return {where:'First wall',goals:crossings[round]};
  // A transfer may already have changed the current lane at touchdown.
  // Test against the side and lane the rider actually launched from.
  const a=landing||r.air||r.grind?.incoming||r.balance?.air;
  const to=(a?.transfer?.from??p.lane)+(a?.wall??p.direction);
  const canCross=to>=0 && to<p.centers.length;
  const goals=canCross && round>=3 && wall%2?jumps[(round-3)%jumps.length]:walls[round];
  return {where:'Wall '+(wall+1),goals};
}

// A rail catch is provisional. Include the approach and earlier hops on
// the live meter, but only commit when the final board contact is safe.
export function progressOf(goals,a,g) {
  a??=g?.incoming;
  const e=a?.entry;
  const m={
    spins:(a?.spin.count||0)+(g?.spin.count||0)+(e?.spins||0),
    flips:a?.flip.count||0,
    front:a?.flip.count>a?.flip.positive,back:a?.flip.positive>0,
    grab:a?.grabs.length || g?.moves.includes('Grab slide') || e?.grab,
    wild:a?.tricks.length || g?.handDone || e?.handplant,
    rings:a?.rings||0,rails:g?.number||e?.rails||0,
    transfer:!!a?.transfer,gold:e?.sweet||g?.sweet
  };
  return goals.map(goal=>!!goal.test(m));
}

export function closePot(r,lost) {
  const f=r.flow;
  if(!f?.pot)return;
  if(!lost)f.cashed+=f.pot;
  f.streak=f.pot=0;
}

function miss(r) {
  const pts=r.flow.pot;
  closePot(r,true);
  r.emit('dareMiss',{pts});
}

export function settleChallenge(r,a) {
  const f=r.flow,feature=r.course.stops[f.stop];
  if(feature){
    // An ollie before a gate or a small bank hit never spends an offer.
    if(feature.width ? a.gap!==feature : !a.entry?.stunt && !(a.kind==='mega' && r.s>feature.s))return;
  }else if(!a.wall)return;
  const {goals}=challenge(r,a);
  if(feature)f.stop++;
  if(!progressOf(goals,a).every(Boolean)){
    miss(r);
    return;
  }
  f.wins++;
  f.pot=f.pot?2*f.pot:FIRST_PRIZE;
  f.streak++;
  f.bestStreak=Math.max(f.bestStreak,f.streak);
  const pts=f.pot,jackpot=f.streak===LAST_ROUND;
  if(jackpot){
    // Cap only the side challenge. The ordinary bank and trick combo
    // carry straight into a fresh round, even on a multi-hour run.
    r.score+=pts;
    f.jackpots++;
    closePot(r,false);
  }
  r.emit('dareWin',{pts,jackpot});
}

export function passGates(r) {
  const f=r.flow;
  const feature=r.course.stops[f.stop];
  if(!feature || r.pipe?.ending || r.rail || r.air || r.balance)return;
  // A carve around both entrances, or a tumble past a takeoff, closes
  // that opportunity. Leave the other bank, score and combo alone.
  if(r.pipe || r.s>feature.s+(feature.width||feature.len)){
    f.stop++;
    if(!r.fall)miss(r);
  }
}
