import test from 'node:test';
import assert from 'node:assert/strict';
import { PIPE, pipeProfile, makeCourse, rankFor, trails } from '../src/course.js';
import { Ride, FIXED } from '../src/ride.js';
import { BAY, ENTRY_SPEED, GOLD_START, gapRail, railPoint, railTangent, grindSpeed, hopApproach, coastToRail } from '../src/gap-rails.js';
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

test('all eight rail profiles span each gap in both directions and clear the recessed deck',()=>{
  const {course:c}=city();
  const shapes=new Set();
  for(let gap=0;gap<c.pipes-1;gap++){
    for(let slot=0;slot<4;slot++){
      const a=gapRail(c,gap,slot,1), b=gapRail(c,gap,slot,-1);
      shapes.add(a.name);
      assert.ok(a.s>=slot*BAY && a.s+a.len<(slot+1)*BAY);
      assert.deepEqual(railPoint(a,0),{x:a.x,h:PIPE.radius,s:a.s});
      assert.deepEqual(railPoint(a,.5),railPoint(b,.5));
      assert.equal(railPoint(a,1).x,b.x);
      assert.ok(railPoint(a,1).h>PIPE.radius);
      for(let n=0;n<=120;n++){
        const point=railPoint(a,n/120), mirror=railPoint(b,n/120);
        assert.ok(Math.abs(point.x+mirror.x-2*a.mid)<1e-8);
        assert.equal(point.h,mirror.h);
        assert.ok(point.x>c.centers[gap]+PIPE.rim && point.x<c.centers[gap+1]-PIPE.rim);
        assert.ok(point.h>c.bank(point.x)+2);
      }
    }
  }
  assert.equal(shapes.size,8);
});

test('one G tap links takeoff, grind and an automatic flip into a single landing on either side',()=>{
  for(const dir of [-1,1]){
    const {p,r,scores,events,until}=city();
    r.press(dir<0?'left':'right');
    r.press('grind');
    until(()=>r.air?.approach);
    const rail=r.air.transfer.rail;
    assert.equal(rail.dir,dir);
    assert.equal(p.transferOption(r),0);
    until(()=>r.rail);
    assert.equal(r.speed,ENTRY_SPEED);
    assert.equal(r.x,rail.x);
    assert.equal(r.s,rail.s);
    assert.equal(p.hits,0);
    assert.equal(p.lane,2);
    assert.equal(p.visited.size,1);
    until(()=>r.air?.entry);
    assert.equal(scores.length,0);
    assert.equal(r.stats.rails,0);
    assert.equal(r.air.transfer.rail,rail);
    assert.equal(r.air.entry.sweet,false);
    assert.equal(p.transferOption(r),0);
    assert.equal(p.canCatch(r),false);
    until(()=>p.hits===1);
    assert.equal(p.lane,2+dir);
    assert.equal(p.transfers,1);
    assert.equal(p.streak,1);
    assert.equal(r.combo,1);
    assert.equal(p.moves,3);
    assert.equal(r.stats.rails,1);
    assert.equal(r.stats.flips,1);
    assert.ok(p.railDistance>rail.len);
    assert.deepEqual(scores[0].parts,[rail.name,'Backflip','Transfer']);
    assert.equal(scores[0].clean,true);
    assert.deepEqual(events.filter(n=>['jump','rail','railPop','land','score'].includes(n)),
      ['jump','rail','railPop','land','score']);
    until(()=>r.air);
    assert.ok(!r.air.transfer,'a tap should only take one rail');
  }
});

test('a late rail choice redirects a rising transfer, respects a committed skip and can be cancelled on snow',()=>{
  const {p,r,until}=city();
  r.press('grind');
  assert.ok(p.armed);
  r.press('grind');
  assert.ok(!p.armed);
  until(()=>r.air?.transfer && r.air.t>.22,{right:true});
  assert.ok(!r.air.approach && p.canCatch(r));
  const {x,s,vx}=r;
  r.press('grind');
  assert.ok(r.air.approach);
  assert.deepEqual([r.x,r.s,r.vx],[x,s,vx]);
  until(()=>p.hits===1);
  assert.equal(p.lane,3);
  assert.equal(r.stats.rails,1);
  const next=city();
  next.until(()=>next.p.transferOption(next.r)===2,fullSend);
  next.r.press(next.p.direction>0?'right':'left');
  assert.equal(next.r.air.transfer.steps,2);
  next.r.press('grind');
  assert.ok(!next.r.air.approach);
  assert.equal(next.r.air.transfer.steps,2);
  const solo=setup();
  solo.r.press('grind');
  solo.until(()=>solo.r.air,{grind:true,right:true});
  assert.ok(!solo.r.air.transfer);
});

test('rail timing rewards gold pops and charging, with a normal air boost still available after release',()=>{
  const attempt=(progress,charge=false)=>{
    const {p,r,scores,until,events}=city();
    r.press('grind');
    until(()=>r.air);
    if(charge){
      r.press('jump');r.press('jump');
      assert.equal(events.filter(n=>n==='railCharge').length,1);
      assert.equal(r.stats.boosts,0);
    }
    until(()=>r.grind && r.grind.progress>=progress);
    r.press('jump');
    until(()=>r.air);
    assert.equal(r.air.entry.sweet,progress>=GOLD_START);
    const velocity=r.vh;
    until(()=>p.hits);
    assert.equal(p.railPops,progress>=GOLD_START?1:0);
    return {velocity,score:scores[0].pts};
  };
  const early=attempt(.38),gold=attempt(GOLD_START),charged=attempt(GOLD_START,true);
  assert.ok(early.velocity<gold.velocity && gold.velocity<charged.velocity);
  assert.ok(early.score<gold.score && gold.score<charged.score);
  const {p,r,until}=city();
  r.press('grind');
  until(()=>r.air?.entry && r.air.t>.5);
  r.press('jump');
  until(()=>r.stats.boosts);
  r.press('jump');
  until(()=>p.hits);
  assert.equal(r.stats.boosts,1);
  assert.equal(p.lane,3);
});

test('grind contact and airtime survive in a single clip with the moves in order',()=>{
  const {r,p,clips,scores,until,events}=city(false,true);
  const keys={grind:true,wild:true,spin:true};
  until(()=>r.grind,keys);
  r.press('front');
  keys.grind=false;
  until(()=>r.grind.progress>=.76,keys);
  r.press('jump');
  until(()=>p.hits,keys);
  until(()=>!clips.remaining);
  const {parts,wall,moves,frames,time}=clips.last;
  assert.equal(scores.length,1);
  assert.equal(clips.best,clips.last);
  assert.equal(events.filter(n=>n==='jump').length,1);
  assert.equal(parts.filter(name=>name==='Transfer').length,1);
  assert.match(parts.join(' + '),/Orbit.*Sky arch.*Rail 720.*Nose press.*Handplant.*Misty.*Transfer/);
  assert.equal(wall.rail.railMoves,5);
  assert.equal(r.stats.railTricks,5);
  assert.equal(moves,r.stats.tricks);
  assert.equal(moves,p.moves);
  assert.equal(moves,r.stats.spins+r.stats.flips+r.stats.specials+r.stats.railTricks+1);
  assert.ok(Math.abs(time-r.stats.airTime)<1e-6);
  const start=frames.findIndex(f=>f.rail), end=frames.findLastIndex(f=>f.rail);
  assert.ok(start>0 && end>start);
  assert.ok(frames[start-1].air && frames[end+1].air);
  assert.equal(frames[0].pipe.lane,2);
  assert.equal(frames.at(-1).pipe.lane,3);
  assert.ok(frames[end].grind.distance>27);
  for(const f of frames.slice(start,end+1)){
    const target=railPoint(f.rail,f.grind.progress);
    assert.ok(Math.hypot(target.x-f.x,target.h-f.h,target.s-f.s)<1e-6);
  }
  assert.ok(frames.slice(end+1).some(f=>f.air?.flip.sign===-1));
  assert.ok(Math.abs((end-start+1)*FIXED-wall.rail.railTime)<1e-6);
});

test('popping deep below the rim finishes an interrupted handplant without falling through the far wall',()=>{
  const {r,p,until,scores}=city();
  r.press('left');
  r.press('grind');
  until(()=>r.grind && r.grind.progress>=.37);
  assert.equal(r.rail.name,'Riptide');
  r.press('wild');
  r.press('flip');
  until(()=>r.grind.progress>=.5);
  assert.ok(r.h<PIPE.radius-3);
  r.press('jump');
  until(()=>r.air);
  assert.ok(r.h<PIPE.radius && r.vh>0 && r.remainingAir>1);
  assert.equal(p.hits,0);
  assert.equal(r.air.special.name,'Handstand');
  assert.ok(!r.air.entry.sweet);
  until(()=>p.hits);
  assert.equal(p.lane,1);
  assert.equal(scores.length,1);
  assert.ok(scores[0].clean);
  assert.deepEqual(scores[0].parts,['Riptide','Tail press','Backflip','Transfer','Handstand']);
  assert.equal(r.h,PIPE.radius);
  assert.equal(r.vx,0);
  assert.equal(r.x,r.course.centers[1]+PIPE.rim);
});

test('holding G and Wild links all 20 walls through four outside turns and 16 grinds',()=>{
  const {r,p,until,scores}=city();
  until(()=>r.finished,{grind:true,wild:true},250);
  assert.equal(p.hits,20);
  assert.equal(p.bestWalls,20);
  assert.equal(p.transfers,16);
  assert.equal(p.visited.size,5);
  assert.equal(r.stats.rails,16);
  assert.ok(p.railDistance>16*33);
  assert.equal(r.stats.jumps,20);
  assert.equal(p.moves,r.stats.tricks);
  assert.equal(p.bestPoints,scores.reduce((total,e)=>total+e.pts,0));
  assert.equal(scores.filter(e=>e.wall.complete).length,1);
  assert.equal(scores.filter(e=>!!e.wall.rail).length,16);
  assert.deepEqual(scores.map(e=>e.wall.count),Array.from({length:20},(_,i)=>i+1));
  assert.ok(new Set(scores.flatMap(e=>e.wall.rail?[e.wall.transfer.rail.name]:[])).size>=4);
  assert.equal(r.combo,10);
});

test('braking, early exits and boosting in endless mode preserve forward travel and wall contact',()=>{
  const {r,p,tick}=city(true);
  const held={grind:true,down:true,wild:true};
  while(p.hits<28 && r.time<300){
    const {s,x,h}=r;
    if(r.grind && r.grind.progress>=(p.hits%5)*.19)r.press('jump');
    if(r.air?.entry && !r.air.boosted && r.remainingAir<.27)r.press('jump');
    tick(r.grind?{...held,grind:false}:held);
    assert.ok(r.s>=s && r.speed>0 && r.speed<=38.01);
    assert.ok(Math.hypot(r.s-s,r.x-x,r.h-h)<.47);
    if(!r.air && !r.rail)assert.ok(Math.abs(r.h-r.course.bank(r.x))<1e-5);
  }
  assert.equal(p.streak,28);
  assert.equal(p.transfers,r.stats.rails);
  assert.ok(r.stats.rails>20 && r.stats.boosts>20);
  assert.ok(!r.finished);
});

test('a boosted pop against the Switchback bend turns smoothly and carries Rush to the far lip',()=>{
  const {p,r,scores,until,tick}=city();
  r.s=BAY;
  r.press('grind');
  until(()=>r.air);
  r.rush=.1;
  until(()=>r.grind && r.grind.progress>=.7);
  assert.equal(r.rail.name,'Switchback');
  assert.ok(r.vx<0);
  const before=r.x;
  r.press('jump');
  tick();
  assert.ok(r.air && r.x<before && r.vx<0);
  until(()=>r.air.t>.15);
  r.press('jump');
  while(!p.hits && r.time<15){
    const x=r.x;
    tick();
    assert.ok(Math.abs(r.x-x)<.2);
    assert.ok(r.x>=PIPE.rim && r.x<=PIPE.rim+PIPE.gap);
    assert.ok(r.rush>0);
  }
  assert.equal(r.stats.boosts,1);
  assert.equal(p.lane,3);
  assert.equal(scores[0].multiplier,2);
  assert.ok(scores[0].clean);
});

test('a five-rail line keeps its flips, charge, Rush, replay and one transfer on either side',()=>{
  for(const dir of [-1,1]) {
    const {r,p,scores,events,clips,tick,until}=city(false,true);
    const rails=[];
    r.press(dir===1?'right':'left');
    r.press('grind');
    until(()=>r.air);
    r.rush=.09;
    for(let i=1;i<=5;i++){
      until(()=>r.rail);
      const {rail,grind}=r;
      rails.push(rail);
      assert.equal(grind.number,i);
      assert.equal(p.hits,0);
      assert.equal(r.stats.rails,0);
      assert.equal(scores.length,0);
      assert.ok(r.rush>0);
      if(i===5){
        assert.equal(grind.next,null);
        break;
      }
      const far=i%2===0;
      const side=i<=2?1:-1;
      const {s}=rail;
      until(()=>grind.progress>=(far?.75:.45));
      r.press(side===1?'right':'left');
      const target=grind.next;
      assert.equal(target.dir,-side);
      assert.equal(target.s-s,BAY*(far?2:1));
      if(far)r.press('front');
      r.press('grind');
      tick();
      assert.equal(r.air.approach.rail,target);
      assert.ok(r.air.approach.hop);
      assert.equal(r.air.transfer.from,2);
      assert.equal(r.air.transfer.to,2+dir);
      until(()=>r.air?.flip.duration>0);
      assert.equal(r.air.flip.sign,far?-1:1);
      r.press('jump');
      assert.ok(r.air.charged);
      until(()=>r.rail);
      assert.equal(r.rail,target);
      assert.equal(r.x,target.x);
      assert.equal(r.s,target.s);
      assert.equal(r.h,PIPE.radius);
    }
    until(()=>p.hits===1);
    assert.equal(r.stats.flips,5);
    assert.equal(r.stats.rails,5);
    assert.equal(p.hops,4);
    assert.equal(p.longestLine,5);
    assert.equal(p.railPops,2);
    assert.equal(p.transfers,1);
    assert.equal(p.lane,2+dir);
    assert.equal(r.stats.jumps,1);
    assert.equal(r.combo,1);
    assert.equal(scores.length,1);
    const hit=scores[0];
    assert.equal(hit.multiplier,2);
    assert.equal(hit.parts.filter(t=>t==='Transfer').length,1);
    assert.equal(hit.parts.filter(t=>t==='Frontflip').length,2);
    assert.equal(hit.parts.filter(t=>t==='Backflip').length,3);
    assert.equal(hit.moves,r.stats.flips+r.stats.railTricks+1);
    assert.equal(p.bestMoves,hit.moves);
    assert.ok(Math.abs(hit.time-r.stats.airTime)<1e-6);
    assert.equal(hit.wall.rail.rails,5);
    assert.deepEqual(events.filter(t=>t==='land'||t==='score'),['land','score']);
    until(()=>!clips.remaining);
    const {frames}=clips.last;
    const caught=[...new Set(frames.map(f=>f.rail).filter(Boolean))];
    assert.deepEqual(caught,rails);
    const previews=[...new Set(frames.map(f=>f.air?.transfer?.rail).filter(Boolean))];
    assert.deepEqual(previews,rails);
    assert.equal(frames.at(-1).pipe.lane,p.lane);
    assert.ok(frames.filter(f=>f.rail).every(f=>f.rail===rails[f.grind.number-1]));
    const duration=frames.filter(f=>f.rail).length*FIXED;
    assert.ok(Math.abs(duration-hit.wall.rail.railTime)<1e-6);
  }
});

test('hold G + Space hops, release G + Space drops and the next wall still links',()=>{
  const {r,p,until,tick,scores}=city();
  const held={grind:true,spin:true,wild:true};
  until(()=>r.grind?.progress>.46,held);
  const next=r.grind.next;
  r.press('jump');tick(held);
  assert.equal(r.air.approach.rail,next);
  until(()=>r.grind?.progress>.74,held);
  held.grind=false;
  r.press('jump');tick(held);
  assert.ok(!r.air.approach);
  assert.equal(r.air.entry.rails,2);
  until(()=>p.hits===2,held);
  assert.equal(p.transfers,1);
  assert.equal(p.streak,2);
  assert.equal(p.hops,1);
  assert.equal(r.stats.tricks,r.stats.flips+r.stats.spins+r.stats.specials+r.stats.railTricks+1);
  assert.equal(r.stats.tricks,p.moves);
  assert.equal(scores.length,2);
  assert.ok(scores[0].parts.includes('Handplant'));
});

test('a quick release between rendered frames keeps the hop or drop chosen on Space',()=>{
  const {r,p,tick,until}=city();
  const held={grind:true};
  until(()=>r.grind?.progress>.3,held);
  const target=r.grind.next;
  r.press('jump',held);
  held.grind=false;
  tick(held);
  assert.equal(r.air.approach?.rail,target);
  until(()=>r.grind?.progress>.4,held);
  r.press('jump',held);
  held.grind=true;
  tick(held);
  assert.ok(!r.air.approach);
  until(()=>p.hits,held);
  assert.equal(p.hops,1);
  assert.equal(p.longestLine,2);
});

test('jumping a little early buffers a rail hop and never stalls at a crossing',()=>{
  const {r,p,tick,until}=city();
  r.press('grind');
  until(()=>r.air?.approach && r.remainingAir<.23);
  r.press('grind');
  until(()=>r.rail);
  until(()=>r.air);
  assert.equal(r.air.entry.rails,1);
  assert.ok(r.air.approach);
  const target=r.air.approach.rail;
  while(!r.rail && r.time<12) {
    const {s}=r;
    tick();
    assert.ok(r.s>s && r.speed>0);
  }
  assert.equal(r.rail,target);
  until(()=>p.hits);
  assert.equal(p.hops,1);
});

test('rail speed trades height for speed and resolves along the curved steel',()=>{
  const {r,tick,until}=city();
  r.press('left');
  r.press('grind');
  until(()=>r.rail);
  const start=r.course.slope(r.s)+r.h;
  const v0=r.speed*Math.hypot(1,.165);
  let max=0, min=Infinity;
  while(r.grind && r.grind.progress<.95){
    tick();
    const v=Math.hypot(r.speed,r.vx,r.vh-.165*r.speed);
    const drop=start-(r.course.slope(r.s)+r.h);
    assert.ok(Math.abs(v*v-v0*v0-2*9.81*(drop-.059*r.grind.distance))<1e-6);
    max=Math.max(v,max);min=Math.min(v,min);
  }
  assert.ok(max-min>1);
});

test('hops clear the rest of the beam even on the steepest rising crests',()=>{
  const {course:c}=city();
  const shapes=new Set();
  for(let gap=0;gap<4;gap++)for(let slot=0;slot<4;slot++){
    const rail=gapRail(c,gap,slot,1);
    if(shapes.has(rail.shape))continue;
    shapes.add(rail.shape);
    const entrySpeed2=ENTRY_SPEED**2*(1+.165**2);
    let distance=0,prev=railPoint(rail,0);
    for(let i=1;i<100;i++){
      const u=i/100,point=railPoint(rail,u);
      const ds=point.s-prev.s;
      distance+=Math.hypot(ds,point.x-prev.x,point.h-prev.h-.165*ds);
      prev=point;
      if(u<.15)continue;
      const tangent=railTangent(rail,u);
      const yaw=-Math.atan(tangent.dx);
      const pitch=Math.atan((tangent.dh-.165)*Math.cos(yaw));
      const origin={...point,course:c,rail,grind:{distance,entrySpeed2,yaw,pitch}};
      origin.speed=grindSpeed(origin);
      const target=gapRail(c,gap,slot+(u>=GOLD_START?2:1),-1);
      for(const charged of [false,true]){
        const line=hopApproach(origin,target,charged);
        const lift=.5*9.81*line.duration+(PIPE.radius-origin.h)/line.duration;
        const r={};
        for(let j=1;j<=90;j++){
          coastToRail(r,line,line.duration/90);
          assert.ok(r.speed>0 && r.speed<=38);
          const t=line.elapsed,h=origin.h+lift*t-9.81*t*t*.5;
          const at=(r.s-rail.s)/rail.len;
          if(at<1)assert.ok(h>=railPoint(rail,at).h-.01,rail.name+' at '+u);
        }
        assert.ok(Math.abs(r.s-target.s)<1e-6);
        assert.ok(Math.abs(r.speed-ENTRY_SPEED)<1e-6);
      }
    }
  }
  assert.equal(shapes.size,8);
});

test('a rail landing enters the wall at the actual descent speed',()=>{
  const {r,p,until}=city();
  r.press('grind');
  until(()=>r.grind?.progress>.8);
  r.press('jump');
  until(()=>r.air?.entry);
  const expected=Math.sqrt(r.vh*r.vh+2*9.81*(r.h-PIPE.radius));
  until(()=>p.hits);
  assert.ok(Math.abs(r.vh+expected)<1e-6);
  assert.ok(Math.abs(p.speed-expected)<1e-6);
});

test('a complete twenty-wall line links eighty grinds through all five pipes',()=>{
  const {r,p,until,scores,events}=city();
  const keys={grind:true,spin:true,wild:true};
  until(()=>r.finished,()=>{
    if(r.grind?.next && r.grind.progress>=.46)r.press('jump');
    return keys;
  },600);
  assert.equal(p.streak,20);
  assert.equal(p.hops,64);
  assert.equal(p.longestLine,5);
  assert.equal(p.transfers,16);
  assert.equal(r.stats.rails,80);
  assert.equal(p.visited.size,5);
  assert.equal(events.filter(e=>e==='land').length,20);
  assert.equal(scores.length,20);
  assert.equal(r.stats.tricks,p.moves);
  assert.equal(r.stats.tricks,r.stats.spins+r.stats.flips+r.stats.specials+r.stats.railTricks+16);
  assert.ok(r.stats.flips>=80);
  assert.ok(r.score>0 && Number.isFinite(r.score));
});
