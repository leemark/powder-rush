import { clearEdges, rideSurface } from './board.js';
import { hopOpen, FORK, GOLD, trackPoint } from './mega.js';
import { GRAVITY, clamp, damp } from './course.js';
import { signature } from './obstacles.js';
import { grindState, updateGrind, transferGrind } from './tricks.js';

export function catchStunt(r,track) {
  if(r.balance)r.saveSlide();
  if(r.air)r.land(track);
  if(r.crash)return;
  clearEdges(r);
  r.ramp=null;
  r.rail=track;
  const g=r.grind=grindState();
  if(track.runIn)g.approachHeight=r.h;
  g.distance=g.progress=0;
  g.offset=r.x-track.x;
  // A short accelerator at the gate supplies enough energy to crest
  // the tallest loop. Climbing uses that speed, and descending returns it.
  g.startSpeed=track.runIn?clamp(r.speed,26,32):track.secret?31:Math.max(track.loop?36:29,r.speed+3.5);
  r.vh=r.vx=0;
  r.h=g.approachHeight||0;
  r.s=track.s;
  r.collected.add(track.key);
  r.taps.jump=0;
  r.emit('stunt',track);
}

export function rideStunt(r,k,dt) {
  const rail=r.rail,g=r.grind;
  const drop=r.course.slope(rail.s)-r.course.slope(r.s)-r.h;
  r.speed=Math.sqrt(Math.max(1,g.startSpeed**2+2*GRAVITY*(drop-.038*g.distance)));
  const step=Math.min(rail.length-g.distance,r.speed*dt);
  g.distance+=step;
  g.progress=g.distance/rail.length;
  r.score+=step*1.5;
  const p=trackPoint(rail,g.distance,g.offset);
  if(rail.runIn){
    const u=g.progress=(p.s-rail.s)/rail.len;
    p.h+=g.approachHeight*Math.max(0,1-g.distance/22)**2;
    g.loft=g.shortcut && u>.4 && u<.57?Math.sin(Math.PI*(u-.4)/.17):0;
  }
  r.vx=(p.x-r.x)/dt;
  r.vh=(p.h-r.h)/dt;
  if(rail.secret){
    const u=g.progress=(p.s-rail.s)/rail.len;
    // Briefly release the stance, grinding sound and sparks over the
    // gaps. Keep the same path for scoring, collision and replay.
    const ridge=rail.secret==='slide';
    if(g.shortcut && rail.secret!=='ice'){
      const start=ridge?.43:.5,end=ridge?.65:.58;
      const arc=(a,b)=>u>a && u<b?Math.sin(Math.PI*(u-a)/(b-a)):0;
      g.loft=arc(FORK,start)+arc(end,.76);
    }
    g.snow=g.shortcut && ridge && u>=.43 && u<=.65;
  }
  r.s=p.s;
  r.x=p.x;
  r.h=p.h;
  r.turn=damp(r.turn,r.steer*.32,8,dt);
  if(k.front || r.taps.front)g.outFlip='front';
  else if(k.flip || r.taps.flip)g.outFlip='flip';
  updateGrind(r,k,dt);
  if(hopOpen(rail,g) && r.taps.jump){
    // This segment is common to both routes, including distance and
    // velocity. Only future geometry changes, so replay has no cut.
    r.rail=rail.high;
    g.shortcut=true;
    r.taps.jump=0;
    r.emit('shortcut',rail);
  }
  if(!rail.runIn && g.shortcut && !g.caught && g.progress>=.5){
    g.caught=true;
    r.emit('secretMove',rail);
  }
  if(r.taps.jump) {
    const sweet=g.progress>=GOLD;
    if(!g.pop || sweet&&!g.sweet)r.emit('stuntCharge',{sweet});
    g.pop=true;
    g.sweet=sweet;
    r.taps.jump=0;
  }
  if(g.distance<rail.length)return;
  if(rail.runIn){
    const gap=rail.runIn;
    r.vx=0;
    r.stats.jumps++;
    launchCanyon(r,gap,g.pop,g);
    const a=r.air;
    transferGrind(a,g);
    a.entry.parts.unshift(rail.name);
    a.entry.count++;
    a.entry.points+=Math.round(g.distance*6)+(g.sweet?1150:0);
    a.combo=a.entry.count;
    if(g.shortcut || (gap.jump.id==='falls' && g.sweet))signature(r);
    if(g.outFlip)r.taps[g.outFlip]=.32;
    return;
  }
  r.speed=rail.secret?25:clamp(r.speed*.89,25,31);
  r.vx=0;
  r.stats.jumps++;
  r.launch('stunt',g.sweet?14.2:g.pop?12.2:10.1,true,{sweet:g.sweet,stunt:rail});
  const a=r.air;
  transferGrind(a,g);
  a.entry.stunt=rail;
  a.entry.sweet=!!g.sweet;
  a.entry.parts.unshift(rail.name);
  a.entry.count+=rail.turns;
  if(rail.secret){
    a.entry.points+=1250;
    if(g.shortcut){
      a.entry.parts.splice(1,0,rail.move);
      a.entry.points+=2500;
      a.entry.count++;
      a.entry.shortcut=true;
    }
  }
  a.entry.points+=Math.round(g.distance*5)+(g.sweet?1150:g.pop?380:0);
  a.combo=a.entry.count;
  r.taps[g.outFlip||'flip']=.32;
}

// The whole width of a cliff lip is a launch pad. Match the minimum
// departure speed to the longest canyon, including a braked approach.
// The rest of this flight uses the same gravity and drag as the park.
export function launchGap(r,o,pop) {
  if(r.air){
    // Resolve the landing at the lip. Even a substep of overshoot on
    // a wipeout would put the recovery past the canyon's launch gate.
    const s=r.s;
    r.s=o.s;
    r.land();
    if(r.crash)return;
    r.s=s;
  }
  if(r.ramp)rideSurface(r,o.height,o);
  r.h=Math.max(r.h,o.height);
  launchCanyon(r,o.gap,pop);
}

function launchCanyon(r,gap,pop,g=null) {
  const jump=gap.jump;
  const exit=r.speed;
  if(jump && jump.id!=='express'){
    r.speed=clamp(exit,jump.speed-.65,jump.speed+.65);
    r.launch('canyon',jump.lift+(pop?1.4:0),pop,g && {sweet:g.sweet});
  }else{
    r.speed=clamp(exit,24.6,28.3);
    const lift=22+(pop?1.65:0)+clamp((exit-25)*.125,0,.65);
    r.launch('canyon',lift,pop);
  }
  r.air.gap=gap;
  r.air.rings=0;
  r.emit('gap',gap);
}
