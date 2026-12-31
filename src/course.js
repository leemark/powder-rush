import { regionAt } from './regions.js';
import { megaFeatures, MEGA_GRADE, SECTION } from './mega.js';

// Distances are metres along the fall line. x is measured from the centre
// of the piste, so the skier's left and right always follow its bends.
export const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
export const mix = (x, y, t) => x + (y - x) * t;
export const ease = t => t * t * (3 - 2 * t);
export const damp = (a, b, rate, dt) => mix(a, b, 1 - Math.exp(-rate * dt));
export const TAU = Math.PI * 2;
export function rng(seed) {
  return () => {
    seed = Math.imul(seed, 1664525) + 1013904223 | 0;
    return (seed >>> 0) / 4294967296;
  };
}

export const trails = [
  {
    name: 'Bluebird Peak', id: 'peak', level: 'Easy', icon: 'sun',
    seed: 176, speed: 21, length: 1600, medals: [15000, 45000, 95000],
    snow: '#fffef8', shade: '#82a8d4', shadeDeep: '#587bac', fog: '#93b9db',
    tree: '#13486a', rock: '#4d7198', flags: '#ff4d19', second: '#0071ed',
    sky: '#0060ce', rail: '#0758cf', sun: '#fff5dd',
    // Each string of features is a line through one section of the park.
    // XL kickers (X), big kickers (B), kickers (K), rails (R), boosts (P), logs (L), pines (T).
    lines: [
      [57,'K0'], [133,'B-7 R5'], [208,'P-10 K0 K10'],
      [292,'R-8 K5'], [362,'K-4 P8'], [440,'K-11 R0 B10'],
      [525,'B0'], [615,'R-7 K6'], [692,'K-10 P0 K10'],
      [778,'R-11 K-1 R9'], [847,'K-10 T-2 B7'], [927,'B-5 R9'],
      [1015,'K-9 R0 K9'], [1092,'P-6 K5'], [1160,'B0'],
      [1250,'K-10 L0 R9'], [1318,'R-7 B6'], [1400,'B-7 K6'],
      [1500,'K-11 B0 K11']
    ]
  },
  {
    name: 'Ember Pass', id: 'sunset', level: 'Medium', icon: 'sunset',
    seed: 214, speed: 23, length: 1950, medals: [25000, 65000, 140000],
    snow: '#ffe6c4', shade: '#8078a6', shadeDeep: '#5c528e', fog: '#d89da7',
    tree: '#382d67', rock: '#644f77', flags: '#fc3075', second: '#5435bf',
    sky: '#6350b2', rail: '#602392', sun: '#ffce88',
    lines: [
      [60,'R-11 B0 R11'], [150,'B-8 T0 K9'], [230,'P-9 R0 K10'],
      [295,'K-10 K0 R10'], [370,'R-12 B-2 P10'], [458,'K-10 L0 K8'],
      [530,'K-8 R1 K10'], [600,'R-9 K1 T10'], [678,'B-9 B8'],
      [767,'R-11 K-1 R9'], [842,'K-9 R0 K10'], [914,'P-10 K-1 T9'],
      [990,'B-8 R6'], [1080,'T-9 R0 B10'], [1164,'K-11 R-1 K9'],
      [1239,'R-9 B1 P12'], [1324,'B-10 R2 K12'], [1419,'P-10 K0 R10'],
      [1489,'K-9 T-2 K8'], [1564,'B-8 R6'], [1656,'R-9 L1 B10'],
      [1746,'P-11 K-2 K8'], [1836,'B-9 B8']
    ]
  },
  {
    name: 'Aurora Ridge', id: 'aurora', level: 'Expert', icon: 'moon',
    seed: 537, speed: 25, length: 2300, medals: [40000, 90000, 180000],
    snow: '#c5e3ff', shade: '#465e9a', shadeDeep: '#263f78', fog: '#394a7c',
    tree: '#121746', rock: '#302862', flags: '#fb3182', second: '#20f3ff',
    sky: '#171951', rail: '#fd357b', sun: '#cacfff',
    lines: [
      [59,'K-10 R0 B10'], [146,'K-10 B1 R11'], [236,'B-9 T0 K8'],
      [324,'R-11 K-1 L9'], [398,'K-10 T0 R9'], [474,'P-9 B0 K11'],
      [562,'R-10 T-1 B9'], [653,'B-9 R1 K11'], [741,'K-10 R0 K10'],
      [816,'P-10 K-1 R9'], [892,'K-10 R0 T9'], [966,'T-9 B1 R11'],
      [1050,'R-12 K-2 B10'], [1146,'B-10 R2 T10'], [1234,'K-11 L0 K9'],
      [1312,'R-10 B0 K11'], [1400,'P-9 K0 R9'], [1479,'K-11 T-1 B8'],
      [1569,'B-9 R4'], [1659,'R-10 K-1 T9'], [1734,'K-9 R1 K10'],
      [1811,'R-11 L-2 B9'], [1902,'B-10 R1 K11'], [1996,'T-9 K0 R9'],
      [2070,'P-10 R0 K9'], [2175,'K-11 B0 K11']
    ]
  },
  {
    name: 'Big Air', id: 'clouds', level: 'Freestyle', icon: 'bolt',
    seed: 1442, speed: 22, length: 1850, medals: [100000, 225000, 450000],
    snow: '#fffdf4', shade: '#8baee0', shadeDeep: '#5c77ac', fog: '#b6cce5',
    tree: '#17508a', rock: '#5567a3', flags: '#e33285', second: '#5838cf',
    sky: '#008bff', rail: '#5d32d8', sun: '#fff4d9',
    // Tall central line for uninterrupted combinations, optional rail lines on either side.
    lines: [
      [48,'R-11 X0 R11'], [158,'K-11 X0 K11'], [268,'R-10 X0 B11'],
      [378,'B-11 X0 R11'], [488,'P-10 X0 K11'], [598,'R-11 X0 P10'],
      [708,'K-11 X0 K11'], [818,'R-11 X0 R11'], [928,'B-11 X0 P11'],
      [1038,'P-10 X0 K11'], [1148,'R-10 X0 R10'], [1258,'B-11 X0 K11'],
      [1368,'K-11 X0 B11'], [1478,'R-11 X0 P10'], [1588,'B-11 X0 R10'],
      [1698,'B-11 X0 B11']
    ]
  },
  {
    name: 'Halfpipe', id: 'halfpipe', level: 'Freestyle', icon: 'pipe', pipe:true,
    seed: 3917, speed: 18, walls: 18, medals: [100000, 600000, 1500000],
    snow: '#e7f4ff', shade: '#5477aa', shadeDeep: '#2f5585', fog: '#5874a4',
    tree: '#132960', rock: '#485d9e', flags: '#ff2675', second: '#06e5ff',
    sky: '#282bb5', rail:'#3153c3', sun:'#ffe5fb'
  },
  {
    name:'Pipe City', id:'pipe-city', level:'5 pipes', icon:'city', pipe:true,
    seed:6238, speed:19, walls:20, medals:[175000,900000,2500000],
    snow:'#ffecd6', shade:'#7284b4', shadeDeep:'#4b5984', fog:'#b7aed1',
    tree:'#192c68', rock:'#3f528c', flags:'#ff3066', second:'#993eff',
    sky:'#3650bf', rail:'#4b4dcb', sun:'#ffe0bd',
    colors:['#963cff','#00cbcf','#ff6729','#0088ff','#ff266a']
  },
  {
    name:'Mega Park', id:'mega-park', level:'Stunts', icon:'loop', megaPark:true,
    seed:76476, speed:28.8, length:2290, medals:[195000,405000,680000],
    snow:'#fff1da', shade:'#8598c6', shadeDeep:'#50618e', fog:'#c4bbd4',
    tree:'#284675', rock:'#394977', flags:'#fc3067', second:'#0b9add',
    sky:'#3167aa', rail:'#16357e', sun:'#ffdebd', lines:[]
  }
];

// q measures distance along the snow from the centre of the pipe.
// The mesh, board, contact shadow and tracks share these quarter circles.
const radius=18, flat=8;
export const FIXED = 1 / 120;
export { GRAVITY } from './ballistics.js';
export const PIPE = {
  radius, flat, rim:flat+radius, arc:flat+Math.PI*radius/2,
  popLine:flat+radius*.65, maxAir:56, boostedMax:66, gap:20
};
export function pipeProfile(q) {
  const {radius,flat,arc}=PIPE;
  const side=Math.sign(q);
  if (Math.abs(q)<=flat)return {x:q,h:0,angle:0};
  const angle=(Math.min(Math.abs(q),arc)-flat)/radius;
  return {x:side*(flat+radius*Math.sin(angle)),h:radius*(1-Math.cos(angle)),angle:angle*side};
}
function makePipe(trail,index) {
  const {flat,radius,rim}=PIPE;
  const pipes=trail.colors?.length||1, spacing=2*rim+PIPE.gap;
  const centers=Array.from({length:pipes},(_,i)=>(i-(pipes-1)/2)*spacing);
  const half=centers.at(-1)+rim;
  const center=()=>0;
  const slope=s=>(trail.megaPark?MEGA_GRADE:-.165)*s;
  const bank=x=>{
    if(Math.abs(x)>half)return radius-Math.max(0,Math.abs(x)-half-26)*.27;
    const dx=Math.abs(x-Math.round(x/spacing)*spacing);
    if(dx>rim)return radius-Math.min(5.5,(dx-rim)*1.75);
    const edge=Math.max(0,dx-flat);
    return radius-Math.sqrt(Math.max(0,radius*radius-edge*edge));
  };
  return {...trail,index,pipes,centers,spacing,half,center,slope,bank,floor:(x,s)=>slope(s)+bank(x),objects:[]};
}

// In Endless Mega Park, a lap owns one downhill stretch and a bank of
// halfpipes. A short tail can show the preceding pipe behind the rider.
// Only the pipe description is retained, never a linked list of laps.
export function makeCourse(index=0,{lap=0,tail=null,startRegion=0}={}) {
  const region=lap&&trails[index].megaPark?regionAt(lap+startRegion):null;
  const trail=region?{...trails[index],...region.paint,region}:trails[index];
  if(trail.pipe)return makePipe(trail,index);
  const objects = [];
  const add = (type, x, s, props) => objects.push({ type, x, s, ...props });
  const seed=lap?(trail.seed+Math.imul(lap,0x9e3779b1))>>>0:trail.seed;
  const rand = rng(seed);
  const half = 18;
  const center = trail.megaPark?()=>0:s=>{
    const bend = index===3 ? .73 : 1 + index * 0.24;
    return (14 * Math.sin(s * .0104) - 9.5 * Math.sin(s * .016 + .3) +
      7.1 * Math.sin(s * .025 - .6)) * bend;
  };
  const slope = trail.megaPark?s=>MEGA_GRADE*s:s=>-.218 * s + 2.9 * Math.cos(s / 47) +
    1.1 * Math.sin((s - 20) / 19) + (index===3?.85:index) * 1.12 * Math.sin(s / 31);
  const park=trail.megaPark?megaFeatures(add,objects,lap,rand,startRegion):null;
  const city=lap && trail.megaPark?makePipe({...trail,pipe:true,seed,speed:19,
    colors:trails.find(t=>t.id==='pipe-city').colors,walls:park.walls},index):null;
  const bankDownhill = (x, s) => {
    const t = Math.max(0, Math.abs(x) - 13.5);
    if(!t)return 0;
    let rim = 1 + .23 * Math.sin(.017 * s);
    if(park)for(const g of park.gaps)rim*=ease(clamp(Math.max(g.start-s,s-g.end)/18,0,1));
    // A mellow entry tightens to a vertical tangent at the side hit.
    // Match the height and slope of the parabola at the join.
    if(t<=3)return t*t*.132*rim;
    if(t<5){
      const u=Math.min(1,(t-3)/1.5);
      return (1.188*(1+u)+.924*(1-Math.sqrt(1-u*u)))*rim;
    }
    const extra=(t-5)*(.036+.095*Math.sin(s*.034+Math.sign(x)*.9));
    return 3.3*rim+extra*(park?rim:1);
  };
  const blend=s=>ease(clamp(Math.max((s-park.pipeStart+SECTION)/SECTION,tail?1-s/SECTION:0),0,1));
  const bank = city?(x,s)=>{
    const t=blend(s);
    if(t===0)return bankDownhill(x,s);
    const h=city.bank(x+(s<SECTION && tail?tail.x:0));
    return t===1?h:mix(bankDownhill(x,s),h,t);
  }:bankDownhill;
  const floor = (x,s) => slope(s) + bank(x,s);

  for (let i = 0; i < trail.lines.length; i++) {
    const [s, str] = trail.lines[i];
    const parts = str.split(' ');
    for (const [j, item] of parts.entries()) {
      const type = item[0], x = Number(item.slice(1));
      if (['K','B','X'].includes(type)) {
        const xl = type==='X';
        const mega = type==='B'||xl;
        const w = xl ? 11.5 : i === 0 && !index ? 10.4 : mega ? 8.6 : 7.3;
        const height = xl ? 5.2 : mega ? 3.5 : 2.25;
        const len = xl ? 18.5 : mega ? 14.5 : 11;
        add('ramp', x, s, { xl, mega, w, height, len });
        if (mega || i === 0 || (i + j + index) % 4 === 0) {
          // Place each hoop on the straight chord of a typical jump.
          // The centre of the piste can bend several metres underneath it.
          const at=(xl?25:mega?22:16)*trail.speed/21;
          const run=(xl?3.18:mega?2.46:1.95)*trail.speed;
          const line=mix(center(s),center(s+run),at/run);
          const arc=slope(s)+at*(slope(s+1)-slope(s-1))/2-slope(s+at);
          add('hoop',x+line-center(s+at),s+at,
            {h:(xl?16.15:mega?10.72:7.63)+arc,radius:2.85});
        }
      }
      if (type === 'R') add('rail', x, s - 6, { len: 18 + rand() * 7, curve: i % 3 === 0 });
      if (type === 'P') add('boost', x, s - 9, { len: 11, w: 6 });
      if (type === 'T') add('pine', x, s, { radius: 1.35, height: 6.6 });
      if (type === 'L') add('log', x, s, { radius: 3.5, height: 1.1 });
      // Use only one or two pickup paths at a junction. The player is
      // always free to pick a different line, or carve into a side wall.
      if (type === 'L' || type === 'T' || (index === 3 ? type!=='X' : j>0 && (j+i)%2)) continue;
      if (i === 0 && x !== 0 && index === 0) continue;
      const lead = type==='X' ? 23 : type === 'B' ? 19 : 16;
      const offset = i === 0 || index===3 ? 0 : (rand() - .5) * 7;
      for (let n = 0; n < 4; n++) add('bolt', x + offset * n / 3, s - lead - n * 6, { h: 1.15 });
    }
  }
  if(!park)for (let s = 115; s < trail.length - 80; s += 112) {
    const side = rand() > .5 ? 1 : -1;
    for (let n = 0; n < 5; n++) {
      const x = side * (14 + n * .7), z = s + n * 5;
      add('bolt', x, z, { h: 1.25 + bank(x,z) });
    }
  }
  if(!city)add('finish', 0, trail.length, {});
  objects.sort((a, b) => a.s - b.s);
  objects.forEach((o,i) => o.key = i);
  const course={...trail,...park,index,seed,half,center,slope,floor,bank,objects};
  if(city)Object.assign(course,{lap,city,tail,blend,startRegion,length:Infinity,
    stops:[...park.tracks,...park.gaps].sort((a,b)=>a.s-b.s),
    centers:city.centers,colors:city.colors,pipes:city.pipes});
  return course;
}

// The same beveled cross section drives both the collision surface and mesh.
export const APRON = 1.65;
export function rampHeight(o,s,x=o.x,normal=null) {
  const u=clamp(1+(s-o.s)/o.len,0,1);
  const edge=clamp((Math.abs(x-o.x)-o.w*.5)/APRON,0,1);
  const top=o.height*u*(.25+.75*u), shoulder=1-ease(edge);
  if(normal){
    normal.along=o.height*(.25+1.5*u)*shoulder/o.len;
    normal.across=-Math.sign(x-o.x)*top*6*edge*(1-edge)/APRON;
  }
  return top*shoulder;
}
// At a junction two shoulders can overlap. Both the flight prediction
// and the board take the higher one, ignoring tiny steps off the lip.
export function rampContact(o,s,x,snow) {
  if(s<o.s-o.len || Math.abs(x-o.x)>o.w*.5+APRON)return 0;
  const height=rampHeight(o,s,x);
  return height>snow+(s>=o.s?.2:0)?height:0;
}

export function railHeight(o, s) {
  if(s<o.s) return 1.06 * clamp(1+(s-o.s)/3.6,0,1);
  return 1.06 + (o.curve ? Math.sin(clamp((s - o.s)/o.len,0,1) * Math.PI) * 1.24 : 0);
}
// The live collision and the projected landing clock use exactly the
// same lead-in, contact band and usable length of each downhill rail.
export function railContact(o,s,x,h,vh) {
  const ahead=o.s-s;
  if(vh>0 || ahead>=3.6 || ahead<=2-o.len || Math.abs(o.x-x)>=1.5)return null;
  const height=railHeight(o,s);
  if(h>height+.18 || ahead<=-.68 && h<height-.23)return null;
  return height;
}

export function rankFor(course, points) {
  return course.medals.reduce((rank, cutoff) => rank + (points >= cutoff ? 1 : 0), 0);
}
