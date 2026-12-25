import { trails, makeCourse, rankFor, rng } from './course.js';
import { Ride, FIXED } from './ride.js';
import { trickBook } from './guide.js';
import { specials, summary } from './tricks.js';
import { Highlights, Replay } from './replay.js';

const $ = id => document.getElementById(id);
const fmt = value => Math.round(value).toLocaleString('en-US');
const media = key => window.embeddedMedia?.[key] || 'media/' + key;
const icon = key => '<svg aria-hidden="true"><use href="#i-' + key + '"/></svg>';
const hasTouch = window.matchMedia('(pointer: coarse)').matches;
const origMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let settings = { sound:true, music:.32, effects:.72, hints:true, lowMotion:origMotion, quality:'Auto', trail:0, best:[], plays:0 };
try {
  const data = JSON.parse(localStorage.getItem('powder.rush.v1'));
  if (data && Array.isArray(data.best) && trails[data.trail]) Object.assign(settings,data);
} catch { /* Storage can be disabled when opening a downloaded copy. */ }
// Scores from the original three courses are still valid.
settings.best=trails.map((_,i)=>Number(settings.best[i]) || 0);
const freestyle=trails.findIndex(c=>c.id==='clouds');
let state='home', current=location.hash==='#big-air'?freestyle:settings.trail;
const save = () => { try { localStorage.setItem('powder.rush.v1', JSON.stringify(settings)); } catch {} };
function drawSelection() {
  const trail = trails[current];
  $('trailName').textContent = trail.name;
  $('trailIcon').innerHTML = '<use href="#i-' + trail.icon + '"/>';
  $('level').textContent = trail.level;
  $('length').textContent = Number(trail.length / 1000).toFixed(2).replace(/0$/,'') + ' km';
  $('best').textContent = fmt(settings.best[current]);
  $('app').dataset.trail = current;
}
function wind() {
  const rand = rng(782);
  for (let i=0;i<83;i++) {
    const p = document.createElement('i');
    const d = rand()**3;
    p.style.cssText = 'left:' + rand()*121 + '%;width:' + (2+5*d) + 'px;height:' + (2+3*d) +
      'px;--a:' + (.25 + rand()*.65) + ';animation-duration:'+(5+(1-d)*10+rand()*3)+'s;animation-delay:-'+(rand()*18)+'s';
    $('drift').append(p);
  }
}
wind();
drawSelection();

import { Mountain } from './world.js';
import { HUD } from './hud.js';
import { Sound } from './audio.js';
const sound=new Sound(settings,media('first-chair.mp3'));
const hud=new HUD(settings,hasTouch);
const held=new Set(), touchKeys=new Map(), keys={};
const panel=$('panel'), title=$('panelTitle'), body=$('panelBody');
const btn=(id,text,cls='primary',lead='')=>`<button id="${id}" class="slab ${cls}">${lead?icon(lead):''}${text}</button>`;
const kbd=k=>'<kbd>'+k+'</kbd>';
let mode='',guide,mountain,ride,highlights,replay,lastFrame=0,remaining=0,frameId,record,toastTimer;
const bindings={
  ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',
  Space:'jump',KeyZ:'spin',KeyJ:'spin',KeyX:'flip',KeyK:'flip',KeyC:'grab',KeyL:'grab',
  KeyV:'front',KeyI:'front',KeyB:'wild',KeyO:'wild'
};
specials.forEach(({id},i)=>{
  bindings['Digit'+(i+1)]=bindings['Numpad'+(i+1)]=id;
});
function setState(name) {
  state=name;
  $('app').dataset.state=name;
  $('home').hidden=!['home','loading'].includes(name);
  $('replay').hidden=name!=='replay';
  $('hud').hidden=!['playing','finishing'].includes(name);
  $('mountain').hidden=name==='home';
  $('pause').hidden=name!=='playing';
  $('toolbar').hidden=name!=='playing' && name!=='home';
  $('loading').hidden=name!=='loading';
}
function controls() {
  $('app').classList.toggle('reduced',!!settings.lowMotion);
  $('drift').hidden=settings.lowMotion;
  const text=settings.sound?'Mute sound':'Turn sound on';
  $('sound').setAttribute('aria-label',text);$('sound').title=text+' (M)';
  $('sound').innerHTML=icon(settings.sound?'sound':'mute');
  $('fullscreen').hidden=!document.fullscreenEnabled;
}
controls();

function changeTrail(dir) {
  current=settings.trail=(trails.length+current+dir)%trails.length;
  drawSelection();save();
  const b=$('trailInfo');
  b.classList.remove('switch');void b.offsetWidth;b.classList.add('switch');
  sound.play('ui');
}
function announce(text) {
  clearTimeout(toastTimer);
  $('toast').textContent=text;$('toast').hidden=false;
  toastTimer=setTimeout(()=>$('toast').hidden=true,2000);
}
function clearInput() {
  held.clear(); touchKeys.clear();
  for (const action in keys) keys[action]=false;
  if(ride) for (const action in ride.taps) ride.taps[action]=0;
  document.querySelectorAll('[data-hold]').forEach(b=>b.classList.remove('down'));
}
function closeGuide() {guide?.stop();guide=null}
function closePanel() { closeGuide();if(panel.open)panel.close(); mode=''; }
function menu(name,heading,html,actions,focusId) {
  closeGuide();
  mode=name;
  title.textContent=heading;
  body.innerHTML=html;
  panel.dataset.mode=name;
  $('close').hidden=name==='pause'||name==='results';
  for (const [id,action] of Object.entries(actions)) if(action)$(id).onclick=action;
  if(!panel.open) panel.showModal();
  if (focusId) $(focusId).focus({preventScroll:true});
  else $('close').focus({preventScroll:true});
  panel.scrollTop=0;
}
function goBack() {
  if(state==='paused') {
    if(mode==='pause') resume();
    else pauseMenu();
  } else if (state==='results') {
    if(mode==='results') goHome();
    else results();
  } else { closePanel(); $('play').focus({preventScroll:true}); }
}
function goHome() {
  cancelAnimationFrame(frameId);
  closePanel();clearInput();sound.run(false,true);
  drawSelection();setState('home');
  if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
}
function book() {
  if(state==='playing')pause();
  const home=state==='home';
  menu('book','Trick book',`
    <div id="bookTabs" role="group" aria-label="Trick type"></div>
    <div class="bookGrid">
      <div id="bookList" role="group" aria-label="Choose a trick"></div>
      <div class="demo">
        <div id="screen"><button id="bookMotion" class="round"></button><i id="previewTime"></i></div>
        <div aria-live="polite">
          <div class="caption"><h3 id="previewName"></h3><kbd id="previewKeys"></kbd></div>
          <p id="previewDesc"></p>
        </div>
      </div>
    </div>
    <div class="bookFoot">
      <p id="bookHint"></p>
      ${btn('bookPlay',home?'Ride Big Air':'Resume','primary',home?'bolt':'play')}
    </div>`,{bookPlay:home?()=>{changeTrail(freestyle-current);start()}:resume},'bookPlay');
  guide=trickBook(media,settings);
}
function how() {
  const row=(labels,what)=>`<div><span>${labels.map(kbd).join('')}</span>${what}</div>`;
  menu('help','How to play',`
    <p class="intro">You ride downhill automatically. Steer onto a ramp to take off or jump anywhere.</p>
    <div class="controls">
    <div><h3>On the snow</h3>
    ${row(['←','→'],'Carve')}
    ${row(['↑','↓'],'Tuck / brake')}
    ${row(['Space'],'Jump')}
    ${row(['T'],'Trick book')}</div>
    <div><h3>In the air</h3>
    ${row(['X','V'],'Backflip / frontflip')}
    ${row(['Z','C'],'Spin / grab')}
    ${row(['B'],'Wild tricks')}
    ${row(['Space'],'Air boost')}</div>
    </div>
    <div class="advice"><p>${icon('peak')}<span><b>Stack tricks.</b> Hold B to chain wild moves. Add a flip or a spin. Release, then press again on the next jump. Your board levels out to land.</span></p>
    <p>${icon('bolt')}<span><b>Build Rush.</b> Collect bolts, hit rings and mix up tricks for double points and a burst of speed. Try the same keys on rails.</span></p></div>
    <p class="aliases">WASD to ride &nbsp; · &nbsp; 1–8 for specials &nbsp; · &nbsp; Y to replay &nbsp; · &nbsp; Esc to pause &nbsp; · &nbsp; R to restart</p>
    <div class="helpButtons">${btn('helpBook','Trick book','light','book')}${btn('okHow',state==='home'?'Drop in':'Resume','primary','play')}</div>
  `,{okHow:state==='home'?start:resume,helpBook:book},'okHow');
}
function medalList(c,points) {
  return '<div class="medals">'+c.medals.map((target,i)=>`<span class="${points>=target?'achieved':''}">${icon('cup')}<strong>${fmt(target)}</strong>${points>=target?icon('check'):''}</span>`).join('')+'</div>';
}
function trailMenu() {
  const t=trails[current];
  const cards=trails.map((c,i)=>`<button class="choice ${i===current?'selected':''}" id="course${i}" aria-pressed="${i===current}">
   <img src="${media(c.id+'.webp')}" alt="">
   <span>${c.name}<small>${c.level} &nbsp; · &nbsp; ${c.length.toLocaleString('en-US')} m</small></span>
   ${i===current?icon('check'):''}</button>`).join('');
  menu('trails','Choose a trail',`<div class="courses">${cards}</div>
    <h3>Medal targets</h3>${medalList(t,settings.best[current])}
    ${btn('goTrail','Drop in','primary','play')}`,{goTrail:start},'goTrail');
  trails.forEach((c,i)=>$('course'+i).onclick=()=>{changeTrail(i-current);trailMenu()});
}
function options() {
  const check=(label,k)=>`<label class="setting">${label}<input type="checkbox" id="opt-${k}" ${settings[k]?'checked':''}></label>`;
  const volume=(label,k)=>`<label class="setting">${label}<input id="opt-${k}" type="range" min="0" max="100" value="${Math.round(settings[k]*100)}"></label>`;
  menu('options','Settings',`
    ${check('Sound','sound')}
    ${volume('Music','music')}
    ${volume('Riding sounds','effects')}
    ${check('Control hints','hints')}
    ${check('Reduce motion','lowMotion')}
    <label class="setting">Graphics<select id="quality">${['Auto','Low','High'].map(label=>'<option '+(settings.quality===label?'selected':'')+'>'+label+'</option>').join('')}</select></label>
    ${btn('saveOptions','Done')}
  `,{saveOptions:goBack},'saveOptions');
  for (const opt of ['sound','music','effects','hints','lowMotion']) {
    const el=$('opt-'+opt);
    el.oninput=()=>{
      const continuous=el.type==='range';
      settings[opt]=continuous?el.valueAsNumber/100:el.checked;
      if(continuous && settings[opt]>0) settings.sound=$('opt-sound').checked=true;
      sound.volume();controls();save();
    };
    if(opt==='effects')el.onchange=()=>sound.play('ui');
  }
  $('quality').onchange=()=>{settings.quality=$('quality').value;save();mountain?.resize()};
}
function watchReplay() {
  const best=state==='results';
  const clip=best?highlights.best:highlights.last;
  if(!clip){announce('Land a trick to watch the replay');return}
  const from=state;
  if(from==='playing') {
    cancelAnimationFrame(frameId);
    clearInput();
    sound.run(false);
  }
  closePanel();
  setState('replay');
  replay=new Replay(mountain,clip,best,()=>{
    replay.close();
    replay=null;
    setState(best?'results':'paused');
    mountain.render(ride,0);
    if(from==='playing')resume();
    else if(best)results();
    else pauseMenu();
  });
}
function pauseMenu() {
  menu('pause','Paused',`
  <p class="runInfo">${icon(ride.course.icon)} ${ride.course.name} <b>·</b> ${fmt(ride.score)} pts</p>
  <div class="menuButtons">
   ${btn('resume','Resume','primary','play')}
   ${highlights.last?btn('seeLast','Replay last trick','light','film'):''}
   <div>${btn('restart','Restart','dark','restart')}${btn('pauseBook','Trick book','dark','book')}</div>
   <div>${btn('pauseHelp','Controls','dark','keyboard')}${btn('pauseSettings','Settings','dark','gear')}</div>
  </div>
  <button class="textBtn" id="quit">Back to main menu</button>`,
  {resume,seeLast:highlights.last&&watchReplay,restart:start,pauseHelp:how,pauseBook:book,pauseSettings:options,quit:goHome},'resume');
}
function results() {
  const c=ride.course, st=ride.stats;
  const top=highlights.best;
  const topParts=summary(top?.parts||st.bestList).join(' + ');
  const rank=['Run complete','Bronze run','Silver run','Gold run'][rankFor(c,ride.score)];
  const tenths=Math.round(ride.time*10);
  const mm=Math.floor(tenths/600),sec=((tenths%600)/10).toFixed(1).padStart(4,'0');
  menu('results',rank,`
    <p class="runInfo">${icon(c.icon)} ${c.name} <b>·</b> ${mm}:${sec}</p>
    <div class="bigScore">${fmt(ride.score)}</div>
    <span class="newBest">${record?'New personal best!':'Best  '+fmt(settings.best[current])}</span>
    ${medalList(c,ride.score)}
    <div class="stats"><span><b>${st.tricks}</b>Tricks</span><span><b>${st.combo}</b>In one jump</span><span><b>${st.airTime.toFixed(1)}s</b>Air time</span><span><b>${st.best}×</b>Best chain</span></div>
    ${st.bestMove?'<p class="bestMove">Best move &nbsp; +'+fmt(top?.pts||st.bestMove)+'<b>'+topParts+'</b></p>':''}
    <div class="menuButtons">${btn('retry','Ride again','primary','restart')}
      <div>${highlights.best?btn('seeBest','Replay best','dark','film'):''}${btn('otherTrail','Next trail','dark','next')}</div>
    </div>
    <button id="homeResults" class="textBtn">Main menu</button>`,
    {retry:start,seeBest:highlights.best&&watchReplay,otherTrail:()=>{changeTrail(1);start()},homeResults:goHome},'retry');
}


function pause() {
  if(state!=='playing')return;
  cancelAnimationFrame(frameId);
  clearInput();setState('paused');sound.run(false);
  pauseMenu();
}
function resume() {
  if(state!=='paused')return;
  closePanel();clearInput();
  setState('playing');sound.run(true);
  if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
  lastFrame=performance.now();
  frameId=requestAnimationFrame(frame);
}
function event(name,detail) {
  highlights.event(name,detail);
  sound.play(name,detail);
  mountain.event(ride,name,detail);
  hud.event(ride,name,detail);
  if(name==='finish') {
    state='finishing';
    record=ride.score>settings.best[current];
    if(record) settings.best[current]=ride.score;
    settings.plays++;
    save();clearInput();
    $('toolbar').hidden=true;
    $('tip').hidden=true;
    hud.popup('Finish!',record?'New personal best':ride.course.name,fmt(ride.score));
  }
}
function frame(now) {
  if(state!=='playing' && state!=='finishing')return;
  // Preserve responsive physics at low refresh rates. Time spent in another
  // tab never advances the run.
  const elapsed=Math.max(0,(now-lastFrame)*.001);
  const dt=Math.min(.12,elapsed);
  lastFrame=now;
  remaining+=dt;
  while(remaining>=FIXED) {
    ride.step(FIXED,keys);
    highlights.record(ride);
    remaining-=FIXED;
  }
  mountain.render(ride,dt);
  sound.update(ride);
  if (state==='playing') {
    hud.update(ride,keys);
    mountain.performance(elapsed);
  } else if(ride.tail>=1.15) {
    setState('results');sound.run(false,true);results();return;
  }
  frameId=requestAnimationFrame(frame);
}
async function start() {
  if(state==='loading')return;
  cancelAnimationFrame(frameId);
  closePanel(); clearInput();
  if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
  sound.unlock();sound.run(false,true);sound.play('go');
  setState('loading');
  const c=makeCourse(current);
  $('mountain').style.setProperty('--sky',c.sky);
  highlights=new Highlights();
  ride=new Ride(c,event);
  hud.reset();
  try {
    await document.fonts.ready;
    if(!mountain) mountain=new Mountain($('world'),settings,media);
    await mountain.prepare(c);
    mountain.render(ride,.18);
  } catch(error) {
    console.error('Unable to start the run',error);
    goHome();
    menu('error','Lift stopped',`<p class="intro">The mountain couldn’t load. Check your connection and make sure your browser has hardware acceleration enabled.</p>${btn('tryAgain','Try again')}`,{tryAgain:start},'tryAgain');
    return;
  }
  setState('playing');
  hud.update(ride,keys);sound.run(true,true);
  remaining=0;
  lastFrame=performance.now();
  frameId=requestAnimationFrame(frame);
  if(document.hidden) pause();
}
function toggleSound() {
  settings.sound=!settings.sound;save();
  sound.volume();controls();
  sound.play('ui');
  if($('opt-sound'))$('opt-sound').checked=settings.sound;
}
async function fullScreen() {
  if(!document.fullscreenEnabled)return;
  try {
    if(document.fullscreenElement)await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {announce('Full screen is unavailable here.')}
}
document.addEventListener('fullscreenchange',()=>{
  const full=!!document.fullscreenElement;
  $('fullscreen').innerHTML=icon(full?'reduce':'full');
  const label=full?'Exit full screen':'Full screen';
  $('fullscreen').title=label+' (F)';
  $('fullscreen').setAttribute('aria-label',label);
});
function updateKey(action) {
  keys[action]=[...held].some(code=>bindings[code]===action) || [...touchKeys.values()].includes(action);
  document.querySelector('[data-hold="'+action+'"]')?.classList.toggle('down',keys[action]);
}
function press(code,e) {
  const action=bindings[code];
  if(action) {
    held.add(code);updateKey(action);
    if(!e.repeat) ride.press(action);
  }
}
document.addEventListener('pointerdown',()=>sound.unlock(),{capture:true});
document.addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
  const code=e.code;
  if(!e.repeat)sound.unlock();
  const enter=code==='Enter'||code==='NumpadEnter';
  if(code==='KeyM'){if(!e.repeat)toggleSound();return}
  if(code==='KeyF' && !panel.open){if(!e.repeat)fullScreen();return}
  if(replay){replay.key(e);return}
  if(code==='KeyY' && (state==='playing'||mode==='pause'||mode==='results')) {
    e.preventDefault();
    if(!e.repeat)watchReplay();
    return;
  }
  if(code==='KeyT' && (mode==='book'||mode==='pause'||mode==='help'||(!panel.open && ['home','playing'].includes(state)))) {
    e.preventDefault();
    if(!e.repeat){
      if(mode==='book')state==='paused'?resume():goBack();
      else book();
    }
    return;
  }
  if(panel.open) {
    if(guide && guide.key(code)){e.preventDefault();return}
    if(code==='Escape'){e.preventDefault();if(!e.repeat)goBack();return}
    if(e.repeat && (enter||code==='Space')){e.preventDefault();return}
    if(!e.repeat && mode==='trails' && ['ArrowLeft','ArrowRight'].includes(code)) {
      e.preventDefault();changeTrail(code==='ArrowLeft'?-1:1);trailMenu();
    } else if(!e.repeat && mode==='pause' && code==='KeyP') resume();
    else if(!e.repeat && ['pause','results'].includes(mode) && code==='KeyR')start();
    return;
  }
  if (state==='home') {
    if (e.repeat) return;
    if (enter||code==='Space') {
      if(e.target instanceof HTMLButtonElement && e.target.matches(':focus-visible'))return;
      e.preventDefault();start();
    } else if (code==='ArrowLeft'||code==='ArrowRight') {e.preventDefault();changeTrail(code==='ArrowLeft'?-1:1);document.activeElement.blur()}
    else if (code==='KeyH') how();
  } else if(state==='playing') {
    if (code==='Escape'||code==='KeyP') {e.preventDefault();if(!e.repeat)pause();return}
    if (code==='KeyR'){if(!e.repeat)start();return}
    if(bindings[code]){e.preventDefault();if(!e.repeat)press(code,e)}
  }
});
document.addEventListener('keyup',e=>{
  held.delete(e.code);if(bindings[e.code])updateKey(bindings[e.code]);
});
for(const b of document.querySelectorAll('[data-hold]')) {
  b.addEventListener('pointerdown',e=>{
    if(state!=='playing')return;
    e.preventDefault();b.setPointerCapture(e.pointerId);
    const action=b.dataset.hold;
    touchKeys.set(e.pointerId,action);
    updateKey(action);ride.press(action);
  });
  const release=e=>{touchKeys.delete(e.pointerId);updateKey(b.dataset.hold)};
  b.addEventListener('pointerup',release);
  b.addEventListener('pointercancel',release);
  b.addEventListener('lostpointercapture',release);
  b.oncontextmenu=e=>e.preventDefault();
}
for (const [id,action] of Object.entries({
    play:start,help:how,guide:book,previous:()=>changeTrail(-1),next:()=>changeTrail(1),trailInfo:trailMenu,
    settings:options,fullscreen:fullScreen,sound:toggleSound,close:goBack,pause
  })) $(id).onclick=action;
document.addEventListener('click',e=>{
  if(e.target.closest('button:not(#play,#sound,#previous,#next)'))sound.play('ui');
  if(e.detail && e.target.closest('button:focus'))e.target.closest('button').blur();
});
panel.addEventListener('cancel',e=>{e.preventDefault();goBack()});
panel.addEventListener('click',e=>{if (e.target===panel && !['pause','results'].includes(mode))goBack()});
window.addEventListener('blur',()=>{clearInput();replay?.pause();if(state==='playing')pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearInput();replay?.pause();pause()}});
window.addEventListener('resize',()=>{
  mountain?.resize();
  if(replay)replay.seek(replay.time);
  if(mountain && ride && (state==='paused'||state==='results'))mountain.render(ride,0);
});

