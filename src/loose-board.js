import { Vector3, Quaternion } from 'three';
import { clamp, GRAVITY, APRON, rampHeight } from './course.js';

// The deck has its own world-space centre of mass. A change of bank
// underneath the rider must not turn a board that is still in flight.
export const DECK_CENTER=.073;
const V=Vector3;
const up=new V(0,1,0),arm=new V(),point=new V(),normal=new V(),angular=new V(),tmp=new V();
const rotation=new Quaternion(),inverse=new Quaternion();
const hull=[];
for(const a of [-1,1])for(const b of [-1,1]){
  hull.push(new V(.9*a,.05,.108*b),new V(.735*a,-.052,.15*b),new V(.33*a,.076,.122*b));
}
for(const s of [-1,1])hull.push(new V(s*.29,.26,-.14));

export function releaseBoard(r,f,origin,forward,across,pose) {
  const {course:c,s}=r;
  const position=origin.add(tmp.set(0,DECK_CENTER,0).applyQuaternion(f.deck)).applyQuaternion(f.surface);
  position.add(tmp.set(c.center(s)+r.x,c.slope(s)+r.h,-s));
  const orientation=f.surface.clone().multiply(f.deck);
  // Pro can hit the snow partway through an Orbit or a Kickflip.
  // Continue from the real deck transform if it's already off the feet.
  if(r.air?.special){
    pose.deck.localToWorld(position.set(0,DECK_CENTER,0));
    pose.deck.getWorldQuaternion(orientation);
  }
  const side=r.pipe && f.bank ? -Math.sign(f.bank) : f.side;
  // A rail deflects the board across the lip into the bowl. On snow
  // the edge digs in, redirecting more of the impact straight up.
  const rail=r.air?.approach?.rail;
  const kick=side*((rail?5.8:3.05)+1.25*f.severity)+clamp(across*.63,-5,5);
  const lift=(rail?3.65:7.6)+2*f.severity;
  const velocity=new V(kick,lift,-(forward*.94+(rail?4:1.5))).applyQuaternion(f.surface);
  velocity.y+=4*Math.abs(Math.sin(f.bank));
  const omega=new V(-7.6,side*5.4,side*8.8).multiplyScalar(.72+.45*f.severity).applyQuaternion(f.surface);
  return {position,orientation,velocity,omega,contacts:[]};
}

export function snow(c,first,x,z) {
  const s=-z;
  if(c.inGap?.(s))return -Infinity;
  const local=x-c.center(s);
  let h=c.bank(local,s);
  for(let i=first;i<c.objects.length;i++){
    const o=c.objects[i];
    if(o.s-s>33)break;
    if(o.type==='ramp' && s<=o.s && s>=o.s-o.len && Math.abs(local-o.x)<=o.w*.5+APRON)
      h=Math.max(h,rampHeight(o,s,local));
  }
  return h+c.slope(s);
}

// Impulse at the deepest corner, including the rotational velocity
// of the contact point. A tip landing pitches the board end over end.
function collide(r,b) {
  const {position,orientation,omega,velocity}=b;
  const {course:c,first}=r;
  let depth=0;
  for(const corner of hull){
    tmp.copy(corner).applyQuaternion(orientation);
    point.addVectors(position,tmp);
    const overlap=snow(c,first,point.x,point.z)-point.y;
    if(overlap>depth){depth=overlap;arm.copy(tmp)}
  }
  if(!depth)return 0;
  point.addVectors(position,arm);
  const {x,z}=point;
  const dx=snow(c,first,x-.1,z)-snow(c,first,x+.1,z);
  const dz=snow(c,first,x,z-.1)-snow(c,first,x,z+.1);
  normal.set(Number.isFinite(dx)?dx:0,.2,Number.isFinite(dz)?dz:0).normalize();
  position.addScaledVector(normal,depth*normal.y);
  const closing=-tmp.crossVectors(omega,arm).add(velocity).dot(normal);
  if(closing<=0)return 0;
  // Inverse moments of inertia per kg in the board's principal axes.
  tmp.crossVectors(arm,normal);
  angular.copy(tmp).applyQuaternion(inverse.copy(orientation).invert());
  angular.set(angular.x*72,angular.y*3.42,angular.z*3.34).applyQuaternion(orientation);
  const impulse=closing*(closing>1.8?1.46:1)/(1+tmp.dot(angular));
  velocity.addScaledVector(normal,impulse);
  omega.addScaledVector(angular,impulse);
  return closing;
}

export function flyBoard(r,old,age,dt) {
  const b={...old,position:old.position.clone(),orientation:old.orientation.clone(),
    velocity:old.velocity.clone(),omega:old.omega.clone()};
  const {position,orientation,velocity,omega}=b;
  velocity.multiplyScalar(Math.exp(-dt*.35));
  velocity.y-=GRAVITY*dt;
  position.addScaledVector(velocity,dt);
  omega.multiplyScalar(Math.exp(-dt*.26));
  const speed=omega.length();
  if(speed)orientation.premultiply(rotation.setFromAxisAngle(tmp.copy(omega).divideScalar(speed),speed*dt)).normalize();
  const hit=collide(r,b);
  if(hit>0){
    if(hit>3 && age-(old.contacts.at(-1)?.time||0)>.17){
      b.contacts=[...old.contacts,{time:age,position:point.clone(),power:clamp(hit/15,.24,.88),
        surface:new Quaternion().setFromUnitVectors(up,normal),board:true}];
    }
    velocity.multiplyScalar(Math.exp(-dt*1.2-Math.min(.26,hit*.022)));
    omega.multiplyScalar(Math.exp(-dt*4-Math.min(.31,hit*.033)));
  }
  return b;
}

// Only after the rider is motionless, scoop the board back under the
// boots as they stand up. Use the same arc at every replay frame rate.
export function retrieveBoard(from,last,deck,weight,ratio) {
  const position=deck.localToWorld(new V(0,DECK_CENTER,0));
  const orientation=deck.getWorldQuaternion(new Quaternion());
  const lift=clamp(position.distanceTo(from.position)*.11,.46,1.3);
  position.lerp(from.position,weight);
  position.y+=lift*4*weight*(1-weight);
  orientation.slerp(last.orientation,ratio*ratio);
  return {position,orientation,velocity:new V(),omega:new V(),contacts:from.contacts};
}
