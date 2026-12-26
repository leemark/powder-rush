import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { makeCourse, trails, PIPE, pipeProfile } from '../src/course.js';
import { Ride, FIXED } from '../src/ride.js';
import { BAY, LINE_LIMIT } from '../src/gap-rails.js';
import { Highlights } from '../src/replay.js';
import { Rewind, SKIP } from '../src/rewind.js';
import { Mountain } from '../src/world.js';
import { SECTION } from '../src/scenery.js';

const index=trails.findIndex(t=>t.megaPark);
const course=(lap=1)=>makeCourse(index,{lap});
const held={wild:true,spin:true};
function setup(history=false) {
  const h=history?new Highlights():null;
  const events=[];
  const r=new Ride(course(),(name,e)=>{
    h?.event(name,e);
    if(['rebase','lap','bankLost','banked','finish','score'].includes(name))events.push({name,e});
  });
  const rewind=history?new Rewind(r,h):null;
  function step(keys=held) {
    r.step(FIXED,keys);
    h?.record(r);
    rewind?.record(r,h);
  }
  function until(condition,keys=held,max=120*90){
    while(!condition() && max-->0)step(keys);
    assert.ok(condition(),`timeout at ${r.time.toFixed(2)} s (lap ${r.course.lap})`);
  }
  return {r,h,events,step,until,rewind};
}
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,`${a} vs ${b}`);

test('Endless Mega Park generates varied sections without changing the classic finish',()=>{
  const original=makeCourse(index);
  assert.equal(original.length,2290);
  assert.equal(original.objects.at(-1).type,'finish');
  assert.equal(original.tracks.length,6);
  assert.equal(original.gaps.length,4);
  const patterns=new Set(),radii=new Set(),widths=new Set(),walls=new Set();
  for(let lap=1;lap<=24;lap++){
    const c=course(lap);
    assert.equal(c.length,Infinity);
    assert.equal(c.objects.some(o=>o.type==='finish'),false);
    assert.ok(c.objects.every((o,i)=>o.key===i && (!i||o.s>=c.objects[i-1].s)));
    assert.ok(c.objects.length<100);
    assert.equal(c.pipeStart%SECTION,0);
    assert.equal(c.city.pipes,5);
    assert.equal(c.city.walls,c.walls);
    assert.equal(c.city.tail,undefined);
    walls.add(c.walls);
    for(const t of c.tracks)if(t.loop)radii.add(Math.round(t.path[88].h));
    for(const g of c.gaps)widths.add(g.width);
    patterns.add([...c.tracks,...c.gaps].sort((a,b)=>a.s-b.s).map(o=>o.kind||'gap').join());
    for(const x of [-18,-14,-2,0,8,16,18]){
      near(c.bank(x,c.pipeStart),c.city.bank(x));
      near(c.floor(x,c.pipeStart),c.city.floor(x,c.pipeStart));
    }
  }
  assert.ok(patterns.size>=6 && radii.size>=4 && widths.size>=5);
  assert.deepEqual([...walls].sort(),[2,3,4]);
});

test('one two-key combo survives the whole pattern cycle with bounded scenery and an unbroken score',()=>{
  const {r,step,events}=setup();
  let loops=0,gaps=0,spirals=0,last=0;
  for(let i=0;i<120*620 && r.course.lap<=10;i++){
    const prev=r.course,x=r.x,h=r.h,s=r.s,score=r.score,moves=r.flow.moves,dist=r.flow.distance;
    if(prev.lap!==last){
      loops+=prev.tracks.filter(t=>t.loop).length;
      spirals+=prev.tracks.filter(t=>!t.loop).length;
      gaps+=prev.gaps.length;
      last=prev.lap;
    }
    step();
    const tail=r.course!==prev?r.course.tail:null;
    const displacement=Math.hypot(r.x+(tail?.x||0)-x,r.h-h,r.s+(tail?.s||0)-s);
    assert.ok(displacement<.48,'no warp during lane changes');
    assert.ok(!r.finished && r.endless && r.score>=score);
    assert.ok(r.flow.moves>=moves && r.flow.distance>=dist-1e-6);
    assert.ok(r.s<2200 && r.collected.size<=r.course.objects.length);
    if(tail){
      assert.equal(tail.city,prev.city);
      assert.equal(tail.city.tail,undefined);
      assert.equal(tail.s%BAY,0);
      assert.equal(r.pipe.offset,0);
      assert.ok(r.s<0 && r.pipe.ending);
      assert.equal(r.collected.size,0);
    }
  }
  assert.equal(r.course.lap,11);
  assert.ok(r.flow.distance>9000 && r.flow.best>500);
  assert.equal(r.flow.moves,r.stats.tricks);
  assert.equal(r.parkStats.loops,loops);
  assert.equal(r.parkStats.spirals,spirals);
  assert.equal(r.parkStats.gaps,gaps);
  assert.equal(r.flow.rails,10,'guided first rail per park');
  assert.equal(r.combo,10);
  assert.equal(r.bankMultiplier,8);
  assert.equal(r.bank.links,loops+spirals+gaps+r.flow.walls);
  assert.ok(!events.some(ev=>['finish','banked','bankLost'].includes(ev.name)));
});

test('catch five crisscrossing rails with hops, land in an outside lane and flip into the next stunt',()=>{
  const {r,until,step,events}=setup();
  const keys={...held,grind:true};
  until(()=>r.rail?.bridge,keys);
  const firstMoves=r.flow.moves;
  const shapes=new Set();
  for(let i=1;i<=LINE_LIMIT;i++){
    assert.equal(r.grind.number,i);
    shapes.add(r.rail.shape);
    if(i===LINE_LIMIT)break;
    until(()=>r.grind.progress>.51,keys);
    if(i%2)r.press('grind');
    else r.press('jump',keys);
    step(keys);
    assert.ok(r.air.approach.hop && r.air.entry.rails===i);
    until(()=>r.rail?.bridge,keys);
  }
  assert.ok(shapes.size>=3);
  until(()=>r.flow.walls===1,keys);
  assert.equal(r.flow.hops,4);
  assert.equal(r.flow.rails,5);
  assert.ok(r.stats.flips>4 && r.flow.moves>firstMoves+25);
  assert.equal(r.bank.links,3);
  until(()=>r.course.lap===2,keys);
  assert.equal(r.course.tail.lane,4);
  assert.equal(r.course.tail.x,144);
  assert.equal(r.flow.transfers,2);
  assert.equal(r.flow.rails,6);
  const moves=r.flow.moves;
  until(()=>r.parkStats.spirals===1);
  assert.ok(r.flow.moves>moves && r.combo>=6 && r.bank.links===6);
  assert.equal(events.filter(ev=>ev.name==='lap').length,1);
  const bonus=r.atStake,score=r.score;
  r.press('bank');
  assert.equal(r.atStake,0);
  assert.equal(r.score,score+bonus);
  assert.ok(r.flow.moves>moves,'cashing in preserves the trick line');
});

test('steering can bypass the guided rail, transfer in either direction, and still exit on snow',()=>{
  for(const dir of [-1,1]){
    const {r,until,step}=setup();
    until(()=>r.s>=r.course.pipeStart-1);
    const keys={...held,left:dir<0,right:dir>0};
    until(()=>r.air?.wall,keys);
    assert.equal(r.air.transfer.to,2+dir);
    assert.ok(!r.air.approach);
    until(()=>r.air.skipReady,keys);
    r.press(dir<0?'left':'right');
    assert.equal(r.air.transfer.steps,2);
    until(()=>r.flow.walls===1,keys);
    assert.equal(r.pipe.lane,2+2*dir);
    assert.equal(r.flow.rails,0);
    until(()=>r.course.lap===2);
    const c=r.course;
    assert.equal(c.tail.x,144*dir);
    for(const q of [-PIPE.arc,-12,0,12,PIPE.arc]){
      const {x,h}=pipeProfile(q);
      near(c.bank(x,0),h);
    }
    until(()=>!r.pipe);
    near(r.x,0);
    near(r.h,0);
    assert.ok(r.flow.moves>45 && r.atStake>0);
    step();
    assert.ok(r.speed>20 && !r.finished);
  }
});

test('an exit stays open for a late rail or boost, and follows the actual receiving lane',()=>{
  const {r,until,step}=setup();
  until(()=>r.flow.next);
  const anticipated=r.flow.next;
  assert.equal(anticipated.tail.lane,r.pipe.lane);
  assert.ok(anticipated.tail.s-r.s>90);
  r.press('grind');
  step();
  assert.ok(r.air.approach);
  assert.equal(r.flow.next,null);
  until(()=>r.rail?.bridge);
  r.press('front');
  until(()=>r.air && !r.air.approach && r.flow.next);
  assert.equal(r.flow.next.tail.lane,r.air.transfer.to);
  until(()=>r.remainingAir<.22);
  r.press('jump');
  step();
  assert.ok(r.air.boosted);
  until(()=>r.course.lap===2);
  assert.notEqual(r.course.tail.lane,anticipated.tail.lane);
  assert.equal(r.course.tail.lane,r.pipe.lane);
  assert.ok(r.s<=-28);
  until(()=>!r.pipe);
  assert.ok(r.flow.rails>=2 && r.flow.moves===r.stats.tricks);
});

test('rewinding through an exit restores the old lane, rail prediction, best clip and bonus exactly',()=>{
  const {r,h,rewind,step,until}=setup(true);
  until(()=>r.flow.next && r.remainingAir<1.8);
  const firstCourse=r.course,preview=r.flow.next,initial=r.flow.moves;
  const after=()=>{
    for(let i=0;i<SKIP;i++)step();
    return [r.score,r.flow.distance,r.flow.moves,r.bank.pool,r.bank.links,r.x,r.s,r.h,
      r.stats.tricks,r.parkStats.loops,h.last.pts,h.last.frames.length,h.best.pts,...r.collected];
  };
  const original=after();
  assert.equal(r.course,preview);
  assert.ok(!r.pipe && r.flow.moves>initial);
  assert.ok(h.last.frames.some(frame=>frame.course===firstCourse));
  assert.ok(h.last.frames.some(frame=>frame.course===preview));
  assert.equal(rewind.restore(r,h),5);
  assert.equal(r.course,firstCourse);
  assert.equal(r.flow.next,preview);
  assert.equal(r.flow.moves,initial);
  assert.deepEqual(after(),original);
});

test('a missed full jump breaks the line but a tiny bank-to-ramp contact never does',()=>{
  const {r,step,until}=setup();
  until(()=>r.parkStats.loops===1);
  const moves=r.flow.moves,atStake=r.atStake;
  r.launch('bank',3);
  r.air.t=.32;
  r.land();
  assert.equal(r.flow.moves,moves);
  assert.equal(r.atStake,atStake);
  r.press('jump');
  step({});
  until(()=>!r.air,{});
  assert.equal(r.flow.moves,0);
  assert.equal(r.combo,0);
  assert.equal(r.atStake,0);
  assert.equal(r.flow.best,moves);
});

test('rendering reuses the actual bay and junction across touchdown and bounds the section cache',()=>{
  const {r,until}=setup();
  until(()=>r.flow.next && r.remainingAir<.12);
  const material=new THREE.MeshBasicMaterial();
  const mixed={static:material,cliff:material,piste:material,details:material,pines:material,
    junction:material,banner:material,lanes:Array(5).fill(material)};
  const m=Object.assign(Object.create(Mountain.prototype),{
    mixed,sections:new Map(),scene:new THREE.Scene()
  });
  m.track(r.course,r.s,false,r.flow.next);
  const gate=m.sections.get('slope0');
  const bay=m.sections.get('wall'+Math.floor(r.s/BAY));
  assert.ok(gate && bay);
  const {x,s}=r.flow.next.tail;
  near(gate.position.x,x);
  near(gate.position.z,-s);
  until(()=>r.course.lap===2);
  m.track(r.course,r.s);
  assert.equal(m.sections.get('slope0'),gate);
  assert.equal(m.sections.get('wall'+Math.floor((r.s+s)/BAY)),bay);
  near(gate.position.x,0);
  near(gate.position.z,0);
  near(bay.position.x,-x);
  near(bay.position.z,s);
  for(let d=0;d<r.course.pipeStart+330;d+=75){
    m.track(r.course,d);
    assert.ok(m.sections.size<=7);
    assert.equal(m.scene.children.length,m.sections.size);
  }
});
