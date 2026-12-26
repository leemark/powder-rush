import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { Ride, FIXED } from '../src/ride.js';
import { makeCourse, rampHeight } from '../src/course.js';
import { ankles, hips, knees, chest, helmet, shoulders, elbows, wrists } from '../src/ragdoll.js';
import { Pose } from '../src/pose.js';
import { poseFall } from '../src/rider.js';
import { Highlights } from '../src/replay.js';
import { Rewind } from '../src/rewind.js';
import { Mountain } from '../src/world.js';

const hold={spin:true,wild:true};
const advance=(r,keys)=>r.step(FIXED,keys);

function missed(speed,descent,flip=0,angle=2.5) {
  // A clear part of the outrun after the first canyon.
  const r=new Ride(makeCourse(6),undefined,'pro');
  r.s=380;
  r.speed=speed;
  r.launch('ollie',6);
  r.vh=-descent;
  Object.assign(r.air,{t:1.7,window:.6});
  if(flip)Object.assign(r.air.flip,{sign:flip,t:.32,duration:.78,angle:flip*angle});
  r.land();
  assert.ok(r.fall);
  return r;
}

test('a hard landing vaults the board over the helmet and carries the rider farther',()=>{
  function measure(r) {
    const score=r.score;
    let high=0,low=0,peak=0,last;
    const hits=[];
    r.emit=(name,data)=>{if(name==='tumble')hits.push(data)};
    for(let n=0;r.fall && n<500;n++){
      const f=last=r.fall;
      const vertical=f.p[helmet].y-f.p[ankles[0]].y;
      low=Math.min(low,vertical);
      high=Math.max(high,vertical);
      peak=Math.max(peak,f.centroid.y);
      r.press('jump');
      advance(r,hold);
      assert.equal(r.score,score);
      assert.ok(!r.air && !r.rail && !r.combo);
    }
    assert.ok(!r.crash && !r.fall && r.shield>0);
    assert.equal(r.stats.crashes,1);
    assert.deepEqual(hits,last.contacts.slice(1));
    assert.ok(last.centroid.y<1 && last.distance>=r.s-380-.3);
    return {last,high,low,peak};
  }
  const small=measure(missed(10,6)),big=measure(missed(31,24));
  assert.ok(big.peak>small.peak+.5);
  assert.ok(big.last.duration>small.last.duration+1);
  assert.ok(big.last.distance>35 && big.last.distance>small.last.distance*3);
  assert.ok(big.low<-.9 && big.high>.9 && big.last.contacts.length>=3);
});

test('unfinished frontflips and backflips carry opposite angular momentum into the crash',()=>{
  for(const dir of [-1,1]){
    const {p,v}=missed(31,24,dir).fall;
    const arm=p[helmet].clone().sub(p[chest]);
    const velocity=v[helmet].clone().sub(v[chest]);
    assert.ok(arm.cross(velocity).x*dir>.5);
  }
});

test('an upside-down landing is harder than a nearly completed flip at the same speed',()=>{
  const headFirst=missed(17,12,1,Math.PI);
  const almost=missed(17,12,1,2*Math.PI-.1);
  assert.ok(headFirst.crash>almost.crash+.4);
  assert.ok(headFirst.fall.p[helmet].y<almost.fall.p[helmet].y);
});

test('the board stays rigid and both bindings and all limbs track the solver',()=>{
  const r=missed(31,24,-1),pose=new Pose();
  let peak=0;
  while(r.fall && r.time<4){
    const f=r.fall,p=f.p;
    pose.update(r,2);
    poseFall(pose,r);
    pose.root.updateMatrixWorld(true);
    const origin=new THREE.Vector3(r.x,r.course.slope(r.s)+r.h,-r.s);
    const local=point=>point.sub(origin).applyQuaternion(f.surface.clone().invert());
    const world=point=>pose.rig.localToWorld(point.clone());
    const head=local(pose.head.localToWorld(new THREE.Vector3(0,.155,.024)));
    assert.ok(head.y>.09);
    assert.ok(Math.abs(p[ankles[0]].distanceTo(p[ankles[1]])-.648)<1e-9);
    assert.ok(p.every(point=>point.y>.05 && Number.isFinite(point.length())));
    for(let i=0;i<2;i++){
      const limb=pose.limbs[i];
      const check=(a,b,d)=>assert.ok(Math.abs(p[a[i]].distanceTo(p[b[i]])-d)<.045);
      check(hips,knees,.404);
      check(knees,ankles,.388);
      check(shoulders,elbows,.342);
      check(elbows,wrists,.342);
      if(!f.recovery){
        for(const [field,ids] of Object.entries({hip:hips,knee:knees,ankle:ankles,shoulder:shoulders,elbow:elbows,wrist:wrists})){
          assert.ok(local(world(limb[field])).distanceTo(p[ids[i]])<1e-6,field);
        }
      }
    }
    peak=Math.max(peak,f.centroid.y);
    advance(r);
  }
  assert.ok(!r.fall && peak<3.6);
});

test('a fallen rider rolls off a kicker under gravity and stands on the piste',()=>{
  const c=makeCourse(3),r=new Ride(c,undefined,'sport');
  const ramp=c.objects.find(o=>o.type==='ramp' && o.xl);
  r.s=ramp.s-3;
  r.x=ramp.x;
  r.h=rampHeight(ramp,r.s);
  r.speed=20;
  r.launch('ollie',7);
  r.vh=-11;
  Object.assign(r.air,{t:1,window:.38,lastTrick:1});
  r.land();
  let drop=0;
  while(r.fall && r.time<4){
    drop=Math.max(drop,r.fall.clearance);
    const y=r.h;
    advance(r);
    assert.ok(Math.abs(y-r.h)<.3);
  }
  assert.ok(drop>4 && !r.crash && r.s>ramp.s);
  assert.equal(r.h,c.bank(r.x,r.s));
  advance(r);
  assert.equal(r.stats.jumps,1);
});

test('a crash on the lip cannot slide past a mandatory canyon launch',()=>{
  const r=new Ride(makeCourse(6),undefined,'sport'),gap=r.course.gaps[0];
  r.s=gap.s-.08;
  r.h=10.6;
  r.speed=24;
  r.launch('ollie',4);
  Object.assign(r.air,{t:1.2,window:.55,lastTrick:1.2});
  advance(r,hold);
  assert.ok(r.crash);
  for(let i=0;i<500 && !r.air;i++){
    assert.ok(r.s<=gap.s);
    advance(r);
  }
  assert.equal(r.air?.gap,gap);
});

test('instant replay finishes a spill on a copy and rewind into it repeats the same impacts',()=>{
  const h=new Highlights();
  const r=new Ride(makeCourse(6,{lap:1}),(name,data)=>h.event(name,data),'sport');
  const rewind=new Rewind(r,h);
  function step() {
    advance(r,hold);
    h.record(r);
    rewind.record(r,h);
  }
  for(let i=0;i<1200 && !r.fall;i++)step();
  assert.ok(r.fall);
  const count=h.last.frames.length;
  const now=r.fall;
  const saved=JSON.stringify(now);
  const full=h.playable(r);
  assert.ok(full.frames.length>count+120);
  assert.equal(h.last.frames.length,count);
  assert.equal(JSON.stringify(r.fall),saved);
  for(let i=0;i<70;i++)step();
  const mid=r.fall;
  const cursor=h.last.frames.length;
  for(let i=0;i<600;i++)step();
  assert.equal(JSON.stringify(now),saved);
  assert.equal(r.fall,null);
  const expected=full.frames.at(-1).fall;
  assert.deepEqual(h.last.frames.at(-1).fall,expected);
  assert.equal(rewind.restore(r,h),5);
  assert.equal(r.fall,mid);
  assert.equal(h.last.frames.length,cursor);
  for(let i=0;r.fall && i<450;i++)step();
  assert.equal(h.last.frames.length,full.frames.length);
  assert.deepEqual(h.last.frames.at(-1).fall,expected);
});

test('a missed rail stays in view from impact through recovery, including a portrait replay',()=>{
  const h=new Highlights();
  const r=new Ride(makeCourse(5),(name,data)=>h.event(name,data),'sport');
  const keys={...hold,grind:true},pose=new Pose();
  for(let i=0;i<900 && !r.fall;i++){advance(r,keys);h.record(r)}
  assert.ok(h.last?.fall?.rail);
  const film=h.playable(r);
  const side=film.frames.at(-1).pipe.direction;
  const views=[16/9,390/844].map(aspect=>Object.assign(Object.create(Mountain.prototype),{
    aspect,camera:new THREE.PerspectiveCamera(60,aspect,.06,265),sky:new THREE.Texture(),horizon:new THREE.Vector2(),
    aim:new THREE.Vector3(),settings:{},cameraState:{},track(){},syncRail(){},placeShadow(){},rider:{update(){}},renderer:{render(){}}
  }));
  let last;
  for(let i=0;i<film.frames.length;i++){
    const frame=film.frames[i];
    if(!frame.fall)continue;
    if(last)advance(r,keys);
    assert.equal(frame.time,r.time);
    pose.update(frame,2);
    poseFall(pose,frame);
    pose.root.updateMatrixWorld(true);
    const q=pose.deck.getWorldQuaternion(new THREE.Quaternion());
    if(last)assert.ok(last.angleTo(q)<.35,'getting up must not reverse a rotation in one tick');
    last=q;
    if(i%8)continue;
    const head=pose.head.localToWorld(new THREE.Vector3(0,.155,.024));
    const points=[head,...[-.91,.91].map(x=>pose.deck.localToWorld(new THREE.Vector3(x,.1,0)))];
    for(const m of views)for(let a=-1;a<3;a++){
      if(a<0)m.pose(r,2);
      else m.renderReplay(frame,i/(film.frames.length-1),a,-film.wall.side,film.wall.transfer,null,side);
      const camera=m.camera;
      camera.updateMatrixWorld();
      for(const point of points){
        const p=point.clone().project(camera);
        assert.ok(Math.abs(p.x)<.96 && Math.abs(p.y)<.96 && p.z<1,'rider in frame');
      }
      for(let j=0;j<10;j++){
        const p=camera.position.clone().lerp(head,j/10);
        assert.ok(p.y>frame.course.floor(p.x,-p.z)-.04,'view is inside the wall');
      }
    }
  }
});

test('the longest tumble survives later crashes without replacing a scored highlight',()=>{
  const highlights=new Highlights();
  const r=new Ride(makeCourse(6,{lap:1}),(name,data)=>highlights.event(name,data),'sport');
  const falls=[];
  let previous;
  for(let tick=0;tick<120*60 && falls.length<3;tick++){
    // Land the first trick, then deliberately miss the next three.
    const release=!highlights.best && r.air && r.remainingAir<.32;
    advance(r,release?{}:hold);
    highlights.record(r);
    if(previous && !r.fall)falls.push(highlights.last);
    previous=r.fall;
  }
  assert.equal(falls.length,3);
  assert.ok(highlights.best.pts>0 && !highlights.best.fall);
  assert.equal(highlights.last,falls[2]);
  const distance=clip=>clip.frames.at(-1).fall.distance;
  assert.equal(distance(highlights.longest),Math.max(...falls.map(distance)));
});
