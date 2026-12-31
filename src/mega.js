// Mega Park is straight down the fall line. Its loops turn back uphill
// underneath themselves, so track position alone cannot locate the rider.
// Index the swept track by *travelled 3D distance* instead. Both simulation
// and rendering use this table, including the upside-down segments.
import { GRAVITY, distance } from './ballistics.js';
import { jumpAt } from './regions.js';

const tau=2*Math.PI;
const smooth=t=>t*t*(3-2*t);
const unit=(x,y,z)=>{
  const d=Math.hypot(x,y,z);
  return [x/d,y/d,z/d];
};
const cross=(a,b)=>unit(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]);
export const GOLD=.79;
export const MEGA_GRADE=-.19;
// Streaming boundaries also define the length of each pipe transition.
export const SECTION=80;
// A gate narrows to the full-speed path over the first 18 metres.
export const entryBlend=distance=>1-smooth(Math.min(1,distance/18));

function makeTrack(kind,name,s,radius,hand,turns=1) {
  const path=[];
  const loop=kind==='loop';
  const len=loop?72:turns===2?128:98;
  const add=(x,d,h,up)=>path.push({x:hand*x,s:s+d,h,up});
  if(loop) {
    // Splay the two ends of the loop six metres to either side of
    // centre. Hermite run-ins join the tangent without crossing the exit.
    const approach=28,drift=len-2*approach,skew=-radius*.42;
    const entrySlope=skew/(radius+drift/tau);
    const lead=t=>-6*smooth(t)+entrySlope*approach*t*t*(t-1);
    for(let i=0;i<24;i++){
      const t=i/24;
      add(lead(t),t*approach,1.85*smooth(t),[0,1,MEGA_GRADE*entryBlend(t*approach)]);
    }
    for(let i=0;i<=128;i++){
      const t=i/128,a=tau*t;
      add(-6*Math.cos(Math.PI*t)+skew*Math.sin(a),
        approach+drift*t+radius*Math.sin(a),1.85+radius*(1-Math.cos(a)),
        [0,Math.cos(a),Math.sin(a)]);
    }
    for(let i=1;i<=24;i++){
      const t=1-i/24;
      add(-lead(t),len-t*approach,1.85*smooth(t),[0,1,MEGA_GRADE*entryBlend(t*approach)]);
    }
  } else {
    // A rotating rail carries the board around the downhill axis once or
    // twice. Start and finish tangent to the snow for a smooth release.
    const n=128*turns;
    for(let i=0;i<=n;i++){
      const t=i/n,a=tau*turns*smooth(t);
      const h=radius*(1-Math.cos(a))+4.85*Math.sin(t*Math.PI)**2;
      // Roll in gradually from the slope normal so both sides of the
      // wide funnel meet the snow before the rail starts to twist.
      const level=entryBlend(len*Math.min(t,1-t));
      add(radius*Math.sin(a),len*t,h,[-hand*Math.sin(a)*(1-level),
        level+Math.cos(a)*(1-level),MEGA_GRADE*level]);
    }
    // Keep the tips exactly on the surface, even at sin(2π).
    path[n].x=path[n].h=0;
  }
  return measure({type:'stunt',kind,name,x:0,s,len,hand,turns,path,loop,stunt:true});
}

function measure(track) {
  const {path}=track;
  let length=0;
  for(let i=0;i<path.length;i++){
    const p=path[i],a=path[i-1]||p,b=path[i+1]||p;
    length+=Math.hypot(p.x-a.x,p.h-a.h+MEGA_GRADE*(p.s-a.s),p.s-a.s);
    p.at=length;
    p.tangent=unit(b.x-a.x,b.h-a.h+MEGA_GRADE*(b.s-a.s),a.s-b.s);
    p.side=cross(p.tangent,p.up);
    p.up=cross(p.side,p.tangent);
  }
  track.length=length;
  return track;
}

export const ROUTES=[
  {secret:'lift',name:'Skywire',action:'Hop to gondola',move:'Gondola hop',height:21},
  {secret:'ice',name:'Ice Vault',action:'Ride the ceiling',move:'Ice inversion',height:11},
  {secret:'roofs',name:'Rooftop Run',action:'Jump the chimney',move:'Chimney hop',height:13},
  {secret:'slide',name:'Avalanche Alley',action:'Beat the slide',move:'Avalanche escape',height:16}
];
export const FORK=.32;
export const DIAMOND_RANGE=90;

// Both paths have identical entrance geometry. A pop before the fork
// commits to the high line. Measure each path independently so it costs
// real travel time to go over a roof or turn upside down in the cave.
function secretRoute(rail,hand,x,route){
  const info=ROUTES[route],s=rail.s,len=rail.len+32;
  const part=(t,start,end)=>smooth(Math.max(0,Math.min(1,(t-start)/(end-start))));
  const line=high=>{
    const path=[];
    for(let i=0;i<=100;i++){
      const u=i/100;
      const inRun=part(u,0,.32),outRun=part(u,.62,1);
      let dx=(Math.abs(x)+(31-Math.abs(x))*inRun)*(1-outRun);
      let h=info.height*part(u,0,.28)*(1-part(u,.65,1));
      const up=[0,1,MEGA_GRADE];
      if(u>=FORK && u<=.76){
        const v=(u-FORK)/(.76-FORK);
        if(info.secret==='ice'){
          // The low line carves both banks of the enclosed pipe. The
          // other follows a full turn around the same circular cross-section.
          const angle=high?tau*smooth(v):-Math.sin(v*tau)*1.33*Math.sin(v*Math.PI);
          dx+=6.8*Math.sin(angle);
          h+=6.8*(1-Math.cos(angle));
          up[0]=-hand*Math.sin(angle);
          up[1]=Math.cos(angle);
        }else if(high){
          const jump=Math.min(1,Math.min(v,1-v)/.405);
          const across=smooth(jump);
          const lift=info.secret==='lift';
          dx+=(lift?6.6:info.secret==='slide'?10:4)*across;
          h+=(lift?3.8:info.secret==='slide'?7:5.7)*jump+4*jump*(1-jump)*(lift?2.45:3);
        }
      }
      path.push({x:hand*dx,s:s+len*u,h,up});
    }
    return measure({type:'stunt',stunt:true,...info,route,x,s,len,hand,path,turns:1});
  };
  const low=line(false);
  low.high=line(true);
  return low;
}

// A snow fan the full width of the approach narrows into a single
// grind. The ice drops below the lip of the gorge before curving up.
// The two log paths share the approach and the ramp at the far end.
export const feederBlend=distance=>1-smooth(Math.min(1,distance/36));
export const BRANCH=.39;
export const hopOpen=(rail,grind)=>!!rail?.high && grind.progress<=(rail.runIn?BRANCH:FORK);
function approachTrack(gap,hand,high=false) {
  const {jump,start:s}=gap;
  const {grind:len,height}=jump;
  const ice=jump.id==='falls';
  const path=[];
  for(let i=0;i<=160;i++){
    const u=i/160;
    const ease=(a,b)=>smooth(Math.min(1,Math.max(0,(u-a)/(b-a))));
    const curl=Math.sin(Math.PI*ease(.33,.92));
    const exit=Math.max(0,(u-.77)/.23);
    // Linear takeoff tangent, horizontal entry into the compression.
    const kick=exit*exit*(1.74-.74*exit);
    let h,x;
    if(ice){
      x=hand*5*curl;
      h=12*ease(.27,.46)-28*ease(.47,.67)+(16+height)*kick;
    }else{
      const hop=high?ease(.4,.57)*(1-ease(.71,.89)):0;
      x=hand*(6*curl-12*hop);
      h=3.6*ease(.32,.63)+(height-3.6)*kick+6.7*hop;
      if(high && u>.4 && u<.57)h+=2.7*Math.sin(Math.PI*(u-.4)/.17);
    }
    path.push({x,s:s+len*u,h,up:[0,1,MEGA_GRADE]});
  }
  const o=measure({type:'stunt',stunt:true,runIn:gap,name:ice?'Waterfall grind':'Cedar grind',
    x:0,hand,s,len,path,turns:1});
  if(!ice && !high)o.high=approachTrack(gap,hand,true);
  return o;
}

// Interpolate the contact point on exactly the same segment as the mesh.
export function trackPoint(track,distance,offset=0) {
  const path=track.path;
  let lo=0,hi=path.length-1;
  while(hi-lo>1){
    const mid=(hi+lo)>>1;
    if(path[mid].at<=distance)lo=mid;
    else hi=mid;
  }
  const a=path[lo],b=path[hi];
  const t=Math.max(0,Math.min(1,(distance-a.at)/(b.at-a.at)));
  const mix=(x,y)=>x+(y-x)*t;
  const p={x:mix(a.x,b.x),s:mix(a.s,b.s),h:mix(a.h,b.h),lo,t};
  if(offset && track.runIn){
    p.x+=offset*feederBlend(distance);
  }else if(offset && distance<18) {
    // Interpolate the two actual edge positions in the track plane.
    // Account for the y shift that comes from the change in slope.
    const edge=i=>offset*mix(entryBlend(a.at)*a.side[i],entryBlend(b.at)*b.side[i]);
    const ds=-edge(2);
    p.x+=edge(0);
    p.h=Math.max(0,p.h+edge(1)-ds*MEGA_GRADE);
    p.s+=ds;
  }
  return p;
}

// Monotone race progress across a feature, even at a loop's upper arc.
export function progress(r) {
  return r.rail?.stunt?r.rail.s+r.rail.len*r.grind.progress:r.s;
}

// Both modes use identical gate, side-line and ring geometry. Keep the
// classic route hand-placed and build just one stretch of the endless one.
function classicLayout() {
  const tracks=[
    makeTrack('loop','Sky loop',44,17,1),
    makeTrack('twist','Corkscrew',458,6.6,1),
    makeTrack('loop','Switch loop',896,21,-1),
    makeTrack('twist','Double helix',1112,6.3,-1,2),
    makeTrack('loop','Summit loop',1588,23,1),
    makeTrack('twist','Twin spiral',1800,7,1,2)
  ];
  return {tracks,jumps:[[256,76,'First light'],[692,84,'Glacier gap'],[1376,94,'Cloud nine'],[2064,100,'Last flight']]};
}

// Each lap ends at the next set of five pipes. The order, handedness,
// radii, widths and number of walls change independently. The runway
// after each feature leaves room for a gold exit and a late air boost.
const patterns=[
  ['loop','gap'],['twist','loop'],['gap','double'],['loop','gap','twist'],
  ['gap','loop'],['double','gap'],['loop','twist','gap'],['gap','loop','double']
];
function endlessLayout(lap,random,startRegion) {
  const special=jumpAt(lap+startRegion);
  const first=lap===1;
  const tracks=[],jumps=[];
  const pattern=first && startRegion?['gap','loop']:patterns[(lap-1)%patterns.length];
  let s=pattern[0]==='gap'?136:first?44:108;
  let hand=lap%2?1:-1;
  // Keep every loop, spiral and diamond on doubles-only layouts too.
  for(const kind of pattern.includes('gap')?pattern:[...pattern,'gap']) {
    if(kind==='gap'){
      const width=special.width+(first?0:2*Math.floor(random()*7)-6);
      s+=special.grind||0;
      jumps.push([s,width,special.name,special]);
      s+=special.runout;
    } else {
      const loop=kind==='loop',double=kind==='double';
      const radius=loop?(first?17:17+Math.floor(random()*7)):6+random()*1.25;
      const name=loop?(first?'Sky loop':hand>0?'Summit loop':'Switch loop'):
        double?(hand>0?'Twin spiral':'Double helix'):'Corkscrew';
      const track=makeTrack(loop?'loop':'twist',name,s,radius,hand,double?2:1);
      tracks.push(track);
      s+=track.len+140;
      hand=-hand;
    }
  }
  // Begin flaring the banks before the end of the last flight. The pipe
  // is full height by the time the board starts its first cross-pipe carve.
  return {tracks,jumps,pipeStart:Math.ceil(s/SECTION)*SECTION,walls:first?3:2+Math.floor(random()*3)};
}

export function megaFeatures(add,objects,lap,random,startRegion=0) {
  const {tracks,jumps,...route}=lap?endlessLayout(lap,random,startRegion):classicLayout();
  const gaps=[],routes=[];
  if(lap>1)add('boost',0,12,{len:11,w:8});
  const line=(s,x,n,step)=>{
    for(let i=0;i<n;i++)add('bolt',x,s+i*step,{h:1.14});
  };
  for(const rail of tracks){
    objects.push(rail);
    line(rail.s-29,0,5,5.2);
    // Carve out to the sides for a second route past every stunt.
    for(const side of [-1,1]){
      const x=side*12.6;
      if(side===rail.hand) {
        // The kicker begins beyond the descending arc, leaving an
        // unobstructed flight for riders taking the alternate line.
        const lip=rail.s+(rail.loop?61:14);
        add('ramp',x,lip,{w:6.85,len:16,mega:true,height:4.5});
        add('hoop',x,lip+26,{radius:2.85,h:13.1});
      } else if(lap) {
        const path=secretRoute(rail,side,x,(lap-1+routes.length*2)%ROUTES.length);
        routes.push(path);
        objects.push(path);
      } else {
        add('rail',x,rail.s+5,{len:rail.len*.68,curve:true});
      }
      line(rail.s-19,x,3,5.5);
    }
  }
  let feeder=null;
  for(const [s,width,name,jump] of jumps){
    const start=s-(jump?.grind||0),gap={s,start,width,end:s+width,name,jump};
    gaps.push(gap);
    if(jump?.grind){
      feeder=approachTrack(gap,lap%2?1:-1);
      objects.push(feeder);
    }else add('ramp',0,s,{gap,xl:true,mega:true,w:37,len:32,height:jump?.height||10.6});
    line(start-60,0,5,5.5);
    // Trace the unboosted flight. Slightly raise the last ring to
    // admit both a regular takeoff and a pop on the gold strip.
    let rings=[[24,27.35],[54,36.15],[86,30.35]];
    if(jump && jump.id!=='express'){
      const {speed,lift,height}=jump;
      rings=[.42,.94,1.39].map(f=>{
        const t=f*lift/GRAVITY;
        const d=distance(speed,t);
        const h=height+(lift+.74)*t-GRAVITY*t*t/2+.9+MEGA_GRADE*(speed*t-d);
        return [d,h];
      });
    }
    if(jump){
      gap.gate=s+rings[1][0];
      gap.eye=rings[1][1];
      gap.lastRing=s+rings[2][0];
    }
    for(const [offset,h] of rings)add('hoop',0,s+offset,{h,radius:4.15,gap});
  }
  return {...route,tracks,gaps,routes,feeder,inGap:s=>gaps.some(g=>s>g.start&&s<g.end)};
}
