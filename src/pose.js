import * as THREE from 'three';
import { group } from './geometry.js';
import { trackPoint } from './mega.js';
import { specialPose } from './tricks.js';
import { damp, mix, clamp, ease, TAU, railHeight } from './course.js';

// Mesh-free skeleton shared by the live rider, the trick book and the
// impact solver. Sampling with a long dt resolves the exact pose without
// depending on the display's frame rate or any previous camera frame.
const vec=new THREE.Vector3();
const immediate=(_,value)=>value;
export class Pose {
  constructor(scene) {
    this.root = scene ? group(scene) : new THREE.Group();
    this.mount={side:new THREE.Vector3(),up:new THREE.Vector3(),back:new THREE.Vector3(),
      work:new THREE.Vector3(),axes:new THREE.Matrix4()};
    this.slope = group(this.root);
    this.roll = group(this.slope);
    this.center = group(this.roll,0,.84);
    this.spin = group(this.center);
    this.frame = group(this.spin,0,-.84);
    this.deck=group(this.frame);
    this.rig=group(this.frame);
    this.body=group(this.rig);
    this.head=group(this.body,0,.556,.02);
    this.head.scale.set(.82,.86,.84);
    this.limbs=[-1,1].map(s=>({s,
      hip:new THREE.Vector3(), knee:new THREE.Vector3(), ankle:new THREE.Vector3(), boot:group(this.rig),
      shoulder:new THREE.Vector3(), elbow:new THREE.Vector3(), wrist:new THREE.Vector3()
    }));
    this.slide = this.tilt = this.lean = this.rise = 0;
  }
  // Follow the board-contact frame through a complete inversion. Rebuild
  // an orthonormal basis after interpolation so the rider stays rigid.
  onTrack(r) {
    const {side,up,back,work,axes}=this.mount;
    const {lo,t}=trackPoint(r.rail,r.grind.distance);
    const a=r.rail.path[lo],b=r.rail.path[lo+1];
    side.fromArray(a.side).lerp(work.fromArray(b.side),t).normalize();
    up.fromArray(a.up).lerp(work.fromArray(b.up),t);
    back.crossVectors(side,up).normalize();
    up.crossVectors(back,side);
    this.root.quaternion.setFromRotationMatrix(axes.makeBasis(side,up,back));
    this.root.position.set(r.x,r.course.slope(r.s)+r.h,-r.s).addScaledVector(up,.056);
  }
  update(r,dt) {
    const approach=dt>=2?immediate:damp;
    const c=r.course, a=r.air, grind=r.grind, half=r.pipe;
    const heading=Math.atan((c.center(r.s+1)-c.center(r.s-1))/2);
    const up = (c.slope(r.s+1)-c.slope(r.s-1))*.5;
    const lip=r.rail && !half && !r.rail.stunt ?
      (railHeight(r.rail,r.s+.16)-railHeight(r.rail,r.s-.16))/.32 : r.along||0;
    // Rotate the terrain normal into the frame of the curving piste.
    // Set the deck on the snow first, then tip it about its long axis.
    const cross=a?.landingCross??r.across??0;
    const along=a?.landingGrade??up+lip;
    const grade=along*Math.cos(heading);
    const bank=(cross/Math.cos(heading)-along*Math.sin(heading))/Math.hypot(1,grade);
    const airborne=a && !half ? ease(clamp((a.remaining??1)/.28,0,1)) : 0;
    const pitch = r.rail?.bridge ? grind.pitch : half ? Math.atan(up)+(a?Math.cos(half.angle)*clamp(r.vh*.013,-.1,.39):0) :
      mix(Math.atan(grade),clamp(r.vh*.023,-.24,.32),airborne);
    const hop=grind?.loft||0;
    this.slide = approach(this.slide, r.rail?1-hop:0,19,dt);
    this.rise = approach(this.rise, a ? half?1:airborne:hop,14,dt);
    this.tilt = approach(this.tilt, pitch,22,dt);
    this.lean = half ? half.angle-.045*r.turn*Math.cos(half.angle) :
      approach(this.lean,mix(clamp(Math.atan(bank),-.98,.98),r.turn*.09,airborne),22,dt);
    const feel = Math.sin(r.time*5.3);
    const pressure=half?r.turn:r.edge??r.turn;
    const edge=Math.abs(pressure);
    const load=(1-this.rise)*(1-this.slide);
    const carving=pressure*load;
    const skid=r.balance?.angle||0;
    const brace=Math.min(1,Math.abs(skid)*1.7);
    const balance=grind?.yaw?clamp(grind.yaw,-.68,.68):skid;
    const pose=specialPose(a||grind);
    const id=pose?.id, u=pose?.weight||0, phase=pose?.theta||0;
    const released = id && id!=='barrel' ? u : 0;
    const grab = (a?.gripPose||grind?.gripPose||0)*(1-released);
    const railPress=grind?.press || (a?.entryPress||0)*Math.exp(-13*(a?.t||0));
    const press=half ? half.crouch : r.ramp ? (r.ramp.pop?.38:.14)*(r.ramp.ready?.64:1) : 0;
    const airKick=a?Math.max(0,1-(a.t-a.kickTime)*2.8):0;
    const extended = id==='hand'||id==='super'||id==='rocket';
    const squat = Number.isFinite(r.squat) ? r.squat : 0;
    const crouch = clamp(.13+r.tuck*.41+edge*.21 + .42*this.rise + .37*grab +
      .85*squat + .3*brace + press + Math.abs(railPress)*.22 + airKick*.18 - (extended?.49:.11)*u,0,1);
    const caught=a?.edge||0;
    const rail = this.slide;
    const nose=r.yaw??r.turn*.72;
    const stance=.22*(1-Math.min(1,Math.abs(nose)*1.65))*(1-brace);
    const free=2.01-r.turn*.97+.085*Math.sin(r.time*1.6);
    const yaw=(half?1.78-r.turn*1.29-(r.yaw||0):mix(Math.PI/2+stance-nose,free,this.rise))+r.brake*.78;
    const tilt=half?.angle||0;
    this.root.position.set(c.center(r.s)+r.x-.066*Math.sin(tilt),c.slope(r.s)+r.h+.056*Math.cos(tilt),-r.s);
    // The gap rail curves across the slope. Turn the whole pose with it,
    // including presses and handplants, then release the edge on pop.
    if(r.rail?.stunt) {
      this.onTrack(r);
      this.slope.rotation.x=this.roll.rotation.z=0;
    }else{
      const path=a?.line===undefined?heading:mix(heading,Math.atan(a.line),airborne);
      const bearing=-path+(grind?.yaw || (a?.railYaw ? a.railYaw*Math.exp(-10*a.t) : 0));
      this.root.rotation.set(0,bearing,0);
      this.slope.rotation.x = this.tilt;
      this.roll.rotation.z = this.lean;
    }
    const roll=id==='barrel' ? phase : id==='vortex'?phase*2:0;
    const cork=a?.spin.duration && a?.flip.duration?Math.sin(a.flip.angle*.5)*.53:0;
    this.center.rotation.set((a?.flip.angle||0)+caught*.38+(id==='vortex'?.82*u:0),0,
      grab*.34*(1-rail) + this.rise*.13*Math.sin((a?.t||0)*4) + roll+cork,'ZXY');
    // Pivot on the rail edge, keeping the low end of a pressed board in
    // contact as the opposite end comes up. Let go gradually on a pop.
    const bite=half?0:carving*.49*(1-.42*(r.skid||0));
    this.frame.rotation.set(bite,0,railPress*.45);
    this.frame.position.set(railPress*.26,-.84+Math.abs(Math.sin(railPress*.45))*.65+.14*Math.abs(Math.sin(bite)),0);
    this.spin.rotation.y=mix(yaw,Math.PI-.08,r.rail?.loop?rail*.21:rail)+(a?.spin.angle||grind?.spin.angle||0)+
      this.rise*(.35+grab*.31)+caught*.84 + (id==='vortex'?phase:0);
    const {rig,deck}=this;
    deck.position.set(0,0,0); deck.rotation.set(0,0,0,'YXZ');
    rig.position.set(0,0,0); rig.rotation.set(0,0,0,'ZXY');
    let plant=0;
    if (id==='barrel') {
      this.spin.rotation.y+=.42*u;
    } else if (id==='kick') {
      deck.position.y=-.32*u;
      deck.rotation.x=phase*2;
      deck.rotation.z=.19*u;
      rig.position.y=.19*u;
    } else if (id==='heli') {
      deck.position.y=-.31*u;
      deck.rotation.y=phase*3;
      rig.position.y=.21*u;
    } else if (id==='orbit') {
      deck.position.set(Math.sin(phase)*1.17*u,(.63+.23*Math.sin(phase*2))*u,Math.cos(phase)*1.19*u);
      deck.rotation.set(phase*2,phase,.59*Math.sin(phase),'YXZ');
      rig.position.y=.17*u;
    } else if (id==='super') {
      rig.rotation.z=-1.49*u;
      rig.position.set(-1.08*u,1.11*u,0);
      deck.position.set(.99*u,.54*u,.1*u);
      deck.rotation.z=.1*u;
    } else if (id==='hand') {
      const t=pose.t;
      const inverted=ease(clamp(Math.min(t,1-t)*3.13,0,1));
      const angle=t<.5?inverted*Math.PI:TAU-inverted*Math.PI;
      rig.rotation.z=angle;
      rig.position.set(.924*Math.sin(angle),.924*(1-Math.cos(angle))+.25*Math.sin(angle)**2,0);
      plant=inverted;
    } else if (id==='rocket') {
      rig.position.set(-.26*u,.21*u,0);
      rig.rotation.z=.15*u;
      deck.position.set(.59*u,.76*u,.15*u);
      deck.rotation.z=1.51*u;
    } else if(id==='vortex') {
      deck.position.y=-.26*u;
      deck.rotation.y=-phase*2;
      deck.rotation.x=phase*2;
      rig.position.y=.18*u;
    }
    const hipY = .88-.31*crouch + .009*feel;
    const hipZ = -.075 - .115*crouch + r.turn*.046;
    const hipX = -.012 - carving*.079 - r.brake*.09;
    this.body.position.set(hipX,hipY,hipZ);
    this.body.rotation.set(.24+.46*crouch + r.turn*.073-.28*plant,.53-.22*grab-.46*plant+carving*.13,-.09-carving*.16+balance*.18,'YXZ');
    this.head.rotation.set(-.19-.34*crouch,.74-r.turn*.29+balance*.34,.04-r.turn*.075,'YXZ');
    this.body.updateMatrix();
    for (const b of this.limbs) {
      const s=b.s;
      b.ankle.set(s*.324,.203,-.023);
      b.boot.position.copy(b.ankle);
      b.boot.quaternion.identity();
      b.hip.set(hipX+.138*s,hipY-.015,hipZ-.061*s);
      b.knee.set(.292*s + hipX*.44,hipY*.45+.164,.114+.168*crouch-.09*s);
      const heel = a?.grip==='Melon'||a?.grip==='Stalefish';
      const nose = a?.grip==='Tail grab'||a?.grip==='Nose grab';
      const hand = (a?.grip==='Tail grab'||a?.grip==='Melon' ? -1 : 1)===s ? grab:0;
      const stabilize = .154*rail + .14*this.rise + .13*brace;
      b.shoulder.set(.216*s,.377,0).applyMatrix4(this.body.matrix);
      b.wrist.set(
        mix(s*(.59+stabilize-r.tuck*.28)-.15*r.tuck-.105*edge, (nose?.8:.06)*s,hand),
        mix(hipY+.017+.069*feel*s+.14*r.turn*s+stabilize*1.93+balance*s*.21+(s<0?.21*grab:0)-.09*r.tuck,.08,hand),
        mix(s<0?.087:.25,heel?-.174:.185,hand));
      if(plant) b.wrist.lerp(vec.set(.31*s,1.672,0),plant);
      if(id==='super' && s===1)b.wrist.lerp(vec.set(.60,1.78,.16),u);
      if(id==='rocket' && s===1)b.wrist.lerp(vec.set(.723,1.19,.16),u);
      // Bend the elbow in a plane perpendicular to shoulder-to-glove.
      // Keep the sleeves a consistent length as weight shifts or a
      // hand reaches down for a grab, even at full extension.
      vec.subVectors(b.wrist,b.shoulder);
      const reach=vec.length();
      vec.normalize();
      b.elbow.set(s*(.47+.27*hand),-.61+r.tuck*.34+plant,.42*hand-.72);
      b.elbow.addScaledVector(vec,-vec.dot(b.elbow)).normalize();
      const bend=Math.sqrt(Math.max(.0004,.342**2-(reach*.5)**2));
      b.elbow.multiplyScalar(bend).addScaledVector(b.shoulder,.49).addScaledVector(b.wrist,.51);
    }
  }
}
