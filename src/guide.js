import * as THREE from 'three';
import { TAU, clamp, ease } from './course.js';
import { Ride } from './ride.js';
import { specials, specialMap, takeoff, grindState } from './tricks.js';
import { SoftwareRenderer } from './software.js';
import { Rider } from './rider.js';

const proTips={
  Spin:'Tap Z for one full turn. Steer left to spin the other way.',
  Backflip:'Tap X to flip backwards. Tap again after one turn for a double.',
  Frontflip:'Tap V for each frontflip. Leave enough airtime to finish.',
  Cork:'Tap both together. Wait for the rotation to finish before repeating.',
  'Orbit spin':'Spin while the board circles you. Finish before starting another special.',
  'Rail 360':'Tap Z for one rotation on the rail. You can finish it on the way out.'
};
const basic=[
  ['Spin','Z','Hold for more rotations. Steer left to spin the other way.',{spin:1}],
  ['Backflip','X','Tuck and flip backwards. Hold X for doubles and triples.',{flip:1}],
  ['Frontflip','V','Tip over the nose. Hold V to keep flipping forward.',{flip:-1}],
  ['Indy','C','Reach between your boots. Hold the grab for more points.',{grab:'Indy'}],
  ['Tail grab','← C','Steer left and reach back for the tail.',{grab:'Tail grab'}],
  ['Nose grab','→ C','Steer right and reach for the nose of the board.',{grab:'Nose grab'}],
  ['Melon','↑ C','Tuck and use your front hand to grab the heel edge.',{grab:'Melon'}],
  ['Stalefish','↓ C','Brake and grab the heel edge with your back hand.',{grab:'Stalefish'}]
];
const wild=specials.map((v,i)=>[v.name,String(i+1),v.hint,{special:v.id}]);
const combos=[
  ['Cork','Z X','Spin and backflip together. Hold both to add more turns.',{spin:1,flip:1}],
  ['Misty','Z V','Combine a spin and a frontflip to pitch forward off axis.',{spin:1,flip:-1}],
  ['Rodeo','← Z X','Steer left, spin and backflip together for a reverse cork.',{spin:-1,flip:1}],
  ['McTwist','← Z V','Steer left and mix a reverse spin with a frontflip.',{spin:-1,flip:-1}],
  ['Rewind flip','X → V','Tap X, then tap V in the same jump to reverse your rotation.',{rewind:true}],
  ['Grabbed cork','Z X C','Hold a grab during a cork. Change direction to switch grabs.',{spin:1,flip:1,grab:'Indy'}],
  ['Orbit spin','Z 4','Spin while your board circles you. Tap another number to queue a move.',{spin:1,special:'orbit'}],
  ['Vortex misty','Z V 8','Stack a forward flip, a spin and a vortex. Tap Space in the air to go higher.',{spin:1,flip:-1,special:'vortex'}]
];
const rails=[
  ['Boardslide','Auto','Ride straight onto the rail. The board turns sideways and lines up for you.',{}],
  ['Rail 360','Z','Spin a full turn without leaving the rail. Hold for a second rotation.',{spin:1}],
  ['Tail press','X','Balance on the tail and lift the nose. Hold X to flip as you leave.',{press:1}],
  ['Nose press','V','Shift your weight forward to press the nose. Try switching to X halfway.',{press:-1}],
  ['Grab slide','C','Crouch low to grab the edge of your board while sliding.',{grab:'Indy'}],
  ['Handplant','B','Kick up onto your hands. Pop off early to finish the move in the air.',{special:'hand'}],
  ['Inverted 360','Z B','Spin while upside down on a rail. The rotation carries into your jump.',{special:'hand',spin:1}],
  ['Press to flip','X Space','Hold a tail press and tap Space to pop into a backflip.',{press:1,pop:true}]
];
const standardGroups=[
  ['Basics',basic,'Tap once or hold to repeat. Your board levels out to land.'],
  ['Wild',wild,'Hold B to chain wild tricks or tap the numbers in any order.'],
  ['Combos',combos,'Mix moves on one jump. Tap Space in the air for a second boost.'],
  ['Rails',rails,'Steer onto a rail to slide. Use Space to launch and finish your combo in the air.']
];
const cityGroups=[...standardGroups.slice(0,3),['Rails',[
  ['Gap grind','G','Tap G on the wall to catch the lit rail. Ride off for a backflip into the next pipe.',{gap:true,pop:true}],
  ['Rail hop','G','Tap G on a rail to flip onto the pink line. Aim with ← or →. A gold hop clears an extra crossing.',{gap:true,hop:true,pop:true}],
  ...rails.slice(1,3),...rails.slice(4,-1),
  ['Nose to flip','V Space','Press V on the rail, then hit Space on gold to launch a frontflip.',{gap:true,press:-1,pop:true,flip:-1}]
],'Holding G? Tap Space to hop. Release G and tap Space to drop into the next pipe.']];
const flat={center:()=>0,slope:()=>0,bank:()=>0};
const box={s:-5,len:10,curve:false};
function demoRail(gap=false,pink=false) {
  const rail=new THREE.Group();
  function beam(color,w,height,y,x=0,length=6.5,z=0) {
    const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,height,length),new THREE.MeshBasicMaterial({color}));
    mesh.position.set(x,y,z);
    rail.add(mesh);
  }
  beam(pink?'#bb1b81':gap?'#15617d':'#6639d8',1.26,.35,-.24);
  beam('#091832',1.28,.1,-.05);
  for(const side of [-1,1])beam(pink?'#ff69cb':gap?'#47ffdb':'#ffe31e',.14,.021,.004,side*.57);
  if(gap&&!pink)beam('#ffd610',1.29,.18,-.07,0,1.82,-2.34);
  return rail;
}
const turn=u=>TAU*(u*.55+ease(u)*.45);

// Reuse the game skeleton, board animations and lighting, with a camera
// facing the rider. Sampling by phase also lets the player freeze a pose.
class Preview {
  constructor(media) {
    this.canvas=document.createElement('canvas');
    this.canvas.setAttribute('aria-hidden','true');
    this.draw=new SoftwareRenderer(this.canvas);
    this.draw.setSize(560,346);
    this.scene=new THREE.Scene();
    this.scene.fog=new THREE.Fog('#b5ddf8',32,120);
    const sun=new THREE.DirectionalLight(0xffffff,1);
    sun.position.set(5,8,-4);
    this.scene.add(sun);
    this.sky=new Image();
    this.sky.src=media('clouds.webp');
    const map=new THREE.Texture(this.sky);
    map.repeat.set(.69,.93);
    map.offset.set(.14,.055);
    this.scene.background=map;
    this.camera=new THREE.PerspectiveCamera(36,560/346,.05,28);
    this.camera.position.set(.5,1.22,-4.91);
    this.camera.lookAt(0,.81,0);
    this.rider=new Rider(this.scene);
    new THREE.TextureLoader().load(media('shell.webp'),map=>{
      map.colorSpace=THREE.SRGBColorSpace;
      this.rider.dress(map);
      this.refresh?.();
    });
    this.ride=new Ride(flat);
    this.flight=takeoff('xl',false);
    this.grind=grindState();
    this.rail=demoRail();
    this.gap=demoRail(true);
    this.target=demoRail(true,true);
    this.scene.add(this.rail,this.gap,this.target);
  }
  render(pose,t,rails) {
    if(!this.sky.naturalWidth) return;
    let u=clamp((t-.105)/.79,0,1);
    // Show the catch, the gold kicker and the exit in a single loop.
    const lead=pose.hop?0:pose.gap?.21:0;
    const exit=pose.hop?.23:pose.gap?.55:.29;
    const catchAt=pose.hop?.77:1;
    const approach=u<lead;
    const pop=!!pose.pop && u>exit && (u<catchAt || !pose.hop);
    const rail=rails && !pop && !approach;
    const r=this.ride;
    r.rail=rail?box:null;
    r.grind=rail?this.grind:null;
    r.air=rail?null:this.flight;
    this.rider.slide=rail?1:0;
    this.rider.rise=rail?0:1;
    this.rail.visible=rails && !pose.gap;
    this.gap.visible=!!pose.gap;
    this.target.visible=!!pose.hop;
    this.gap.position.set(0,0,0);
    this.gap.rotation.y=0;
    if(pose.hop) {
      // Two diagonal beams slide under the rider in the camera's frame.
      const across=ease(clamp((u-exit)/(catchAt-exit),0,1));
      const z=(u-.5)*7.4;
      this.gap.rotation.y=.42;
      this.target.rotation.y=-.42;
      this.gap.position.set(Math.tan(.42)*(z+3.8)-across*3.4,0,z+3.8);
      this.target.position.set(-Math.tan(.42)*(z-3.8)+(1-across)*3.4,0,z-3.8);
    } else if(pose.gap)this.gap.position.z=6.5*((u-lead)/(exit-lead)-.5);
    if(approach)u/=lead;
    else if(pop)u=(u-exit)/(catchAt-exit);
    else if(pose.gap)u=clamp((u-lead)/(exit-lead),0,1);
    this.rail.position.z=pop?6.9*u:0;
    r.h=(approach||pop)?Math.sin(u*Math.PI)*(pose.gap?1:.7):0;
    this.camera.position.set(pose.gap?3.65:rails?1.92:.5,(rails?1.72:1.22)+r.h,pose.gap?-3.86:-4.91);
    this.camera.lookAt(0,(rails?.75:.81)+r.h,0);
    const a=rail?r.grind:r.air;
    if(rail)a.press=(pose.press||0)*ease(Math.min(1,u*(pose.pop?6:4),pose.pop?1:(1-u)*4));
    else a.entryPress=pop?pose.press||0:0;
    const f=pose.rewind ? (u<.5?turn(u*2):-turn(u*2-1)) : (pose.flip||0)*turn(u);
    a.spin.angle=(pose.spin||0)*turn(u);
    a.spin.duration=pose.spin?1:0;
    if(!rail) {
      a.flip.angle=approach?0:pop?(pose.flip||1)*turn(u):f;
      a.flip.duration=a.flip.angle?1:0;
    }
    a.grip=pose.grab;
    a.gripPose=pose.grab?ease(Math.min(1,u*4,(1-u)*4)):0;
    a.special=specialMap[pose.special];
    a.specialTime=u;
    a.specialLength=1;
    a.t=pop?u:t*TAU/4;
    r.time=t*TAU/4;
    this.rider.update(this.ride,1/30);
    this.rider.reflect(this.scene.background);
    this.draw.render(this.scene,this.camera);
  }
}
let preview;
export function trickBook(media,settings,city=false) {
  const groups=city?cityGroups:standardGroups;
  preview??=new Preview(media);
  const el=id=>document.getElementById(id);
  const tabs=el('bookTabs'), list=el('bookList');
  const screen=el('screen');
  const toggle=el('bookMotion');
  const bar=el('previewTime');
  screen.prepend(preview.canvas);
  let group=1,index=0,phase,previous,raf;
  let playing=!settings.lowMotion;
  function render() {
    preview.render(groups[group][1][index][3],phase,group===3);
    bar.style.transform='scaleX('+phase+')';
  }
  function frame(now) {
    if(playing && now-previous>=1000/40) {
      phase=(phase+Math.min(now-previous,100)/(group===2||group===3?2640:2150))%1;
      previous=now;
      render();
    }
    if(playing)raf=requestAnimationFrame(frame);
  }
  function select(n) {
    index=n;
    const [name,keys,hint]=groups[group][1][index];
    el('previewName').textContent=name;
    el('previewKeys').textContent=keys;
    el('previewDesc').textContent=settings.difficulty==='pro' && proTips[name] || hint;
    [...list.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
    phase=playing?0:.45;
    previous=performance.now();
    render();
  }
  function change(n,i=0) {
    group=n;
    const [,moves,hint]=groups[group];
    [...tabs.children].forEach((b,k)=>b.setAttribute('aria-pressed',n===k));
    el('bookHint').textContent=settings.difficulty==='pro'?
      'Tap once per move. Finish, release, then land on green. A boost can save a late trick.':
      settings.difficulty==='sport' && n===0?'Hold to repeat. Release before landing. Gold earns 25% extra.':hint;
    list.innerHTML=moves.map(([name,key])=>`<button><span>${name}</span><kbd>${key}</kbd></button>`).join('');
    [...list.children].forEach((b,j)=>b.onclick=()=>select(j));
    select(i);
  }
  function motion() {
    toggle.setAttribute('aria-label',playing?'Pause demo':'Play demo');
    toggle.innerHTML=`<svg><use href="#i-${playing?'pause':'play'}"/></svg>`;
    cancelAnimationFrame(raf);
    previous=performance.now();
    if(playing)raf=requestAnimationFrame(frame);
  }
  toggle.onclick=()=>{playing=!playing;motion()};
  tabs.innerHTML=groups.map(([name])=>'<button>'+name+'</button>').join('');
  [...tabs.children].forEach((b,i)=>b.onclick=()=>change(i));
  preview.refresh=preview.sky.onload=render;
  if(city)change(3);
  else change(1,3);
  motion();
  return {
    stop(){cancelAnimationFrame(raf);preview.refresh=preview.sky.onload=null},
    key(code) {
      const num=Number(code.match(/^(?:Digit|Numpad)([1-8])$/)?.[1]);
      const base=['KeyZ','KeyX','KeyV','KeyC'].indexOf(code);
      if(city && code==='KeyG')change(3);
      else if(num)change(1,num-1);
      else if(base!==-1)change(0,base);
      else if(code==='KeyB')change(1,group===1?(index+1)%8:3);
      else if(code==='ArrowDown'||code==='ArrowUp')select((index+(code==='ArrowDown'?1:7))%8);
      else if(code==='ArrowLeft'||code==='ArrowRight')change((group+(code==='ArrowRight'?1:groups.length-1))%groups.length);
      else return false;
      return true;
    }
  };
}
