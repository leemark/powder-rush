import test from 'node:test';
import assert from 'node:assert/strict';
import { Ride, FIXED } from '../src/ride.js';
import { makeCourse } from '../src/course.js';
import { challenge, progressOf } from '../src/double.js';
import { regions } from '../src/regions.js';
import { DIAMOND_RANGE, ROUTES } from '../src/mega.js';
import { Highlights } from '../src/replay.js';
import { Rewind, snapshot } from '../src/rewind.js';

function run(lap=1,difficulty='chill',record=false) {
  const h=record?new Highlights():null,events=[];
  const r=new Ride(makeCourse(6,{lap}),(name,info)=>{
    h?.event(name,info);
    if(/^dare|^bank|secretMove|shortcut|crash/.test(name))events.push({...info,name});
  },difficulty);
  const history=h && new Rewind(r,h);
  function tick(input){
    r.step(FIXED,input);
    h?.record(r);
    history?.record(r,h);
  }
  function until(done,play={},limit=45){
    const end=r.time+limit;
    while(!done() && r.time<end)tick(typeof play==='function'?play(r):play);
    assert.ok(done(),`Timed out on lap ${r.course.lap} at ${r.s.toFixed(1)} m`);
  }
  return {r,events,h,history,tick,until};
}

// Read only the offer and the current pose. Use normal held keys, boost
// taps and rail requests to complete a whole mountain without shortcuts.
function followCard(r){
  const {goals}=challenge(r);
  const wants=label=>goals.some(g=>g.label===label);
  const keys={spin:wants('Spin'),front:wants('Frontflip'),grab:wants('Grab'),wild:wants('Wild'),
    flip:wants('Flip')||wants('Backflip')||wants('2 flips')||wants('3 flips')};
  if(wants('Gold pop') && r.rail?.stunt && r.grind.progress>.83&&!r.grind.sweet)r.press('jump');
  const rails=wants('Link 2 rails')?2:wants('Link 3 rails')?3:0;
  if(r.rail?.bridge && r.grind.progress>.42 && r.grind.number<rails)r.press('grind');
  if(r.pipe && wants('Transfer') && !r.air)keys[r.pipe.direction===1?'right':'left']=true;
  return keys;
}

test('all six landscapes repeat and eight real landings double 5,000 to a 640,000 jackpot',()=>{
  const {r,events,until}=run();
  const visited=[];
  for(let lap=1;lap<=12;lap++){
    const c=r.course;
    assert.equal(c.lap,lap);
    assert.equal(c.city.region,c.region);
    assert.equal(c.region,regions[(lap-1)%6]);
    visited.push(c.region.sky);
    until(()=>r.course!==c,followCard,100);
    assert.equal(r.flow.stop,0);
  }
  assert.deepEqual(visited.slice(0,6),visited.slice(6));
  assert.equal(new Set(visited).size,6);
  assert.ok(!events.some(e=>e.name==='dareMiss'||e.name==='crash'));
  const wins=events.filter(e=>e.name==='dareWin');
  assert.deepEqual(wins.slice(0,9).map(e=>e.pts),[5000,10000,20000,40000,80000,160000,320000,640000,5000]);
  assert.equal(wins.filter(e=>e.jackpot).length,Math.floor(wins.length/8));
  assert.equal(r.flow.jackpots,Math.floor(wins.length/8));
  assert.equal(r.flow.cashed,Math.floor(wins.length/8)*640000);
  assert.equal(r.flow.streak,wins.length%8);
  assert.equal(r.flow.bestStreak,8);
  assert.equal(r.flow.wins,wins.length);
  assert.ok(wins.length>=55 && r.flow.moves>0 && r.combo===10);
  assert.equal(r.bank.count,0);
});

test('a missed canyon flip loses only the dare while a trick landing keeps the normal chain and bank',()=>{
  const {r,until,events}=run();
  until(()=>r.flow.pot===5000,{spin:true});
  const before=snapshot(r);
  const bonus=before.atStake-5000;
  assert.equal(bonus,before.bank.pool);
  assert.equal(r.flow.stop,1);
  until(()=>r.parkStats.gaps,{spin:true});
  assert.equal(r.parkStats.perfect,1);
  assert.equal(r.flow.streak,0);
  assert.equal(r.flow.pot,0);
  assert.ok(r.flow.moves>before.flow.moves && r.score>before.score);
  assert.equal(r.bank.links,2);
  assert.ok(r.atStake>bonus);
  assert.deepEqual(events.filter(e=>e.name==='dareMiss').map(e=>e.pts),[5000]);
  assert.equal(events.filter(e=>e.name==='bankLost').length,0);
  assert.equal(before.flow.pot,5000);
});

test('the prize can be banked in the air without paying for an unfinished trick or clearing the combo',()=>{
  const {r,until,tick,events}=run();
  until(()=>r.air?.gap && r.air.rings===2,{spin:true});
  const {score,atStake,combo}=r;
  const moves=r.flow.moves;
  assert.equal(r.flow.pot,5000);
  assert.equal(atStake,r.bank.pool+5000);
  r.press('bank');
  assert.equal(r.score,score+atStake);
  assert.equal(r.bank.total,atStake);
  assert.equal(r.atStake,0);
  assert.equal(r.flow.cashed,5000);
  assert.equal(r.combo,combo);assert.equal(r.flow.moves,moves);
  assert.equal(r.air.kind,'canyon');
  r.press('bank');r.press('bank');
  assert.equal(r.score,score+atStake);
  until(()=>!r.air,{spin:true});
  assert.equal(r.flow.pot,5000);
  assert.equal(r.bank.links,1);
  tick({});
  r.settleBank('finish');
  const total=r.score;
  r.settleBank('finish');
  assert.equal(r.score,total);
  assert.equal(r.flow.cashed,10000);
  assert.equal(events.filter(e=>e.name==='banked').length,2);
});

test('Sport crashes forfeit the entire live stake and a queued cash-out waits for touchdown',()=>{
  const {r,until,events}=run(1,'sport');
  until(()=>r.air && r.remainingAir<.39,{spin:true});
  r.press('bank');
  assert.ok(r.bank.queued);
  assert.equal(r.bank.count,0);
  until(()=>!r.air);
  assert.equal(r.flow.cashed,5000);
  assert.equal(r.flow.pot,0);
  assert.ok(r.bank.total>5000);
  until(()=>r.air?.gap && r.remainingAir<.4,{spin:true});
  until(()=>!r.air);
  const stake=r.atStake;
  assert.ok(stake>5000);
  until(()=>r.fall,{wild:true});
  assert.equal(r.atStake,0);
  assert.equal(r.flow.streak,0);
  assert.equal(r.flow.cashed,5000);
  assert.equal(events.find(e=>e.name==='bankLost').pts,stake);
  assert.equal(events.find(e=>e.name==='crash').bonus,stake);
});

function takeSecret(o,high,tilt=false,lead=39){
  return r=>{
    const k={spin:true};
    if(!r.rail && !r.air && o.s-r.s<=lead && o.s>=r.s){
      if(tilt)k.axis=.9*o.hand;
      else k[o.hand===1?'right':'left']=true;
    }
    if(r.rail?.secret){
      if(high && r.grind.progress>.14 && !r.grind.shortcut)r.press('jump');
      if(r.grind.progress>.8 && !r.grind.sweet)r.press('jump');
    }
    return k;
  };
}

test('steering from the first diamond cue never sends the rider off a bank before the gate',()=>{
  for(const tilt of [false,true])for(let lap=2;lap<=8;lap++){
    const {r,until}=run(lap);
    const o=r.course.routes[0];
    until(()=>r.s>=o.s,takeSecret(o,false,tilt,DIAMOND_RANGE));
    assert.equal(r.rail,o);
  }
});

test('keys and tilt find each secret, the upper line scores more and both rejoin the main slope',()=>{
  for(let lap=1;lap<=ROUTES.length;lap++){
    const [low,high]=[false,true].map(high=>{
      const {r,h,until,events}=run(lap,'chill',true);
      const o=r.course.routes[0],info=ROUTES[lap-1],drive=takeSecret(o,high,high);
      assert.equal(o.secret,info.secret);
      until(()=>r.rail?.secret && r.grind.progress>.535,drive);
      assert.equal(r.rail,high?o.high:o);
      assert.ok(Math.abs(r.x)>30);
      assert.ok(high?r.h>info.height+3:r.h<info.height+1);
      until(()=>r.air?.entry?.stunt?.secret,drive);
      assert.equal(r.flow.discovered,0,'no credit before touchdown');
      assert.equal(r.flow.secrets,0);
      assert.ok(r.air.entry.sweet);
      until(()=>!r.air,drive);
      assert.equal(r.flow.secrets,1);
      assert.equal(r.flow.shortcuts,Number(high));
      assert.equal(r.flow.discovered,1<<(lap-1));
      assert.equal(r.parkStats.gold,1);
      assert.equal(h.last.stunt.secret,o.secret);
      assert.equal(h.last.parts.includes(info.move),high);
      assert.equal(events.filter(e=>e.name==='secretMove').length,Number(high));
      assert.equal(events.filter(e=>e.name==='shortcut').length,Number(high));
      assert.ok(Math.abs(r.x)<.01 && !r.crash && !r.rail);
      assert.ok(r.s<(r.course.stops[r.flow.stop]?.s??r.course.pipeStart));
      return r.score;
    });
    assert.ok(high>low);
  }
});

test('a five-second rewind can undo a discovery and a payout, then land it exactly once',()=>{
  const {r,h,history,until}=run(1,'chill',true);
  const o=r.course.routes[0],play=takeSecret(o,true);
  until(()=>r.flow.secrets,play);
  r.press('bank');
  const {score}=r;
  assert.equal(r.flow.cashed,5000);
  assert.equal(history.restore(r,h),5);
  assert.equal(r.rail,o.high);
  assert.equal(r.flow.pot+r.flow.cashed+r.flow.secrets+r.flow.wins,0);
  assert.equal(h.last,null);
  until(()=>r.flow.secrets,play);
  r.press('bank');
  assert.equal(r.score,score);
  assert.equal(r.bank.count,1);
  assert.equal(r.flow.cashed,5000);
  assert.equal(r.flow.shortcuts,1);
  assert.equal(h.last.frames.filter(frame=>frame.grind?.shortcut).length,
    new Set(h.last.frames.filter(frame=>frame.grind?.shortcut).map(frame=>frame.time)).size);
});

test('a rail dare tracks the live hop but pays only on landing',()=>{
  const {r,until}=run();
  function done(){
    return progressOf(challenge(r).goals,r.air,r.grind);
  }
  until(()=>r.grind?.number===1,followCard);
  assert.equal(r.flow.pot,10000);
  assert.deepEqual(done(),[false]);
  until(()=>r.grind?.number===2,followCard);
  assert.deepEqual(done(),[true]);
  assert.equal(r.flow.pot,10000);
  until(()=>r.air && !r.air.approach,followCard);
  assert.deepEqual(done(),[true]);
  assert.equal(r.flow.pot,10000);
  until(()=>r.flow.walls===1,followCard);
  assert.equal(r.flow.pot,20000);
});

test('other park modes keep their original scenery and have no double stakes',()=>{
  for(let trail=0;trail<=6;trail++){
    const r=new Ride(makeCourse(trail));
    assert.ok(!r.flow && !r.course.region && !r.course.routes?.length);
    assert.equal(r.atStake,0);
  }
});

test('Sport releases and Pro taps can both reach the jackpot without landing assists',()=>{
  for(const difficulty of ['sport','pro']){
    const {r,until}=run(1,difficulty);
    function play(r){
      const k=followCard(r),steer={left:k.left,right:k.right};
      if(difficulty==='sport')return r.air && r.remainingAir<.42?steer:k;
      // Commit one rotation per tap. Release tricks and stomp every
      // landing including the rail catches in the middle of a crossing.
      if(r.rail){
        if(k.spin && !r.grind.spin.count && !r.grind.spin.duration)r.press('spin');
        return {...steer,front:k.front,grab:k.grab,wild:k.wild};
      }
      const a=r.air;
      if(!a)return steer;
      if(r.remainingAir>.94){
        if(k.spin && !a.spin.count && !a.spin.duration)r.press('spin');
        const count=Number(challenge(r).goals.find(g=>/flips/.test(g.label))?.label[0])||1;
        if((k.flip||k.front) && a.flip.count<count && !a.flip.duration)r.press(k.front?'front':'flip');
        if(k.wild && !a.tricks.length && !a.special && !a.queue.length)r.press('wild');
        if(k.grab && !a.grabs.length)r.press('grab');
      }
      if(r.remainingAir<.17 && !a.stomp)r.press('down');
      return steer;
    }
    until(()=>r.flow.wins>=8,play,145);
    assert.equal(r.stats.crashes,0);
    assert.equal(r.flow.cashed,640000);
    assert.equal(r.flow.bestStreak,8);
  }
});
