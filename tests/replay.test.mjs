import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeCourse } from '../src/course.js';
import { Ride, FIXED } from '../src/ride.js';
import { Highlights } from '../src/replay.js';
import { summary } from '../src/tricks.js';

function park() {
  const clips=new Highlights();
  const ride=new Ride(makeCourse(3),(name,detail)=>clips.event(name,detail));
  const step=(keys={})=>{ride.step(FIXED,keys);clips.record(ride)};
  const jump=(keys={})=>{
    while(!ride.air&&!ride.finished)step();
    assert.ok(ride.air);
    while(ride.air)step(keys);
    for(let i=0;i<36;i++)step();
  };
  return {ride,clips,jump};
}
test('replay keeps actual takeoff and touchdown, without aliasing later rotations',()=>{
  const {clips,jump}=park();
  jump({wild:true,spin:true,front:true});
  const {frames,time,moves}=clips.last;
  assert.ok(moves>=8);
  assert.equal(frames[0].air,null);
  assert.equal(frames.at(-1).air,null);
  assert.ok(frames[0].ramp);
  assert.equal(frames.at(-1).h,0);
  const flight=frames.filter(f=>f.air);
  assert.equal(flight[0].air.spin.duration,0,'takeoff precedes the first trick input');
  assert.ok(flight[1].air.spin.duration>0);
  assert.equal(flight[0].air.spin.count,0);
  assert.ok(flight.at(-1).air.spin.count>=3);
  assert.equal(flight.at(-1).air.spin.duration,0);
  assert.equal(flight[1].air.special.id,'orbit');
  assert.equal(flight.at(-1).air.special,null);
  assert.ok(Math.abs(flight.length*FIXED-time)<FIXED*1.1);
  assert.ok(frames.every((f,i)=>i===0||frames[i-1].s<f.s));
});
test('the last and highest-scoring clips update independently',()=>{
  const {clips,jump}=park();
  jump();
  assert.equal(clips.last,null);
  jump({wild:true,spin:true,flip:true,grab:true});
  const big=clips.best;
  assert.equal(big,clips.last);
  const n=big.frames.length;
  jump({grab:true});
  assert.equal(big,clips.best);
  assert.notEqual(big,clips.last);
  assert.equal(clips.last.moves,1);
  assert.equal(big.frames.length,n);
  jump();
  assert.equal(clips.last.moves,1);
  assert.equal(clips.best,big);
});
test('repeated specials remain counted and are compact on screen',()=>{
  const parts=['Triple Misty 1440','Orbit','Orbit','Kickflip','Kickflip','Handstand'];
  assert.deepEqual(summary(parts),['Triple Misty 1440','2× Orbit','2× Kickflip','Handstand']);
  assert.equal(parts.length,6);
});
