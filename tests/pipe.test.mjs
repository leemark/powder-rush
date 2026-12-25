import test from 'node:test';
import assert from 'node:assert/strict';
import { PIPE, pipeProfile, makeCourse, rankFor, trails } from '../src/course.js';
import { Ride, FIXED } from '../src/ride.js';
import { Highlights } from '../src/replay.js';

const pipeIndex=trails.findIndex(c=>c.pipe);
function setup(endless=false,record=false) {
  const course=makeCourse(pipeIndex);
  if(endless)course.walls=Infinity;
  const scores=[], events=[], clips=record?new Highlights():null;
  const r=new Ride(course,(name,e)=>{
    clips?.event(name,e);
    if(name==='score')scores.push(e);
    events.push(name);
  });
  const p=r.pipe;
  const tick=(k={})=>{r.step(FIXED,k); clips?.record(r)};
  const until=(condition,keys={},seconds=180)=>{
    const end=r.time+seconds;
    while(!condition() && r.time<end && !r.finished)tick(typeof keys==='function'?keys(p,r):keys);
    assert.ok(condition(),'missed target at wall '+(p.hits+1)+' after '+r.time.toFixed(1)+' seconds');
  };
  return {course,r,p,scores,events,clips,tick,until};
}
const steer=p=>p.direction<0?{left:true}:{right:true};
const wild={spin:true,flip:true,wild:true};
function fullSend(p,r) {
  if(!r.air && p.sweetSpot && !p.pop)r.press('jump');
  if(r.air && !r.air.boosted && r.vh<1)r.press('jump');
  return {...steer(p),...wild};
}

test('a 52 metre wide pipe is flat at the centre and vertical at both lips',()=>{
  const {course:c}=setup();
  assert.equal(PIPE.rim*2,52);
  for(const side of [-1,1]){
    for(let n=0;n<=200;n++){
      const q=PIPE.arc*n/200*side;
      const {x,h,angle}=pipeProfile(q);
      assert.ok(Math.abs(c.bank(x)-h)<1e-6);
      assert.ok(Math.abs(c.floor(x,2000)-c.slope(2000)-h)<1e-6);
      if(Math.abs(q)<=PIPE.flat)assert.equal(h,0);
      if(n===200){
        assert.equal(x,PIPE.rim*side);
        assert.ok(Math.abs(h-18)<1e-7);
        assert.ok(Math.abs(angle-side*Math.PI/2)<1e-7);
      }
    }
  }
});

test('a tap chooses the first wall, then momentum returns to the opposite wall',()=>{
  for(const [key,sign] of [['left',-1],['right',1]]){
    const {r,p,events,until,scores}=setup();
    r.press(key);r.press(key);
    until(()=>r.air);
    assert.equal(r.x,sign*PIPE.rim);
    assert.equal(r.vx,0);
    assert.ok(r.vh>0);
    assert.equal(r.air.wall,sign);
    assert.equal(p.pumps,1);
    until(()=>r.air && r.remainingAir<.3);
    r.press(sign===1?'left':'right');
    until(()=>p.hits===1);
    assert.equal(r.x,sign*PIPE.rim);
    assert.equal(r.h,PIPE.radius);
    assert.ok(r.vh<0);
    assert.equal(p.direction,-sign);
    until(()=>r.air);
    assert.equal(p.pumps,2,'buffer a tap just before touching the snow');
    assert.equal(r.x,-sign*PIPE.rim);
    until(()=>p.hits===2);
    assert.equal(events.filter(name=>name==='pump').length,2);
    assert.ok(scores[1].wall.above>scores[0].wall.above);
  }
});

test('pumping builds height and the rider never skips a landing at maximum speed',()=>{
  const {r,p,tick,scores,events}=setup();
  const sides=[];
  let lastHeight=0;
  for(let n=0;n<180/FIXED && !r.finished;n++){
    const oldH=r.h,oldX=r.x,oldAir=!!r.air;
    tick(steer(p));
    assert.ok(Math.hypot(oldH-r.h,oldX-r.x)<.47);
    if(!r.air)assert.ok(Math.abs(r.course.bank(r.x)-r.h)<1e-6);
    if(oldAir && !r.air){
      sides.push(Math.sign(r.x));
      assert.ok(p.lastPeak>lastHeight);
      lastHeight=p.lastPeak;
    }
  }
  assert.equal(p.pumps,18);
  assert.ok(lastHeight>40);
  assert.deepEqual(sides,Array.from({length:18},(_,i)=>i%2?-1:1));
  assert.ok(r.finished && !r.air && r.h===0 && Math.abs(r.x)<=1);
  assert.equal(events.filter(n=>n==='finish').length,1);
  assert.equal(scores.length,18);
  assert.equal(p.bestWalls,0);
  assert.equal(rankFor(r.course,r.score),0);
});

test('a timed pop beats an early pop, and a midair boost adds height only once',()=>{
  const heights=[];
  for(const input of ['none','early','perfect','boost']){
    const {r,p,until,scores}=setup();
    if(input==='early')r.press('jump');
    if(input==='perfect'||input==='boost'){
      until(()=>p.sweetSpot,steer);
      r.press('jump');
      until(()=>p.pop===2,steer);
      r.press('jump');
    }
    until(()=>r.air && r.air.t>.25,steer);
    if(input==='boost'){
      r.press('jump');
      until(()=>r.air.boosted,steer);
      r.press('jump');
    }
    until(()=>p.hits===1);
    assert.equal(p.perfect,input==='boost'||input==='perfect'?1:0);
    assert.equal(r.stats.boosts,input==='boost'?1:0);
    assert.equal(scores[0].wall.perfect,!!p.perfect);
    assert.ok(p.lastPeak> (heights.at(-1)||0));
    heights.push(p.lastPeak);
  }
});

test('chained tricks span walls and preserve the best sequence after an empty air',()=>{
  const {r,p,until,scores}=setup();
  until(()=>p.hits===4,wild);
  const moves=p.moves;
  assert.equal(r.combo,4);
  assert.equal(p.streak,4);
  assert.equal(moves,scores.reduce((n,e)=>n+e.moves,0));
  assert.ok(moves>20);
  const peak=p.lastPeak;
  until(()=>p.hits===5);
  assert.equal(p.streak,0);
  assert.equal(p.moves,0);
  assert.equal(r.combo,0);
  assert.equal(p.bestMoves,moves);
  assert.equal(p.bestWalls,4);
  assert.ok(p.lastPeak>peak);
  until(()=>p.hits===6,{front:true});
  assert.equal(p.streak,1);
  assert.ok(r.stats.flips>0);
  assert.equal(scores.at(-1).moves,p.moves);
});

test('the 18-wall challenge rewards extra lift, wild tricks and variety',()=>{
  const {r,p,until,scores}=setup();
  until(()=>r.finished,fullSend);
  assert.equal(p.bestWalls,18);
  assert.equal(p.streak,18);
  assert.equal(p.moves,r.stats.tricks);
  assert.equal(p.perfect,18);
  assert.equal(r.combo,10);
  assert.equal(p.bestPoints,scores.reduce((n,e)=>n+e.pts,0));
  assert.ok(p.highest>54 && p.highest<=66);
  assert.ok(r.stats.combo>=20 && p.bestMoves>320);
  assert.equal(rankFor(r.course,r.score),3);
  const casual=setup();
  casual.until(()=>casual.r.finished,{wild:true});
  assert.ok(casual.r.score<r.score);
  assert.ok(rankFor(casual.course,casual.r.score)>=1);
});

test('an endless ride keeps moving past 18 walls, and the next challenge is still finite',()=>{
  const {r,p,until,events}=setup(true);
  until(()=>p.hits===54,fullSend,560);
  assert.equal(p.streak,54);
  assert.ok(p.moves>1000);
  assert.ok(!r.finished && !events.includes('finish'));
  assert.ok(p.highest<=66 && Number.isFinite(p.highest+r.score));
  assert.equal(setup().p.walls,18);
});

test('halfpipe replay retains both vertical transitions, peak and side',()=>{
  const {r,p,clips,until}=setup(false,true);
  r.press('left');
  until(()=>p.hits===1 && !clips.remaining,wild);
  const {wall,frames}=clips.last;
  assert.equal(wall.side,-1);
  assert.ok(frames[0].pipe.angle<0);
  assert.ok(frames.some(f=>f.air && f.pipe.angle===0));
  assert.equal(Math.max(...frames.map(f=>f.pipe.height)),p.lastPeak);
  assert.ok(frames.at(-1).pipe.angle<0 && !frames.at(-1).air);
  assert.equal(frames.at(-1).pipe.direction,1);
  const last=frames.at(-1).pipe.angle;
  until(()=>p.hits===3,wild);
  assert.equal(frames.at(-1).pipe.angle,last);
});


test('tapping trick keys on the wall buffers takeoff and Rush holds through a long air',()=>{
  const {r,p,scores,until}=setup();
  until(()=>p.sweetSpot);
  r.press('flip');
  r.press('wild');
  until(()=>r.air);
  r.rush=.2;
  until(()=>p.hits===1);
  assert.ok(scores[0].parts.includes('Backflip'));
  assert.ok(scores[0].parts.includes('Orbit'));
  assert.equal(scores[0].multiplier,2);
  until(()=>!r.rush);
  assert.equal(p.streak,1);
});

test('an uphill spin earns one alley-oop on either side even when it repeats',()=>{
  for(const side of ['left','right']){
    const {r,p,until,scores,events}=setup();
    r.press(side);
    until(()=>r.air);
    const direction=side==='left'?'right':'left';
    until(()=>p.hits===1,{spin:true,[direction]:true});
    assert.ok(r.stats.spins>1);
    assert.equal(events.filter(n=>n==='alley').length,1);
    assert.equal(scores[0].parts.filter(n=>n==='Alley-oop').length,1);
    until(()=>r.air);
    until(()=>p.hits===2,{spin:true,[direction]:true});
    assert.ok(!scores[1].parts.includes('Alley-oop'));
  }
});
