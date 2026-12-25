import { takeoff, trickScore, trickKeys, specialMap, updateTricks, comboParts, moveName, grindState, updateGrind, transferGrind } from './tricks.js';
import { Halfpipe } from './pipe.js';
import { coastToRail, ENTRY_SPEED } from './gap-rails.js';
import { clamp, damp, APRON, rampHeight, railHeight, PIPE, GRAVITY } from './course.js';

const CHAIN_TIME = 5.8;
export const RUSH_TIME = 6;
export const FIXED = 1 / 120;
// The simulation owns no DOM, graphics, audio or timer state. It accepts held
// inputs and buffered taps, and publishes events exactly once per action.
export class Ride {
  constructor(course, emit = () => {}) {
    this.course = course;
    this.pipe=course.pipe ? new Halfpipe(course) : null;
    this.emit = emit;
    this.time = 0;
    this.x = this.s = this.h = this.vx = this.vh = 0;
    this.speed = 11;
    this.steer = this.tuck = this.brake = this.turn = this.pump = 0;
    this.airScale=1;
    this.tour=0;
    this.squat=0;
    this.rebound=0;
    this.air = this.grind = this.rail = this.ramp = null;
    this.crash = this.shield = this.impact = this.boost = 0;
    this.energy = this.rush = this.combo = this.chain = this.score = 0;
    this.stats = { best: 0, jumps: 0, tricks: 0, spins: 0, flips: 0, grabs: 0, airTime: 0, rails: 0, railTricks: 0, rings: 0, bolts: 0, crashes: 0, specials: 0, rushes: 0, bestName: '', bestMove: 0, bestList: [], combo: 0, boosts: 0, topSpeed: 0 };
    this.finished = false;
    this.tail = 0;
    this.taps = Object.fromEntries(['jump',...trickKeys].map(key=>[key,0]));
    this.collected = new Set();
    this.first = 0;
    this.bankLock = 0;
    this.lastName = '';
    this.stale = 0;
    this.spent = Object.fromEntries(trickKeys.map(key=>[key,false]));
    this.lastBolt = -50;
    this.boltStreak = 0;
  }
  press(key) {
    if(key==='grind') {
      if(this.pipe?.multi)this.pipe.requestRail(this);
      return;
    }
    if(key==='jump' && this.air?.approach) {
      if(!this.air.charged)this.emit('railCharge');
      this.air.charged=true;
      return;
    }
    if(this.pipe && (key==='left'||key==='right'))this.pipe.steer(this,key==='left'?-1:1);
    if (key in this.spent) this.spent[key]=false;
    if (key==='jump' && this.air && (this.air.boosted || this.remainingAir<.065)) return;
    if (this.air && (specialMap[key] || key==='wild')) {
      if(this.air.queue.length<4) this.air.queue.push(key);
    } else if (key in this.taps) {
      const queued = this.air && ['front','flip','spin'].includes(key);
      // A one-key tap on the painted part of the wall should make it to
      // takeoff, even when approaching slowly on the first crossing.
      const onLip=this.pipe && !this.air && !this.rail && this.pipe.sweetSpot;
      this.taps[key]=key==='jump' ? .16 : onLip ? 1.45 : queued ? .83 : .37;
    }
  }
  get velocity() {
    const across=this.pipe?(this.air||this.rail?Math.hypot(this.vh,this.vx):this.pipe.speed):0;
    return Math.round(Math.hypot(across,this.speed)*3.6);
  }
  get timer() { return this.chain / CHAIN_TIME; }
  get multiplier() { return Math.max(1, this.combo) * (this.rush ? 2 : 1); }
  get remainingAir() {
    // Every pipe landing is on a lip, even while flying above a gap or
    // skipping a whole pipe. The snow directly below can be 18 m lower.
    const floor=this.pipe?PIPE.radius:this.course.bank(this.x,this.s);
    // A low rail pop can start below the lip. Use the descending root.
    const dist=this.pipe?this.h-floor:Math.max(0,this.h-floor);
    return (this.vh+Math.sqrt(Math.max(0,this.vh*this.vh+2*GRAVITY*dist)))/GRAVITY;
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
      this.combo = Math.min(this.pipe?10:5, this.combo + 1);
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
    this.rail = this.grind = this.ramp = null;
    this.air = takeoff(kind,pop);
    // Carry speed off the lip, including a little extra lift after a tuck.
    const natural = kind==='ramp'||kind==='mega'||kind==='xl';
    if(natural) impulse += clamp((this.speed-this.course.speed)*.135,-.82,1.08);
    this.air.velocity=impulse;
    this.vh = impulse;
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
    const ceiling=this.pipe?PIPE.radius+PIPE.boostedMax:a.kind==='xl'?21:14.8;
    const cap=Math.sqrt(Math.max(0,2*GRAVITY*(ceiling-this.h)));
    this.vh=Math.max(this.vh,Math.min(cap,Math.max(8.9,this.vh+5.6)));
    this.stats.boosts++;
    this.emit('airBoost');
  }
  countTricks(a) {
    this.stats.spins+=a.spin.count;
    this.stats.flips+=a.flip.count;
    this.stats.grabs+=a.grabs.length;
    this.stats.specials+=a.tricks.length;
  }
  land() {
    const a = this.air;
    const spin = a.spin.count, flip = a.flip.count;
    const n=a.combo;
    const parts=comboParts(a);
    const fullName=parts.join(' + ');
    const name=moveName(a);
    this.countTricks(a);
    this.stats.railTricks+=a.entry?.railMoves??a.entry?.count??0;
    this.stats.tricks+=n;
    this.stats.combo=Math.max(this.stats.combo,n);
    const clean = Math.abs(this.vx)<4.5 && !a.flip.duration && !a.spin.duration && !a.special;
    const style = n>0 && fullName!==this.lastName;
    const wall=this.pipe?.link(this,a,clean,style);
    // In the pipe a held trick can continue from one wall to the next.
    // Other trails require releasing a key to start another jump.
    if(!wall) {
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
    const base = Math.round(scale *
      (a.t*62 + (wall?wall.bonus:a.pop?140:0) + (a.hoop?350:0) + trickScore(a)) *
      (style?1.28:1-this.stale*.17) * (clean?1.13:1));
    this.rebound=wall ? .42 : clamp(-this.vh*.082,.15,1.22);
    this.vx*=clean?.82:.66;
    if(clean && n>0) this.pump=Math.min(3.1,1.2+n*.31);
    this.impact = clamp(-this.vh * .07, .3, 1);
    this.vh = 0;
    this.air = null;
    this.emit('land', { clean, big: a.t > 1.4 });
    if (wall || n || a.pop || a.kind === 'ramp' || a.kind === 'mega' || a.kind === 'xl' || a.hoop) {
      this.award(name, base, { parts, moves:n, style, clean, wall, plain:!n && (!!wall||(!a.hoop && !a.pop)), ring: a.hoop, time: a.t+(a.entry?.airTime||0), pop: a.pop });
      this.gain(scale * (.035 + Math.min(4,n) * .043 + (style ? .04 : 0) + (a.hoop ? .05 : 0)));
      this.lastName = fullName;
    }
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
    this.launch('rail',(pop?10.4:6)+lift,pop);
    transferGrind(this.air,grind);
  }
  slam(o) {
    this.crash = .72;
    this.shield = 2;
    this.grind = this.rail = this.ramp = this.air = null;
    this.speed = 6;
    this.vh = 0;
    this.vx = (this.x > o.x ? 1 : -1) * 5;
    this.combo = this.chain = this.boost = 0;
    this.energy *= .6;
    this.stats.crashes++;
    this.emit('crash');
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
      if (this.air) this.air.hoop = true;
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
    const realDt=dt;
    this.time+=realDt;
    for(const key of trickKeys)if(!k[key])this.spent[key]=false;
    if(this.air && this.taps.jump)this.airBoost();
    // Brief hang time near the apex lets the rider put moves together.
    // Travel and gravity use the same clock so the landing point is stable.
    const peak=this.air ? 1-clamp(Math.abs(this.vh)/14,0,1) : 0;
    const focus=this.pipe ? .42 : this.air?.kind==='xl' ? .5 : .37;
    this.airScale=1-focus*peak;
    dt*=this.airScale;
    this.pump*=Math.exp(-dt*1.42);
    this.rebound-= (this.squat*12+this.rebound*8)*dt;
    this.squat+=this.rebound*dt*11;
    // A big pipe air can be longer than the entire Rush timer. A player
    // who takes off in Rush locks in double points all the way to landing.
    const locked=this.pipe && (this.air||this.rail) && this.rush>0;
    this.rush=Math.max(locked ? .01 : 0,this.rush-dt);
    for (const key of ['boost','impact','bankLock','crash','shield']) this[key] = Math.max(0, this[key] - dt);
    if (!this.pipe && !this.air && !this.rail) {
      this.chain = Math.max(0, this.chain - dt);
      if (!this.chain) this.combo = 0;
    }
    const raw = this.crash ? 0 : Number(!!k.right) - Number(!!k.left);
    const direction = this.bankLock > 0 ? -Math.sign(this.x) * .78 : raw;
    this.steer = damp(this.steer, direction, 16, dt);
    this.tuck = damp(this.tuck, k.up && !this.crash ? 1 : 0, 10, dt);
    this.brake = damp(this.brake, k.down && !this.crash ? 1 : 0, 10, dt);
    const grade=(c.slope(this.s-1)-c.slope(this.s+1))*.5;
    const carve=Math.abs(this.turn)*1.45;
    const aim=this.pipe ? c.speed+this.tuck*2.5-this.brake*4+(this.rush?2:0) : c.speed+this.tuck*4-this.brake*10+(this.rush?6:this.boost?5:0)+
      (grade-.218)*10+this.pump-carve;
    this.speed=this.rail?.bridge ? ENTRY_SPEED : damp(this.speed,this.crash?7:aim,this.air?.28:this.rush||this.boost||k.down?3.5:1.3,dt);
    this.stats.topSpeed = Math.max(this.velocity,this.stats.topSpeed);

    const prevS = this.s;
    if(this.air?.approach)coastToRail(this,this.air.approach,dt);
    else if(this.rail?.bridge)this.s=Math.min(this.rail.s+this.rail.len,this.s+this.speed*dt);
    else this.s+=this.speed*dt;
    this.score += (this.s - prevS) * 1.5;
    if(this.pipe)this.pipe.step(this,k,dt,realDt,GRAVITY);
    else this.park(k,dt,realDt,prevS,direction,raw);
    for (const key in this.taps) this.taps[key] = Math.max(0, this.taps[key] - dt);
    if (this.pipe?this.pipe.done:this.s>=c.length) {
      if (this.air) this.land();
      this.finished = true;
      this.score = Math.round(this.score);
      this.emit('finish');
    }
  }
  park(k,dt,realDt,prevS,direction,raw) {
    const c=this.course;
    if (this.rail) {
      this.x = damp(this.x, this.rail.x, 23, dt);
      this.vx = 0;
      this.h = Math.min(this.h + 17*dt, railHeight(this.rail, this.s));
      updateGrind(this,k,realDt);
      if (this.taps.jump || this.s > this.rail.s + this.rail.len) this.exitRail(!!this.taps.jump);
    } else {
      const strafe = this.air ? 8.5 : 12.3;
      // Float sideways in the air, then set the edge quickly on the snow.
      this.vx = damp(this.vx, direction * strafe, this.air ? (direction?4.1:2.85) : raw ? 10 : 11.5, dt);
      this.x = clamp(this.x + this.vx * dt, -c.half, c.half);
    }
    this.turn = damp(this.turn, this.vx / 12.3, 12, dt);

    // Test only the nearby, longitudinally sorted features.
    const objects = c.objects;
    while (objects[this.first]?.s < this.s - 32) this.first++;
    let ramp = null, ground = c.bank(this.x,this.s);
    for (let i = this.first; i < objects.length; i++) {
      const o = objects[i];
      const ds = o.s - this.s, dx = Math.abs(o.x - this.x);
      if (ds > 25) break;
      if (this.collected.has(o.key) || this.crash) continue;
      if (o.type === 'ramp' && !this.rail && dx <= o.w / 2 + APRON && ds <= o.len && prevS <= o.s) {
        ramp = o;
        const height = rampHeight(o,this.s,this.x);
        if (ds <= 0 && height>.2 && (!this.air || this.h <= height + .16)) {
          if (this.air) this.land();
          this.h = height;
          const pop = this.ramp?.pop || this.taps.jump > 0;
          const lip = Math.min(1,.38 + height/o.height*.7);
          this.launch(o.xl ? 'xl' : o.mega ? 'mega' : 'ramp', (o.xl ? 17.25 : o.mega ? 13.3 : 10.8)*lip + (pop ? 1.65 : 0), pop);
          ramp = null;
        } else if(ds>0) {
          ground = Math.max(ground, height);
        }
      } else if (o.type === 'rail' && !this.rail && dx < 1.5 && ds < 3.6 && ds > -o.len + 2 &&
                 (ds>-.68 || (this.air && this.h>=railHeight(o,this.s)-.23)) &&
                 this.h <= railHeight(o, this.s) + .18 && this.vh <= 0) {
        if (this.air) this.land();
        this.rail = o;
        this.grind = grindState();
        this.ramp = null;
        this.h = Math.min(this.h+17*dt,railHeight(o,this.s));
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
      }
    }
    if (this.air) {
      this.vh -= GRAVITY * dt;
      this.h += this.vh * dt;
      updateTricks(this,k,realDt);
      if (this.h <= ground) {
        this.land();
        this.h = ground;
      }
    }
    if (!this.air && !this.rail) {
      if (this.h > ground + .28 && !this.crash) {
        this.launch('bank', 4.9);
      } else {
        this.h = this.crash ? Math.max(ground,this.h-12*dt) : ground;
        if (ramp && !this.crash) {
          if (this.ramp?.id !== ramp.key) this.ramp = { id: ramp.key, pop: false };
          if (this.taps.jump) this.ramp.pop = true;
          this.taps.jump = 0;
        } else {
          this.ramp = null;
          if (Math.abs(this.x) >= c.half - .05 && !this.crash) {
            this.vx = -Math.sign(this.x) * 10.8;
            this.bankLock = .77;
            this.launch('bank', 9.7);
          } else if (this.taps.jump && !this.crash) {
            this.launch('ollie', 8.3);
          }
        }
      }
    }
  }
}
