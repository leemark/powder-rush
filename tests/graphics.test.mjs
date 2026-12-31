import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import {Geo, panelUV} from '../src/geometry.js';
import {cullPipes} from '../src/pipe-park.js';
import {makeCourse} from '../src/course.js';
import {SunShadow} from '../src/shadow.js';
import {Pose} from '../src/pose.js';
import {Mountain} from '../src/world.js';
import {Weather} from '../src/weather.js';
import {Ride} from '../src/ride.js';
import {sun} from '../src/light.js';

test('mapped park surfaces can be mixed with plain geometry in either order',()=>{
  const g=new Geo(),a=[0,0,0],b=[1,0,0],c=[1,1,0],d=[0,1,0];
  g.tri(a,b,c,'#fff');
  g.finish('steel',a,b,c,d,'#fff',panelUV(0),panelUV(1));
  g.tri(d,c,a,'#fff');
  g.finish('timber',a,b,c,d,'#fff');
  g.tri(a,c,d,'#fff');
  const {position,color,uv}=g.geometry().attributes;
  assert.equal(position.count,21);
  assert.equal(color.count,position.count);
  assert.equal(uv.count,position.count);
  for(let i=0;i<uv.count;i++){
    const u=uv.getX(i),v=uv.getY(i);
    if(i>=3&&i<9)assert.ok(u>0 && u<.5 && v>.5 && v<1);
    else if(i>=12&&i<18)assert.ok(u>.5 && u<1 && v>0 && v<.5);
    else assert.equal(u+v,0);
  }
});

test('a pipe wall hides only obscured batches and releases them in the air and at a junction',()=>{
  const c=makeCourse(5);
  const section=new THREE.Group();
  section.position.set(72,-19,-100);
  const batches=[[0,26,18],[32,42,29],[48,98,18],[104,112,24]].map(([left,right,top])=>
    ({left,right,top,node:new THREE.Group()}));
  section.userData={source:c,pipeBatches:{...c,batches,from:0,to:40}};
  const sections=new Map([['wall0',section]]);
  const visible=(h,s=25)=>{
    cullPipes(sections,new THREE.Vector3(72,-19+c.slope(s)+h,-100-s));
    return batches.map(b=>b.node.visible);
  };
  assert.deepEqual(visible(4),[true,true,false,false]);
  assert.deepEqual(visible(26),[true,true,true,true]);
  assert.deepEqual(visible(4,-5),[true,true,true,true]);
});

test('the cast silhouette follows the body, reuses its mask and vanishes across a gap',()=>{
  const scene=new THREE.Scene(),r=new Ride(makeCourse(0)),rider=new Pose(scene);
  const shadow=new SunShadow(scene),contact=new THREE.Group();
  const key=new THREE.DirectionalLight();
  key.position.set(...sun(r.course));
  rider.update(r,2);
  for(const limb of rider.limbs){
    for(const [part,end] of Object.entries({upper:'shoulder',lower:'elbow',glove:'wrist',top:'hip',calf:'knee'})){
      const joint=new THREE.Group();
      joint.position.copy(limb[end]);
      rider.rig.add(joint);
      limb[part]=joint;
    }
  }
  contact.position.y=r.course.slope(0)+.06;
  contact.rotation.x=-Math.PI/2;
  const draw=()=>shadow.update(r,rider,contact,key);
  draw();
  const {geometry,material}=shadow.mesh,copy=shadow.bytes.slice();
  assert.ok(shadow.mesh.visible);
  assert.ok(copy.some((x,i)=>i%4===3 && x>200));
  assert.ok(copy.some((x,i)=>i%4===3 && !x));
  assert.ok(geometry.attributes.position.array.every(Number.isFinite));
  rider.head.position.z+=.6;
  draw();
  assert.notDeepEqual(copy,shadow.bytes);
  assert.equal(shadow.bytes,material.map.image.data);
  contact.visible=false;
  draw();
  assert.equal(shadow.mesh.visible,false);
  // Compact replay samples carry a lane number instead of the live
  // Halfpipe object with its offset getter.
  r.course=makeCourse(5);
  r.pipe={lane:3,angle:0};
  r.x=r.course.centers[3];
  contact.visible=true;
  contact.position.set(r.x,.06,0);
  rider.root.position.copy(contact.position);
  key.position.set(...sun(r.course));
  draw();
  assert.ok(shadow.mesh.visible);
  assert.ok(geometry.attributes.position.array.every(Number.isFinite));
});

test('grind shadow stays on the track when the board goes upside down',()=>{
  const rider=new Pose();
  const patch=new THREE.Mesh();
  const mountain={rider,grindShadow:patch};
  const course=makeCourse(6),track=course.tracks.find(t=>t.loop);
  const r={rail:track,grind:{distance:track.length*.5},course,x:0,s:0,h:0};
  rider.onTrack(r);
  Mountain.prototype.grindContact.call(mountain,r);
  assert.equal(patch.visible,true);
  assert.ok(new THREE.Vector3(0,0,1).applyQuaternion(patch.quaternion).y<-.95);
  assert.ok(patch.position.distanceTo(rider.root.position)<.02);
  r.rail=null;
  Mountain.prototype.grindContact.call(mountain,r);
  assert.equal(patch.visible,false);
});

test('Auto recovers resolution only after sustained smooth frames and respects explicit settings',()=>{
  const view=Object.assign(Object.create(Mountain.prototype),{
    settings:{quality:'Auto'},software:true,limit:1190,maxWidth:1190,count:0,average:0,smoothRuns:0,
    resize(){}
  });
  const sample=(fps,count=34)=>{for(let i=0;i<count;i++)view.performance(1/fps)};
  sample(40);
  const lower=view.limit;
  assert.ok(lower<1190);
  sample(60,4*34);
  assert.equal(view.limit,lower);
  sample(60);
  assert.ok(view.limit>lower);
  sample(60,10*34);
  assert.equal(view.limit,1190);
  view.settings.quality='High';
  sample(25);
  assert.equal(view.limit,1190);
});

test('sky and river preloads are shared and a failed ice texture leaves a playable fallback for the next pass', async()=>{
  const glaze=new THREE.MeshBasicMaterial({color:'#6fdefd'});
  const magma=new THREE.MeshBasicMaterial({color:'#ff5d17'});
  const m={mixed:{glaze,magma},backgrounds:new Map(),scene:{fog:{}}};
  const w=Object.assign(Object.create(Weather.prototype),{m,ready:new Map(),pending:new Map()});
  const names=[];
  w.load=async name=>{
    names.push(name);
    if(name==='glaze' && names.length===1)throw new Error('Connection interrupted');
    return new THREE.Texture();
  };
  await Promise.all([w.warm(4),w.warm(4)]);
  assert.deepEqual(names,['glaze','icefalls']);
  assert.equal(glaze.map,null);
  assert.equal(glaze.color.getHex(),0x6fdefd);
  await w.warm(4);
  assert.ok(glaze.map?.isTexture);
  assert.equal(glaze.color.getHex(),0xffffff);
  await Promise.all([w.warm(1,4),w.warm(5),w.surface('caldera')]);
  assert.deepEqual(names,['glaze','icefalls','glaze','magma','caldera']);
  assert.ok(magma.map?.isTexture);
  assert.equal(w.pending.size,0);
  await w.warm(11);
  assert.equal(names.length,5);
});
