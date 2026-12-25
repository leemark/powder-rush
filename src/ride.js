import { clamp, damp, ease, APRON, rampHeight, railHeight, TAU } from './course.js';

const GRAVITY = 17;
const CHAIN_TIME = 5.8;
export const RUSH_TIME = 6;
export const FIXED = 1 / 120;
const blankTurn = () => ({ count: 0, t: 0, duration: 0, angle: 0, sign: 1 });

export function moveName(trick) {
  const { spin, flip, grip, kind } = trick;
  const names = [];
  if (flip.count && spin.count) {
    names.push((flip.count > 1 ? 'Double ' : '') + 'Cork ' + (spin.count * 360));
  } else if (flip.count) {
    const prefix = ['', '', 'Double ', 'Triple '][flip.count] ?? flip.count + '× ';
    names.push(prefix + (flip.sign > 0 ? 'Backflip' : 'Frontflip'));
  } else if (spin.count) {
    names.push((spin.sign > 0 ? 'FS ' : 'BS ') + (spin.count * 360));
  }
  if (grip) names.push(grip);
  return names.join(' + ') || ({
    rail: 'Rail pop', bank: 'Wall air', mega: 'Big air', ramp: 'Air', ollie: 'Ollie'
  })[kind];
}

// The simulation owns no DOM, graphics, audio or timer state. It accepts held
// inputs and buffered taps, and publishes events exactly once per action.
export class Ride {
  constructor(course, emit = () => {}) {
    this.course = course;
    this.emit = emit;
    this.time = 0;
    this.x = this.s = this.h = this.vx = this.vh = 0;
    this.speed = 11;
    this.steer = this.tuck = this.brake = this.turn = 0;
    this.air = this.rail = this.ramp = null;
    this.crash = this.shield = this.impact = this.boost = 0;
    this.energy = this.rush = this.combo = this.chain = this.score = 0;
    this.stats = { best: 0, jumps: 0, tricks: 0, spins: 0, flips: 0, grabs: 0, airTime: 0, rails: 0, rings: 0, bolts: 0, crashes: 0, runs: 0, rushes: 0, bestName: '', bestMove: 0, topSpeed: 0 };
    this.finished = false;
    this.tail = 0;
    this.taps = { jump: 0, spin: 0, flip: 0, grab: 0 };
    this.collected = new Set();
    this.first = 0;
    this.bankLock = 0;
    this.lastName = '';
    this.stale = 0;
    this.spent = { spin:false, flip:false, grab:false };
    this.lastBolt = -50;
    this.boltStreak = 0;
  }
  press(key) {
    if (key in this.spent) this.spent[key]=false;
    if (key in this.taps) this.taps[key] = key === 'jump' ? .16 : .37;
  }
  get velocity() { return Math.round(this.speed * 3.6); }
  get timer() { return this.chain / CHAIN_TIME; }
  get multiplier() { return Math.max(1, this.combo) * (this.rush ? 2 : 1); }
  get remainingAir() {
    const dist = Math.max(0, this.h - this.course.bank(this.x, this.s));
    return (this.vh + Math.sqrt(this.vh * this.vh + 2 * GRAVITY * dist)) / GRAVITY;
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
      this.combo = Math.min(5, this.combo + 1);
      this.chain = CHAIN_TIME;
    }
    this.stats.best = Math.max(this.stats.best, this.combo);
    const pts = Math.round(base * this.multiplier);
    this.score += pts;
    if (pts > this.stats.bestMove) {
      this.stats.bestMove = pts;
      this.stats.bestName = name;
    }
    this.emit('score', { name, pts, multiplier: this.multiplier, ...more });
  }
  launch(kind, impulse, pop = false) {
    this.rail = this.ramp = null;
    this.air = { kind, pop, t: 0, spin: blankTurn(), flip: blankTurn(),
      grip: '', gripTime: 0, gripPose: 0, hoop: false, move: '' };
    this.vh = impulse;
    this.taps.jump = 0;
    this.stats.jumps++;
    this.impact = 0;
    this.emit('jump', { kind, pop });
  }
  rotate(turn, key, sign, duration, remaining, dt, held) {
    // Fit the last rotation into the hang time. A single late tap can still
    // squeak out a trick, while holding a key cannot start a doomed turn.
    if (!turn.duration && (held || this.taps[key])) {
      const minimum = this.taps[key] ? .29 : turn.count ? duration * .83 : .4;
      if (remaining > minimum + .07) {
        turn.sign = turn.count ? turn.sign : sign;
        turn.t = 0;
        turn.duration = Math.min(remaining - .065, duration);
        this.taps[key] = 0;
        this.emit('trick', key);
      }
    }
    if (!turn.duration) return;
    turn.t += dt;
    const u = Math.min(1, turn.t / turn.duration);
    turn.angle = turn.sign * (u * .65 + ease(u) * .35) * TAU;
    if (u >= 1) {
      turn.count++;
      turn.t = turn.duration = turn.angle = 0;
    }
  }
  doTricks(k, dt) {
    const a = this.air;
    a.t += dt;
    this.stats.airTime += dt;
    const left = this.remainingAir;
    this.rotate(a.spin,'spin', k.left ? -1 : 1, .62, left, dt, k.spin && !this.spent.spin);
    this.rotate(a.flip,'flip', k.down ? -1 : 1, .82, left, dt, k.flip && !this.spent.flip);
    const holding = left > .12 && (this.taps.grab > 0 || (k.grab && !this.spent.grab));
    if (holding) {
      if (!a.grip) {
        a.grip = k.left ? 'Tail grab' : k.right ? 'Nose grab' : 'Indy';
        this.emit('trick', 'grab');
      }
      a.gripTime += dt;
    }
    a.gripPose = damp(a.gripPose, holding ? 1 : 0, 15, dt);
    a.move = moveName(a);
  }
  land() {
    const a = this.air;
    const spin = a.spin.count, flip = a.flip.count;
    const n = (spin ? 1 : 0) + (flip ? 1 : 0) + (a.grip ? 1 : 0);
    const name = moveName(a);
    this.stats.spins += spin;
    this.stats.flips += flip;
    this.stats.grabs += a.grip ? 1 : 0;
    this.stats.tricks += spin + flip + (a.grip ? 1 : 0);
    const clean = Math.abs(this.vx) < 4 && !a.flip.duration && !a.spin.duration;
    const style = n > 0 && name !== this.lastName;
    // Give held keys one full jump. Avoid auto-playing the next jump if
    // someone rests a hand on the keys through an entire descent.
    if (spin) this.spent.spin = true;
    if (flip) this.spent.flip = true;
    if (a.grip) this.spent.grab = true;
    this.stale = n && !style ? Math.min(3,this.stale+1) : 0;
    const scale = a.kind === 'ollie' ? .38 : a.kind === 'bank' ? .79 : 1;
    const base = Math.round(scale *
      (a.t * 80 + (a.pop ? 100 : 0) + (a.hoop ? 350 : 0) + spin * 200 + flip * 300 +
       a.gripTime * 180 + (a.grip ? 90 : 0) + (n > 1 ? 130 * (n - 1) : 0)) *
      (style ? 1.3 : 1 - this.stale*.17) * (clean ? 1.12 : 1));
    this.impact = clamp(-this.vh * .07, .3, 1);
    this.vh = 0;
    this.air = null;
    this.emit('land', { clean, big: a.t > 1.4 });
    if (n || a.pop || a.kind === 'ramp' || a.kind === 'mega' || a.hoop) {
      this.award(name, base, { style, clean, plain:!n && !a.hoop && !a.pop, ring: a.hoop, time: a.t, pop: a.pop });
      this.gain(scale * (.035 + n * .063 + (style ? .04 : 0) + (a.hoop ? .05 : 0)));
      this.lastName = name;
    }
  }
  exitRail(pop) {
    const rail = this.rail;
    this.award(rail.curve ? 'Rainbow slide' : 'Boardslide', 155 + 24 * (this.s - rail.s));
    this.gain(.2);
    this.stats.rails++;
    this.launch('rail', pop ? 10.4 : 6, pop);
  }
  slam(o) {
    this.crash = .72;
    this.shield = 2;
    this.rail = this.ramp = this.air = null;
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
      this.h = damp(this.h, this.course.bank(this.x,this.s), 7, dt);
      this.brake = damp(this.brake, 1, 7, dt);
      return;
    }
    const c = this.course;
    this.time += dt;
    if (!k.spin) this.spent.spin=false;
    if (!k.flip) this.spent.flip=false;
    if (!k.grab) this.spent.grab=false;
    for (const key of ['rush','boost','impact','bankLock','crash','shield']) this[key] = Math.max(0, this[key] - dt);
    if (!this.air && !this.rail) {
      this.chain = Math.max(0, this.chain - dt);
      if (!this.chain) this.combo = 0;
    }
    const raw = this.crash ? 0 : Number(!!k.right) - Number(!!k.left);
    const direction = this.bankLock > 0 ? -Math.sign(this.x) * .78 : raw;
    this.steer = damp(this.steer, direction, 16, dt);
    this.tuck = damp(this.tuck, k.up && !this.crash ? 1 : 0, 10, dt);
    this.brake = damp(this.brake, k.down && !this.crash ? 1 : 0, 10, dt);
    const aim = c.speed + this.tuck * 4 - this.brake * 10 + (this.rush ? 6 : this.boost ? 5 : 0);
    this.speed = damp(this.speed, this.crash ? 7 : aim, this.rush || this.boost || k.down ? 3.5 : 1.3, dt);
    this.stats.topSpeed = Math.max(this.velocity,this.stats.topSpeed);

    const prevS = this.s;
    this.s += this.speed * dt;
    this.score += (this.s - prevS) * 1.5;
    if (this.rail) {
      this.x = damp(this.x, this.rail.x, 23, dt);
      this.vx = 0;
      this.h = Math.min(this.h + 17*dt, railHeight(this.rail, this.s));
      if (this.taps.jump || this.s > this.rail.s + this.rail.len) this.exitRail(!!this.taps.jump);
    } else {
      const strafe = this.air ? 8.8 : 12.3;
      this.vx = damp(this.vx, direction * strafe, this.air ? 5.8 : raw ? 10 : 14, dt);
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
      if (ds > 20) break;
      if (this.collected.has(o.key) || this.crash) continue;
      if (o.type === 'ramp' && !this.rail && dx <= o.w / 2 + APRON && ds <= o.len && prevS <= o.s) {
        ramp = o;
        const height = rampHeight(o,this.s,this.x);
        if (ds <= 0 && height>.2 && (!this.air || this.h <= height + .16)) {
          if (this.air) this.land();
          this.h = height;
          const pop = this.ramp?.pop || this.taps.jump > 0;
          const lip = Math.min(1,.38 + height/o.height*.7);
          this.launch(o.mega ? 'mega' : 'ramp', (o.mega ? 13.3 : 10.8)*lip + (pop ? 1.65 : 0), pop);
          ramp = null;
        } else if(ds>0) {
          ground = Math.max(ground, height);
        }
      } else if (o.type === 'rail' && !this.rail && dx < 1.5 && ds < 3.6 && ds > -o.len + 2 &&
                 (ds>-.68 || (this.air && this.h>=railHeight(o,this.s)-.23)) &&
                 this.h <= railHeight(o, this.s) + .18 && this.vh <= 0) {
        if (this.air) this.land();
        this.rail = o;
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
      this.doTricks(k, dt);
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
    for (const key in this.taps) this.taps[key] = Math.max(0, this.taps[key] - dt);
    if (this.s >= c.length) {
      if (this.air) this.land();
      this.finished = true;
      this.score = Math.round(this.score);
      this.emit('finish');
    }
  }
}
