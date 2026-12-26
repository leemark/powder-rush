import * as THREE from 'three';
import { Geo, group, paint, poly } from './geometry.js';
import { Pose } from './pose.js';
import { board, jacket as torsoShape, hips, shoulders, helmet, elbows, wrists, knees, ankles } from './ragdoll.js';
import { DECK_CENTER } from './loose-board.js';
import { clamp } from './course.js';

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

function makeBoard(root, lit, limbs) {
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
  for (const {s,boot} of limbs) {
    // The binding and highback travel with the deck. The boots stay
    // on the shins, including during a kickflip and a blown landing.
    const yaw=s*.235;
    g.box(s*.324,.067,0,.232,.034,.333,belt,yaw);
    g.box(s*.324-.14*Math.sin(yaw),.20,-.14*Math.cos(yaw),.177,.219,.054,black,yaw);
    g.box(s*.324-.14*Math.sin(yaw),.318,-.14*Math.cos(yaw),.156,.046,.034,cyan,yaw);
    const shoe = group(boot,0,-.132,.023);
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
    parts.mesh(lit,shoe);
  }
  return g.mesh(lit,root);
}
function makeBody(torso,lit) {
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
}
function makeHelmet(head,lit) {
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
  return {top,calf,upper,lower,glove};
}

const deckOrigin=new THREE.Vector3(),torsoOrigin=new THREE.Vector3(),pivot=new THREE.Vector3();
const normal=new THREE.Vector3(),deckLocal=new THREE.Quaternion(),surface=new THREE.Quaternion();
const target=new THREE.Quaternion();

// Reconstruct the skeleton in binding space while strapped in, and
// around the centre of mass when the legs can move independently.
export function poseFall(pose,r) {
  const {frame,spin,body,head,limbs}=pose;
  const f=r.fall,points=f.p;
  const weight=f.recovery?.weight??1;
  if(f.loose)deckOrigin.copy(f.centroid);
  else board.position(points,f.deck,deckOrigin);
  torsoShape.position(points,f.body,torsoOrigin);
  spin.updateWorldMatrix(true,false);
  pivot.setFromMatrixPosition(spin.matrixWorld);
  pivot.x-=r.course.center(r.s)+r.x;
  pivot.y-=r.course.slope(r.s)+r.h;
  pivot.z+=r.s;
  surface.setFromRotationMatrix(spin.matrixWorld).invert();
  pivot.applyQuaternion(surface);
  surface.multiply(f.surface);
  frame.quaternion.multiplyQuaternions(surface,f.recovery?.deck || f.deck);
  frame.position.lerp(vec.copy(deckOrigin).applyQuaternion(surface).sub(pivot),weight);
  deckLocal.copy(f.deck).invert();
  body.position.lerp(vec.subVectors(torsoOrigin,deckOrigin).applyQuaternion(deckLocal),weight);
  if(f.recovery)body.quaternion.copy(f.recovery.body);
  else body.quaternion.multiplyQuaternions(deckLocal,f.body);
  vec.subVectors(points[helmet],torsoOrigin).applyQuaternion(target.copy(f.body).invert());
  vec.sub(head.position).normalize();
  target.setFromUnitVectors(axisY,vec);
  target.multiply(deckLocal.setFromAxisAngle(axisY,.48));
  head.quaternion.slerp(target,weight);
  deckLocal.copy(f.deck).invert();
  function joint(value,point) {
    value.lerp(vec.subVectors(points[point],deckOrigin).applyQuaternion(deckLocal),weight);
  }
  for(let i=0;i<2;i++){
    const b=limbs[i];
    joint(b.hip,hips[i]);
    joint(b.knee,knees[i]);
    if(f.loose){
      joint(b.ankle,ankles[i]);
      b.boot.position.copy(b.ankle);
      target.setFromUnitVectors(axisY,vec.subVectors(b.knee,b.ankle).normalize());
      b.boot.quaternion.slerp(target,weight);
    }
    joint(b.shoulder,shoulders[i]);
    joint(b.elbow,elbows[i]);
    joint(b.wrist,wrists[i]);
  }
  // Brace against the snow as the board comes back underneath. Slerping
  // an inverted board around its centre can otherwise bury the nose.
  if(weight<1){
    normal.copy(axisY).applyQuaternion(surface);
    const height=pivot.add(frame.position).dot(normal);
    const n=vec.copy(normal).applyQuaternion(target.copy(frame.quaternion).invert());
    const top=torsoOrigin.set(0,.133,.02).applyQuaternion(head.quaternion).add(head.position)
      .applyQuaternion(body.quaternion).add(body.position);
    let low=Math.min(body.position.dot(n)-.14,top.dot(n)-.18);
    if(!f.loose)low=Math.min(low,.104*n.y-.916*Math.abs(n.x)-.15*Math.abs(n.z)-.029,
      .048*n.y-.73*Math.abs(n.x)-.15*Math.abs(n.z)-.03);
    for(const b of limbs)low=Math.min(low,b.ankle.dot(n)-.15,b.knee.dot(n)-.13,b.wrist.dot(n)-.1,b.elbow.dot(n)-.1,b.shoulder.dot(n)-.15);
    if(height+low<0)frame.position.addScaledVector(normal,-height-low);
  }
  if(f.loose){
    const {position,orientation}=f.loose;
    const {deck}=pose;
    deck.position.copy(position).sub(vec.set(0,DECK_CENTER,0).applyQuaternion(orientation));
    frame.worldToLocal(deck.position);
    deck.quaternion.copy(frame.getWorldQuaternion(target).invert()).multiply(orientation);
  }
}

export class Rider extends Pose {
  constructor(scene) {
    super(scene);
    const lit = new THREE.MeshLambertMaterial({side:THREE.DoubleSide,vertexColors:true,flatShading:false});
    makeBoard(this.deck,lit,this.limbs);
    makeBody(this.body,lit);
    makeHelmet(this.head,lit);
    for(const b of this.limbs)Object.assign(b,armLeg(this.rig,lit,b.s));
  }
  update(r,dt) {
    super.update(r,dt);
    if(r.fall)poseFall(this,r);
    for(const b of this.limbs){
      setBone(b.top,b.hip,b.knee);
      setBone(b.calf,b.knee,b.ankle);
      setBone(b.upper,b.shoulder,b.elbow);
      setBone(b.lower,b.elbow,b.wrist);
      b.glove.position.copy(b.wrist);
      b.glove.quaternion.copy(b.lower.quaternion);
    }
  }
}
