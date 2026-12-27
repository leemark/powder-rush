import test from 'node:test';
import assert from 'node:assert/strict';
import { makeCourse, rampHeight, APRON, GRAVITY } from '../src/course.js';
import { FIXED, Ride } from '../src/ride.js';
import { snapshot } from '../src/rewind.js';

const right={right:true},left={left:true};
const pace=r=>Math.hypot(r.speed,r.vx);
const advance=(r,ticks,k)=>{for(let i=0;i<ticks;i++)r.step(FIXED,k)};
function until(r,stop,k) {
  for(let i=0;i<1800 && !stop();i++)r.step(FIXED,k);
  assert.ok(stop(),'did not reach target on '+r.course.name+' at '+r.s);
}
function straight(speed=21,bank=()=>0) {
  const c={...makeCourse(0),speed,center:()=>0,slope:s=>-.218*s,objects:[],bank};
  const r=new Ride(c);
  r.speed=speed;
  return r;
}

test('an engaged edge redirects speed without adding energy, and at speed the arc opens up',()=>{
  const angles=[];
  for(const v of [17,32]){
    const a=straight(v),b=straight(v);
    for(let i=0;i<24;i++){
      a.step(FIXED,right);
      b.step(FIXED,left);
      assert.equal(a.x,-b.x);
      assert.equal(a.vx,-b.vx);
      assert.equal(a.speed,b.speed);
      assert.ok(pace(a)<=v && a.speed<v);
    }
    assert.ok(a.edge>.6 && a.yaw>Math.atan2(a.vx,a.speed));
    angles.push(Math.atan2(a.vx,a.speed));
  }
  assert.ok(angles[0]>angles[1]+.12);
});

test('a hard reversal releases the old edge before momentum changes and scrubs more speed',()=>{
  const r=straight();
  advance(r,72,right);
  const gentle=snapshot(r);
  assert.ok(r.edge>0 && r.skid<.1);
  advance(r,24,left);
  assert.ok(r.edge<0 && r.vx>0 && r.yaw<0 && r.skid>.6);
  advance(r,30,left);
  advance(gentle,54,right);
  assert.ok(r.vx<0 && pace(gentle)>pace(r)+.8);
  advance(r,70);
  assert.ok(Math.abs(r.vx)<.1 && r.skid<.1);
});

test('the side bank turns sideways travel into lift and rolls back into the piste',()=>{
  for(const keys of [right,left]){
    const launches=[];
    for(const up of [false,true]){
      const r=new Ride(makeCourse(0));
      until(r,()=>Math.abs(r.x)>17,{...keys,up});
      const across=Math.abs(r.vx);
      until(r,()=>r.air,{...keys,up});
      assert.equal(r.air.kind,'bank');
      assert.ok(across>4 && Math.abs(r.vx)<1);
      launches.push(r.vh);
      until(r,()=>!r.air);
      assert.ok(Math.abs(r.x)<12 && r.x*r.vx<0);
    }
    assert.ok(launches[1]>launches[0]+.8);
  }
});

test('the launch tangent matches the rounded ramp in both dimensions',()=>{
  const o=makeCourse(3).objects.find(o=>o.xl);
  const d=.00001;
  for(const fraction of [-.87,-.25,0,.27,.5,.91]){
    const s=o.s-2,x=o.x+Math.sign(fraction)*o.w/2+fraction*APRON;
    const n={};
    rampHeight(o,s,x,n);
    const slope=(rampHeight(o,s+d,x)-rampHeight(o,s-d,x))/(2*d);
    const cross=(rampHeight(o,s,x+d)-rampHeight(o,s,x-d))/(2*d);
    assert.ok(Math.abs(slope-n.along)<1e-6 && Math.abs(cross-n.across)<1e-6);
  }
});

test('overlapping kickers share one takeoff and carry a loaded pop across their seam',()=>{
  const c=makeCourse(3);
  const lips=c.objects.filter(o=>o.type==='ramp' && o.s===158);
  const top=r=>Math.max(...lips.map(o=>rampHeight(o,r.s,r.x)));
  for(const side of [-1,1]){
    for(const cross of [false,true]){
      const events=[];
      const r=new Ride(c,name=>events.push(name));
      r.x=side*(cross?7.2:7);
      r.s=154;
      r.speed=21;
      r.h=top(r);
      const keys=cross?(side===1?left:right):{};
      until(r,()=>r.ramp?.ready,keys);
      const first=c.objects[r.ramp.id];
      r.press('jump');
      until(r,()=>r.air,keys);
      assert.equal(r.h,top(r));
      assert.equal(r.stats.jumps,1);
      assert.ok(!events.includes('land') && events.includes('perfectPop'));
      assert.equal(r.air.pop,true);
      if(cross)assert.ok(!first.xl && r.air.kind==='xl');
    }
  }
});

test('a late pop adds usable trick time, repeated taps do not stack extra impulses',()=>{
  function hit(early,late){
    const r=new Ride(makeCourse(0));
    until(r,()=>r.ramp);
    if(early)r.press('jump');
    until(r,()=>r.ramp.ready);
    if(late)r.press('jump');
    until(r,()=>r.air);
    const lift=r.vh;
    until(r,()=>!r.air,{spin:true,flip:true,grab:true,wild:true});
    assert.equal(r.stats.rings,1);
    return [lift,r.stats.airTime,r.stats.combo];
  }
  const coast=hit(false,false),early=hit(true,false),late=hit(false,true);
  assert.ok(early[1]>coast[1]+.1 && late[1]>early[1]+.14);
  assert.ok(late[2]>coast[2] && late[2]>=9);
  assert.deepEqual(hit(true,true),late);
});

test('flight follows a straight world-space chord while the piste bends below all 16 XL jumps',()=>{
  const c=makeCourse(3),r=new Ride(c);
  let bend=0;
  for(let jump=0;jump<16;jump++){
    until(r,()=>r.air);
    const {s,x,h,vh,speed,time}=r;
    const duration=r.remainingAir;
    const vy=vh+speed*r.gradeAt(s);
    const dx=c.center(s)+x;
    const line=r.air.line;
    while(r.air){
      r.step(FIXED);
      if(!r.air)break;
      const t=r.time-time;
      const y=c.slope(s)+h+vy*t-.5*GRAVITY*t*t;
      assert.ok(Math.abs(c.center(r.s)+r.x-dx-(r.s-s)*line)<1e-7);
      assert.ok(Math.abs(c.slope(r.s)+r.h-y)<1e-7);
      bend=Math.max(bend,Math.abs(r.x));
    }
    assert.ok(Math.abs(r.time-time-duration)<FIXED+.0002);
  }
  assert.ok(bend>1);
  assert.equal(r.stats.rings,16);
});

test('tucking into Rush on Big Air still leaves room to link all 16 kickers',()=>{
  for(const pop of [false,true]){
    const r=new Ride(makeCourse(3));
    const moves={wild:true,spin:true,front:true},tuck={up:true};
    for(let i=0;i<120*120 && !r.finished;i++){
      if(pop && r.ramp?.ready && !r.ramp.pop)r.press('jump');
      r.step(FIXED,r.air?moves:tuck);
    }
    assert.ok(r.finished && r.stats.rushes>0);
    assert.equal(r.stats.crashes,0);
    assert.equal(r.stats.jumps,16);
    if(!pop)assert.equal(r.stats.rings,16);
    assert.ok(r.stats.tricks>160);
  }
});

test('the edge of the run slows lateral flight smoothly and immediately accepts a new input',()=>{
  const r=straight();
  r.x=13;r.vx=12;r.launch('xl',16);
  let change=0;
  for(let i=0;i<112;i++){
    const v=r.vx;
    r.step(FIXED,right);
    change=Math.max(change,Math.abs(r.vx-v));
    assert.ok(r.x<=r.course.half);
  }
  assert.ok(r.vx<2 && change<.5);
  const x=r.x;
  advance(r,48,left);
  assert.ok(r.x<x-.25 && r.vx<0);
});

test('holding a carve along a canyon lip eases into flight without hitting an invisible wall',()=>{
  for(const side of [-1,1]){
    const c=makeCourse(6),r=new Ride(c),lip=c.objects.find(o=>o.gap && o.type==='ramp');
    r.s=lip.s-lip.len;
    r.x=side*9;
    r.speed=28;
    const keys=side>0?right:left;
    for(let tick=0;tick<185;tick++){
      const vx=r.vx;
      r.step(FIXED,keys);
      assert.ok(Math.abs(r.vx-vx)<.4);
      assert.ok(Math.abs(r.x)<c.half);
    }
    assert.equal(r.air.kind,'canyon');
    assert.ok(Math.abs(r.x)>16);
    advance(r,60,side>0?left:right);
    assert.ok(side*r.vx<0);
  }
});

test('a high return to the top of a bank rolls down the face without a second launch',()=>{
  for(const side of [-1,1]){
    const r=new Ride(makeCourse(0));
    r.s=18;r.x=side*10;r.vx=side*11;r.speed=23;
    r.launch('xl',16);
    const jump=r.air;
    until(r,()=>r.air!==jump,side<0?left:right);
    assert.ok(!r.air && r.h>2 && r.x*r.vx<0);
    advance(r,60);
    assert.ok(Math.abs(r.x)<16 && !r.air);
    assert.equal(r.stats.jumps,1);
  }
});

test('the last tick on a ramp face counts, but an arc above the lip carries on',()=>{
  for(const height of [1.1,1.25]){
    const r=straight(20);
    r.course.objects=[{key:0,type:'ramp',x:0,s:20,w:5,len:10,height}];
    r.launch('ollie',6.1);
    const clock=r.remainingAir;
    until(r,()=>!r.air);
    assert.ok(Math.abs(r.time-clock)<1e-7);
    if(height===1.25)assert.ok(r.ramp && r.s<20 && r.s>19.9);
    else assert.ok(!r.ramp && r.s>24);
  }
});

test('matched diagonals land cleanly, uphill contact loads the knees, and a sideways deck skids',()=>{
  const land=(vx,yaw=Math.atan2(vx,21))=>{
    const r=straight(21,x=>Math.max(0,4+x*.6));
    let hit;
    r.emit=(name,data)=>{if(name==='land')hit=data};
    r.x=0;r.h=4;r.vx=vx;r.yaw=yaw;
    r.launch('ollie',6);
    r.air.t=1;
    r.vh=-10;
    r.land();
    const speed=pace(r);
    advance(r,12);
    return {...hit,speed,squat:r.squat};
  };
  const soft=land(-9),firm=land(9),slide=land(9,-.34);
  assert.ok(soft.clean && firm.clean && !slide.clean);
  assert.ok(soft.normal<4 && firm.normal>12);
  assert.ok(firm.impact>soft.impact && firm.squat>soft.squat+.22);
  assert.ok(slide.speed<firm.speed-2);
});

test('a glancing impact cannot create speed on the steepest part of a bank or ramp',()=>{
  for(const side of [-1,1]){
    for(const bank of [false,true]){
      const r=new Ride(makeCourse(3));
      const ramp=bank?null:r.course.objects.find(o=>o.xl);
      r.s=bank?15:ramp.s-.5;
      r.x=side*(bank?18:ramp.w/2+APRON/2);
      r.h=bank?r.course.bank(r.x,r.s):rampHeight(ramp,r.s,r.x);
      r.speed=16;
      r.vx=(bank?13:-13)*side;
      r.yaw=Math.atan2(r.vx,r.speed);
      r.launch('ollie',6);
      r.air.t=.8;
      r.vh=-3;
      const g=r.gradeAt(r.s);
      const incoming=Math.hypot(r.speed,r.vx,r.vh+r.speed*g);
      r.land(ramp);
      const rise=r.speed*(g+r.along)+r.vx*r.across;
      assert.ok(Math.abs(r.across)>4);
      assert.ok(Math.hypot(r.speed,r.vx,rise)<incoming);
    }
  }
});

test('a keyboard S-turn can link a late pop, grab, diagonal landing, rail and Misty',()=>{
  const landings=[];
  const r=new Ride(makeCourse(0),(event,hit)=>{if(event==='land')landings.push(hit)});
  for(let frame=1;frame<=279;frame++){
    const k={right:frame>=7&&frame<23 || frame>=53&&frame<74 || frame>=120&&frame<127,
      left:frame>=23&&frame<53,grab:frame>111&&frame<152};
    if(r.ramp?.ready && !r.ramp.pop)r.press('jump');
    if(frame===115)r.press('flip');
    if(frame===219){
      assert.ok(r.rail);
      r.press('jump');
    }
    if(frame===223){r.press('front');r.press('spin')}
    advance(r,4,k);
  }
  assert.equal(landings.length,2);
  assert.ok(landings.every(hit=>hit.clean));
  assert.equal(r.stats.crashes,0);
  assert.equal(r.stats.rails,1);
  assert.ok(r.stats.grabs>0 && r.stats.flips===2 && r.stats.spins===1);
  assert.match(r.lastName,/Misty/);
  assert.equal(r.combo,3);
});
