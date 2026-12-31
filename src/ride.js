import { takeoff, trickScore, trickKeys, specialMap, updateTricks, comboParts, moveName, grindState, updateGrind, transferGrind } from './tricks.js';
import { catchStunt, rideStunt, launchGap } from './stunts.js';
import { absorb, bankAir, carve, clearEdges, contact, loadPop, ollie, recover, rideSurface, takeRamp } from './board.js';
import { jumps } from './regions.js';
import { overVent, crossObstacle, signature } from './obstacles.js';
import { fly, startFlight } from './flight.js';
import { assess, balanceStep, countersteer, savedFlight, STRAIGHT } from './balance.js';
import { Halfpipe } from './pipe.js';
import { newRun, linkLanding, advancePark } from './endless.js';
import { closePot, settleChallenge } from './double.js';
import { levels, timed, stomp, trickInput, resetApproach, failed, BONUS } from './landing.js';
import { startFall, stepFall } from './ragdoll.js';
import { DIAMOND_RANGE, progress } from './mega.js';
import { coastToRail } from './gap-rails.js';
import { clamp, damp, rampContact, railHeight, railContact, PIPE, GRAVITY } from './course.js';

const CHAIN_TIME = 5.8;
export const RUSH_TIME = 6;
export const BANK_MAX = 8;
export { FIXED } from './course.js';
// The simulation owns no DOM, graphics, audio or timer state. It accepts held
// inputs and buffered taps, and publishes events exactly once per action.
export class Ride {
  constructor(course, emit = () => {}, difficulty='chill') {
    this.course = course;
    this.difficulty=levels.includes(difficulty)?difficulty:'chill';
    this.pipe=course.pipe ? new Halfpipe(course) : null;
    this.flow=course.city?newRun():null;
    this.emit = emit;
    this.time = 0;
    this.x = this.s = this.h = this.vx = this.vh = 0;
    this.speed = this.boardSpeed = 11;
    this.steer = this.tuck = this.brake = this.turn = this.pump = 0;
    this.tour=0;
    clearEdges(this);
    this.squat=0;
    this.rebound=0;
    this.air = this.grind = this.rail = this.ramp = null;
    this.crash = this.shield = this.impact = this.boost = 0;
    this.fall=null;
    this.balance=null;
    this.fallReason='';
    this.energy = this.rush = this.combo = this.chain = this.score = 0;
    this.stats = { best: 0, jumps: 0, tricks: 0, spins: 0, flips: 0, grabs: 0, airTime: 0, rails: 0, railTricks: 0, rings: 0, bolts: 0, crashes: 0, saves:0, perfectLandings:0, specials: 0, rushes: 0, bestName: '', bestMove: 0, bestList: [], combo: 0, boosts: 0, topSpeed: 0 };
    this.parkStats=course.megaPark?{loops:0,spirals:0,gold:0,gaps:0,perfect:0}:null;
    this.finished = false;
    this.tail = 0;
    this.taps = Object.fromEntries(['jump',...trickKeys].map(key=>[key,0]));
    this.collected = new Set();
    this.first = 0;
    this.bankLock = 0;
    this.bank={pool:0,links:0,queued:false,best:0,total:0,count:0};
    this.lastName = '';
    this.stale = 0;
    this.spent = Object.fromEntries(trickKeys.map(key=>[key,false]));
    this.lastBolt = -50;
    this.boltStreak = 0;
  }
  get endless() {return !!this.flow || !!this.pipe?.endless}
  get bankMultiplier() {return Math.min(BANK_MAX,this.bank.links)}
  get atStake() {return this.bank.pool*this.bankMultiplier+(this.flow?.pot||0)}
  // Standard trick points always count. The bonus alone rides on the
  // next landing. Its multiplier applies to the entire accumulated pool.
  settleBank(reason='manual') {
    const b=this.bank,pts=this.atStake,links=b.links;
    closePot(this,reason==='miss');
    b.pool=b.links=0;
    b.queued=false;
    if(!pts)return;
    if(reason==='miss')this.emit('bankLost',{pts,links});
    else {
      this.score+=pts;
      b.total+=pts;
      b.best=Math.max(b.best,pts);
      b.count++;
      this.emit('banked',{pts,links,reason});
    }
  }
  press(key,held) {
    if(this.finished || this.crash)return;
    if(this.balance && (key==='left'||key==='right')){
      countersteer(this.balance,key==='left'?-1:1);
      return;
    }
    if(this.air && timed(this)) {
      if(key==='down')stomp(this,trickKeys.some(id=>held?.[id]));
      if(trickKeys.includes(key))trickInput(this.air,this.remainingAir);
    }
    if(key==='bank'){
      // Take the last completed Double or Nothing prize before committing
      // to the next touchdown. Never pay for a trick still in flight.
      if(this.flow?.pot)this.settleBank();
      else if(this.air || this.rail || this.balance)this.bank.queued=!this.bank.queued;
      else this.settleBank();
      return;
    }
    if(key==='grind') {
      if(this.pipe?.multi)this.pipe.requestRail(this);
      else if(this.flow)this.flow.armed=!this.flow.armed;
      return;
    }
    // Snapshot the modifier now. A quick release can arrive before the
    // next simulation step, particularly at a low display frame rate.
    if(key==='jump' && this.rail?.bridge)this.grind.hopOnJump=held && !!held.grind;
    if(key==='jump' && this.air?.approach) {
      if(!this.air.charged)this.emit('railCharge');
      this.air.charged=true;
      return;
    }
    if(this.pipe && (key==='left'||key==='right'))this.pipe.steer(this,key==='left'?-1:1);
    if (key in this.spent) this.spent[key]=false;
    if (key==='jump' && this.air && (this.air.boosted || this.remainingAir<.065)) return;
    if (this.air && (specialMap[key] || key==='wild')) {
      if(this.difficulty==='pro' && this.air.special)return;
      if(this.air.queue.length<(timed(this)?1:4)) this.air.queue.push(key);
    } else if (key in this.taps) {
      const queued = this.air && ['front','flip','spin'].includes(key);
      // A one-key tap on the painted part of the wall should make it to
      // takeoff, even when approaching slowly on the first crossing.
      const onLip=this.pipe && !this.air && !this.rail && this.pipe.sweetSpot;
      this.taps[key]=key==='jump' ? .16 : onLip ? 1.45 : queued ? (this.difficulty==='pro'?.12:.83) : .37;
    }
  }
  gradeAt(s) {
    const c=this.course;
    return .5*(c.slope(s+1)-c.slope(s-1));
  }
  get velocity() {return Math.round(this.boardSpeed*3.6)}
  get timer() { return this.chain / CHAIN_TIME; }
  get multiplier() { return Math.max(1, this.combo) * (this.rush ? 2 : 1); }
  get remainingAir() {
    if(!this.pipe)return this.h<=0 && this.vh<=0?0:this.air?.remaining??0;
    // A transfer and a rail approach return to the lip, even when the
    // snow is far below. A low rail pop can start below that lip.
    const d=this.h-PIPE.radius;
    return (this.vh+Math.sqrt(Math.max(0,this.vh*this.vh+2*GRAVITY*d)))/GRAVITY;
  }
  gain(amount) {
    if (this.rush > 0 || this.finished) return;
    this.energy = Math.min(1, this.energy + amount);
    if (this.energy >= 1) {
      this.rush = RUSH_TIME;
      this.stats.rushes++;
      this.energy = 0;
      this.emit('rush');
    }
  }
  award(name, base, more = {}) {
    if (!more.plain) {
      this.combo = Math.min(this.pipe||this.flow?10:5, this.combo + 1);
      this.chain = CHAIN_TIME;
    }
    this.stats.best = Math.max(this.stats.best, this.combo);
    const pts = Math.round(base * this.multiplier);
    this.score += pts;
    if(more.wall && more.moves) {
      this.pipe.points+=pts;
      this.pipe.bestPoints=Math.max(this.pipe.bestPoints,this.pipe.points);
    }
    if (pts > this.stats.bestMove) {
      this.stats.bestMove = pts;
      this.stats.bestName = name;
      this.stats.bestList = more.parts || [name];
    }
    this.emit('score', { name, pts, multiplier: this.multiplier, ...more });
    if(more.wall && more.moves) {
      const n=more.wall.count;
      if(n===3 || n%5===0 || n===this.pipe.walls)this.emit('linked',more.wall);
    }
  }
  launch(kind, impulse, pop = false, railPop=null) {
    // A receiving ramp can run out under a skid. Leaving the snow
    // unloads the edge before a new flight owns the board.
    if(this.balance)this.saveSlide();
    this.rail = this.grind = this.ramp = null;
    this.air = takeoff(kind,pop);
    resetApproach(this.air);
    this.air.velocity=impulse;
    this.vh = impulse;
    if(!this.pipe){
      this.across=this.along=0;
      startFlight(this);
    }
    this.taps.jump = 0;
    this.impact = 0;
    if(railPop)this.emit('railPop',railPop);
    else {
      this.stats.jumps++;
      this.emit('jump', { kind, pop });
    }
  }
  airBoost() {
    const a=this.air;
    if(!a || a.approach || a.boosted || a.t<.1 || this.remainingAir<.065) return;
    a.boosted=true;
    a.kickTime=a.t;
    if(this.pipe && this.vh<0)a.recoveryAngle=this.pipe.angle;
    this.taps.jump=0;
    // An arcade double jump conserves sideways momentum. The cap prevents
    // an early second tap from carrying the rider off the top of the screen.
    const eruption=overVent(this);
    const ceiling=eruption?64:a.gap?.jump?.id==='lava'?60:this.pipe?PIPE.radius+PIPE.boostedMax:a.gap?47:a.kind==='xl'?21:14.8;
    const cap=Math.sqrt(Math.max(0,2*GRAVITY*(ceiling-this.h)));
    const before=this.vh;
    this.vh=Math.max(this.vh,Math.min(cap,Math.max(eruption?16:7.35,this.vh+4.25)));
    if(eruption)signature(this);
    if(this.vh>before){
      resetApproach(a);
      if(!this.pipe)startFlight(this);
    }
    this.stats.boosts++;
    this.emit('airBoost');
  }
  countTricks(a) {
    this.stats.spins+=a.spin.count;
    this.stats.flips+=a.flip.count;
    this.stats.grabs+=a.grabs.length;
    this.stats.specials+=a.tricks.length;
  }
  land(feature=null) {
    const a = this.air;
    const n=a.combo;
    // A bank can meet the apron of a side kicker almost immediately.
    // There is no playable trick window on that little step in the snow.
    if(this.flow && !n && !a.pop && a.t<.48 && !this.pipe && !a.gap){
      this.air=null;
      this.vh=0;
      return;
    }
    const hit=contact(this,feature);
    if(!this.pipe)a.normal=hit.normal;
    const result=assess(this,hit,feature);
    if(failed(result)){
      this.wipeout(result);
      return;
    }
    const clean=result!=='skid' && Math.abs(hit.angle)<STRAIGHT && !a.flip.duration && !a.spin.duration && !a.special;
    const perfect=result==='perfect';
    absorb(this,hit,clean,perfect);
    this.vh=0;
    this.air=null;
    this.emit('land',{clean,perfect,sliding:!!this.balance,impact:this.impact,normal:hit.normal});
    if(this.balance){
      this.yaw=(this.pipe?0:Math.atan2(this.vx,this.speed))+this.balance.angle;
      this.emit('skid');
      return;
    }
    this.scoreLanding(a,clean,perfect);
  }
  saveSlide() {
    const b=this.balance;
    this.balance=null;
    this.yaw=this.pipe?0:Math.atan2(this.vx,this.speed);
    this.stats.saves++;
    const angle=Math.round(b.start*180/Math.PI);
    this.scoreLanding(savedFlight(b),false,false,angle);
    this.emit('save',{angle,corrected:b.corrected});
  }
  scoreLanding(a,clean,perfect,saved=0) {
    const spin=a.spin.count,flip=a.flip.count,n=a.combo;
    if(perfect)this.stats.perfectLandings++;
    const parts=comboParts(a);
    const fullName=parts.join(' + ');
    const name=moveName(a);
    this.countTricks(a);
    this.stats.railTricks+=a.entry?.railMoves??a.entry?.count??0;
    this.stats.tricks+=n;
    this.stats.combo=Math.max(this.stats.combo,n);
    const style = n>0 && fullName!==this.lastName;
    if(a.entry?.stunt){
      this.stats.rails++;
      if(a.entry.stunt.secret){
        this.flow.secrets++;
        this.flow.discovered|=1<<a.entry.stunt.route;
        if(a.entry.shortcut)this.flow.shortcuts++;
      }else this.parkStats[a.entry.stunt.loop?'loops':'spirals']++;
      if(a.entry.sweet)this.parkStats.gold++;
    }
    if(a.gap){
      this.parkStats.gaps++;
      if(a.gap.jump?.grind)this.stats.rails++;
      if(a.signature){
        this.flow.signatures++;
        this.flow.mastered|=1<<jumps.indexOf(a.gap.jump);
      }
      if(a.rings===3)this.parkStats.perfect++;
    }
    // A recovered jump carries a live combo even with no new trick.
    // Only an actual move adds to its length or grows the bank.
    const carry=!!saved && !n;
    const wall=this.pipe?.link(this,a,clean,style,carry);
    if(this.flow)linkLanding(this,a,carry);
    // In the pipes and Mega Park held tricks carry across landings.
    // Other trails require releasing a key to start another jump.
    if(!wall && !this.parkStats) {
      if(spin)this.spent.spin=true;
      if(flip)this.spent.flip=this.spent.front=true;
      if(a.grip)this.spent.grab=true;
      if(a.tricks.length) {
        this.spent.wild=true;
        for(const move of a.tricks)this.spent[move.id]=true;
      }
    }
    this.stale = n && !style ? Math.min(3,this.stale+1) : 0;
    const scale = wall?wall.scale:a.kind==='ollie'?.36:a.kind==='bank'?.78:1;
    const ringBonus=a.gap?a.rings*350+(a.rings===3?1250:0):a.hoop?350:0;
    const base = Math.round(scale *
      (a.t*62 + (wall?wall.bonus:a.pop?140:0) + ringBonus + trickScore(a)) *
      (style?1.28:1-this.stale*.17) * (clean?1.13:1) * (perfect?1+BONUS:1));
    if(clean && n>0) this.pump=Math.min(3.1,1.2+n*.31);
    if (wall || n || a.pop || a.kind === 'ramp' || a.kind === 'mega' || a.kind === 'xl' || a.hoop) {
      this.award(name, base, { parts, moves:n, style, clean, perfect, saved, wall, plain:carry || !n && (!!this.flow||!!wall||(!a.hoop && !a.pop)), ring: a.hoop, gap:a.gap, rings:a.rings, stunt:a.entry?.stunt, signature:a.signature, gold:a.entry?.sweet, time: a.t+(a.entry?.airTime||0), pop: a.pop });
      this.gain(scale * (.035 + Math.min(4,n) * .043 + (style ? .04 : 0) + (a.hoop ? .05 : 0)));
      this.lastName = fullName;
    }
    if(this.flow)settleChallenge(this,a);
    if(n>0){
      // Calculate the stake before Rush and the normal score multiplier.
      this.bank.pool+=Math.round(base/BANK_MAX);
      this.bank.links++;
      if(this.bank.queued)this.settleBank('landing');
    } else if(carry){
      if(this.bank.queued)this.settleBank('landing');
    } else this.settleBank('miss');
  }
  exitRail(pop) {
    const rail = this.rail, grind=this.grind;
    this.award(rail.curve ? 'Rainbow slide' : 'Boardslide', 155 + 24 * (this.s - rail.s));
    this.gain(.2);
    this.stats.rails++;
    // The rail carries vertical speed too. Pop on the uphill half of a
    // rainbow rail for a little more lift than on its downhill half.
    const slope=(railHeight(rail,this.s+.15)-railHeight(rail,this.s-.15))/.3;
    const lift=pop?clamp(this.speed*slope*.42,-1.2,1.45):0;
    this.launch('rail',(pop?7.9:4.5)+lift,pop);
    transferGrind(this.air,grind);
  }
  slam(o) {
    this.wipeout('obstacle',o);
  }
  wipeout(reason,obstacle=null) {
    const p=this.pipe;
    const lost=this.flow?.moves||p?.moves||this.combo;
    const rail=!!this.air?.approach;
    const bonus=this.atStake;
    const b=reason==='edge'?this.balance:null;
    const angle=reason==='edge'?(b?.angle??this.air?.catchAngle??0):0;
    const fall=startFall(this,obstacle,angle);
    this.balance=null;
    clearEdges(this);
    this.settleBank('miss');
    if(this.flow){
      this.flow.moves=0;
      this.flow.armed=false;
      this.flow.next=null;
      if(p)this.flow.walls++;
    }
    if(p){
      p.moves=p.points=p.streak=p.buffered=p.pop=0;
      p.pumped=p.armed=p.autoRail=false;
      p.target=3.5;
    }
    this.fallReason=reason;
    this.shield = fall.duration+.75;
    this.grind = this.rail = this.ramp = this.air = null;
    this.pump=this.rush=this.combo=this.chain=this.boost=0;
    this.bankLock=0;
    for(const key in this.taps)this.taps[key]=0;
    this.energy *= .6;
    this.stats.crashes++;
    fall.info={reason,lost,rail,bonus,angle:Math.round((b?.start??Math.abs(angle))*180/Math.PI),
      recover:b?b.needsTap?-b.side:0:null,severity:fall.severity,duration:fall.duration,detached:!!fall.loose};
    this.emit('crash',fall.info);
  }
  pickup(o) {
    this.collected.add(o.key);
    if (o.type === 'bolt') {
      this.boltStreak = this.time - this.lastBolt < .62 ? this.boltStreak + 1 : 0;
      this.lastBolt = this.time;
      this.stats.bolts++;
      this.score += 65 * this.multiplier;
      this.emit('bolt', { seq: this.boltStreak % 6, object: o, pts: 65 * this.multiplier });
      this.gain(.047);
    } else if (o.type === 'hoop') {
      if (this.air) {
        this.air.hoop = true;
        if(this.air.gap)this.air.rings++;
      }
      this.stats.rings++;
      this.emit('hoop', { object:o });
      this.gain(.1);
    } else if (o.type === 'boost') {
      this.boost = 2.8;
      this.score += 120 * this.multiplier;
      this.emit('boost');
      this.gain(.13);
    }
  }
  step(dt, k = {}) {
    if (this.finished) {
      // Short, unscored runout past the finish line.
      if (this.tail > 2) return;
      this.tail += dt;
      this.s += this.speed * dt;
      this.speed = damp(this.speed, 0, 1.7, dt);
      this.vx = damp(this.vx,0,7,dt);
      if(this.pipe){
        this.pipe.speed=Math.abs(this.vx);
        this.turn=damp(this.turn,0,7,dt);
        this.pipe.angle=damp(this.pipe.angle,0,7,dt);
        this.pipe.crouch=damp(this.pipe.crouch,0,7,dt);
        this.x+=this.vx*dt;
      }
      this.h = damp(this.h, this.course.bank(this.x,this.s), 7, dt);
      this.brake = damp(this.brake, 1, 7, dt);
      return;
    }
    const c = this.course;
    this.time+=dt;
    for(const key of trickKeys)if(!k[key])this.spent[key]=false;
    if(this.air && this.taps.jump)this.airBoost();
    this.pump*=Math.exp(-dt*1.42);
    recover(this,dt);
    // A big pipe air can be longer than the entire Rush timer. A player
    // who takes off in Rush locks in double points all the way to landing.
    const locked=(this.balance || (this.pipe || this.parkStats) && (this.air||this.rail)) && this.rush>0;
    this.rush=Math.max(locked ? .01 : 0,this.rush-dt);
    for (const key of ['boost','impact','bankLock','shield']) this[key] = Math.max(0, this[key] - dt);
    if (!this.flow && !this.pipe && !this.air && !this.rail && !this.balance) {
      this.chain = Math.max(0, this.chain - dt);
      if(!this.chain){
        this.combo=0;
        if(this.bank.links)this.settleBank('coast');
      }
    }
    // Gentle tilts can trim a line without committing to a transfer,
    // changing a trick's direction or countersteering a skid.
    const side = this.crash ? 0 : Number(!!k.right) - Number(!!k.left);
    const raw = this.crash ? 0 : k.axis ?? side;
    if(this.balance){
      const state=balanceStep(this.balance,side,dt);
      if(state==='saved')this.saveSlide();
      else if(state==='edge')this.wipeout('edge');
    }
    const direction = this.bankLock > 0 ? -Math.sign(this.x) : raw;
    this.steer = damp(this.steer, direction, 16, dt);
    this.tuck = damp(this.tuck, k.up && !this.crash ? 1 : 0, 10, dt);
    this.brake = damp(this.brake, k.down && !this.crash ? 1 : 0, 10, dt);
    if(!this.fall)this.advanceSpeed(k,dt,direction);
    const start=this.flow?progress(this):0;
    const prevS=this.s, prevX=c.center(this.s)+this.x, prevY=c.slope(this.s)+this.h;
    if(this.fall)stepFall(this,dt);
    else if(this.rail?.stunt)rideStunt(this,k,dt);
    else {
      if(this.air?.approach)coastToRail(this,this.air.approach,dt);
      else if(this.rail?.bridge)this.s=Math.min(this.rail.s+this.rail.len,this.s+this.speed*dt);
      else if(this.air && !this.pipe)fly(this,direction,dt);
      else this.s+=this.speed*dt;
      this.score += (this.s-prevS)*1.5;
      if(this.pipe)this.pipe.step(this,k,dt);
      else this.park(k,dt,prevS,prevX);
    }
    // Measure actual board travel, including carving, grade and vertical
    // speed. Brief smoothing removes single-step noise at the lip.
    const travel=Math.hypot(c.center(this.s)+this.x-prevX,c.slope(this.s)+this.h-prevY,this.s-prevS);
    this.boardSpeed=this.fall?.stoppedAt?0:damp(this.boardSpeed,travel/dt,16,dt);
    this.stats.topSpeed=Math.max(this.velocity,this.stats.topSpeed);
    for (const key in this.taps) this.taps[key] = Math.max(0, this.taps[key] - dt);
    if(this.flow) {
      this.flow.distance+=progress(this)-start;
      if(!this.fall && !this.balance)advancePark(this,k,dt);
    } else if (!this.fall && !this.balance && (this.pipe?this.pipe.done:this.s>=c.length && !this.air)) {
      this.settleBank('finish');
      this.finished = true;
      this.score = Math.round(this.score);
      this.emit('finish');
    }
  }
  advanceSpeed(k,dt,direction) {
    // The gap-rail and approach solvers supply their own speed.
    if(this.rail?.bridge || this.rail?.stunt || this.air?.approach)return;
    const c=this.course;
    if(this.pipe && !(this.flow&&this.pipe.ending)){
      const aim=(c.city?.speed??c.speed)+this.tuck*2.5-this.brake*4+(this.rush?2:0);
      this.speed=damp(this.speed,aim,this.air?.24:1.3,dt);
    } else if(this.air)return;
    else if(this.rail || this.pipe) {
      const aim=c.speed+this.tuck*4-this.brake*10+(this.rush?6:this.boost?5:0)+this.pump;
      this.speed+=clamp((aim-this.speed)*(this.rush||this.boost||k.down?3.3:1.18),-18,12)*dt;
    } else carve(this,direction,dt);
  }
  park(k,dt,prevS,prevX) {
    const c=this.course;
    if (this.rail) {
      this.x = damp(this.x, this.rail.x, 23, dt);
      this.vx = 0;
      this.h = Math.min(this.h + 17*dt, railHeight(this.rail, this.s));
      updateGrind(this,k,dt);
      if (this.taps.jump || this.s > this.rail.s + this.rail.len) this.exitRail(!!this.taps.jump);
    } else if(!this.air) {
      // Match the whole range of the steering cue. Full tilt or a held
      // arrow should not bounce off the side bank before the entrance.
      if(this.flow)for(const o of c.routes){
        if(o.s<prevS || o.s-this.s>DIAMOND_RANGE)continue;
        const side=o.hand;
        if(this.x*side>9 && this.vx*side>0){
          this.vx=side*Math.min(this.vx*side,Math.max(0,(13.45-this.x*side)*5));
        }
      }
      this.x = clamp(this.x + this.vx * dt, -c.half, c.half);
    }
    const turn=clamp(this.vx/13,-1,1);
    this.turn=damp(this.turn,this.air?turn:.73*turn+.27*this.edge,12,dt);

    // Test only the nearby, longitudinally sorted features.
    const objects = c.objects;
    while (objects[this.first]?.s < this.s - 32) this.first++;
    const snow=c.bank(this.x,this.s);
    let ramp=null, ground=snow;
    for (let i = this.first; i < objects.length; i++) {
      const o = objects[i];
      const ds = o.s - this.s, dx = Math.abs(o.x - this.x);
      if (ds > (c.megaPark?34:25)) break;
      if (this.collected.has(o.key)) continue;
      if(o.type==='stunt' && !this.rail && ds<=19 && prevS<=o.s){
        if(ds<=0 && (o.runIn || dx<4.5 && this.h<=.25)){
          if(o.runIn)this.s=o.s;
          catchStunt(this,o);
          return;
        }
      } else if(o.gap && o.type==='ramp' && ds<=0 && prevS<=o.s && this.air?.gap!==o.gap) {
        launchGap(this,o,this.ramp?.pop || this.taps.jump>0);
        if(this.fall)return;
        ramp=null;
      } else if (o.type==='ramp' && !this.rail && prevS<=o.s) {
        const height=rampContact(o,this.s,this.x,snow);
        if(height>ground) {
          ground=height;
          ramp=o;
        }
      } else if (o.type === 'rail' && !this.rail) {
        const height=railContact(o,this.s,this.x,this.h,this.vh);
        if(height===null)continue;
        if(this.balance)this.saveSlide();
        if (this.air) this.land(o);
        if(this.crash)return;
        clearEdges(this);
        this.rail = o;
        this.grind = grindState();
        this.ramp = null;
        this.h = Math.min(this.h+17*dt,height);
        this.collected.add(o.key);
        this.emit('rail');
      } else if (o.type === 'bolt' && dx < 1.52 && Math.abs(ds) < 1.05 && Math.abs(this.h + .95 - o.h) < 1.85) {
        this.pickup(o);
      } else if (o.type === 'hoop' && this.air && Math.abs(ds) < .72 && Math.hypot(dx,this.h+.9-o.h) < o.radius + .55) {
        this.pickup(o);
      } else if (o.type === 'boost' && ds <= 0 && ds > -o.len && dx <= o.w/2 && this.h < .5) {
        this.pickup(o);
      } else if ((o.type === 'pine' || o.type === 'log') && !this.shield && !this.rush &&
                 Math.abs(ds) < 1 && dx < o.radius && this.h < o.height) {
        this.slam(o);
        this.collected.add(o.key);
        return;
      }
    }
    // Resolve once, after checking every ramp that shares this lip.
    if(ramp && ramp.s<=this.s && !this.rail) {
      if(!this.air || this.h<=ground) {
        if(this.air)this.land(ramp);
        if(this.crash)return;
        takeRamp(this,ramp,ground);
      }
      ground=snow;
      ramp=null;
    }
    if (this.air) {
      if(this.air.gap?.jump)crossObstacle(this,prevS,prevX-c.center(prevS));
      updateTricks(this,k,dt);
      if (this.h <= ground) {
        this.h = ground;
        this.land(ramp);
        if(this.fall)return;
      }
    }
    if (!this.air && !this.rail) {
      // A jump across the finish gets its real landing window. Don't
      // let a buffered ollie start a second jump past the finish gate.
      if(this.s>=c.length && !this.flow)return;
      if(c.city && this.s>=c.pipeStart) {
        // Let the wall consume a buffered pop. Repeated ollies should
        // never be able to bypass the change to cross-pipe movement.
        this.h=ground;
        this.ramp=null;
        return;
      }
      if (this.h > ground + .28) {
        this.launch('bank', 3.7);
      } else {
        rideSurface(this,ground,ramp);
        if (ramp) {
          loadPop(this,ramp);
        } else {
          this.ramp = null;
          if(!this.bankLock && this.x*this.vx>0 && Math.abs(this.x)>=c.half-.012)bankAir(this);
          else if (!this.balance && this.taps.jump)ollie(this);
        }
      }
    }
  }
}
