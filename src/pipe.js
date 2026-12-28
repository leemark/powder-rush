import { GRAVITY, PIPE, pipeProfile, clamp, damp, ease } from './course.js';
import { updateTricks, grindState, updateGrind, transferGrind, comboParts, trickScore } from './tricks.js';
import { grindSpeed, nextRail, hopApproach, railApproach, railPoint, railTangent, ENTRY_SPEED, GOLD_START } from './gap-rails.js';
import { verdict, failed, BONUS } from './landing.js';

const {radius,arc,flat,popLine,maxAir}=PIPE;
const top=Math.PI*.5;

// The pump adds energy to the carve. Express the total energy as a height
// above the rim so it can be exchanged between speed and elevation without
// accumulating numerical energy loss over a long session.
export class Halfpipe {
  constructor(course) {
    this.walls=course.walls;
    this.centers=course.centers;
    this.lane=Math.floor(this.centers.length/2);
    this.visited=new Set([this.lane]);
    this.transfers=this.doubles=0;
    this.armed=false;
    this.railDistance=this.railPops=this.hops=this.longestLine=0;
    this.hits=0;
    this.q=0;
    this.angle=0;
    this.direction=0;
    this.speed=0;
    this.target=this.energy=4.25;
    this.pumped=false;
    this.pop=0;
    this.height=this.peak=this.lastPeak=0;
    this.streak=this.moves=this.points=0;
    this.pumps=this.perfect=0;
    this.bestWalls=this.bestMoves=this.bestPoints=this.highest=0;
    this.done=false;
    this.crouch=0;
    this.lastDirection=0;
    this.buffered=0;
  }
  get offset() {return this.centers[this.lane]}
  get multi() {return this.centers.length>1}
  hasLane(steps=1) {
    const to=this.lane+steps*this.direction;
    return !!this.direction && to>=0 && to<this.centers.length;
  }
  get ending() {return this.hits>=this.walls}
  get sweetSpot() {return this.q*this.direction>=popLine}
  get endless() {return this.walls===Infinity}
  addEnergy(amount) {
    this.target=clamp(this.target+amount*(1-this.target/maxAir),2.2,maxAir);
  }
  steer(r,side) {
    if(!side || this.ending)return;
    if(r.rail){
      r.grind.side=side;
      r.grind.next=nextRail(r,side);
      return;
    }
    if(r.air){
      // A fresh tap on the way up can commit a transfer, or extend
      // one that's underway. On the way down buffer the next pump.
      if(this.multi && side===this.direction)this.transfer(r);
      const next=r.air.transfer?this.direction:-this.direction;
      if(side===next && r.remainingAir<.46)this.buffered=side;
      return;
    }
    if(!this.direction)this.direction=side;
    if(side===this.direction && !this.pumped) {
      this.pumped=true;
      this.pumps++;
      this.addEnergy(3.35);
      r.emit('pump',{side});
    }
  }
  // Return how many gaps this input would clear. Reserve enough time to
  // turn onto the receiving wall without snapping sideways at the lip.
  transferOption(r) {
    const a=r.air;
    if(!this.multi || !a || a.transfer?.rail || r.vh<0 || !this.hasLane())return 0;
    if(!a.transfer)return r.remainingAir>=.88?1:0;
    if(a.transfer.steps===1 && this.hasLane(2) && a.skipReady && r.remainingAir>=2.2)return 2;
    return 0;
  }
  canCatch(r) {
    const a=r.air;
    if(!this.multi || this.ending || !this.hasLane() || r.rail)return false;
    if(!a)return true;
    if(a.transfer?.rail || a.transfer?.steps===2 || r.vh<0 || r.remainingAir<.88)return false;
    return (r.x-this.offset)*this.direction<PIPE.rim+2.2;
  }
  requestRail(r) {
    if(!this.multi || this.ending)return;
    this.autoRail=false;
    if(r.rail) {
      r.grind.pop=true;
      r.grind.hop=!!r.grind.next;
      return;
    }
    // A slightly early tap still counts when the board touches down.
    if(r.air?.approach && r.remainingAir<.27)r.air.hopQueued=true;
    if(!r.air) {
      if(!this.direction || this.hasLane())this.armed=!this.armed;
      return;
    }
    if(!this.canCatch(r))return;
    this.transfer(r,true);
  }
  transfer(r,rail=false) {
    const steps=rail && this.hasLane()?1:this.transferOption(r);
    if(!steps)return;
    const from=this.lane, to=from+steps*this.direction;
    const target=this.centers[to]-this.direction*PIPE.rim;
    const distance=Math.abs(target-(this.offset+this.direction*PIPE.rim));
    r.air.transfer={steps,from,to,target,distance};
    if(rail){
      const line=railApproach(r,this.direction,this.lane);
      r.air.approach=line;
      r.air.transfer.rail=line.rail;
      r.emit('railAim',line.rail);
    } else r.emit('transfer',r.air.transfer);
  }
  flyAcross(r,dt) {
    const target=r.air.approach?.rail.x??r.air.transfer.target;
    const left=r.remainingAir;
    if(left<=dt || Math.abs(target-r.x)<1e-8){
      r.x=target;r.vx=0;
      return;
    }
    // Take a step along a cubic Hermite arc using the current velocity
    // and zero lateral speed at touchdown. Recomputing time-to-lip makes
    // boosts and a change of target continuous in both position and speed.
    const u=dt/left;
    const delta=target-r.x;
    const v=r.vx;
    if(v*left/delta>3) {
      // Boosting very late can leave a long flight and little distance.
      // A switchback can also kick in the opposite direction. Leave
      // that case to the regular curve so the rider can turn back.
      // Ease out monotonically so we never overshoot and turn back.
      const power=v*left/delta;
      const decay=(1-u)**(power-1);
      r.x+=delta*(1-(1-u)*decay);
      r.vx*=decay;
    } else {
      r.x+=delta*ease(u)+v*dt*(1-u)**2;
      r.vx=(1-u)*(6*u*delta/left+v*(1-3*u));
    }
  }
  // Early presses give a small pop. Tapping again above the blue line
  // upgrades it without paying the earlier bonus twice.
  popOff(r) {
    const power=this.sweetSpot?2:1;
    if(power>this.pop) {
      this.addEnergy((power===2?3.6:1.45)-(this.pop?1.45:0));
      this.pop=power;
      if(power===2)this.perfect++;
      r.emit('pipePop',{perfect:power===2});
    }
    r.taps.jump=0;
  }
  onSnow(r,k,dt,g) {
    const side=Number(!!k.right)-Number(!!k.left);
    r.yaw=r.balance?.angle||0;
    this.steer(r,this.buffered||side);
    this.buffered=0;
    // Pick a first wall for players who just hold their trick keys.
    const grind=this.multi && (this.armed || k.grind || (this.autoRail && !side));
    if(!this.direction && r.time>=(grind?.21:.88))this.direction=1;
    if(grind && this.hasLane() && !this.pumped)this.steer(r,this.direction);
    if(r.taps.jump && !this.ending)this.popOff(r);
    if(!this.direction)return;
    const dir=this.direction;
    // Gravity speeds the board up through the flat, then the wall turns
    // that cross-pipe speed into a vertical launch. Braking scrubs energy.
    this.target=Math.max(2.2,this.target-r.brake*dt*5);
    this.energy=damp(this.energy,this.target,this.q*dir<0?3.3:10,dt);
    const potential=Math.max(0,radius+this.energy-r.h);
    const speed=Math.sqrt(2*g*potential);
    // Sample halfway along the turn so even a steep wall exchanges
    // potential and kinetic energy without a lag in either direction.
    const mid=pipeProfile(this.q+dir*speed*dt*.5);
    const tangentSpeed=Math.sqrt(2*g*Math.max(0,radius+this.energy-mid.h));
    this.speed=this.hits||this.q*dir>flat?tangentSpeed:damp(this.speed,tangentSpeed,4.2,dt);
    // Carve back to the downhill heading across the flat. Slow lateral
    // motion over the last few metres while the board accelerates forward.
    const exit=this.ending && r.flow;
    if(exit)this.speed*=Math.sqrt(clamp(-this.q*dir/flat,0,1));
    this.q=clamp(this.q+dir*this.speed*dt,-arc,arc);
    if(exit && this.q*dir>=-.01) {
      this.q=this.speed=0;
      this.done=true;
    } else if(!exit && this.ending && this.q*dir>=-1) {
      this.q=-dir;
      this.done=true;
    }
    const {x,h,angle}=pipeProfile(this.q);
    this.angle=angle;
    r.x=this.offset+x;
    r.h=h;
    r.vx=dir*this.speed*Math.cos(angle);
    r.vh=dir*this.speed*Math.sin(angle);
    r.turn=damp(r.turn,dir*clamp(this.speed/34,.53,.95),9,dt);
    // The transition pushes hardest at the bottom, where the board is
    // moving fastest and the wall starts bending the path upward.
    const load=angle?clamp(this.speed**2/(g*radius*6),0,1):0;
    const squat=this.pop ? .49 : this.pumped ? .28 : .075;
    const brace=(squat+.29*load)*(1-.68*Math.abs(angle)/top);
    this.crouch=damp(this.crouch,brace,12,dt);
    if(this.q*dir<arc || this.ending)return;

    // The tangent at the lip is vertical. The assisted return lands on
    // the same tangent before rolling onto the opposite edge.
    this.energy=this.target;
    r.vx=0;
    this.peak=this.height=0;
    r.h=radius;
    r.launch('pipe',Math.sqrt(2*g*this.energy),!!this.pop);
    r.air.wall=dir;
    r.air.perfect=this.pop===2;
    r.air.pumped=this.pumped;
    if(grind && this.hasLane())this.transfer(r,true);
    else if(this.multi && side===dir)this.transfer(r);
    this.autoRail=false;
    this.armed=false;
  }
  catchRail(r) {
    const a=r.air,rail=a.approach.rail;
    const result=verdict(r);
    if(failed(result)){
      // The start of the rail is just beyond one of the two lips. Skid
      // back to that actual wall, even after a hop reversed the approach.
      r.wipeout(result);
      this.lane=rail.gap+Number(rail.dir<0);
      this.direction=-rail.dir;
      this.q=rail.dir*arc;
      this.lastPeak=this.peak;
      this.skidFrom=r.x;
      r.vx=0;
      return;
    }
    a.cleanCatch=result==='perfect';
    if(a.cleanCatch)r.stats.perfectLandings++;
    const grind=r.grind=grindState();
    grind.incoming=a;
    grind.number=(a.entry?.rails||0)+1;
    grind.progress=grind.distance=0;
    const slope=r.gradeAt(rail.s);
    grind.yaw=0;
    grind.pitch=Math.atan(slope);
    grind.entrySpeed2=ENTRY_SPEED**2*(1+slope*slope);
    this.angle=0;
    r.rail=rail;
    grind.next=nextRail(r,0);
    if(a.hopQueued && grind.next)grind.pop=grind.hop=true;
    r.air=null;
    r.s=rail.s;
    r.x=rail.x;
    r.speed=ENTRY_SPEED;
    r.vx=r.vh=0;
    r.squat=.42;
    r.emit('rail',rail);
    if(a.cleanCatch)r.emit('perfectCatch');
  }
  slideToWall(r) {
    const t=clamp(r.fall.age/.48,0,1);
    const side=-this.direction;
    r.x=this.skidFrom+(this.offset+side*PIPE.rim-this.skidFrom)*ease(t);
    this.angle=side*top*ease(t);
    if(t>=1){
      this.skidFrom=null;
      this.hits++;
      this.speed=0;
      this.energy=0;
    }
  }
  onRail(r,k,dt) {
    const rail=r.rail,g=r.grind;
    const u=g.progress=clamp((r.s-rail.s)/rail.len,0,1);
    const pos=railPoint(rail,u),tangent=railTangent(rail,u);
    const ds=pos.s-(g.s??rail.s);
    const slope=r.course.slope(pos.s+1)-r.course.slope(pos.s);
    g.distance+=Math.hypot(pos.x-r.x,pos.h-r.h+ds*slope,ds);
    g.s=pos.s;
    r.x=pos.x;r.h=pos.h;
    g.yaw=-Math.atan(tangent.dx);
    g.pitch=Math.atan((tangent.dh+slope)*Math.cos(g.yaw));
    r.speed=grindSpeed(r);
    r.vx=tangent.dx*r.speed;
    r.vh=tangent.dh*r.speed;
    this.height=Math.max(0,r.h-radius);
    this.crouch=damp(this.crouch,u>=GOLD_START?.4:.12,12,dt);
    r.turn=damp(r.turn,clamp(tangent.dx*1.3,-.8,.8),9,dt);
    const side=Number(!!k.right)-Number(!!k.left);
    if(side)g.side=side;
    g.next=nextRail(r,g.side);
    if(k.front || r.taps.front)g.outFlip='front';
    else if(k.flip || r.taps.flip)g.outFlip='flip';
    updateGrind(r,k,dt);
    if(r.taps.jump){
      g.pop=true;
      if(g.next && (g.hopOnJump??k.grind))g.hop=true;
      r.taps.jump=0;
    }
    if(u>=1 || (g.pop && u>=.15))this.kickOut(r);
  }
  kickOut(r) {
    const g=r.grind,first=g.incoming;
    const sweet=!!g.pop && g.progress>=GOLD_START;
    const line=g.hop?hopApproach(r,g.next,first.charged):null;
    const lift=line?.duration
      ? .5*GRAVITY*line.duration+(radius-r.h)/line.duration
      : 10.6+(g.pop?1.35:0)+(sweet?2.4:0)+(first.charged?1.85:0)+clamp(r.vh*.18,-.85,1.65);
    // Leave each earlier transfer intact for replay and trick history.
    r.launch('pipe',lift,true,{sweet,rail:first.transfer.rail,hop:!!line});
    const a=r.air;
    a.transfer=line?{...first.transfer,rail:line.rail}:first.transfer;
    if(line)a.approach=line;
    a.railYaw=g.yaw;
    a.wall=first.wall;a.pumped=first.pumped;a.perfect=first.perfect;
    a.queue=first.queue;
    transferGrind(a,g);
    // Each approach reserves one move for the grind. Carry the whole
    // line unbanked and award the actual transfer only at the final lip.
    const entry=a.entry, prev=first.entry;
    entry.rails=g.number;
    entry.airTime=first.t+(prev?.airTime||0);
    entry.railTime=g.t+(prev?.railTime||0);
    entry.distance=g.distance+(prev?.distance||0);
    entry.railMoves=entry.count+1+(prev?.railMoves||0);
    entry.sweet=sweet;
    entry.gold=(prev?.gold||0)+Number(sweet);
    entry.parts=[...comboParts(first),first.transfer.rail.name,...entry.parts];
    entry.count+=first.combo;
    const grindPoints=410+g.distance*24+(sweet?620:0)+(g.number-1)*375;
    entry.points+=trickScore(first)+first.t*62+grindPoints*(first.cleanCatch?1+BONUS:1);
    a.combo=entry.count+1;
    r.countTricks(first);
    // The kicker supplies a default backflip. Nose press queues a
    // frontflip instead, and holding a key keeps rotating in the air.
    r.taps[g.outFlip||'flip']=.32;
  }
  inAir(r,k,dt,g) {
    const a=r.air;
    const dir=this.direction;
    if(a.transfer)this.flyAcross(r,dt);
    r.h+=r.vh*dt-g*dt*dt*.5;
    r.vh-=g*dt;
    this.height=Math.max(0,r.h-radius);
    this.peak=Math.max(this.peak,this.height);
    this.highest=Math.max(this.highest,this.peak);
    this.crouch=damp(this.crouch,0,12,dt);
    const remaining=r.remainingAir;
    // Once a launch qualifies, leave enough time to react. Otherwise a
    // borderline pop and boost can flash the skip cue for just one frame.
    if(a.transfer?.steps===1 && a.t>.08 && remaining>=2.65)a.skipReady=true;
    // Bring the board off the vertical wall, make the turn in midair,
    // and align its edge for the return in the last fraction of a second.
    const landingSide=a.approach?0:a.transfer?-dir:dir;
    // A fresh cut back at the receiving lip can catch an edge. Holding
    // the transfer key, aiming for a rail and pumping the next wall are safe.
    const steerKey=Number(!!k.right)-Number(!!k.left);
    if(remaining<.55 && landingSide && steerKey===landingSide && steerKey!==a.lastSteer)a.cut=true;
    if(remaining>.55 || steerKey!==landingSide)a.cut=false;
    a.lastSteer=steerKey;
    r.yaw=damp(r.yaw,a.cut?landingSide*1.08:0,a.cut?6.5:12,dt);
    const flatness=ease(clamp(Math.min(a.t,remaining)/.36,0,1));
    const takeoffSide=a.entry?0:dir;
    this.angle=(a.t<remaining?takeoffSide:landingSide)*top*(1-flatness);
    // A last-second boost can interrupt an almost vertical landing.
    // Unwind the bank over the new ascent instead of snapping level.
    if(a.recoveryAngle)this.angle+=a.recoveryAngle*(1-ease(clamp((a.t-a.kickTime)/.36,0,1)));
    const steer=a.transfer ? .58+Math.min(.36,Math.abs(r.vx)/80) : .75*clamp(r.vh/7,-1,1);
    r.turn=damp(r.turn,dir*steer,11,dt);
    updateTricks(r,k,dt);
    if(r.vh>0 || r.h>radius)return;
    // Resolve the exact contact speed at lip height. A rail drop or
    // boost can return with different energy from the first takeoff.
    const incoming=Math.sqrt(Math.max(0,r.vh*r.vh+2*g*(r.h-radius)));
    r.h=radius;
    if(a.approach){this.catchRail(r);return}
    if(a.transfer){
      this.lane=a.transfer.to;
      this.q=landingSide*arc;
      r.x=a.transfer.target;
      r.vx=0;
    }
    this.angle=landingSide*top;
    this.height=0;
    this.lastPeak=this.peak;
    this.hits++;
    r.land();
    this.direction=-landingSide;
    this.pumped=false;
    this.pop=0;
    if(r.balance)this.target=Math.max(2.2,this.target-2*Math.abs(r.balance.angle));
    this.speed=incoming*(r.crash?.34:r.balance?.88:1);
    this.energy=this.speed*this.speed/(2*g);
    r.vh=-this.speed;
  }
  link(r,a,clean,style,carry) {
    if(a.combo) {
      this.streak=this.lastDirection===-a.wall?this.streak+1:1;
      this.moves+=a.combo;
      this.bestMoves=Math.max(this.bestMoves,this.moves);
      this.bestWalls=Math.max(this.bestWalls,this.streak);
    } else if(!carry) {
      this.streak=this.moves=this.points=0;
      r.chain=r.combo=0;
    }
    this.lastDirection=a.transfer?-a.wall:a.wall;
    let transferBonus=0, complete=false;
    if(a.entry){
      this.railDistance+=a.entry.distance;
      this.railPops+=a.entry.gold;
      this.hops+=a.entry.rails-1;
      this.longestLine=Math.max(this.longestLine,a.entry.rails);
      r.stats.rails+=a.entry.rails;
    }
    if(a.transfer){
      this.transfers++;
      const double=a.transfer.steps===2;
      if(double)this.doubles++;
      const fresh=!this.visited.has(this.lane);
      this.visited.add(this.lane);
      complete=fresh && this.visited.size===this.centers.length;
      transferBonus=(double?2100:660)+(fresh?500:0)+(complete?4500:0);
    }
    // Recover vertical momentum on the return. Air boosts add a little
    // permanent lift too. Skill takes the player higher than coasting.
    this.addEnergy(.55+(a.transfer?1.1:0)+(a.combo?1.45:0)+(clean && style ? .85 : 0)+(a.boosted ? .9 : 0));
    const above=Math.round(this.peak*10)/10;
    return {
      count:this.streak, moves:this.moves, above, transfer:a.transfer, complete, rail:a.entry,
      perfect:a.perfect,pumped:a.pumped,side:a.wall,
      scale:1+(a.pumped ? .14 : 0)+(a.perfect ? .16 : 0),
      bonus:Math.round(transferBonus+above*12+(a.perfect?340:a.pop?90:0)+(a.pumped?140:0)+(a.alley?330:0))
    };
  }
  step(r,k,dt) {
    if(this.done)return;
    if(r.rail)this.onRail(r,k,dt);
    else if(r.air)this.inAir(r,k,dt,GRAVITY);
    else this.onSnow(r,k,dt,GRAVITY);
  }
}
