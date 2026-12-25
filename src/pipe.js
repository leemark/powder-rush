import { PIPE, pipeProfile, clamp, damp, ease } from './course.js';
import { updateTricks } from './tricks.js';

const {radius,arc,flat,popLine,maxAir}=PIPE;
const top=Math.PI*.5;

// The pump adds energy to the carve. Express the total energy as a height
// above the rim so it can be exchanged between speed and elevation without
// accumulating numerical energy loss over a long session.
export class Halfpipe {
  constructor(walls) {
    this.walls=walls;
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
  get ending() {return this.hits>=this.walls}
  get sweetSpot() {return this.q*this.direction>=popLine}
  get endless() {return this.walls===Infinity}
  addEnergy(amount) {
    this.target=clamp(this.target+amount*(1-this.target/maxAir),2.2,maxAir);
  }
  steer(r,side) {
    if(!side || this.ending)return;
    // A short tap just before landing still pumps the next crossing.
    if(r.air && side===-this.direction && r.remainingAir<.46)this.buffered=side;
    if(!this.direction)this.direction=side;
    if(!r.air && side===this.direction && !this.pumped) {
      this.pumped=true;
      this.pumps++;
      this.addEnergy(3.35);
      r.emit('pump',{side});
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
    this.steer(r,this.buffered||side);
    this.buffered=0;
    // Pick a first wall for players who just hold their trick keys.
    if(!this.direction && r.time>=.88)this.direction=1;
    if(r.taps.jump && !this.ending)this.popOff(r);
    if(!this.direction)return;
    const dir=this.direction;
    // Gravity speeds the board up through the flat, then the wall turns
    // that cross-pipe speed into a vertical launch. Braking scrubs energy.
    this.target=Math.max(2.2,this.target-r.brake*dt*5);
    this.energy=damp(this.energy,this.target,10,dt);
    const potential=Math.max(0,radius+this.energy-r.h);
    const speed=Math.sqrt(2*g*potential);
    this.speed=damp(this.speed,speed,this.hits||this.q*dir>flat?30:4.2,dt);
    this.q=clamp(this.q+dir*this.speed*dt,-arc,arc);
    if(this.ending && this.q*dir>=-1) {
      this.q=-dir;
      this.done=true;
    }
    const {x,h,angle}=pipeProfile(this.q);
    this.angle=angle;
    r.x=x;
    r.h=h;
    r.vx=dir*this.speed*Math.cos(angle);
    r.vh=dir*this.speed*Math.sin(angle);
    r.turn=damp(r.turn,dir*clamp(this.speed/34,.53,.95),9,dt);
    const squat=this.pop ? .55 : this.pumped ? .34 : .12;
    this.crouch=damp(this.crouch,squat*(1-.55*Math.abs(angle)/top),12,dt);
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
  }
  inAir(r,k,dt,realDt,g) {
    const a=r.air;
    const dir=this.direction;
    r.h+=r.vh*dt-g*dt*dt*.5;
    r.vh-=g*dt;
    this.height=Math.max(0,r.h-radius);
    this.peak=Math.max(this.peak,this.height);
    this.highest=Math.max(this.highest,this.peak);
    this.crouch=damp(this.crouch,0,12,dt);
    const remaining=r.remainingAir;
    // Bring the board off the vertical wall, make the turn in midair,
    // and align its edge for the return in the last fraction of a second.
    const flatness=ease(clamp(Math.min(a.t,remaining)/.36,0,1));
    this.angle=dir*top*(1-flatness);
    r.turn=damp(r.turn,dir*.75*clamp(r.vh/7,-1,1),11,realDt);
    updateTricks(r,k,realDt);
    if(r.h>radius)return;
    r.h=radius;
    this.angle=dir*top;
    this.height=0;
    this.lastPeak=this.peak;
    this.hits++;
    r.land();
    this.direction=-dir;
    this.pumped=false;
    this.pop=0;
    this.speed=Math.sqrt(2*g*this.energy);
    r.vh=-this.speed;
  }
  link(r,a,clean,style) {
    if(a.combo) {
      this.streak=this.lastDirection===-a.wall?this.streak+1:1;
      this.moves+=a.combo;
      this.bestMoves=Math.max(this.bestMoves,this.moves);
      this.bestWalls=Math.max(this.bestWalls,this.streak);
    } else {
      this.streak=this.moves=this.points=0;
      r.chain=r.combo=0;
    }
    this.lastDirection=a.wall;
    // Recover vertical momentum on the return. Air boosts add a little
    // permanent lift too. Skill takes the player higher than coasting.
    this.addEnergy(.55+(a.combo?1.45:0)+(clean && style ? .85 : 0)+(a.boosted ? .9 : 0));
    const above=Math.round(this.peak*10)/10;
    return {
      count:this.streak, moves:this.moves, above,
      perfect:a.perfect,pumped:a.pumped,side:a.wall,
      scale:1+(a.pumped ? .14 : 0)+(a.perfect ? .16 : 0),
      bonus:Math.round(above*12+(a.perfect?340:a.pop?90:0)+(a.pumped?140:0)+(a.alley?330:0))
    };
  }
  step(r,k,dt,realDt,g) {
    if(r.air)this.inAir(r,k,dt,realDt,g);
    else this.onSnow(r,k,dt,g);
  }
}
