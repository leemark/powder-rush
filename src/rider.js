import * as THREE from 'three';
import { Geo, group, paint, poly } from './geometry.js';
import { Pose } from './pose.js';
import { board, jacket as torsoShape, hips, shoulders, helmet, elbows, wrists, knees, ankles } from './ragdoll.js';
import { DECK_CENTER } from './loose-board.js';
import { clamp, rng } from './course.js';
import { anorak, outfit } from './outerwear.js';

const black='#101722', dark='#171f34', pant='#25344a', blue='#374762', belt='#070e1a';
const jacket='#ff6314';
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
    // Scuffed wax, edge grind marks and grains of powder.
    const rand=rng(21550);
    for(let i=0;i<1440;i++){
      const x=w*rand(),y=h*rand();
      ctx.fillStyle=i%3?'#ffffff1f':'#06273025';
      ctx.fillRect(x,y,rand()**4*156,.8+rand());
    }
    for(let i=0;i<2850;i++) {
      const x=w*rand(),y=h*rand(),r=rand()**4*3+.5;
      ctx.fillStyle='rgba(248,253,255,'+(rand()*.75)+')';
      ctx.fillRect(x,y,r,r);
    }
    for(const s of [-1,1]){
      const x=512+s*179;
      const shade=ctx.createRadialGradient(x,96,46,x,96,114);
      shade.addColorStop(0,'#06213980');
      shade.addColorStop(1,'#09264000');
      ctx.fillStyle=shade;
      ctx.fillRect(x-114,0,228,192);
    }
  });
}

function makeBoard(root, lit, limbs, solid) {
  const g = new Geo(), base = new Geo();
  const segment = (t, side, height) => {
    const u = clamp((Math.abs(t)-.755)/.245,0,1);
    const edge = Math.sqrt(Math.max(0,1-Math.max(0,(u-.35)/.65)**2));
    return [t*.932,.045+u*u*.119 + height, side*(.152 + t*t*.036)*edge];
  };
  for (let i=0;i<48;i++) {
    const a = i/24-1, b = (i+1)/24-1;
    const points = h => [segment(a,1,h),segment(b,1,h),segment(b,-1,h),segment(a,-1,h)];
    for (const height of [.01,-.016]) {
      const pts = points(height);
      const uv = pts.map(([x,,z])=>[.5+x/1.87,.5-z/.38]);
      base.panel(...pts,'#ffffff',...uv);
    }
    for (const s of [-1,1]) {
      g.quad(segment(a,s,-.016),segment(b,s,-.016),segment(b,s,.012),segment(a,s,.012), Math.abs(a)<.78?belt:silver);
      g.quad(segment(a,s,.014),segment(b,s,.014),segment(b,s*.94,.014),segment(a,s*.94,.014), snow);
    }
  }
  const deck = deckTexture();
  const material = new THREE.MeshLambertMaterial({map:deck, side:THREE.DoubleSide});
  base.mesh(material,root);
  for (const {s,boot} of limbs) {
    // The binding and highback travel with the deck. The boots stay
    // on the shins, including during a kickflip and a blown landing.
    const yaw=s*.235;
    const at=(x,y,z)=>[s*.324+x*Math.cos(yaw)+z*Math.sin(yaw),y,z*Math.cos(yaw)-x*Math.sin(yaw)];
    g.box(s*.324,.068,0,.208,.029,.294,belt,yaw);
    // The binding cups the heel and tapers up behind the boot.
    for(let j=-3;j<3;j++){
      const back=(k,y,h)=>at(Math.sin(k*.37)*.112,h,y-Math.cos(k*.37)*.11);
      for(const [lo,hi,col] of [[.069,.25,black],[.25,.308,dark],[.308,.322,cyan],[.322,.334,black]]){
        const p=(k,h)=>back(k,-.057-h*.088,h-.022*(k/3)**2);
        g.quad(p(j,lo),p(j+1,lo),p(j+1,hi),p(j,hi),col);
      }
    }
    const shoe = group(boot,0,-.135,.019);
    shoe.rotation.y=yaw;
    const parts = new Geo();
    parts.rings([
      [.002,.087,.162,0,.015],[.012,.099,.173,0,.022],
      [.022,.1,.175,0,.023],[.04,.104,.178,0,.027],
      [.078,.096,.172,0,.024],[.101,.093,.149,0,.01],
      [.152,.087,.118,0,-.013],[.209,.099,.105,0,-.02],[.282,.099,.1,0,-.022]
    ],j=>[belt,'#349fab','#52637a',black,dark,black,pant,dark][j],12);
    for(let j=0;j<4;j++){
      const h=.104+j*.024,z=.176-j*.022;
      parts.pipe([-.054,h,z],[.054,h+.02,z-.022],.006,'#8193a9',4);
    }
    for (const side of [-1,1]) {
      parts.box(side*.098,.13,-.035,.019,.058,.1,black);
      parts.box(side*.107,.136,-.022,.014,.03,.057,silver);
      parts.box(side*.094,.09,-.097,.019,.145,.056,dark,-side*.48);
      for(const [y,z,d] of [[.109,.132,.054],[.171,.067,.059]]){
        parts.pipe([side*.11,y*.55,z-d*1.34],[side*.066,y,z],d*.44,belt,6);
        parts.box(0,y+.003,z,.143,.019,d,black);
      }
    }
    parts.mesh(solid,shoe);
  }
  return g.mesh(lit,root);
}
function makeHelmet(head,lit) {
  const a=new Geo();
  const fit=group(head);
  fit.scale.set(.92,.96,.94);
  // Balaclava, cheek pieces, moulded white shell and inset strap.
  a.rings([[-.063,.118,.13,0,.02],[-.006,.14,.149,0,.036],[.082,.163,.186,0,.026],
    [.12,.174,.176,0,.016],[.172,.159,.17]],(j,i)=>i===0||i===15?dark:black,16);
  a.rings([[.059,.175,.18,0,-.02],[.077,.198,.207,0,-.015],[.142,.215,.227,0,-.005],
    [.173,.218,.234],[.218,.215,.23],[.27,.193,.21],[.314,.146,.159],
    [.34,.088,.09],[.35,.026,.028]],
    j=>j===0?belt:j===1?'#8ea3b7':j===2?'#d8e4ed':'#edf3f9',22);
  a.rings([[.091,.211,.219,0,-.012],[.102,.219,.224,0,-.011],
    [.166,.221,.237,0,-.004],[.178,.222,.237,0,-.004]],j=>j===1?black:dark,24);
  a.box(0,.132,-.238,.041,.105,.023,belt);
  a.box(0,.132,-.251,.027,.054,.008,blue);
  for (const s of [-1,1]) {
    a.ball(s*.163,.054,-.005,.038,.083,.085,black,10,5);
    a.pipe([s*.177,.088,.097],[s*.112,-.022,.128],.013,dark,5);
    a.pipe([s*.163,.106,.112],[s*.132,.075,.162],.007,silver,4);
    a.pipe([s*.066,.336,.078],[s*.064,.348,-.043],.011,black,6);
    a.pipe([s*.067,.348,-.044],[s*.075,.314,-.135],.011,black,6);
    a.pipe([s*.119,.307,.072],[s*.125,.312,-.058],.009,dark,5);
    a.pipe([s*.041,.249,-.216],[s*.11,.241,-.19],.009,dark,5);
    a.pipe([s*.136,.215,-.181],[s*.189,.216,-.106],.007,black,5);
    a.box(s*.216,.135,.024,.024,.052,.067,'#9cbacf',-s*.17);
    a.box(s*.226,.135,.024,.013,.026,.035,belt,-s*.17);
    for(let i=0;i<3;i++){
      const x=.075+.021*i;
      a.pipe([s*x,.113,-.232+x*x*2.22],[s*(x-.018),.153,-.241+x*x*2.14],.005,silver,4);
    }
  }
  // One continuous double-curved visor with a raised nose bridge.
  const lens=new Geo();
  const pt=(i,v,d)=>{
    const u=i/10,a=1.32*u;
    const depth=d+.012*(1-v*v);
    const bridge=.044*Math.max(0,1-Math.abs(u)*4.3)*(1-v)**2*.25;
    return [(.21+depth)*Math.sin(a),.149+v*(.061-.013*u**6)+bridge,
      .04+(.216+depth)*Math.cos(a)];
  };
  const stops=[[-1,'#043249'],[-.75,'#066996'],[-.17,'#30cee2'],[.25,'#61ffff'],[.84,'#12bfe2'],[1,'#073c5d']];
  for(let i=-10;i<10;i++){
    for(const [d,h,c] of [[.006,1.32,belt],[.015,1.14,'#829fae']]){
      a.quad(pt(i,-h,d),pt(i+1,-h,d),pt(i+1,h,d),pt(i,h,d),c);
    }
    for(let j=1;j<stops.length;j++){
      for(const [u,k] of [[i,j-1],[i+1,j-1],[i+1,j],[i+1,j],[i,j],[i,j-1]]){
        const [v,color]=stops[k];
        lens.vertex(pt(u,v,.021),color,[.5+.033*u,.46+.29*v]);
      }
    }
  }
  a.mesh(lit,fit);
  const visor=lens.mesh(new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}),fit);
  const uv=visor.geometry.attributes.uv;
  const rest=uv.array.slice();
  const look=new THREE.Vector3(),up=new THREE.Vector3();
  // Pan the reflected ridge across the lens as the head or camera turns.
  // Reuse the camera transform in both renderers, including orbit replays.
  visor.onBeforeRender=(_,scene,camera)=>{
    if(!visor.material.map)return;
    const m=visor.matrixWorld;
    look.setFromMatrixPosition(m).sub(camera.position).normalize();
    const u=.146*look.dot(up.setFromMatrixColumn(m,0).normalize());
    const v=.132*look.dot(up.setFromMatrixColumn(m,1).normalize());
    for(let i=0;i<uv.count;i++)uv.setXY(i,rest[i*2]+u,rest[i*2+1]+v);
    uv.needsUpdate=true;
  };
  return visor.material;
}

const axisY = new THREE.Vector3(0,1,0), vec = new THREE.Vector3();
function setBone(part,a,b) {
  part.position.copy(a);
  vec.subVectors(b,a);
  part.scale.y=vec.length();
  part.quaternion.setFromUnitVectors(axisY,vec.normalize());
}
function glove(parent,lit,s) {
  const g=new Geo();
  g.rings([[-.066,.081,.077],[-.038,.083,.082],[-.023,.072,.069],[.001,.073,.068],
    [.018,.071,.069],[.078,.077,.061],[.121,.071,.058],[.16,.063,.049,0,.008],
    [.18,.04,.038,0,.016]],j=>[black,blue,belt,pant,black,dark,black,black][j],10);
  g.pipe([-.042*s,.036,.025],[-.072*s,.107,.048],.037,dark,7,.029);
  g.ball(-.07*s,.108,.046,.03,.027,.03,black,7,3);
  for(const side of [-1,1])g.pipe([side*.04,.05,-.056],[side*.039,.104,-.055],.004,blue,4);
  return g.mesh(lit,parent);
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
    const solid=lit.clone();
    solid.side=THREE.FrontSide;
    makeBoard(this.deck,lit,this.limbs,solid);
    this.shell=lit.clone();
    this.pants=lit.clone();
    this.shell.side=this.pants.side=THREE.FrontSide;
    this.shell.userData.mipScale=this.pants.userData.mipScale=.34;
    this.shell.color.set(jacket);
    this.pants.color.set(pant);
    anorak(this.body,this.shell,lit);
    this.lens=makeHelmet(this.head,solid);
    for(const b of this.limbs){
      Object.assign(b,outfit(this.rig,this.shell,this.pants,b.s));
      b.glove=glove(this.rig,solid,b.s);
    }
  }
  reflect(sky) {
    // The camera panorama scrolls separately. Share its image with the
    // visor at full width, independent of the background UV transform.
    if(this.lens.map?.image===sky.image)return;
    this.lens.map?.dispose();
    this.lens.map=new THREE.Texture(sky.image);
    this.lens.map.colorSpace=THREE.SRGBColorSpace;
    this.lens.map.needsUpdate=true;
    this.lens.color.setRGB(2.65,1.8,1.38);
    this.lens.needsUpdate=true;
  }
  dress(texture) {
    for(const material of [this.shell,this.pants]){
      material.map=texture;
      material.color.setRGB(1.22,1.17,1.12);
      material.needsUpdate=true;
    }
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
