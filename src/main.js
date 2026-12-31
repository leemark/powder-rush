import { trails, makeCourse, rankFor, rng } from './course.js';
import { ROUTES } from './mega.js';
import { BONUS_POINTS } from './obstacles.js';
import { regions, jumps, regionId } from './regions.js';
import { JACKPOT, LAST_ROUND } from './double.js';
import { Ride, FIXED } from './ride.js';
import { trickBook } from './guide.js';
import { specials, summary } from './tricks.js';
import { Rewind } from './rewind.js';
import { Highlights, Replay } from './replay.js';
import { levels } from './landing.js';
import { Tilt, ranges } from './tilt.js';

const $ = id => document.getElementById(id);
const fmt = value => Math.round(value).toLocaleString('en-US');
const media = key => window.embeddedMedia?.[key] || 'media/' + key;
const icon = key => '<svg aria-hidden="true"><use href="#i-' + key + '"/></svg>';
const hasTouch = window.matchMedia('(pointer: coarse)').matches;
const origMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let settings = { sound:true, music:.32, effects:.72, hints:true, lowMotion:origMotion, quality:'Auto', trail:0, best:[], endlessBest:0, cityBest:0, megaBest:0, megaCombo:0, plays:0 };
try {
  const data = JSON.parse(localStorage.getItem('powder.rush.v1'));
  if (data && Array.isArray(data.best) && trails[data.trail]) Object.assign(settings,data);
} catch { /* Storage can be disabled when opening a downloaded copy. */ }
// The original score slots still belong to the assisted game. Sport and
// Pro each have a full set of trail, endless and longest-combo records.
function loadScores(data) {
  const scores={best:trails.map((_,i)=>Number(data?.best?.[i])||0)};
  for(const key of ['endlessBest','cityBest','megaBest','megaCombo'])scores[key]=Number(data?.[key])||0;
  return scores;
}
Object.assign(settings,loadScores(settings));
settings.records={sport:loadScores(settings.records?.sport),pro:loadScores(settings.records?.pro)};
if(!levels.includes(settings.difficulty))settings.difficulty='sport';
const scores=()=>settings.difficulty==='chill'?settings:settings.records[settings.difficulty];
const levelName=level=>level[0].toUpperCase()+level.slice(1);
const rules={
  chill:'Assisted landings',
  sport:'Release tricks before landing',
  pro:hasTouch?'Release tricks, tap Land on green':'Release tricks, tap ↓ on green'
};
const instructions={
  chill:'Tricks land automatically. You can still catch an edge or hit an obstacle.',
  sport:'Let go of all trick buttons before touchdown. Release in the gold zone for a 25% bonus.',
  pro:'Tap once per rotation and let it finish. Release tricks, then '+(hasTouch?'tap Land':'tap ↓ or S')+' on green. Your first tap counts.'
};
const freestyle=trails.findIndex(c=>c.id==='clouds');
const halfpipe=trails.findIndex(c=>c.id==='halfpipe');
const city=trails.findIndex(c=>c.id==='pipe-city');
const mega=trails.findIndex(c=>c.id==='mega-park');
const endlessKey=index=>index===mega?'megaBest':index===city?'cityBest':'endlessBest';
const regionLink=()=>regions.findIndex(r=>'#mega-endless/'+regionId(r)===location.hash);
const pickerLink=()=>location.hash==='#mega-endless/regions';
const linkedRegion=regionLink();
let startRegion=Math.max(0,linkedRegion);
const endlessHash=pickerLink() || linkedRegion>=0 || ['#mega-endless','#endless-mega-park','#mega-park-endless'].includes(location.hash);
let endlessMega=endlessHash || (!location.hash && settings.trail===mega && !!settings.endlessMega);
const linkedTrail=trails.findIndex(t=>'#'+t.name.toLowerCase().replaceAll(' ','-')===location.hash);
let state='home',current=endlessMega?mega:linkedTrail<0?settings.trail:linkedTrail;
const lengthText=c=>c.pipe?c.walls+' walls':c.length.toLocaleString('en-US')+' m';
const save = () => { try { localStorage.setItem('powder.rush.v1', JSON.stringify(settings)); } catch {} };
function drawSelection() {
  const trail = trails[current];
  const stats=scores();
  for(const [i,level] of levels.entries()){
    $(level).setAttribute('aria-pressed',level===settings.difficulty);
    $(level).title=levelName(level)+' ('+(i+1)+') · '+instructions[level];
  }
  $('app').dataset.level=settings.difficulty;
  $('rule').textContent=rules[settings.difficulty];
  $('modeLabel').textContent=levelName(settings.difficulty);
  $('trailName').textContent = endlessMega?'Endless Mega Park':trail.name;
  $('app').classList.toggle('endlessMega',endlessMega);
  $('trailIcon').innerHTML = '<use href="#i-' + (endlessMega?'infinity':trail.icon) + '"/>';
  $('chooseRegion').hidden=current!==mega;
  $('level').textContent = endlessMega && startRegion?'Start':endlessMega?(stats.megaCombo?'Best combo':'5 pipes'):trail.level;
  for(const [id,index] of [['quickPipe',halfpipe],['quickCity',city]]) {
    const selected=index===current;
    const course=trails[index];
    const shortcut=$(id);
    shortcut.innerHTML=selected?icon('infinity')+'Endless':icon(course.icon)+course.name;
    shortcut.title=selected?'Endless '+course.name+' · Best '+fmt(stats[endlessKey(index)]):
      index===city?'Grind or jump between five giant halfpipes':'Ride the 18-wall halfpipe';
    shortcut.setAttribute('aria-label',selected?'Endless '+course.name:'Ride '+course.name);
  }
  const comboBest=stats.megaCombo?fmt(stats.megaCombo):regions.length+' regions';
  $('length').textContent = endlessMega?(startRegion?regions[startRegion].name:comboBest):trail.pipe ? lengthText(trail) : Number(trail.length / 1000).toFixed(2).replace(/0$/,'') + ' km';
  $('best').textContent = fmt(endlessMega?stats.megaBest:stats.best[current]);
  $('best').classList.toggle('long',$('best').textContent.length>9);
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
const tilt=hasTouch?new Tilt(tiltState,previewTilt,settings.sensitivity):null;
const trim=$('trim');
let lastLean=0,tiltFromRun=false;
let tryTiltOnDrop=!!tilt && settings.tilt!==false;
if(tilt){
  $('tilt').hidden=false;
  $('tilt').onclick=tiltMenu;
  let centerTimer;
  trim.onclick=()=>{
    if(state!=='playing' || !tilt.recenter())return;
    clearTimeout(centerTimer);
    trim.firstElementChild.textContent='Centered';
    centerTimer=setTimeout(()=>trim.firstElementChild.textContent='Center',900);
  };
}
const held=new Set(), touchKeys=new Map(), keys={};
const panel=$('panel'), title=$('panelTitle'), body=$('panelBody');
const btn=(id,text,cls='primary',lead='')=>`<button id="${id}" class="slab ${cls}">${lead?icon(lead):''}${text}</button>`;
const kbd=k=>'<kbd>'+k+'</kbd>';
let mode='',guide,mountain,ride,highlights,replay,historyBuffer,lastFrame=0,remaining=0,frameId,record,toastTimer;
// Once the menu is visible, use idle time to fetch and decode only the
// selected course. The offline edition already has every texture in memory.
let firstTrail;
window.addEventListener('load',()=>{
  const network=navigator.connection;
  if(!location.protocol.startsWith('http') || !Image.prototype.decode)return;
  if(network?.saveData || network?.effectiveType?.includes('2g'))return;
  const warm=()=>{
    if(state!=='home' || document.hidden || mountain)return;
    const trail=trails[current];
    const names=['snow','pines','shell','surfaces',endlessMega?regions[startRegion].sky:trail.id];
    if(trail.pipe||endlessMega)names.push('crowd');
    if(!trail.pipe)names.push('rocks');
    if(trail.megaPark)names.push('cliff');
    firstTrail=new Map(names.map(name=>{
      const img=new Image();
      img.fetchPriority='low';
      img.src=media(name+'.webp');
      // A failed speculative request must never block starting a run.
      return [name,img.decode().then(()=>img,()=>null)];
    }));
  };
  if(window.requestIdleCallback)window.requestIdleCallback(warm);
  else setTimeout(warm,100);
},{once:true});

const bindings={
  ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',
  Space:'jump',KeyG:'grind',KeyZ:'spin',KeyJ:'spin',KeyX:'flip',KeyK:'flip',KeyC:'grab',KeyL:'grab',
  KeyV:'front',KeyI:'front',KeyB:'wild',KeyO:'wild'
};
specials.forEach(({id},i)=>{
  bindings['Digit'+(i+1)]=bindings['Numpad'+(i+1)]=id;
});
function setState(name) {
  const dropIn=state==='loading';
  state=name;
  if(tilt) {
    if(name==='playing')tilt.listen({dropIn});
    else tilt.suspend();
  }
  $('app').dataset.state=name;
  $('home').hidden=!['home','loading'].includes(name);
  $('replay').hidden=name!=='replay';
  $('hud').hidden=!['playing','finishing'].includes(name);
  $('mountain').hidden=name==='home';
  $('pause').hidden=$('rewind').hidden=name!=='playing';
  $('rewindFx').hidden=name!=='rewinding';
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

function selectDifficulty(level) {
  settings.difficulty=level;
  drawSelection();
  save();
}
for(const level of levels)$(level).onclick=()=>selectDifficulty(level);

function difficultyMenu(){
  const paused=state==='paused';
  menu('difficulty','Difficulty',`
    <p class="intro">${paused?'Changing difficulty restarts this ride.':'Each difficulty has its own personal bests. Original scores are saved in Chill.'}</p>
    ${levels.map(id=>`<button id="pick-${id}" class="difficultyChoice" aria-pressed="${id===settings.difficulty}">
      <strong>${levelName(id)}</strong><span>${instructions[id]}</span>${id===settings.difficulty?icon('check'):''}
    </button>`).join('')}
    ${btn('doneLevel',paused?'Back':'Done','dark')}`,
    {doneLevel:goBack},'pick-'+settings.difficulty);
  for(const level of levels)$('pick-'+level).onclick=()=>{
    if(level===settings.difficulty){goBack();return}
    selectDifficulty(level);
    if(paused)restart();
    else goBack();
  };
}

function changeTrail(dir) {
  endlessMega=settings.endlessMega=false;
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
function clearInput(keepHeld=false) {
  if(!keepHeld)held.clear();
  touchKeys.clear();
  finishTiltSwitch();
  for (const action in keys) keys[action]=false;
  if(keepHeld)for(const code of held)keys[bindings[code]]=true;
  if(ride) for (const action in ride.taps) ride.taps[action]=0;
  document.querySelectorAll('[data-hold]').forEach(b=>b.classList.remove('down'));
}
function closeGuide() {guide?.stop();guide=null}
function leaveMenu() {
  closeGuide();
  if(mode==='tilt'){
    if(tilt.active)tilt.suspend();
    else if(tilt.state!=='off')tilt.stop();
  }
}
function closePanel() { leaveMenu();if(panel.open)panel.close(); mode=''; }
function menu(name,heading,html,actions,focusId) {
  leaveMenu();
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
    if(mode==='pause' || (mode==='tilt' && tiltFromRun)) resume();
    else pauseMenu();
  } else if (state==='results') {
    if(mode==='results') goHome();
    else results();
  } else { closePanel(); $('play').focus({preventScroll:true}); }
}
function goHome() {
  cancelAnimationFrame(frameId);
  closePanel();clearInput();sound.run(false,true);
  historyBuffer=null;
  drawSelection();setState('home');
  if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
}
function book() {
  if(state==='playing')pause();
  const home=state==='home';
  const practice=trails[current].pipe||current===mega?current:freestyle;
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
      ${btn('bookPlay',home?endlessMega?'Ride endless':'Ride '+trails[practice].name:'Resume','primary',home?'bolt':'play')}
    </div>`,{bookPlay:home?()=>{if(current!==practice)changeTrail(practice-current);start()}:resume},'bookPlay');
  guide=trickBook(media,settings,current===city||endlessMega);
}
function how() {
  const row=(labels,what)=>`<div><span>${labels.map(kbd).join('')}</span>${what}</div>`;
  const pipe=trails[current].pipe;
  const multi=current===city||endlessMega;
  const park=current===mega;
  const pro=settings.difficulty==='pro';
  const playTricks=pro?'Tap':'Hold';
  const leaning=tilt?.active;
  const intro=endlessMega?`${playTricks} ${hasTouch?'Wild + Spin':'B + Z'} in the air. A new landscape starts after each set of halfpipes. Keep your combo across all six.`:park?'Ride straight through the pink gates for giant loops and the blue gates for corkscrews. Steer wide for side jumps and rails.':multi?`Start in pipe 3. Tap ${hasTouch?'Grind':'G'} to catch a rail. On the rail, aim with ${leaning?'a tilt':'← →'} and tap ${hasTouch?'Hop':'G again'} to flip onto the pink line. Chain up to five rails in one jump.`:pipe?`${leaning?'Tilt to choose a wall.':'Pick a wall with an arrow.'} The board carries you across after each landing. ${leaning?'Tilt':'Press the arrow'} toward the next wall to pump for more height.`:`${leaning?'Tilt to carve. Level the phone to straighten out.':'Carve with the arrows. Ease off to straighten out.'} Ramps launch you automatically. Tap ${hasTouch?'Pop':'Space'} near the lip for extra air.`;
  const advice=endlessMega?`<p>${icon('loop')}<span><b>Double or Nothing.</b> Land the moves on the card for 5,000. Each win doubles the prize. Miss a goal and lose the prize. Eight wins pay 640,000 automatically.</span></p>
      <p>${icon('bolt')}<span><b>Six signature jumps.</b> Stay between the markers, follow each jump’s cue and land it for ${fmt(BONUS_POINTS)} base points. Clip an obstacle and steer back to the middle to save your combo.</span></p>
      <p>${icon('peak')}<span><b>Find four secret routes.</b> ${leaning?'Tilt':'Carve'} toward the cyan diamond before a loop or spiral. ${hasTouch?'Tap Hop':'Press Space'} at the entrance for the high line, then again on gold for a bigger exit.</span></p>
      <p>${icon('city')}<span><b>Chain the rails.</b> Ride straight for the first grind. ${hasTouch?'Tap Hop':'Tap G'} on a rail to flip to the next one. ${hasTouch?'Hold Grind':'Hold G'} to catch more as you cross the pipes.</span></p>
      <p>${icon('pipe')}<span><b>Pick a line.</b> Ride through the center gates for loops and spins. ${leaning?'Keep tilting':'Hold an arrow'} off a halfpipe lip to transfer.</span></p>`:park?`<p>${icon('loop')}<span><b>Time your exit.</b> Tap ${hasTouch?'Pop':'Space'} when the track turns gold for extra air. Hold ${hasTouch?'Nose press':'V'} to exit with a frontflip.</span></p>
      <p>${icon('bolt')}<span><b>Cross the canyon.</b> Stay centered to hit all three rings. ${playTricks} ${hasTouch?'Wild and Spin':'B + Z'} to stack tricks, then boost after the last ring.</span></p>`:multi?`<p>${icon('bolt')}<span><b>Jump farther.</b> ${hasTouch?'Tap Hop':'Tap G'} on gold to clear an extra crossing. ${hasTouch?'Charge':'Space'} in the air powers up your next jump.</span></p>
      <p>${icon('pipe')}<span><b>Flip into the pipe.</b> Ride off the end, or ${hasTouch?'tap Drop':'release G and tap Space'}. Press ${hasTouch?'Nose press':'V'} for a frontflip. ${playTricks} ${hasTouch?'Spin + Wild':'Z + B'} to stack tricks.</span></p>
      <p>${icon('city')}<span><b>Keep going.</b> ${hasTouch?'Hold Grind to take every rail.':'Hold G to catch each rail and tap Space to hop.'} To fly straight across, ${leaning?'tilt off the lip. Level out and tilt again':'hold just an arrow off the lip. Tap again'} to skip a pipe.</span></p>`:pipe?`<p>${icon('pipe')}<span><b>Go higher.</b> Tap ${hasTouch?'Pop':'Space'} as you cross the blue line. Tap ${hasTouch?'Boost':'Space again'} in the air for extra lift.</span></p>
      <p>${icon('bolt')}<span><b>Link walls.</b> ${playTricks} ${hasTouch?'Wild':'B'} on takeoff and add ${hasTouch?'a spin or flip':'Z + X'} in the air. Land a trick on every wall to keep your streak. Rush doubles your points.</span></p>
      <p>${icon('pipe')}<span><b>Alley-oop.</b> ${leaning?'Tilt':'Hold the arrow'} toward the opposite wall and tap ${hasTouch?'Spin':'Z'} to spin uphill.</span></p>`:
    `<p>${icon('peak')}<span><b>Stack tricks.</b> ${playTricks} ${hasTouch?'Wild':'B'} to start a wild move. Add a flip or a spin. Release the buttons and try a new combination on the next jump.</span></p>
    <p>${icon('bolt')}<span><b>Build Rush.</b> Collect bolts, hit rings and mix up tricks for double points and a burst of speed. Try the same keys on rails.</span></p>`;
  const mobile=hasTouch;
  const controls=mobile?`<div class="controls">
    <div><h3>On the snow</h3>${row(leaning?['Tilt']:['←','→'],endlessMega?'Carve / transfer':multi?'Transfer':pipe?'Pump':'Carve')}${multi?row(['Grind'],'Catch / hop'):pipe||park?row(['Pop'],'Extra height'):row(['Jump'],'Ollie')}</div>
    <div><h3>In the air</h3>${row(['Wild'],'Tricks')}${row(['Boost'],'More air')}${pro?row(['Land'],'Touchdown'):''}</div>
  </div>`:`<div class="controls">
    <div><h3>On the snow</h3>
    ${row(['←','→'],endlessMega?'Carve / transfer':multi?'Pump / transfer':pipe?'Pump left / right':'Carve')}
    ${multi?row(['G'],'Catch / hop'):row(['↑','↓'],'Tuck / brake')}
    ${row(['Space'],pipe?'Pop off lip':park?'Pop on gold':'Jump')}
    ${row(['T'],'Trick book')}</div>
    <div><h3>In the air</h3>
    ${row(['X','V'],'Backflip / frontflip')}
    ${row(['Z','C'],'Spin / grab')}
    ${row(['B'],'Wild tricks')}
    ${row(['Space'],'Air boost')}${pro?row(['↓','S'],'Land on green'):''}</div>
    </div>`;
  menu('help',endlessMega?'Endless Mega Park':park?'Ride Mega Park':multi?'Ride Pipe City':pipe?'Ride the pipe':'How to play',`
    <p class="intro"><b>${levelName(settings.difficulty)} · ${instructions[settings.difficulty]}</b> ${intro}</p>
    ${controls}
    <div class="advice">
      ${mobile?`<p>${icon('tilt')}<span><b>Ride with two thumbs.</b> ${leaning?`Tap Center in your usual riding position. ${playTricks} Spin on the left and Backflip on the right for a cork. Slide your right thumb to Wild to add a trick.`:'Slide between arrows to steer. Slide from Spin to Backflip for a cork. Tap Tilt in the upper right to free both thumbs.'} Lift your thumbs to release tricks.</span></p>`:''}
      <p>${icon('check')}<span><b>Save a skid.</b> ${settings.difficulty==='chill'?'Your board straightens itself on most skids.':leaning?'Level your phone on a small skid. For a bigger one, tilt toward the highlighted arrow to save your combo.':'Let go of the arrows on a small skid. For a bigger one, tap the highlighted arrow to keep your combo.'} Land too far sideways and you’ll catch an edge.</span></p>
      ${advice}
      <p>${icon('rewind')}<span><b>${hasTouch?'Tap Bank':'Press E'} to save your bonus.</b> ${endlessMega?'Take the prize and your regular bonus together, even in midair. Your combo continues. A crash costs both.':'Land more tricks to grow it up to 8×. Miss a trick and lose the bonus.'} ${hasTouch?'Tap the rewind button':'Press Q'} to retry the last five seconds.</span></p>
    </div>
    <p class="aliases">${mobile?'Pause to replay tricks or finish an endless ride.':'WASD to ride &nbsp; · &nbsp; 1–8 for specials &nbsp; · &nbsp; Y to replay &nbsp; · &nbsp; Esc to pause &nbsp; · &nbsp; R to restart'}</p>
    <div class="helpButtons">${btn('helpBook','Trick book','light','book')}${btn('okHow',state==='home'?'Drop in':'Resume','primary','play')}</div>
  `,{okHow:state==='home'?start:resume,helpBook:book},'okHow');
}
function medalList(c,points) {
  return '<div class="medals">'+c.medals.map((target,i)=>`<span class="${points>=target?'achieved':''}">${icon('cup')}<strong>${fmt(target)}</strong>${points>=target?icon('check'):''}</span>`).join('')+'</div>';
}
function trailMenu() {
  const t=trails[current];
  const hasEndless=t.pipe||t.megaPark;
  const cards=trails.map((c,i)=>`<button class="choice ${i===current?'selected':''}" id="course${i}" aria-pressed="${i===current}">
   <img src="${media(c.id+'.webp')}" alt="">
   <span>${c.name}<small>${c.level} &nbsp; · &nbsp; ${lengthText(c)}</small></span>
   ${i===current?icon('check'):''}</button>`).join('');
  menu('trails','Choose a trail',`<div class="courses">${cards}</div>
    <h3>${levelName(settings.difficulty)} · Medal targets</h3>${medalList(t,scores().best[current])}
    <div class="trailActions">${btn('goTrail','Drop in','primary','play')}${hasEndless?btn('goEndless','Endless','light','infinity'):''}${t.megaPark?btn('goRegions','Regions','dark','peak'):''}</div>`,
    {goTrail:()=>beginRun(false),goEndless:hasEndless&&startEndless,goRegions:t.megaPark&&regionMenu},endlessMega?'goEndless':'goTrail');
  trails.forEach((c,i)=>$('course'+i).onclick=()=>{changeTrail(i-current);trailMenu()});
}
function regionMenu() {
  const won=jumps.filter((_,i)=>settings.masteredJumps & (1<<i)).length;
  const cards=regions.map((r,i)=>{
    const jump=jumps[i],done=!!(settings.masteredJumps & (1<<i));
    return `<button class="choice drop" id="region${i}" style="--accent:${r.accent}">
      <img src="${media(r.sky+'.webp')}" alt="">
      <span><em>${r.name}</em>${jump.name}<small>${hasTouch?'':jump.key+' · '}${jump.action}</small></span>
      ${done?'<b title="Landed '+jump.move+'" aria-label="'+jump.move+' landed">'+icon('check')+'</b>':''}
    </button>`;
  }).join('');
  menu('regions','Choose a region',`
    <p class="regionLead">Endless Mega Park &nbsp; · &nbsp; <b>${won}/${jumps.length} signatures</b> &nbsp; · &nbsp; +${fmt(BONUS_POINTS)} base points each</p>
    <div class="courses">${cards}</div>`,{},'region'+startRegion);
  regions.forEach((_,i)=>$('region'+i).onclick=()=>{
    startRegion=i;
    current=mega;
    startEndless();
  });
}
function options() {
  const check=(label,k)=>`<label class="setting">${label}<input type="checkbox" id="opt-${k}" ${settings[k]?'checked':''}></label>`;
  const volume=(label,k)=>`<label class="setting">${label}<input id="opt-${k}" type="range" min="0" max="100" value="${Math.round(settings[k]*100)}"></label>`;
  menu('options','Settings',`
    <button class="setting" id="changeDifficulty">Difficulty<span>${levelName(settings.difficulty)} ${icon('next')}</span></button>
    ${tilt?'<button class="setting" id="tiltOption">Tilt steering<span>'+(tilt.active?'On':tilt.state==='auto'?'Auto':'Off')+' '+icon('next')+'</span></button>':''}
    ${check('Sound','sound')}
    ${volume('Music','music')}
    ${volume('Riding sounds','effects')}
    ${check('Control hints','hints')}
    ${check('Reduce motion','lowMotion')}
    <label class="setting">Graphics<select id="quality">${['Auto','Low','High'].map(label=>'<option '+(settings.quality===label?'selected':'')+'>'+label+'</option>').join('')}</select></label>
    ${btn('saveOptions','Done')}
  `,{saveOptions:goBack,changeDifficulty:difficultyMenu,tiltOption:tilt&&tiltMenu},'saveOptions');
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
function tiltMenu() {
  // Freeze the current line, including a landing in progress. Stay in
  // the tap handler so Safari can ask for motion permission immediately.
  tryTiltOnDrop=false;
  tiltFromRun=state==='playing';
  if(tiltFromRun)pauseRide();
  menu('tilt','Tilt steering',`
    <div id="tiltLive">
      <div id="tiltDial" role="meter" aria-label="Steering" aria-valuemin="-100" aria-valuemax="100" aria-valuenow="0">
        <b>Left</b>
        <span class="tiltTrack"><i><svg viewBox="0 0 40 26"><rect x="2" y="2" width="36" height="22" rx="4"/><path d="M33 10v6"/><use href="#i-peak" x="10" y="5" width="18" height="15"/></svg></i></span>
        <b>Right</b>
      </div>
      <button id="centerTilt">Center</button>
    </div>
    <p role="status" id="tiltHelp"></p>
    <div id="tiltResponse" role="group" aria-label="Sensitivity">
      <b>Sensitivity</b>
      ${Object.keys(ranges).map(id=>'<button data-range="'+id+'">'+id+'</button>').join('')}
    </div>
    <div class="tiltActions">${btn('tiltOff','Use arrows','dark')}${btn('rideTilt','Drop in')}</div>
  `,{centerTilt:()=>tilt.recenter(),tiltOff:()=>{settings.tilt=false;save();tilt.stop();goBack()},
    rideTilt:()=>{if(!tilt.active)tilt.enable();else if(state==='paused')resume();else start()}});
  const choices=$('tiltResponse').querySelectorAll('button');
  const select=()=>choices.forEach(b=>b.setAttribute('aria-pressed',ranges[b.dataset.range]===tilt.range));
  for(const b of choices)b.onclick=()=>{
    settings.sensitivity=b.dataset.range;
    tilt.range=ranges[settings.sensitivity];
    save();select();previewTilt(tilt.target);
  };
  select();
  if(tilt.active || tilt.state==='waiting'){tiltState(tilt.state);tilt.listen()}
  else tilt.enable();
}
function previewTilt(value) {
  if(mode!=='tilt')return;
  const dial=$('tiltDial');
  dial.setAttribute('aria-valuenow',Math.round(value*100));
  dial.style.setProperty('--lean',value.toFixed(3));
  dial.dataset.side=value<0?'left':value>0?'right':'';
}
// A slow sensor can wake up while someone is holding an arrow or a trick.
// Keep the current layout and input until they lift both thumbs.
function finishTiltSwitch() {
  if(!touchKeys.size && tilt?.active && !hud.tilt)tiltState('on');
}
function tiltState(status) {
  const active=tilt.active,wasActive=hud.tilt,automatic=status==='auto';
  if(active && !wasActive && touchKeys.size)return;
  // A successful manual switch reverses a saved "Use arrows" choice.
  if(active && settings.tilt===false){settings.tilt=true;save()}
  $('tilt').classList.toggle('enabled',active);
  $('tilt').setAttribute('aria-label',active?'Tilt steering on':automatic?'Automatic tilt steering on drop-in':'Tilt steering');
  $('tilt').querySelector('span').textContent=active?'Tilt on':automatic?'Auto tilt':'Tilt';
  $('hud').classList.toggle('tilting',active);
  trim.hidden=!active;
  if(wasActive!==active){
    hud.tilt=active;
    // Controls can be switched in the middle of a paused landing.
    $('landing').dataset.cue='';
    delete $('landing').dataset.balance;
    delete $('hud').dataset.counter;
  }
  if(mode!=='tilt'){
    // One reading confirms support. Learn neutral in the riding position,
    // even if the phone was at an angle when the home screen opened.
    if(active && state==='home'){tilt.suspend();tilt.center=null}
    if(status==='silent' && wasActive && state==='playing'){
      clearInput(true);
      announce('Motion unavailable · Use arrows');
    }
    return;
  }
  const pending=status==='asking'||status==='waiting';
  $('tiltHelp').textContent={
    asking:'Allow motion access to steer. Readings stay on your phone.',
    waiting:'Hold your phone still in your riding position.',
    on:'Lower either edge to carve. Try Spin and Backflip together for a cork.',
    denied:'Motion access is off. Allow motion for this site in your browser, then try again.',
    silent:'No motion readings. Check motion access on your phone or use the arrows.',
    unavailable:'Tilt needs a phone with motion sensors and a secure page. You can still ride with arrows.'
  }[status]||'';
  $('tiltLive').hidden=$('tiltResponse').hidden=!active;
  $('rideTilt').hidden=pending||status==='unavailable';
  $('rideTilt').textContent=active?state==='paused'?'Resume':'Drop in':'Try again';
  previewTilt(0);
}
function watchReplay() {
  playClip(state==='results'?highlights.best||highlights.longest:highlights.playable(ride));
}
function playClip(clip) {
  const best=state==='results';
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
  },(hit,rate)=>sound.play('tumble',{...hit,rate}));
}
function discoveries(flow) {
  const mask=(settings.secretRoutes|0)|flow.discovered;
  return ROUTES.filter((route,i)=>mask&(1<<i));
}
function pauseMenu() {
  const endless=ride.endless;
  const region=ride.pipe?.ending && ride.course.tail?ride.course.tail.city.region:ride.course.region;
  menu('pause','Paused',`
  <p class="runInfo"><button class="pauseLevel" id="pauseLevel" title="Change difficulty">${levelName(ride.difficulty)}${icon('next')}</button>${icon(ride.course.icon)} ${(endless?'Endless ':'')+ride.course.name} <b>·</b> ${fmt(ride.score)} pts</p>
  ${ride.flow?`<p class="parkLog">${region.name} · ${discoveries(ride.flow).length}/${ROUTES.length} secret routes · ${ride.flow.streak}/${LAST_ROUND} wins</p>`:''}
  <div class="menuButtons">
   ${btn('resume','Resume','primary','play')}
   <div>${btn('rewindPaused','Rewind 5s','dark','rewind')}${highlights.last?btn('seeLast',highlights.last.fall?'View wipeout':'Replay trick','dark','film'):''}</div>
   <div>${btn('restart','Restart','dark','restart')}${btn('pauseBook','Trick book','dark','book')}</div>
   <div>${btn('pauseHelp','Controls','dark','keyboard')}${btn('pauseSettings','Settings','dark','gear')}</div>
  </div>
  <button class="textBtn" id="quit">${endless?'End ride & save score':'Back to main menu'}</button>`,
  {resume,pauseLevel:difficultyMenu,rewindPaused:rewind,seeLast:highlights.last&&watchReplay,restart,pauseHelp:how,pauseBook:book,pauseSettings:options,quit:endless?endSession:goHome},'resume');
}
function saveScore() {
  const endless=ride.endless;
  const records=scores();
  record=ride.score>(endless?records[endlessKey(current)]:records.best[current]);
  if(record) {
    if(endless)records[endlessKey(current)]=ride.score;
    else records.best[current]=ride.score;
  }
  if(ride.flow){
    records.megaCombo=Math.max(records.megaCombo,ride.flow.best);
    settings.secretRoutes=(settings.secretRoutes|0)|ride.flow.discovered;
    settings.masteredJumps=(settings.masteredJumps|0)|ride.flow.mastered;
  }
  settings.plays++;
  save();
}
function endSession() {
  // Endless rides bank only the moves already landed.
  ride.settleBank('finish');
  if(ride.fall && highlights.last?.fall)highlights.rememberFall(highlights.playable(ride));
  historyBuffer=null;
  ride.score=Math.round(ride.score);
  saveScore();
  setState('results');sound.run(false,true);sound.play('finish');
  results();
}
function results() {
  const c=ride.course, st=ride.stats, p=ride.pipe;
  const {endless,flow}=ride;
  const records=scores();
  const best=endless?records[endlessKey(current)]:records.best[current];
  const top=highlights.best;
  const tumble=highlights.longest?.frames.at(-1).fall;
  const watchFall=tumble?`<button id="seeFall">${icon('film')} Replay ${fmt(tumble.distance)} m tumble</button>`:'';
  const topParts=summary(top?.parts||st.bestList).join(' + ');
  const rank=endless?'Endless ride':['Run complete','Bronze run','Silver run','Gold run'][rankFor(c,ride.score)];
  const tenths=Math.round(ride.time*10);
  const mm=Math.floor(tenths/600),sec=((tenths%600)/10).toFixed(1).padStart(4,'0');
  const stats=flow?[[fmt(flow.best),'Best combo'],[fmt(st.tricks),'Tricks'],[fmt(flow.walls),'Walls'],[fmt(flow.hops),'Rail hops']]:
    p?[[p.highest.toFixed(1)+' m','Peak air'],[p.bestWalls,'Walls linked'],[p.bestMoves,'Combo moves'],p.multi?[p.transfers,'Transfers']:[p.perfect,'Perfect pops']]:
    [[st.tricks,'Tricks'],[st.combo,'In one jump'],[st.airTime.toFixed(1)+'s','Air time'],[st.best+'×','Best chain']];
  const swap=c.megaPark?btn('otherTrail',flow?'Classic park':'Ride endless','dark',flow?'loop':'infinity'):p?btn('otherTrail',p.endless?trails[current].walls+' walls':'Ride endless','dark',p.endless?c.icon:'infinity'):btn('otherTrail','Next trail','dark','next');
  const cityStats=!flow && p?.multi?[
    `${p.visited.size} / ${p.centers.length} pipes visited`,
    st.rails && `${st.rails} grind${st.rails===1?'':'s'} (${fmt(p.railDistance)} m)`,
    p.hops && `${p.longestLine} rails in one jump`,
    p.railPops && `${p.railPops} gold pop${p.railPops===1?'':'s'}`,
    (p.doubles || !st.rails) && `${p.doubles} double transfer${p.doubles===1?'':'s'}`
  ].filter(Boolean).join(' &nbsp; · &nbsp; '):'';
  const park=ride.parkStats;
  const count=(n,label)=>fmt(n)+' '+label+(n===1?'':'s');
  const parkStats=flow?[count(park.loops+park.spirals+flow.secrets,'stunt'),...(flow.shortcuts?[count(flow.shortcuts,'high line')]:[]),count(park.gaps,'gap'),...(flow.signatures?[count(flow.signatures,'signature')]:[]),
    count(flow.rails,'crossing rail'),count(flow.transfers,'transfer')].join(' &nbsp; · &nbsp; '):park?`${park.loops+park.spirals} / 6 stunts &nbsp; · &nbsp; ${park.gold} gold exits &nbsp; · &nbsp; ${park.gaps} / 4 gaps &nbsp; · &nbsp; ${park.perfect} perfect`:'';
  const bank=ride.bank;
  const found=flow && discoveries(flow);
  const bonuses=bank.total+(flow?.jackpots||0)*JACKPOT;
  const combo=flow&&records.megaCombo?'Combo record &nbsp; '+count(records.megaCombo,'move')+' &nbsp; · &nbsp; ':
    !flow&&p?.bestPoints?'Best combo &nbsp; '+fmt(p.bestPoints)+' &nbsp; · &nbsp; ':'';
  menu('results',rank,`
    <p class="runInfo">${icon(c.icon)} ${c.name} <b>·</b> ${flow?(flow.distance/1000).toFixed(2)+' km <b>·</b> ':p?p.hits+(p.hits===1?' wall':' walls')+' <b>·</b> ':''}${mm}:${sec}</p>
    <div class="bigScore">${fmt(ride.score)}</div>
    <span class="newBest">${levelName(ride.difficulty)} &nbsp; · &nbsp; ${record?'New personal best!':'Best  '+fmt(best)}</span>
    ${endless?'':medalList(c,ride.score)}
    <div class="stats">${stats.map(([n,t])=>`<span><b>${n}</b>${t}</span>`).join('')}</div>
    <p class="landingStats">${ride.difficulty!=='chill'?count(st.perfectLandings,'perfect landing')+' &nbsp; · &nbsp; ':''}${st.saves?count(st.saves,'save')+' &nbsp; · &nbsp; ':''}${count(st.crashes,'wipeout')}${watchFall}</p>
    ${cityStats||parkStats?`<p class="cityStats">${cityStats||parkStats}</p>`:''}
    ${flow?`<div class="parkLog"><b>Double or Nothing</b> · ${count(flow.wins,'win')} · Best streak ${flow.bestStreak} · Secured +${fmt(flow.cashed)}
      <br><b>${found.length}/${ROUTES.length} secret routes</b> · ${found.map(o=>o.name).join(' · ')||'Find the cyan diamonds'}</div>`:''}
    ${bonuses?`<p class="bankStats">${flow?'Total bonuses':'Banked bonus'} &nbsp; <strong>+${fmt(bonuses)}</strong>${flow?.jackpots?' &nbsp; · &nbsp; '+count(flow.jackpots,'jackpot'):bank.count>1?' &nbsp; · &nbsp; Best bank '+fmt(bank.best):''}</p>`:''}
    ${st.bestMove?'<p class="bestMove">'+combo+'Best move &nbsp; +'+fmt(top?.pts||st.bestMove)+'<b>'+topParts+'</b></p>':''}
    <div class="menuButtons">${btn('retry','Ride again','primary','restart')}
      <div>${highlights.best?btn('seeBest','Replay best','dark','film'):''}${swap}</div>
    </div>
    <button id="homeResults" class="textBtn">Main menu</button>`,
    {retry:restart,seeBest:highlights.best&&watchReplay,seeFall:tumble&&(()=>playClip(highlights.longest)),
      otherTrail:c.megaPark||p?(endless?()=>beginRun(false):startEndless):()=>{changeTrail(1);start()},homeResults:goHome},'retry');
}


function pauseRide() {
  cancelAnimationFrame(frameId);
  clearInput();setState('paused');sound.run(false);
}
function pause() {
  if(state!=='playing')return;
  pauseRide();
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
function rewind() {
  if(state!=='playing' && mode!=='pause')return;
  if(!historyBuffer.steps){announce('At the start of the run');return}
  cancelAnimationFrame(frameId);
  closePanel();
  // Keep physical steering and trick keys held through the short
  // reverse animation. A release during the rewind still takes effect.
  clearInput(true);
  setState('rewinding');
  sound.run(false);
  sound.play('rewind');
  mountain.spray.reset();
  mountain.trails.reset();
  const start=performance.now(),ticks=historyBuffer.steps;
  let away=false;
  const blur=()=>{away=true};
  window.addEventListener('blur',blur);
  function reverse(now) {
    const t=settings.lowMotion?1:Math.max(0,Math.min(1,(now-start)/435));
    if(t<1) {
      const offset=Math.round(ticks*t);
      $('rewindTime').textContent='−'+(offset*FIXED).toFixed(1)+' s';
      mountain.scrub(historyBuffer.at(offset).ride);
      frameId=requestAnimationFrame(reverse);
      return;
    }
    window.removeEventListener('blur',blur);
    const seconds=historyBuffer.restore(ride,highlights);
    remaining=0;
    hud.reset();
    setState('playing');
    mountain.scrub(ride);
    hud.update(ride,keys);
    sound.run(true);
    if(settings.lowMotion)announce('Rewound '+seconds.toFixed(1)+' s');
    lastFrame=performance.now();
    frameId=requestAnimationFrame(frame);
    if(document.hidden||away)pause();
  }
  reverse(start);
}
function event(name,detail) {
  highlights.event(name,detail);
  sound.play(name,detail);
  mountain.event(ride,name,detail);
  hud.event(ride,name,detail);
  if(name==='finish') {
    state='finishing';
    if(tilt?.active)tilt.suspend();
    saveScore();clearInput();
    hud.update(ride,keys);
    $('pumpCue').hidden=true;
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
  let input=keys;
  if(hud.tilt && state==='playing'){
    input=tilt.sample(dt,keys,ride);
    if(tilt.axis!==lastLean){
      lastLean=tilt.axis;
      trim.style.setProperty('--lean',lastLean);
    }
  }
  remaining+=dt;
  while(remaining>=FIXED) {
    ride.step(FIXED,input);
    highlights.record(ride);
    if(ride.finished)historyBuffer=null;
    else historyBuffer.record(ride,highlights);
    remaining-=FIXED;
  }
  // Auto quality can resize and clear the canvas. Draw after any change.
  if(state==='playing')mountain.performance(elapsed);
  mountain.render(ride,dt);
  sound.update(ride);
  if (state==='playing') {
    hud.update(ride,input);
  } else if(ride.tail>=1.15) {
    setState('results');sound.run(false,true);results();return;
  }
  frameId=requestAnimationFrame(frame);
}
function start() {return beginRun(endlessMega)}
function restart() {return beginRun(!!ride?.endless)}
function startEndless() {return beginRun(true)}
function quickPipe(index) {
  if(current===index)return startEndless();
  changeTrail(index-current);
  start();
}
async function beginRun(endless) {
  if(state==='loading')return;
  cancelAnimationFrame(frameId);
  closePanel(); clearInput();
  if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
  sound.unlock();sound.run(false,true);sound.play('go');
  setState('loading');
  // All the launch shortcuts arrive here within the original tap. Load
  // the mountain while the browser asks. Never wait for a sensor reading.
  const permission=tryTiltOnDrop && !tilt.active?tilt.enable():null;
  tryTiltOnDrop=false;
  endlessMega=settings.endlessMega=current===mega && endless;
  settings.trail=current;
  drawSelection();save();
  const c=makeCourse(current,{lap:endlessMega?1:0,startRegion:endlessMega?startRegion:0});
  if(c.pipe && endless)c.walls=Infinity;
  $('mountain').style.setProperty('--sky',c.sky);
  highlights=new Highlights();
  ride=new Ride(c,event,settings.difficulty);
  historyBuffer=new Rewind(ride,highlights);
  hud.reset();
  try {
    if(!mountain) {
      // Paint the lift before creating the renderer and compiling shaders.
      // The signs use a single display face. A stalled font request can
      // fall back to sans-serif instead of holding the whole run.
      const signs=document.fonts.load('italic 900 112px Race').catch(()=>{});
      await new Promise(resolve=>requestAnimationFrame(()=>setTimeout(resolve,0)));
      await Promise.race([signs,new Promise(resolve=>setTimeout(resolve,180))]);
      mountain=new Mountain($('world'),settings,media);
    }
    const images=firstTrail;
    firstTrail=null;
    await mountain.prepare(c,images);
    mountain.render(ride,.18);
    if(permission)await permission;
  } catch(error) {
    console.error('Unable to start the run',error);
    goHome();
    menu('error','Lift stopped',`<p class="intro">The mountain couldn’t load. Check your connection and make sure your browser has hardware acceleration enabled.</p>${btn('tryAgain','Try again')}`,{tryAgain:restart},'tryAgain');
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
    if(!e.repeat) ride.press(action,keys);
  }
}
document.addEventListener('pointerdown',()=>sound.unlock(),{capture:true});
document.addEventListener('keydown',e=>{
  if($('app').inert||e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
  const code=e.code;
  if(!e.repeat)sound.unlock();
  const enter=code==='Enter'||code==='NumpadEnter';
  if(code==='KeyM'){if(!e.repeat)toggleSound();return}
  if(code==='KeyF' && !panel.open){if(!e.repeat)fullScreen();return}
  if(replay){replay.key(e);return}
  if(code==='KeyQ' && (state==='playing'||mode==='pause')) {
    e.preventDefault();
    if(!e.repeat)rewind();
    return;
  }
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
    } else if(mode==='regions' && /^Arrow/.test(code)){
      e.preventDefault();
      const columns=getComputedStyle(body.querySelector('.courses')).gridTemplateColumns.split(' ').length;
      const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-columns,ArrowDown:columns};
      const index=Number(document.activeElement.id.slice(6))||0;
      $('region'+((index+delta[code]+regions.length)%regions.length)).focus();
    } else if(!e.repeat && mode==='pause' && code==='KeyP') resume();
    else if(!e.repeat && ['pause','results'].includes(mode) && code==='KeyR')restart();
    return;
  }
  if (state==='home') {
    if (e.repeat) return;
    if (enter||code==='Space') {
      if(e.target instanceof HTMLButtonElement && e.target.matches(':focus-visible'))return;
      e.preventDefault();start();
    } else if (code==='ArrowLeft'||code==='ArrowRight') {e.preventDefault();changeTrail(code==='ArrowLeft'?-1:1);document.activeElement.blur()}
    else if (code==='KeyH') how();
    else if (code==='KeyR') regionMenu();
    else if (/^(Digit|Numpad)[1-3]$/.test(code)) {
      e.preventDefault();
      selectDifficulty(levels[Number(code.at(-1))-1]);
      sound.play('ui');
      document.activeElement.blur();
    }
  } else if(state==='rewinding' && bindings[code]) {
    e.preventDefault();
    held.add(code);
    updateKey(bindings[code]);
  } else if(state==='playing') {
    if (code==='Escape'||code==='KeyP') {e.preventDefault();if(!e.repeat)pause();return}
    if (code==='KeyE'){e.preventDefault();if(!e.repeat)ride.press('bank');return}
    if (code==='KeyR'){if(!e.repeat)restart();return}
    if(bindings[code]){e.preventDefault();if(!e.repeat)press(code,e)}
  }
});
document.addEventListener('keyup',e=>{
  held.delete(e.code);if(bindings[e.code])updateKey(bindings[e.code]);
});
$('stomp').onpointerdown=e=>{
  if(state!=='playing')return;
  e.preventDefault();
  ride.press('down',keys);
};
// Each thumb owns its current button, even when another finger or a
// keyboard is holding the same action. Release the last button visited.
function touchAction(id,action) {
  const previous=touchKeys.get(id);
  if(previous===action)return;
  if(action)touchKeys.set(id,action);
  else touchKeys.delete(id);
  if(previous)updateKey(previous);
  if(action){
    updateKey(action);
    ride.press(action,keys);
  } else finishTiltSwitch();
}
for(const b of document.querySelectorAll('[data-hold]')) {
  b.addEventListener('pointerdown',e=>{
    if(state!=='playing')return;
    e.preventDefault();b.setPointerCapture(e.pointerId);
    touchAction(e.pointerId,b.dataset.hold);
  });
  b.addEventListener('pointermove',e=>{
    if(e.pointerType==='mouse' || !touchKeys.has(e.pointerId))return;
    // Keep steering through the narrow gap. Crossing into a trick
    // button starts it, but a jump or grind needs a deliberate tap.
    const next=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-hold]');
    if(next?.parentElement!==b.parentElement)return;
    const action=next.dataset.hold;
    if(action!=='jump' && action!=='grind')touchAction(e.pointerId,action);
  });
  const release=e=>touchAction(e.pointerId);
  b.addEventListener('pointerup',release);
  b.addEventListener('pointercancel',release);
  b.addEventListener('lostpointercapture',release);
  b.oncontextmenu=e=>e.preventDefault();
}
for (const [id,action] of Object.entries({
    bank:()=>{if(state==='playing')ride.press('bank')},rewind,
    play:start,chooseRegion:regionMenu,quickMega:()=>{changeTrail(mega-current);start()},
    quickEndless:()=>{changeTrail(mega-current);startEndless()},quickPipe:()=>quickPipe(halfpipe),quickCity:()=>quickPipe(city),help:how,guide:book,previous:()=>changeTrail(-1),next:()=>changeTrail(1),trailInfo:trailMenu,
    settings:options,fullscreen:fullScreen,sound:toggleSound,close:goBack,pause
  })) $(id).onclick=action;
document.addEventListener('click',e=>{
  if(e.target.closest('button:not(#play,#sound,#previous,#next)'))sound.play('ui');
  if(e.detail && e.target.closest('button:focus'))e.target.closest('button').blur();
});
panel.addEventListener('cancel',e=>{e.preventDefault();goBack()});
panel.addEventListener('click',e=>{if (e.target===panel && !['pause','results'].includes(mode))goBack()});
window.addEventListener('blur',()=>{clearInput();replay?.pause();if(state==='playing')pause()});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
    clearInput();replay?.pause();pause();
    if(tilt?.listening)tilt.suspend();
  } else if(mode==='tilt' || (state==='home' && tryTiltOnDrop && !tilt.active))tilt.listen();
});
window.addEventListener('resize',()=>{
  mountain?.resize();
  if(replay)replay.seek(replay.time);
  if(mountain && ride && (state==='paused'||state==='results'))mountain.render(ride,0);
});

// A shared link can point straight at the six choices. Switching links
// while the game is already open must never abandon a live ride.
window.addEventListener('hashchange',()=>{
  if(state!=='home' || !location.hash.startsWith('#mega-endless'))return;
  closePanel();
  startRegion=Math.max(0,regionLink());
  current=mega;
  endlessMega=true;
  drawSelection();
  if(pickerLink())regionMenu();
});
if(pickerLink())$('app').addEventListener('menuReady',regionMenu,{once:true});

// Reveal the menu only once its touch and keyboard handlers are attached.
$('startup').dispatchEvent(new Event('ready'));
if(tryTiltOnDrop)tilt.enable({prompt:false});
