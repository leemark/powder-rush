import test from 'node:test';
import assert from 'node:assert/strict';
import { Tilt, roll, gravityRoll, pressure, ranges } from '../src/tilt.js';
import { makeCourse, trails } from '../src/course.js';
import { FIXED, Ride } from '../src/ride.js';

function phone(angle=90) {
  const orientation=Object.assign(new EventTarget(),{angle});
  const host=Object.assign(new EventTarget(),{screen:{orientation},isSecureContext:true,DeviceOrientationEvent:{}});
  const tilt=new Tilt(()=>{},()=>{},'normal',host);
  const input=(type,data)=>host.dispatchEvent(Object.assign(new Event(type),data));
  const lean=(beta,gamma=-40)=>input('deviceorientation',{beta,gamma});
  const motion=g=>input('devicemotion',{accelerationIncludingGravity:g});
  return {host,tilt,lean,motion};
}

test('lowering the right edge steers right in both landscape orientations, portrait and reverse portrait',()=>{
  const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6,a+' versus '+b);
  for(const side of [-1,1]){
    const angle=side*17;
    for(const gamma of [null,-88,-40,0,55,87]){
      near(roll({beta:angle,gamma},90),angle);
      near(roll({beta:-angle,gamma},270),angle);
    }
    near(roll({beta:0,gamma:angle},0),angle);
    near(roll({beta:0,gamma:-angle},180),angle);
    // Same gravity component on either side of the Euler angle wrap.
    near(roll({beta:60,gamma:30},0),roll({beta:120,gamma:-30},0));
  }
  assert.equal(roll({beta:null,gamma:10},90),null);
  assert.equal(roll({beta:10,gamma:NaN},0),null);
});

test('motion fallback infers accelerometer polarity, ignores jolts and releases on missing data',async()=>{
  for(const sign of [-1,1]){
    const {host,tilt,motion}=phone();
    delete host.DeviceOrientationEvent;
    host.DeviceMotionEvent={};
    await tilt.enable();
    motion(null);motion({x:9,y:19,z:8});
    assert.equal(tilt.active,false);
    const lean=y=>motion({x:9*sign,y:y*sign,z:2*sign});
    lean(0);
    assert.equal(tilt.active,true);
    lean(4);assert.equal(tilt.target,1);
    lean(-4);assert.equal(tilt.target,-1);
    motion(null);assert.equal(tilt.target,0);
    tilt.stop();
  }
  assert.equal(gravityRoll({x:null,y:0,z:10},0),null);
});

test('passive detection waits for a usable sample and never opens a permission prompt',async()=>{
  const {host,tilt,lean}=phone();
  delete host.DeviceOrientationEvent;
  await tilt.enable({prompt:false});
  assert.equal(tilt.state,'unavailable');
  host.DeviceOrientationEvent={};
  await tilt.enable({prompt:false});
  lean(null);lean(NaN);
  assert.equal(tilt.state,'waiting');
  lean(0);assert.ok(tilt.active);
  tilt.stop();
  let calls=0;
  host.DeviceMotionEvent={requestPermission(){calls++;return 'granted'}};
  await tilt.enable({prompt:false});lean(5);
  assert.equal(tilt.state,'auto');
  assert.equal(calls,0);assert.ok(!tilt.listening && !tilt.active);
  await tilt.enable();lean(5);
  assert.equal(calls,1);assert.ok(tilt.active);
  tilt.stop();
});

test('a slow course load gives late readings time to arrive without a second prompt',async t=>{
  t.mock.timers.enable({apis:['setTimeout']});
  for(const duration of [2900,4000]){
    const {host,tilt,lean}=phone();
    let prompts=0;
    host.DeviceOrientationEvent.requestPermission=()=>{prompts++;return 'granted'};
    await tilt.enable();
    t.mock.timers.tick(duration);
    assert.equal(tilt.state,duration<3000?'waiting':'silent');
    tilt.listen({dropIn:true});
    t.mock.timers.tick(500);lean(0);
    assert.ok(tilt.active);assert.equal(prompts,1);
    tilt.stop();
    tilt.listen({dropIn:true});lean(0);
    assert.ok(!tilt.active && !tilt.listening);
  }
});

test('motion permissions fail closed and ignore approval after the panel closes',async()=>{
  const {host,tilt,lean}=phone();
  let calls=0;
  host.DeviceOrientationEvent.requestPermission=()=>{calls++;return 'denied'};
  await tilt.enable({prompt:false});
  lean(10);assert.equal(calls,0);
  host.isSecureContext=false;
  await tilt.enable();
  assert.equal(tilt.state,'unavailable');assert.equal(calls,0);
  host.isSecureContext=true;
  await tilt.enable();assert.equal(tilt.state,'denied');
  tilt.listen({dropIn:true});lean(0);
  assert.equal(tilt.state,'denied');assert.equal(calls,1);
  host.DeviceOrientationEvent.requestPermission=()=>{throw Error('blocked')};
  await tilt.enable();assert.equal(tilt.state,'denied');
  let allow;
  host.DeviceOrientationEvent.requestPermission=()=>new Promise(done=>allow=done);
  const pending=tilt.enable();
  tilt.stop();allow('granted');await pending;
  lean(0);lean(20);
  assert.equal(tilt.state,'off');assert.equal(tilt.target,0);
});

test('after rotation, keep tilt with fresh readings and restore arrows if the sensor goes silent',async t=>{
  t.mock.timers.enable({apis:['setTimeout']});
  for(const fresh of [false,true]){
    const {host,tilt,lean}=phone();
    await tilt.enable();
    lean(18);
    assert.ok(tilt.active);
    host.screen.orientation.angle=0;
    host.screen.orientation.dispatchEvent(new Event('change'));
    assert.equal(tilt.target,0);
    t.mock.timers.tick(150);
    if(fresh)lean(0,0);
    t.mock.timers.tick(2849);
    assert.ok(tilt.active);
    t.mock.timers.tick(1);
    assert.equal(tilt.state,fresh?'on':'silent');
    lean(0,22);
    assert.equal(tilt.target,fresh?1:0);
    tilt.stop();
  }
});

test('center, pause, orientation change and switch-off never retain an old turn',async()=>{
  const {host,tilt,lean}=phone();
  host.DeviceOrientationEvent.requestPermission=()=>Promise.resolve('granted');
  await tilt.enable();
  lean(-7);assert.equal(tilt.target,0);
  lean(13);assert.equal(tilt.target,1);
  assert.ok(tilt.recenter());assert.equal(tilt.target,0);
  lean(2);assert.ok(tilt.target<0);
  tilt.suspend();lean(-22);assert.equal(tilt.target,0);
  tilt.listen();lean(13);assert.equal(tilt.target,0);
  host.screen.orientation.angle=270;
  host.screen.orientation.dispatchEvent(new Event('change'));
  lean(45);assert.equal(tilt.target,0);
  lean(1);
  await new Promise(resolve=>setTimeout(resolve,330));
  lean(-19);assert.equal(tilt.target,1);
  tilt.stop();lean(24);assert.equal(tilt.target,0);
  delete host.screen.orientation;
  host.orientation=-90;
  assert.equal(tilt.angle(),270);
});

test('tiny hand movements stay neutral and a deliberate lean sends one transfer press',async()=>{
  assert.equal(pressure(3,ranges.normal),0);
  assert.ok(pressure(10,ranges.relaxed)<pressure(10,ranges.normal));
  assert.ok(pressure(10,ranges.normal)<pressure(10,ranges.quick));
  const {tilt,lean}=phone();
  await tilt.enable();lean(0);
  const held={spin:true,flip:true};
  const taps=[];
  const step=degrees=>{
    lean(degrees);
    return tilt.sample(1/60,held,{press:key=>taps.push(key)});
  };
  for(let i=0;i<60;i++)assert.equal(step(2*Math.sin(i)).axis,0);
  for(let i=0;i<60;i++)step(6);
  assert.ok(tilt.axis>0 && tilt.axis<.25);
  assert.deepEqual(taps,[]);
  for(let i=0;i<90;i++)step(8+Math.sin(i)*1.2);
  assert.deepEqual(taps,['right']);
  held.left=true;
  const manual=step(20);
  assert.ok(manual.left && !manual.right && !manual.axis);
  held.left=false;
  for(let i=0;i<40;i++)step(-23);
  assert.deepEqual(taps,['right','left']);
  const k=step(-23);
  assert.ok(k.left && !k.right && k.spin && k.flip);
  assert.equal(k.axis,-1);
  assert.equal(held.left,false);
  tilt.stop();
});

async function simulation(hz=60,course=0) {
  const {tilt,lean}=phone();
  await tilt.enable();lean(0);
  const ride=new Ride(makeCourse(course),undefined,'sport');
  const buttons={};
  function frame(value){
    lean(value);
    const k=tilt.sample(1/hz,buttons,ride);
    for(let i=0;i<120/hz;i++)ride.step(FIXED,k);
  }
  function until(done,value) {
    let frames=0;
    while(!done() && frames++<10*hz)frame(value);
    assert.ok(done(),'timed out at '+ride.s);
  }
  return {ride,buttons,frame,until};
}

test('proportional edge pressure carves both ways and full tilt matches a held arrow',async()=>{
  const travel=async degrees=>{
    const {ride,until}=await simulation();
    until(()=>ride.time>=.95,degrees);
    return ride.x;
  };
  assert.equal(await travel(3),0);
  const small=await travel(6),medium=await travel(12),hard=await travel(20);
  assert.ok(small>.5 && medium>small*2 && hard>medium*1.6);
  assert.ok(Math.abs(hard+await travel(-20))<.001);
  const {ride,buttons,until}=await simulation();
  buttons.right=true;
  until(()=>ride.time>=.95,-20);
  assert.ok(Math.abs(ride.x-hard)<.5);
});

test('two thumbs can cork through a jump and a counter-tilt saves the combo at different frame rates',async()=>{
  for(const hz of [30,60,120]){
    const {ride:r,buttons,until}=await simulation(hz);
    until(()=>r.ramp?.ready,0);r.press('jump');
    until(()=>r.air,0);
    buttons.spin=buttons.flip=true;
    until(()=>r.remainingAir<.38,0);
    buttons.spin=buttons.flip=false;
    until(()=>r.remainingAir<.26,0);
    until(()=>!r.air,24);
    assert.ok(r.balance?.needsTap);
    until(()=>!r.balance,-16);
    assert.equal(r.stats.saves,1);
    assert.equal(r.stats.crashes,0);
    assert.ok(r.stats.spins && r.stats.flips);
    assert.equal(r.combo,1);
  }
});

test('easing out of a sustained tilt aligns the deck, while a full reversal can still catch an edge',async()=>{
  for(const target of [0,-22]){
    const {ride:r,until,frame}=await simulation();
    until(()=>r.ramp?.ready,0);r.press('jump');
    until(()=>r.air,0);
    until(()=>r.remainingAir<1.6,0);
    until(()=>r.remainingAir<.4,20);
    for(let tick=0;tick<60 && r.air;tick++)frame(target+(20-target)*Math.max(0,(r.remainingAir-.08)/.32));
    assert.ok(!r.air);
    assert.equal(r.fallReason,target?'edge':'');
    assert.equal(r.balance,null);
  }
});

test('tilt chooses the first pipe, then a second lean skips a pipe without repeating while held',async()=>{
  const {ride:r,until}=await simulation(60,trails.findIndex(c=>c.id==='pipe-city'));
  until(()=>r.pipe.sweetSpot,-15);
  assert.equal(r.pipe.direction,-1);
  assert.equal(r.pipe.pumps,1);
  r.press('jump');
  until(()=>r.air,-15);
  assert.equal(r.air.transfer.to,1);
  until(()=>r.air.t>.3,-15);
  assert.equal(r.air.transfer.steps,1);
  until(()=>r.air.t>.47,0);
  until(()=>r.air.t>.65,-15);
  assert.equal(r.air.transfer.to,0);
  until(()=>!r.air,0);
  assert.equal(r.pipe.doubles,1);
  assert.equal(r.stats.crashes,0);
});
