import { PIPE, clamp, mix, pipeProfile } from './course.js';
import { tint, paint, poly } from './geometry.js';

const navy='#12224b',white='#faffff',cyan='#16e6fb',yellow='#ffdf11';

// One atlas for both directions. These are signs painted into the run,
// visible from the air without a screen-space overlay over the rider.
export function junctionSigns() {
  return paint(1024,384,(ctx,w)=>{
    for(const [i,label] of ['PIPE CITY','MEGA PARK'].entries()){
      ctx.save();
      ctx.translate(0,192*i);
      ctx.fillStyle=navy;
      ctx.fillRect(0,0,w,192);
      ctx.font='italic 900 152px Race,sans-serif';
      ctx.textAlign='center';
      ctx.fillStyle=white;
      ctx.fillText(label,w/2,148,631);
      for(const side of [-1,1]){
        ctx.save();
        ctx.translate(side<0?0:w,0);
        ctx.scale(-side,1);
        for(let j=0;j<3;j++){
          const x=j*48;
          poly(ctx,j===2?yellow:i?'#ff4081':cyan,[x,0,x+32,0,x+70,96,x+32,192,x,192,x+38,96]);
        }
        ctx.restore();
      }
      ctx.restore();
    }
  });
}

// The central 64 metres are the actual rideable cross section. Outside
// the old ridge, fan out the snow into the other four lanes. At the join
// the quarter-circles match Pipe City's samples, down to the deck edges.
export function junction(g,snow,signs,c,from,length) {
  const inbound=from>0;
  const offset=inbound?0:c.tail.x;
  const lane=inbound?2:c.tail.lane;
  const accent=c.colors[lane];
  const {arc,flat,rim}=PIPE;
  const at=(x,s,y=0)=>[x,c.floor(x,s)+y,-s];
  const widths=[0,4,flat];
  for(let n=1;n<=24;n++)widths.push(pipeProfile(flat+(arc-flat)*n/24).x);
  const points=[];
  for(const center of c.centers)for(const sign of [-1,1]){
    const outside=center*sign===c.centers.at(-1);
    const extra=outside?[2,6,12,25,45,72,130]:[.26,5.5/1.75,6,10];
    for(const dx of [...widths,...extra.map(x=>x+rim)]){
      const x=center-offset+sign*dx;
      const face=dx>rim?.41:.32+clamp((dx-flat)/PIPE.radius,0,1)*(sign<0?.5:-.16);
      points.push({x,face});
    }
  }
  points.sort((a,b)=>a.x-b.x);
  let prev;
  for(let s=from;s<=from+length;s+=4) {
    const t=c.blend(s);
    const row=[];
    for(const {x,face} of points){
      const edge=clamp(x,-32,32);
      const dx=mix(edge,x,t);
      const y=edge===x?c.bank(x,s):mix(c.bank(edge,inbound?from:from+length),c.city.bank(x+offset),t);
      const light=.045*Math.cos(s*.24+dx*.34)+.04*Math.sin(s*.11-dx*.16);
      const shade=mix(.19+clamp((Math.abs(x)-12)/6,0,1)*(x>0?.55:.09),face,t);
      row.push([[dx,c.slope(s)+y,-s],tint(c.snow,c.shade,clamp(shade+light,0,1)),[x/16,s/16]]);
    }
    if(prev)for(let j=1;j<row.length;j++){
      for(const v of [prev[j-1],prev[j],row[j],row[j],row[j-1],prev[j-1]])snow.vertex(...v);
    }
    prev=row;
  }
  for(const side of [-1,1]){
    // Two snow-painted guide lines flare between piste and wall. Slim
    // racing flags flank the gate, leaving the central flight path open.
    for(let i=0;i<length;i+=4){
      const s=from+i;
      const line=(d,u,lift=.095)=>at(side*(mix(15.6,7.86,c.blend(s+d))+u),s+d,lift);
      g.quad(line(0,0),line(0,.33),line(4,.33),line(4,0),accent);
      g.quad(line(0,.51),line(0,.63),line(4,.63),line(4,.51),navy);
      if(i%12===0)g.quad(line(0,-.45),line(0,-1),line(3,-1),line(3,-.45),cyan);
      const wall=(z,q)=>{
        const {x,angle}=pipeProfile(q);
        return at(side*(x-.09*Math.sin(angle)),s+z,.1);
      };
      for(const [q,w,col] of [[arc-2.7,1.42,accent],[arc-.64,.63,navy],[PIPE.popLine-.25,.39,'#428aff']])
        g.quad(wall(0,q),wall(0,q+w),wall(4,q+w),wall(4,q),col);
    }
    for(let i=0;i<4;i++){
      const s=from+11+18*i;
      const x=side*20.8;
      const y=c.floor(x,s);
      const p=(d,h,z=0)=>[x+side*d,y+h,-s+z];
      const left=h=>h*.115;
      const width=1.64;
      g.pipe(p(0,-1),p(left(9),9),.117,navy,5);
      g.quad(p(left(1),1),p(left(1)+width,1.4),p(left(9)+width,9.4),p(left(9),9),navy);
      for(let j=0;j<5;j++){
        const h=2.05+1.26*j;
        g.quad(p(left(h),h,.034),p(left(h)+width,h+.4,.034),
          p(left(h)+width,h+1.08,.034),p(left(h),h+.68,.034),j===4?yellow:j%2?white:accent);
      }
    }
    for(let j=0;j<3;j++){
      const s=from+54+j*6;
      const v=(x,d)=>at(side*x,s+d,.065);
      g.quad(v(.12,1.62),v(3.4,0),v(3.4,1.04),v(.12,2.68),j===2?accent:'#2680ed');
    }
  }
  const a=from+31,b=a+12,v=inbound?.5:0;
  signs.panel(at(-6.1,a,.072),at(6.1,a,.072),at(6.1,b,.072),at(-6.1,b,.072),
    white,[0,v],[1,v],[1,v+.5],[0,v+.5]);
}
