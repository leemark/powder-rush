import { PIPE, GRAVITY, clamp, ease } from './course.js';

// Each 40 m bay has a two-way rail. The two branches meet at the centre
// and split again toward both lips. Distances are in the park's frame.
export const BAY=40;
export const RUN=33;
export const ENTRY_SPEED=18;
export const GOLD_START=.72;
const inset=2.4;
const profiles=[
  {name:'Sky arch',color:'#02f6ff'},
  {name:'Riptide',color:'#ff429a'},
  {name:'Switchback',color:'#ad74ff'},
  {name:'Double dip',color:'#ff9930'}
];
export function gapRail(c,gap,slot,dir) {
  // Neighbouring gaps always have different profiles, even when catch
  // timing changes by a whole bay. Alternate the two shapes in each gap.
  const shape=(2+2*Math.abs(slot%2)+gap*3)%4;
  const mid=(c.centers[gap]+c.centers[gap+1])*.5;
  return {bridge:true,dir,mid,gap,slot,shape,...profiles[shape],
    s:slot*BAY+4,len:RUN,x:mid-dir*(PIPE.gap/2-inset)};
}

// The board, visible steel and replay all evaluate this same path. Use
// smooth tangents to carry the board through the join between branches.
export function railPoint(rail,t) {
  const u=clamp(t,0,1);
  const w=Math.sin(Math.PI*u);
  const k=2*u-1;
  const reach=PIPE.gap/2-inset;
  let offset=Math.sign(k)*reach*ease(Math.abs(k));
  let lift=0;
  switch(rail.shape){
    case 0: lift=1.78*w*w;break;
    case 1: lift=1.26*w*w-4.42*w**8;break;
    case 2: lift=1.18*w*w;
      offset+=4.1*Math.sin(4*Math.PI*u)*w*w;
      break;
    case 3: lift=1.69*w*w-3.66*Math.sin(2*Math.PI*u)**2;break;
  }
  // Gold kicker at the exit. The last section pitches up for a pop.
  const kick=clamp((u-.82)/.18,0,1);
  return {x:rail.mid+offset*rail.dir,h:PIPE.radius+lift+1.39*kick*kick,s:rail.s+rail.len*u};
}

export function railTangent(rail,u) {
  const a=railPoint(rail,u-.001), b=railPoint(rail,u+.001);
  const ds=b.s-a.s;
  return {dx:(b.x-a.x)/ds,dh:(b.h-a.h)/ds};
}

// Choose the nearest entry that leaves room to coast forward into the
// catch. Gravity still decides the flight time. The longitudinal curve
// joins the actual board speed to the rail speed at either end.
export function railApproach(r,dir,from) {
  const time=r.remainingAir, speed=r.speed;
  const mean=(speed+ENTRY_SPEED)*.5;
  const nominal=mean*time;
  const near=Math.round((r.s+nominal-4)/BAY);
  const min=Math.ceil((r.s+nominal*.56-4)/BAY);
  const rail=gapRail(r.course,dir>0?from:from-1,Math.max(near,min),dir);
  // A late catch, especially after braking, can need more time. Add
  // just enough lift to stay below 38 m/s downhill. The cubic correction
  // in coastToRail peaks at 1.5 times the difference in mean speeds.
  const distance=rail.s-r.s;
  const limit=mean+Math.max(0,38-Math.max(ENTRY_SPEED,speed))/1.5;
  const duration=Math.max(time,distance/limit);
  if(duration>time)r.vh=.5*GRAVITY*duration-(r.h-PIPE.radius)/duration;
  return {rail,start:r.s,speed,duration,adjust:distance-mean*duration,elapsed:0};
}

export function coastToRail(r,line,dt) {
  const {duration,start,speed,adjust}=line;
  line.elapsed=Math.min(duration,line.elapsed+dt);
  const u=line.elapsed/duration;
  const change=(ENTRY_SPEED-speed)*u;
  r.s=start+line.elapsed*(speed+.5*change)+adjust*ease(u);
  r.speed=speed+change+6*u*(1-u)*adjust/duration;
}
