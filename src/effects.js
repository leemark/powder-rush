import * as THREE from 'three';
import { Geo, paint, poly, tint } from './geometry.js';
import { GRAVITY, TAU, clamp, rng, pipeProfile } from './course.js';
import { point } from './scenery.js';

function coinTexture() {
  return paint(160,160,ctx=>{
    const mint=(radius,...colors)=>{
      const gr=ctx.createLinearGradient(24,16,136,144);
      colors.forEach((c,i)=>gr.addColorStop(i/(colors.length-1),c));
      ctx.beginPath();ctx.arc(80,80,radius,0,TAU);ctx.fillStyle=gr;ctx.fill();
    };
    mint(79,'#fff5ae','#b46808','#66330e');
    mint(77,'#ffbc11','#fffde7','#ffca36','#bd5904','#fffdb0','#fdb626');
    mint(69,'#ac4302','#ff9400','#fffebc');
    mint(64,'#f79404','#ffb400','#ffe160','#ffaf00','#ed7000','#ffdf2c');
    const rand=rng(724);
    for(let i=0;i<300;i++){
      const a=TAU*rand(),r=62*rand();
      ctx.fillStyle=i%2?'#ffffff26':'#803e051c';
      ctx.fillRect(80+Math.cos(a)*r,80+Math.sin(a)*r,2,.75);
    }
    for(let i=0;i<40;i++){
      ctx.save();ctx.translate(80,80);ctx.rotate(i*TAU/40);
      ctx.fillStyle=i%5?'#b46c0b83':'#fff9c8';
      ctx.fillRect(-.8,69,1.6,5);ctx.restore();
    }
    const bolt=[84,24,37,88,69,88,48,138,126,65,94,65,117,24];
    ctx.save();
    ctx.translate(1,4);
    poly(ctx,'#913c08',bolt);
    ctx.restore();
    ctx.shadowColor='#d47409';
    ctx.shadowBlur=4;
    poly(ctx,'#fffef0',bolt);
  });
}

function makeHoop() {
  const g=new Geo();
  const p=(t,r,d)=>[Math.sin(t)*r,Math.cos(t)*r,d];
  for(let i=0;i<48;i++){
    const x=i*TAU/48,y=(i+1)*TAU/48;
    const strip=(ro,zo,r,z,col)=>g.quad(p(x,ro,zo),p(y,ro,zo),p(y,r,z),p(x,r,z),col);
    const hot=.5+.5*Math.sin(3*x+1.15);
    const metal=tint('#be5b0a','#fff08a',hot*hot);
    strip(2.56,-.23,2.56,-.036,tint('#8c3605','#ffb015',.5+.5*Math.cos(x)));
    strip(2.56,-.036,2.64,.035,'#fff8da');
    strip(2.64,.035,2.91,.035,i%12<2?'#fff8ce':i%12===2?'#cf5300':tint('#ff8a00','#ffe324',hot));
    strip(2.91,.035,2.98,-.038,metal);
    strip(2.98,-.038,2.98,-.23,tint('#572d0f','#b46600',hot));
    if(i%12===0)g.tri(p(x-.081,2.61,.081),p(x+.081,2.61,.081),p(x,2.24,.081),'#fffeda');
  }
  return g;
}

export class Collectibles {
  constructor(scene,material) {
    this.count = 48;
    const disc=new THREE.CircleGeometry(.53,20);
    const mat=new THREE.MeshBasicMaterial({map:coinTexture(),side:THREE.DoubleSide,alphaTest:.4});
    this.tokens=new THREE.InstancedMesh(disc,mat,this.count);
    this.tokens.frustumCulled=false;
    this.tmp=new THREE.Object3D();
    scene.add(this.tokens);
    const hoop = makeHoop().geometry();
    this.hoops=Array.from({length:7},()=>{
      const m = new THREE.Mesh(hoop,material); scene.add(m); return m;
    });
    const gloss=paint(64,64,ctx=>{
      const gr=ctx.createRadialGradient(32,32,0,32,32,31);
      gr.addColorStop(0,'#fffcd3');gr.addColorStop(.24,'#ffed6999');gr.addColorStop(1,'#ffed5900');
      ctx.fillStyle=gr;ctx.fillRect(0,0,64,64);
    });
    this.glow = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.15,2.15),
      new THREE.MeshBasicMaterial({map:gloss,depthWrite:false,opacity:.196,transparent:true,blending:THREE.AdditiveBlending}),this.count);
    this.glow.frustumCulled=false;
    scene.add(this.glow);
  }
  update(r) {
    let n=0, ring=0;
    const c=r.course;
    const near=r.fall?Math.min(6,r.crash*14,r.fall.age*14)-1.2:-1.2;
    for(let i=r.first; i<c.objects.length; i++){
      const o=c.objects[i];
      if(o.s-r.s>145)break;
      if(o.s-r.s<near || (o.type!=='bolt' && o.type!=='hoop') || r.collected.has(o.key))continue;
      if(o.type==='bolt' && n<this.count){
        const t=r.time*4.5+o.key*.47,m=this.tmp;
        m.position.set(...point(c,o.x,o.s,o.h+Math.sin(t)*.104));
        m.rotation.set(-.3,.51*Math.sin(t),.03*Math.cos(t));
        m.updateMatrix();
        this.tokens.setMatrixAt(n,m.matrix);
        m.position.z-=.12; m.updateMatrix(); this.glow.setMatrixAt(n,m.matrix);
        n++;
      }
      if(o.type==='hoop' && ring<this.hoops.length){
        const m=this.hoops[ring++];
        m.position.set(...point(c,o.x,o.s,o.h));
        m.visible=true;
        m.scale.setScalar(o.radius/2.85);
        m.rotation.set(-.18,-Math.atan((c.center(o.s+2)-c.center(o.s-2))*.25), r.time*.83,'YXZ');
      }
    }
    for (;ring<this.hoops.length;ring++) this.hoops[ring].visible=false;
    this.tokens.count=this.glow.count=n;
    this.tokens.instanceMatrix.needsUpdate=this.glow.instanceMatrix.needsUpdate=true;
  }
}

// Bevel the churned edges in the track texture. Draw only one ribbon
// even when the rider is carving perpendicular to the fall line.
function trench() {
  return paint(96,96,(ctx,w,h)=>{
    const rand=rng(428);
    const gr=ctx.createLinearGradient(0,0,w,0);
    for(const [x,c] of [[0,'#fff0'],[.08,'#f6faffaa'],[.19,'#fff9'],[.24,'#56729b8a'],
      [.28,'#365079cd'],[.33,'#5975a17a'],[.66,'#58719855'],[.75,'#7a99b7aa'],
      [.79,'#fcfdffde'],[.84,'#e7f4ff6e'],[1,'#fff0']])gr.addColorStop(x,c);
    ctx.fillStyle=gr;
    ctx.fillRect(0,0,w,h);
    for(let i=0;i<480;i++) {
      const size=rand()*3;
      ctx.fillStyle=i%3?'#ffffffe0':'#7396c386';
      ctx.fillRect((i%2?.19:.8)*w+(rand()-.5)*23,h*rand(),size,1+size);
    }
  });
}

export class Spray {
  constructor(scene) {
    this.max=350;
    this.seed=rng(97);
    this.at=0;
    this.dust=[];
    this.tmp=new THREE.Object3D();
    // A soft, granular tuft shared by all the spray. One instanced draw
    // covers powder, ice crystals and the narrow streaks kicked off rails.
    const dust=paint(64,64,ctx=>{
      const random=rng(721);
      const falloff=ctx.createRadialGradient(32,32,1,32,32,31);
      falloff.addColorStop(0,'#ffffff97');
      falloff.addColorStop(.31,'#ffffff82');
      falloff.addColorStop(.7,'#ffffff21');
      falloff.addColorStop(1,'#ffffff00');
      ctx.fillStyle=falloff;ctx.fillRect(0,0,64,64);
      for(let i=0;i<23;i++){
        const a=random()*TAU,r=5+random()*15;
        const x=32+Math.sin(a)*r,y=32+Math.cos(a)*r;
        const tuft=ctx.createRadialGradient(x,y,1,x,y,3+random()*9);
        tuft.addColorStop(0,'#ffffffd0');
        tuft.addColorStop(1,'#fff0');
        ctx.fillStyle=tuft;
        ctx.fillRect(x-12,y-12,24,24);
      }
      for(let i=0;i<315;i++){
        const a=random()*TAU,r=random()*29;
        const size=.37+random()**2*1.52;
        ctx.fillStyle='rgba(255,255,255,'+(.12+random()*.7)+')';
        ctx.fillRect(32+Math.sin(a)*r,32+Math.cos(a)*r,size,size);
      }
    });
    this.puffs=new THREE.InstancedMesh(new THREE.PlaneGeometry(2,2),
      new THREE.MeshBasicMaterial({map:dust,transparent:true,depthWrite:false}),this.max);
    this.puffs.frustumCulled=false;
    this.puffs.renderOrder=2;
    scene.add(this.puffs);
    // Fade suspended powder as it expands, independently of the dense
    // grains and hot sparks in the same instanced draw.
    this.fade=new THREE.InstancedBufferAttribute(new Float32Array(this.max),1).setUsage(THREE.DynamicDrawUsage);
    this.puffs.geometry.setAttribute('fade',this.fade);
    this.impacts=new THREE.InstancedMesh(new THREE.PlaneGeometry(2,2),this.puffs.material.clone(),240);
    this.puffs.material.onBeforeCompile=shader=>{
      shader.vertexShader='attribute float fade; varying float density;\n'+shader.vertexShader.replace(
        '#include <begin_vertex>','#include <begin_vertex>\n density=fade;');
      shader.fragmentShader='varying float density;\n'+shader.fragmentShader.replace(
        '#include <map_fragment>','#include <map_fragment>\n diffuseColor.a*=density;');
    };
    this.impacts.frustumCulled=this.impacts.visible=false;
    this.impacts.renderOrder=2;
    scene.add(this.impacts);
    const ribbon=new THREE.BufferGeometry();
    this.trails = new Float32Array(6*3*108);
    ribbon.setAttribute('position',new THREE.BufferAttribute(this.trails,3).setUsage(THREE.DynamicDrawUsage));
    const uv=new Float32Array(6*2*108);
    for(let i=0;i<uv.length;i+=12)uv.set([0,0,1,0,0,1,0,1,1,0,1,1],i);
    ribbon.setAttribute('uv',new THREE.BufferAttribute(uv,2));
    this.track=new THREE.Mesh(ribbon,new THREE.MeshBasicMaterial({
      map:trench(),transparent:true,opacity:.56,side:THREE.DoubleSide,depthWrite:false
    }));
    this.track.material.forceSinglePass=true;
    this.track.frustumCulled=false;
    scene.add(this.track);
    this.last=null;
    this.pos=0; this.freq=0;
  }
  reset() {
    this.dust.length=0;this.at=0;this.freq=0;this.last=null;
    this.impacts.visible=false;
    this.trails.fill(0); this.track.geometry.attributes.position.needsUpdate=true;
  }
  rebase({city,x,s}) {
    // Keep even the last wall's spray and edge tracks on the same snow.
    const y=city.slope(s);
    for(const p of this.dust){p.x-=x;p.y-=y;p.z+=s}
    this.last=null;
    const a=this.trails;
    for(let i=0;i<a.length;i+=3){a[i]-=x;a[i+1]-=y;a[i+2]+=s}
    this.track.geometry.attributes.position.needsUpdate=true;
  }
  spray(r,amount,force,type='snow') {
    const random=this.seed;
    const pressure=r.pipe?r.turn:r.edge??r.turn;
    const side=-Math.sign(Math.abs(pressure)>.12?pressure:r.vx||1);
    const cr=r.course, x=cr.center(r.s)+r.x, y=cr.slope(r.s)+r.h, z=-r.s;
    const angle=r.pipe?.angle??Math.atan(r.across||0);
    const nx=-Math.sin(angle),ny=Math.cos(angle);
    for(let i=0;i<amount;i++){
      const edge=type==='edge',snow=type==='snow'||edge;
      const flake=snow&&random()<.52;
      const initial=snow?(flake?.012+random()*.048:.084+random()*.13)*force:.04+random()*.051;
      const life=(edge?.15:snow?.31:.48)+random()*(edge?.18:.29);
      const scatter=random()-.5;
      let obj=this.dust[this.at];
      if(!obj) this.dust[this.at]=obj={};
      const rail=type==='rail';
      const fy=snow?0:rail?.06:1.1;
      Object.assign(obj,{
        x:x+scatter*.5-r.turn*.48-.1,
        y:y+fy+.09+random()*.16,
        z:z+.32+random()*.43,
        dx:(scatter*7+(snow?side*Math.abs(pressure)*3.1:0))*force,
        dy:(.62+random()*(rail?2.62:4.1))*force, dz:-random()*2.6-(snow?r.speed*.12:0),
        rot:random()*6.2,life,left:life,initial,
        color:snow ? tint(cr.snow,cr.shade,random()*.75) : random()>.6?'#fffad0':type==='rush'?'#08edff':'#ffcb00',
        rail,edge,drift:snow&&!flake
      });
      if(edge){
        // Close to the board the snow retains downhill momentum.
        // Flick the denser grains out beyond the softer powder mist.
        const dir=Math.abs(pressure)>.08?side:Math.sign(scatter);
        obj.dx+=dir*(.9+random()*3.78)*force;
        obj.dz=-r.speed*(.42+random()*.33);
        obj.dx+=r.vx*.57;
        obj.dy=(.72+random()*(flake?4.9:2.9))*force;
        obj.color=tint('#fbfdff',cr.shade,random()*(flake?.4:.36));
      }
      if(angle){
        // Spray leaves the edge along the wall's normal as the board
        // rolls through vertical, including both sides of a lip landing.
        const lift=obj.y-y, sideways=scatter*.44;
        obj.x=x+nx*lift+ny*sideways;
        obj.y=y+ny*lift-nx*sideways;
        const outward=obj.dy, along=obj.dx;
        obj.dx=ny*along+nx*outward;
        obj.dy=ny*outward-nx*along;
      }
      this.at=(this.at+1)%this.max;
    }
  }
  // Evaluate each burst from its contact time. A backwards scrub and
  // a slow-motion replay produce exactly the same spray as the live hit.
  drawImpacts(r,camera,lowMotion) {
    const {impacts:mesh,tmp:m}=this,f=r.fall;
    mesh.visible=false;
    if(!f)return;
    let n=0;
    const hits=f.impacts;
    for(let k=hits.length-1;k>=0;k--) {
      const hit=hits[k],age=f.age-hit.time;
      if(age>.65)break;
      const random=rng(273+k*73),power=hit.power;
      const count=(36+68*power)*(lowMotion?.36:1);
      for(let i=0;i<count && n<mesh.instanceMatrix.count;i++){
        const spark=hit.rail && i%3!==0,flake=spark || i%4===0;
        const life=.24+random()*.4;
        const x=random()-.5,y=random(),z=random(),size=random(),turn=random()*TAU;
        if(age>life)continue;
        const force=.57+power*.82;
        m.position.set(x*(.45+age*force*11),
          .09+age*(.8+y*force*(flake?7:4)),-age*(1+z*10));
        m.position.applyQuaternion(hit.surface).add(hit.position);
        m.position.y-=GRAVITY*.5*age*age;
        m.quaternion.copy(camera.quaternion);
        m.rotateZ(turn+age*3);
        const scale=(1-age/life)*force*(flake?.038+size*.06:.1+size**2*.25+age*.45);
        m.scale.set(scale,spark?scale*4:scale,1);
        m.updateMatrix();
        mesh.setMatrixAt(n,m.matrix);
        if(spark)mColor.set(i%2?'#ffae21':'#fff7b3');
        else mColor.setRGB(.49+.51*size,.65+.35*size,1);
        mesh.setColorAt(n++,mColor);
      }
    }
    mesh.visible=n>0;
    mesh.count=n;
    mesh.instanceMatrix.needsUpdate=true;
    if(n)mesh.instanceColor.needsUpdate=true;
  }
  update(r,dt,lowMotion,camera) {
    const g=r.course;
    this.drawImpacts(r,camera,lowMotion);
    const contact=!r.air&&!r.rail&&!r.ramp && (!r.fall || !r.fall.stoppedAt && r.fall.centroid.y+r.fall.clearance<.5);
    const slide=r.skid||0;
    const cut=r.pipe?clamp(Math.abs(r.turn)+r.brake*.9+Math.abs(Math.sin(r.pipe.angle))*.35,0,1):
      clamp(Math.abs(r.edge)*.7+slide,0,1);
    const skid=r.fall?Math.min(120,15*r.boardSpeed):(66+cut*156)*clamp(r.speed/11,0,1);
    const grinding=r.rail && !r.grind.loft;
    this.freq+= dt*(grinding?67:contact?skid:r.rush?22:0)*(lowMotion?.48:1);
    if(this.freq>1){
      const kind=grinding?(r.grind.snow?'snow':'rail'):r.rush?'rush':'edge';
      this.spray(r,Math.floor(this.freq),grinding?.65:.79+cut*.79,kind);
      this.freq%=1;
    }
    const half=r.fall?.44:r.pipe?.206+.18*cut:.154+.05*cut+.34*slide;
    if (!contact) this.last=null;
    else if (!this.last || this.last.s<r.s-.24) {
      const pair={s:r.s};
      if(r.pipe) {
        const across=r.pipe.speed*r.pipe.direction, v=Math.hypot(across,r.speed)||1;
        const edge=offset=>{
          const {x,h,angle}=pipeProfile(r.pipe.q+offset*r.speed/v);
          return point(g,r.pipe.offset+x-.048*Math.sin(angle),r.s-offset*across/v,h+.048*Math.cos(angle));
        };
        pair.a=edge(-half);pair.b=edge(half);
      } else {
        // Cut the ribbon perpendicular to the path in world space.
        // On a skid the tail sweeps wider than the engaged edge.
        const bend=(g.center(r.s+1)-g.center(r.s-1))*.5;
        const across=r.vx+bend*r.speed;
        const inv=1/(Math.hypot(r.speed,across)||1);
        const edge=offset=>{
          const s=r.s-offset*across*inv;
          const x=r.x+offset*r.speed*inv+g.center(r.s)-g.center(s);
          return point(g,x,s,g.bank(x,s)+.045);
        };
        pair.a=edge(-half);pair.b=edge(half);
      }
      if(this.last) {
        this.trails.set([...this.last.a,...this.last.b,...pair.a,...pair.a,...this.last.b,...pair.b],this.pos);
        this.pos=(this.pos+18)%this.trails.length;
        this.track.geometry.attributes.position.needsUpdate=true;
      }
      this.last=pair;
    }
    let n=0;
    for(const obj of this.dust){
      if (obj.left<=0)continue;
      obj.left-=dt;
      obj.x+=dt*obj.dx; obj.y+=dt*obj.dy; obj.z+=dt*obj.dz;
      obj.dy-=GRAVITY*dt;
      if (obj.y < g.slope(-obj.z)-.12) { obj.left=0; continue; }
      const age=1-clamp(obj.left/obj.life,0,1);
      const opacity=obj.drift?(1-age)**2*(obj.edge?.54:.63):1-age*.66;
      if(opacity<.025)continue;
      this.fade.setX(n,opacity);
      const size=obj.initial*(obj.drift?1+age*1.87:1-age);
      const m=this.tmp;
      m.position.set(obj.x,obj.y,obj.z);
      if(camera)m.quaternion.copy(camera.quaternion);
      else m.quaternion.identity();
      m.rotateZ(obj.rot+obj.left*(obj.rail?.6:2.2));
      if(obj.rail)m.scale.set(size*.62,size*3.45,1);
      else m.scale.set(size,size,1);
      m.updateMatrix();
      this.puffs.setMatrixAt(n,m.matrix);
      this.puffs.setColorAt(n,Array.isArray(obj.color)?mColor.fromArray(obj.color):mColor.set(obj.color));
      n++;
    }
    this.fade.needsUpdate=true;
    this.puffs.count=n;
    this.puffs.instanceMatrix.needsUpdate=true;
    if(n)this.puffs.instanceColor.needsUpdate=true;
  }
}
const mColor=new THREE.Color();

export function contactShadow(scene) {
  const tex=paint(128,128,ctx=>{
    const gr=ctx.createRadialGradient(64,64,0,64,64,62);
    gr.addColorStop(0,'#fff');gr.addColorStop(.33,'#ffffffb5');gr.addColorStop(.76,'#ffffff2a');gr.addColorStop(1,'#fff0');
    ctx.fillStyle=gr;ctx.fillRect(0,0,128,128);
    ctx.filter='blur(5px)';
    ctx.fillStyle='#ffffffd8';
    ctx.beginPath();ctx.ellipse(64,64,11,45,0,0,TAU);ctx.fill();
  });
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.65,2.68),new THREE.MeshBasicMaterial({
    map:tex,transparent:true,opacity:.52,color:'#142c58',depthWrite:false,side:THREE.DoubleSide
  }));
  shadow.material.forceSinglePass=true;
  scene.add(shadow);
  return shadow;
}

// Paint the paths of both board tips. Sampling in world space also follows
// the deck when it leaves the rider's feet during a special.
export class TipTrails {
  constructor(scene) {
    this.verts=14;
    this.sides=[-1,1].map((side,i)=>{
      const geo=new THREE.BufferGeometry();
      const array=new Float32Array((this.verts-1)*18);
      const pos=new THREE.BufferAttribute(array,3).setUsage(THREE.DynamicDrawUsage);
      geo.setAttribute('position',pos);
      const mat=new THREE.MeshBasicMaterial({color:i?'#ffde29':'#27f9fb',opacity:.83,transparent:true,side:THREE.DoubleSide,depthWrite:false});
      const mesh=new THREE.Mesh(geo,mat);
      mesh.frustumCulled=false;
      scene.add(mesh);
      return {side,pos,array,mesh,mat,dots:[]};
    });
    this.clock=0;
  }
  reset() {
    for(const item of this.sides) {
      item.mesh.visible=false;
      item.dots.length=0;
    }
  }
  update(rider,r,dt,reduced) {
    const a=r.air;
    const loose=r.fall?.loose && r.fall.age<.85;
    const active=loose || r.rail?.stunt || a && (a.special || a.spin.duration || a.flip.duration || a.boosted);
    if (reduced || !active && !r.rush) { this.reset(); return; }
    this.clock+=dt;
    rider.deck.updateWorldMatrix(true,false);
    for (const {pos,array,mesh,mat,dots,side} of this.sides) {
      const p=new THREE.Vector3(side*.949,.12,0).applyMatrix4(rider.deck.matrixWorld);
      const old=dots.at(-1);
      if (!old || this.clock-old.t>.009) dots.push({p,t:this.clock});
      while(dots.length>this.verts || this.clock-dots[0].t>.163)dots.shift();
      mesh.visible=dots.length>=2;
      if(!mesh.visible)continue;
      mat.color.set(side<0?'#00eaff':a?.special?.color || '#ffbd0c');
      mat.opacity=.83*(loose?clamp((.85-r.fall.age)/.36,0,1):1);
      let index=0;
      for (let i=1;i<dots.length;i++) {
        const b=dots[i].p,prev=dots[i-1].p;
        const h=.065*(i-1)/dots.length;
        const h2=.065*i/dots.length;
        array.set([prev.x,prev.y+h,prev.z,b.x,b.y+h2,b.z,b.x,b.y-h2,b.z,
          b.x,b.y-h2,b.z,prev.x,prev.y-h,prev.z,prev.x,prev.y+h,prev.z],index);
        index+=18;
      }
      array.fill(0,index);
      pos.needsUpdate=true;
    }
  }
}
