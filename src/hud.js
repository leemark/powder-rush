import { GOLD_START, LINE_LIMIT } from './gap-rails.js';
import { challenge, FIRST_PRIZE, JACKPOT, progressOf } from './double.js';
import { overVent } from './obstacles.js';
import { OPENING } from './regions.js';
import { DIAMOND_RANGE, hopOpen, GOLD, progress, SECTION } from './mega.js';
import { skew } from './balance.js';
import { PIPE } from './course.js';
import { RUSH_TIME } from './ride.js';
import { cue as landingCue, failed, failureText, WARNING, STOMP, SETTLE, RELEASE, GOLD as LAND_GOLD, BONUS } from './landing.js';
import { rotationName, specialMap, tour, grindParts } from './tricks.js';
const $=id=>document.getElementById(id);
const fmt=n=>Math.round(n).toLocaleString('en-US');
const fill=(el,t)=>el.style.setProperty('--fill',t.toFixed(3));
const put=(el,str)=>{if(el.textContent!==str)el.textContent=str};
const show=(el,visible)=>{if(el.hidden===!!visible)el.hidden=!visible};
const key=k=>'<kbd>'+k+'</kbd>';
function pop(el,name='pop') {
  el.classList.remove(name);
  void el.offsetWidth;
  el.classList.add(name);
}
// The next obstacle gets a short setup tip. Once in the air, use the
// existing trick strip for timing so the centre ring stays unobstructed.
function jumpHint(jump,touch) {
  return (touch?'':key(jump.key)+' ')+jump.action;
}
function airHint(r,touch) {
  const a=r.air,gap=a.gap,jump=gap?.jump;
  if(!jump || a.signature)return '';
  if(a.hit)return Math.abs(r.x)>OPENING?(r.x<0?'→':'←')+' Steer to centre':'Back on line';
  if(jump.grind)return '';
  if(jump.id==='lava'){
    if(a.boosted || r.s>gap.lastRing+33)return '';
    if(overVent(r))return touch?'Tap Boost now!':'Space · Boost now!';
  }else if(r.s>=gap.gate)return '';
  return (touch?'':jump.key+' · ')+jump.action;
}
function hint(r,held,touch,tilt) {
  const action=r.difficulty==='pro'?'Tap ':'Hold ';
  if(r.flow){
    if(r.pipe)return '';
    const c=r.course;
    const door=c.routes.find(o=>o.s>=r.s && o.s-r.s<=DIAMOND_RANGE);
    if(door && !r.ramp){
      const arrow=door.hand<0?'←':'→';
      return (tilt?'Tilt ':touch?'Carve ':'')+(touch?arrow:key(arrow))+' for the cyan diamond';
    }
    const next=c.gaps.find(g=>g.jump && g.start>=r.s && g.start-r.s<124);
    if(next)return jumpHint(next.jump,touch);
    if(r.flow.pot && !r.ramp && r.s<c.pipeStart-115)return (touch?'Tap Bank':key('E')+' Bank')+' or risk the next landing';
    if(r.s>c.pipeStart-110)return r.flow.armed||held.grind?'Rail lined up':
      touch?'First rail lined up':'First rail automatic  ·  '+key('G')+' to hop';
    if(r.ramp && c.objects[r.ramp.id].gap)return 'Aim through all three rings';
    if(c.tail && r.s<SECTION)return c.gaps[0]?.s<c.tracks[0].s?'Canyon ahead  ·  Hit all three rings':
      'Straight ahead  ·  '+c.tracks[0].name;
    if(c.tracks.some(o=>o.s>r.s && o.s-r.s<55))return 'Ride through the centre gate';
    if(c.gaps.some(o=>o.s>r.s && o.s-r.s<88))return 'Canyon ahead  ·  Aim for the rings';
    return '';
  }
  if(r.course.megaPark) {
    if(r.s<43)return 'Go straight for the loop';
    if(r.ramp && r.course.objects[r.ramp.id].gap)return 'Aim through all three rings';
    if(r.s>176 && r.s<222)return touch?action+'Wild + Spin':action+key('B')+' + '+key('Z')+' through the jump';
    if(r.s>380 && r.s<443)return touch?'Tap Bank or keep linking':key('E')+' Bank bonus  ·  '+key('Q')+' Rewind 5s';
    if(r.s>817 && r.s<866)return 'Try a side jump or rail';
    return '';
  }
  if(r.course.id==='clouds'){
    if(r.s<38)return touch?action+'Wild as you take off':action+key('B')+' as you take off';
    if(r.s>131 && r.s<158)return touch?'Try Backflip and Spin together':'Try '+key('Z')+' + '+key('X')+' together';
    if(r.s>226 && r.s<267)return touch?'Tap Jump in the air to boost':key('Space')+' Boost again in the air';
    if(r.s>339 && r.s<377 && !touch)return key('1')+' – '+key('8')+' Pick your tricks';
    return '';
  }
  if(r.course.index!==0) return '';
  if(r.s<39 && !touch) return key('←') + key('→') + ' Carve  ·  ' + key('Space') + ' Jump';
  if(r.s<39 && touch) return tilt?'Tilt to carve  ·  Tap Center to reset':'Carve with the arrows or tap Tilt';
  if(r.s<56) return touch?'Tap Pop near the lip for more air':key('Space')+' Pop near the lip for more air';
  if(r.s>92 && r.s<132 && !r.rail) return 'Line up with the rail to slide';
  if(r.s>158 && r.s<195) return touch ? 'Tap Jump anywhere' : key('Space') + ' Jump anywhere';
  if(r.s>250 && r.s<287) return 'Ride up either bank for a wall air';
  if(r.s>390 && r.s<427) return 'Try a grab and a spin together';
  if(r.s>736 && r.s<772) return touch ? 'Tap Jump on a ramp for extra air' : key('Space') + ' On the ramp for extra air';
  return '';
}
export class HUD {
  constructor(settings,touch) {
    this.touch=touch;
    this.settings=settings;
    const action=touch?'Land':'↓';
    this.landingLabels={
      square:'Ease off arrows',hurry:'Release now!',loose:'Off balance',
      ride:'Release on green',prepare:'Release tricks',release:'Release tricks!',
      safe:'Board level',late:'Too late!',early:'Too early!',held:'Release first!',
      short:'Unfinished trick',finishing:'Finishing trick',rescue:touch?'Boost now!':'Space · Boost!',
      ready:'Tap '+action+' on green',stomp:'Tap '+action+' now!',good:'Landing set',perfect:'Perfect!'
    };
    this.releaseAndTap='Let go, then '+action;
    this.progress=$('distance').querySelector('.progress');
    this.bar=$('meter');
    $('railTrack').style.setProperty('--gold',GOLD_START*100+'%');
    this.grindButton=document.querySelector('[data-hold=grind]');
    this.jumpButton=document.querySelector('[data-hold=jump]');
    this.railButtons=['flip','front','wild'].map(k=>document.querySelector('[data-hold='+k+']'));
    this.spans=[...$('keyline').children];
    this.arrows=['left','right'].map(k=>document.querySelector('[data-hold='+k+']'));
    this.reset();
    let wind='';
    for(let i=0;i<52;i++) {
      const deg= Math.random()*52-26+(i%2)*180;
      wind+=' <i style="--dir:'+deg+'deg;--t:'+(Math.random()*.35+.32)+'s;--d:-'+Math.random()+'s"></i>';
    }
    $('rushFlash').innerHTML=wind;
  }
  reset() {
    this.holdUntil=0; this.pickupEnd=0; this.tipText='';
    this.flashUntil=this.noteEnd=this.jackpotEnd=0;
    this.offer=this.region=null;
    $('dare').hidden=$('region').hidden=true;
    this.pipeMode=null;this.cue='';this.mapState='';
    for(const el of this.arrows)el.classList.remove('aim');
    this.fallUntil=0;
    $('landing').dataset.cue='';
    delete $('landing').dataset.balance;
    delete $('hud').dataset.counter;
    for(const id of ['pipeHud','pumpCue','pipeCombo','landing','stomp'])$(id).hidden=true;
    $('hud').classList.remove('fallen');
    $('trick').classList.remove('wipeout');
    for(const id of ['tip','pickup','trick','chain','rushLabel','bank','bankNote']) $(id).hidden=true;
    $('rushFlash').classList.remove('active');
    $('keyline').style.opacity='1';
  }
  popup(name,subtitle,pts,air=false,signal=false) {
    const tr=$('trick');
    tr.hidden=false;
    tr.classList.toggle('air',!!air);
    const wide=name.length>19?'true':'false';
    if(tr.dataset.wide!==wide)tr.dataset.wide=wide;
    $('trickInfo').classList.toggle('signal',signal);
    put($('trickInfo'),subtitle||'');
    put($('trickName'),name);
    put($('points'),pts||'');
    if(!air) pop(tr);
  }
  pickup(text,now) {
    this.pickupEnd=now+.8;
    const el=$('pickup');
    el.hidden=false;
    put(el,text);
    pop(el);
  }
  event(r,name,e) {
    const now=r.time;
    if (name==='score'){
      this.holdUntil=now+(e.moves>=3?1.55:1.22);
      const flair=e.ring?'Ring bonus':e.pop?'Super pop':e.style?'Fresh trick':e.clean?'Clean landing':'Landed';
      let headline=e.moves>=2?e.moves+' moves  ·  '+(e.clean?'Clean landing':'Landed'):flair;
      let title=e.name;
      if(e.stunt)headline=(e.gold?'Gold exit':e.stunt.name)+'  ·  '+e.moves+' moves';
      if(e.gap)headline=e.gap.width+' m gap  ·  '+(e.rings===3?'Perfect rings':e.rings+'/3 rings');
      if(e.wall){
        const t=e.wall.transfer;
        headline=e.wall.complete?'All 5 pipes!':t?t.distance+' m gap':e.wall.above.toFixed(1)+' m air';
        if(e.wall.rail && !e.wall.complete)headline=Math.round(e.wall.rail.distance)+' m grind';
        if(e.wall.complete)this.pickup('Park bonus!',now);
        if(e.moves) {
          headline+='  ·  '+e.moves+(e.moves===1?' move':' moves');
          pop($('pipeCombo'),'linked');
        } else if(e.wall.perfect)title='Perfect pop';
      }
      if(r.flow && e.moves){
        const moves=r.flow.moves;
        if(Math.floor(moves/50)>Math.floor((moves-e.moves)/50)){
          this.pickup(fmt(moves)+' moves linked!',now);
          pop($('pipeCombo'),'linked');
        }
      }
      if(e.perfect)headline='Perfect +'+BONUS*100+'%'+(e.moves?'  ·  '+e.moves+(e.moves===1?' move':' moves'):'');
      if(e.signature)headline=e.signature+'  ·  '+(e.perfect?'Perfect +'+BONUS*100+'%':e.rings===3?'Perfect rings':e.moves+' moves');
      if(e.saved)headline='Saved!  ·  '+e.saved+'° skid';
      this.popup(title,headline+(e.multiplier>1?'  ×'+e.multiplier:''),'+'+fmt(e.pts));
    } else if(name==='skid'){
      this.pickupEnd=this.holdUntil=0;
    } else if(name==='save' && this.holdUntil<=now){
      this.pickup('Saved!',now);
    } else if(name==='banked'||name==='bankLost'){
      const lost=name==='bankLost';
      const label=$('bankNote');
      this.noteEnd=now+1.78;
      label.classList.toggle('lost',lost);
      put(label,lost?(this.touch?'Bonus lost · Rewind?':'Bonus lost · Q to retry'):'Banked +'+fmt(e.pts));
      show(label,true);
      pop(label);
    } else if(name==='dareWin' || name==='dareMiss'){
      const won=name==='dareWin';
      if(won || e.pts){
        const points=fmt(e.pts);
        if(e.jackpot)this.jackpotEnd=now+1.58;
        this.pickup(won?(e.jackpot?'Jackpot +':e.pts===FIRST_PRIZE?'Prize ':'Doubled! ')+points:'Lost '+points,now);
        $('dare').dataset.result=won?'won':'lost';
        pop($('dare'),'resolved');
      }
    } else if(name==='stunt' && e.secret)this.pickup('Secret route!',now);
    else if(name==='secretMove')this.pickup(e.move+'!',now);
    else if(name==='lap')this.pickup(r.course.region.name+'!',now);
    else if(name==='stuntCharge')this.pickup(e.sweet?'Gold exit!':'Pop loaded!',now);
    else if(name==='gap')this.pickup(e.jump?e.name+'!':e.width+' m gap!',now);
    else if(name==='signature')this.pickup(e+'!',now);
    else if(name==='gust')this.pickup('Updraft!',now);
    else if(name==='clipGate')this.pickup('Clipped!',now);
    else if(name==='shortcut' && e.runIn)this.pickup('High branch!',now);
    else if(name==='perfectCatch')this.pickup('Perfect rail +'+BONUS*100+'%!',now);
    else if(name==='crash'){
      this.pickupEnd=this.flashUntil=0;
      this.holdUntil=this.fallUntil=now+Math.max(1.6,e.duration+.1);
      const why=e.reason==='missed'?(this.touch?'Tap Land on green':'Tap ↓ on green'):failureText[e.reason];
      const lost=e.lost && (r.flow||r.pipe)?'  ·  '+fmt(e.lost)+(e.lost===1?' move':' moves')+' lost':'';
      if(e.bonus)put($('bankNote'),'Lost '+fmt(e.bonus)+' bonus');
      const board=e.detached?'Board off!  ·  ':'';
      const tip=e.recover==null?'Straighten sooner':!e.recover?(this.tilt?'Level your phone':'Let go of arrows'):
        (this.tilt?'Tilt ':'Tap ')+(e.recover<0?'←':'→')+' sooner';
      this.popup(e.reason==='edge'?'Caught an edge!':e.rail?'Rail wipeout!':'Wipeout!',
        board+(e.reason==='edge'?e.angle+'°  ·  '+tip:why)+lost,this.touch?'Tap rewind to retry':'Q  Rewind   ·   Y  Replay');
    } else if(name==='pump' && this.pickupEnd<=now) this.pickup('Pumped!',now);
    else if(name==='alley')this.pickup('Alley-oop!',now);
    else if(name==='railAim')this.pickup(e.name+'!',now);
    else if(name==='railCharge')this.pickup('Kicker charged!',now);
    else if(name==='rail' && e?.bridge)this.pickup(r.grind.number>1?'Rail '+r.grind.number+' linked!':'Locked on!',now);
    else if(name==='railPop')this.pickup(e.hop?e.sweet?'Gold hop!':'Rail hop!':e.sweet?'Perfect pop!':'Kick out!',now);
    else if(name==='transfer')this.pickup(e.steps===2?'Double transfer!':e.distance+' m transfer!',now);
    else if(name==='linked' && !e.complete && (!r.flow || this.pickupEnd<=now))this.pickup(e.count+' walls linked!',now);
    else if(name==='perfectPop' || name==='pipePop' && e.perfect)this.pickup('Perfect pop!',now);
    else if(name==='bolt')this.pickup('+'+e.pts,now);
    else if(name==='airBoost' && r.air?.signature!=='Eruption')this.pickup('Air boost!',now);
    else if(name==='boost')this.pickup('Boost!',now);
    else if(name==='hoop')this.pickup(r.air?.gap?(r.air.rings===3?'Perfect rings!':r.air.rings+'/3 rings'):'Ring +350',now);
    else if(name==='rush'){
      this.pickup('Rush!',now);
      this.flashUntil=now+1.35;
    }
  }
  setupMap(c) {
    // 1 SVG unit spans two horizontal metres. The top band is reserved
    // for the in-air part of the trajectory, including double transfers.
    const svg=$('cityMap').querySelector('svg');
    svg.innerHTML=c.centers.map((x,i)=>`<g transform="translate(${90+x/2},0)">
      <path d="M-13 21Q-13 34 -4 34H4Q13 34 13 21" stroke="${c.colors[i]}"/>
      <text y="54">${i+1}</text><path class="tick" d="M7 47l2.5 2.5L14 44"/>
    </g>`).join('')+'<circle id="cityDot" r="5" fill="#ffdf00" stroke="#071938" />';
    this.mapLanes=[...svg.querySelectorAll('g')];
  }
  cityMap(r) {
    const p=r.pipe,t=r.air?.transfer||r.grind?.incoming?.transfer;
    const state=[p.lane,t?.to,p.visited.size,p.direction,p.hits].join(',');
    if(this.mapState!==state) {
      this.mapState=state;
      this.mapLanes.forEach((g,i)=>{
        g.classList.toggle('active',i===p.lane);
        g.classList.toggle('target',i===t?.to);
        g.classList.toggle('visited',p.visited.has(i));
      });
      const label=t?'Pipe '+(t.from+1)+' → '+(t.to+1)+' · '+t.distance+' m':'Pipe '+(p.lane+1)+' · '+p.visited.size+'/5 visited';
      const route=p.ending?'Next lap':('Wall '+(p.hits+1)+' / '+p.walls);
      put($('cityRoute'),r.flow&&!t?route+' · Pipe '+(p.lane+1):label);
      $('pipeHud').dataset.direction=p.direction>0?'right':p.direction<0?'left':'';
    }
    const dot=$('cityDot');
    dot.setAttribute('cx',(90+(r.x+(p.ending&&r.flow&&r.course.tail?r.course.tail.x:0))/2).toFixed(2));
    dot.setAttribute('cy',(34-13*Math.min(1,r.h/PIPE.radius)-15*Math.sqrt(p.height/PIPE.boostedMax)).toFixed(2));
  }
  pipe(r,k) {
    const p=r.pipe;
    const n=p.hits,air=!!r.air;
    const wall=Math.min(n+1,p.walls);
    if(!p.endless&&!r.flow)fill(this.progress,n/p.walls);
    if(!r.flow)put($('distanceText'),p.endless?'Endless  ·  Wall '+wall:'Wall '+wall+' / '+p.walls);
    // The profile follows the actual arc. Compress heights above the rim
    // to fit the full range of a boosted launch in the same small display.
    if(p.multi)this.cityMap(r);
    else {
      const dot=$('pipeDot');
      dot.setAttribute('cx',(42+32*r.x/PIPE.rim).toFixed(2));
      dot.setAttribute('cy',(60-22*Math.min(1,r.h/PIPE.radius)-31*Math.sqrt(p.height/PIPE.boostedMax)).toFixed(2));
      $('pipeGuide').style.transform=p.direction>0?'translateX(64px)':'';
      $('pipeGuide').style.opacity=p.direction?'1':'0';
    }
    const rising=air && r.vh>0 && p.height===p.peak;
    const grind=r.rail?.bridge && r.grind;
    const line=r.air?.approach;
    const queued=p.armed || (p.autoRail&&!k.left&&!k.right) || !!(k.grind && (!p.direction||p.hasLane()));
    const ready=grind && grind.progress>=GOLD_START;
    const next=grind?.next;
    const hopping=next && k.grind;
    const aim=next?.dir===1?'left':'right';
    put(this.grindButton,grind?next?'Hop':'Drop':'Grind');
    const keys=this.spans[7].lastChild;
    const label=grind?next?' Hop':' Drop':' Grind';
    if(keys.textContent!==label)keys.textContent=label;
    const arrows=this.spans[0].lastChild;
    const steer=grind?' Aim':' Transfer';
    if(p.multi && arrows.textContent!==steer)arrows.textContent=steer;
    put($('heightLabel'),grind?'Grind':rising?'Above lip':air?'Peak air':n?'Last air':'Above lip');
    put($('heightValue'),(grind?grind.distance:air?p.peak:p.lastPeak).toFixed(1));
    const moves=p.moves+(grind?grind.incoming.combo+1+grind.moves.length+grind.spin.count:r.air?.combo||0);
    if(!r.flow)show($('pipeCombo'),moves>0);
    if(moves && !r.flow){
      put($('linkCount'),p.streak?p.streak+(p.streak===1?' wall':' walls'):'Combo');
      put($('linkMoves'),moves+(moves===1?' move':' moves'));
    }
    const cue=$('pumpCue');
    const option=air?p.transferOption(r):0;
    const canAim=p.multi && (!p.direction || p.canCatch(r));
    const offer=canAim && !line && !grind && !queued && (air?option>0:!p.sweetSpot);
    const hints=this.settings.hints && !r.crash && !p.ending && (grind || (air?option>0||line||canAim:p.pop!==2));
    show(cue,hints);
    const alternate=$('grindOffer');
    show(alternate,(offer || !!(next && !hopping)) && !this.touch);
    if(!alternate.hidden){
      put(alternate.firstElementChild,grind?'Space':'G');
      const text=grind?' Drop':' Grind';
      if(alternate.lastChild.textContent!==text)alternate.lastChild.textContent=text;
    }
    show($('railTrack'),!!grind);
    if(grind)fill($('railTrack'),grind.progress);
    this.grindButton.classList.toggle('aim',!!(canAim && hints && !queued));
    this.grindButton.classList.toggle('active',!!(grind || line || (queued && !air)));
    this.spans[7].classList.toggle('ready',!!(grind || line || (queued && !air)));
    if(this.touch)this.arrows.forEach((el,i)=>el.classList.toggle('aim',
      !!(hints && (next?next.dir===1-i*2:!grind && !line && (option || (p.multi?p.hasLane():!p.pumped)) && p.direction===i*2-1))));
    if(!hints)return;
    const side=p.direction>0?'right':'left',arrow=p.direction>0?'→':'←';
    const popKey=this.touch?'Pop':'Space';
    let state,button,action;
    if(grind){
      state=ready?'gold':'grinding';
      if(next) {
        button=this.touch?'Hop':hopping?'Space':'G';
        action=this.touch?(ready?'Gold · ':'To the ')+aim:(ready?'Big hop ':'Hop ')+aim;
      } else {
        button=this.touch?'Drop':'Space';
        action=ready?'Gold drop!':(this.touch?'Into pipe ':'Drop into pipe ')+(grind.incoming.transfer.to+1);
      }
    } else if(line) {
      state=r.air.charged?'charged':'charge';
      button=r.air.charged?'✓':this.touch?'Charge':'Space';
      action=r.air.charged?'Kicker ready':'Charge kicker';
    } else if(p.multi && air && canAim && !option) {
      state='grind';button=this.touch?'Grind':'G';action='Catch rail';
    } else if(p.multi && air) {
      state=option===2?'skip':side;
      button=arrow;
      action=(this.tilt?'Tilt':'Tap')+(option===2?' again · Skip to ':' to pipe ')+(p.lane+1+p.direction*option);
    } else if(p.multi && queued && !p.sweetSpot) {
      state='armed';button='✓';action=p.direction?'Rail to pipe '+(p.lane+1+p.direction):'Rail lined up';
    } else if(p.multi && !p.direction) {
      state='start';button=this.tilt?'Tilt':'← →';action=this.tilt?'To transfer':'Hold to transfer';
    } else if(p.multi && !p.sweetSpot && p.hasLane()) {
      state=side;button=arrow;action=(this.tilt?'Tilt':'Hold')+' to pipe '+(p.lane+1+p.direction);
    } else if(p.multi && !p.sweetSpot) {
      state='outer';button=this.touch?'Wild':'B';action='Outer wall · Trick';
    } else {
      state=!p.direction?'start':p.sweetSpot?'pop':!p.pumped?side:p.pop?'loaded':'pumped';
      [button,action]={
        start:[this.tilt?'Tilt':'← →','Choose a wall'],left:['←','Pump left'],right:['→','Pump right'],
        pumped:[popKey,this.touch?'At blue line':'Pop at blue line'],loaded:['✓','Pop ready'],pop:[popKey,this.touch?'Now!':'Pop now!']
      }[state];
    }
    if(this.cue!==state){
      this.cue=cue.dataset.cue=state;
    }
    put(cue.firstElementChild,button);
    put($('cueText'),action);
  }
  double(r) {
    const f=r.flow,box=$('dare');
    show(box,!r.crash);
    if(box.hidden)return;
    const {where,goals}=challenge(r);
    const prize=n=>n/1000+'k';
    const jackpot=r.time<this.jackpotEnd;
    box.classList.toggle('jackpot',jackpot);
    put($('dareTitle'),jackpot?'Jackpot banked!':'Double or Nothing');
    put($('prize'),jackpot?'+'+prize(JACKPOT):f.pot?prize(f.pot)+' → '+prize(2*f.pot):'+'+prize(FIRST_PRIZE));
    put($('darePlace'),where);
    if(this.offer!==goals){
      this.offer=goals;
      box.classList.toggle('long',goals.map(g=>g.label).join(' + ').length>=19);
      this.tasks=goals.map(goal=>{
        const span=document.createElement('b');
        span.textContent=goal.label;
        return span;
      });
      $('dareGoal').replaceChildren(...this.tasks);
    }
    const a=r.air||r.balance?.air;
    const active=a?.entry?.stunt || a?.gap || a?.wall || a?.kind==='mega' || r.rail?.stunt || r.rail?.bridge;
    const progress=progressOf(goals,active?a:null,active?r.grind:null);
    this.tasks.forEach((el,i)=>el.classList.toggle('done',progress[i]));
    box.classList.toggle('ready',progress.every(Boolean));
  }
  endlessPark(r) {
    this.double(r);
    const region=r.pipe?.ending && r.course.tail?r.course.tail.city.region:r.course.region;
    if(this.region!==region){
      this.region=region;
      const label=$('region');
      put(label,region.name);
      show(label,true);
      label.style.color=region.accent;
    }
    const g=r.grind,p=r.pipe;
    // A transfer is already counted on approach. Count each landing
    // just once when the airborne moves are committed to the run.
    let moves=r.flow.moves+(r.air?.combo||0);
    if(g)moves+=(g.incoming?.combo||0)+g.moves.length+g.spin.count;
    show($('pipeCombo'),moves>0);
    if(moves){
      put($('linkCount'),'Combo');
      put($('linkMoves'),fmt(moves)+(moves===1?' move':' moves'));
    }
    const lap=r.course.lap-Number(!!(p?.ending && r.course.tail));
    const d=r.flow.distance;
    const distance=d<1000?Math.floor(d)+' m':(d/1000).toFixed(2)+' km';
    put($('distanceText'),'Lap '+fmt(lap)+'  ·  '+distance);
  }
  stunt(r) {
    const cue=$('pumpCue');
    show(cue,r.rail?.stunt && this.settings.hints);
    if(cue.hidden)return;
    const g=r.grind,ready=g.progress>=GOLD;
    show($('grindOffer'),false);
    show($('railTrack'),true);
    fill($('railTrack'),g.progress);
    const fork=hopOpen(r.rail,g);
    const state=fork?'secret':ready?'gold':'grinding';
    if(this.cue!==state)this.cue=cue.dataset.cue=state;
    put(cue.firstElementChild,g.sweet?'✓':this.touch?fork?'Hop':'Pop':'Space');
    put($('cueText'),fork?r.rail.runIn?'High branch':r.rail.action:g.sweet?'Gold exit!':ready?'Pop now!':g.pop?'Tap again on gold':'Pop on gold');
  }
  bank(r) {
    const b=r.bank,button=$('bank');
    const first=!b.links && !b.queued;
    const active=r.rail?.stunt || r.rail?.bridge || r.air?.combo>0 || r.balance?.air.combo>0 || r.balance?.spin;
    show($('bankNote'),this.noteEnd>r.time && first);
    show(button,!r.finished && (!first || active && this.noteEnd<=r.time));
    if(button.hidden)return;
    const queued=b.queued?'true':'false';
    if(button.getAttribute('aria-pressed')!==queued)button.setAttribute('aria-pressed',queued);
    put($('bankLabel'),r.flow?.pot?'Bank':r.balance?(b.queued?'On save':'Bank on save'):b.queued?'On landing':first?'Bank on landing':'Bank');
    put($('stake'),r.atStake?'+'+fmt(r.atStake):'');
    put($('factor'),b.links?'×'+r.bankMultiplier:'');
  }
  landing(r) {
    const meter=$('landing'),button=$('stomp'),pro=r.difficulty==='pro';
    const b=r.balance;
    if(b){
      const tap=b.needsTap && !b.corrected;
      const prompt=tap?(b.side>0?'left':'right'):b.leaning?'ease':'sliding';
      if(meter.dataset.balance!==prompt){
        meter.dataset.balance=prompt;
        meter.dataset.cue='balance';
        $('hud').dataset.counter=prompt;
        if(tap)$('landAction').innerHTML=(this.tilt?'Tilt ':'Tap ')+key(b.side>0?'←':'→')+' to save';
        else put($('landAction'),b.leaning?(this.tilt?'Level your phone':'Let go of arrows'):'Straightening');
      }
      const danger=tap || b.leaning;
      put($('landTime'),danger?b.left.toFixed(2)+' s':Math.ceil(Math.abs(b.angle)*180/Math.PI)+'°');
      fill(meter,.5+.48*b.angle/b.limit);
      show(meter,true);
      show(button,false);
      show($('pumpCue'),false);
      return true;
    }
    if(meter.dataset.balance){
      delete meter.dataset.balance;
      delete $('hud').dataset.counter;
    }
    let state=landingCue(r);
    // Never hide the timing cue to make room for a steering hint.
    if(r.air && !r.air.approach && !r.air.landingRail && r.remainingAir<.65 &&
       (!state || state==='safe' || state==='perfect' || state==='good') && Math.abs(skew(r))>.27)state='square';
    show(meter,state || r.fall);
    show(button,this.touch && pro && state && state!=='square');
    if(r.fall){
      const {contacts,distance,entrySpeed,stoppedAt}=r.fall;
      if(meter.dataset.cue!=='tumble')meter.dataset.cue='tumble';
      put($('landAction'),Math.round(distance)+' m tumble');
      put($('landTime'),stoppedAt?'Stopped':contacts.length+(contacts.length===1?' impact':' impacts'));
      fill(meter,stoppedAt?1:Math.min(.97,Math.max(0,1-r.boardSpeed/entrySpeed)));
      show($('pumpCue'),false);
      return true;
    }
    if(!state)return false;
    if(meter.dataset.cue!==state){
      meter.dataset.cue=state;
      put($('landAction'),state==='square' && this.tilt?'Level your phone':
        pro && state==='release'?this.releaseAndTap:this.landingLabels[state]);
      button.classList.toggle('now',state==='stomp');
      put(button,failed(state)?'Miss':r.air.stomp?'Set':'Land');
    }
    const left=r.remainingAir;
    fill(meter,1-left/WARNING);
    put($('landTime'),left.toFixed(2)+' s');
    show($('pumpCue'),false);
    return true;
  }
  update(r,k) {
    const time=r.time;
    if(r.fall){
      // A rewind can resume partway through a crash after the HUD reset.
      if(!this.fallUntil)this.event(r,'crash',r.fall.info);
      this.fallUntil=this.holdUntil=time+r.crash+.1;
    }
    $('hud').classList.toggle('fallen',r.fall?.age<.45);
    $('trick').classList.toggle('wipeout',time<this.fallUntil && !r.air && !r.rail);
    put($('score'),fmt(r.score));
    this.bank(r);
    put($('speed'),String(r.velocity));
    show($('chain'),!r.finished && r.combo>=2);
    if(r.combo>=2) {
      put($('combo'),'×'+r.multiplier);fill($('comboTime'),r.timer);
    }
    show($('rushLabel'),r.rush);
    fill(this.bar,r.rush?r.rush/RUSH_TIME:r.energy);
    if(this.pipeMode!==!!r.pipe) {
      this.pipeMode=!!r.pipe;
      const pro=r.difficulty==='pro';
      const colorStop=value=>(100*(1-value/WARNING)).toFixed(2)+'%';
      const meter=$('landing');
      meter.style.setProperty('--green',colorStop(pro?STOMP:RELEASE));
      meter.style.setProperty('--gold',colorStop(pro?LAND_GOLD:STOMP));
      meter.style.setProperty('--end',colorStop(pro?0:SETTLE));
      $('railTrack').style.setProperty('--gold',(!r.pipe&&r.course.megaPark?GOLD:GOLD_START)*100+'%');
      $('hud').classList.toggle('mega',!!r.course.megaPark);
      $('hud').classList.toggle('mixed',!!r.flow);
      show($('pipeHud'),this.pipeMode||!!r.flow);
      show($('pipeHeight'),this.pipeMode);
      for(const el of this.arrows)el.classList.remove('aim');
      this.mapState='';
      const city=!!r.pipe?.multi;
      show($('cityMap'),city);
      $('soloMap').toggleAttribute('hidden',city);
      if(city)this.setupMap(r.course);
      $('hud').classList.toggle('city',city);
      $('hud').classList.toggle('pipe',this.pipeMode);
      $('distance').classList.toggle('endless',r.endless);
      $('distance').querySelector('use').setAttribute('href',r.endless?'#i-infinity':city?'#i-city':r.pipe?'#i-pipe':r.course.megaPark?'#i-loop':'#i-peak');
      this.spans[7].hidden=!city;
      this.spans[0].lastChild.textContent=city?' Transfer':r.pipe?' Pump':' Carve';
    }
    if(r.pipe)this.pipe(r,k);
    else {
      if(r.course.megaPark)this.stunt(r);
      if(!r.flow){
        const s=progress(r);
        fill(this.progress,Math.min(1,s/r.course.length));
        put($('distanceText'),Math.max(0,Math.ceil((r.course.length-s)/10)*10).toLocaleString('en-US')+' m');
      }
    }
    if(r.flow)this.endlessPark(r);
    $('rushFlash').classList.toggle('active',!this.settings.lowMotion && !!(r.rush||r.boost));
    show($('pickup'),this.pickupEnd>time);
    const a=r.air;
    const guide=this.settings.hints && (this.settings.plays<3||r.course.id==='clouds'||r.course.megaPark);
    let tip='';
    if (a && !r.finished) {
      const rotating=rotationName(a,true);
      const trying=rotating || a.grip || a.tricks.length || a.special || a.entry?.count || a.signature;
      const objective=guide?airHint(r,this.touch):'';
      const vent=overVent(r) && !a.boosted;
      if(trying) {
        const count=a.combo+(a.spin.duration?1:0)+(a.flip.duration?1:0)+(a.special?1:0);
        const title=a.approach?.hop?'To rail '+(a.entry.rails+1)+'  ·  ':count>1?count+' moves  ·  ':a.pop?'Super pop  ·  ':'';
        let line='';
        const head=a.special?.name || (a.gripPose>.25?a.grip:'');
        if(head && rotating)line=rotating;
        else if(head && a.gripPose>.25 && head!==a.grip)line=a.grip;
        if(a.queue.length) {
          const next=a.queue[0]==='wild'?tour[r.tour%tour.length]:a.queue[0];
          line+=(line?'   ·   ':'')+'Next  '+specialMap[next].name;
        }
        const flight=a.gap?(a.gap.jump?a.gap.name:a.gap.width+' m gap')+'  ·  '+a.rings+'/3 rings':a.t.toFixed(1)+' s airtime';
        this.popup(head||a.move,objective || title+flight,line,true,!!(objective && (vent || a.hit)));
      } else {
        $('trick').hidden=true;
        if(this.settings.hints && (r.difficulty==='chill'||r.remainingAir>WARNING)) {
          if(objective)tip=vent&&!this.touch?key('Space')+' Boost now!':objective;
          else tip=this.touch?'Tap Wild for tricks':key('B')+' Wild tricks';
          if(!objective && a.gap && a.rings<3)tip+='  ·  '+a.rings+'/3 rings';
          else if(!objective && !a.boosted && !a.approach)tip+=this.touch?'  ·  Tap Boost':'  ·  '+key('Space')+' Air boost';
        }
      }
      this.holdUntil=0;
    } else if(r.balance){
      const b=r.balance;
      this.popup(b.air.move || 'Landing',Math.round(b.start*180/Math.PI)+'° skid','',true);
    } else if(r.rail) {
      const base=r.rail.stunt?r.rail.name:r.rail.bridge?'Rail '+r.grind.number+'/'+LINE_LIMIT+' · '+r.rail.name:r.rail.curve?'Rainbow slide':'Boardslide';
      const parts=grindParts(r.grind,true);
      const distance=Math.floor(r.grind.distance??Math.max(0,r.s-r.rail.s))+' m';
      const secret=r.rail.secret;
      const featured=secret && r.grind.shortcut && r.grind.progress<.74;
      const label=featured?r.rail.move:r.rail.runIn && !parts.length && r.grind.shortcut?'High branch':parts.length?parts.slice(-2).join(' + '):r.rail.bridge?'Boardslide':base;
      const exit=(r.rail.bridge||r.rail.stunt) && (!r.rail.runIn||r.grind.outFlip)?(r.grind.outFlip==='front'?'Frontflip':'Backflip')+' ready':'';
      const info=r.rail.runIn?r.rail.runIn.name+'  ·  '+distance:secret?(featured?base:'Secret route')+'  ·  '+distance:
        parts.length||r.rail.bridge?base+'  ·  '+distance:distance;
      this.popup(label,info,exit,true);
    } else if (this.holdUntil<=time) {
      $('trick').hidden=true;
      if(this.flashUntil>time) this.popup('Rush!', 'Double points','',true);
      else if(guide)tip=hint(r,k,this.touch,this.tilt);
    }
    if(this.landing(r) || r.crash)tip='';
    if(this.tipText!==tip){
      this.tipText=tip;
      $('tip').innerHTML=tip;
      $('tip').hidden=!tip;
    }
    const help=this.settings.hints && (!!a || !!r.balance || !!r.rail || !!r.pipe || time<(this.settings.plays===0?30:10));
    $('keyline').style.opacity=help?'1':'0';
    const charging=!!a?.approach;
    const ready=!!a && (charging?!a.charged:!a.boosted);
    const jump=this.jumpButton;
    const grinding=!!r.rail;
    if(this.grinding!==grinding) {
      this.grinding=grinding;
      const labels=grinding?['Tail press','Nose press','Handplant']:['Backflip','Frontflip','Wild'];
      [3,5,6].forEach((n,i)=>{
        this.spans[n].lastChild.textContent=' '+labels[i];
        this.railButtons[i].textContent=labels[i];
      });
    }
    const ramp=r.ramp && !r.course.objects[r.ramp.id].gap;
    const pop=grinding || !!r.pipe || ramp;
    const fork=hopOpen(r.rail,r.grind);
    const hot=ready && overVent(r);
    (this.touch?jump:this.spans[1]).classList.toggle('vent',!!hot);
    const now=fork || ready || ramp && r.ramp.ready && r.ramp.power<1 || (r.rail?.stunt?r.grind.progress>=GOLD:r.rail?.bridge ? r.grind.progress>=GOLD_START : !a && r.pipe?.sweetSpot && r.pipe.pop!==2);
    const space=fork?'Hop':r.rail?.bridge?r.grind.next && k.grind?'Hop':'Drop':charging?(ready?'Charge':'Ready'):ready?(this.touch?'Boost':'Air boost'):a?'Used':pop?'Pop':'Jump';
    if(this.touch) {
      put(jump,space);
      jump.classList.toggle('ready',!!now);
    } else {
      put($('spaceLabel'),space);
      this.spans[1].classList.toggle('ready',!!now);
      const actions=[k.left||k.right,k.jump,k.spin,k.flip,k.grab,k.front,k.wild,k.grind];
      this.spans.forEach((span,i)=>span.classList.toggle('held',!!actions[i]));
    }
  }
}

