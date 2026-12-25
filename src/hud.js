import { RUSH_TIME } from './ride.js';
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
function hint(r,held,touch) {
  if(r.course.id==='clouds'){
    if(r.s<38)return touch?'Hold Wild as you take off':'Hold '+key('B')+' as you take off';
    if(r.s>131 && r.s<158)return touch?'Try Backflip and Spin together':'Try '+key('Z')+' + '+key('X')+' together';
    if(r.s>226 && r.s<267)return touch?'Tap Jump in the air to boost':key('Space')+' Boost again in the air';
    if(r.s>339 && r.s<377 && !touch)return key('1')+' – '+key('8')+' Pick your tricks';
    return '';
  }
  if(r.course.index!==0) return '';
  if(r.s<39 && !touch) return key('←') + key('→') + ' Carve  ·  ' + key('Space') + ' Jump';
  if(r.s<39 && touch) return 'Steer with the arrows';
  if(r.s<56) return 'Ramps launch you automatically';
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
    this.progress=$('distance').querySelector('.progress');
    this.bar=$('meter');
    this.jumpButton=document.querySelector('[data-hold=jump]');
    this.railButtons=['flip','front','wild'].map(k=>document.querySelector('[data-hold='+k+']'));
    this.spans=[...$('keyline').children];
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
    this.flashUntil=0;
    for(const id of ['tip','pickup','trick','chain','rushLabel']) $(id).hidden=true;
    $('rushFlash').classList.remove('active');
    $('keyline').style.opacity='1';
  }
  popup(name,subtitle,pts,air=false) {
    const tr=$('trick');
    tr.hidden=false;
    tr.classList.toggle('air',!!air);
    const wide=name.length>19?'true':'false';
    if(tr.dataset.wide!==wide)tr.dataset.wide=wide;
    put($('trickInfo'),subtitle||'');
    put($('trickName'),name);
    put($('points'),pts||'');
    if(!air) pop(tr);
  }
  event(r,name,e) {
    const now=r.time;
    if (name==='score'){
      this.holdUntil=now+(e.moves>=3?1.55:1.22);
      const flair=e.ring?'Ring bonus':e.pop?'Super pop':e.style?'Fresh trick':e.clean?'Clean landing':'Landed';
      const headline=e.moves>=2?e.moves+' moves  ·  '+(e.clean?'Clean landing':'Landed'):flair;
      this.popup(e.name,headline+(e.multiplier>1?'  ×'+e.multiplier:''),'+'+fmt(e.pts));
    } else if(name==='crash'){
      this.holdUntil=now+1.09;
      this.popup('Wipeout!','Chain reset');
    } else if(name==='bolt' || name==='boost' || name==='airBoost' || name==='hoop' || name==='rush'){
      this.pickupEnd=now+.8;
      const text=name==='airBoost'?'Air boost!':name==='bolt'?'+'+e.pts:name==='boost'?'Boost!':name==='hoop'?'Ring +350':'Rush!';
      $('pickup').hidden=false;
      $('pickup').textContent=text;
      pop($('pickup'));
    }
    if (name==='rush') this.flashUntil=now+1.35;
  }
  update(r,k) {
    const time=r.time;
    put($('score'),fmt(r.score));
    put($('speed'),String(r.velocity));
    show($('chain'),r.combo>=2);
    if(r.combo>=2) {
      put($('combo'),'×'+r.multiplier);fill($('comboTime'),r.timer);
    }
    show($('rushLabel'),r.rush);
    fill(this.bar,r.rush?r.rush/RUSH_TIME:r.energy);
    fill(this.progress,Math.min(1,r.s/r.course.length));
    put($('distanceText'),Math.max(0,Math.ceil((r.course.length-r.s)/10)*10).toLocaleString('en-US')+' m');
    $('rushFlash').classList.toggle('active',!this.settings.lowMotion && !!(r.rush||r.boost));
    show($('pickup'),this.pickupEnd>time);
    const a=r.air;
    const guide=this.settings.hints && (this.settings.plays<3||r.course.id==='clouds');
    let tip='';
    if (a && !r.finished) {
      const rotating=rotationName(a,true);
      const trying=rotating || a.grip || a.tricks.length || a.special || a.entry?.count;
      if(trying) {
        const count=a.combo+(a.spin.duration?1:0)+(a.flip.duration?1:0)+(a.special?1:0);
        const title=count>1?count+' moves  ·  ':a.pop?'Super pop  ·  ':'';
        let line='';
        const head=a.special?.name || (a.gripPose>.25?a.grip:'');
        if(head && rotating)line=rotating;
        else if(head && a.gripPose>.25 && head!==a.grip)line=a.grip;
        if(a.queue.length) {
          const next=a.queue[0]==='wild'?tour[r.tour%tour.length]:a.queue[0];
          line+=(line?'   ·   ':'')+'Next  '+specialMap[next].name;
        }
        this.popup(head||a.move,title+a.t.toFixed(1)+' s airtime',line,true);
      } else {
        $('trick').hidden=true;
        if(this.settings.hints) {
          tip=this.touch?'Hold Wild for tricks':key('B')+' Wild tricks';
          if(!a.boosted)tip+=this.touch?'  ·  Jump to boost':'  ·  '+key('Space')+' Air boost';
        }
      }
      this.holdUntil=0;
    } else if(r.rail) {
      const base=r.rail.curve?'Rainbow slide':'Boardslide';
      const parts=grindParts(r.grind,true);
      const distance=Math.floor(Math.max(0,r.s-r.rail.s))+' m';
      const label=parts.length?parts.slice(-2).join(' + '):base;
      this.popup(label,parts.length?base+'  ·  '+distance:distance,'',true);
    } else if (this.holdUntil<=time) {
      $('trick').hidden=true;
      if(this.flashUntil>time) this.popup('Rush!', 'Double points','',true);
      else if(guide)tip=hint(r,k,this.touch);
    }
    if(this.tipText!==tip){
      this.tipText=tip;
      $('tip').innerHTML=tip;
      $('tip').hidden=!tip;
    }
    const help=this.settings.hints && (!!a || !!r.rail || time<(this.settings.plays===0?30:10));
    $('keyline').style.opacity=help?'1':'0';
    const ready=!!a && !a.boosted;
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
    if(this.touch) {
      put(jump,ready?'Boost':a?'Used':grinding?'Pop':'Jump');
      jump.classList.toggle('ready',ready);
    } else {
      put($('spaceLabel'),ready?'Air boost':a?'Used':grinding?'Pop':'Jump');
      this.spans[1].classList.toggle('ready',ready);
      const actions=[k.left||k.right,k.jump,k.spin,k.flip,k.grab,k.front,k.wild];
      this.spans.forEach((span,i)=>span.classList.toggle('held',!!actions[i]));
    }
  }
}

