import { Geo } from './geometry.js';
import { TAU } from './course.js';

// The top two quarters of shell.webp are the front and back of the
// jacket, the lower pair are the sleeve and snow pants. Keep a gutter
// inside each piece for mip filtering. A row is height, half-width,
// half-depth, occlusion and the fraction down the pattern.
function tailor(g,rows,n,panel,side=1) {
  const torso=panel==='body',hood=panel==='hood',leg=panel==='pants';
  let prev;
  for(let j=0;j<rows.length;j++){
    const [y,rx,rz,ao,v,z=0]=rows[j];
    const row=[];
    for(let i=0;i<=n;i++){
      const a=(i/n-.25)*TAU;
      // Buckle the silhouette where the shell bunches up. The angles
      // are shared by the adjoining edges, even at the UV seam.
      const crease=Math.cos(5*a+j*2.2)*.024+Math.sin(3*a-j*1.72)*.047;
      const fold=1+crease*(torso?.6:1);
      const drop=hood?-.059*Math.cos(a):Math.sin(a*3+j*1.3)*.009*(torso?1:3);
      const pos=[rx*fold*Math.sin(a),y+drop,z+rz*fold*Math.cos(a)];
      const edge=1-(torso?.21:.06)*Math.sin(a)**6;
      const value=ao*edge;
      row.push({pos,value,u:i/n,v});
    }
    const uv=(p,back)=>{
      if(torso)return [back?.515+(p.u-.5)*.94:.012+p.u*.976,.985-p.v*.47];
      const t=side<0?1-p.u:p.u;
      if(hood)return [.69+t*.29,.96-p.v*.38];
      return [(leg?.51:.012)+t*.477,.488-p.v*.474];
    };
    if(prev)for(let i=0;i<n;i++){
      for(const p of [prev[i],prev[i+1],row[i+1],row[i+1],row[i],prev[i]]){
        const f=p.value;
        g.vertex(p.pos,[f,f,f],uv(p,i>=n/2));
      }
    }
    if((torso||hood)&&(!j||j===rows.length-1)){
      for(let i=2;i<n;i++){
        const k=ao*.71;
        for(const p of [row[0],row[j?i-1:i],row[j?i:i-1]])
          g.vertex(p.pos,[k,k,k],uv(p,false));
      }
    }
    prev=row;
  }
}

export function anorak(body,shell,trim) {
  const coat=new Geo();
  tailor(coat,[
    [-.097,.217,.153,.32,1],[-.083,.259,.18,.69,.977],[-.062,.269,.183,1,.94],
    [.002,.26,.171,.72,.84],[.054,.271,.183,.99,.75],[.083,.258,.172,.84,.704],
    [.177,.252,.178,.99,.54],[.29,.259,.18,.96,.369],[.367,.265,.178,.83,.24],
    [.421,.253,.158,1,.15],[.48,.178,.136,.8,.078],[.527,.131,.126,.53,.01]
  ],20,'body');
  // Folded hood sitting on the shoulder blades.
  tailor(coat,[
    [.325,.077,.047,.36,.92,-.155],[.377,.183,.08,.71,.8,-.148],
    [.434,.221,.112,1,.59,-.143],[.467,.204,.113,.83,.4,-.144],
    [.515,.214,.121,1.06,.27,-.118],[.539,.189,.109,.86,.19,-.104],
    [.517,.17,.106,.34,.08,-.09]
  ],16,'hood');
  coat.mesh(shell,body);
  const g=new Geo();
  g.rings([[.464,.135,.118],[.542,.149,.135],[.59,.133,.128]],'#131a27',14);
  // Embroidered mountain badge follows the back of the shell.
  const p=(x,y)=>[x,y,-.189+x*x*1.22];
  const snow='#fffcf0';
  g.tri(p(.085,.156),p(.011,.24),p(-.054,.156),snow);
  g.tri(p(-.017,.156),p(-.051,.21),p(-.094,.156),snow);
  g.tri([.044,.154,-.191],[.011,.197,-.193],[-.021,.154,-.191],'#d74709');
  for(const s of [-1,1]) {
    // Drawcord anchored at the collar. Short lower zip pockets.
    g.pipe([s*.067,.48,.135],[s*.074,.398,.181],.004,'#142136',4);
    g.pipe([s*.074,.398,.181],[s*.074,.385,.185],.006,'#bcc5c9',4);
    g.pipe([s*.166,.133,.15],[s*.117,.017,.164],.005,'#321b18',4);
  }
  g.mesh(trim,body);
}

function piece(parent,mat,side,panel,rows) {
  const g=new Geo();
  tailor(g,rows,12,panel,side);
  return g.mesh(mat,parent);
}

// Cuffs overlap the next section at a bent joint. Each piece still
// stretches from the same two skeleton points on a grab or wipeout.
export function outfit(parent,mat,pants,s) {
  const top=piece(parent,pants,s,'pants',[
    [-.22,.083,.092,.36,.0],[.014,.141,.145,.55,.03],[.2,.146,.154,.79,.15],
    [.36,.143,.14,.96,.235],[.45,.141,.139,.93,.28],[.63,.143,.15,1,.36],
    [.82,.128,.128,.74,.44],[.94,.139,.139,1,.5],[1.14,.107,.107,.74,.54],
    [1.22,.069,.07,.55,.57]
  ]);
  const calf=piece(parent,pants,s,'pants',[
    [-.2,.083,.084,.46,.46],[-.047,.138,.134,.86,.52],[.125,.135,.133,1,.6],
    [.28,.119,.114,.76,.66],[.37,.133,.136,.95,.7],[.51,.13,.123,.88,.75],
    [.668,.136,.14,1,.84],[.76,.121,.13,.76,.89],[.87,.13,.14,.91,.95],
    [.91,.116,.128,.6,1]
  ]);
  const upper=piece(parent,mat,s,'sleeve',[
    [-.28,.036,.04,.86,0],[-.18,.091,.09,1,.04],[-.049,.116,.119,1,.097],
    [.15,.122,.118,.93,.18],[.26,.114,.114,1,.26],[.45,.111,.119,.91,.31],
    [.66,.104,.1,.98,.39],[.8,.109,.11,.89,.42],[.92,.10,.095,.83,.46],
    [1.1,.09,.09,.71,.51],[1.19,.06,.056,.55,.54]
  ]);
  const lower=piece(parent,mat,s,'sleeve',[
    [-.19,.051,.052,.45,.43],[-.06,.094,.085,.77,.48],[.08,.101,.097,.93,.51],
    [.22,.092,.095,.79,.58],[.37,.106,.11,1,.66],[.58,.095,.093,.96,.72],
    [.69,.093,.09,.77,.82],[.79,.098,.1,1,.89],[.95,.084,.08,.89,.96],
    [.985,.081,.076,.48,1]
  ]);
  return {upper,lower,top,calf};
}
