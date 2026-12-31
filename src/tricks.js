import { TAU, clamp, damp, ease } from './course.js';
import { BONUS_POINTS } from './obstacles.js';
import { timed, approach, turnAngle } from './landing.js';

// One animation channel each for twisting, flipping, grabbing and specials.
// Separate channels mean a combination is made of actual simultaneous moves.
export const specials = [
  { id:'barrel', name:'Barrel roll', duration:.71, points:340, color:'#37e8ff', hint:'Roll a full turn sideways, like a stunt plane.' },
  { id:'kick', name:'Kickflip', duration:.68, points:380, color:'#ffce18', hint:'Kick the board loose and flip it twice under your boots.' },
  { id:'heli', name:'Helicopter', duration:.76, points:410, color:'#65fbd5', hint:'Float above your board while it spins three times.' },
  { id:'orbit', name:'Orbit', duration:1.05, points:560, color:'#ff4f9b', hint:'Send a free-spinning board on a full orbit around you.' },
  { id:'super', name:'Superman', duration:.96, points:500, color:'#ff9633', hint:'Stretch out in flight and tow your board by one hand.' },
  { id:'hand', name:'Handstand', duration:1.06, points:600, color:'#40ecff', hint:'Plant both hands on the board and kick your feet into the sky.' },
  { id:'rocket', name:'Rocket ride', duration:.9, points:470, color:'#ff7c3e', hint:'Stand the board on its tail and launch upright like a rocket.' },
  { id:'vortex', name:'Vortex', duration:1.04, points:660, color:'#d389ff', hint:'Whip around a tilted axis as the board spins the other way.' }
];
export const specialMap=Object.fromEntries(specials.map(s=>[s.id,s]));
export const tour=['orbit','kick','barrel','hand','vortex','super','heli','rocket'];
export const trickKeys=['spin','flip','front','grab','wild',...specials.map(s=>s.id)];
const blankTurn=()=>({count:0,positive:0,t:0,duration:0,angle:0,sign:1});
export function takeoff(kind,pop) {
  return {kind,pop,t:0,spin:blankTurn(),flip:blankTurn(),grip:'',gripTime:0,gripPose:0,grabs:[],
    hoop:false,move:'',boosted:false,kickTime:-5,special:null,specialTime:0,specialLength:0,queue:[],
    tricks:[],specialPoints:0,combo:0,gripLock:0};
}
const times=n=>['','','Double ','Triple ','Quad ','Quintuple '][n]??n+'× ';
export function rotationName(a,live=false) {
  const {spin,flip}=a;
  const f=flip.count+(live&&flip.duration?1:0);
  const s=spin.count+(live&&spin.duration?1:0);
  const back=flip.positive+(live&&flip.duration&&flip.sign>0?1:0);
  const rev=spin.positive+(live&&spin.duration&&spin.sign>0?1:0);
  const switchFlip=f>back && back>0;
  const degrees=s*360;
  if(f && s) {
    if(switchFlip)return 'Rewind cork '+degrees;
    const name=back?(rev?'Cork':'Rodeo'):(rev?'Misty':'McTwist');
    return times(f)+name+' '+degrees;
  }
  if(f) return switchFlip?'Rewind flip':times(f)+(back?'Backflip':'Frontflip');
  if(s) return (rev===0?'BS ':rev===s?'FS ':'Revert ')+degrees;
  return '';
}
export function trickScore(a) {
  const spin=a.spin.count, flip=a.flip.count;
  const categories=Number(spin>0)+Number(flip>0)+Number(a.grabs.length>0)+Number(a.tricks.length>0);
  const railStyle=(a.entry?.points||0)+(a.entry?.count && categories?165:0);
  const variety = railStyle + Math.max(0,categories-1)*130 + Math.max(0,a.grabs.length-1)*100;
  const rewind=flip>a.flip.positive && a.flip.positive>0;
  return (a.signature?BONUS_POINTS:0)+spin*155+flip*215+a.specialPoints+a.gripTime*108+(a.grip?90:0)+variety+(rewind?280:0);
}

export function comboParts(a,live=false) {
  const parts=a.transfer?.rail && a.entry ? [...a.entry.parts]:[];
  const rotation=rotationName(a,live);
  if(rotation)parts.push(rotation);
  // A rail transfer is credited on the flight out, once the rail moves are known.
  if(a.transfer && !a.approach)parts.push(a.transfer.steps===2?'Double transfer':'Transfer');
  if(a.signature)parts.push(a.signature);
  if(a.alley)parts.push('Alley-oop');
  if(a.entry && !a.transfer?.rail)parts.push(...a.entry.parts);
  parts.push(...a.grabs,...a.tricks.map(t=>t.name));
  if (live && a.special) parts.push(a.special.name);
  if(!parts.length && !a.approach)parts.push(({canyon:a.gap?.jump?.name||'Canyon jump',stunt:'Kick out',pipe:'Wall air',rail:'Rail pop',bank:'Wall air',mega:'Big air',xl:'Sky high',ramp:'Air',ollie:'Ollie'})[a.kind]||'Air');
  return parts;
}
// Keep the main rotation visible on the short in-run label. The replay
// and scorecard preserve every entry, even when several tricks repeat.
export function summary(parts) {
  const names=[];
  for(let i=0;i<parts.length;) {
    const name=parts[i];
    let count=1;
    while(i+count<parts.length && parts[i+count]===name)count++;
    names.push((count===1?'':count+'× ')+name);
    i+=count;
  }
  return names;
}
export function moveName(a,live=false) {
  const parts=summary(comboParts(a,live));
  if(a.entry && a.transfer?.rail) {
    const exit=rotationName(a,live)||a.special?.name||a.tricks.at(-1)?.name;
    const rail=a.approach?'Hop to '+a.transfer.rail.name:a.entry.rails>1?a.entry.rails+' rails':a.transfer.rail.name;
    return exit?rail+' + '+exit:rail+' transfer';
  }
  const all=parts.join(' + ');
  if(all.length<=29 || parts.length===2)return all;
  const last=parts[parts.length-1];
  const keepLast=parts[0].length+last.length<=21;
  const head=keepLast?parts[0]+' + '+last:parts[0];
  return head+' + '+(parts.length-(keepLast?2:1))+' more';
}

function rotate(r,turn,key,sign,duration,remaining,dt,held) {
  if (!turn.duration && (held || r.taps[key])) {
    const manual=r.difficulty==='pro';
    const minimum = r.taps[key] ? .29 : turn.count ? duration * .83 : .4;
    if (manual || remaining > minimum + .07) {
      turn.sign=sign;
      turn.t=0;
      turn.duration=manual?duration:Math.min(remaining-.065,duration);
      if(manual)r.spent[key]=true;
      r.taps[key]=0;
      r.emit('trick',key);
    }
  }
  if(!turn.duration)return;
  turn.t+=dt;
  const u=Math.min(1,turn.t/turn.duration);
  turn.angle=turn.sign*turnAngle(u);
  if(u>=1) {
    turn.count++;
    if(turn.sign>0)turn.positive++;
    // Spinning back uphill, against the normal turn at the lip.
    const a=r.air;
    if(key==='spin' && a?.wall && turn.sign===-a.wall && !a.alley){
      a.alley=true;
      r.emit('alley');
    }
    turn.t=turn.duration=turn.angle=0;
    r.emit('rotation',key);
  }
}
function specialTrick(r,a,held,dt,left) {
  if(!a.special) {
    let key=a.queue[0];
    if(!key) key=specials.find(s=>r.taps[s.id])?.id;
    if(!key && (r.taps.wild || held('wild')))key='wild';
    if(!key) key=specials.find(s=>held(s.id))?.id;
    if(!key)return;
    const automatic=key==='wild';
    const move=specialMap[automatic?tour[r.tour%tour.length]:key];
    const manual=r.taps[key] || a.queue.length;
    const pro=r.difficulty==='pro';
    if(!pro && left<move.duration*(manual?.55:.79)+.08)return;
    if(a.queue.length)a.queue.shift();
    if(automatic)r.tour++;
    r.taps[key]=0;
    a.special=move;
    a.specialTime=0;
    a.specialLength=pro?move.duration:Math.min(left-.07,move.duration);
    if(pro)r.spent[key]=true;
    r.emit('special',move);
  }
  a.specialTime+=dt;
  if(a.specialTime>=a.specialLength) {
    const move=a.special;
    a.specialPoints+=move.points*(a.tricks.includes(move)?.45:1);
    a.tricks.push(move);
    a.special=null;
    a.specialTime=0;
    a.specialLength=0;
    r.emit('specialDone',move);
  }
}
export function updateTricks(r,k,dt) {
  const a=r.air;
  a.t+=dt;
  r.stats.airTime+=dt;
  // Auto-finish assists are disabled on Pro. Each press commits one
  // rotation, and a key that's still held keeps the rider off balance.
  const left=r.remainingAir;
  const held=key=>k[key]&&!r.spent[key];
  if(timed(r))approach(r,trickKeys.some(key=>k[key]),left,dt);
  const front=r.taps.front>0 || (!r.taps.flip && held('front') && (!held('flip') || a.flip.sign>0));
  rotate(r,a.spin,'spin',k.left?-1:1,.71,left,dt,held('spin'));
  rotate(r,a.flip,front?'front':'flip',front?-1:1,.78,left,dt,front?held('front'):held('flip'));
  const holding=left>.115 && (r.taps.grab>0 || held('grab'));
  if(holding) {
    const variant=k.left?'Tail grab':k.right?'Nose grab':k.down?'Stalefish':k.up?'Melon':'Indy';
    a.gripLock=Math.max(0,a.gripLock-dt);
    if(!a.grip || (!a.gripLock && variant!==a.grip)) {
      a.grip=variant;
      a.gripLock=.22;
      if(!a.grabs.includes(variant)) {
        a.grabs.push(variant);
        r.emit('trick','grab');
      }
    }
    a.gripTime+=dt;
  }
  a.gripPose=damp(a.gripPose,holding?1:0,16,dt);
  specialTrick(r,a,held,dt,left);
  a.combo=a.spin.count+a.flip.count+a.grabs.length+a.tricks.length+(a.entry?.count||0)+Number(!!a.transfer)+Number(!!a.signature);
  a.move=moveName(a,true);
}

// The animation for a loose board eases into and out of its mount over
// the first and last fifth of the trick. No pose is left over on landing.
export function specialPose(a) {
  if(!a?.special)return null;
  const t=clamp(a.specialTime/a.specialLength,0,1);
  const weight=ease(clamp(Math.min(t,1-t)*4.35,0,1));
  const theta=TAU*(.3*t+.7*ease(t));
  return {id:a.special.id,weight,theta,t};
}


// A rail has its own rotations and balance. Incomplete spins and handplants
// can finish in the air when the player pops off early.
export function grindState() {
  return {t:0,spin:blankTurn(),gripPose:0,press:0,pressHold:0,pressDir:0,
    moves:[],special:null,specialTime:0,specialLength:0,handDone:false};
}

export function grindParts(g,live=false) {
  const parts=[...g.moves];
  const turns=g.spin.count+(live && g.spin.duration?1:0);
  if(turns)parts.unshift('Rail '+(turns*360));
  if(live && g.special)parts.push('Handplant');
  return parts;
}

export function updateGrind(r,k,dt) {
  const g=r.grind;
  g.t+=dt;
  const ready=key=>k[key]&&!r.spent[key];
  rotate(r,g.spin,'spin',k.left?-1:1,.56,Infinity,dt,ready('spin'));
  if(!g.special && !g.handDone && (ready('wild')||r.taps.wild||ready('hand')||r.taps.hand)) {
    g.special=specialMap.hand;
    g.specialTime=0;
    g.specialLength=.83;
    r.taps.wild=r.taps.hand=0;
    r.emit('special',g.special);
  }
  if(g.special) {
    g.specialTime+=dt;
    if(g.specialTime>=g.specialLength) {
      g.moves.push('Handplant');
      g.handDone=true;
      r.emit('specialDone',g.special);
      g.special=null;
    }
  }
  if(r.taps.flip||r.taps.front) {
    g.pressHold=.36;
    g.pressDir=r.taps.front?-1:1;
    r.taps.flip=r.taps.front=0;
  }
  g.pressHold=Math.max(0,g.pressHold-dt);
  const side=ready('front')?-1:ready('flip')?1:g.pressHold?g.pressDir:0;
  g.press=damp(g.press,side,14,dt);
  const grab=!g.special && (ready('grab')||r.taps.grab>0);
  g.gripPose=damp(g.gripPose,grab?1:0,16,dt);
  const credit=name=>{
    if(!g.moves.includes(name)){
      g.moves.push(name);
      r.emit('trick','grind');
    }
  };
  if(Math.abs(g.press)>.74)credit(g.press>0?'Tail press':'Nose press');
  if(g.gripPose>.78)credit('Grab slide');
}

export function transferGrind(a,g) {
  const parts=grindParts(g);
  const count=g.moves.length+g.spin.count;
  const points=g.moves.length*180+(g.handDone?285:0)+g.spin.count*210;
  a.entry={parts,count,points,spins:g.spin.count,handplant:g.handDone,grab:g.moves.includes('Grab slide')};
  a.entryPress=g.press;
  if(g.spin.duration)a.spin={...g.spin,count:0,positive:0};
  if(g.special) {
    a.special=g.special;
    a.specialTime=g.specialTime;
    a.specialLength=g.specialLength;
  }
}
