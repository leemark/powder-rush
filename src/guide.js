import * as THREE from 'three';
import { TAU, clamp, ease } from './course.js';
import { Ride } from './ride.js';
import { specials, specialMap, takeoff } from './tricks.js';
import { SoftwareRenderer } from './software.js';
import { Rider } from './rider.js';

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
const groups=[
  ['Basics',basic,'Tap once or hold to repeat. Your board levels out to land.'],
  ['Wild',wild,'Hold B to chain wild tricks or tap the numbers in any order.'],
  ['Combos',combos,'Mix moves on one jump. Tap Space in the air for a second boost.']
];
const flat={center:()=>0,slope:()=>0,bank:()=>0};
const turn=u=>TAU*(u*.55+ease(u)*.45);

// Reuse the game skeleton, board animations and lighting, with a camera
// facing the rider. Sampling by phase also lets the player freeze a pose.
class Preview {
  constructor(url) {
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
    this.sky.src=url;
    const map=new THREE.Texture(this.sky);
    map.repeat.set(.69,.93);
    map.offset.set(.14,.055);
    this.scene.background=map;
    this.camera=new THREE.PerspectiveCamera(36,560/346,.05,28);
    this.camera.position.set(.5,1.22,-4.91);
    this.camera.lookAt(0,.81,0);
    this.rider=new Rider(this.scene);
    this.ride=new Ride(flat);
    this.ride.air=takeoff('xl',false);
    this.rider.rise=1;
  }
  render(pose,t) {
    if(!this.sky.naturalWidth) return;
    const u=clamp((t-.105)/.79,0,1);
    const a=this.ride.air;
    const f=pose.rewind ? (u<.5?turn(u*2):-turn(u*2-1)) : (pose.flip||0)*turn(u);
    a.spin.angle=(pose.spin||0)*turn(u);
    a.spin.duration=pose.spin?1:0;
    a.flip.angle=f;
    a.flip.duration=f?1:0;
    a.grip=pose.grab;
    a.gripPose=pose.grab?ease(Math.min(1,u*4,(1-u)*4)):0;
    a.special=specialMap[pose.special];
    a.specialTime=u;
    a.specialLength=1;
    a.t=this.ride.time=t*TAU/4;
    this.rider.update(this.ride,1/30);
    this.draw.render(this.scene,this.camera);
  }
}
let preview;
export function trickBook(media,settings) {
  preview??=new Preview(media('clouds.webp'));
  const el=id=>document.getElementById(id);
  const tabs=el('bookTabs'), list=el('bookList');
  const screen=el('screen');
  const toggle=el('bookMotion');
  const bar=el('previewTime');
  screen.prepend(preview.canvas);
  let group=1,index=0,phase,previous,raf;
  let playing=!settings.lowMotion;
  function render() {
    preview.render(groups[group][1][index][3],phase);
    bar.style.transform='scaleX('+phase+')';
  }
  function frame(now) {
    if(playing && now-previous>=1000/40) {
      phase=(phase+Math.min(now-previous,100)/(group===2?2640:2150))%1;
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
    el('previewDesc').textContent=hint;
    [...list.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
    phase=playing?0:.45;
    previous=performance.now();
    render();
  }
  function change(n,i=0) {
    group=n;
    const [,moves,hint]=groups[group];
    [...tabs.children].forEach((b,k)=>b.setAttribute('aria-pressed',n===k));
    el('bookHint').textContent=hint;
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
  preview.sky.onload=render;
  change(1,3);
  motion();
  return {
    stop(){cancelAnimationFrame(raf);preview.sky.onload=null},
    key(code) {
      const num=Number(code.match(/^(?:Digit|Numpad)([1-8])$/)?.[1]);
      const base=['KeyZ','KeyX','KeyV','KeyC'].indexOf(code);
      if(num)change(1,num-1);
      else if(base!==-1)change(0,base);
      else if(code==='KeyB')change(1,group===1?(index+1)%8:3);
      else if(code==='ArrowDown'||code==='ArrowUp')select((index+(code==='ArrowDown'?1:7))%8);
      else if(code==='ArrowLeft'||code==='ArrowRight')change((group+(code==='ArrowRight'?1:2))%3);
      else return false;
      return true;
    }
  };
}
