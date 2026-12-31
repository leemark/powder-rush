import assert from 'node:assert/strict';
import test from 'node:test';
import { makeCourse } from '../src/course.js';
import { Ride, FIXED } from '../src/ride.js';
import { regions, jumps, regionId } from '../src/regions.js';
import { hopOpen } from '../src/mega.js';
import { BONUS_POINTS, overVent } from '../src/obstacles.js';
import { trickScore } from '../src/tricks.js';
import { Highlights } from '../src/replay.js';
import { snapshot, Rewind } from '../src/rewind.js';

function ride(startRegion,mode='sport',film=false){
  const events=[],h=film?new Highlights():null;
  const c=makeCourse(6,{lap:1,startRegion}),gap=c.gaps[0];
  const r=new Ride(c,(name,e)=>{
    h?.event(name,e);
    if(['clipGate','signature','gust','skid','score','crash','save','gap'].includes(name))
      events.push({name,e,t:r.time,x:r.x,s:r.s});
  },mode);
  const history=film?new Rewind(r,h):null;
  function until(end,input=()=>({}),limit=32){
    const stop=r.time+limit;
    while(!end(r) && r.time<stop){
      r.step(FIXED,input(r));
      if(film){h.record(r);history.record(r,h)}
    }
    assert.ok(end(r),c.region.name+' timed out at '+r.s);
  }
  return {r,gap,h,events,history,until};
}

const landed=r=>r.parkStats.gaps>0;
function signatureLine(r){
  if(r.rail?.runIn){
    const g=r.grind;
    if(hopOpen(r.rail,g)&&g.progress>.16 || g.progress>.83&&!g.sweet)r.press('jump');
    return {spin:g.progress<.44,wild:g.progress>.46 && g.progress<.55};
  }
  const a=r.air;
  if(!a?.gap)return {};
  if(overVent(r) && !a.boosted && r.s>a.gap.lastRing+1)r.press('jump');
  return r.remainingAir>.4?{spin:true,flip:true,grab:true}:{};
}

test('a single regional obstacle fits every lap and starting region, with the classic park unchanged',()=>{
  const classic=makeCourse(6);
  assert.equal(classic.gaps.length,4);
  assert(!classic.feeder && classic.gaps.every(g=>!g.jump && g.start===g.s));
  assert.equal(new Set(regions.map(regionId)).size,6);
  assert.equal(new Set(jumps.map(j=>j.move)).size,6);
  for(let startRegion=0;startRegion<6;startRegion++)for(let lap=1;lap<=24;lap++){
    const c=makeCourse(6,{lap,startRegion}),i=(lap+startRegion-1)%6;
    assert.equal(c.region,regions[i]);
    assert.equal(c.gaps.length,1);
    const [g]=c.gaps;
    assert.equal(g.jump,jumps[i]);
    assert.equal(g.s-g.start,g.jump.grind||0);
    assert.equal(c.feeder?.runIn,g.jump.grind?g:undefined);
    assert.ok(g.start>=100 && g.gate>g.s && g.gate<g.lastRing);
    assert.ok(c.inGap(g.start+1) && !c.inGap(g.end+1));
    assert.equal(c.objects.filter(o=>o.gap===g && o.type==='hoop').length,3);
    assert(c.tracks.every(o=>o.s+o.len<g.start || o.s>=g.s+g.jump.runout));
    if(startRegion && lap===1)assert.equal(c.stops[0],g);
  }
});

test('each unboosted line reaches all three rings with a tuck, a brake or no input',()=>{
  for(let i=0;i<6;i++)for(const k of [{},{down:true},{up:true}]){
    const {r,gap,until}=ride(i);
    until(landed,()=>k);
    assert.equal(r.stats.crashes,0,gap.name);
    assert.equal(r.flow.signatures,0);
    assert.equal(r.parkStats.perfect,1,gap.name);
    assert(r.s>gap.end && r.s<gap.s+gap.jump.runout);
  }
});

test('each signature adds one move and 2,500 base points only after a safe landing',()=>{
  for(let i=0;i<6;i++){
    const {r,gap,until,events}=ride(i);
    until(r=>r.air?.gap && r.s>gap.lastRing+4,signatureLine);
    assert.equal(r.air.signature,gap.jump.move);
    assert.equal(r.flow.mastered,0);
    assert.equal(r.flow.signatures,0);
    const a=r.air;
    assert.ok(Math.abs(trickScore(a)-trickScore({...a,signature:null})-BONUS_POINTS)<1e-8);
    assert.equal(a.combo,a.spin.count+a.flip.count+a.grabs.length+a.tricks.length+(a.entry?.count||0)+1);
    until(landed,signatureLine);
    const landedMove=events.find(o=>o.name==='score' && o.e.gap)?.e;
    assert.equal(landedMove.signature,gap.jump.move);
    assert.ok(landedMove.parts.includes(gap.jump.move));
    assert.equal(events.filter(o=>o.name==='signature').length,1);
    assert.equal(r.flow.mastered,1<<i);
    assert.equal(r.flow.signatures,1);
    assert.equal(r.parkStats.perfect,1);
    assert.ok(r.flow.moves>=landedMove.moves && r.flow.pot>0);
    assert.equal(r.stats.crashes,0);
    if(gap.jump.grind){
      assert.ok(landedMove.parts.includes('Handplant'));
      assert.equal(r.stats.rails,1);
    }
  }
});

test('a waterfall grind dives below the lip, accelerates and needs a late pop for its slingshot',()=>{
  for(const gold of [false,true]){
    const {r,until,gap}=ride(4);
    until(r=>r.rail?.runIn);
    assert.equal(r.rail.runIn,gap);
    until(r=>r.grind.progress>.46);
    const top=r.course.slope(r.s)+r.h,speed=r.speed;
    r.press('jump');
    until(r=>r.grind.progress>.68);
    assert.ok(top-r.course.slope(r.s)-r.h>32);
    assert.ok(r.h<-15 && r.speed>speed+7);
    until(r=>r.grind.progress>.83);
    if(gold)r.press('jump');
    until(r=>r.air?.gap);
    assert.equal(!!r.air.signature,gold);
    assert.equal(r.stats.jumps,1);
    until(landed);
    assert.equal(r.flow.signatures,Number(gold));
  }
});

test('the two cedar lines physically split, the high line has a free hop and both land on the next slope',()=>{
  const low=ride(2),high=ride(2);
  for(const run of [low,high]){
    const {r,until}=run;
    until(r=>r.grind?.progress>.19);
    assert(hopOpen(r.rail,r.grind));
    if(run===high)r.press('jump');
    until(r=>r.grind.progress>.47);
    assert.equal(r.grind.loft>.8,run===high);
    assert(!hopOpen(r.rail,r.grind));
    until(r=>r.grind.progress>.63);
    assert.equal(r.grind.loft,0);
  }
  assert.ok(Math.abs(low.r.x-high.r.x)>11 && high.r.h-low.r.h>6);
  for(const run of [low,high]){
    run.until(landed);
    assert.equal(run.r.flow.signatures,Number(run===high));
    assert.equal(run.r.stats.crashes,0);
  }
});

test('the turbine catches an active grab, then adds real air after the third ring',()=>{
  for(const grab of [false,true]){
    const {r,gap,events,until}=ride(1);
    until(r=>r.air?.gap && r.s>gap.gate-12);
    until(r=>r.s>gap.gate,()=>({grab}));
    assert.equal(!!r.air.signature,grab);
    until(r=>r.s>gap.lastRing+1);
    assert.equal(r.vh>0,grab);
    assert.equal(events.filter(e=>e.name==='gust').length,Number(grab));
    until(landed);
    assert.equal(r.s-gap.s>156,grab);
    assert.equal(r.parkStats.perfect,1);
  }
});

test('a timed Caldera boost extends the combo window and an early or late boost stays ordinary',()=>{
  for(const offset of [-18,1,24,39]){
    const {r,gap,until}=ride(5);
    until(r=>r.s>=gap.lastRing+offset);
    const before=r.remainingAir;
    const timed=offset===1||offset===24;
    assert.equal(overVent(r),timed);
    r.press('jump');
    until(r=>r.air.boosted);
    assert.equal(!!r.air.signature,timed);
    if(timed)assert.ok(r.remainingAir>before+2);
    r.press('jump');
    until(landed);
    assert.equal(r.stats.boosts,1);
    assert.equal(r.flow.signatures,Number(timed));
    assert.ok(r.s>gap.end && r.s<r.course.tracks[0].s-30);
    if(timed)assert.ok(r.s>gap.s+235);
  }
});

test('one side impact cancels the bonus and leaves enough room to straighten up, save a skid or wipe out',()=>{
  for(let i=0;i<6;i++)for(const exit of ['recover','save','crash']){
    const {r,until,events}=ride(i);
    const side=i%2?'left':'right',opposite=i%2?'right':'left';
    until(r=>r.parkStats.gaps || r.stats.crashes,r=>{
      if(r.balance && exit==='save')return {[opposite]:true};
      const k=signatureLine(r);
      if(r.air?.gap && (exit!=='recover'||!r.air.hit))k[side]=true;
      return k;
    });
    const impacts=events.filter(e=>e.name==='clipGate');
    assert.equal(impacts.length,1);
    assert.equal(impacts[0].e,side==='left'?-1:1);
    assert.equal(r.flow.mastered,0);
    assert.equal(r.flow.signatures,0);
    assert.equal(r.stats.saves,Number(exit==='save'));
    if(exit==='crash'){
      assert.equal(events.at(-1).e.reason,'edge');
      assert.equal(r.parkStats.gaps,0);
      assert.equal(r.flow.moves,0);
      assert.ok(r.fall);
    }else{
      assert.ok(r.flow.moves && !r.stats.crashes);
      assert.equal(r.parkStats.gaps,1);
    }
  }
});

test('a botched landing and a rewind never award a second signature or leave a phantom move',()=>{
  const {r,until,history,h,events,gap}=ride(5,'sport',true);
  until(r=>r.air?.gap && r.s>gap.lastRing+3,signatureLine);
  const failed=snapshot(r);
  failed.emit=()=>{};
  while(!failed.crash && failed.air)failed.step(FIXED,{flip:true,spin:true});
  assert.equal(failed.stats.crashes,1);
  assert.equal(failed.flow.mastered,0);
  assert.equal(failed.flow.signatures,0);
  until(landed,signatureLine);
  assert.equal(h.last.signature,'Eruption');
  assert(h.last.frames.some(f=>f.air?.signature==='Eruption'&&f.air.gap===gap));
  const score=r.score,points=h.last.pts,mastered=r.flow.mastered;
  assert.equal(history.restore(r,h),5);
  assert.ok(r.air?.signature && !r.flow.signatures && !r.flow.mastered && !h.last);
  assert.equal(history.restore(r,h),5);
  assert(!r.air?.signature && !r.flow.signatures && !r.flow.mastered && !h.last);
  until(landed,signatureLine);
  assert.equal(r.score,score);
  assert.equal(h.last.pts,points);
  assert.equal(r.flow.mastered,mastered);
  assert.equal(r.flow.signatures,1);
  assert.equal(events.filter(e=>e.name==='signature').length,2);
});

test('a non-default start keeps its region order, all signatures and a live combo through the halfpipes',()=>{
  const {r,until}=ride(4,'chill');
  const visited=[];
  const held=r=>r.air?.gap || r.rail?.runIn?signatureLine(r):{spin:true,flip:true};
  for(let i=0;i<7;i++){
    const c=r.course;
    visited.push(c.region.name);
    until(r=>r.course!==c,held,110);
    assert.ok(r.flow.moves>0);
    assert.equal(r.flow.signatures,i+1);
    assert.equal(r.stats.crashes,0);
  }
  assert.deepEqual(visited,['Frozen Falls','Caldera','Alpine Dawn','Whiteout','Moonlit Forest','Neon Heights','Frozen Falls']);
  assert.equal(r.flow.mastered,63);
  assert.equal(r.flow.best,r.flow.moves);
});

test('Pro keeps the final landing tap after a high branch, an updraft or an eruption changes the airtime',()=>{
  for(let i=0;i<6;i++){
    const {r,until,events}=ride(i,'pro');
    until(r=>landed(r)||r.crash,r=>{
      if(r.rail?.runIn && (hopOpen(r.rail,r.grind) && r.grind.progress>.2 ||
          r.grind.progress>.83 && !r.grind.sweet))r.press('jump');
      const a=r.air;
      if(!a)return {};
      if(a.gap && a.t<.02 && !a.spin.duration){r.press('spin');r.press('front')}
      if(overVent(r) && !a.boosted)r.press('jump');
      if(r.remainingAir<=.16 && !a.stomp)r.press('down');
      return {grab:!!a.gap && r.remainingAir>1};
    });
    assert.ok(!r.crash,r.course.region.name);
    const move=events.find(e=>e.name==='score'&&e.e.gap);
    assert.ok(move.e.perfect);
    assert.equal(move.e.signature,jumps[i].move);
    assert.equal(r.flow.mastered,1<<i);
  }
});
