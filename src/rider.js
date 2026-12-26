import * as THREE from 'three';
import { Geo, group, paint, poly } from './geometry.js';
import { trackPoint } from './mega.js';
import { specialPose } from './tricks.js';
import { FALL } from './landing.js';
import { damp, mix, clamp, ease, TAU, railHeight } from './course.js';

const black='#101722', dark='#171f34', pant='#25344a', blue='#374762', belt='#070e1a';
const jacket='#f86610', flare='#ff8019', sun='#ffac42', red='#d8450a';
const snow='#fbfcff', silver='#c2d7e5', cyan='#16f4ff';

function deckTexture() {
  return paint(1024,192,(ctx,w,h) => {
    ctx.fillStyle='#0bd3cf'; ctx.fillRect(0,0,w,h);
    poly(ctx,'#018abb',[0,128,500,65,368,120,1024,4,1024,192,0,192]);
    poly(ctx,'#063464',[0,190,192,48,225,77,310,20,376,67,437,43,534,112,678,51,708,74,819,15,930,116,1024,90,1024,192]);
    poly(ctx,snow,[0,190,192,48,225,77,310,20,376,67,437,43,534,112,432,64,455,91,393,74,307,32,276,95,284,55,190,108,201,87]);
    poly(ctx,snow,[427,170,678,51,708,74,819,15,930,116,812,49,818,67,770,56,733,99,693,87,644,88]);
    poly(ctx,jacket,[0,146,533,12,213,128,355,92,94,192,0,192]);
    poly(ctx,jacket,[552,192,939,37,883,80,1024,15,1024,114,779,192]);
    poly(ctx,snow,[379,176,612,77,535,142,835,71,614,162,632,145,509,172,548,127]);
  });
}

function makeBoard(root, lit, boots) {
  const g = new Geo(), base = new Geo();
  const segment = (t, side, height) => {
    const u = clamp((Math.abs(t)-.755)/.245,0,1);
    const edge = Math.sqrt(Math.max(0,1-Math.max(0,(u-.46)/.54)**2));
    return [t*.932,.045+u*u*.119 + height, side*(.152 + t*t*.036)*edge];
  };
  for (let i=0;i<48;i++) {
    const a = i/24-1, b = (i+1)/24-1;
    const points = h => [segment(a,1,h),segment(b,1,h),segment(b,-1,h),segment(a,-1,h)];
    for (const height of [.012,-.031]) {
      const pts = points(height);
      const uv = pts.map(([x,,z])=>[.5+x/1.87,.5-z/.38]);
      base.panel(...pts,'#ffffff',...uv);
    }
    for (const s of [-1,1]) {
      g.quad(segment(a,s,-.03),segment(b,s,-.03),segment(b,s,.012),segment(a,s,.012), Math.abs(a)<.72?belt:cyan);
      g.quad(segment(a,s,.014),segment(b,s,.014),segment(b,s*.94,.014),segment(a,s*.94,.014), snow);
    }
  }
  const deck = deckTexture();
  const material = new THREE.MeshBasicMaterial({ map:deck, side:THREE.DoubleSide });
  base.mesh(material,root);
  for (const s of [-1,1]) {
    const shoe = group(boots,s*.324,.071,0);
    shoe.rotation.y=s*.235;
    const parts = new Geo();
    parts.box(0,.013,0,.219,.036,.394,cyan);
    parts.box(0,.04,.01,.199,.049,.392,black);
    parts.rings([
      [.038,.102,.194,0,.02],[.096,.1,.189,0,.024],
      [.116,.097,.163,0,.009],[.173,.095,.113,0,-.02],
      [.294,.109,.1,0,-.027]
    ],(j,i)=>j===0?belt:i===1 || i===8?pant:dark,10);
    parts.box(0,.11,.128,.218,.07,.068,black);
    parts.box(0,.153,.123,.174,.017,.044,silver);
    parts.box(0,.181,0,.233,.065,.143,belt);
    for (const side of [-1,1]) {
      parts.box(side*.112,.19,0,.022,.046,.12,silver);
      parts.box(side*.124,.19,.018,.012,.026,.057,black);
      parts.box(side*.091,.119,-.127,.024,.185,.063,dark);
    }
    parts.box(0,.18,-.129,.177,.219,.054,black);
    parts.box(0,.29,-.132,.156,.046,.034,cyan);
    parts.mesh(lit,shoe);
  }
  return g.mesh(lit,root);
}
function makeBody(parent, lit) {
  const torso=group(parent);
  const a=new Geo();
  a.rings([
    [-.13,.2,.155],[-.052,.24,.171],[0,.248,.178],[.017,.256,.184],
    [.081,.27,.193],[.116,.247,.182],[.18,.257,.177],
    [.335,.251,.18],[.41,.272,.174],[.47,.184,.137],[.51,.146,.12]
  ],(j,i)=>{
    if (j===0) return dark;
    if (j===1) return belt;
    if (j===2) return red;
    if (j===4) return i%3===0?jacket:red;
    if (j===7 && i>3 && i<10) return red;
    if(j===3 || j===5)return i%4===2?'#e45509':jacket;
    return j===8?flare:jacket;
  },14);
  a.box(0,.222,.18,.019,.424,.017,black);
  a.box(.009,.316,.191,.011,.085,.011,silver);
  // Panel seams, storm pockets and the mountain patch on the back.
  for (const side of [-1,1]) {
    a.pipe([side*.165,.223,.133],[side*.106,.103,.172],.009,black);
    a.pipe([side*.174,.223,.128],[side*.115,.103,.17],.006,sun);
    a.pipe([side*.178,.275,-.134],[side*.211,.196,-.11],.006,red);
  }
  a.tri([.132,.183,-.187],[-.132,.183,-.187],[.04,.324,-.186],snow);
  a.tri([-.022,.183,-.19],[-.159,.183,-.19],[-.079,.284,-.19],snow);
  a.tri([.074,.18,-.192],[-.04,.18,-.192],[.033,.243,-.192],jacket);
  a.rings([[.375,.133,.112,0,-.128],[.436,.216,.16,0,-.104],
    [.511,.224,.135,0,-.129],[.54,.179,.141,0,-.084]],
      (j,i)=>j===0?red:j===2?sun:i>6?flare:jacket,14);
  a.rings([[.477,.137,.123],[.559,.151,.133],[.581,.131,.126]],black,12);
  a.mesh(lit,torso);
  return torso;
}
function makeHelmet(parent,lit) {
  const head = group(parent,0,.556,.02);
  head.scale.set(.82,.86,.84);
  const a = new Geo();
  a.rings([[-.04,.121,.135,0,.034],[.028,.153,.164,0,.026],
    [.118,.17,.17,0,.01],[.17,.168,.175]],(j,i)=>i===0?dark:black,16);
  a.rings([[.056,.178,.187,0,-.02],[.07,.205,.214,0,-.013],
    [.157,.216,.224],[.206,.214,.231],[.267,.19,.212],
    [.313,.144,.154],[.337,.078,.086],[.342,.043,.046]],
    (j,i)=>j===0?belt:j===1?black:j===2?(i===4?dark:black):snow,18);
  for (const s of [-1,1]) {
    a.ball(s*.161,.057,-.018,.037,.078,.075,black,10,4);
    a.box(s*.108,.14,-.184,.042,.09,.03,dark,-s*.6);
    a.pipe([.062*s,.317,.039],[.088*s,.28,-.116],.012,black,5);
    a.pipe([.037*s,.254,-.203],[.091*s,.249,-.181],.009,black,5);
    a.pipe([.219*s,.132,-.02],[.219*s,.132,.066],.015,silver,4);
  }
  // Wraparound iridescent goggle lens with a continuous frame.
  const lens = new Geo();
  function lensPt(i,height,d) {
    const angle = i/8*1.21;
    return [(.203+d)*Math.sin(angle),.151+height+((height<0 && Math.abs(i)<2)?.022*(2-Math.abs(i)):0),
      .035+(.21+d)*Math.cos(angle)];
  }
  const colors = ['#003971','#0077a2','#0da4c5','#21cadc','#168ebb','#056ea0','#014879','#042449'];
  for (let i=-8;i<8;i++) {
    const band = (obj, top,bot,dep,c) => obj.quad(lensPt(i,bot,dep),lensPt(i+1,bot,dep),
      lensPt(i+1,top,dep),lensPt(i,top,dep),c);
    band(a,.078,-.081,.008,belt);
    band(a,.069,-.073,.014,silver);
    band(lens,.057,-.057,.018,colors[Math.abs(i+1)%8]);
    band(lens,.054,.032,.019,i===-3||i===4?'#fffbd5':'#69e0ed');
    band(lens,-.018,-.051,.019,i%3===0?'#13628b':'#0c4768');
  }
  a.mesh(lit,head);
  lens.mesh(new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}),head);
  return head;
}

function limb(parent,lit,rows,colors) {
  const g = new Geo();
  g.rings(rows,(j,i)=>typeof colors[j]==='function'? colors[j](i) : colors[j],10);
  return g.mesh(lit,parent);
}
const axisY = new THREE.Vector3(0,1,0), vec = new THREE.Vector3();
function setBone(part,a,b) {
  part.position.copy(a);
  vec.subVectors(b,a);
  part.scale.y=vec.length();
  part.quaternion.setFromUnitVectors(axisY,vec.normalize());
}
function armLeg(parent,lit,s) {
  const top = limb(parent,lit,[[-.1,.123,.123],[.18,.145,.152],[.48,.144,.144],
    [.58,.14,.146],[.85,.126,.128],[1.15,.097,.119]],
    [dark,pant,pant,pant,dark]);
  const calf = limb(parent,lit,[[-.13,.109,.112],[.1,.13,.14],[.29,.122,.118],
    [.45,.137,.135],[.56,.126,.134],[.85,.134,.125],[1.07,.12,.119]],
    [pant,i=>i===0?blue:pant,dark,pant,pant,dark]);
  const upper = limb(parent,lit,[[-.25,.075,.075],[-.06,.125,.128],[.22,.123,.126],
    [.4,.117,.115],[.53,.117,.125],[.72,.103,.111],[1.18,.093,.085]],
    [flare,jacket,jacket,s===1?dark:flare,jacket,red]);
  const lower = limb(parent,lit,[[-.15,.078,.086],[.12,.107,.109],[.23,.101,.101],
    [.5,.103,.105],[.78,.094,.093],[.88,.089,.091],[1,.082,.08]],
    [jacket,red,jacket,flare,jacket,black]);
  const gloveGeo = new Geo();
  gloveGeo.ball(0,.071,0,.084,.119,.07,black,9,5);
  gloveGeo.ball(-.06,.047,.043,.041,.065,.043,dark,7,4);
  gloveGeo.rings([[-.04,.081,.081],[.006,.087,.088],[.021,.077,.073]],(j)=>j?dark:blue,9);
  const glove = gloveGeo.mesh(lit,parent);
  return { top,calf,upper,lower,glove,s,
    hip:new THREE.Vector3(), knee:new THREE.Vector3(), ankle:new THREE.Vector3(s*.324,.203,-.023),
    shoulder:new THREE.Vector3(), elbow:new THREE.Vector3(), wrist:new THREE.Vector3() };
}

export class Rider {
  constructor(scene) {
    this.root = group(scene);
    this.mount={side:new THREE.Vector3(),up:new THREE.Vector3(),back:new THREE.Vector3(),
      work:new THREE.Vector3(),axes:new THREE.Matrix4()};
    this.slope = group(this.root);
    this.roll = group(this.slope);
    this.center = group(this.roll,0,.84);
    this.spin = group(this.center);
    this.frame = group(this.spin,0,-.84);
    const lit = new THREE.MeshLambertMaterial({side:THREE.DoubleSide,vertexColors:true,flatShading:false});
    // Keep boots with the skeleton when a trick releases the board.
    this.deck=group(this.frame);
    this.rig=group(this.frame);
    makeBoard(this.deck,lit,this.rig);
    this.body = makeBody(this.rig,lit);
    this.head = makeHelmet(this.body,lit);
    this.limbs = [-1,1].map(side=>armLeg(this.rig,lit,side));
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
    const c=r.course, a=r.air, grind=r.grind, half=r.pipe;
    const heading=Math.atan((c.center(r.s+1)-c.center(r.s-1))/2);
    const ramp = r.ramp ? c.objects[r.ramp.id] : null;
    const up = (c.slope(r.s+1)-c.slope(r.s-1))*.5;
    let lip=0;
    if (ramp) lip=ramp.height*(1.75+1.5*(r.s-ramp.s)/ramp.len)/ramp.len;
    if(r.rail && !half && !r.rail.stunt)lip=(railHeight(r.rail,r.s+.16)-railHeight(r.rail,r.s-.16))/.32;
    const pitch = r.rail?.bridge ? grind.pitch : half ? Math.atan(up)+(a?Math.cos(half.angle)*clamp(r.vh*.013,-.1,.39):0) :
      a ? clamp(r.vh*.023,-.24,.32) : Math.atan(up+lip);
    this.slide = damp(this.slide, r.rail?1:0,19,dt);
    this.rise = damp(this.rise, a ? 1:0,14,dt);
    this.tilt = damp(this.tilt, pitch,18,dt);
    const bankAngle = (c.bank(r.x+.1,r.s)-c.bank(r.x-.1,r.s))*5;
    this.lean = half ? half.angle-.045*r.turn*Math.cos(half.angle) : damp(this.lean, a ? r.turn*.09 : Math.atan(bankAngle) - r.turn*.215,11,dt);
    const feel = Math.sin(r.time*5.3);
    const edge=Math.abs(r.turn);
    const load=(1-this.rise)*(1-this.slide);
    const carving=r.turn*load;
    const balance=grind?.yaw?clamp(grind.yaw,-.68,.68):0;
    const pose=specialPose(a||grind);
    const id=pose?.id, u=pose?.weight||0, phase=pose?.theta||0;
    const released = id && id!=='barrel' ? u : 0;
    const grab = (a?.gripPose||grind?.gripPose||0)*(1-released);
    const railPress=grind?.press || (a?.entryPress||0)*Math.exp(-13*(a?.t||0));
    const press=half ? half.crouch : r.ramp?.pop ? .32 : 0;
    const airKick=a?Math.max(0,1-(a.t-a.kickTime)*2.8):0;
    const extended = id==='hand'||id==='super'||id==='rocket';
    const squat = Number.isFinite(r.squat) ? r.squat : 0;
    const crouch = clamp(.13+r.tuck*.41+edge*.21 + .42*this.rise + .37*grab +
      .63*squat + press + Math.abs(railPress)*.22 + airKick*.18 - (extended?.49:.11)*u,0,1);
    // The nose catches, the rider folds onto the snow and then braces
    // to get up. Keep the board crosswise while sliding down the slope.
    const elapsed=FALL-r.crash;
    const crash=r.crash?ease(clamp(Math.min(elapsed/.22,r.crash/.46),0,1)):0;
    const tumble=crash*(r.fallSide||1);
    const caught=a?.edge||0;
    const rail = this.slide;
    const yaw = (half?1.78-r.turn*1.29:2.01-r.turn*.97) + .085*Math.sin(r.time*1.6) + r.brake*.78;
    const tilt=half?.angle||0;
    this.root.position.set(c.center(r.s)+r.x-.066*Math.sin(tilt),c.slope(r.s)+r.h+.056*Math.cos(tilt),-r.s);
    // The gap rail curves across the slope. Turn the whole pose with it,
    // including presses and handplants, then release the edge on pop.
    if(r.rail?.stunt) {
      this.onTrack(r);
      this.slope.rotation.x=this.roll.rotation.z=0;
    }else{
      const bearing=-heading+(grind?.yaw || (a?.railYaw ? a.railYaw*Math.exp(-10*a.t) : 0));
      this.root.rotation.set(0,bearing,0);
      this.slope.rotation.x = this.tilt;
      this.roll.rotation.z = this.lean;
    }
    const roll=id==='barrel' ? phase : id==='vortex'?phase*2:0;
    const cork=a?.spin.duration && a?.flip.duration?Math.sin(a.flip.angle*.5)*.53:0;
    this.center.rotation.set((a?.flip.angle||0)+crash*1.49+caught*.38+(id==='vortex'?.82*u:0),0,
      grab*.34*(1-rail) + this.rise*.13*Math.sin((a?.t||0)*4) - tumble*.11 + roll+cork,'ZXY');
    this.center.position.y=.84-crash*.52+.065*crash*Math.sin(elapsed*18);
    // Pivot on the rail edge, keeping the low end of a pressed board in
    // contact as the opposite end comes up. Let go gradually on a pop.
    this.frame.rotation.z=railPress*.45;
    this.frame.position.x=railPress*.26;
    this.frame.position.y=-.84+Math.abs(Math.sin(railPress*.45))*.65;
    const twist=mix(yaw,Math.PI-.08,r.rail?.loop?rail*.21:rail)+(a?.spin.angle||grind?.spin.angle||0)+
      this.rise*(.35+grab*.31)+caught*.84 + (id==='vortex'?phase:0);
    this.spin.rotation.y=mix(twist,Math.PI+.16*tumble,crash);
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
      b.hip.set(hipX+.138*s,hipY-.015,hipZ-.061*s);
      b.knee.set(.292*s + hipX*.44,hipY*.45+.164,.114+.168*crouch-.09*s);
      setBone(b.top,b.hip,b.knee); setBone(b.calf,b.knee,b.ankle);
      const heel = a?.grip==='Melon'||a?.grip==='Stalefish';
      const nose = a?.grip==='Tail grab'||a?.grip==='Nose grab';
      const hand = (a?.grip==='Tail grab'||a?.grip==='Melon' ? -1 : 1)===s ? grab:0;
      const stabilize = .154*rail + .14*this.rise;
      b.shoulder.set(.216*s,.377,0).applyMatrix4(this.body.matrix);
      b.wrist.set(
        mix(s*(.59+stabilize-r.tuck*.28)-.15*r.tuck-.105*edge, (nose?.8:.06)*s,hand),
        mix(hipY+.017+.069*feel*s+.14*r.turn*s+stabilize*1.93+balance*s*.21+(s<0?.21*grab:0)-.09*r.tuck,.08,hand),
        mix(s<0?.087:.25,heel?-.174:.185,hand));
      if(plant) b.wrist.lerp(vec.set(.31*s,1.672,0),plant);
      if(id==='super' && s===1)b.wrist.lerp(vec.set(.60,1.78,.16),u);
      if(id==='rocket' && s===1)b.wrist.lerp(vec.set(.723,1.19,.16),u);
      if(crash)b.wrist.lerp(vec.set(.55*s,hipY+.37,-.24),crash);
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
      setBone(b.upper,b.shoulder,b.elbow);
      setBone(b.lower,b.elbow,b.wrist);
      b.glove.position.copy(b.wrist);
      b.glove.quaternion.copy(b.lower.quaternion);
    }
  }
}
