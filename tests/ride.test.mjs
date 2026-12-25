import test from 'node:test';
import assert from 'node:assert/strict';
import { makeCourse, rankFor, rng, trails, rampHeight, railHeight, APRON } from '../src/course.js';
import { Ride, FIXED } from '../src/ride.js';

function setup(i=0) {
  const events=[];
  const c=makeCourse(i);
  const r=new Ride(c,(name,detail)=>events.push({name,detail,t:r.time}));
  const until=(condition,k={},limit=23000)=>{
    let frames=0;
    while(!condition()&&frames++<limit)r.step(FIXED,typeof k==='function'?k():k);
    assert.ok(frames<limit,'simulation did not reach the target');
  };
  return {r,events,until,c};
}

test('the first jump teaches takeoff and rewards a spin with no steering',()=>{
  const { r,until,events }=setup();
  until(()=>r.air);
  assert.equal(r.stats.bolts,4);
  assert.equal(r.air.kind,'ramp');
  assert.ok(r.time>2 && r.time<4);
  r.press('spin');
  until(()=>!r.air,{spin:true});
  assert.equal(r.stats.spins,2);
  assert.equal(r.stats.rings,1);
  assert.equal(r.stats.crashes,0);
  assert.equal(events.filter(e=>e.name==='score').length,1);
  assert.ok(r.score>1300);
  assert.equal(r.h,0);
});

test('one tap rotates once, a held key chains until landing, and a late tap is safe',()=>{
  for(const [key,time,expected] of [['flip',.3,1],['spin',.3,1],['spin',.1,0]]) {
    const {r,until}=setup();
    r.press('jump'); r.step(FIXED);
    until(()=>r.remainingAir<time+.12);
    r.press(key);
    until(()=>!r.air);
    assert.equal(r.stats.tricks,expected);
    assert.equal(r.stats.crashes,0);
  }
});
test('super pop adds hang time and the trick buttons combine in midair',()=>{
  const times=[];
  for(const pop of [false,true]){
    const {r,until,events}=setup();
    until(()=>r.ramp);
    if(pop)r.press('jump');
    until(()=>r.air);
    assert.equal(r.air.pop,pop);
    until(()=>!r.air,{spin:true,flip:true,grab:true});
    assert.match(events.find(e=>e.name==='score').detail.name,/Cork .*Indy/);
    assert.equal(r.stats.grabs,1);
    times.push(r.stats.airTime);
  }
  assert.ok(times[1]>times[0]+.1);
});

test('side hits work from either edge and point the rider back into play',()=>{
  for (const side of ['left','right']) {
    const {r,until,c}=setup();
    until(()=>r.air,{[side]:true});
    assert.equal(r.air.kind,'bank');
    assert.ok(Math.abs(r.x)<=c.half);
    until(()=>!r.air);
    assert.ok(Math.abs(r.x)<c.half-5);
  }
});
test('ride onto a rail, ollie out for a trick, never score it twice',()=>{
  const {r,until,events}=setup();
  r.s=110;r.x=5;
  until(()=>r.rail);
  until(()=>r.s>135);
  assert.ok(Math.abs(r.h-1.06)<.01);
  r.press('jump');r.step(FIXED);
  assert.equal(r.air.kind,'rail');
  r.press('flip');
  until(()=>!r.air);
  assert.equal(r.stats.rails,1);assert.equal(r.stats.flips,1);
  assert.equal(events.filter(e=>e.name==='rail').length,1);
  assert.equal(r.combo,2);
});
test('a chain times out and Rush awards double points and more speed',()=>{
  const {r,until}=setup();
  r.award('Ollie',100);
  assert.equal(r.score,100);
  r.gain(1);
  r.award('Boardslide',200);
  assert.equal(r.score,900);
  assert.equal(r.multiplier,4);
  r.x=13.4;
  until(()=>r.time>2);
  assert.ok(r.speed>25);
  until(()=>r.time>6.1);
  assert.equal(r.multiplier,1);
});
test('obstacles break a chain and recover automatically, logs can be jumped',()=>{
  for(const hop of [false,true]) {
    const {r,until}=setup();
    r.s=1242;r.x=0;r.speed=21;
    r.award('Indy',260);
    if(hop)r.press('jump');
    until(()=>r.s>1255);
    assert.equal(r.stats.crashes,hop?0:1);
    assert.equal(r.combo,hop?1:0);
    until(()=>r.s>1275);
    assert.ok(!r.crash && r.speed>16);
  }
});
test('a full course is reproducible and the finish score freezes',()=>{
  for(const i of trails.keys()) {
    const scores=[];
    for(let run=0;run<2;run++){
      const {c,r,until,events}=setup(i);
      until(()=>r.finished);
      assert.equal(events.filter(e=>e.name==='finish').length,1);
      assert.ok(r.time>50 && r.time<(c.pipe?135:120));
      assert.ok(r.stats.jumps>=8);
      if(c.id==='clouds') {
        assert.equal(r.stats.jumps,16);
        assert.equal(r.stats.rails,0,'the freestyle line stays clear of rails');
        assert.equal(c.objects.filter(o=>o.xl).length,16);
        assert.ok(c.objects.some(o=>o.type==='rail' && o.x!==0));
      } else if(c.pipe) {
        assert.equal(r.stats.jumps,c.walls);
        assert.equal(r.stats.rails,0);
      } else assert.ok(r.stats.rails>=1);
      assert.equal(rankFor(c,r.score),0,'coasting must not earn a medal');
      const score=r.score;
      for(let j=0;j<500;j++)r.step(FIXED,{spin:true,grab:true});
      assert.equal(r.score,score);
      scores.push(score);
      assert.equal(rankFor(c,c.medals[2]),3);
    }
    assert.equal(scores[0],scores[1]);
  }
});
test('the geometry and collision boundaries agree',()=>{
  for(const i of trails.keys()){
    const c=makeCourse(i);
    let prev=-Infinity;
    for(const f of c.objects){
      assert.ok(f.s>=prev);prev=f.s;
      if(f.type==='ramp'){
        assert.ok(rampHeight(f,f.s-f.len)<1e-8);
        assert.equal(rampHeight(f,f.s),f.height);
        assert.ok(rampHeight(f,f.s,f.x+f.w/2+APRON)<1e-8);
      }
      if(f.type==='rail') {
        assert.ok(railHeight(f,f.s-3.6)<1e-8);
        assert.equal(railHeight(f,f.s),1.06);
      }
    }
  }
});
test('stress all trails with frequent steering, taps and air changes',()=>{
  for(const i of trails.keys())for(let run=0;run<6;run++){
    const rand=rng(i*111+run+167);
    const {r,c}=setup(i);
    let k={},length=0;
    while(!r.finished && r.time<180){
      if(length--<=0) {
        k={left:rand()<.45,right:rand()<.45,up:rand()<.42,down:rand()<.11};
        length=Math.floor(8+rand()*123);
      }
      for(const key of ['jump','spin','flip','front','grab','wild','orbit','hand','rocket','super'])if(rand()<.006)r.press(key);
      const old=r.h;
      r.step(FIXED,k);
      assert.ok(Number.isFinite(r.s+r.score+r.vx+r.x+r.h));
      assert.ok(Math.abs(r.x)<=c.half);
      assert.ok(r.h>=0);
      assert.ok(Math.abs(r.h-old)<.6,'discontinuous height at '+r.s);
      assert.ok(r.energy>=0 && r.energy<=1);
      assert.ok(r.combo>=0 && r.combo<=(c.pipe?10:5));
    }
    assert.ok(r.finished && r.score>1000);
  }
});


test('unassisted downhill jumps follow world-space gravity over changing terrain',()=>{
  const {r,c,until}=setup();
  until(()=>r.air);
  const {s,h,vh,speed,time}=r;
  const elevation=c.slope(s)+h;
  const vy=vh+speed*(c.slope(s+1)-c.slope(s-1))*.5;
  for(let i=1;i<=192;i++){
    r.step(FIXED);
    const dt=r.time-time;
    const expected=elevation+vy*dt-9.81*dt*dt/2;
    assert.ok(r.air && Math.abs(c.slope(r.s)+r.h-expected)<1e-7);
  }
  assert.ok(r.speed<speed && r.speed>speed*.96);
});

test('lip speed feeds launch height and clean landings compress the knees',()=>{
  const heights=[];
  for(const tuck of [false,true]){
    const {r,until}=setup();
    until(()=>r.air,{up:tuck});
    heights.push(r.vh);
    until(()=>!r.air);
    assert.ok(r.rebound>0);
    const start=r.squat;
    for(let i=0;i<12;i++)r.step(FIXED);
    assert.ok(r.squat>start+.2);
    for(let i=0;i<120;i++)r.step(FIXED);
    assert.ok(Math.abs(r.squat)<.03);
  }
  assert.ok(heights[1]>heights[0]+.9);
});

test('air control retains lateral momentum but the snow edge slows a released carve',()=>{
  const riding=setup().r, flying=setup().r;
  for(let i=0;i<37;i++){
    riding.step(FIXED,{right:true});
    flying.step(FIXED,{right:true});
  }
  flying.press('jump');
  flying.step(FIXED,{right:true});
  riding.step(FIXED,{right:true});
  const vx=flying.vx;
  assert.ok(vx>5);
  for(let i=0;i<36;i++){
    flying.step(FIXED);
    riding.step(FIXED);
  }
  assert.ok(flying.vx>.85*vx);
  assert.ok(riding.vx<.15*vx);
  assert.ok(flying.x>riding.x+1);
});
