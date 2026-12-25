import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeCourse, rankFor, TAU } from '../src/course.js';
import { Ride, FIXED } from '../src/ride.js';
import { specials, tour, specialPose } from '../src/tricks.js';

function firstJump(trail=3) {
  const events=[];
  const r=new Ride(makeCourse(trail),(name,detail)=>events.push({name,detail}));
  const wait=(condition,keys={})=>{
    for(let i=0;i<2500 && !condition();i++)r.step(FIXED,keys);
    assert.ok(condition(),'expected state was never reached');
  };
  wait(()=>r.air);
  const a=r.air;
  const land=keys=>{
    wait(()=>!r.air,keys);
    const scores=events.filter(e=>e.name==='score');
    assert.equal(scores.length,1);
    return scores[0].detail;
  };
  return {r,a,wait,land,events};
}

test('each number-key special can be tapped once on the first easy jump',()=>{
  assert.equal(new Set(tour).size,specials.length);
  for(const move of specials) {
    assert.ok(tour.includes(move.id));
    const {r,a,wait,land,events}=firstJump(0);
    r.press(move.id);
    wait(()=>a.specialTime>.3);
    const pose=specialPose(a);
    assert.equal(pose.id,move.id);
    assert.ok(pose.weight>0 && pose.theta>0 && pose.theta<TAU);
    const hit=land();
    assert.deepEqual(hit.parts,[move.name]);
    assert.equal(r.stats.specials,1);
    assert.equal(hit.moves,1);
    assert.equal(hit.clean,true);
    assert.equal(events.filter(e=>e.name==='specialDone').length,1);
    assert.equal(specialPose(a),null);
  }
});
test('special taps are queued in order and can run alongside spins, flips and grabs',()=>{
  const {r,a,land}=firstJump();
  for(const action of ['kick','barrel','heli','flip','spin','grab'])r.press(action);
  const hit=land();
  assert.equal(hit.moves,6);
  assert.deepEqual(hit.parts,['Cork 360','Indy','Kickflip','Barrel roll','Helicopter']);
  assert.deepEqual(r.stats.bestList,hit.parts);
  assert.equal(r.stats.combo,6);
  assert.equal(r.stats.specials,3);
  assert.equal(r.stats.tricks,6);
  assert.equal(a.queue.length,0);
  assert.ok(hit.pts>2000);
});
test('front and back flips rotate opposite ways and can reverse in flight',()=>{
  const {r,a,wait,land}=firstJump();
  r.press('flip');
  wait(()=>a.t>.2);
  assert.ok(a.flip.angle>0);
  r.press('front');
  wait(()=>a.flip.count===1 && a.flip.duration>0);
  assert.ok(a.flip.angle<0);
  assert.equal(land().name,'Rewind flip');
  assert.equal(r.stats.flips,2);
});
test('steering and flip direction distinguish each off-axis combination',()=>{
  for(const [flip,left,name] of [
    ['flip',false,'Cork'],['front',false,'Misty'],['flip',true,'Rodeo'],['front',true,'McTwist']
  ]) {
    const {r,land}=firstJump();
    r.press('spin');
    r.press(flip);
    r.step(FIXED,{left});
    assert.equal(land().name,name+' 360');
  }
});
test('tweaking a held grab can string five different grabs together',()=>{
  const {r,a,wait,land}=firstJump();
  for(const key of ['up','down','left','right','neutral','up']){
    const t=a.t;
    wait(()=>a.t>t+.26,{grab:true,[key]:true});
  }
  const score=land();
  assert.deepEqual(score.parts,['Melon','Stalefish','Tail grab','Nose grab','Indy']);
  assert.equal(r.stats.grabs,5);
});
test('the extra boost can be used once per jump, retains inertia and gives more time',()=>{
  const regular=firstJump();
  regular.land();
  const {r,a,wait,land,events}=firstJump();
  wait(()=>r.vh<.2);
  r.vx=5;
  r.press('jump');
  r.step(FIXED);
  assert.ok(r.vh>7 && r.vx>4);
  assert.ok(a.boosted);
  wait(()=>r.remainingAir<.12);
  for(let i=0;i<6;i++)r.press('jump');
  land();
  assert.ok(r.stats.airTime>regular.r.stats.airTime+.55);
  assert.equal(r.stats.boosts,1);
  assert.equal(events.filter(e=>e.name==='airBoost').length,1);
  assert.equal(r.stats.jumps,1);
  assert.equal(r.taps.jump,0);
  assert.equal(r.h,0);
});
test('wild mode cycles, more than ten moves can land on one jump, sticking it gives speed',()=>{
  const {r,a,wait,land}=firstJump();
  const keys={wild:true,flip:true,spin:true,grab:true};
  wait(()=>a.t>1.3,keys);
  r.press('jump');
  const hit=land(keys);
  assert.ok(hit.moves>=12);
  assert.equal(hit.moves,r.stats.combo);
  assert.equal(hit.moves,r.stats.specials+r.stats.grabs+r.stats.flips+r.stats.spins);
  assert.deepEqual(a.tricks.map(s=>s.id),tour.slice(0,a.tricks.length));
  assert.ok(hit.clean && r.pump>0);
  wait(()=>r.air,keys);
  wait(()=>!r.air,keys);
  assert.equal(r.stats.tricks,hit.moves,'must release after landing to begin another combo');
  r.step(FIXED);
  wait(()=>r.air);
  wait(()=>!r.air,{wild:true});
  assert.ok(r.stats.tricks>hit.moves);
});
test('freestyle medal targets reward combining tricks',()=>{
  const run=actions=>{
    const course=makeCourse(3);
    const r=new Ride(course);
    while(!r.finished && r.time<150) {
      if(r.air?.t>1.3 && !r.air.boosted && actions.wild)r.press('jump');
      r.step(FIXED,r.air?actions:{});
    }
    assert.equal(r.stats.jumps,16);
    assert.equal(r.stats.rings,16);
    assert.equal(r.stats.crashes,0);
    assert.equal(r.finished,true);
    return rankFor(course,r.score);
  };
  assert.equal(run({}),0);
  assert.equal(run({wild:true}),2);
  assert.equal(run({wild:true,front:true,spin:true}),3);
});
