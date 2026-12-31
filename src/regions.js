// The lap number determines the entire landscape, even when scrubbing
// backwards into a clip from a different part of a long run.
export const regions=[
  {name:'Alpine Dawn',sky:'mega-park',light:6,glow:[.078,.785,.6,'#ffb673',.37],accent:'#ffe394'},
  {name:'Whiteout',sky:'whiteout',light:5,glow:[.12,.86,.64,'#f4f9ff',.42],accent:'#d6f9ff',
    paint:{snow:'#f2f8ff',shade:'#809fbc',shadeDeep:'#465e7d',fog:'#d3e1eb',flags:'#ff521b',second:'#155690',sun:'#dbf2ff'}},
  {name:'Moonlit Forest',sky:'moonwood',light:2,glow:[.728,.863,.48,'#7dc6ff',.27],accent:'#5fffcf',
    paint:{snow:'#a9d9fc',shade:'#335895',shadeDeep:'#192f62',fog:'#34568c',flags:'#ef4bb1',second:'#28ffd0',sun:'#a6d9ff'}},
  {name:'Neon Heights',sky:'afterglow',light:4,accent:'#ff90ed',
    paint:{snow:'#dadeff',shade:'#5651b4',shadeDeep:'#2f2a78',fog:'#7d67ab',flags:'#ff33b6',second:'#20f9ff',sun:'#ffd7fa'}},
  {name:'Frozen Falls',sky:'icefalls',light:0,glow:[.871,.955,.67,'#beffff',.53],accent:'#72f6ff',
    paint:{snow:'#f8ffff',shade:'#53afd7',shadeDeep:'#116591',fog:'#89d7fa',flags:'#ff395a',second:'#0454b8',sun:'#efffff'}},
  {name:'Caldera',sky:'caldera',light:1,glow:[.23,.81,.71,'#ff7030',.39],accent:'#ffb267',
    paint:{snow:'#ffdabd',shade:'#a46c81',shadeDeep:'#5b344e',fog:'#a4505c',flags:'#ff5328',second:'#532184',sun:'#ffa063'}}
];
const index=lap=>(lap-1)%regions.length;
export const regionAt=lap=>regions[index(lap)];

// Free air to either side of the centre, in metres.
export const OPENING=9;

// Each lap includes one of these jumps. Speed and impulse are in m/s.
// A longer flight gets more room to land and to set up the next trick.
export const jumps=[
  {id:'express',key:'X / V',name:'Glacier Express',move:'Train flip',action:'Flip over the train',
    width:80,speed:27,lift:22,height:10.6,runout:224},
  {id:'cyclone',key:'C',name:'Storm Eye',move:'Wind lift',action:'Grab in the turbine',
    width:102,speed:27,lift:24,height:11,runout:278},
  {id:'timber',key:'Space',name:'Timberline',move:'Branch hop',action:'Hop to the high branch',
    width:88,speed:25,lift:21,height:10,runout:236,grind:112},
  {id:'neon',key:'Z',name:'Neon Break',move:'Pixel smash',action:'Spin through the sign',
    width:116,speed:32,lift:21.5,height:12,runout:282},
  {id:'falls',key:'Space',name:'Icefall',move:'Ice slingshot',action:'Pop on gold',
    width:108,speed:29,lift:23,height:10,runout:262,grind:136},
  {id:'lava',key:'Space',name:'Lava River',move:'Eruption',action:'Boost at the third ring',
    width:144,speed:30,lift:28,height:14,runout:340}
];
export const jumpAt=lap=>jumps[index(lap)];
export const regionId=r=>r.name.toLowerCase().replaceAll(' ','-');
