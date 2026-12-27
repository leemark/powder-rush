// Optional texture authoring tool. The game ships the encoded WebP and
// needs no build-time image tools. Run from the repo root with ImageMagick
// installed to regenerate the same packed snow, crust and board tracks.
import {writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const size=1024,n=size*size;
const height=new Float32Array(n), tracks=new Float32Array(n);
const image=Buffer.alloc(n*3);
let state=5721;
const random=()=> (state=Math.imul(1664525,state)+1013904223>>>0)/4294967296;
const clamp=(x,lo,hi)=>x<lo?lo:x>hi?hi:x;
const tau=2*Math.PI;
const idx=(x,y)=>(x&1023)+((y&1023)<<10);
// All noise and carves cross both boundaries of their layer.
function noise(w,h=w){
  const grid=Float32Array.from({length:w*h},()=>random()*2-1);
  return (x,y)=>{
    x=w*(x-Math.floor(x));
    y=h*(y-Math.floor(y));
    const l=x|0,r=(l+1)%w,t=y|0,b=(t+1)%h;
    let u=x-l,v=y-t;
    u=u*u*(3-2*u);v=v*v*(3-2*v);
    return (grid[l+t*w]*(1-u)+grid[r+t*w]*u)*(1-v)+(grid[l+b*w]*(1-u)+grid[r+b*w]*u)*v;
  };
}
const warp=noise(6,5),rough=noise(48),scuff=noise(4,6),cloud=noise(10,8),patch=noise(21,16);
const powder=[noise(42,27),noise(83,57),noise(188,125),noise(344,277),noise(511,631)];
const walls=noise(79,3),flecks=noise(179,63);
for(let y=0,i=0;y<size;y++)for(let x=0;x<size;x++,i++){
  const u=x/size,v=y/size;
  const dust=random()-.5, w=warp(u,v);
  const a=u+w*.024+.007*rough(u,v),b=v+.035*cloud(u,v);
  const amount=clamp(.38+.48*scuff(u,v)+.32*patch(a,b)+.16*rough(a,b)+.17*walls(u,v),0,1);
  const grain=31*powder[0](a,b)+18*powder[1](a,b)+13*powder[2](a,b)+8*powder[3](a,b)+6*powder[4](u,v);
  const cord=Math.cos(182*tau*u+.22*walls(u,v)+.1*flecks(u,v)+.22*dust);
  const seam=clamp((Math.abs(Math.sin(u*tau*2))-.968)*31,0,1);
  height[i]=(amount*.68+.48)*grain+(1-amount)*8.1*cord+11*dust+
    6*flecks(u,v)+seam*10;
  tracks[i]=12*cloud(u,v)+14*scuff(u,v)+14*patch(a,b)+9*rough(a,b)+7*powder[1](a,b);
}
// Curved cuts from two ski edges or the single edge of a snowboard.
// Only draw the compressed trough and the ridge thrown up along it.
for(let k=0;k<53;k++){
  const ski=k%4===0,wide=k%5===1,half=wide?3+random()*2:.55+random()*.79;
  const start=random()*size,offset=random()*size;
  const len=180+random()*990;
  const bend=(random()-.5)*.003,ang=(random()-.5)*1.35;
  const strength=(k<12?.8:.22)+random()*.5;
  const width=Math.ceil(half*3+3);
  for(let j=0;j<len;j++){
    const t=j/len,d=j-.5*len,y=Math.floor(start+j);
    const force=strength*Math.sin(Math.PI*t)**1.45*(.64+.54*random());
    const cx=offset+ang*d+d*d*bend*.5;
    for(let m=0;m<(ski?2:1);m++) {
      const center=cx+7*m+random()*.32;
      const r=half*Math.hypot(1,ang+d*bend);
      for(let a=-width;a<=width;a++){
        const x=(center|0)+a;
        const z=(x-center)/r;
        const ridge=Math.exp(-((z-1.23)**2)*4)*73;
        tracks[idx(x,y)]+=force*(ridge-119*Math.exp(-z*z*1.65));
      }
    }
  }
}
for(let y=0,i=0;y<size;y++)for(let x=0;x<size;x++,i++) {
  const slope=(a,b)=>height[idx(x+a,y+b)]-height[idx(x-a,y-b)];
  const compact=height[i];
  const micro=.78*slope(1,-1)+.43*slope(1,0)+compact*.32;
  const crust=compact+.55*slope(2,-1);
  image[i*3]=clamp(170+micro,0,255);
  image[i*3+1]=clamp(170+crust,0,255);
  image[i*3+2]=clamp(170+tracks[i]*1.28,0,255);
}
const webp=execFileSync('convert',['-size',size+'x'+size,'-depth','8','rgb:-',
  '-define','webp:method=6','-quality','89','webp:-'],{input:image});
writeFileSync(process.argv[2]||'assets/snow.webp',webp);
