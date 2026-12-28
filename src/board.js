import { GRAVITY, clamp, damp, ease, railHeight, rampHeight } from './course.js';
import { skew } from './balance.js';

// x and s are piste coordinates, in metres. yaw is where the board is
// pointing, measured from downhill. Velocity can lag behind it. edge is the
// signed load on the edge, and skid is the amount of sideslip on the snow.
export function clearEdges(r) {
  r.edge=r.skid=r.yaw=r.across=r.along=0;
}

// The unattended board follows the piste. Left/right point it across the
// run, but only the force through its edge can redirect its momentum.
export function carve(r,direction,dt) {
  const c=r.course;
  // On a bank the cross-slope component runs along the curved snow.
  // Its horizontal projection tends to zero as the lip turns vertical.
  const cross=Math.hypot(1,r.across);
  const v=Math.hypot(r.speed,r.vx*cross);
  const angle=Math.atan2(r.vx*cross,r.speed);
  const b=r.balance;
  const guide=!b && c.megaPark && !direction && Math.abs(r.x)<7 &&
    c.tracks.some(track=>track.s>=r.s && track.s-r.s<23);
  // The canyon kicker replaces both side banks. Ease the board along
  // its outer edge instead of storing lateral speed against a flat wall.
  if(r.ramp && c.objects[r.ramp.id].gap && direction*r.x>0){
    direction*=ease(clamp((c.half-Math.abs(r.x))/6,0,1));
  }
  const maxTurn=Math.asin(Math.min(.59,13.5/Math.max(1,v)));
  const target=guide?Math.asin(clamp(-r.x*6.5/Math.max(1,v),-.55,.55)):direction*maxTurn;
  const yaw=damp(r.yaw,target,guide?24:direction?14:19,dt);
  if(b)r.yaw=angle+b.angle;
  else r.yaw+=clamp(yaw-r.yaw,-7*dt,7*dt);

  // A board's sidecut gives a minimum turn radius. At high speed the
  // snow can supply only so much lateral acceleration (v² / radius), so
  // turns open up. Sliding the tail or landing hard releases some grip.
  const slip=v*Math.sin(r.yaw-angle);
  const skid=clamp((Math.abs(slip)-(b?1:4))/9,0,1);
  r.skid=damp(r.skid,Math.max(skid,r.brake),skid>r.skid?14:7,dt);
  const grip=guide?46:Math.min(38,v*v/5.25)*(1-.15*r.skid-.18*Math.max(0,r.squat));
  // A flat board in a skid scrubs speed rather than cutting a full arc.
  const force=b?slip*.38:clamp(slip*(guide?22:15),-grip,grip);
  const pull=GRAVITY*r.across/Math.hypot(1,r.across);
  const heading=clamp(angle+(force-pull*Math.cos(angle))*dt/Math.max(1,v),-.92,.92);
  r.edge=damp(r.edge,clamp(.79*force/Math.max(1,grip)+.65*Math.sin(heading),-1,1),16,dt);

  // Gravity and drag work along the path. The automatic run-in helps a
  // slow rider get moving again. Steering rotates this one speed vector,
  // so simply cutting across the hill cannot create extra kinetic energy.
  const grade=-r.gradeAt(r.s);
  const cruise=c.speed+4*r.tuck-10*r.brake+(r.rush?6:r.boost?5:0)+r.pump;
  const rolling=GRAVITY*.218;
  const drag=rolling*(.25+.75*(v/cruise)**2);
  const gravity=GRAVITY*grade*Math.cos(heading);
  const drive=r.boost||r.rush||r.brake>.05?2.9:v<cruise?1.08:.56;
  const runIn=b?0:(cruise-v)*drive*(r.ramp?.34:1);
  const scrub=.36*r.edge*r.edge+6.5*r.skid*r.skid;
  const speed=Math.max(.1,v+clamp(gravity-drag+runIn-scrub,-18,12)*dt);
  const vx=speed*Math.sin(heading);
  r.vx=guide?r.vx+clamp(vx-r.vx,-46*dt,46*dt):vx;
  r.speed=Math.sqrt(Math.max(.01,speed*speed-r.vx*r.vx));
  r.vx/=cross;
}

// Derivatives of the actual contact surface above the base grade.
// On the kicker use its one-sided derivative even on the last frame,
// when the board centre may be a few centimetres beyond the lip.
export function surface(r,feature) {
  const {x,s,course:c}=r;
  if(feature?.type==='ramp') {
    rampHeight(feature,s,x,r);
  } else if(feature?.type==='rail') {
    r.along=(railHeight(feature,s+.08)-railHeight(feature,s-.08))/.16;
    r.across=0;
  } else {
    r.across=(c.bank(x+.02,s)-c.bank(x-.02,s))/.04;
    r.along=(c.bank(x,s+.1)-c.bank(x,s-.1))/.2;
  }
}

// Conserve kinetic + potential energy as the snow bends under the board.
// Gravity on the base grade is already in carve, so only account for the
// extra rise of the bank or kicker. Store the horizontal projection.
export function rideSurface(r,height,ramp) {
  if(!height && !r.h && !r.across && !r.along)return;
  const across=r.vx*Math.hypot(1,r.across);
  const bank=!ramp && !r.ramp;
  const downhill=bank?0:r.speed*r.gradeAt(r.s);
  const before=downhill+r.along*r.speed+r.across*r.vx;
  const flat=r.speed*r.speed+r.vx*r.vx;
  const energy=flat+before*before-2*GRAVITY*(height-r.h);
  surface(r,ramp);
  // As a shoulder gets steeper it redirects the cross-slope component
  // upward. Crossing its edge must not turn that into a forward boost.
  r.vx=across/Math.hypot(1,r.across);
  const after=downhill+r.along*r.speed+r.across*r.vx;
  const projected=r.speed*r.speed+r.vx*r.vx;
  const scale=Math.sqrt(Math.max(Math.min(1,49/projected),energy/(projected+after*after)));
  r.speed*=scale;
  r.vx*=scale;
  r.h=height;
}

// A tap anywhere on a ramp loads the legs. Press later (or tap again)
// to extend at the lip. At speed start the window a little sooner.
export function loadPop(r,ramp) {
  // Changing edges over a seam doesn't cancel a loaded jump.
  if(!r.ramp)r.ramp={pop:false,power:0};
  const state=r.ramp;
  state.id=ramp.key;
  const u=1+(r.s-ramp.s)/ramp.len;
  const sweet=1-clamp(.18*r.speed/ramp.len,.25,.5);
  state.ready=u>=sweet;
  if(r.taps.jump) {
    state.pop=true;
    state.power=Math.max(state.power,ease(clamp((u-.25)/(sweet-.25),0,1)));
    r.taps.jump=0;
  }
}

export function takeRamp(r,ramp,height) {
  rideSurface(r,height,ramp);
  loadPop(r,ramp);
  const {pop,power}=r.ramp;
  // The bevel sheds lift on the way out, and adds it when cutting up
  // the shoulder. At Rush speeds absorb some of the XL kicker in the
  // knees to keep its landing zone in reach.
  const rise=r.speed*r.along+r.vx*r.across;
  const spring=ramp.xl?3.45-clamp((r.speed-20)*.23,0,2):ramp.mega?1.28:1.06;
  const extension=pop?1.05+1.25*power:0;
  const lift=clamp(rise,0,r.speed*1.75*ramp.height/ramp.len+1.5)+spring+extension;
  r.launch(ramp.xl?'xl':ramp.mega?'mega':'ramp',lift,pop);
  if(pop && power===1)r.emit('perfectPop');
}

// The rounded bank turns cross-slope speed upward. Start the return
// from rest sideways and give the rider a short steer back into play.
export function bankAir(r) {
  const incoming=Math.abs(r.vx)*Math.hypot(1,r.across);
  const kick=clamp(incoming*.79,5.8,10.25)+(r.taps.jump?1.8:0);
  r.vx=0;
  r.bankLock=.87;
  r.launch('bank',kick,!!r.taps.jump);
}

// Resolve incoming velocity normal to the terrain, not just vertical
// speed. The grade is already subtracted from vh. On a bend, account
// for the motion of the centre line underneath a straight flight.
export function contact(r,feature) {
  const angle=skew(r);
  if(r.pipe)return {normal:0,angle};
  surface(r,feature);
  const {course:c,s,speed,vx,across,along}=r;
  const bend=(c.center(s+1)-c.center(s-1))*.5;
  const grade=r.gradeAt(s)+along;
  const tilt=grade-across*bend;
  const rise=speed*along+(vx+speed*(r.air.line-bend)*(r.air.scale??1))*across;
  const normal=Math.max(0,(rise-r.vh)/Math.hypot(1,across,tilt));
  return {normal,angle,grade};
}

// Absorb the normal impulse in the legs. The rest of the motion carries
// out along the slope. A board landing across its path ploughs more snow
// than one pointed down the same diagonal.
export function absorb(r,hit,clean,perfect) {
  const {normal,angle,grade}=hit;
  const slip=Math.sin(angle);
  const slide=clean?Math.abs(slip):Math.min(1,.45+Math.abs(slip));
  const load=clamp(normal/17+slide*.32,0,1);
  r.impact=r.pipe?.13+slide*.42:clamp(load,.07,1);
  r.rebound=.12+1.36*r.impact*(perfect?.9:1);
  if(r.pipe)return;
  // Back in piste coordinates, remove the component into the snow.
  // Capping the sideways impulse would leave that speed pointing into
  // a steep bank and convert it into extra height on the next step.
  const {speed,vx,along,across}=r;
  const impulse=(speed*along+vx*across-r.vh)/(1+across*across+grade*grade);
  const drive=-grade*impulse;
  const loss=clamp(.16*slide*slide+.044*load*load,0,.23);
  // Absorb some of the downhill kick on a deep landing.
  r.speed=Math.max(1,speed*(1-loss)+(drive>0?Math.min(drive*.38,1.4):drive));
  r.vx=(vx-across*impulse)*(1-.52*slide);
  r.skid=Math.max(r.skid,slide);
  // On a high return to the lip keep riding down its face. The next
  // wall air needs an uphill approach of its own.
  if(Math.abs(r.x)>r.course.half-.2 && r.x*r.across>0)r.bankLock=.48;
}

// Damped suspension. A hard landing briefly unloads the edge as the
// knees bend, then returns grip as they extend. No second jump on impact.
export function recover(r,dt) {
  r.rebound-=(r.squat*11+r.rebound*15)*dt;
  r.squat=clamp(r.squat+r.rebound*dt*11,-.05,.86);
}

export function ollie(r) {
  const rise=r.speed*r.along+r.vx*r.across;
  const spring=6.1+.45*r.tuck-.65*r.skid-.7*Math.max(0,r.squat);
  r.launch('ollie',spring+clamp(rise,-2.5,5));
}
