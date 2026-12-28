import test from 'node:test';
import assert from 'node:assert/strict';
import { Ride, FIXED } from '../src/ride.js';
import { makeCourse, trails } from '../src/course.js';
import { skew } from '../src/balance.js';
import { cue, edgeLimit } from '../src/landing.js';
import { Highlights } from '../src/replay.js';
import { Rewind, SKIP } from '../src/rewind.js';

function run(mode='sport',course=makeCourse(0),record=false) {
  const clips=new Highlights();
  const events=[];
  const r=new Ride(course,(name,e)=>{
    if(record)clips.event(name,e);
    if(['save','score','crash','bankLost','banked'].includes(name))events.push({name,...e});
  },mode);
  const rewind=record?new Rewind(r,clips):null;
  function step(k){
    r.step(FIXED,k);
    if(record){
      clips.record(r);
      rewind.record(r,clips);
    }
  }
  function until(done,inputs){
    let ticks=0;
    while(!done() && ticks++<60/FIXED)step(typeof inputs==='function'?inputs():inputs);
    assert.ok(done(),`timed out at ${r.s.toFixed(2)} m`);
  }
  // Use the first real lip, with only the launch and steering controls.
  function cork(cut,side=1,reverse=false,release=.30) {
    until(()=>r.ramp?.ready);
    r.press('jump');
    until(()=>r.air);
    until(()=>!r.air,()=>{
      const left=r.remainingAir;
      const steer=left<cut?side:reverse && left<1.2?-side:0;
      return {left:steer<0,right:steer>0,spin:left>release,flip:left>release,wild:left>release};
    });
  }
  return {r,step,until,cork,clips,rewind,events};
}

test('skew follows the current line with either end of the board leading',()=>{
  const r=new Ride(makeCourse(0));
  r.vx=-10;
  r.yaw=Math.atan2(r.vx,r.speed);
  assert.ok(Math.abs(skew(r))<1e-8);
  r.yaw+=Math.PI;
  assert.ok(Math.abs(skew(r))<1e-8);
  r.yaw+=.37;
  assert.ok(Math.abs(skew(r)-.37)<1e-8);
  const slow=edgeLimit(r,4);
  r.speed=33;
  assert.ok(edgeLimit(r,23)<slow);
});

test('a small sideways landing loses speed and settles on neutral without sacrificing the trick',()=>{
  const straight=run();
  straight.cork(0);
  const {r,cork,step,until}=run();
  cork(.68);
  assert.ok(r.balance && !r.balance.needsTap);
  assert.ok(r.speed<straight.r.speed);
  assert.equal(r.stats.tricks,0);
  const start=r.balance.start;
  for(let i=0;i<12;i++)step({right:true});
  assert.ok(r.balance.leaning && r.balance.angle>start);
  until(()=>!r.balance);
  assert.equal(r.stats.crashes,0);
  assert.equal(r.stats.saves,1);
  assert.equal(r.stats.perfectLandings,0);
  assert.equal(r.stats.tricks,straight.r.stats.tricks);
  assert.equal(r.combo,1);
  assert.ok(Math.abs(skew(r))<.05);
});

test('one opposite tap saves a deeper skid on either side, then a second trick links normally',()=>{
  for(const side of [-1,1]){
    const {r,step,until,cork,clips,events}=run('sport',makeCourse(0),true);
    cork(.22,side);
    assert.ok(r.balance.needsTap);
    assert.equal(r.balance.side,side);
    assert.equal(r.combo,0);
    assert.equal(r.atStake,0);
    assert.equal(clips.last,null);
    for(let i=0;i<36;i++)step();
    r.press('bank');
    assert.equal(r.bank.count,0);
    // No key is held on the next simulation tick.
    r.press(side>0?'left':'right');
    assert.ok(r.balance.corrected);
    until(()=>!r.balance);
    assert.equal(r.stats.saves,1);
    assert.equal(r.bank.count,1);
    assert.ok(r.bank.total>0);
    assert.equal(r.atStake,0);
    assert.equal(clips.last.perfect,false);
    assert.ok(clips.last.saved>30);
    assert.ok(clips.last.frames.some(f=>f.balance?.corrected));
    assert.equal(events.filter(e=>e.name==='save').length,1);
    assert.match(r.stats.bestName,/Cork/);
    r.press('jump');step();
    r.press('spin');r.press('front');
    until(()=>!r.air);
    assert.equal(r.combo,2);
    assert.equal(r.stats.crashes,0);
  }
});

test('a late reversal catches the leading edge, throws the board and tumbles until stopped',()=>{
  for(const side of [-1,1]){
    const {r,cork,until,clips}=run('sport',makeCourse(0),true);
    cork(.23,side,true);
    assert.equal(r.fallReason,'edge');
    assert.equal(r.fall.side,side);
    assert.ok(r.fall.loose && r.fall.info.angle>55);
    assert.equal(r.balance,null);
    assert.equal(r.stats.tricks,0);
    const score=r.score;
    const movie=clips.playable(r);
    assert.equal(movie.fall.reason,'edge');
    assert.ok(movie.frames.at(-1).fall.stoppedAt);
    until(()=>r.fall?.stoppedAt);
    assert.ok(r.fall.contacts.length>1 && r.fall.distance>5);
    assert.equal(r.velocity,0);
    assert.equal(r.score,score);
    until(()=>!r.crash);
    assert.equal(r.stats.crashes,1);
  }
});

test('a skid freezes the old chain and Rush, then carries or loses the stake exactly once',()=>{
  for(const response of ['tap','idle','lean']){
    const {r,step,until,cork,events}=run();
    cork(0);
    const prior=r.atStake, moves=r.stats.tricks;
    assert.ok(prior>0);
    r.press('jump');step();
    until(()=>!r.air,()=>({right:r.remainingAir<.21}));
    assert.equal(r.balance.air.combo,0);
    r.chain=r.rush=.04;
    for(let i=0;i<33;i++)step();
    assert.ok(r.rush>0 && r.chain>0 && r.combo===1);
    if(response==='tap')r.press('left');
    else r.press('bank');
    until(()=>!r.balance,{right:response==='lean'});
    assert.equal(r.stats.tricks,moves);
    assert.equal(r.bank.queued,false);
    if(response==='tap'){
      assert.equal(r.atStake,prior);
      assert.equal(r.combo,1);
      assert.equal(r.stats.saves,1);
    }else{
      assert.equal(r.fallReason,'edge');
      assert.equal(r.fall.info.recover,-1);
      assert.equal(r.fall.info.bonus,prior);
      assert.equal(r.bank.count,0);
      assert.equal(r.atStake,0);
      assert.equal(events.filter(e=>e.name==='bankLost').length,1);
      assert.ok(!r.rush && !r.combo && !r.chain);
    }
  }
});

test('rewinding into a failed skid keeps the original launch and allows exactly one retry score',()=>{
  const {r,cork,step,until,clips,rewind}=run('sport',makeCourse(0),true);
  cork(.24);
  for(let i=0;i<20;i++)step();
  const {left,angle}=r.balance;
  const time=r.time;
  for(let i=0;i<SKIP;i++)step();
  assert.equal(r.stats.crashes,1);
  assert.ok(clips.last.fall);
  assert.ok(clips.last.frames.some(f=>f.balance));
  rewind.restore(r,clips);
  assert.equal(r.time,time);
  assert.equal(r.balance.angle,angle);
  assert.equal(r.balance.left,left);
  assert.equal(r.stats.crashes,0);
  assert.equal(r.stats.tricks,0);
  assert.equal(clips.last,null);
  r.press('left');
  until(()=>!r.balance);
  assert.equal(r.bank.links,1);
  assert.equal(r.stats.saves,1);
  assert.equal(r.stats.tricks,clips.last.moves);
  assert.ok(clips.last.saved && !clips.last.frames.some(f=>f.crash));
});

test('Chill steadies a deep skid and Sport allows a slightly late release, never a held trick',()=>{
  const chill=run('chill');
  chill.cork(.22);
  assert.ok(chill.r.balance.assisted);
  chill.until(()=>!chill.r.balance,{right:true});
  assert.equal(chill.r.stats.saves,1);
  for(const release of [.11,.04,0]){
    const {r,cork,until}=run();
    cork(0,1,false,release);
    if(release>.08){
      assert.ok(r.balance);
      until(()=>!r.balance);
      assert.equal(r.stats.saves,1);
      assert.ok(r.combo>0);
    }else assert.equal(r.fallReason,'late');
  }
});

test('Pro can finish a nearly complete 360 on the snow only after a valid landing tap',()=>{
  for(const [left,key,stomp,outcome] of [[.63,'spin',true,'save'],[.63,'spin',false,'short'],
    [.56,'spin',true,'edge'],[.63,'flip',true,'short']]){
    const {r,step,until}=run('pro');
    r.launch('ollie',6.1);
    until(()=>r.remainingAir<left);
    r.press(key);step();
    until(()=>r.remainingAir<.18);
    if(stomp){
      assert.equal(cue(r),outcome==='save'?'stomp':'rescue');
      r.press('down');
      if(outcome==='save')assert.equal(cue(r),'loose');
    }
    until(()=>!r.air);
    assert.equal(r.stats.spins,0);
    if(outcome==='save'){
      assert.ok(r.balance.needsTap && r.balance.spin);
      const air=r.balance.air;
      r.press('left');
      until(()=>!r.balance);
      assert.equal(air.spin.count,0,'the rewind snapshot stays untouched');
      assert.equal(r.stats.spins,1);
      assert.equal(r.stats.tricks,1);
      assert.equal(r.stats.perfectLandings,0);
      assert.equal(r.combo,1);
    }else assert.equal(r.fallReason,outcome);
  }
});

test('a saved halfpipe landing links a rail transfer into the next wall of Endless Mega Park',()=>{
  const c=makeCourse(trails.findIndex(t=>t.megaPark),{lap:1});
  const {r,until}=run('sport',c);
  function ride(cut){
    const a=r.air;
    const dir=a && r.pipe && !a.approach && r.remainingAir<cut?(a.transfer?-1:1)*r.pipe.direction:0;
    return {grind:true,spin:!a || r.remainingAir>.35,left:dir<0,right:dir>0};
  }
  until(()=>r.pipe?.hits,()=>ride(.14));
  const prior=r.flow.moves, add=r.balance.air.combo;
  assert.ok(prior && add && r.balance.air.entry.rails && r.balance.needsTap);
  r.press(r.balance.side>0?'left':'right');
  until(()=>!r.balance);
  assert.equal(r.flow.moves,prior+add);
  assert.equal(r.flow.transfers,1);
  assert.equal(r.flow.rails,1);
  assert.equal(r.pipe.streak,1);
  until(()=>r.pipe.hits===2,()=>ride(0));
  assert.equal(r.pipe.streak,2);
  assert.ok(r.flow.moves>prior+add);
  assert.equal(r.stats.crashes,0);
});
