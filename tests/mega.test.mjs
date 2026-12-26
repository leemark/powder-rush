import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeCourse, rankFor } from '../src/course.js';
import { Ride, FIXED, BANK_MAX } from '../src/ride.js';
import { GOLD, MEGA_GRADE, progress, trackPoint, entryBlend } from '../src/mega.js';
import { Highlights } from '../src/replay.js';
import { Rewind, SKIP } from '../src/rewind.js';

const dot=(a,b)=>a.reduce((sum,v,i)=>sum+v*b[i],0);
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} should be near ${b}`);

test('six rideable tracks invert and return to the same slope and heading',()=>{
  const c=makeCourse(6);
  assert.equal(c.id,'mega-park');
  assert.equal(c.tracks.length,6);
  for(const track of c.tracks){
    const {path,length}=track;
    assert.equal(path[0].at,0);
    assert.equal(path.at(-1).at,length);
    assert.equal(path.at(-1).s,track.s+track.len);
    let inversions=0;
    for(const [i,p] of path.entries()){
      for(const axis of [p.side,p.up,p.tangent])near(dot(axis,axis),1);
      near(dot(p.side,p.up),0);
      near(dot(p.tangent,p.up),0);
      near(dot(p.side,p.tangent),0);
      if(!i)continue;
      const a=path[i-1];
      if(a.up[1]>=0 && p.up[1]<0)inversions++;
      assert.ok(dot(a.up,p.up)>.97,'no sudden changes of roll');
      near(p.at-a.at,Math.hypot(p.x-a.x,(p.s-a.s)*MEGA_GRADE+p.h-a.h,p.s-a.s));
      const mid=trackPoint(track,(a.at+p.at)/2);
      near(mid.x,(a.x+p.x)/2);
      near(mid.h,(a.h+p.h)/2);
      near(mid.s,(a.s+p.s)/2);
    }
    assert.equal(inversions,track.turns);
    for(const p of [path[0],path.at(-1)]){
      near(p.x,0);
      near(p.h,0);
      assert.ok(p.tangent[2]<-.95);
    }
    if(track.loop)assert.ok(path.some(p=>p.tangent[2]>.7));
    else assert.ok(path.every(p=>p.tangent[2]<0));
  }
});

test('gate assist respects carving acceleration and the whole entrance is above the snow',()=>{
  const c=makeCourse(6);
  for(const track of c.tracks){
    for(const p of track.path) {
      if(p.at>=18)break;
      const rise=Math.abs(p.side[1]+p.side[2]*MEGA_GRADE);
      assert.ok(p.h+1e-8>=4.5*entryBlend(p.at)*rise);
    }
  }
  for(const x of [-6.9,6.9]){
    const r=new Ride(c);
    r.x=x;
    while(!r.rail && r.s<45){
      const before=r.vx;
      r.step(FIXED);
      if(!r.rail)assert.ok(Math.abs(r.vx-before)<=46*FIXED+1e-8);
    }
    assert.equal(r.rail,c.tracks[0]);
    assert.ok(Math.abs(r.x)<1);
  }
});

function parkRun(keys={},pop=false) {
  const c=makeCourse(6),events=[];
  const r=new Ride(c,(name,e)=>{if(name==='score')events.push(e)});
  let fastest=0,slowest=Infinity;
  while(!r.finished && r.time<160) {
    const progressBefore=progress(r);
    const {s,x,h}=r;
    if(pop && r.rail?.stunt && r.grind.progress>=GOLD && !r.grind.sweet)r.press('jump');
    r.step(FIXED,keys);
    if(r.rail?.loop && r.rail===c.tracks[0]){
      slowest=Math.min(slowest,r.speed);
      fastest=Math.max(fastest,r.speed);
    }
    assert.ok(progress(r)+1e-8>=progressBefore,'finish progress never reverses');
    assert.ok(Math.hypot(s-r.s,x-r.x,h-r.h)<.5,'no jump cuts');
    if(c.inGap(r.s)){
      assert.equal(r.air?.kind,'canyon');
      assert.ok(r.h>0,'clear the far lip');
    }
  }
  assert.ok(r.finished);
  assert.ok(fastest>slowest+6 && slowest>10,'trade speed for height through a loop');
  assert.equal(r.stats.crashes,0);
  assert.equal(events.length,10);
  assert.deepEqual(events.filter(e=>e.gap).map(e=>e.gap.width),[76,84,94,100]);
  assert.equal(events.filter(e=>e.stunt).length,6);
  assert.equal(r.atStake,0);
  return {r,events};
}

test('coasting or holding the brake clears all four gaps and threads all twelve rings',()=>{
  for(const keys of [{},{down:true}]){
    const {r}=parkRun(keys);
    assert.equal(r.stats.rings,12);
    assert.deepEqual(r.parkStats,{loops:3,spirals:3,gaps:4,perfect:4,gold:0});
    assert.equal(rankFor(r.course,r.score),0,'medals reward active riding');
  }
});

test('wild tricks flow across landings and well timed exits launch higher for a bonus',()=>{
  const wild=parkRun({wild:true}).r;
  assert.equal(rankFor(wild.course,wild.score),2);
  const keys={spin:true,wild:true,front:true};
  const plain=parkRun(keys),gold=parkRun(keys,true);
  assert.equal(rankFor(gold.r.course,gold.r.score),3);
  assert.equal(gold.r.parkStats.gold,6);
  assert.ok(gold.r.bank.total>0);
  const [normal]=plain.events,[timed]=gold.events;
  assert.ok(timed.gold && !normal.gold);
  assert.ok(timed.time>normal.time && timed.pts>normal.pts);
  assert.match(timed.parts.join('/'),/Sky loop/);
  assert.match(timed.parts.join('/'),/Misty/);
});

test('steering outside the gate gives a side kicker or a rainbow rail',()=>{
  for(const side of [-1,1]){
    const r=new Ride(makeCourse(6));
    r.x=side*12.6;
    while(r.s<124 && r.time<8)r.step(FIXED);
    assert.equal(r.parkStats.loops,0);
    if(side<0)assert.equal(r.stats.rails,1);
    else {
      assert.equal(r.air?.kind,'mega');
      while(r.s<143)r.step(FIXED);
      assert.equal(r.stats.rings,1);
    }
  }
});

function session(index=6) {
  const h=new Highlights();
  const r=new Ride(makeCourse(index),(name,e)=>h.event(name,e));
  const history=new Rewind(r,h);
  const step=(k={})=>{
    r.step(FIXED,k);
    h.record(r);
    history.record(r,h);
  };
  const advance=(n,k)=>{for(let i=0;i<n;i++)step(k)};
  return {h,r,history,step,advance};
}

test('rewind into a loop discards the original payout and branches the replay at the right pose',()=>{
  const {h,r,history,advance}=session();
  advance(630);
  const {score,s,h:height}=r;
  const progress=r.grind.progress,frames=h.flight.length;
  assert.equal(r.rail.name,'Sky loop');
  r.press('bank');
  advance(SKIP,{spin:true,flip:true,wild:true});
  assert.equal(r.bank.count,1);
  assert.match(h.last.parts.join('/'),/Handplant/);
  assert.equal(history.restore(r,h),5);
  assert.equal(r.score,score);
  assert.equal(r.bank.count,0);
  near(r.s,s);near(r.h,height);near(r.grind.progress,progress);
  assert.equal(h.best,null);
  assert.equal(h.last,null);
  assert.equal(h.flight.length,frames);
  advance(SKIP,{front:true});
  assert.equal(r.bank.count,0);
  assert.match(h.last.parts.join('/'),/Frontflip/);
  assert.doesNotMatch(h.last.parts.join('/'),/Handplant/);
  assert.ok(h.last.frames.some(f=>f.rail?.name==='Sky loop'));
  assert.ok(h.last.frames.some(f=>f.air));
  assert.ok(h.last.frames.every((f,i,all)=>!i||f.time>all[i-1].time));
  assert.equal(h.last,h.best);
});

test('undoing a canyon flight restores collected rings, bonus and tricks exactly once',()=>{
  const {r,h,advance,history}=session();
  const keys={wild:true,spin:true};
  advance(1596,keys);
  assert.equal(r.air.gap.name,'First light');
  const rings=r.stats.rings;
  const before=r.collected.size,score=r.score;
  const clip=h.best;
  const flight=h.flight.length;
  const reride=()=>{
    r.press('bank');
    advance(SKIP,keys);
    return [r.score,r.bank.total,r.stats.rings,r.stats.tricks,r.collected.size,h.last.frames.length,h.last.name];
  };
  const first=reride();
  assert.ok(r.stats.rings>rings && r.bank.total>0);
  assert.equal(history.restore(r,h),5);
  assert.equal(r.stats.rings,rings);
  assert.equal(r.collected.size,before);
  assert.equal(r.score,score);
  assert.equal(h.best,clip);
  assert.equal(h.flight.length,flight);
  assert.deepEqual(reride(),first);
});

test('rewind also restores a live pipe grind, hop and transfer without changing the original snapshots',()=>{
  const {r,h,history,step,advance}=session(5);
  const keys={grind:true,wild:true,spin:true};
  while(!r.rail && r.time<8)step(keys);
  assert.ok(r.rail?.bridge);
  advance(37,keys);
  const vertices=h.flight.length;
  const distance=r.grind.distance;
  const savedLane=r.pipe.lane;
  const restorePoint=history.at(0).ride;
  const hop=()=>{
    r.press('grind');
    r.press('bank');
    advance(SKIP,{...keys,front:true});
    return [r.score,r.h,r.x,r.pipe.lane,r.pipe.hops,r.stats.rails,r.bank.total,h.last?.frames.length,h.flight?.length];
  };
  const expected=hop();
  assert.ok(r.pipe.hops>0||r.grind?.number===2||r.air?.entry?.rails===2);
  assert.equal(history.restore(r,h),5);
  assert.equal(h.flight.length,vertices);
  assert.equal(r.pipe.lane,savedLane);
  assert.equal(r.grind.distance,distance);
  assert.equal(r.pipe.visited.size,1);
  assert.ok(r.pipe.hasLane());
  assert.deepEqual(hop(),expected);
  assert.equal(restorePoint.grind.distance,distance);
  assert.equal(restorePoint.pipe.visited.size,1);
});

test('history wraps at 15 seconds, discards the future, and stops at the first recorded step',()=>{
  const {r,h,history,advance}=session(3);
  assert.equal(history.restore(r,h),0);
  advance(105);
  near(history.restore(r,h),105*FIXED);
  assert.equal(r.time,0);
  advance(SKIP*4,{spin:true});
  assert.equal(history.size,SKIP*3+1);
  for(const time of [15,10,5]){
    assert.equal(history.restore(r,h),5);
    near(r.time,time);
  }
  assert.equal(history.restore(r,h),0);
  advance(48);
  near(history.restore(r,h),.4);
  near(r.time,5);
});


// A flat test stretch isolates cashing out from terrain and pickups.
function bonusRide() {
  const course=makeCourse(0);
  course.objects=[];
  const events=[];
  const r=new Ride(course,(name,e)=>{if(name.startsWith('bank'))events.push({name,...e})});
  const trick=(score=true)=>{
    r.press('jump');
    r.step(FIXED);
    if(score)r.press('flip');
    while(r.air)r.step(FIXED);
    r.step(FIXED);
  };
  return {r,events,trick};
}

test('banking pays once, keeps the riding multiplier and limits the bonus to 8×',()=>{
  const {r,events,trick}=bonusRide();
  for(let n=1;n<=10;n++){
    trick();
    assert.equal(r.bank.links,n);
    assert.equal(r.bankMultiplier,Math.min(BANK_MAX,n));
    assert.equal(r.atStake,r.bank.pool*Math.min(BANK_MAX,n));
  }
  const bonus=r.atStake,score=r.score,combo=r.combo;
  r.press('bank');
  assert.equal(r.bank.best,bonus);
  assert.equal(r.score,score+bonus);
  assert.equal(r.atStake,0);
  assert.equal(r.combo,combo);
  r.press('bank');
  assert.equal(r.score,score+bonus);
  assert.deepEqual(events,[{name:'banked',reason:'manual',pts:bonus,links:10}]);
});

test('queueing is reversible, and an empty landing or crash risks only the bonus',()=>{
  const {r,events,trick}=bonusRide();
  trick();
  const score=r.score,bonus=r.atStake;
  r.press('jump');r.step(FIXED);
  r.press('bank');assert.equal(r.bank.queued,true);
  r.press('bank');assert.equal(r.bank.queued,false);
  r.press('bank');
  while(r.air)r.step(FIXED);
  assert.equal(r.atStake,0);
  assert.ok(r.score>=score);
  assert.equal(r.bank.total,0);
  assert.equal(r.bank.queued,false);
  assert.deepEqual(events,[{name:'bankLost',links:1,pts:bonus}]);
  trick();
  r.press('bank');
  trick();
  const total=r.bank.total,earned=r.score;
  r.slam({x:1});
  assert.equal(r.bank.total,total);
  assert.equal(r.score,earned);
  assert.equal(r.atStake,0);
  assert.equal(events.at(-1).name,'bankLost');
});

test('coasting and crossing the finish line collect outstanding bonuses automatically',()=>{
  for(const reason of ['coast','finish']){
    const {r,events,trick}=bonusRide();
    trick();
    const bonus=r.atStake;
    if(reason==='finish')r.course.length=r.s+.5;
    for(let i=0;i<800;i++)r.step(FIXED);
    assert.equal(r.atStake,0);
    assert.equal(r.bank.total,bonus);
    assert.deepEqual(events,[{name:'banked',links:1,pts:bonus,reason}]);
  }
});
