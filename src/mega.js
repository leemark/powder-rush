// Mega Park is straight down the fall line. Its loops turn back uphill
// underneath themselves, so track position alone cannot locate the rider.
// Index the swept track by *travelled 3D distance* instead. Both simulation
// and rendering use this table, including the upside-down segments.
const tau=2*Math.PI;
const smooth=t=>t*t*(3-2*t);
const unit=(x,y,z)=>{
  const d=Math.hypot(x,y,z);
  return [x/d,y/d,z/d];
};
const cross=(a,b)=>unit(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]);
export const GOLD=.79;
export const MEGA_GRADE=-.19;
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
  let length=0;
  for(let i=0;i<path.length;i++){
    const p=path[i],a=path[i-1]||p,b=path[i+1]||p;
    length+=Math.hypot(p.x-a.x,p.h-a.h+MEGA_GRADE*(p.s-a.s),p.s-a.s);
    p.at=length;
    p.tangent=unit(b.x-a.x,b.h-a.h+MEGA_GRADE*(b.s-a.s),a.s-b.s);
    p.side=cross(p.tangent,p.up);
    p.up=cross(p.side,p.tangent);
  }
  return {type:'stunt',kind,name,x:0,s,len,hand,turns,path,length,loop,stunt:true};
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
  if(offset && distance<18) {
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

export function megaFeatures(add,objects) {
  const tracks=[
    makeTrack('loop','Sky loop',44,17,1),
    makeTrack('twist','Corkscrew',458,6.6,1),
    makeTrack('loop','Switch loop',896,21,-1),
    makeTrack('twist','Double helix',1112,6.3,-1,2),
    makeTrack('loop','Summit loop',1588,23,1),
    makeTrack('twist','Twin spiral',1800,7,1,2)
  ];
  const gaps=[];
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
      } else {
        add('rail',x,rail.s+5,{len:rail.len*.68,curve:true});
      }
      line(rail.s-19,x,3,5.5);
    }
  }
  for(const [s,width,name] of [[256,76,'First light'],[692,84,'Glacier gap'],[1376,94,'Cloud nine'],[2064,100,'Last flight']]){
    const gap={s,width,end:s+width,name};
    gaps.push(gap);
    add('ramp',0,s,{gap,xl:true,mega:true,w:37,len:32,height:10.6});
    line(s-60,0,5,5.5);
    // Three bonus rings trace the unboosted launch. Late boosts can
    // extend the flight after threading the whole set.
    for(const [offset,h] of [[24,27.35],[54,36.15],[86,30.35]]){
      add('hoop',0,s+offset,{h,radius:4.15,gap});
    }
  }
  return {tracks,gaps,inGap:s=>gaps.some(g=>s>g.s&&s<g.end)};
}
