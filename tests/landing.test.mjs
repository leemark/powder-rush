import test from 'node:test';
import assert from 'node:assert/strict';
import { Ride, FIXED } from '../src/ride.js';
import { makeCourse, PIPE, trails } from '../src/course.js';
import { cue, FALL, WARNING } from '../src/landing.js';
import { Highlights } from '../src/replay.js';
import { Rewind } from '../src/rewind.js';

const spin={spin:true};
const combo={spin:true,wild:true};
const park=trails.findIndex(t=>t.megaPark);
const city=trails.findIndex(t=>t.id==='pipe-city');

function setup(mode='sport',c=makeCourse(park),history=false) {
  const clips=new Highlights();
  const events=[];
  const r=new Ride(c,(name,data)=>{
    if(history)clips.event(name,data);
    if(['crash','score','banked','bankLost','perfectCatch','landNow'].includes(name))events.push({name,data});
  },mode);
  const rewind=history?new Rewind(r,clips):null;
  function step(k) {
    r.step(FIXED,k);
    if(history){
      clips.record(r);
      rewind.record(r,clips);
    }
  }
  function until(fn,k,max=120*60) {
    while(!fn() && max-->0)step(typeof k==='function'?k(r):k);
    assert.ok(fn(),`timed out after ${r.time.toFixed(2)}s at ${r.s}m`);
  }
  return {r,events,clips,rewind,step,until};
}

test('Chill preserves assisted tricks and Sport punishes holding or tapping through touchdown',()=>{
  for(const mode of ['chill','sport'])for(const mash of [false,true]){
    const {r,until,events}=setup(mode);
    r.launch('ollie',6.1);
    until(()=>!r.air,()=>{
      if(mash && Math.round(r.time/FIXED)%9===0)r.press('spin');
      return mash?{}:spin;
    });
    assert.equal(r.stats.crashes,Number(mode==='sport'));
    assert.equal(r.stats.tricks>0,mode==='chill');
    if(mode==='sport'){
      assert.equal(r.fallReason,'late');
      assert.ok(!events.some(e=>e.name==='score'));
      assert.equal(r.combo,0);
      assert.ok(r.crash);
      until(()=>!r.crash);
      assert.ok(r.time>2);
    }
  }
});

test('Sport allows early release and scores a precisely timed release at 125%',()=>{
  const doJump=left=>{
    const {r,until,events}=setup();
    r.launch('ollie',6.1);
    until(()=>r.remainingAir<left,spin);
    if(left<.5)assert.equal(cue(r),'release');
    until(()=>!r.air);
    assert.equal(r.stats.crashes,0);
    assert.equal(r.stats.tricks,1);
    const {pts,perfect}=events.find(e=>e.name==='score').data;
    assert.equal(perfect,left<.5);
    return pts;
  };
  assert.ok(Math.abs(doJump(.34)-1.25*doJump(.71))<=1);
});

test('a landing at risk loses only the bonus and an earned combo, never banked points',()=>{
  const {r,until,events}=setup();
  r.launch('ollie',6.1);
  until(()=>r.remainingAir<.36,spin);
  until(()=>!r.air);
  assert.ok(r.combo && r.atStake);
  r.press('bank');
  const score=r.score,kept=r.bank.total;
  r.launch('ollie',6.1);
  r.press('spin');
  until(()=>!r.air);
  const lost=r.atStake;
  assert.ok(lost>0 && r.combo===2);
  r.launch('ollie',6.1);
  r.press('bank');
  r.rush=2;
  until(()=>!r.air,combo);
  assert.equal(r.atStake,0);
  assert.equal(r.bank.queued,false);
  assert.equal(r.bank.total,kept);
  assert.ok(r.score>=score && !r.rush && !r.chain && !r.combo);
  assert.equal(events.filter(e=>e.name==='bankLost').length,1);
  assert.equal(events.find(e=>e.name==='crash').data.bonus,lost);
});

test('Pro takes one press per trick and exactly one landing attempt in the countdown',()=>{
  for(const reason of ['missed','early','held','good','perfect']){
    const {r,until,step}=setup('pro');
    r.launch('mega',9.8);
    r.press('down'); // outside the meter, just a brake input
    assert.equal(r.air.stomp,'');
    until(()=>r.remainingAir<WARNING-.06,combo);
    assert.equal(cue(r),'prepare');
    if(reason==='early')r.press('down');
    until(()=>r.remainingAir<.54,combo);
    assert.equal(r.air.spin.count,1);
    assert.equal(r.air.tricks.length,1);
    until(()=>r.remainingAir<(reason==='perfect'?.15:.32));
    if(reason!=='missed')r.press('down',reason==='held'?spin:{});
    if(reason==='early')assert.equal(cue(r),'early');
    if(reason==='good'||reason==='perfect'){
      assert.equal(cue(r),reason);
      assert.ok(!r.crash);
    }
    while(r.air)step();
    if(reason==='good'||reason==='perfect'){
      assert.equal(r.stats.tricks,2);
      assert.equal(r.stats.perfectLandings,Number(reason==='perfect'));
      assert.equal(r.stats.crashes,0);
    }else{
      assert.equal(r.fallReason,reason);
      assert.equal(r.stats.crashes,1);
      assert.equal(r.stats.tricks,0);
    }
  }
});

test('a late Pro move is committed at normal speed and can be saved with an air boost',()=>{
  for(const save of [false,true]){
    const {r,step,until}=setup('pro');
    r.launch('ollie',6.1);
    until(()=>r.remainingAir<.45);
    r.press('front');
    step();
    assert.equal(r.air.flip.duration,.78);
    assert.equal(cue(r),'rescue');
    if(save){
      r.press('jump');
      step();
      assert.ok(r.air.boosted && !r.air.stomp);
      assert.ok(r.remainingAir>1);
    }
    until(()=>r.remainingAir<.17);
    r.press('down');
    until(()=>!r.air);
    assert.equal(r.stats.crashes,Number(!save));
    assert.equal(r.stats.flips,Number(save));
    assert.equal(r.stats.perfectLandings,Number(save));
    if(!save)assert.equal(r.fallReason,'short');
  }
});

test('Pro waits for the board to finish turning before showing a perfect landing',()=>{
  const {r,until}=setup('pro');
  r.launch('ollie',6.1);
  until(()=>r.remainingAir<.82);
  r.press('spin');
  until(()=>r.remainingAir<.18);
  r.press('down');
  assert.equal(cue(r),'finishing');
  until(()=>r.air.spin.count===1);
  assert.equal(cue(r),'perfect');
  until(()=>!r.air);
  assert.equal(r.stats.perfectLandings,1);
});

test('a tiny hop with no playable timing window never demands a landing',()=>{
  for(const mode of ['sport','pro']){
    const {r,until}=setup(mode);
    r.launch('bank',2);
    until(()=>!r.air,combo);
    assert.equal(r.stats.crashes,0);
  }
});

test('the countdown honors a gold release as snow or a rail rises to meet the board',()=>{
  for(const mode of ['sport','pro'])for(const shape of ['rail','ramp','bank'])for(const timeIt of [true,false]){
    const course=makeCourse(park);
    if(shape==='bank')course.bank=(_,s)=>Math.max(0,Math.min(1.27,(s-10.5)*.89));
    else course.objects.unshift(shape==='rail'?
      {key:-1,type:'rail',x:0,s:10,len:18,curve:false}:
      {key:-1,type:'ramp',x:0,s:19,w:5,len:16,height:5});
    const {r,until}=setup(mode,course);
    r.launch('ollie',6.1);
    const pro=mode==='pro';
    if(pro)r.press('spin');
    until(()=>r.remainingAir<(pro?.133:.233),pro?{}:spin);
    assert.equal(cue(r),pro?'stomp':'release');
    if(timeIt && pro)r.press('down');
    until(()=>!r.air,timeIt?{}:spin);
    assert.equal(r.stats.crashes,Number(!timeIt));
    assert.equal(r.stats.perfectLandings,Number(timeIt));
    assert.equal(!!r.rail,timeIt && shape==='rail');
  }
});

test('crossing the finish in midair allows one real touchdown before the score freezes',()=>{
  for(const save of [false,true]){
    const {r,until,step,clips}=setup('pro',makeCourse(park),true);
    r.course.length=9;
    r.launch('ollie',6.1);
    r.press('flip');
    until(()=>r.s>=r.course.length);
    assert.ok(r.air && !r.finished && r.remainingAir>.2);
    until(()=>r.remainingAir<.18);
    if(save)r.press('down');
    until(()=>r.finished);
    assert.ok(!r.air && r.h===0);
    assert.equal(r.stats.jumps,1);
    assert.equal(r.stats.crashes,Number(!save));
    assert.equal(r.stats.perfectLandings,Number(save));
    const score=r.score;
    for(let j=0;j<150;j++)step(combo);
    assert.equal(r.crash,0);
    assert.equal(r.score,score);
    const samples=clips.last.frames.length;
    for(let j=0;j<150;j++)step(combo);
    assert.equal(clips.last.frames.length,samples);
  }
});

test('a missed first rail or a reversed hop slides to the near wall and can be ridden out',()=>{
  for(const hop of [false,true]){
    const {r,until,step}=setup('sport',makeCourse(city));
    const grind={grind:true};
    if(hop){
      until(()=>r.rail && r.grind.progress>=.42,grind);
      r.press('grind');
      step();
    }
    until(()=>r.air?.approach,grind);
    const {rail}=r.air.approach;
    assert.equal(rail.dir,hop?-1:1);
    until(()=>r.crash,combo);
    assert.equal(r.pipe.lane,rail.gap+Number(rail.dir<0));
    assert.ok(Math.abs(r.x-rail.x)<.01);
    assert.equal(r.stats.tricks,0);
    assert.equal(r.pipe.streak,0);
    while(r.crash){
      const x=r.x;
      step(combo);
      assert.ok(Math.abs(x-r.x)<.36);
    }
    assert.equal(r.pipe.hits,1);
    assert.ok(r.h<PIPE.radius);
    until(()=>r.air);
    until(()=>r.remainingAir<.3,combo);
    until(()=>r.pipe.hits===2);
    assert.ok(r.stats.tricks>0 && r.pipe.streak===1);
  }
});

test('a clean Pro transfer can include multiple catches, a gold hop and a final landing',()=>{
  const {r,events,step}=setup('pro',makeCourse(city));
  const k={grind:true};
  for(let i=0;i<120*45 && r.pipe.hits<1;i++){
    if(r.air && r.remainingAir<.16 && !r.air.stomp)r.press('down',k);
    if(r.rail && r.grind.number===1 && r.grind.progress>.78)r.press('grind');
    step(k);
  }
  assert.equal(r.stats.crashes,0);
  assert.equal(r.pipe.hits,1);
  assert.equal(r.stats.rails,2);
  assert.equal(r.pipe.hops,1);
  assert.equal(r.pipe.railPops,1);
  assert.equal(events.filter(e=>e.name==='perfectCatch').length,2);
  assert.equal(r.stats.perfectLandings,3);
  assert.ok(r.atStake>0);
});

test('rewind removes a wipeout film and restores a perfect landing, including the stake',()=>{
  const {r,clips,until,rewind}=setup('sport',makeCourse(park,{lap:1}),true);
  until(()=>r.air && r.remainingAir<.34,combo);
  until(()=>!r.air);
  const first=clips.best,stake=r.atStake;
  until(()=>r.stats.crashes,combo);
  until(()=>!r.crash);
  assert.equal(clips.best,first);
  assert.equal(clips.last.fall.reason,'late');
  assert.equal(clips.longest,clips.last);
  assert.ok(clips.last.frames.some(f=>f.air?.edge>.5));
  assert.ok(clips.last.frames.some(f=>f.crash>.9*FALL));
  assert.equal(rewind.restore(r,clips),5);
  // A high-speed spill can outlast a five-second rewind. A second
  // tap should then take us back to the approach with the bonus intact.
  if(r.fall){
    assert.equal(clips.last.frames.at(-1).fall,r.fall);
    assert.equal(rewind.restore(r,clips),5);
  }
  assert.ok(clips.last===first);
  assert.equal(clips.longest,null);
  assert.equal(r.stats.crashes,0);
  assert.equal(r.atStake,stake);
  // The next Double or Nothing offer also requires a canyon flip.
  // Retrying the lost landing should pay the doubled prize exactly once.
  assert.equal(r.flow.pot,5000);
  r.press('flip');
  until(()=>r.air && r.remainingAir<.32,{...combo,flip:true});
  until(()=>!r.air);
  assert.equal(r.flow.pot,10000);
  assert.equal(r.stats.perfectLandings,2);
  assert.ok(r.atStake>stake && !clips.last.fall);
});

test('repeated falls on the last wall cannot strand an endless rider or save a failed combo',()=>{
  const {r,step,events}=setup('sport',makeCourse(park,{lap:1}));
  let last=0;
  for(let i=0;i<120*350 && r.course.lap<6;i++){
    const old=r.course,x=r.x,h=r.h,s=r.s;
    step(combo);
    const tail=r.course!==old?r.course.tail:null;
    assert.ok(Math.hypot(r.x+(tail?.x||0)-x,r.h-h,r.s+(tail?.s||0)-s)<.52);
    assert.ok(!r.finished && r.flow.distance>=last && !r.flow.moves);
    last=r.flow.distance;
  }
  assert.equal(r.course.lap,6);
  assert.equal(r.stats.crashes,events.filter(e=>e.name==='crash').length);
  assert.ok(r.stats.crashes>18);
});
