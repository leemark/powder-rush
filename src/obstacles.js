import { OPENING } from './regions.js';
import { clamp } from './course.js';
import { startFlight } from './flight.js';

export const BONUS_POINTS=2500;
export function overVent(r){
  const a=r.air;
  return a?.gap?.jump?.id==='lava' && !a.hit &&
    r.s>=a.gap.lastRing-3 && r.s<=a.gap.lastRing+33 && Math.abs(r.x)<OPENING;
}

export function signature(r) {
  const a=r.air;
  if(a.signature||a.hit)return;
  a.signature=a.gap.jump.move;
  r.emit('signature',a.signature);
}

// A collision throws the board sideways while there's still time to
// recover. Use the real flight solver for the remaining path and clock.
// Leave the final landing, skid or tumble to the regular edge physics.
export function crossObstacle(r,previous,prevX) {
  const a=r.air,{gate,eye,jump,lastRing}=a.gap;
  if(!jump)return;
  if(previous<gate && r.s>=gate){
    const x=r.x+(prevX-r.x)*(r.s-gate)/(r.s-previous);
    if(Math.abs(x)>=OPENING && r.h<eye+14){
      a.hit=Math.sign(x);
      a.signature=null;
      // A longer jump needs a gentler deflection. Letting go brings
      // the board towards the centre instead of into the opposite wall.
      r.vx=-a.hit*clamp(OPENING/r.remainingAir,1.6,6.3);
      startFlight(r);
      r.emit('clipGate',a.hit);
    }else if(Math.abs(x)<=OPENING){
      if(jump.id==='express' && a.flip.count)signature(r);
      if(jump.id==='neon' && (a.spin.duration || a.spin.count))signature(r);
      if(jump.id==='cyclone' && a.gripPose>.35)signature(r);
    }
  }
  if(jump.id==='cyclone' && a.signature && previous<lastRing && r.s>=lastRing){
    // The tailwind catches the board on the way down, beyond ring three.
    r.vh=Math.max(4,r.vh+11);
    startFlight(r);
    r.emit('gust');
  }
}
