import { PIPE, GRAVITY, clamp, ease } from './course.js';

// Each 40 m bay has a two-way rail. The two branches meet at the centre
// and split again toward both lips. Distances are in the park's frame.
export const BAY=40;
export const RUN=33;
export const ENTRY_SPEED=18;
export const GOLD_START=.72;
export const LINE_LIMIT=5;
const inset=2.4;
const profiles=[
  {name:'Sky arch',color:'#02f6ff'},
  {name:'Riptide',color:'#ff429a'},
  {name:'Switchback',color:'#ad74ff'},
  {name:'Double dip',color:'#ff9930'},
  {name:'Scissors',color:'#fa3d85'},
  {name:'High wire',color:'#4ad9ff'},
  {name:'Sidewinder',color:'#994cfd'},
  {name:'Roller',color:'#ff7951'}
];
export function gapRail(c,gap,slot,dir) {
  // Offset the four-bay sequence so neighbouring gaps never look alike.
  const shape=(2+2*Math.abs(slot%2)+gap*3)%4+(Math.floor(slot/2)%2?0:4);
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
  let offset=reach*(2*ease(u)-1);
  let lift=0;
  switch(rail.shape){
    case 0: lift=1.78*w*w;break;
    case 1: lift=1.26*w*w-4.42*w**8;break;
    case 2: lift=1.18*w*w;
      offset=Math.sign(k)*reach*ease(Math.abs(k))+4.1*Math.sin(4*Math.PI*u)*w*w;
      break;
    case 3: lift=1.69*w*w-3.66*Math.sin(2*Math.PI*u)**2;break;
    case 4:
      offset+=8.25*Math.sin(2*Math.PI*u)*w*w;
      lift=.85*w*w+1.6*Math.sin(2*Math.PI*u)**2;
      break;
    case 5: lift=3.85*w*w;break;
    case 6:
      offset-=3.55*Math.sin(6*Math.PI*u)*w**4;
      lift=1.33*Math.sin(3*Math.PI*u)**2;
      break;
    case 7: lift=2.26*Math.sin(3*Math.PI*u)*w*w;break;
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

// At gold the next entry is already very close. Clear that entire
// crossing for a long jump to the one beyond, and switch the default
// side to keep the catch across the rider's path.
export function nextRail(r,side) {
  const rail=r.rail, g=r.grind;
  if(g.number>=LINE_LIMIT)return null;
  const far=g.progress>=GOLD_START;
  const dir=side?-side:far?rail.dir:-rail.dir;
  const slot=rail.slot+(far?2:1);
  if(g.next?.dir===dir && g.next.slot===slot)return g.next;
  return gapRail(r.course,rail.gap,slot,dir);
}

export function hopApproach(r,rail,charged) {
  const distance=rail.s-r.s;
  const mean=.5*(r.speed+ENTRY_SPEED);
  let duration=clamp(distance/mean,1.29,3.07);
  // On a hop out of a trough the rest of the beam can rise faster than
  // the board. Solve y(t) above those crests before committing to the
  // launch. Redirect some speed upward for a short gap or a steep bend.
  const params=()=>{
    const speed=Math.min(r.speed,1.19*distance/duration);
    const adjust=distance-.5*(speed+ENTRY_SPEED)*duration;
    return {rail,start:r.s,speed,duration,adjust,elapsed:0,hop:true};
  };
  for(let pass=0;pass<3;pass++){
    const path=params();
    let required=duration;
    for(let i=1;i<32;i++){
      const u=i/32;
      const t=(distanceAt(path,u)-r.rail.s)/r.rail.len;
      if(t>=1)break;
      const h=railPoint(r.rail,t).h;
      const rise=h-r.h-(PIPE.radius-r.h)*u;
      // At fraction u, gravity adds g T² u (1-u)/2 above the chord.
      const need=2*(rise/(u*(1-u))+1.35)/GRAVITY;
      if(need>required*required)required=Math.sqrt(need);
    }
    if(required<=duration+.001)break;
    duration=Math.min(3.12,required);
  }
  if(charged)duration+=.21;
  return params();
}

// Convert the change in world elevation to kinetic energy, with rolling
// friction. Resolve along the local 3D tangent to avoid free speed in bends.
export function grindSpeed(r) {
  const rail=r.rail, g=r.grind;
  const dh=r.course.slope(rail.s)+PIPE.radius-r.course.slope(r.s)-r.h;
  const v2=g.entrySpeed2+2*GRAVITY*(dh-.059*g.distance);
  return Math.sqrt(Math.max(0,v2))*Math.cos(g.pitch)*Math.cos(g.yaw);
}

function distanceAt({duration,start,speed,adjust},u) {
  return start+duration*u*(speed+.5*(ENTRY_SPEED-speed)*u)+adjust*ease(u);
}
export function coastToRail(r,line,dt) {
  const {duration,speed,adjust}=line;
  line.elapsed=Math.min(duration,line.elapsed+dt);
  const u=line.elapsed/duration;
  const change=(ENTRY_SPEED-speed)*u;
  r.s=distanceAt(line,u);
  r.speed=speed+change+6*u*(1-u)*adjust/duration;
}
