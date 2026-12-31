import { FIXED } from './ride.js';
import { clamp } from './course.js';
import { rotationName, summary, grindParts } from './tricks.js';
import { failureText } from './landing.js';
import { snapshot } from './rewind.js';

// Record poses at the simulation rate so even a slow laptop can show every
// rotation later. The retained clips share their immutable samples.
// No video, audio, keystrokes or persistent storage are involved.
function sample(r) {
  const {course,s,x,h,vh,time,turn,squat,brake,tuck,edge,yaw,skid,along,across,rail,air:a}=r;
  const ramp=r.ramp?{...r.ramp}:null;
  const air=a && {
    t:a.t,gap:a.gap,signature:a.signature,hit:a.hit,remaining:a.remaining,line:a.line,landingGrade:a.landingGrade,landingCross:a.landingCross,
    hop:a.approach?.hop,railYaw:a.railYaw,kickTime:a.kickTime,grip:a.grip,gripPose:a.gripPose,
    spin:{...a.spin},flip:{...a.flip},
    special:a.special,specialTime:a.specialTime,specialLength:a.specialLength,
    boosted:a.boosted,transfer:a.transfer,alley:a.alley,combo:a.combo,move:a.move,entryPress:a.entryPress,edge:a.edge
  };
  const grind=r.grind && {...r.grind,moves:[...r.grind.moves],spin:{...r.grind.spin}};
  const pipe=r.pipe && {angle:r.pipe.angle,crouch:r.pipe.crouch,height:r.pipe.height,direction:r.pipe.direction,lane:r.pipe.lane};
  return {course,first:r.first,s,x,h,vh,time,turn,squat,brake,tuck,edge,yaw,skid,along,across,rail,air,grind,ramp,pipe,
    balance:r.balance && {angle:r.balance.angle,corrected:r.balance.corrected},
    preview:r.flow?.next,crash:r.crash,fall:r.fall};
}
export class Highlights {
  constructor() {
    this.start=[];
    this.flight=null;
    this.last=this.best=this.longest=null;
    this.remaining=0;
  }
  event(name,e) {
    if(name==='jump'||name==='stunt') {
      this.flight=this.start;
      this.start=[];
      this.remaining=0;
    } else if(name==='crash') {
      // Keep the deciding seconds, including the off-balance pose and
      // the tumble, without replacing the best successful trick.
      const frames=(this.flight||this.start).slice(-Math.round(1.85/FIXED));
      const last=frames.at(-1);
      if(last)this.last={frames,fall:e,wall:last.pipe?{side:last.pipe.direction,transfer:last.air?.transfer}:null};
      this.start=[];
      this.flight=null;
      this.remaining=0;
    } else if(name==='score' && e.moves && this.flight?.length) {
      this.last={frames:this.flight,...e};
      if(!this.best || this.last.pts>this.best.pts)this.best=this.last;
      this.flight=null;
      this.remaining=e.wall?85:34;
    }
  }
  playable(r) {
    if(!r.fall || !this.last?.fall)return this.last;
    // Pressing replay on impact should include the whole tumble. Finish
    // it on an isolated copy while the real run stays frozen in place.
    const copy=snapshot(r);
    copy.emit=()=>{};
    const frames=this.last.frames.slice();
    while(copy.fall) {
      copy.step(FIXED);
      if(copy.fall)frames.push(sample(copy));
    }
    return {...this.last,frames};
  }
  rememberFall(clip) {
    // Ending an endless run while the limbs are settling can finish a
    // clip without adding any more distance. Keep the complete version.
    if(!this.longest || clip.frames.at(-1).fall.distance>this.longest.frames.at(-1).fall.distance ||
      (clip.fall===this.longest.fall && clip.frames.length>this.longest.frames.length)){
      this.longest=clip;
    }
  }
  record(r) {
    if(r.crash) {
      if(this.last?.fall){
        this.last.frames.push(sample(r));
        if(this.longest!==this.last)this.rememberFall(this.last);
      }
      return;
    }
    if(r.finished && !this.remaining)return;
    const frame=sample(r);
    if((r.air || r.balance || r.rail?.bridge || r.rail?.stunt) && this.flight) {
      this.flight.push(frame);
    } else {
      this.flight=null;
      this.start.push(frame);
      // Keep the approach if a rail flows straight into an air trick.
      if(!r.rail && this.start.length>(r.pipe?100:28))this.start.shift();
      if(this.remaining>0) {
        this.last.frames.push(frame);
        this.remaining--;
      }
    }
  }
}

const $=id=>document.getElementById(id);
const angles=['Orbit','Side','Chase'];
const speeds=[.25,.5,1];
const speedNames=['¼×','½×','1×'];
const label=(element,text)=>{if(element.textContent!==text)element.textContent=text};

export class Replay {
  constructor(mountain,clip,best,exit,onImpact) {
    this.mountain=mountain;
    this.clip=clip;
    this.side=clip.stunt?.hand || (clip.wall?-clip.wall.side:clip.frames[0].x>0?-1:1);
    this.fallSide=clip.fall && clip.frames.at(-1).pipe?.direction;
    this.exit=exit;
    this.onImpact=onImpact;
    this.camera=mountain.settings.lowMotion?1:0;
    this.speed=1;
    this.time=0;
    this.duration=(clip.frames.length-1)*FIXED;
    this.scrub=$('timeline');
    this.scrub.max=clip.frames.length-1;
    this.scrub.oninput=()=>{
      this.pause();
      this.seek(this.scrub.valueAsNumber*FIXED);
    };
    const parts=$('filmParts');
    if(clip.fall){
      const {reason,rail,bonus}=clip.fall;
      $('filmName').textContent=rail?'Rail wipeout':'Wipeout';
      $('filmStats').textContent=failureText[reason]+(clip.fall.angle?'  ·  '+clip.fall.angle+'°':'');
      $('filmPoints').textContent=bonus?'−'+bonus.toLocaleString('en-US')+' bonus':'Combo broken';
      const fall=clip.frames.at(-1).fall;
      const time=fall?.stoppedAt?'  ·  '+fall.stoppedAt.toFixed(2)+' s to stop':'';
      parts.textContent=fall?Math.round(fall.distance)+' m tumble  ·  '+fall.contacts.length+
        (fall.contacts.length===1?' impact':' impacts')+time:'Rewind five seconds to try again';
    }else{
      const t=clip.wall?.transfer;
      const rails=clip.wall?.rail?.rails;
      $('filmName').textContent=clip.stunt?clip.stunt.name:clip.gap?clip.gap.name+' · '+clip.gap.width+' m':t?'Pipe '+(t.from+1)+' → '+(t.to+1)+' · '+(rails>1?rails+' rails':t.rail?t.rail.name:t.distance+' m'):best?'Best trick':'Last trick';
      $('filmPoints').textContent='+'+clip.pts.toLocaleString('en-US');
      parts.textContent=summary(clip.parts).join(' + ');
      $('filmStats').textContent=(clip.saved?'Saved '+clip.saved+'°  ·  ':'')+clip.moves+(clip.moves===1?' move':' moves')+'  ·  '+clip.time.toFixed(2)+' s air'+(clip.wall?'  ·  '+clip.wall.above.toFixed(1)+' m':'');
    }
    parts.classList.toggle('long',parts.textContent.length>130);
    parts.scrollTop=0;
    $('exitReplay').onclick=exit;
    $('replayPlay').onclick=()=>this.toggle();
    $('angle').onclick=()=>this.view();
    $('rate').onclick=()=>this.rate();
    this.mountain.beginReplay();
    this.buttons();
    this.seek(0);
    this.play();
    $('replayPlay').focus({preventScroll:true});
  }
  buttons() {
    const title=this.playing?'Pause replay':'Play replay';
    $('replayPlay').setAttribute('aria-label',title);
    $('replayPlay').innerHTML=`<svg><use href="#i-${this.playing?'pause':'play'}"/></svg>`;
    $('angleName').textContent=angles[this.camera];
    $('rate').textContent=speedNames[this.speed];
    $('rate').setAttribute('aria-label','Playback speed, '+speeds[this.speed]+' times');
  }
  seek(t) {
    this.time=clamp(t,0,this.duration);
    const i=Math.round(this.time/FIXED);
    this.scrub.value=i;
    this.scrub.style.setProperty('--progress',(this.time/this.duration*100)+'%');
    this.scrub.setAttribute('aria-valuetext',this.time.toFixed(2)+' seconds');
    const frame=this.clip.frames[i];
    const a=frame.air;
    let text=frame.grind?grindParts(frame.grind,true).join(' + ')||'Boardslide':'';
    if(frame.rail?.stunt)text=frame.rail.name+' · '+Math.floor(frame.grind.distance)+' m'+(text==='Boardslide'?'':' · '+text);
    if(frame.rail?.bridge)text=frame.rail.name+' · '+Math.floor(frame.grind.distance)+' m · '+text;
    if(a) {
      const rotations=rotationName(a,true);
      text=[rotations,a.gripPose>.26?a.grip:'',a.special?.name].filter(Boolean).join(' + ');
      if(a.hop)text=(text?text+' → ':'Hop to ')+a.transfer.rail.name;
      if(!text && a.transfer)text=a.transfer.steps===2?'Double transfer':'Transfer';
      if(!text)text=a.combo?'Landing':'Takeoff';
    }
    if(frame.balance)text=frame.balance.corrected?'Countersteer':'Skid';
    else if(this.clip.saved && !a && !frame.rail && this.time>this.clip.time)text='Saved!';
    if(frame.crash)text=frame.fall.loose && !frame.fall.stoppedAt?'Board off!':'Wipeout!';
    label($('filmMove'),text);
    label($('filmClock'),this.time.toFixed(2)+' s');
    this.mountain.renderReplay(frame,this.time/this.duration,this.camera,this.side,this.clip.wall?.transfer,this.clip.stunt,this.fallSide);
  }
  view() {
    this.camera=(this.camera+1)%angles.length;
    this.buttons();
    this.seek(this.time);
  }
  rate() {
    this.speed=(this.speed+1)%speeds.length;
    this.buttons();
  }
  play() {
    if(this.playing)return;
    if(this.time>=this.duration)this.time=0;
    this.playing=true;
    this.buttons();
    let then=performance.now();
    const loop=now=>{
      if(!this.playing)return;
      const t=this.time+clamp(now-then,0,100)*.001*speeds[this.speed];
      then=now;
      // Only forward playback triggers sound. Scrubbing and switching
      // angles can revisit the same frame many times without a thump.
      if(this.clip.fall){
        const fall=this.clip.frames.at(-1).fall;
        for(const hit of fall.impacts){
          const at=this.duration-fall.age+hit.time;
          if(this.time<at && t>=at)this.onImpact?.(hit,speeds[this.speed]);
        }
      }
      this.seek(t);
      if(t>=this.duration)this.pause();
      else this.raf=requestAnimationFrame(loop);
    };
    this.raf=requestAnimationFrame(loop);
  }
  pause() {
    this.playing=false;
    cancelAnimationFrame(this.raf);
    this.buttons();
  }
  toggle() {if(this.playing)this.pause();else this.play()}
  key(e) {
    const code=e.code;
    if(code==='Tab'||code==='Enter'||code==='NumpadEnter')return;
    e.preventDefault();
    if(code==='ArrowLeft'||code==='ArrowRight') {
      this.pause();this.seek(this.time+(code==='ArrowLeft'?-.075:.075));
      return;
    }
    if(e.repeat)return;
    if(code==='Escape'||code==='KeyY')this.exit();
    if(code==='Space'||code==='KeyP')this.toggle();
    if(code==='KeyC')this.view();
    if(code==='KeyS')this.rate();
    if(code==='Home'||code==='End'){
      this.pause();this.seek(code==='Home'?0:this.duration);
    }
  }
  close() {
    this.pause();
    for(const id of ['exitReplay','replayPlay','angle','rate'])$(id).onclick=null;
    this.scrub.oninput=null;
    this.mountain.endReplay();
  }
}
