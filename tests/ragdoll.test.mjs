import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { Ride, FIXED } from '../src/ride.js';
import { makeCourse, rampHeight } from '../src/course.js';
import { ankles, hips, knees, chest, helmet, shoulders, elbows, wrists } from '../src/ragdoll.js';
import { Pose } from '../src/pose.js';
import { poseFall } from '../src/rider.js';
import { DECK_CENTER } from '../src/loose-board.js';
import { Highlights } from '../src/replay.js';
import { Rewind, snapshot } from '../src/rewind.js';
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

test('a hard landing throws the rider head over heels and carries them farther',()=>{
  function measure(r) {
    const score=r.score;
    let high=0,low=0,peak=0,last;
    const hits=[];
    r.emit=(name,data)=>{if(name==='tumble')hits.push(data)};
    for(let n=0;r.fall && n<120*9;n++){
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
    const all=last.contacts.slice(1).concat(last.loose?.contacts||[]);
    assert.deepEqual(hits,all.sort((a,b)=>a.time-b.time));
    assert.ok(last.centroid.y<1 && last.distance>=r.s-380-.3);
    return {last,high,low,peak};
  }
  const small=measure(missed(10,6)),big=measure(missed(31,24));
  assert.equal(small.last.info.detached,false);
  assert.equal(big.last.info.detached,true);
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

for(const detached of [false,true])test(detached?
  'a loose board spins and bounces on its own while the boots track separate legs':
  'a smaller miss keeps both boots in their bindings through the entire fall',()=>{
  const r=detached?missed(31,24,-1):missed(16,10,-1);
  const pose=new Pose();
  assert.equal(!!r.fall.loose,detached);
  let separation=0,stance=0,spin=0,last;
  let peak=0;
  while(r.fall && r.time<9){
    const f=r.fall,p=f.p;
    pose.update(r,2);
    poseFall(pose,r);
    pose.root.updateMatrixWorld(true);
    const origin=new THREE.Vector3(r.x,r.course.slope(r.s)+r.h,-r.s);
    const local=point=>point.sub(origin).applyQuaternion(f.surface.clone().invert());
    const world=point=>pose.rig.localToWorld(point.clone());
    const head=local(pose.head.localToWorld(new THREE.Vector3(0,.155,.024)));
    assert.ok(head.y>.09);
    const width=p[ankles[0]].distanceTo(p[ankles[1]]);
    if(detached){
      const b=f.loose;
      const deck=pose.deck.localToWorld(new THREE.Vector3(0,DECK_CENTER,0));
      const orientation=pose.deck.getWorldQuaternion(new THREE.Quaternion());
      assert.ok(deck.distanceTo(b.position)<1e-6);
      assert.ok(orientation.angleTo(b.orientation)<1e-6);
      if(!f.stoppedAt){
        if(last)spin+=last.loose.orientation.angleTo(b.orientation);
        stance=Math.max(stance,width);
        const boots=pose.limbs.map(l=>l.boot.getWorldPosition(new THREE.Vector3()));
        separation=Math.max(separation,Math.min(...boots.map(boot=>boot.distanceTo(deck))));
      }
    } else assert.ok(Math.abs(width-.648)<1e-9);
    assert.ok(p.every(point=>point.y>.05 && Number.isFinite(point.length())));
    for(let i=0;i<2;i++){
      const limb=pose.limbs[i];
      const check=(a,b,d)=>assert.ok(Math.abs(p[a[i]].distanceTo(p[b[i]])-d)<.045);
      check(hips,knees,.404);
      check(knees,ankles,.388);
      check(shoulders,elbows,.342);
      check(elbows,wrists,.342);
      assert.ok(limb.boot.position.distanceTo(limb.ankle)<1e-9);
      if(!f.recovery){
        for(const [field,ids] of Object.entries({hip:hips,knee:knees,ankle:ankles,shoulder:shoulders,elbow:elbows,wrist:wrists})){
          assert.ok(local(world(limb[field])).distanceTo(p[ids[i]])<1e-6,field);
        }
      }
    }
    peak=Math.max(peak,f.centroid.y);
    last=f;
    advance(r);
  }
  assert.ok(!r.fall && peak<3.6);
  if(detached){
    assert.ok(separation>5 && stance>.98 && spin>Math.PI*3);
    assert.ok(last.loose.contacts.length>=1);
    assert.ok(last.loose.contacts.every(hit=>hit.board && hit.time>0));
    const end=pose.deck.getWorldPosition(new THREE.Vector3());
    pose.update(r,2);
    assert.ok(end.distanceTo(pose.deck.getWorldPosition(new THREE.Vector3()))<.02);
    for(const b of pose.limbs)assert.deepEqual(b.boot.position.toArray(),[b.s*.324,.203,-.023]);
  }
});

test('no recovery during a slide, bounce or roll, even past the initial time estimate',()=>{
  for(const r of [missed(21,13),missed(31,24,-1)]){
    const estimate=r.fall.duration;
    let rest,previous,motion,lateMotion=false;
    while(r.fall && r.time<9){
      const f=r.fall;
      if(!f.stoppedAt){
        assert.ok(!f.recovery);
        if(previous)motion=Math.max(...f.p.map((p,i)=>p.distanceTo(previous.p[i])/FIXED));
        if(f.age>estimate && r.speed>1)lateMotion=true;
      } else {
        if(!rest){
          assert.ok(previous.grounded && !previous.clearance && previous.quiet>.08);
          assert.ok(motion<.55);
          rest={s:r.s,x:r.x,h:r.h,age:f.age,p:f.p};
        }
        assert.ok(f.grounded && !f.clearance && f.v.every(v=>!v.lengthSq()));
        assert.equal(r.speed+r.velocity+Math.abs(r.vx)+Math.abs(r.vh),0);
        assert.deepEqual([r.s,r.x,r.h],[rest.s,rest.x,rest.h]);
        assert.equal(f.p,rest.p);
        if(f.recovery)assert.ok(f.age-rest.age>.2);
      }
      previous=f;
      advance(r,hold);
    }
    assert.ok(rest && !r.fall && r.time-rest.age>.75);
    if(previous.loose)assert.ok(lateMotion);
    for(let i=0;i<60;i++)advance(r);
    assert.ok(r.speed>0 && r.s>rest.s);
  }
});

test('a board wedged under the rider can come to rest despite the contact force',()=>{
  // A low-speed Pro miss on the side of the Bluebird Peak kicker.
  // The edge and both elbows bear weight at the same time.
  const r=new Ride(makeCourse(0),undefined,'pro');
  r.launch('ollie',6.1);
  Object.assign(r,{x:-5,s:359.18,h:1.35,vh:-8.11,vx:-5.66,speed:1.9,turn:-.4052,tuck:.05,time:73.88});
  Object.assign(r.air,{t:2.1917,edge:1,grip:'Tail grab',gripPose:.13534,
    special:{id:'kick'},specialTime:.60833,specialLength:.68,
    spin:{sign:-1,angle:-.84046,duration:.71},flip:{sign:1,angle:2.342,duration:.78}});
  r.wipeout('short');
  assert.ok(!r.fall.loose);
  let last;
  for(let i=0;r.fall && i<120*7;i++){
    last=r.fall;
    advance(r);
  }
  assert.ok(!r.fall && last.stoppedAt && last.recovery);
  assert.ok(r.s>365 && r.velocity===0);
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
  while(r.fall && r.time<9){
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
  assert.ok(expected.loose && expected.stoppedAt && expected.loose.contacts.length);
  assert.deepEqual(expected.impacts,expected.contacts.concat(expected.loose.contacts).sort((a,b)=>a.time-b.time));
  assert.deepEqual(h.last.frames.at(-1).fall,expected);
  assert.equal(rewind.restore(r,h),5);
  assert.equal(r.fall,mid);
  assert.equal(h.last.frames.length,cursor);
  for(let i=0;r.fall && i<120*9;i++)step();
  assert.equal(h.last.frames.length,full.frames.length);
  assert.deepEqual(h.last.frames.at(-1).fall,expected);
});

function cameras() {
  return [16/9,390/844].map(aspect=>Object.assign(Object.create(Mountain.prototype),{
    aspect,camera:new THREE.PerspectiveCamera(60,aspect,.06,265),sky:new THREE.Texture(),horizon:new THREE.Vector2(),
    shadow:new THREE.Mesh(),boardShadow:new THREE.Mesh(),aim:new THREE.Vector3(),settings:{},cameraState:{},
    track(){},syncRail(){},rider:{update(){}},renderer:{render(){}}
  }));
}

test('a missed rail stays in view from impact through recovery, including a portrait replay',()=>{
  const h=new Highlights();
  const r=new Ride(makeCourse(5),(name,data)=>h.event(name,data),'sport');
  const keys={...hold,grind:true},pose=new Pose();
  for(let i=0;i<900 && !r.fall;i++){advance(r,keys);h.record(r)}
  assert.ok(h.last?.fall?.rail);
  const film=h.playable(r);
  const side=film.frames.at(-1).pipe.direction;
  const views=cameras();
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

test('board-off crashes keep the first toss and the falling rider in shot on a slope and a pipe wall',()=>{
  const h=new Highlights(),views=cameras();
  const r=new Ride(makeCourse(6,{lap:1}),(name,data)=>h.event(name,data),'sport');
  const seen=new Set();
  for(let i=0;i<120*55 && seen.size<2;i++){
    const old=r.fall;
    advance(r,hold);
    h.record(r);
    const kind=r.pipe?'wall':'slope';
    if(old || !r.fall?.loose || seen.has(kind))continue;
    seen.add(kind);
    const clip=h.playable(r),end=clip.frames.at(-1);
    const live=snapshot(r);
    live.emit=()=>{};
    const side=clip.wall?-clip.wall.side:1;
    for(let j=0;j<clip.frames.length;j+=7){
      const frame=clip.frames[j],f=frame.fall;
      if(!f)continue;
      while(live.time<frame.time)advance(live);
      const centre=f.centroid.clone().applyQuaternion(f.surface);
      centre.add(new THREE.Vector3(frame.x,frame.course.slope(frame.s)+frame.h,-frame.s));
      for(const m of views)for(let angle=-1;angle<3;angle++){
        if(angle<0)m.pose(live,2);
        else m.renderReplay(frame,j/(clip.frames.length-1),angle,side,clip.wall?.transfer,null,end.pipe?.direction);
        m.camera.updateMatrixWorld();
        const rider=centre.clone().project(m.camera);
        const view=`${kind}, ${m.aspect.toFixed(2)}, camera ${angle} at ${f.age.toFixed(2)} s`;
        assert.ok(Math.abs(rider.x)<.75 && Math.abs(rider.y)<(angle<0?.6:.4) && rider.z<1,view);
        if(f.age<.62){
          const b=f.loose.position.clone().project(m.camera);
          assert.ok(Math.abs(b.x)<.96 && Math.abs(b.y)<.96 && b.z<1,view);
        }
      }
    }
  }
  assert.equal(seen.size,2);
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
