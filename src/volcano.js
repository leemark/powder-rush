import * as THREE from 'three';
import { Geo, tint } from './geometry.js';
import { MEGA_GRADE } from './mega.js';
import { OPENING } from './regions.js';
import { TAU, clamp } from './course.js';

const at=(x,s,h)=>[x,MEGA_GRADE*s+h,-s];

// Faceted islands split the current. Light from the river reaches
// only the bottom of the basalt, even at the shaded side of the wall.
function basalt(g,x,s,rx,rs,h,rand) {
  const n=7;
  const p=(i,k)=>{
    const a=i*TAU/n;
    const size=1+.13*Math.sin(i*3+x);
    const r=size*[1,.85,.51,.33][k];
    const height=[-14,-5,h*.79,h][k];
    return at(x+rx*(r*Math.cos(a)+k*.045),s+rs*r*Math.sin(a),height+Math.sin(x+i*5)*.12*(h+6));
  };
  for(let i=0;i<n;i++){
    const j=(i+1)%n,light=(1+Math.cos((i+.5)*TAU/n))*.5;
    const shade=tint('#1a1121','#512236',light);
    for(let k=0;k<3;k++){
      const a=p(i,k),b=p(j,k),c=p(j,k+1),d=p(i,k+1);
      g.tri(a,b,d,k===0?'#fd4311':shade);
      g.tri(b,c,d,k===0?'#8f211e':tint(shade,'#9e4c4b',rand()*.2));
    }
    g.tri(p(i,3),p(j,3),at(x+.12*rx,s,h+.18),'#49293e');
  }
}

function fountain(magma,x,s,h,r) {
  // Twisting tongues of lava share the river texture. Leave a hollow
  // centre so a close pass also reveals the bright core of each vent.
  for(let j=0;j<3;j++){
    const height=h*(1-j*.26);
    const p=(i,k)=>{
      const a=i*TAU/7+j+k*.28;
      const width=r*(1-.126*k)*(1+.11*Math.sin(i*1.4+k*2.32));
      const v=k/7;
      const dx=Math.sign(x)*(j*(1+v*3)+v*1.35);
      return at(x+dx+width*Math.cos(a),s+width*Math.sin(a)+j*2*v,
        -11+height*v*(1+.11*Math.sin(i*1.7)*v));
    };
    for(let k=0;k<7;k++)for(let i=0;i<7;i++){
      const a=p(i,k),b=p(i+1,k),c=p(i+1,k+1),d=p(i,k+1);
      const u=k/9,v=(k+1)/9,y=i/10;
      magma.panel(a,b,c,d,(i+j)%4?'#ffedaf':'#ffb24d',[u,y],[u,y+.1],[v,y+.1],[v,y]);
    }
  }
}

export function volcano(g,gap,mat,root,rand) {
  const melt=new Geo(),jets=new Geo();
  const {s:start,width,gate,eye,lastRing}=gap;
  // A diagonal river with a faster middle current. UVs move in the
  // recorded ride clock, so a rewind plays the flow backwards too.
  const surface=(i,k)=>{
    const x=(i-14)*8,z=k/26;
    const s=start+width*z+Math.sin(z*Math.PI)*(6*Math.sin(x*.08)+x*.09);
    const height=-9+Math.sin(x*.13+s*.19)*.83+Math.cos(k*2.15)*.6;
    return at(x,s,height);
  };
  const uv=(i,k)=>[.1+.8*i/28,k/26];
  for(let i=0;i<28;i++)for(let k=0;k<26;k++){
    const shade=k===0||k===25?'#ff944a':'#ffffff';
    melt.panel(surface(i,k),surface(i+1,k),surface(i+1,k+1),surface(i,k+1),shade,
      uv(i,k),uv(i+1,k),uv(i+1,k+1),uv(i,k+1));
  }
  for(const side of [-1,1]){
    for(let i=0;i<13;i++){
      const z=start+(i+.5)*width/13;
      basalt(g,side*(29+rand()*8),z,6+rand()*10,9,13+rand()*20,rand);
      if(i%3===0)basalt(g,side*(35+rand()*18),z,9,10,31+rand()*21,rand);
    }
    for(let i=0;i<11;i++){
      const x=side*(4+rand()*21);
      const s=start+width*(.35+.06*Math.sin(x*.23)+.31*(i%2))+rand()*5;
      basalt(g,x,s,1.7+rand()*4,2.7+rand()*3,-3+rand()*6,rand);
    }
    const x=side*(OPENING+3.75);
    basalt(g,x,gate,8,7,6,rand);
    fountain(jets,x,gate,eye+26,4);
    fountain(jets,side*24,lastRing+9,43,4.3);
    fountain(jets,side*28,start+25,35,4);
    for(let j=0;j<10;j++){
      const x=side*(3+rand()*47);
      basalt(g,x,start+rand()*6,6,6,rand()*5,rand);
      basalt(g,x,gap.end-rand()*5,6,6,rand()*2,rand);
    }
  }
  const vent=lastRing+13;
  fountain(jets,0,vent,33,5);
  jets.mesh(mat.magma||mat.static,root);
  const stream=melt.mesh(mat.magma||mat.static,root);
  const coords=stream.geometry.attributes.uv,base=coords.array.slice();
  coords.setUsage(THREE.DynamicDrawUsage);
  // Bake the wave phases into four coefficients. Only the global clock
  // changes per frame, including in slow motion and replay.
  const wave=new Float32Array(base.length*2);
  for(let k=0;k<base.length;k+=2){
    const v=base[k+1],phase=v*21+Math.sin(v*27+base[k]*4);
    wave[2*k]=.045*Math.sin(phase);
    wave[2*k+1]=.045*Math.cos(phase);
    wave[2*k+2]=.031*Math.sin(v*13);
    wave[2*k+3]=.031*Math.cos(v*13);
  }
  // Hot fragments have ballistic paths, with denser jets on either side
  // of the centre ring and a rising plume under a well timed boost.
  const rock=new Geo();
  rock.rings([[-.67,.19],[0,.48],[.75,.08]],i=>i?'#ff7712':'#fff982',5);
  const count=134,spatter=new THREE.InstancedMesh(rock.geometry(),mat.static,count);
  spatter.boundingSphere=new THREE.Sphere(new THREE.Vector3(...at(0,gate,20)),132);
  const tmp=new THREE.Object3D(),seeds=[];
  for(let i=0;i<count;i++){
    const phase=rand(),angle=rand()*22;
    seeds.push({phase,dx:Math.sin(angle),ds:Math.cos(angle),rate:.35+rand()*.26,size:.3+rand()*.81,height:rand()*29});
  }
  let before;
  root.add(spatter);
  root.userData.obstacle=(r,still)=>{
    const time=still?0:r.time;
    if(time===before)return;
    before=time;
    const cos=Math.cos(time*.7),sin=Math.sin(time*.7);
    const slowCos=Math.cos(time*1.28),slowSin=Math.sin(time*1.28);
    const pulse=!still && r.air?.gap===gap && r.air.signature?clamp(1.5-Math.abs(r.air.t-r.air.kickTime-.25)*2,0,1):0;
    for(let k=0;k<base.length;k+=2){
      const j=2*k;
      coords.array[k]=base[k]+wave[j]*cos-wave[j+1]*sin+wave[j+2]*slowCos-wave[j+3]*slowSin;
    }
    coords.needsUpdate=true;
    for(let i=0;i<count;i++){
      const {phase,dx,ds,rate,size,height}=seeds[i],side=i%2?1:-1;
      const central=i%3===0;
      const t=(phase+time*rate)%1;
      const lift=(central?23+24*pulse:43)+height;
      const x=(central?0:side*14)+dx*(2+9*t);
      const s=(central?vent:gate)+ds*(2+12*t);
      const y=4*lift*t*(1-t)-7;
      tmp.position.set(x,s*MEGA_GRADE+y,-s);
      tmp.rotation.set(.4*Math.sin(t*9+phase),0,dx*t*1.85);
      tmp.scale.set(size,size*(1+Math.abs(.5-t)*6),size);
      tmp.updateMatrix();
      spatter.setMatrixAt(i,tmp.matrix);
    }
    spatter.instanceMatrix.needsUpdate=true;
  };
}
