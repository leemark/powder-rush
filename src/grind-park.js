import { Geo, tint, panelUV } from './geometry.js';
import { GOLD, BRANCH, MEGA_GRADE, feederBlend } from './mega.js';
import { clamp, rng } from './course.js';

const ink='#12315b',white='#f6ffff',gold='#ffb400',aqua='#13fff6';
const at=(x,s,h)=>[x,MEGA_GRADE*s+h,-s];
const point=(p,x,h)=>at(p.x+x,p.s,p.h+h);
const mirror=t=>1-Math.abs(t%2-1);

// A fluted column ending in a translucent-looking, pointed tip.
// The strip of reflected light always faces the same side of the gorge.
function icicle(g,x,s,base,height,w,tip=0){
  const side=Math.sign(height);
  let last;
  for(let i=0;i<=6;i++){
    const a=i*Math.PI/3;
    const p=(r,t)=>at(x+Math.sin(a)*w*r+tip*t,s+Math.cos(a)*w*r,base+height*t);
    const row=[p(1,0),p(.83,.58),p(.26,.93)];
    if(last){
      const col=['','#106fa2','#d3fcff','#65ddea','#317bbc','#98ecff','#137daa'][i];
      for(let j=0;j<2;j++)g.quad(last[j],row[j],row[j+1],last[j+1],tint(col,white,side>0?.16:.04));
      g.tri(last[2],row[2],p(0,1),side>0?'#dfffff':col);
    }
    last=row;
  }
}

function frozenShelf(g,ice,o,rand) {
  const {path}=o;
  // Drape a broad fracture field over the plunge. Breaking the texture
  // at mirrored seams keeps it continuous around the curved lip.
  for(let i=0;i<160;i+=2){
    const a=path[i],b=path[i+2];
    for(let j=-9;j<9;j++){
      function face(p,k){
        const width=p.x+k*4.28;
        const v=clamp(p.at/21,0,1);
        const scale=Math.min(1,Math.abs(k)/3);
        const ribs=scale*(.69*Math.sin(k*1.66)+.33*Math.sin(p.s*.35+k)+.41*Math.sin(p.s*.18-k));
        const crown=Math.max(0,Math.abs(k)-3);
        const h=v*(ribs+crown*(1.52+.8*Math.sin(k*3.32+p.s*.065))-.56);
        const warp=2.2*scale*Math.sin(k*2.57)*Math.sin((p.s-o.s)/o.len*Math.PI)**2;
        return [[width,MEGA_GRADE*p.s+p.h+h,-p.s+warp],[mirror((9+k)/4.5),mirror(p.at/41)]];
      }
      const [p,u]=face(a,j),[q,v]=face(a,j+1),[r,w]=face(b,j+1),[t,z]=face(b,j);
      const shade=clamp(.06+Math.abs(j+.5)*.045+Math.sin(j*1.5)*.11,0,1);
      ice.panel(p,q,r,t,tint('#f4ffff','#4095ca',shade),u,v,w,z);
      if(i===158){
        // Seal the overhang at the launch. The roots of the hanging
        // icicles stay below the surface, even on the uphill tangent.
        const lip=vertex=>[vertex[0],MEGA_GRADE*b.s+b.h-6.8,vertex[2]+.24];
        ice.panel(t,r,lip(r),lip(t),'#68c8f2',z,w,[w[0],.68],[z[0],.68]);
      }
    }
  }
  // Frozen curtains and hanging teeth along the rim. Their scale
  // makes the board-width spine look tiny seen from above.
  for(const side of [-1,1]){
    for(let j=0;j<40;j++){
      const p=path[69+Math.round(rand()*10)],dx=side*(4+j*.76);
      const h=p.h-.4+Math.abs(dx)*.18;
      icicle(g,p.x+dx,p.s+1.2,h,-(5+rand()*22),.27+rand()*.81,side*.45);
    }
    for(let i=0;i<29;i++){
      const p=path[37+Math.floor(rand()*122)],d=side*(13.75+rand()*17);
      const h=8+rand()*25;
      icicle(g,p.x+d,p.s,p.h-4,h,1.28+rand()*3,side*rand()*3);
    }
    const p=path.at(-1);
    for(let i=0;i<33;i++){
      icicle(g,p.x+side*(i+rand())*1.16,p.s+.36,p.h-3.7,-(16+rand()*34),.92+rand(),side*1.4);
    }
  }
}

// Bark ridges around a split cedar. The upper line has an actual
// opening before the rider makes contact on the second limb.
function log(g,o,high) {
  const {path}=o;
  const sides=9;
  for(let i=high?90:47;i<=(high?141:159);i+=2){
    const a=path[i],b=path[Math.min(i+2,160)];
    const ring=(p,j)=>{
      const t=(j/sides-.5)*Math.PI*2;
      const width=high?1.05:1.35;
      const r=width*(1+.05*Math.sin(j*45+p.s*.22));
      return point(p,Math.sin(t)*r,Math.cos(t)*r-width-.11);
    };
    for(let j=0;j<sides;j++){
      const col=j===4?'#c7e7ff':j===3?'#975349':j===5?'#c97751':j%2?'#512942':'#743546';
      g.finish('timber',ring(a,j),ring(a,j+1),ring(b,j+1),ring(b,j),col,panelUV(i/2),panelUV(i/2+1));
    }
    if(i===90 && high)for(let j=0;j<sides;j++){
      g.tri(ring(a,j),ring(a,j+1),point(a,0,-1.16),j%2?'#f6aa5b':'#e4893a');
    }
    if(!high && i%12===1){
      const sign=i%24===1?1:-1;
      const q=point(a,sign*3.4,.56);
      g.pipe(point(a,0,-1.37),q,.41,'#673543',6,.26);
      g.pipe(q,point(a,sign*3.4,1.05),.27,'#ffb452',6,.24);
    }
  }
}

function spine(g,snow,o,ice,high) {
  const {path}=o;
  const w=ice?1:.82;
  for(let i=high?90:0;i<(high?142:160);i++){
    const a=path[i],b=path[i+1];
    const end=i>=GOLD*160;
    const painted=end?gold:ice?'#077fb1':high?'#ff56b4':aqua;
    const width=p=>w+(18.7-w)*feederBlend(p.at);
    const at=(p,u,h=0)=>point(p,u*width(p),h);
    const band=(l,r,lo,hi,col)=>g.quad(at(a,l,lo),at(a,r,hi),at(b,r,hi),at(b,l,lo),col);
    if(i<49){
      const uv=(p,u)=>[(u*width(p)+19)/16,p.s/16];
      snow.panel(at(a,-1),at(a,1),at(b,1),at(b,-1),ice?'#b1efff':'#bbe7fe',
        uv(a,-1),uv(a,1),uv(b,1),uv(b,-1));
    }else {
      g.finish(ice?'steel':'timber',at(a,-1),at(a,1),at(b,1),at(b,-1),
        end?'#ffe080':ice?'#c5fcff':'#ecaa78',panelUV(i),panelUV(i+1));
    }
    for(const side of [-1,1]){
      band(side*.78,side,.021,.021,painted);
      band(side,side,.02,-.1,i%8<2?ink:white);
      band(side,side,-.1,-.44,ice?'#0790c2':'#713842');
      if(i%5===0 && (i<48||end||high)){
        const arrow=(j,u)=>at(path[i+j],u*side,.043);
        g.quad(arrow(0,.67),arrow(1,.67),arrow(2,0),arrow(1,0),end?ink:ice?'#068ed1':'#055b84');
      }
    }
    band(-1,1,-.44,-.44,ink);
  }
}

export function buildGrind(g,snow,o,mat,root){
  const frozen=o.runIn.jump.id==='falls';
  const rand=rng(6671+o.s);
  if(frozen){
    const ice=new Geo();
    frozenShelf(g,ice,o,rand);
    ice.mesh(mat.glaze||mat.static,root);
  }else{
    log(g,o,false);log(g,o.high,true);
    spine(g,snow,o.high,false,true);
    const p=o.high.path[91];
    for(const side of [-1,1]){
      const foot=point(p,side*1.61,-1.5),cap=point(p,side*1.61,-.24);
      g.pipe(foot,cap,.12,ink,5);
      g.pipe(cap,point(p,side*1.61,.48),.2,'#ff4cab',5);
    }
    // A bright broken line indicates the hop between the two limbs.
    for(let i=Math.ceil(BRANCH*160);i<90;i+=3){
      const p=o.high.path[i];
      g.ball(...point(p,0,.37),.18,.19,.19,'#ffdc4d',5,3);
    }
  }
  spine(g,snow,o,frozen,false);
}

export function iceGorge(g,ice,gap,rand) {
  const {gate:s,eye}=gap;
  for(const side of [-1,1]){
    for(let i=0;i<25;i++){
      const d=s+(i-12)*4.2;
      const x=side*(25+rand()*7);
      const high=32+rand()*35;
      const top=(k,h)=>at(x+side*k,d+k,high+h);
      const low=k=>at(x+side*(k-5),d+k,-46);
      ice.panel(low(-3),low(4),top(4,-4),top(-3,0),i%2?'#abefff':white);
      g.tri(top(-3,0),top(4,-4),top(9,-9),white);
      icicle(g,x-side*3,d,high-2,-7-rand()*31,.5+rand());
    }
    for(let j=0;j<6;j++){
      icicle(g,side*(12.2+j*2.63),s+1+rand()*4,-36,eye+48+rand()*17,3.6,side*.18);
    }
  }
}
