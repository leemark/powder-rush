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
export const regionAt=lap=>regions[(lap-1)%regions.length];
