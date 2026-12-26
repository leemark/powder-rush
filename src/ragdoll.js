import { Vector3, Quaternion, Matrix3, Euler } from 'three';
import { Pose } from './pose.js';
import { FALL } from './landing.js';
import { clamp, ease, damp, GRAVITY, PIPE, pipeProfile, rampHeight, APRON } from './course.js';

// A fall lives in the tangent frame of the snow. Local +Y is the snow
// normal, +X crosses the piste and -Z points down the hill. Only the
// short interval between catching an edge and getting up uses this solver.
const V=Vector3;
const mass=[], radius=[];
function particle(kg,size) {
  mass.push(kg);
  radius.push(size);
  return mass.length-1;
}
export const hips=[particle(9,.15),particle(9,.15)];
export const shoulders=[particle(7,.145),particle(7,.145)];
export const chest=particle(6,.211), helmet=particle(5,.19);
export const elbows=[particle(1.9,.101),particle(1.9,.101)];
export const wrists=[particle(1.1,.107),particle(1.1,.107)];
export const knees=[particle(5.7,.136),particle(5.7,.136)];
export const ankles=[particle(3.2,.102),particle(3.2,.102)];
const ends=[particle(1,.085),particle(1,.085)];
const edges=[particle(.8,.056),particle(.8,.056)];
const weight=mass.reduce((a,b)=>a+b,0);
const blank=()=>mass.map(()=>new V());
const tmp=new V(), delta=new V(), center=new V(), torque=new V(), inv=new Quaternion();
const spin=new Quaternion(), euler=new Euler();

// Fit a rigid shape to its free contact points. The best small rotation
// is the sum of their moments multiplied by the inverse inertia tensor.
// Angular momentum passes through the bindings and into the whole rider.
function shape(ids,coords) {
  const rest=coords.map(p=>new V(...p));
  const sum=ids.reduce((n,i)=>n+mass[i],0);
  const origin=new V();
  ids.forEach((i,k)=>origin.addScaledVector(rest[k],mass[i]/sum));
  const inertia=new Matrix3().set(0,0,0,0,0,0,0,0,0);
  const local=rest.map(v=>v.sub(origin));
  const rotated=local.map(()=>new V());
  local.forEach(({x,y,z},k)=>{
    const m=mass[ids[k]];
    const moment=new Matrix3().set(y*y+z*z,-x*y,-x*z,-x*y,x*x+z*z,-y*z,-x*z,-y*z,x*x+y*y);
    for(let j=0;j<9;j++)inertia.elements[j]+=m*moment.elements[j];
  });
  inertia.invert();
  function centroid(p,out) {
    out.set(0,0,0);
    for(let k=0;k<ids.length;k++)out.addScaledVector(p[ids[k]],mass[ids[k]]/sum);
    return out;
  }
  return {
    put(p,q,position) {
      for(let k=0;k<ids.length;k++)p[ids[k]].copy(local[k]).add(origin).applyQuaternion(q).add(position);
    },
    position(p,q,out) {
      return centroid(p,out).sub(tmp.copy(origin).applyQuaternion(q));
    },
    project(p,q) {
      centroid(p,center);
      torque.set(0,0,0);
      for(let k=0;k<ids.length;k++){
        const i=ids[k],arm=rotated[k].copy(local[k]).applyQuaternion(q);
        delta.subVectors(p[i],center);
        torque.addScaledVector(tmp.crossVectors(arm,delta),mass[i]);
      }
      inv.copy(q).conjugate();
      torque.applyQuaternion(inv).applyMatrix3(inertia).applyQuaternion(q);
      spin.set(torque.x*.5,torque.y*.5,torque.z*.5,1).normalize();
      q.premultiply(spin).normalize();
      for(let k=0;k<ids.length;k++)p[ids[k]].copy(rotated[k]).applyQuaternion(spin).add(center);
    }
  };
}

export const jacket=shape([...hips,...shoulders,chest],[
  [-.149,-.015,0],[.149,-.015,0],[-.216,.377,0],[.216,.377,0],[0,.197,0]
]);
export const board=shape([...ankles,...ends,...edges],[
  [-.324,.203,-.023],[.324,.203,-.023],[-.842,.123,0],[.842,.123,0],
  [0,.064,-.14],[0,.064,.14]
]);

// Distance limits keep the joints flexible without letting a knee bend
// backwards through a boot or a loose arm pass through the jacket.
const links=[];
function link(a,b,lo,hi=lo,stiffness=1) {
  links.push({a,b,lo,hi,stiffness,share:mass[b]/(mass[a]+mass[b])});
}
for(let i=0;i<2;i++) {
  const h=hips[i],s=shoulders[i],k=knees[i],a=ankles[i],e=elbows[i],w=wrists[i];
  link(h,a,.345,.776);
  link(s,w,.205,.681);
  link(h,helmet,.656,.739);
  link(s,helmet,.341,.428);
  link(k,ankles[1-i],.61,.93);
  link(k,chest,.352,.635);
  link(k,helmet,.39,1.17);
  link(e,chest,.29,.64);
  link(e,h,.245,.75);
  link(w,chest,.302,1);
  link(w,helmet,.296,1.14);
  link(w,h,.245,1.08);
  link(w,k,.235,1.47);
  link(h,k,.404);
  link(k,a,.388);
  link(s,e,.342);
  link(e,w,.342);
}
link(knees[0],knees[1],.326,.776);
link(chest,helmet,.445,.54);
link(helmet,edges[1],.48,1.68);
link(helmet,edges[0],.48,1.68);

const up=new V(),front=new V(),side=new V();
function joints(f) {
  const p=f.p;
  up.set(0,1,0).applyQuaternion(f.deck);
  front.set(0,0,1).applyQuaternion(f.deck);
  side.set(1,0,0).applyQuaternion(f.deck);
  for(let i=0;i<2;i++){
    const knee=p[knees[i]],boot=p[ankles[i]],hip=p[hips[i]];
    delta.subVectors(knee,boot);
    // Limit ankle flexion and steer the bend towards the toes.
    const bend=tmp.addVectors(hip,boot).multiplyScalar(.5).sub(knee).dot(front);
    tmp.copy(up).multiplyScalar(Math.max(0,.16-delta.dot(up))*.56)
      .addScaledVector(side,clamp(delta.dot(side),-.145,.145)-delta.dot(side))
      .addScaledVector(front,Math.max(0,bend+.056)*.52);
    // Apply the equal and opposite reaction to the boot. Otherwise the
    // bend limit acts like a motor and can launch the rider into the air.
    const share=mass[ankles[i]]/(mass[ankles[i]]+mass[knees[i]]);
    knee.addScaledVector(tmp,share);
    boot.addScaledVector(tmp,share-1);
    const clearance=delta.subVectors(hip,boot).dot(up);
    if(clearance<.17){
      const shift=(.17-clearance)*.093;
      hip.addScaledVector(up,shift);
      boot.addScaledVector(up,-shift*mass[hips[i]]/mass[ankles[i]]);
    }
  }
  for(let i=0;i<links.length;i++){
    const {a,b,lo,hi,share,stiffness}=links[i];
    const v=delta.subVectors(p[b],p[a]),d=v.length();
    if(!d || (d>=lo && d<=hi))continue;
    const change=(1-(d<lo?lo:hi)/d)*stiffness;
    p[a].addScaledVector(v,change*share);
    p[b].addScaledVector(v,change*(share-1));
  }
  jacket.project(p,f.body);
  board.project(p,f.deck);
}

// Read the same ramp profile and bank used in collisions. Never advance
// a fallen rider past an unlaunched canyon lip.
function slope(r,f,dt=0) {
  const {course:c,x,s,pipe}=r;
  const heading=pipe?0:Math.atan((c.center(s+1)-c.center(s-1))*.5);
  let height=pipe?r.h:c.bank(x,s);
  let grade=r.gradeAt(s);
  let bank=pipe?pipe.angle:Math.atan((c.bank(x+.13,s)-c.bank(x-.13,s))/.26);
  if(!pipe){
    for(let i=r.first;i<c.objects.length;i++){
      const o=c.objects[i];
      if(o.s-s>36)break;
      if(o.type!=='ramp' || s>o.s || o.s-s>o.len || Math.abs(x-o.x)>o.w*.5+APRON)continue;
      const h=rampHeight(o,s,x);
      if(h<=height)continue;
      grade+=(h-rampHeight(o,s-.12,x))/.12;
      bank=Math.atan((rampHeight(o,s,x+.12)-rampHeight(o,s,x-.12))/.24);
      height=h;
    }
  }
  // Round the sharp tangent change at the end of a kicker. A single
  // physics step shouldn't rotate a free-flying body by the ramp angle.
  const pitch=Math.atan(grade);
  const rate=dt && !pipe?4*dt:Infinity;
  f.bank=clamp(bank,(f.bank||0)-rate,(f.bank||0)+rate);
  f.pitch=clamp(pitch,(f.pitch||0)-rate,(f.pitch||0)+rate);
  f.surface.setFromEuler(euler.set(f.pitch,-heading,f.bank,'YXZ'));
  return height;
}

let impactPose;
function initialPose(r,f) {
  // Match the actual unfinished rotation. The two bindings under the
  // boots become the board's anchors even if a loose-board move failed.
  const pose=impactPose??=new Pose();
  pose.update(r,2);
  pose.root.updateMatrixWorld(true);
  const origin=new V(r.course.center(r.s)+r.x,r.course.slope(r.s)+r.h,-r.s);
  const inverse=f.surface.clone().conjugate();
  const local=(v,object)=>v.applyMatrix4(object.matrixWorld).sub(origin).applyQuaternion(inverse);
  pose.rig.getWorldQuaternion(f.deck).premultiply(inverse);
  pose.body.getWorldQuaternion(f.body).premultiply(inverse);
  board.put(f.p,f.deck,local(new V(),pose.rig));
  jacket.put(f.p,f.body,local(new V(),pose.body));
  local(f.p[helmet].set(0,.155,.024),pose.head);
  pose.limbs.forEach((b,i)=>{
    local(f.p[elbows[i]].copy(b.elbow),pose.rig);
    local(f.p[wrists[i]].copy(b.wrist),pose.rig);
    local(f.p[knees[i]].copy(b.knee),pose.rig);
  });
  // Resolve the crouch before imparting speed. An upside-down rider
  // contacts the snow helmet first instead of clipping into the slope.
  for(let i=0;i<12;i++)joints(f);
  let lift=-Infinity,hit=0;
  for(let i=0;i<mass.length;i++){
    const depth=radius[i]-f.p[i].y;
    if(depth>lift){lift=depth;hit=i}
  }
  for(const p of f.p)p.y+=lift;
  return hit;
}

function mean(v,out) {
  out.set(0,0,0);
  for(let i=0;i<mass.length;i++)out.addScaledVector(v[i],mass[i]/weight);
  return out;
}

function energy(v) {
  let total=0;
  for(let i=0;i<mass.length;i++)total+=mass[i]*v[i].lengthSq();
  return total;
}

// Store the impact on the mountain, independent of the moving rider.
// Snow can then be reconstructed at any point on the replay timeline.
function impact(r,f,i,power,rail=false) {
  const position=f.p[i].clone();
  position.y=-f.clearance;
  position.applyQuaternion(f.surface);
  position.add(tmp.set(r.course.center(r.s)+r.x,r.course.slope(r.s)+r.h,-r.s));
  return {time:f.age,position,surface:f.surface,power,board:i>=ankles[0],rail};
}

// Redirect some of the speed lost to the caught edge into a rebound and
// angular impulse. Unfinished flips retain their own direction and spin.
export function startFall(r,obstacle) {
  const a=r.air, pipe=r.pipe, rail=a?.approach?.rail;
  const drop=Math.max(0,-r.vh),speed=r.speed;
  const flip=a?.flip.duration?a.flip.sign:0;
  const twist=a?.spin.duration?a.spin.sign:0;
  const side=Math.sign(obstacle?r.x-obstacle.x:rail?-rail.dir:r.vx||r.turn||a?.spin.sign||1)||1;
  // An upside-down rider takes the full force of a missed flip. A
  // sideways board catches more snow than one finishing a rotation.
  const rotation=flip ? .12+.13*(1-Math.cos(a.flip.angle)) :
    twist ? .06+.12*Math.sin(a.spin.angle)**2 : a?.special ? .17 : 0;
  const severity=clamp(.016*(speed-8)+.023*(drop-4)+.098*(a?.edge||0)+
    rotation+(obstacle ? .31 : rail ? .15 : 0),.08,1);
  const duration=FALL+severity*2.04;
  const cameraSide=Math.abs(r.x)>10?-Math.sign(r.x):side;
  const f={p:blank(),v:blank(),body:new Quaternion(),deck:new Quaternion(),surface:new Quaternion(),cameraSide,
    severity,side,duration,age:0,distance:0,bounces:0,clearance:0};
  const floor=slope(r,f);
  if(!pipe){
    r.h=Math.max(floor,r.h);
    f.clearance=r.h-floor;
  }
  const first=initialPose(r,f);
  f.contacts=[impact(r,f,first,.55+.45*severity,!!rail)];
  const wall=pipe && !rail;
  const deflection=obstacle?clamp((r.x-obstacle.x)*3,-4,4)+side*.74:r.vx*.72+side*.72;
  const speedAcross=wall?-Math.sign(pipe.angle)*clamp(drop*.63,6,18):
    rail?-rail.dir*5.5:clamp(deflection,-7,7);
  const forward=Math.max(6,speed*(obstacle ? .38 : .79));
  const launch=1.12+4.68*severity;
  const lastFlip=a?.flip.count && a.edge?a.flip.sign:0;
  const wx=(flip||lastFlip||-1)*(5.35+severity*7.3);
  const wz=(wall?Math.sign(pipe.angle):side)*(2.15+severity*4.3);
  const omega=new V(wx,(twist||side)*(twist?5.4:1.6+severity*2.2),wz);
  f.centroid=mean(f.p,new V());
  for(let i=0;i<mass.length;i++){
    const v=f.v[i].crossVectors(omega,delta.subVectors(f.p[i],f.centroid));
    v.x+=speedAcross;
    v.y+=launch;
    v.z-=forward;
  }
  // The hands keep moving as the upper arms are knocked back.
  for(let i=0;i<2;i++){
    const s=i?1:-1;
    f.v[wrists[i]].addScaledVector(tmp.set(s*2.8,1.65-s*side,side*2.5),.55+severity);
  }
  r.fall=f;
  r.crash=duration;
  r.speed=forward;
  r.vx=wall?0:speedAcross;
  r.vh=0;
  return f;
}

// Constrain each contact to its own radius and spend the normal impulse
// on friction. A dragging hand can twist the body, and a board tip digs
// into snow much harder than a sleeve does.
function solve(r,f,old,dt) {
  const {p,v}=f;
  const before=energy(v);
  let hit=-1,closing=0;
  for(let pass=0;pass<8;pass++){
    for(let i=0;i<p.length;i++){
      const point=p[i],depth=radius[i]-point.y-f.clearance;
      if(depth<=0)continue;
      const into=-v[i].y;
      if(into>closing){closing=into;hit=i}
      point.y+=depth;
      const dx=old.p[i].x-point.x,dz=old.p[i].z-point.z;
      const friction=Math.min(1,depth*(i>=ends[0] ? .68 : .29)/Math.max(.00001,Math.sqrt(dx*dx+dz*dz)));
      point.x+=dx*friction;
      point.z+=dz*friction;
    }
    joints(f);
  }
  const incoming=-mean(v,center).y;
  let depth=0;
  for(let i=0;i<p.length;i++){
    depth=Math.max(depth,radius[i]-p[i].y-f.clearance);
    v[i].subVectors(p[i],old.p[i]).multiplyScalar(1/dt);
  }
  // Correct the small residual error of the last projection without
  // feeding positional correction back into the next step as energy.
  if(depth>0)for(const point of p)point.y+=depth;
  const recent=f.contacts.at(-1).time;
  const remaining=f.duration-f.age;
  const bounce=hit>=0 && closing>2.55 && f.age-recent>=.125 && remaining>.32;
  if(hit>=0) {
    const power=clamp((closing-1)*.086,.18,1);
    const lift=mean(v,center).y;
    const kick=bounce && incoming>1?incoming*(.26+.23*f.severity)+.47*power:lift;
    // A board edge may vault the rider, but sliding friction can't
    // turn all of the downhill motion into another vertical launch.
    // The rider braces and absorbs more of the hit before standing up.
    const limit=Math.max(-incoming,Math.min(4.3,1.22+.58*Math.max(0,incoming),
      Math.max(.2,(remaining-.43)*4.1)));
    const dy=Math.min(limit,Math.max(kick,lift))-lift;
    for(const vel of v)vel.y+=dy;
    if(bounce){
      f.contacts=[...old.contacts,impact(r,f,hit,power)];
      f.bounces++;
    }
  }
  // Projecting a tightly folded joint can create spin. Keep linear
  // momentum and discard only the excess kinetic energy about the centre.
  const after=energy(v);
  if(after>before){
    mean(v,center);
    const linear=weight*center.lengthSq();
    const scale=Math.sqrt(Math.max(0,before-linear)/Math.max(.000001,after-linear));
    for(const vel of v)vel.sub(center).multiplyScalar(scale).add(center);
  }
}

function downWall(r,f,across,dt) {
  const p=r.pipe;
  if(p.skidFrom!=null){
    p.slideToWall(r);
    return;
  }
  const dir=p.direction;
  // Carry the tumble around the circular wall. Leave a flat runout on
  // the last wall so that a missed transfer never skips a lap change.
  const room=(p.ending?-1.1:PIPE.flat)-p.q*dir;
  const speed=Math.min(Math.max(1,across*dir),Math.max(0,room/.25));
  p.q+=dir*speed*dt;
  p.speed=speed;
  const {x,h,angle}=pipeProfile(p.q);
  p.angle=angle;
  p.energy=speed*speed/(2*GRAVITY)+h-PIPE.radius;
  r.x=x+p.offset;
  r.h=h;
  r.vx=dir*speed*Math.cos(angle);
  r.vh=dir*speed*Math.sin(angle);
}

function slide(r,f,dt) {
  const old=r.fall;
  const velocity=mean(f.v,center);
  const across=velocity.x;
  const lift=velocity.y;
  let speed=clamp(-velocity.z,5.8,32);
  if(!r.pipe && r.course.megaPark) {
    for(const gap of r.course.gaps)if(gap.s>=r.s)
      speed=Math.min(speed,Math.max(0,gap.s-r.s-.6)/Math.max(dt,f.duration-f.age+.055));
  }
  const catchUp=ease(clamp((f.age-f.duration+.63)/.63,0,1));
  const recovery=catchUp*.18;
  const angularDrag=Math.exp(-dt*(.23+3.7*catchUp));
  const dz=speed*dt;
  const dx=across*dt;
  // Remove horizontal translation once. The ride owns it, and the
  // particle positions stay small even after hours of endless laps.
  for(let i=0;i<f.p.length;i++){
    const point=f.p[i],v=f.v[i];
    point.x-=dx;
    point.z+=-velocity.z*dt;
    v.x=(v.x-across)*angularDrag+across*(1-recovery);
    v.y=(v.y-lift)*angularDrag+lift;
    v.z=(v.z-velocity.z)*angularDrag-speed;
    v.clampLength(0,46);
  }
  const x=r.x,y=r.h;
  r.speed=speed;
  r.s+=dz;
  if(r.pipe)downWall(r,f,across,dt);
  else {
    const next=r.x+dx*Math.cos(f.bank);
    r.x=clamp(next,-r.course.half+.05,r.course.half-.05);
    if(Math.abs(next)>r.course.half-.05){
      for(const v of f.v)v.x-=across*1.25;
    }
    r.vx=(r.x-x)/dt;
  }
  const floor=slope(r,f,dt);
  if(!r.pipe){
    // A kicker can end several metres above the piste. Let the entire
    // ragdoll go ballistic over its lip. Lower the moving origin with
    // the lowest limb, leaving gravity and impact speed in the solver.
    if(old.clearance>0) {
      let fall=0;
      for(let i=0;i<f.p.length;i++)fall=Math.max(fall,radius[i]-f.p[i].y);
      r.h-=fall;
      for(const point of f.p)point.y+=fall;
    }
    // Follow small changes in grade. The larger threshold starts a
    // drop, the smaller one catches the rider on the far side.
    f.clearance=r.h-floor>(old.clearance ? .08 : .18)?r.h-floor:0;
    r.h=floor+f.clearance;
    // Don't stand up over empty space, even if a roll off the end of
    // the ramp happens during the last fraction of a second.
    if(f.clearance && f.duration-old.age<.57)f.duration+=dt;
  }
  f.distance=old.distance+Math.hypot(r.x-x,r.h-y,dz);
  f.centroid=mean(f.p,new V());
}

const RECOVERY=.55;
function getUp(r,old) {
  const f=r.fall;
  if(r.crash>=RECOVERY || !r.crash)return;
  // Blend a little more of the standing pose into the last orientation
  // each tick. Starting a new shortest arc from the spinning deck every
  // frame can reverse a half-turn halfway through getting up.
  const weight=ease(r.crash/RECOVERY);
  const pull=1-weight/(old.recovery?.weight??1);
  const carry=clamp((r.crash-.3)/.25,0,1);
  function straighten(last,previous,current,target) {
    spin.copy(previous).invert().premultiply(current);
    inv.identity().slerp(spin,carry);
    return last.clone().premultiply(inv).slerp(target,pull);
  }
  impactPose.update(r,2);
  const upright=impactPose.rig.getWorldQuaternion(new Quaternion()).premultiply(inv.copy(f.surface).invert());
  const deck=straighten(old.recovery?.deck||old.deck,old.deck,f.deck,upright);
  const previous=old.deck.clone().invert().multiply(old.body);
  const current=f.deck.clone().invert().multiply(f.body);
  const body=straighten(old.recovery?.body||previous,previous,current,impactPose.body.quaternion);
  f.recovery={weight,deck,body};
}

export function stepFall(r,dt) {
  const old=r.fall;
  // Published states are immutable. A rewind slot and a replay sample
  // can share this tick, including all the velocities needed to resume.
  const f={...old,age:old.age+dt,p:old.p.map(v=>v.clone()),v:old.v.map(v=>v.clone()),
    deck:old.deck.clone(),body:old.body.clone(),surface:old.surface.clone()};
  const g=GRAVITY*Math.cos(f.pitch);
  const centrifugal=r.pipe && Math.abs(f.bank)>.001 && r.pipe.skidFrom==null?r.pipe.speed**2/PIPE.radius:0;
  const gravity=tmp.set(-g*Math.sin(f.bank),-g*Math.cos(f.bank)-centrifugal,GRAVITY*Math.sin(f.pitch));
  const drag=Math.exp(-.36*dt);
  for(let i=0;i<mass.length;i++){
    f.v[i].multiplyScalar(drag).addScaledVector(gravity,dt);
    f.p[i].addScaledVector(f.v[i],dt);
  }
  solve(r,f,old,dt);
  slide(r,f,dt);
  r.fall=f;
  r.crash=Math.max(0,f.duration-f.age);
  r.shield=Math.max(r.shield,r.crash+.75);
  r.turn=damp(r.turn,0,6,dt);
  r.squat=.78*ease(clamp((.62-r.crash)/.32,0,1));
  r.rebound=0;
  getUp(r,old);
  if(f.bounces>old.bounces)r.emit('tumble',f.contacts.at(-1));
  if(!r.crash){
    r.fall=null;
    r.vh=r.pipe?r.vh:0;
    r.impact=.19;
  }
}
