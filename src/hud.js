import { RUSH_TIME } from './ride.js';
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
    put($('trickInfo'),subtitle||'');
    put($('trickName'),name);
    put($('points'),pts||'');
    if(!air) pop(tr);
  }
  event(r,name,e) {
    const now=r.time;
    if (name==='score'){
      this.holdUntil=now+1.22;
      const flair=e.ring?'Ring bonus':e.pop?'Super pop':e.style?'Fresh trick':e.clean?'Clean landing':'Landed';
      this.popup(e.name,flair+(e.multiplier>1?'  ×'+e.multiplier:''),'+'+fmt(e.pts));
    } else if(name==='crash'){
      this.holdUntil=now+1.09;
      this.popup('Wipeout!','Chain reset');
    } else if(name==='bolt' || name==='boost' || name==='hoop' || name==='rush'){
      this.pickupEnd=now+.8;
      const text=name==='bolt'?'+'+e.pts:name==='boost'?'Boost!':name==='hoop'?'Ring +350':'Rush!';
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
    const guide=this.settings.hints && this.settings.plays<3;
    let tip='';
    if (a && !r.finished) {
      const trying=a.spin.count || a.spin.duration || a.flip.count || a.flip.duration || a.grip;
      if(trying) {
        const move=a.move && (a.spin.count || a.flip.count || a.grip) ? a.move :
          (a.spin.duration && a.flip.duration ? 'Cork' : a.spin.duration ? 'Spin' : 'Flip');
        this.popup(move,(a.pop?'Super pop  ·  ':'')+a.t.toFixed(1)+' s airtime','',true);
      } else {
        $('trick').hidden=true;
        if(this.settings.hints) tip=this.touch?'Tap Spin, Flip or Grab':key('Z')+' Spin '+key('X')+' Flip '+key('C')+' Grab';
      }
      this.holdUntil=0;
    } else if(r.rail) {
      this.popup(r.rail.curve?'Rainbow slide':'Boardslide',Math.floor(Math.max(0,r.s-r.rail.s))+' m', '',true);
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
    const help=this.settings.hints && time<(this.settings.plays===0?30:9);
    $('keyline').style.opacity=help?'1':'0';
    if(help) this.spans.forEach((span,i)=>span.classList.toggle('held',!![k.left||k.right,k.jump,k.spin,k.flip,k.grab][i]));
  }
}

