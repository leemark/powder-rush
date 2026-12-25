import test from 'node:test';
import assert from 'node:assert/strict';
import { PIPE, pipeProfile, makeCourse, rankFor, trails } from '../src/course.js';
import { Ride, FIXED } from '../src/ride.js';
import { Highlights } from '../src/replay.js';

const pipeIndex=trails.findIndex(c=>c.pipe);
const cityIndex=trails.findIndex(c=>c.id==='pipe-city');
function setup(endless=false,record=false,index=pipeIndex) {
  const course=makeCourse(index);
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

const city=(endless=false,record=false)=>setup(endless,record,cityIndex);

test('Pipe City has five identical snow profiles separated by recessed 20 m gaps',()=>{
  const {course:c,p}=city();
  assert.equal(p.walls,20);
  assert.equal(p.lane,2);
  assert.deepEqual(c.centers,[-144,-72,0,72,144]);
  for(const x of c.centers){
    for(let i=-100;i<=100;i++){
      const point=pipeProfile(i*PIPE.arc/100);
      assert.ok(Math.abs(c.bank(x+point.x)-point.h)<1e-6);
    }
    if(x===c.centers.at(-1))continue;
    assert.ok(c.bank(x+c.spacing/2)<PIPE.radius);
    assert.equal(c.spacing-2*PIPE.rim,20);
  }
});

test('hold through takeoff to transfer, release to stay, or tap while rising to change lanes',()=>{
  for(const [side,dir] of [['left',-1],['right',1]]){
    const {p,r,until,scores}=city();
    r.press(side);
    until(()=>r.air,{[side]:true});
    assert.equal(r.air.transfer.to,2+dir);
    assert.equal(r.air.transfer.distance,20);
    assert.equal(p.lane,2,'the new pipe counts only after landing');
    until(()=>p.hits===1);
    assert.equal(p.direction,dir);
    assert.equal(p.q,-dir*PIPE.arc);
    assert.equal(r.x,p.offset-dir*PIPE.rim);
    assert.equal(r.vx,0);
    assert.ok(r.vh<0 && r.h===PIPE.radius);
    assert.equal(scores[0].moves,1);
    assert.deepEqual(scores[0].parts,['Transfer']);
    assert.equal(r.combo,1);
    assert.equal(p.transfers,1);
    until(()=>r.air && r.air.t>.35);
    assert.equal(r.air.transfer,undefined);
    assert.equal(p.transferOption(r),1);
    r.press(side);
    until(()=>p.hits===2);
    assert.equal(p.lane,2+2*dir);
    assert.equal(p.streak,2);
    assert.equal(p.transfers,2);
    // The outermost wall safely turns the player back into the park.
    until(()=>r.air,{[side]:true});
    r.press(side);
    assert.equal(p.transferOption(r),0);
    assert.equal(r.air.transfer,undefined);
    until(()=>p.hits===3,wild);
    assert.equal(p.streak,3);
    assert.equal(p.direction,-dir);
    assert.equal(p.lane,2+2*dir);
    // A regular wall air is still available beside a valid gap.
    const reverse=side==='left'?'right':'left';
    r.press(reverse);
    until(()=>r.air && r.vh<0);
    r.press(reverse);
    until(()=>p.hits===4,{spin:true});
    assert.equal(p.streak,4);
    assert.equal(p.transfers,2);
    assert.equal(p.lane,2+2*dir);
  }
});

test('a single 20-wall combo can cross every pipe with a one-time park bonus',()=>{
  const {p,r,until,scores,events}=city();
  until(()=>r.finished,fullSend);
  assert.equal(p.streak,20);
  assert.equal(p.bestMoves,r.stats.tricks);
  assert.equal(p.transfers,16);
  assert.equal(p.doubles,0,'held keys must not trigger skips');
  assert.equal(p.visited.size,5);
  const all=scores.filter(e=>e.wall.complete);
  assert.equal(all.length,1);
  assert.ok(all[0].wall.bonus>=4500);
  assert.ok(scores.every((e,i)=>e.wall.count===i+1));
  assert.equal(p.bestPoints,scores.reduce((n,e)=>n+e.pts,0));
  assert.equal(events.filter(n=>n==='finish').length,1);
  assert.equal(r.combo,10);
  assert.equal(rankFor(r.course,r.score),3);
  assert.ok(Math.abs(r.x-p.offset)<=1);
});

test('a double transfer clears the middle pipe without a false landing or visit',()=>{
  for(const dir of [1,-1]){
    const {p,r,tick,until,scores,clips}=city(false,true);
    const side=dir<0?'left':'right';
    // Build height inside the starting pipe before committing to a transfer.
    r.press(dir<0?'right':'left');
    until(()=>p.hits===3,wild);
    assert.equal(p.direction,dir);
    until(()=>p.transferOption(r)===2,fullSend);
    assert.equal(p.visited.size,1);
    const start=r.x;
    r.press(side);
    r.press(side);
    assert.equal(r.x,start);
    assert.equal(r.air.transfer.distance,92);
    assert.equal(r.air.transfer.steps,2);
    assert.equal(p.transferOption(r),0);
    while(r.air){
      const old=r.x;
      tick(wild);
      assert.ok(dir*(r.x-old)>=0 && Math.abs(r.x-old)<.5);
      assert.ok(r.h>=PIPE.radius);
      if(r.air)assert.equal(p.lane,2);
    }
    assert.equal(p.hits,4);
    assert.equal(p.transfers,1);
    assert.equal(p.doubles,1);
    assert.deepEqual([...p.visited],[2,2+2*dir]);
    assert.equal(p.streak,4);
    assert.equal(scores.length,4);
    assert.ok(scores.at(-1).parts.includes('Double transfer'));
    until(()=>!clips.remaining);
    const {frames,wall}=clips.last;
    assert.equal(wall.transfer.distance,92);
    assert.equal(frames[0].pipe.lane,2);
    assert.equal(frames.at(-1).pipe.lane,p.lane);
    assert.ok(frames.some(f=>f.air?.transfer?.steps===1));
    assert.ok(frames.some(f=>f.air?.transfer?.steps===2));
    assert.equal(wall.side,dir);
    assert.ok(frames.findLast(f=>f.air).pipe.angle*dir<0);
  }
});

test('a borderline skip gives the player time to react after a perfect pop and boost',()=>{
  const {p,r,until}=city();
  until(()=>p.sweetSpot,steer);
  r.press('jump');
  until(()=>r.air && r.air.t>=.1,steer);
  r.press('jump');
  until(()=>p.transferOption(r)===2,steer,1);
  const prompt=r.time;
  until(()=>r.time-prompt>=.45,steer);
  assert.equal(p.transferOption(r),2);
  r.press('right');
  until(()=>p.hits===1);
  assert.equal(p.lane,4);
  assert.equal(p.doubles,1);
});

test('late boosts on double transfers never overshoot, even deep into an endless combo',()=>{
  const {r,p,tick}=city(true);
  while(p.hits<32 && r.time<350) {
    if(r.air && !r.air.boosted && r.remainingAir<.105)r.press('jump');
    if(p.transferOption(r)===2)r.press(p.direction>0?'right':'left');
    const t=r.air?.transfer,prev=r.x,dir=p.direction,bank=p.angle;
    tick({...steer(p),...wild});
    assert.ok(Number.isFinite(r.vx+r.x+r.h+r.score));
    assert.ok(Math.abs(p.angle-bank)<.06,'bank changes continuously through a late boost');
    if(t){
      assert.ok(dir*(t.target-r.x)>=-1e-8 && dir*(r.x-prev)>=-1e-8);
      assert.ok(Math.abs(prev-r.x)<.5);
      if(!r.air)assert.equal(r.x,t.target);
    }
  }
  assert.equal(p.hits,32);
  assert.equal(r.stats.boosts,32);
  assert.equal(p.streak,32);
  assert.ok(p.doubles>10 && !r.finished);
  assert.equal(city().p.walls,20);
});
