(()=>{var xn=[{name:"Alpine Dawn",sky:"mega-park",light:6,glow:[.078,.785,.6,"#ffb673",.37],accent:"#ffe394"},{name:"Whiteout",sky:"whiteout",light:5,glow:[.12,.86,.64,"#f4f9ff",.42],accent:"#d6f9ff",paint:{snow:"#f2f8ff",shade:"#809fbc",shadeDeep:"#465e7d",fog:"#d3e1eb",flags:"#ff521b",second:"#155690",sun:"#dbf2ff"}},{name:"Moonlit Forest",sky:"moonwood",light:2,glow:[.728,.863,.48,"#7dc6ff",.27],accent:"#5fffcf",paint:{snow:"#a9d9fc",shade:"#335895",shadeDeep:"#192f62",fog:"#34568c",flags:"#ef4bb1",second:"#28ffd0",sun:"#a6d9ff"}},{name:"Neon Heights",sky:"afterglow",light:4,accent:"#ff90ed",paint:{snow:"#dadeff",shade:"#5651b4",shadeDeep:"#2f2a78",fog:"#7d67ab",flags:"#ff33b6",second:"#20f9ff",sun:"#ffd7fa"}},{name:"Frozen Falls",sky:"icefalls",light:0,glow:[.871,.955,.67,"#beffff",.53],accent:"#72f6ff",paint:{snow:"#f8ffff",shade:"#53afd7",shadeDeep:"#116591",fog:"#89d7fa",flags:"#ff395a",second:"#0454b8",sun:"#efffff"}},{name:"Caldera",sky:"caldera",light:1,glow:[.23,.81,.71,"#ff7030",.39],accent:"#ffb267",paint:{snow:"#ffdabd",shade:"#a46c81",shadeDeep:"#5b344e",fog:"#a4505c",flags:"#ff5328",second:"#532184",sun:"#ffa063"}}],Bp=i=>(i-1)%xn.length,Kc=i=>xn[Bp(i)],Ie=9,pr=[{id:"express",key:"X / V",name:"Glacier Express",move:"Train flip",action:"Flip over the train",width:80,speed:27,lift:22,height:10.6,runout:224},{id:"cyclone",key:"C",name:"Storm Eye",move:"Wind lift",action:"Grab in the turbine",width:102,speed:27,lift:24,height:11,runout:278},{id:"timber",key:"Space",name:"Timberline",move:"Branch hop",action:"Hop to the high branch",width:88,speed:25,lift:21,height:10,runout:236,grind:112},{id:"neon",key:"Z",name:"Neon Break",move:"Pixel smash",action:"Spin through the sign",width:116,speed:32,lift:21.5,height:12,runout:282},{id:"falls",key:"Space",name:"Icefall",move:"Ice slingshot",action:"Pop on gold",width:108,speed:29,lift:23,height:10,runout:262,grind:136},{id:"lava",key:"Space",name:"Lava River",move:"Eruption",action:"Boost at the third ring",width:144,speed:30,lift:28,height:14,runout:340}],Op=i=>pr[Bp(i)],zp=i=>i.name.toLowerCase().replaceAll(" ","-");var mr=(i,t)=>Math.log1p(46e-5*i*t)/46e-5;var va=2*Math.PI,Fn=i=>i*i*(3-2*i),Gp=(i,t,e)=>{let n=Math.hypot(i,t,e);return[i/n,t/n,e/n]},Hp=(i,t)=>Gp(i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]),rn=.79,fe=-.19,qe=80,os=i=>1-Fn(Math.min(1,i/18));function gr(i,t,e,n,s,r=1){let o=[],a=i==="loop",c=a?72:r===2?128:98,l=(h,f,u,d)=>o.push({x:s*h,s:e+f,h:u,up:d});if(a){let f=c-56,u=-n*.42,d=u/(n+f/va),g=x=>-6*Fn(x)+d*28*x*x*(x-1);for(let x=0;x<24;x++){let m=x/24;l(g(m),m*28,1.85*Fn(m),[0,1,fe*os(m*28)])}for(let x=0;x<=128;x++){let m=x/128,p=va*m;l(-6*Math.cos(Math.PI*m)+u*Math.sin(p),28+f*m+n*Math.sin(p),1.85+n*(1-Math.cos(p)),[0,Math.cos(p),Math.sin(p)])}for(let x=1;x<=24;x++){let m=1-x/24;l(-g(m),c-m*28,1.85*Fn(m),[0,1,fe*os(m*28)])}}else{let h=128*r;for(let f=0;f<=h;f++){let u=f/h,d=va*r*Fn(u),g=n*(1-Math.cos(d))+4.85*Math.sin(u*Math.PI)**2,x=os(c*Math.min(u,1-u));l(n*Math.sin(d),c*u,g,[-s*Math.sin(d)*(1-x),x+Math.cos(d)*(1-x),fe*x])}o[h].x=o[h].h=0}return of({type:"stunt",kind:i,name:t,x:0,s:e,len:c,hand:s,turns:r,path:o,loop:a,stunt:!0})}function of(i){let{path:t}=i,e=0;for(let n=0;n<t.length;n++){let s=t[n],r=t[n-1]||s,o=t[n+1]||s;e+=Math.hypot(s.x-r.x,s.h-r.h+fe*(s.s-r.s),s.s-r.s),s.at=e,s.tangent=Gp(o.x-r.x,o.h-r.h+fe*(o.s-r.s),r.s-o.s),s.side=Hp(s.tangent,s.up),s.up=Hp(s.side,s.tangent)}return i.length=e,i}var ao=[{secret:"lift",name:"Skywire",action:"Hop to gondola",move:"Gondola hop",height:21},{secret:"ice",name:"Ice Vault",action:"Ride the ceiling",move:"Ice inversion",height:11},{secret:"roofs",name:"Rooftop Run",action:"Jump the chimney",move:"Chimney hop",height:13},{secret:"slide",name:"Avalanche Alley",action:"Beat the slide",move:"Avalanche escape",height:16}],oo=.32,Zc=90;function xx(i,t,e,n){let s=ao[n],r=i.s,o=i.len+32,a=(h,f,u)=>Fn(Math.max(0,Math.min(1,(h-f)/(u-f)))),c=h=>{let f=[];for(let u=0;u<=100;u++){let d=u/100,g=a(d,0,.32),x=a(d,.62,1),m=(Math.abs(e)+(31-Math.abs(e))*g)*(1-x),p=s.height*a(d,0,.28)*(1-a(d,.65,1)),y=[0,1,fe];if(d>=oo&&d<=.76){let _=(d-oo)/(.76-oo);if(s.secret==="ice"){let v=h?va*Fn(_):-Math.sin(_*va)*1.33*Math.sin(_*Math.PI);m+=6.8*Math.sin(v),p+=6.8*(1-Math.cos(v)),y[0]=-t*Math.sin(v),y[1]=Math.cos(v)}else if(h){let v=Math.min(1,Math.min(_,1-_)/.405),M=Fn(v),w=s.secret==="lift";m+=(w?6.6:s.secret==="slide"?10:4)*M,p+=(w?3.8:s.secret==="slide"?7:5.7)*v+4*v*(1-v)*(w?2.45:3)}}f.push({x:t*m,s:r+o*d,h:p,up:y})}return of({type:"stunt",stunt:!0,...s,route:n,x:e,s:r,len:o,hand:t,path:f,turns:1})},l=c(!1);return l.high=c(!0),l}var af=i=>1-Fn(Math.min(1,i/36)),cf=.39,_a=(i,t)=>!!i?.high&&t.progress<=(i.runIn?cf:oo);function Wp(i,t,e=!1){let{jump:n,start:s}=i,{grind:r,height:o}=n,a=n.id==="falls",c=[];for(let h=0;h<=160;h++){let f=h/160,u=(y,_)=>Fn(Math.min(1,Math.max(0,(f-y)/(_-y)))),d=Math.sin(Math.PI*u(.33,.92)),g=Math.max(0,(f-.77)/.23),x=g*g*(1.74-.74*g),m,p;if(a)p=t*5*d,m=12*u(.27,.46)-28*u(.47,.67)+(16+o)*x;else{let y=e?u(.4,.57)*(1-u(.71,.89)):0;p=t*(6*d-12*y),m=3.6*u(.32,.63)+(o-3.6)*x+6.7*y,e&&f>.4&&f<.57&&(m+=2.7*Math.sin(Math.PI*(f-.4)/.17))}c.push({x:p,s:s+r*f,h:m,up:[0,1,fe]})}let l=of({type:"stunt",stunt:!0,runIn:i,name:a?"Waterfall grind":"Cedar grind",x:0,hand:t,s,len:r,path:c,turns:1});return!a&&!e&&(l.high=Wp(i,t,!0)),l}function as(i,t,e=0){let n=i.path,s=0,r=n.length-1;for(;r-s>1;){let f=r+s>>1;n[f].at<=t?s=f:r=f}let o=n[s],a=n[r],c=Math.max(0,Math.min(1,(t-o.at)/(a.at-o.at))),l=(f,u)=>f+(u-f)*c,h={x:l(o.x,a.x),s:l(o.s,a.s),h:l(o.h,a.h),lo:s,t:c};if(e&&i.runIn)h.x+=e*af(t);else if(e&&t<18){let f=d=>e*l(os(o.at)*o.side[d],os(a.at)*a.side[d]),u=-f(2);h.x+=f(0),h.h=Math.max(0,h.h+f(1)-u*fe),h.s+=u}return h}function ba(i){return i.rail?.stunt?i.rail.s+i.rail.len*i.grind.progress:i.s}function yx(){return{tracks:[gr("loop","Sky loop",44,17,1),gr("twist","Corkscrew",458,6.6,1),gr("loop","Switch loop",896,21,-1),gr("twist","Double helix",1112,6.3,-1,2),gr("loop","Summit loop",1588,23,1),gr("twist","Twin spiral",1800,7,1,2)],jumps:[[256,76,"First light"],[692,84,"Glacier gap"],[1376,94,"Cloud nine"],[2064,100,"Last flight"]]}}var Vp=[["loop","gap"],["twist","loop"],["gap","double"],["loop","gap","twist"],["gap","loop"],["double","gap"],["loop","twist","gap"],["gap","loop","double"]];function vx(i,t,e){let n=Op(i+e),s=i===1,r=[],o=[],a=s&&e?["gap","loop"]:Vp[(i-1)%Vp.length],c=a[0]==="gap"?136:s?44:108,l=i%2?1:-1;for(let h of a.includes("gap")?a:[...a,"gap"])if(h==="gap"){let f=n.width+(s?0:2*Math.floor(t()*7)-6);c+=n.grind||0,o.push([c,f,n.name,n]),c+=n.runout}else{let f=h==="loop",u=h==="double",d=f?s?17:17+Math.floor(t()*7):6+t()*1.25,g=f?s?"Sky loop":l>0?"Summit loop":"Switch loop":u?l>0?"Twin spiral":"Double helix":"Corkscrew",x=gr(f?"loop":"twist",g,c,d,l,u?2:1);r.push(x),c+=x.len+140,l=-l}return{tracks:r,jumps:o,pipeStart:Math.ceil(c/qe)*qe,walls:s?3:2+Math.floor(t()*3)}}function qp(i,t,e,n,s=0){let{tracks:r,jumps:o,...a}=e?vx(e,n,s):yx(),c=[],l=[];e>1&&i("boost",0,12,{len:11,w:8});let h=(u,d,g,x)=>{for(let m=0;m<g;m++)i("bolt",d,u+m*x,{h:1.14})};for(let u of r){t.push(u),h(u.s-29,0,5,5.2);for(let d of[-1,1]){let g=d*12.6;if(d===u.hand){let x=u.s+(u.loop?61:14);i("ramp",g,x,{w:6.85,len:16,mega:!0,height:4.5}),i("hoop",g,x+26,{radius:2.85,h:13.1})}else if(e){let x=xx(u,d,g,(e-1+l.length*2)%ao.length);l.push(x),t.push(x)}else i("rail",g,u.s+5,{len:u.len*.68,curve:!0});h(u.s-19,g,3,5.5)}}let f=null;for(let[u,d,g,x]of o){let m=u-(x?.grind||0),p={s:u,start:m,width:d,end:u+d,name:g,jump:x};c.push(p),x?.grind?(f=Wp(p,e%2?1:-1),t.push(f)):i("ramp",0,u,{gap:p,xl:!0,mega:!0,w:37,len:32,height:x?.height||10.6}),h(m-60,0,5,5.5);let y=[[24,27.35],[54,36.15],[86,30.35]];if(x&&x.id!=="express"){let{speed:_,lift:v,height:M}=x;y=[.42,.94,1.39].map(w=>{let T=w*v/9.81,P=mr(_,T),b=M+(v+.74)*T-9.81*T*T/2+.9+fe*(_*T-P);return[P,b]})}x&&(p.gate=u+y[1][0],p.eye=y[1][1],p.lastRing=u+y[2][0]);for(let[_,v]of y)i("hoop",0,u+_,{h:v,radius:4.15,gap:p})}return{...a,tracks:r,gaps:c,routes:l,feeder:f,inGap:u=>c.some(d=>u>d.start&&u<d.end)}}var U=(i,t,e)=>Math.max(t,Math.min(e,i)),Lt=(i,t,e)=>i+(t-i)*e,_t=i=>i*i*(3-2*i),Yt=(i,t,e,n)=>Lt(i,t,1-Math.exp(-e*n)),be=Math.PI*2;function Ae(i){return()=>(i=Math.imul(i,1664525)+1013904223|0,(i>>>0)/4294967296)}var Be=[{name:"Bluebird Peak",id:"peak",level:"Easy",icon:"sun",seed:176,speed:21,length:1600,medals:[15e3,45e3,95e3],snow:"#fffef8",shade:"#82a8d4",shadeDeep:"#587bac",fog:"#93b9db",tree:"#13486a",rock:"#4d7198",flags:"#ff4d19",second:"#0071ed",sky:"#0060ce",rail:"#0758cf",sun:"#fff5dd",lines:[[57,"K0"],[133,"B-7 R5"],[208,"P-10 K0 K10"],[292,"R-8 K5"],[362,"K-4 P8"],[440,"K-11 R0 B10"],[525,"B0"],[615,"R-7 K6"],[692,"K-10 P0 K10"],[778,"R-11 K-1 R9"],[847,"K-10 T-2 B7"],[927,"B-5 R9"],[1015,"K-9 R0 K9"],[1092,"P-6 K5"],[1160,"B0"],[1250,"K-10 L0 R9"],[1318,"R-7 B6"],[1400,"B-7 K6"],[1500,"K-11 B0 K11"]]},{name:"Ember Pass",id:"sunset",level:"Medium",icon:"sunset",seed:214,speed:23,length:1950,medals:[25e3,65e3,14e4],snow:"#ffe6c4",shade:"#8078a6",shadeDeep:"#5c528e",fog:"#d89da7",tree:"#382d67",rock:"#644f77",flags:"#fc3075",second:"#5435bf",sky:"#6350b2",rail:"#602392",sun:"#ffce88",lines:[[60,"R-11 B0 R11"],[150,"B-8 T0 K9"],[230,"P-9 R0 K10"],[295,"K-10 K0 R10"],[370,"R-12 B-2 P10"],[458,"K-10 L0 K8"],[530,"K-8 R1 K10"],[600,"R-9 K1 T10"],[678,"B-9 B8"],[767,"R-11 K-1 R9"],[842,"K-9 R0 K10"],[914,"P-10 K-1 T9"],[990,"B-8 R6"],[1080,"T-9 R0 B10"],[1164,"K-11 R-1 K9"],[1239,"R-9 B1 P12"],[1324,"B-10 R2 K12"],[1419,"P-10 K0 R10"],[1489,"K-9 T-2 K8"],[1564,"B-8 R6"],[1656,"R-9 L1 B10"],[1746,"P-11 K-2 K8"],[1836,"B-9 B8"]]},{name:"Aurora Ridge",id:"aurora",level:"Expert",icon:"moon",seed:537,speed:25,length:2300,medals:[4e4,9e4,18e4],snow:"#c5e3ff",shade:"#465e9a",shadeDeep:"#263f78",fog:"#394a7c",tree:"#121746",rock:"#302862",flags:"#fb3182",second:"#20f3ff",sky:"#171951",rail:"#fd357b",sun:"#cacfff",lines:[[59,"K-10 R0 B10"],[146,"K-10 B1 R11"],[236,"B-9 T0 K8"],[324,"R-11 K-1 L9"],[398,"K-10 T0 R9"],[474,"P-9 B0 K11"],[562,"R-10 T-1 B9"],[653,"B-9 R1 K11"],[741,"K-10 R0 K10"],[816,"P-10 K-1 R9"],[892,"K-10 R0 T9"],[966,"T-9 B1 R11"],[1050,"R-12 K-2 B10"],[1146,"B-10 R2 T10"],[1234,"K-11 L0 K9"],[1312,"R-10 B0 K11"],[1400,"P-9 K0 R9"],[1479,"K-11 T-1 B8"],[1569,"B-9 R4"],[1659,"R-10 K-1 T9"],[1734,"K-9 R1 K10"],[1811,"R-11 L-2 B9"],[1902,"B-10 R1 K11"],[1996,"T-9 K0 R9"],[2070,"P-10 R0 K9"],[2175,"K-11 B0 K11"]]},{name:"Big Air",id:"clouds",level:"Freestyle",icon:"bolt",seed:1442,speed:22,length:1850,medals:[1e5,225e3,45e4],snow:"#fffdf4",shade:"#8baee0",shadeDeep:"#5c77ac",fog:"#b6cce5",tree:"#17508a",rock:"#5567a3",flags:"#e33285",second:"#5838cf",sky:"#008bff",rail:"#5d32d8",sun:"#fff4d9",lines:[[48,"R-11 X0 R11"],[158,"K-11 X0 K11"],[268,"R-10 X0 B11"],[378,"B-11 X0 R11"],[488,"P-10 X0 K11"],[598,"R-11 X0 P10"],[708,"K-11 X0 K11"],[818,"R-11 X0 R11"],[928,"B-11 X0 P11"],[1038,"P-10 X0 K11"],[1148,"R-10 X0 R10"],[1258,"B-11 X0 K11"],[1368,"K-11 X0 B11"],[1478,"R-11 X0 P10"],[1588,"B-11 X0 R10"],[1698,"B-11 X0 B11"]]},{name:"Halfpipe",id:"halfpipe",level:"Freestyle",icon:"pipe",pipe:!0,seed:3917,speed:18,walls:18,medals:[1e5,6e5,15e5],snow:"#e7f4ff",shade:"#5477aa",shadeDeep:"#2f5585",fog:"#5874a4",tree:"#132960",rock:"#485d9e",flags:"#ff2675",second:"#06e5ff",sky:"#282bb5",rail:"#3153c3",sun:"#ffe5fb"},{name:"Pipe City",id:"pipe-city",level:"5 pipes",icon:"city",pipe:!0,seed:6238,speed:19,walls:20,medals:[175e3,9e5,25e5],snow:"#ffecd6",shade:"#7284b4",shadeDeep:"#4b5984",fog:"#b7aed1",tree:"#192c68",rock:"#3f528c",flags:"#ff3066",second:"#993eff",sky:"#3650bf",rail:"#4b4dcb",sun:"#ffe0bd",colors:["#963cff","#00cbcf","#ff6729","#0088ff","#ff266a"]},{name:"Mega Park",id:"mega-park",level:"Stunts",icon:"loop",megaPark:!0,seed:76476,speed:28.8,length:2290,medals:[195e3,405e3,68e4],snow:"#fff1da",shade:"#8598c6",shadeDeep:"#50618e",fog:"#c4bbd4",tree:"#284675",rock:"#394977",flags:"#fc3067",second:"#0b9add",sky:"#3167aa",rail:"#16357e",sun:"#ffdebd",lines:[]}],jc=18,Jc=8,ci=1/120,Vt={radius:jc,flat:Jc,rim:Jc+jc,arc:Jc+Math.PI*jc/2,popLine:Jc+jc*.65,maxAir:56,boostedMax:66,gap:20};function Ui(i){let{radius:t,flat:e,arc:n}=Vt,s=Math.sign(i);if(Math.abs(i)<=e)return{x:i,h:0,angle:0};let r=(Math.min(Math.abs(i),n)-e)/t;return{x:s*(e+t*Math.sin(r)),h:t*(1-Math.cos(r)),angle:r*s}}function Xp(i,t){let{flat:e,radius:n,rim:s}=Vt,r=i.colors?.length||1,o=2*s+Vt.gap,a=Array.from({length:r},(u,d)=>(d-(r-1)/2)*o),c=a.at(-1)+s,l=()=>0,h=u=>(i.megaPark?fe:-.165)*u,f=u=>{if(Math.abs(u)>c)return n-Math.max(0,Math.abs(u)-c-26)*.27;let d=Math.abs(u-Math.round(u/o)*o);if(d>s)return n-Math.min(5.5,(d-s)*1.75);let g=Math.max(0,d-e);return n-Math.sqrt(Math.max(0,n*n-g*g))};return{...i,index:t,pipes:r,centers:a,spacing:o,half:c,center:l,slope:h,bank:f,floor:(u,d)=>h(d)+f(u),objects:[]}}function Qc(i=0,{lap:t=0,tail:e=null,startRegion:n=0}={}){let s=t&&Be[i].megaPark?Kc(t+n):null,r=s?{...Be[i],...s.paint,region:s}:Be[i];if(r.pipe)return Xp(r,i);let o=[],a=(v,M,w,T)=>o.push({type:v,x:M,s:w,...T}),c=t?r.seed+Math.imul(t,2654435761)>>>0:r.seed,l=Ae(c),h=18,f=r.megaPark?()=>0:v=>{let M=i===3?.73:1+i*.24;return(14*Math.sin(v*.0104)-9.5*Math.sin(v*.016+.3)+7.1*Math.sin(v*.025-.6))*M},u=r.megaPark?v=>fe*v:v=>-.218*v+2.9*Math.cos(v/47)+1.1*Math.sin((v-20)/19)+(i===3?.85:i)*1.12*Math.sin(v/31),d=r.megaPark?qp(a,o,t,l,n):null,g=t&&r.megaPark?Xp({...r,pipe:!0,seed:c,speed:19,colors:Be.find(v=>v.id==="pipe-city").colors,walls:d.walls},i):null,x=(v,M)=>{let w=Math.max(0,Math.abs(v)-13.5);if(!w)return 0;let T=1+.23*Math.sin(.017*M);if(d)for(let b of d.gaps)T*=_t(U(Math.max(b.start-M,M-b.end)/18,0,1));if(w<=3)return w*w*.132*T;if(w<5){let b=Math.min(1,(w-3)/1.5);return(1.188*(1+b)+.924*(1-Math.sqrt(1-b*b)))*T}let P=(w-5)*(.036+.095*Math.sin(M*.034+Math.sign(v)*.9));return 3.3*T+P*(d?T:1)},m=v=>_t(U(Math.max((v-d.pipeStart+qe)/qe,e?1-v/qe:0),0,1)),p=g?(v,M)=>{let w=m(M);if(w===0)return x(v,M);let T=g.bank(v+(M<qe&&e?e.x:0));return w===1?T:Lt(x(v,M),T,w)}:x,y=(v,M)=>u(M)+p(v,M);for(let v=0;v<r.lines.length;v++){let[M,w]=r.lines[v],T=w.split(" ");for(let[P,b]of T.entries()){let S=b[0],A=Number(b.slice(1));if(["K","B","X"].includes(S)){let N=S==="X",V=S==="B"||N;if(a("ramp",A,M,{xl:N,mega:V,w:N?11.5:v===0&&!i?10.4:V?8.6:7.3,height:N?5.2:V?3.5:2.25,len:N?18.5:V?14.5:11}),V||v===0||(v+P+i)%4===0){let j=(N?25:V?22:16)*r.speed/21,nt=(N?3.18:V?2.46:1.95)*r.speed,ht=Lt(f(M),f(M+nt),j/nt),mt=u(M)+j*(u(M+1)-u(M-1))/2-u(M+j);a("hoop",A+ht-f(M+j),M+j,{h:(N?16.15:V?10.72:7.63)+mt,radius:2.85})}}if(S==="R"&&a("rail",A,M-6,{len:18+l()*7,curve:v%3===0}),S==="P"&&a("boost",A,M-9,{len:11,w:6}),S==="T"&&a("pine",A,M,{radius:1.35,height:6.6}),S==="L"&&a("log",A,M,{radius:3.5,height:1.1}),S==="L"||S==="T"||(i===3?S!=="X":P>0&&(P+v)%2)||v===0&&A!==0&&i===0)continue;let C=S==="X"?23:S==="B"?19:16,L=v===0||i===3?0:(l()-.5)*7;for(let N=0;N<4;N++)a("bolt",A+L*N/3,M-C-N*6,{h:1.15})}}if(!d)for(let v=115;v<r.length-80;v+=112){let M=l()>.5?1:-1;for(let w=0;w<5;w++){let T=M*(14+w*.7),P=v+w*5;a("bolt",T,P,{h:1.25+p(T,P)})}}g||a("finish",0,r.length,{}),o.sort((v,M)=>v.s-M.s),o.forEach((v,M)=>v.key=M);let _={...r,...d,index:i,seed:c,half:h,center:f,slope:u,floor:y,bank:p,objects:o};return g&&Object.assign(_,{lap:t,city:g,tail:e,blend:m,startRegion:n,length:1/0,stops:[...d.tracks,...d.gaps].sort((v,M)=>v.s-M.s),centers:g.centers,colors:g.colors,pipes:g.pipes}),_}var Bn=1.65;function li(i,t,e=i.x,n=null){let s=U(1+(t-i.s)/i.len,0,1),r=U((Math.abs(e-i.x)-i.w*.5)/Bn,0,1),o=i.height*s*(.25+.75*s),a=1-_t(r);return n&&(n.along=i.height*(.25+1.5*s)*a/i.len,n.across=-Math.sign(e-i.x)*o*6*r*(1-r)/Bn),o*a}function tl(i,t,e,n){if(t<i.s-i.len||Math.abs(e-i.x)>i.w*.5+Bn)return 0;let s=li(i,t,e);return s>n+(t>=i.s?.2:0)?s:0}function Ni(i,t){return t<i.s?1.06*U(1+(t-i.s)/3.6,0,1):1.06+(i.curve?Math.sin(U((t-i.s)/i.len,0,1)*Math.PI)*1.24:0)}function el(i,t,e,n,s){let r=i.s-t;if(s>0||r>=3.6||r<=2-i.len||Math.abs(i.x-e)>=1.5)return null;let o=Ni(i,t);return n>o+.18||r<=-.68&&n<o-.23?null:o}function $p(i,t){return i.medals.reduce((e,n)=>e+(t>=n?1:0),0)}var cs=["chill","sport","pro"],co=1.3,Ma=.72,yn=.16,Rs=.46,il=.2,Cs=.25,Yp=.98,nl=.75,_x=.23,xr=i=>i.difficulty!=="chill";function lf(i,t){i.lastTrick=i.t,i.inputLeft=t,i.stomp&&i.stomp!=="early"&&(i.stomp="held")}function Kp(i,t){let e=i.air;if(i.difficulty!=="pro"||!e||e.stomp||i.crash)return;let n=i.remainingAir;n>co||e.t+n<nl||(e.stomp=n>Rs?"early":t?"held":n<=il?"perfect":"good")}function hf(i){i.stomp="",i.window=0,i.edge=0,i.inputLeft=void 0}function uf(i,t){return((i.difficulty==="chill"?68:i.difficulty==="pro"?41:48)-U(.26*(i.speed-20)+.32*(t-10),-3,6))*Math.PI/180}var ff=i=>be*(i*.55+_t(i)*.45);function df(i,t=0){let e=i.spin;if(!e.duration||e.t+t>=e.duration||i.flip.duration-i.flip.t>t||i.special&&i.specialLength-i.specialTime>t)return 0;let n=t?ff((e.t+t)/e.duration):Math.abs(e.angle);return e.sign*(be-n)}function Zp(i){return Math.max(i.flip.duration-i.flip.t,i.spin.duration-i.spin.t,i.special?i.specialLength-i.specialTime:0)}function jp(i,t,e,n){let s=i.air;t&&lf(s,e);let r=i.difficulty==="pro";e<=(r?Rs:Ma)&&s.t+e>=nl&&(!s.window&&(r||t)&&i.emit("landNow"),s.window+=n);let o=s.t-(s.lastTrick??-1),a=Math.min(1,Math.max(0,1-e/Ma));s.edge=a*Math.max(0,1-o/(r?.1:yn))}function sl(i){let t=i.air;if(!xr(i)||t.t<nl||t.window<_x)return"safe";if(i.difficulty==="pro")return!t.stomp&&i.remainingAir>il*.5?"safe":Zp(t)>0?"short":t.stomp||(t.lastTrick===t.t?"held":"missed");let e=t.t-(t.lastTrick??-1);return e?t.inputLeft>=yn?t.inputLeft<=Rs?"perfect":"safe":e<yn?"late":"safe":"late"}var On=i=>Object.hasOwn(Sa,i),Sa={late:"Release tricks sooner",early:"Wait for green",held:"Release tricks first",short:"Unfinished trick",missed:"Missed the landing",edge:"Caught an edge",obstacle:"Clipped an obstacle"};function Jp(i){let t=i.air;if(!xr(i)||!t||i.crash)return"";let e=i.remainingAir;if(e>co||t.t+e<nl)return"";let n=t.lastTrick===t.t,s=!t.approach&&!t.landingRail;if(i.difficulty==="pro"){let o=Zp(t);if(o>e+.006){let a=s&&df(t,e),c=i.pipe?0:Math.max(0,9.81*e-i.vh-t.gradeSpeed+i.speed*t.landingGrade+i.vx*t.landingCross);if(!a||Math.abs(a)>=uf(i,c))return!t.approach&&!t.boosted&&e>.065?"rescue":"short";if(t.stomp)return On(t.stomp)?t.stomp:"loose"}return t.stomp?o>0&&!On(t.stomp)?"finishing":t.stomp:n?e>Rs?"prepare":"release":e>Rs?"ready":"stomp"}if(t.lastTrick===void 0)return"";if(n)return e<yn?s&&e>=yn/2?"hurry":"late":e<=Ma?"release":"ride";let r=Math.max(t.inputLeft??0,e+t.t-t.lastTrick);return r<yn?s&&r>=yn/2?"loose":"late":"safe"}var pf=Math.PI/180,rl=14*pf;function ol(i){let t=i.yaw-(i.pipe?0:Math.atan2(i.vx,i.speed));return t-Math.round(t/Math.PI)*Math.PI}function Qp(i,t,e){let n=i.air,s=sl(i);if(e?.type==="rail"||e?.type==="stunt")return s;let r=s==="short"&&(n.stomp==="good"||n.stomp==="perfect")?df(n):0;if(Math.abs(r)>Math.PI/2)return s;let o=n.t-n.lastTrick,a=s==="late"&&o>=yn/2;if(On(s)&&!r&&!a)return s;let c=n.hit&&Math.abs(i.x)>Ie?Math.sign(i.x)*(i.difficulty==="chill"?19:32)*pf:0,l=t.angle+r-(a?n.edge*.84:0)+c,h=uf(i,t.normal);if(Math.abs(l)>=h||Math.abs(r)>h)return n.catchAngle=Math.abs(l)>=h?l:r,"edge";if(!a&&!r&&Math.abs(l)<rl)return s;let f=Math.sign(l)||1,u=Math.max(rl,Math.abs(l)),d=i.difficulty==="pro",g=i.difficulty==="chill",x=!g&&u>(d?24:30)*pf,m=(d?.72:.91)-.15*u/h;t.angle=f*u;let p=i.pipe?n.lastSteer:n.direction;return i.balance={air:n,side:f,start:u,angle:t.angle,limit:h,needsTap:x,assisted:g,spin:!!r,left:m,corrected:!1,leaning:!g&&p===f},"skid"}function mf(i,t){t===-i.side&&(i.corrected=!0)}function tm(i,t,e){mf(i,t),i.leaning=!i.assisted&&!i.corrected&&t===i.side;let n=Math.abs(i.angle);if(i.corrected||!i.leaning&&!i.needsTap){let s=i.corrected?3.4:1.1;if(i.angle=i.side*Math.max(0,n-s*e),!i.angle)return"saved"}else{let s=Math.min(1,e/i.left*(i.leaning?1.5:1));if(i.angle=i.side*(n+(i.limit-n)*s),i.left=Math.max(0,i.left-e),!i.left)return"edge"}}function em(i){let t=i.air;if(!i.spin)return t;let e=t.spin,n={...e,count:e.count+1,positive:e.positive+ +(e.sign>0),angle:0,duration:0,t:0};return{...t,spin:n,combo:t.combo+1,alley:t.alley||e.sign===-t.wall}}function Ps(i){i.edge=i.skid=i.yaw=i.across=i.along=0}function im(i,t,e){let n=i.course,s=Math.hypot(1,i.across),r=Math.hypot(i.speed,i.vx*s),o=Math.atan2(i.vx*s,i.speed),a=i.balance,c=!a&&n.megaPark&&!t&&Math.abs(i.x)<7&&n.tracks.some(C=>C.s>=i.s&&C.s-i.s<23);i.ramp&&n.objects[i.ramp.id].gap&&t*i.x>0&&(t*=_t(U((n.half-Math.abs(i.x))/6,0,1)));let l=Math.asin(Math.min(.59,13.5/Math.max(1,r))),h=c?Math.asin(U(-i.x*6.5/Math.max(1,r),-.55,.55)):t*l,f=Yt(i.yaw,h,c?24:t?14:19,e);a?i.yaw=o+a.angle:i.yaw+=U(f-i.yaw,-7*e,7*e);let u=r*Math.sin(i.yaw-o),d=U((Math.abs(u)-(a?1:4))/9,0,1);i.skid=Yt(i.skid,Math.max(d,i.brake),d>i.skid?14:7,e);let g=c?46:Math.min(38,r*r/5.25)*(1-.15*i.skid-.18*Math.max(0,i.squat)),x=a?u*.38:U(u*(c?22:15),-g,g),m=9.81*i.across/Math.hypot(1,i.across),p=U(o+(x-m*Math.cos(o))*e/Math.max(1,r),-.92,.92);i.edge=Yt(i.edge,U(.79*x/Math.max(1,g)+.65*Math.sin(p),-1,1),16,e);let y=-i.gradeAt(i.s),_=n.speed+4*i.tuck-10*i.brake+(i.rush?6:i.boost?5:0)+i.pump,M=9.81*.218*(.25+.75*(r/_)**2),w=9.81*y*Math.cos(p),T=i.boost||i.rush||i.brake>.05?2.9:r<_?1.08:.56,P=a?0:(_-r)*T*(i.ramp?.34:1),b=.36*i.edge*i.edge+6.5*i.skid*i.skid,S=Math.max(.1,r+U(w-M+P-b,-18,12)*e),A=S*Math.sin(p);i.vx=c?i.vx+U(A-i.vx,-46*e,46*e):A,i.speed=Math.sqrt(Math.max(.01,S*S-i.vx*i.vx)),i.vx/=s}function al(i,t){let{x:e,s:n,course:s}=i;t?.type==="ramp"?li(t,n,e,i):t?.type==="rail"?(i.along=(Ni(t,n+.08)-Ni(t,n-.08))/.16,i.across=0):(i.across=(s.bank(e+.02,n)-s.bank(e-.02,n))/.04,i.along=(s.bank(e,n+.1)-s.bank(e,n-.1))/.2)}function wa(i,t,e){if(!t&&!i.h&&!i.across&&!i.along)return;let n=i.vx*Math.hypot(1,i.across),r=!e&&!i.ramp?0:i.speed*i.gradeAt(i.s),o=r+i.along*i.speed+i.across*i.vx,c=i.speed*i.speed+i.vx*i.vx+o*o-2*9.81*(t-i.h);al(i,e),i.vx=n/Math.hypot(1,i.across);let l=r+i.along*i.speed+i.across*i.vx,h=i.speed*i.speed+i.vx*i.vx,f=Math.sqrt(Math.max(Math.min(1,49/h),c/(h+l*l)));i.speed*=f,i.vx*=f,i.h=t}function gf(i,t){i.ramp||(i.ramp={pop:!1,power:0});let e=i.ramp;e.id=t.key;let n=1+(i.s-t.s)/t.len,s=1-U(.18*i.speed/t.len,.25,.5);e.ready=n>=s,i.taps.jump&&(e.pop=!0,e.power=Math.max(e.power,_t(U((n-.25)/(s-.25),0,1))),i.taps.jump=0)}function nm(i,t,e){wa(i,e,t),gf(i,t);let{pop:n,power:s}=i.ramp,r=i.speed*i.along+i.vx*i.across,o=t.xl?3.45-U((i.speed-20)*.23,0,2):t.mega?1.28:1.06,a=n?1.05+1.25*s:0,c=U(r,0,i.speed*1.75*t.height/t.len+1.5)+o+a;i.launch(t.xl?"xl":t.mega?"mega":"ramp",c,n),n&&s===1&&i.emit("perfectPop")}function sm(i){let t=Math.abs(i.vx)*Math.hypot(1,i.across),e=U(t*.79,5.8,10.25)+(i.taps.jump?1.8:0);i.vx=0,i.bankLock=.87,i.launch("bank",e,!!i.taps.jump)}function rm(i,t){let e=ol(i);if(i.pipe)return{normal:0,angle:e};al(i,t);let{course:n,s,speed:r,vx:o,across:a,along:c}=i,l=(n.center(s+1)-n.center(s-1))*.5,h=i.gradeAt(s)+c,f=h-a*l,u=r*c+(o+r*(i.air.line-l)*(i.air.scale??1))*a;return{normal:Math.max(0,(u-i.vh)/Math.hypot(1,a,f)),angle:e,grade:h}}function om(i,t,e,n){let{normal:s,angle:r,grade:o}=t,a=Math.sin(r),c=e?Math.abs(a):Math.min(1,.45+Math.abs(a)),l=U(s/17+c*.32,0,1);if(i.impact=i.pipe?.13+c*.42:U(l,.07,1),i.rebound=.12+1.36*i.impact*(n?.9:1),i.pipe)return;let{speed:h,vx:f,along:u,across:d}=i,g=(h*u+f*d-i.vh)/(1+d*d+o*o),x=-o*g,m=U(.16*c*c+.044*l*l,0,.23);i.speed=Math.max(1,h*(1-m)+(x>0?Math.min(x*.38,1.4):x)),i.vx=(f-d*g)*(1-.52*c),i.skid=Math.max(i.skid,c),Math.abs(i.x)>i.course.half-.2&&i.x*i.across>0&&(i.bankLock=.48)}function am(i,t){i.rebound-=(i.squat*11+i.rebound*15)*t,i.squat=U(i.squat+i.rebound*t*11,-.05,.86)}function cm(i){let t=i.speed*i.along+i.vx*i.across,e=6.1+.45*i.tuck-.65*i.skid-.7*Math.max(0,i.squat);i.launch("ollie",e+U(t,-2.5,5))}var lm=(i,t,e)=>i.aim*e-(t-i.aim)*Math.expm1(-i.rate*e)/i.rate;function hm(i,t,e){if(!e)return U(i,-t,t);let n=Math.abs(i)-t+e;return n<=0?i:Math.sign(i)*(t-e*Math.exp(-n/e))}function bx(i){let{course:t,s:e,h:n,speed:s,air:r}=i;if(t.megaPark)return 0;let o=(i.vh+Math.sqrt(i.vh*i.vh+2*9.81*Math.max(0,n)))/9.81,a=i.vh+r.gradeSpeed;for(let l=0;l<3;l++){let h=e+mr(s,o),f=n+a*o-9.81*o*o/2+t.slope(e)-t.slope(h),u=9.81*o-a+i.gradeAt(h)*s/(1+46e-5*s*o);o=Math.max(.04,o+f/Math.max(2,u))}let c=mr(s,o);return(t.center(e+c)-t.center(e)-r.bend)/c}function Mx(i){let{course:t,air:e,speed:n}=i,s=t.center(i.s)+e.x,r=t.slope(i.s)+i.h,o=i.vh+e.gradeSpeed,a=[];for(let l=i.first;l<t.objects.length;l++){let h=t.objects[l];if(h.s>i.s+n*10+34)break;(h.type==="ramp"||h.type==="rail"||h.type==="stunt")&&(i.collected.has(h.key)||a.push(h))}let c=i.s;for(let l=1;l*ci<10;l++){let h=l*ci,f=mr(n,h),u=i.s+f,d=r+o*h-9.81*h*h/2-t.slope(u),g=hm(s+f*e.line+lm(e,e.vx,h)-t.center(u),t.half,e.room),x=t.bank(g,u),m=null,p=x;for(let y of a){if(y.s>u+34)break;let _=c<y.s&&u>=y.s;if(y.type==="ramp"&&c<y.s){if(_&&y.gap){m=y;break}let v=tl(y,u,g,x);v>p&&d<=v&&(p=v,m=y);continue}else if(y.type==="rail"&&y.s-u<3.6&&y.s+y.len>u){let v=o-9.81*h-i.gradeAt(u)*n/(1+46e-5*n*h);if(el(y,u,g,d,v)!==null){m=y;break}}else if(y.type==="stunt"&&_&&(y.runIn||Math.abs(g-y.x)<4.5&&d<=.25)){m=y;break}}if(m||d<=p){let y={course:t,x:g,s:u};return al(y,m),e.landingRail=m?.type==="rail"||m?.type==="stunt",e.landingGrade=i.gradeAt(u)+y.along,e.landingCross=y.across,h}c=u}return 10}function um(i,t){let e=i.air;e.x=i.x,e.vx=i.vx,e.room=U(i.course.half-Math.abs(i.x),0,3.4),e.direction=t,e.aim=t*Math.max(8.3,t*i.vx),e.rate=t?1.36:.12,e.remaining=Mx(i)}function lo(i){let t=i.air;t.gradeSpeed=i.speed*i.gradeAt(i.s),t.bend??(t.bend=0),t.line=bx(i),um(i,t.direction||0)}function fm(i,t,e){let{course:n,air:s}=i;s.direction!==t&&um(i,t);let r=mr(i.speed,e),o=i.s+r,a=r*s.line+n.center(i.s)-n.center(o);if(s.bend+=a,s.x+=a+lm(s,s.vx,e),s.vx=Yt(s.vx,s.aim,s.rate,e),i.x=hm(s.x,n.half,s.room),s.scale=i.x===s.x?1:s.room?(n.half-Math.abs(i.x))/s.room:0,s.gap?.jump){let d=Ie+.33*Math.max(0,Math.abs(o-s.gap.gate)-11);i.x=U(i.x,-d,d)}i.vx=s.vx*s.scale;let c=i.vh+s.gradeSpeed;i.h+=c*e-.5*9.81*e*e+n.slope(i.s)-n.slope(o),i.s=o,i.speed/=1+e*46e-5*i.speed,s.gradeSpeed=i.speed*i.gradeAt(o),i.vh=c-9.81*e-s.gradeSpeed,s.remaining=Math.max(0,s.remaining-e);let l=U((.95-s.remaining)/.44,0,1),f=Math.min(1,2*Math.abs(t))*(.34+.61*l)*(t-U(s.vx/8.3,-1,1)),u=Math.atan2(i.vx,i.speed)+(i.bankLock?0:U(f,-1.45,1.45));i.yaw=Yt(i.yaw,u,10,e),i.edge=Yt(i.edge,0,10,e),i.skid=Yt(i.skid,0,10,e)}var Ea=2500;function ho(i){let t=i.air;return t?.gap?.jump?.id==="lava"&&!t.hit&&i.s>=t.gap.lastRing-3&&i.s<=t.gap.lastRing+33&&Math.abs(i.x)<Ie}function yr(i){let t=i.air;t.signature||t.hit||(t.signature=t.gap.jump.move,i.emit("signature",t.signature))}function dm(i,t,e){let n=i.air,{gate:s,eye:r,jump:o,lastRing:a}=n.gap;if(o){if(t<s&&i.s>=s){let c=i.x+(e-i.x)*(i.s-s)/(i.s-t);Math.abs(c)>=Ie&&i.h<r+14?(n.hit=Math.sign(c),n.signature=null,i.vx=-n.hit*U(Ie/i.remainingAir,1.6,6.3),lo(i),i.emit("clipGate",n.hit)):Math.abs(c)<=Ie&&(o.id==="express"&&n.flip.count&&yr(i),o.id==="neon"&&(n.spin.duration||n.spin.count)&&yr(i),o.id==="cyclone"&&n.gripPose>.35&&yr(i))}o.id==="cyclone"&&n.signature&&t<a&&i.s>=a&&(i.vh=Math.max(4,i.vh+11),lo(i),i.emit("gust"))}}var Fi=(i,t)=>({label:i,test:t}),gi=Fi("Spin",i=>i.spins>0),Sx=Fi("Flip",i=>i.flips>0),Is=Fi("Frontflip",i=>i.front),Aa=Fi("Backflip",i=>i.back),zn=Fi("Grab",i=>i.grab),uo=Fi("Wild",i=>i.wild),yf=Fi("2 rings",i=>i.rings>=2),Ta=Fi("3 rings",i=>i.rings===3),_f=Fi("2 flips",i=>i.flips>=2),pm=Fi("3 flips",i=>i.flips>=3),cl=Fi("Link 2 rails",i=>i.rails>=2),mm=Fi("Link 3 rails",i=>i.rails>=3),ll=Fi("Transfer",i=>i.transfer),vf=Fi("Gold pop",i=>i.gold),wx=[[gi],[gi,zn],[gi,uo],[Is,gi],[vf,zn],[_f,gi],[vf,uo],[vf,Is,gi]],Ex=[[yf,gi],[yf,Sx],[Ta,gi],[Ta,Is],[Ta,_f],[Ta,_f,zn],[yf,pm,gi],[Ta,pm,gi]],Tx=[[Aa],[gi,zn],[cl],[cl,Aa],[cl,uo],[cl,gi],[mm],[mm,Is]],Ax=[[zn],[Is],[uo,gi],[Aa,zn],[Is,gi],[gi,zn,uo],[Is,zn],[Aa,gi,zn]],gm=[[Aa,ll],[Is,ll],[ll,uo],[ll,gi,zn]];function bf(i,t=null){let{course:e,flow:n,pipe:s}=i,r=n.streak,o=e.stops[n.stop];if(o){let d=!!o.width;return{where:d?"Canyon":"Stunt",goals:(d?Ex:wx)[r]}}let a=!!(t||i.balance?.air.wall),c=s&&(!s.ending||a)?s.hits-Number(a):0;if(!c)return{where:"First wall",goals:Tx[r]};let l=t||i.air||i.grind?.incoming||i.balance?.air,h=(l?.transfer?.from??s.lane)+(l?.wall??s.direction),u=h>=0&&h<s.centers.length&&r>=3&&c%2?gm[(r-3)%gm.length]:Ax[r];return{where:"Wall "+(c+1),goals:u}}function Mf(i,t,e){t??(t=e?.incoming);let n=t?.entry,s={spins:(t?.spin.count||0)+(e?.spin.count||0)+(n?.spins||0),flips:t?.flip.count||0,front:t?.flip.count>t?.flip.positive,back:t?.flip.positive>0,grab:t?.grabs.length||e?.moves.includes("Grab slide")||n?.grab,wild:t?.tricks.length||e?.handDone||n?.handplant,rings:t?.rings||0,rails:e?.number||n?.rails||0,transfer:!!t?.transfer,gold:n?.sweet||e?.sweet};return i.map(r=>!!r.test(s))}function hl(i,t){let e=i.flow;e?.pot&&(t||(e.cashed+=e.pot),e.streak=e.pot=0)}function xm(i){let t=i.flow.pot;hl(i,!0),i.emit("dareMiss",{pts:t})}function ym(i,t){let e=i.flow,n=i.course.stops[e.stop];if(n){if(n.width?t.gap!==n:!t.entry?.stunt&&!(t.kind==="mega"&&i.s>n.s))return}else if(!t.wall)return;let{goals:s}=bf(i,t);if(n&&e.stop++,!Mf(s,t).every(Boolean)){xm(i);return}e.wins++,e.pot=e.pot?2*e.pot:5e3,e.streak++,e.bestStreak=Math.max(e.bestStreak,e.streak);let r=e.pot,o=e.streak===8;o&&(i.score+=r,e.jackpots++,hl(i,!1)),i.emit("dareWin",{pts:r,jackpot:o})}function vm(i){let t=i.flow,e=i.course.stops[t.stop];!e||i.pipe?.ending||i.rail||i.air||i.balance||(i.pipe||i.s>e.s+(e.width||e.len))&&(t.stop++,i.fall||xm(i))}var Ls=[{id:"barrel",name:"Barrel roll",duration:.71,points:340,color:"#37e8ff",hint:"Roll a full turn sideways, like a stunt plane."},{id:"kick",name:"Kickflip",duration:.68,points:380,color:"#ffce18",hint:"Kick the board loose and flip it twice under your boots."},{id:"heli",name:"Helicopter",duration:.76,points:410,color:"#65fbd5",hint:"Float above your board while it spins three times."},{id:"orbit",name:"Orbit",duration:1.05,points:560,color:"#ff4f9b",hint:"Send a free-spinning board on a full orbit around you."},{id:"super",name:"Superman",duration:.96,points:500,color:"#ff9633",hint:"Stretch out in flight and tow your board by one hand."},{id:"hand",name:"Handstand",duration:1.06,points:600,color:"#40ecff",hint:"Plant both hands on the board and kick your feet into the sky."},{id:"rocket",name:"Rocket ride",duration:.9,points:470,color:"#ff7c3e",hint:"Stand the board on its tail and launch upright like a rocket."},{id:"vortex",name:"Vortex",duration:1.04,points:660,color:"#d389ff",hint:"Whip around a tilted axis as the board spins the other way."}],Ds=Object.fromEntries(Ls.map(i=>[i.id,i])),Ra=["orbit","kick","barrel","hand","vortex","super","heli","rocket"],vr=["spin","flip","front","grab","wild",...Ls.map(i=>i.id)],Sf=()=>({count:0,positive:0,t:0,duration:0,angle:0,sign:1});function ul(i,t){return{kind:i,pop:t,t:0,spin:Sf(),flip:Sf(),grip:"",gripTime:0,gripPose:0,grabs:[],hoop:!1,move:"",boosted:!1,kickTime:-5,special:null,specialTime:0,specialLength:0,queue:[],tricks:[],specialPoints:0,combo:0,gripLock:0}}var _m=i=>["","","Double ","Triple ","Quad ","Quintuple "][i]??i+"\xD7 ";function fo(i,t=!1){let{spin:e,flip:n}=i,s=n.count+(t&&n.duration?1:0),r=e.count+(t&&e.duration?1:0),o=n.positive+(t&&n.duration&&n.sign>0?1:0),a=e.positive+(t&&e.duration&&e.sign>0?1:0),c=s>o&&o>0,l=r*360;if(s&&r){if(c)return"Rewind cork "+l;let h=o?a?"Cork":"Rodeo":a?"Misty":"McTwist";return _m(s)+h+" "+l}return s?c?"Rewind flip":_m(s)+(o?"Backflip":"Frontflip"):r?(a===0?"BS ":a===r?"FS ":"Revert ")+l:""}function fl(i){let t=i.spin.count,e=i.flip.count,n=+(t>0)+ +(e>0)+ +(i.grabs.length>0)+ +(i.tricks.length>0),r=(i.entry?.points||0)+(i.entry?.count&&n?165:0)+Math.max(0,n-1)*130+Math.max(0,i.grabs.length-1)*100,o=e>i.flip.positive&&i.flip.positive>0;return(i.signature?Ea:0)+t*155+e*215+i.specialPoints+i.gripTime*108+(i.grip?90:0)+r+(o?280:0)}function Ca(i,t=!1){let e=i.transfer?.rail&&i.entry?[...i.entry.parts]:[],n=fo(i,t);return n&&e.push(n),i.transfer&&!i.approach&&e.push(i.transfer.steps===2?"Double transfer":"Transfer"),i.signature&&e.push(i.signature),i.alley&&e.push("Alley-oop"),i.entry&&!i.transfer?.rail&&e.push(...i.entry.parts),e.push(...i.grabs,...i.tricks.map(s=>s.name)),t&&i.special&&e.push(i.special.name),!e.length&&!i.approach&&e.push({canyon:i.gap?.jump?.name||"Canyon jump",stunt:"Kick out",pipe:"Wall air",rail:"Rail pop",bank:"Wall air",mega:"Big air",xl:"Sky high",ramp:"Air",ollie:"Ollie"}[i.kind]||"Air"),e}function Pa(i){let t=[];for(let e=0;e<i.length;){let n=i[e],s=1;for(;e+s<i.length&&i[e+s]===n;)s++;t.push((s===1?"":s+"\xD7 ")+n),e+=s}return t}function Ef(i,t=!1){let e=Pa(Ca(i,t));if(i.entry&&i.transfer?.rail){let a=fo(i,t)||i.special?.name||i.tricks.at(-1)?.name,c=i.approach?"Hop to "+i.transfer.rail.name:i.entry.rails>1?i.entry.rails+" rails":i.transfer.rail.name;return a?c+" + "+a:c+" transfer"}let n=e.join(" + ");if(n.length<=29||e.length===2)return n;let s=e[e.length-1],r=e[0].length+s.length<=21;return(r?e[0]+" + "+s:e[0])+" + "+(e.length-(r?2:1))+" more"}function wf(i,t,e,n,s,r,o,a){if(!t.duration&&(a||i.taps[e])){let l=i.difficulty==="pro",h=i.taps[e]?.29:t.count?s*.83:.4;(l||r>h+.07)&&(t.sign=n,t.t=0,t.duration=l?s:Math.min(r-.065,s),l&&(i.spent[e]=!0),i.taps[e]=0,i.emit("trick",e))}if(!t.duration)return;t.t+=o;let c=Math.min(1,t.t/t.duration);if(t.angle=t.sign*ff(c),c>=1){t.count++,t.sign>0&&t.positive++;let l=i.air;e==="spin"&&l?.wall&&t.sign===-l.wall&&!l.alley&&(l.alley=!0,i.emit("alley")),t.t=t.duration=t.angle=0,i.emit("rotation",e)}}function Rx(i,t,e,n,s){if(!t.special){let r=t.queue[0];if(r||(r=Ls.find(h=>i.taps[h.id])?.id),!r&&(i.taps.wild||e("wild"))&&(r="wild"),r||(r=Ls.find(h=>e(h.id))?.id),!r)return;let o=r==="wild",a=Ds[o?Ra[i.tour%Ra.length]:r],c=i.taps[r]||t.queue.length,l=i.difficulty==="pro";if(!l&&s<a.duration*(c?.55:.79)+.08)return;t.queue.length&&t.queue.shift(),o&&i.tour++,i.taps[r]=0,t.special=a,t.specialTime=0,t.specialLength=l?a.duration:Math.min(s-.07,a.duration),l&&(i.spent[r]=!0),i.emit("special",a)}if(t.specialTime+=n,t.specialTime>=t.specialLength){let r=t.special;t.specialPoints+=r.points*(t.tricks.includes(r)?.45:1),t.tricks.push(r),t.special=null,t.specialTime=0,t.specialLength=0,i.emit("specialDone",r)}}function dl(i,t,e){let n=i.air;n.t+=e,i.stats.airTime+=e;let s=i.remainingAir,r=c=>t[c]&&!i.spent[c];xr(i)&&jp(i,vr.some(c=>t[c]),s,e);let o=i.taps.front>0||!i.taps.flip&&r("front")&&(!r("flip")||n.flip.sign>0);wf(i,n.spin,"spin",t.left?-1:1,.71,s,e,r("spin")),wf(i,n.flip,o?"front":"flip",o?-1:1,.78,s,e,r(o?"front":"flip"));let a=s>.115&&(i.taps.grab>0||r("grab"));if(a){let c=t.left?"Tail grab":t.right?"Nose grab":t.down?"Stalefish":t.up?"Melon":"Indy";n.gripLock=Math.max(0,n.gripLock-e),(!n.grip||!n.gripLock&&c!==n.grip)&&(n.grip=c,n.gripLock=.22,n.grabs.includes(c)||(n.grabs.push(c),i.emit("trick","grab"))),n.gripTime+=e}n.gripPose=Yt(n.gripPose,a?1:0,16,e),Rx(i,n,r,e,s),n.combo=n.spin.count+n.flip.count+n.grabs.length+n.tricks.length+(n.entry?.count||0)+ +!!n.transfer+ +!!n.signature,n.move=Ef(n,!0)}function bm(i){if(!i?.special)return null;let t=U(i.specialTime/i.specialLength,0,1),e=_t(U(Math.min(t,1-t)*4.35,0,1)),n=be*(.3*t+.7*_t(t));return{id:i.special.id,weight:e,theta:n,t}}function ks(){return{t:0,spin:Sf(),gripPose:0,press:0,pressHold:0,pressDir:0,moves:[],special:null,specialTime:0,specialLength:0,handDone:!1}}function Ia(i,t=!1){let e=[...i.moves],n=i.spin.count+(t&&i.spin.duration?1:0);return n&&e.unshift("Rail "+n*360),t&&i.special&&e.push("Handplant"),e}function po(i,t,e){let n=i.grind;n.t+=e;let s=c=>t[c]&&!i.spent[c];wf(i,n.spin,"spin",t.left?-1:1,.56,1/0,e,s("spin")),!n.special&&!n.handDone&&(s("wild")||i.taps.wild||s("hand")||i.taps.hand)&&(n.special=Ds.hand,n.specialTime=0,n.specialLength=.83,i.taps.wild=i.taps.hand=0,i.emit("special",n.special)),n.special&&(n.specialTime+=e,n.specialTime>=n.specialLength&&(n.moves.push("Handplant"),n.handDone=!0,i.emit("specialDone",n.special),n.special=null)),(i.taps.flip||i.taps.front)&&(n.pressHold=.36,n.pressDir=i.taps.front?-1:1,i.taps.flip=i.taps.front=0),n.pressHold=Math.max(0,n.pressHold-e);let r=s("front")?-1:s("flip")?1:n.pressHold?n.pressDir:0;n.press=Yt(n.press,r,14,e);let o=!n.special&&(s("grab")||i.taps.grab>0);n.gripPose=Yt(n.gripPose,o?1:0,16,e);let a=c=>{n.moves.includes(c)||(n.moves.push(c),i.emit("trick","grind"))};Math.abs(n.press)>.74&&a(n.press>0?"Tail press":"Nose press"),n.gripPose>.78&&a("Grab slide")}function _r(i,t){let e=Ia(t),n=t.moves.length+t.spin.count,s=t.moves.length*180+(t.handDone?285:0)+t.spin.count*210;i.entry={parts:e,count:n,points:s,spins:t.spin.count,handplant:t.handDone,grab:t.moves.includes("Grab slide")},i.entryPress=t.press,t.spin.duration&&(i.spin={...t.spin,count:0,positive:0}),t.special&&(i.special=t.special,i.specialTime=t.specialTime,i.specialLength=t.specialLength)}function Mm(i,t){if(i.balance&&i.saveSlide(),i.air&&i.land(t),i.crash)return;Ps(i),i.ramp=null,i.rail=t;let e=i.grind=ks();t.runIn&&(e.approachHeight=i.h),e.distance=e.progress=0,e.offset=i.x-t.x,e.startSpeed=t.runIn?U(i.speed,26,32):t.secret?31:Math.max(t.loop?36:29,i.speed+3.5),i.vh=i.vx=0,i.h=e.approachHeight||0,i.s=t.s,i.collected.add(t.key),i.taps.jump=0,i.emit("stunt",t)}function Sm(i,t,e){let n=i.rail,s=i.grind,r=i.course.slope(n.s)-i.course.slope(i.s)-i.h;i.speed=Math.sqrt(Math.max(1,s.startSpeed**2+2*9.81*(r-.038*s.distance)));let o=Math.min(n.length-s.distance,i.speed*e);s.distance+=o,s.progress=s.distance/n.length,i.score+=o*1.5;let a=as(n,s.distance,s.offset);if(n.runIn){let l=s.progress=(a.s-n.s)/n.len;a.h+=s.approachHeight*Math.max(0,1-s.distance/22)**2,s.loft=s.shortcut&&l>.4&&l<.57?Math.sin(Math.PI*(l-.4)/.17):0}if(i.vx=(a.x-i.x)/e,i.vh=(a.h-i.h)/e,n.secret){let l=s.progress=(a.s-n.s)/n.len,h=n.secret==="slide";if(s.shortcut&&n.secret!=="ice"){let f=h?.43:.5,u=h?.65:.58,d=(g,x)=>l>g&&l<x?Math.sin(Math.PI*(l-g)/(x-g)):0;s.loft=d(oo,f)+d(u,.76)}s.snow=s.shortcut&&h&&l>=.43&&l<=.65}if(i.s=a.s,i.x=a.x,i.h=a.h,i.turn=Yt(i.turn,i.steer*.32,8,e),t.front||i.taps.front?s.outFlip="front":(t.flip||i.taps.flip)&&(s.outFlip="flip"),po(i,t,e),_a(n,s)&&i.taps.jump&&(i.rail=n.high,s.shortcut=!0,i.taps.jump=0,i.emit("shortcut",n)),!n.runIn&&s.shortcut&&!s.caught&&s.progress>=.5&&(s.caught=!0,i.emit("secretMove",n)),i.taps.jump){let l=s.progress>=rn;(!s.pop||l&&!s.sweet)&&i.emit("stuntCharge",{sweet:l}),s.pop=!0,s.sweet=l,i.taps.jump=0}if(s.distance<n.length)return;if(n.runIn){let l=n.runIn;i.vx=0,i.stats.jumps++,Em(i,l,s.pop,s);let h=i.air;_r(h,s),h.entry.parts.unshift(n.name),h.entry.count++,h.entry.points+=Math.round(s.distance*6)+(s.sweet?1150:0),h.combo=h.entry.count,(s.shortcut||l.jump.id==="falls"&&s.sweet)&&yr(i),s.outFlip&&(i.taps[s.outFlip]=.32);return}i.speed=n.secret?25:U(i.speed*.89,25,31),i.vx=0,i.stats.jumps++,i.launch("stunt",s.sweet?14.2:s.pop?12.2:10.1,!0,{sweet:s.sweet,stunt:n});let c=i.air;_r(c,s),c.entry.stunt=n,c.entry.sweet=!!s.sweet,c.entry.parts.unshift(n.name),c.entry.count+=n.turns,n.secret&&(c.entry.points+=1250,s.shortcut&&(c.entry.parts.splice(1,0,n.move),c.entry.points+=2500,c.entry.count++,c.entry.shortcut=!0)),c.entry.points+=Math.round(s.distance*5)+(s.sweet?1150:s.pop?380:0),c.combo=c.entry.count,i.taps[s.outFlip||"flip"]=.32}function wm(i,t,e){if(i.air){let n=i.s;if(i.s=t.s,i.land(),i.crash)return;i.s=n}i.ramp&&wa(i,t.height,t),i.h=Math.max(i.h,t.height),Em(i,t.gap,e)}function Em(i,t,e,n=null){let s=t.jump,r=i.speed;if(s&&s.id!=="express")i.speed=U(r,s.speed-.65,s.speed+.65),i.launch("canyon",s.lift+(e?1.4:0),e,n&&{sweet:n.sweet});else{i.speed=U(r,24.6,28.3);let o=22+(e?1.65:0)+U((r-25)*.125,0,.65);i.launch("canyon",o,e)}i.air.gap=t,i.air.rings=0,i.emit("gap",t)}var on=40,Cx=33,ls=18,Ki=.72,Tf=5,Tm=2.4,Px=[{name:"Sky arch",color:"#02f6ff"},{name:"Riptide",color:"#ff429a"},{name:"Switchback",color:"#ad74ff"},{name:"Double dip",color:"#ff9930"},{name:"Scissors",color:"#fa3d85"},{name:"High wire",color:"#4ad9ff"},{name:"Sidewinder",color:"#994cfd"},{name:"Roller",color:"#ff7951"}];function pl(i,t,e,n){let s=(2+2*Math.abs(e%2)+t*3)%4+(Math.floor(e/2)%2?0:4),r=(i.centers[t]+i.centers[t+1])*.5;return{bridge:!0,dir:n,mid:r,gap:t,slot:e,shape:s,...Px[s],s:e*on+4,len:Cx,x:r-n*(Vt.gap/2-Tm)}}function Yi(i,t){let e=U(t,0,1),n=Math.sin(Math.PI*e),s=2*e-1,r=Vt.gap/2-Tm,o=r*(2*_t(e)-1),a=0;switch(i.shape){case 0:a=1.78*n*n;break;case 1:a=1.26*n*n-4.42*n**8;break;case 2:a=1.18*n*n,o=Math.sign(s)*r*_t(Math.abs(s))+4.1*Math.sin(4*Math.PI*e)*n*n;break;case 3:a=1.69*n*n-3.66*Math.sin(2*Math.PI*e)**2;break;case 4:o+=8.25*Math.sin(2*Math.PI*e)*n*n,a=.85*n*n+1.6*Math.sin(2*Math.PI*e)**2;break;case 5:a=3.85*n*n;break;case 6:o-=3.55*Math.sin(6*Math.PI*e)*n**4,a=1.33*Math.sin(3*Math.PI*e)**2;break;case 7:a=2.26*Math.sin(3*Math.PI*e)*n*n;break}let c=U((e-.82)/.18,0,1);return{x:i.mid+o*i.dir,h:Vt.radius+a+1.39*c*c,s:i.s+i.len*e}}function ml(i,t){let e=Yi(i,t-.001),n=Yi(i,t+.001),s=n.s-e.s;return{dx:(n.x-e.x)/s,dh:(n.h-e.h)/s}}function Am(i,t,e){let n=i.remainingAir,s=i.speed,r=(s+ls)*.5,o=r*n,a=Math.round((i.s+o-4)/on),c=Math.ceil((i.s+o*.56-4)/on),l=pl(i.course,t>0?e:e-1,Math.max(a,c),t),h=l.s-i.s,f=r+Math.max(0,38-Math.max(ls,s))/1.5,u=Math.max(n,h/f);return u>n&&(i.vh=.5*9.81*u-(i.h-Vt.radius)/u),{rail:l,start:i.s,speed:s,duration:u,adjust:h-r*u,elapsed:0}}function gl(i,t){let e=i.rail,n=i.grind;if(n.number>=Tf)return null;let s=n.progress>=Ki,r=t?-t:s?e.dir:-e.dir,o=e.slot+(s?2:1);return n.next?.dir===r&&n.next.slot===o?n.next:pl(i.course,e.gap,o,r)}function Rm(i,t,e){let n=t.s-i.s,s=.5*(i.speed+ls),r=U(n/s,1.29,3.07),o=()=>{let a=Math.min(i.speed,1.19*n/r),c=n-.5*(a+ls)*r;return{rail:t,start:i.s,speed:a,duration:r,adjust:c,elapsed:0,hop:!0}};for(let a=0;a<3;a++){let c=o(),l=r;for(let h=1;h<32;h++){let f=h/32,u=(Pm(c,f)-i.rail.s)/i.rail.len;if(u>=1)break;let x=2*((Yi(i.rail,u).h-i.h-(Vt.radius-i.h)*f)/(f*(1-f))+1.35)/9.81;x>l*l&&(l=Math.sqrt(x))}if(l<=r+.001)break;r=Math.min(3.12,l)}return e&&(r+=.21),o()}function Cm(i){let t=i.rail,e=i.grind,n=i.course.slope(t.s)+Vt.radius-i.course.slope(i.s)-i.h,s=e.entrySpeed2+2*9.81*(n-.059*e.distance);return Math.sqrt(Math.max(0,s))*Math.cos(e.pitch)*Math.cos(e.yaw)}function Pm({duration:i,start:t,speed:e,adjust:n},s){return t+i*s*(e+.5*(ls-e)*s)+n*_t(s)}function Im(i,t,e){let{duration:n,speed:s,adjust:r}=t;t.elapsed=Math.min(n,t.elapsed+e);let o=t.elapsed/n,a=(ls-s)*o;i.s=Pm(t,o),i.speed=s+a+6*o*(1-o)*r/n}var{radius:Hn,arc:La,flat:Lm,popLine:Ix,maxAir:Dm}=Vt,xl=Math.PI*.5,mo=class{constructor(t){this.walls=t.walls,this.centers=t.centers,this.lane=Math.floor(this.centers.length/2),this.visited=new Set([this.lane]),this.transfers=this.doubles=0,this.armed=!1,this.railDistance=this.railPops=this.hops=this.longestLine=0,this.hits=0,this.q=0,this.angle=0,this.direction=0,this.speed=0,this.target=this.energy=4.25,this.pumped=!1,this.pop=0,this.height=this.peak=this.lastPeak=0,this.streak=this.moves=this.points=0,this.pumps=this.perfect=0,this.bestWalls=this.bestMoves=this.bestPoints=this.highest=0,this.done=!1,this.crouch=0,this.lastDirection=0,this.buffered=0}get offset(){return this.centers[this.lane]}get multi(){return this.centers.length>1}hasLane(t=1){let e=this.lane+t*this.direction;return!!this.direction&&e>=0&&e<this.centers.length}get ending(){return this.hits>=this.walls}get sweetSpot(){return this.q*this.direction>=Ix}get endless(){return this.walls===1/0}addEnergy(t){this.target=U(this.target+t*(1-this.target/Dm),2.2,Dm)}steer(t,e){if(!(!e||this.ending)){if(t.rail){t.grind.side=e,t.grind.next=gl(t,e);return}if(t.air){this.multi&&e===this.direction&&this.transfer(t);let n=t.air.transfer?this.direction:-this.direction;e===n&&t.remainingAir<.46&&(this.buffered=e);return}this.direction||(this.direction=e),e===this.direction&&!this.pumped&&(this.pumped=!0,this.pumps++,this.addEnergy(3.35),t.emit("pump",{side:e}))}}transferOption(t){let e=t.air;return!this.multi||!e||e.transfer?.rail||t.vh<0||!this.hasLane()?0:e.transfer?e.transfer.steps===1&&this.hasLane(2)&&e.skipReady&&t.remainingAir>=2.2?2:0:t.remainingAir>=.88?1:0}canCatch(t){let e=t.air;return!this.multi||this.ending||!this.hasLane()||t.rail?!1:e?e.transfer?.rail||e.transfer?.steps===2||t.vh<0||t.remainingAir<.88?!1:(t.x-this.offset)*this.direction<Vt.rim+2.2:!0}requestRail(t){if(!(!this.multi||this.ending)){if(this.autoRail=!1,t.rail){t.grind.pop=!0,t.grind.hop=!!t.grind.next;return}if(t.air?.approach&&t.remainingAir<.27&&(t.air.hopQueued=!0),!t.air){(!this.direction||this.hasLane())&&(this.armed=!this.armed);return}this.canCatch(t)&&this.transfer(t,!0)}}transfer(t,e=!1){let n=e&&this.hasLane()?1:this.transferOption(t);if(!n)return;let s=this.lane,r=s+n*this.direction,o=this.centers[r]-this.direction*Vt.rim,a=Math.abs(o-(this.offset+this.direction*Vt.rim));if(t.air.transfer={steps:n,from:s,to:r,target:o,distance:a},e){let c=Am(t,this.direction,this.lane);t.air.approach=c,t.air.transfer.rail=c.rail,t.emit("railAim",c.rail)}else t.emit("transfer",t.air.transfer)}flyAcross(t,e){let n=t.air.approach?.rail.x??t.air.transfer.target,s=t.remainingAir;if(s<=e||Math.abs(n-t.x)<1e-8){t.x=n,t.vx=0;return}let r=e/s,o=n-t.x,a=t.vx;if(a*s/o>3){let c=a*s/o,l=(1-r)**(c-1);t.x+=o*(1-(1-r)*l),t.vx*=l}else t.x+=o*_t(r)+a*e*(1-r)**2,t.vx=(1-r)*(6*r*o/s+a*(1-3*r))}popOff(t){let e=this.sweetSpot?2:1;e>this.pop&&(this.addEnergy((e===2?3.6:1.45)-(this.pop?1.45:0)),this.pop=e,e===2&&this.perfect++,t.emit("pipePop",{perfect:e===2})),t.taps.jump=0}onSnow(t,e,n,s){let r=+!!e.right-+!!e.left;t.yaw=t.balance?.angle||0,this.steer(t,this.buffered||r),this.buffered=0;let o=this.multi&&(this.armed||e.grind||this.autoRail&&!r);if(!this.direction&&t.time>=(o?.21:.88)&&(this.direction=1),o&&this.hasLane()&&!this.pumped&&this.steer(t,this.direction),t.taps.jump&&!this.ending&&this.popOff(t),!this.direction)return;let a=this.direction;this.target=Math.max(2.2,this.target-t.brake*n*5),this.energy=Yt(this.energy,this.target,this.q*a<0?3.3:10,n);let c=Math.max(0,Hn+this.energy-t.h),l=Math.sqrt(2*s*c),h=Ui(this.q+a*l*n*.5),f=Math.sqrt(2*s*Math.max(0,Hn+this.energy-h.h));this.speed=this.hits||this.q*a>Lm?f:Yt(this.speed,f,4.2,n);let u=this.ending&&t.flow;u&&(this.speed*=Math.sqrt(U(-this.q*a/Lm,0,1))),this.q=U(this.q+a*this.speed*n,-La,La),u&&this.q*a>=-.01?(this.q=this.speed=0,this.done=!0):!u&&this.ending&&this.q*a>=-1&&(this.q=-a,this.done=!0);let{x:d,h:g,angle:x}=Ui(this.q);this.angle=x,t.x=this.offset+d,t.h=g,t.vx=a*this.speed*Math.cos(x),t.vh=a*this.speed*Math.sin(x),t.turn=Yt(t.turn,a*U(this.speed/34,.53,.95),9,n);let m=x?U(this.speed**2/(s*Hn*6),0,1):0,y=((this.pop?.49:this.pumped?.28:.075)+.29*m)*(1-.68*Math.abs(x)/xl);this.crouch=Yt(this.crouch,y,12,n),!(this.q*a<La||this.ending)&&(this.energy=this.target,t.vx=0,this.peak=this.height=0,t.h=Hn,t.launch("pipe",Math.sqrt(2*s*this.energy),!!this.pop),t.air.wall=a,t.air.perfect=this.pop===2,t.air.pumped=this.pumped,o&&this.hasLane()?this.transfer(t,!0):this.multi&&r===a&&this.transfer(t),this.autoRail=!1,this.armed=!1)}catchRail(t){let e=t.air,n=e.approach.rail,s=sl(t);if(On(s)){t.wipeout(s),this.lane=n.gap+ +(n.dir<0),this.direction=-n.dir,this.q=n.dir*La,this.lastPeak=this.peak,this.skidFrom=t.x,t.vx=0;return}e.cleanCatch=s==="perfect",e.cleanCatch&&t.stats.perfectLandings++;let r=t.grind=ks();r.incoming=e,r.number=(e.entry?.rails||0)+1,r.progress=r.distance=0;let o=t.gradeAt(n.s);r.yaw=0,r.pitch=Math.atan(o),r.entrySpeed2=ls**2*(1+o*o),this.angle=0,t.rail=n,r.next=gl(t,0),e.hopQueued&&r.next&&(r.pop=r.hop=!0),t.air=null,t.s=n.s,t.x=n.x,t.speed=ls,t.vx=t.vh=0,t.squat=.42,t.emit("rail",n),e.cleanCatch&&t.emit("perfectCatch")}slideToWall(t){let e=U(t.fall.age/.48,0,1),n=-this.direction;t.x=this.skidFrom+(this.offset+n*Vt.rim-this.skidFrom)*_t(e),this.angle=n*xl*_t(e),e>=1&&(this.skidFrom=null,this.hits++,this.speed=0,this.energy=0)}onRail(t,e,n){let s=t.rail,r=t.grind,o=r.progress=U((t.s-s.s)/s.len,0,1),a=Yi(s,o),c=ml(s,o),l=a.s-(r.s??s.s),h=t.course.slope(a.s+1)-t.course.slope(a.s);r.distance+=Math.hypot(a.x-t.x,a.h-t.h+l*h,l),r.s=a.s,t.x=a.x,t.h=a.h,r.yaw=-Math.atan(c.dx),r.pitch=Math.atan((c.dh+h)*Math.cos(r.yaw)),t.speed=Cm(t),t.vx=c.dx*t.speed,t.vh=c.dh*t.speed,this.height=Math.max(0,t.h-Hn),this.crouch=Yt(this.crouch,o>=Ki?.4:.12,12,n),t.turn=Yt(t.turn,U(c.dx*1.3,-.8,.8),9,n);let f=+!!e.right-+!!e.left;f&&(r.side=f),r.next=gl(t,r.side),e.front||t.taps.front?r.outFlip="front":(e.flip||t.taps.flip)&&(r.outFlip="flip"),po(t,e,n),t.taps.jump&&(r.pop=!0,r.next&&(r.hopOnJump??e.grind)&&(r.hop=!0),t.taps.jump=0),(o>=1||r.pop&&o>=.15)&&this.kickOut(t)}kickOut(t){let e=t.grind,n=e.incoming,s=!!e.pop&&e.progress>=Ki,r=e.hop?Rm(t,e.next,n.charged):null,o=r?.duration?.5*9.81*r.duration+(Hn-t.h)/r.duration:10.6+(e.pop?1.35:0)+(s?2.4:0)+(n.charged?1.85:0)+U(t.vh*.18,-.85,1.65);t.launch("pipe",o,!0,{sweet:s,rail:n.transfer.rail,hop:!!r});let a=t.air;a.transfer=r?{...n.transfer,rail:r.rail}:n.transfer,r&&(a.approach=r),a.railYaw=e.yaw,a.wall=n.wall,a.pumped=n.pumped,a.perfect=n.perfect,a.queue=n.queue,_r(a,e);let c=a.entry,l=n.entry;c.rails=e.number,c.airTime=n.t+(l?.airTime||0),c.railTime=e.t+(l?.railTime||0),c.distance=e.distance+(l?.distance||0),c.railMoves=c.count+1+(l?.railMoves||0),c.sweet=s,c.gold=(l?.gold||0)+Number(s),c.parts=[...Ca(n),n.transfer.rail.name,...c.parts],c.count+=n.combo;let h=410+e.distance*24+(s?620:0)+(e.number-1)*375;c.points+=fl(n)+n.t*62+h*(n.cleanCatch?1+Cs:1),a.combo=c.count+1,t.countTricks(n),t.taps[e.outFlip||"flip"]=.32}inAir(t,e,n,s){let r=t.air,o=this.direction;r.transfer&&this.flyAcross(t,n),t.h+=t.vh*n-s*n*n*.5,t.vh-=s*n,this.height=Math.max(0,t.h-Hn),this.peak=Math.max(this.peak,this.height),this.highest=Math.max(this.highest,this.peak),this.crouch=Yt(this.crouch,0,12,n);let a=t.remainingAir;r.transfer?.steps===1&&r.t>.08&&a>=2.65&&(r.skipReady=!0);let c=r.approach?0:r.transfer?-o:o,l=+!!e.right-+!!e.left;a<.55&&c&&l===c&&l!==r.lastSteer&&(r.cut=!0),(a>.55||l!==c)&&(r.cut=!1),r.lastSteer=l,t.yaw=Yt(t.yaw,r.cut?c*1.08:0,r.cut?6.5:12,n);let h=_t(U(Math.min(r.t,a)/.36,0,1)),f=r.entry?0:o;this.angle=(r.t<a?f:c)*xl*(1-h),r.recoveryAngle&&(this.angle+=r.recoveryAngle*(1-_t(U((r.t-r.kickTime)/.36,0,1))));let u=r.transfer?.58+Math.min(.36,Math.abs(t.vx)/80):.75*U(t.vh/7,-1,1);if(t.turn=Yt(t.turn,o*u,11,n),dl(t,e,n),t.vh>0||t.h>Hn)return;let d=Math.sqrt(Math.max(0,t.vh*t.vh+2*s*(t.h-Hn)));if(t.h=Hn,r.approach){this.catchRail(t);return}r.transfer&&(this.lane=r.transfer.to,this.q=c*La,t.x=r.transfer.target,t.vx=0),this.angle=c*xl,this.height=0,this.lastPeak=this.peak,this.hits++,t.land(),this.direction=-c,this.pumped=!1,this.pop=0,t.balance&&(this.target=Math.max(2.2,this.target-2*Math.abs(t.balance.angle))),this.speed=d*(t.crash?.34:t.balance?.88:1),this.energy=this.speed*this.speed/(2*s),t.vh=-this.speed}link(t,e,n,s,r){e.combo?(this.streak=this.lastDirection===-e.wall?this.streak+1:1,this.moves+=e.combo,this.bestMoves=Math.max(this.bestMoves,this.moves),this.bestWalls=Math.max(this.bestWalls,this.streak)):r||(this.streak=this.moves=this.points=0,t.chain=t.combo=0),this.lastDirection=e.transfer?-e.wall:e.wall;let o=0,a=!1;if(e.entry&&(this.railDistance+=e.entry.distance,this.railPops+=e.entry.gold,this.hops+=e.entry.rails-1,this.longestLine=Math.max(this.longestLine,e.entry.rails),t.stats.rails+=e.entry.rails),e.transfer){this.transfers++;let l=e.transfer.steps===2;l&&this.doubles++;let h=!this.visited.has(this.lane);this.visited.add(this.lane),a=h&&this.visited.size===this.centers.length,o=(l?2100:660)+(h?500:0)+(a?4500:0)}this.addEnergy(.55+(e.transfer?1.1:0)+(e.combo?1.45:0)+(n&&s?.85:0)+(e.boosted?.9:0));let c=Math.round(this.peak*10)/10;return{count:this.streak,moves:this.moves,above:c,transfer:e.transfer,complete:a,rail:e.entry,perfect:e.perfect,pumped:e.pumped,side:e.wall,scale:1+(e.pumped?.14:0)+(e.perfect?.16:0),bonus:Math.round(o+c*12+(e.perfect?340:e.pop?90:0)+(e.pumped?140:0)+(e.alley?330:0))}}step(t,e,n){this.done||(t.rail?this.onRail(t,e,n):t.air?this.inAir(t,e,n,9.81):this.onSnow(t,e,n,9.81))}};function km(){return{distance:0,moves:0,best:0,walls:0,transfers:0,hops:0,rails:0,armed:!1,next:null,signatures:0,mastered:0,stop:0,pot:0,streak:0,bestStreak:0,wins:0,cashed:0,jackpots:0,secrets:0,discovered:0,shortcuts:0}}function Um(i,t,e){let n=i.flow;t.combo?(n.moves+=t.combo,n.best=Math.max(n.best,n.moves)):e||(n.moves=i.chain=i.combo=0),i.pipe&&(n.walls++,t.transfer&&n.transfers++,t.entry&&(n.rails+=t.entry.rails,n.hops+=t.entry.rails-1))}function Lx(i,t){Ps(i);let e=i.course,n=i.pipe=new mo(e.city),s=Math.max(0,Math.abs(i.x)-Vt.flat);n.q=s?Math.sign(i.x)*(Vt.flat+Vt.radius*Math.asin(s/Vt.radius)):i.x,n.angle=Math.sign(i.x)*Math.asin(s/Vt.radius);let r=+!!t.right-+!!t.left;n.direction=r||(Math.abs(i.x)>4?-Math.sign(i.x):e.lap%2?1:-1),n.speed=Math.max(0,n.direction*i.vx),n.target=n.energy=U(8+i.speed*.22+(i.rush?2:0),11,19),n.autoRail=!0,n.armed=i.flow.armed,i.flow.armed=!1,i.bankLock=0}function Nm(i){let{course:t,pipe:e,air:n,flow:s}=i,r=n?.transfer?.to??e.lane,o=n?i.remainingAir:0,a=t.city.speed+i.tuck*2.5-i.brake*4+(i.rush?2:0),c=i.s+a*o+(i.speed-a)*(1-Math.exp(-.24*o))/.24,l=s.next?.tail.s-c;if(s.next&&r===s.next.tail.lane&&l>=28&&l<=86)return;let h=Math.ceil((c+38)/on)*on,f={city:t.city,s:h,x:e.centers[r],lane:r};s.next=Qc(t.index,{lap:t.lap+1,tail:f,startRegion:t.startRegion})}function Dx(i){Nm(i);let t=i.pipe,e=i.flow.next.tail,{x:n,s}=e;i.course=i.flow.next,i.flow.stop=0,i.flow.next=null,i.x-=n,i.s-=s,t.centers=t.centers.map(r=>r-n),i.first=0,i.collected=new Set,i.emit("rebase",e)}function Fm(i,t,e){vm(i);let n=i.pipe;if(!n){i.s>=i.course.pipeStart&&!i.air&&!i.rail&&Lx(i,t);return}if(!n.ending){n.hits===n.walls-1&&(i.air&&!i.air.approach?Nm(i):i.flow.next=null);return}i.s>=i.course.pipeStart&&Dx(i),n.done&&(i.turn=Yt(i.turn,0,9,e),n.crouch=Yt(n.crouch,0,9,e),i.s>=0&&(i.pipe=null,i.emit("lap",i.course.lap)))}var r0=0,rd=1,o0=2;var od=1,a0=2,Wn=3,Oi=0,Pi=1,he=2,xs=0,Tr=1,wn=2,ad=3,cd=4,c0=5,Gs=100,l0=101,h0=102,u0=103,f0=104,d0=200,p0=201,m0=202,g0=203,Ol=204,zl=205,x0=206,y0=207,v0=208,_0=209,b0=210,M0=211,S0=212,w0=213,E0=214,ch=0,lh=1,hh=2,Ar=3,uh=4,fh=5,dh=6,ph=7,mh=0,T0=1,A0=2,ys=0,R0=1,C0=2,P0=3,I0=4,L0=5,D0=6,k0=7;var ld=300,Ur=301,Nr=302,gh=303,xh=304,ic=306,Ws=1e3,Vs=1001,Hl=1002,zi=1003,U0=1004;var nc=1005;var Ri=1006,yh=1007;var js=1008;var En=1009,hd=1010,ud=1011,Oo=1012,vh=1013,Js=1014,Tn=1015,zo=1016,_h=1017,bh=1018,Ho=1020,fd=35902,dd=35899,pd=1021,md=1022,ln=1023,Io=1026,Vo=1027,Mh=1028,Sh=1029,gd=1030,wh=1031;var Eh=1033,sc=33776,rc=33777,oc=33778,ac=33779,Th=35840,Ah=35841,Rh=35842,Ch=35843,Ph=36196,Ih=37492,Lh=37496,Dh=37808,kh=37809,Uh=37810,Nh=37811,Fh=37812,Bh=37813,Oh=37814,zh=37815,Hh=37816,Vh=37817,Gh=37818,Wh=37819,qh=37820,Xh=37821,$h=36492,Yh=36494,Kh=36495,Zh=36283,jh=36284,Jh=36285,Qh=36286;var za=2300,Vl=2301,Fl=2302,jf=2400,Jf=2401,Qf=2402;var N0=3200,F0=3201;var xd=0,B0=1,An="",Xe="srgb",Rr="srgb-linear",Ha="linear",we="srgb";var Er=7680;var td=519,O0=512,z0=513,H0=514,yd=515,V0=516,G0=517,W0=518,q0=519,ed=35044,vs=35048;var vd="300 es",Mn=2e3,Va=2001;var gs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Af=Math.PI/180,Gl=180/Math.PI;function cc(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mi[i&255]+Mi[i>>8&255]+Mi[i>>16&255]+Mi[i>>24&255]+"-"+Mi[t&255]+Mi[t>>8&255]+"-"+Mi[t>>16&15|64]+Mi[t>>24&255]+"-"+Mi[e&63|128]+Mi[e>>8&255]+"-"+Mi[e>>16&255]+Mi[e>>24&255]+Mi[n&255]+Mi[n>>8&255]+Mi[n>>16&255]+Mi[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function kx(i,t){return(i%t+t)%t}function Rf(i,t,e){return(1-e)*i+e*t}function Da(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Bi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ae=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(f!==x||c!==u||l!==d||h!==g){let m=1-a,p=c*u+l*d+h*g+f*x,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let M=Math.sqrt(_),w=Math.atan2(M,p*y);m=Math.sin(m*w)/M,a=Math.sin(a*w)/M}let v=a*y;if(c=c*m+u*v,l=l*m+d*v,h=h*m+g*v,f=f*m+x*v,m===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*d-l*u,t[e+1]=c*g+h*u+l*f-a*d,t[e+2]=l*g+h*d+a*u-c*f,t[e+3]=h*g-a*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),f=a(r/2),u=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f+u*d*g;break;case"YZX":this._x=u*h*f+l*d*g,this._y=l*d*f+u*h*g,this._z=l*h*g-u*d*f,this._w=l*h*f-u*d*g;break;case"XZY":this._x=u*h*f-l*d*g,this._y=l*d*f-u*h*g,this._z=l*h*g+u*d*f,this._w=l*h*f+u*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cf.copy(this).projectOnVector(t),this.sub(Cf)}reflect(t){return this.sub(Cf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cf=new F,Bm=new Fe,Zt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],_=s[4],v=s[7],M=s[2],w=s[5],T=s[8];return r[0]=o*x+a*y+c*M,r[3]=o*m+a*_+c*w,r[6]=o*p+a*v+c*T,r[1]=l*x+h*y+f*M,r[4]=l*m+h*_+f*w,r[7]=l*p+h*v+f*T,r[2]=u*x+d*y+g*M,r[5]=u*m+d*_+g*w,r[8]=u*p+d*v+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*r,d=l*r-o*c,g=e*f+n*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=f*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=u*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Pf.makeScale(t,e)),this}rotate(t){return this.premultiply(Pf.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pf=new Zt;function _d(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function X0(){let i=Lo("canvas");return i.style.display="block",i}var Om={};function Do(i){i in Om||(Om[i]=!0,console.warn(i))}function $0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zm=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hm=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ux(){let i={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=Po(s.r),s.g=Po(s.g),s.b=Po(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===An?Ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Do("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Do("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rr]:{primaries:t,whitePoint:n,transfer:Ha,toXYZ:zm,fromXYZ:Hm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:n,transfer:we,toXYZ:zm,fromXYZ:Hm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),i}var xe=Ux();function ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Po(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var go,Wl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{go===void 0&&(go=Lo("canvas")),go.width=t.width,go.height=t.height;let s=go.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=go}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ms(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ms(e[n]/255)*255):e[n]=ms(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nx=0,ko=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nx++}),this.uuid=cc(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(If(s[o].image)):r.push(If(s[o]))}else r=If(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function If(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fx=0,Lf=new F,Oe=class i extends gs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vs,s=Vs,r=Ri,o=js,a=ln,c=En,l=i.DEFAULT_ANISOTROPY,h=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fx++}),this.uuid=cc(),this.name="",this.source=new ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Lf).x}get height(){return this.source.getSize(Lf).y}get depth(){return this.source.getSize(Lf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ld)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ws:t.x=t.x-Math.floor(t.x);break;case Vs:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ws:t.y=t.y-Math.floor(t.y);break;case Vs:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=ld;Oe.DEFAULT_ANISOTROPY=1;var $e=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,v=(d+1)/2,M=(p+1)/2,w=(h+u)/4,T=(f+x)/4,P=(g+m)/4;return _>v&&_>M?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=T/n):v>M?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=P/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=T/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-x)/y,this.z=(u-h)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ql=class extends gs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Oe(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ko(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends ql{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ga=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=zi,this.minFilter=zi,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xl=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=zi,this.minFilter=zi,this.wrapR=Vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yl.copy(n.boundingBox)),yl.applyMatrix4(t.matrixWorld),this.union(yl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ka),vl.subVectors(this.max,ka),xo.subVectors(t.a,ka),yo.subVectors(t.b,ka),vo.subVectors(t.c,ka),Us.subVectors(yo,xo),Ns.subVectors(vo,yo),br.subVectors(xo,vo);let e=[0,-Us.z,Us.y,0,-Ns.z,Ns.y,0,-br.z,br.y,Us.z,0,-Us.x,Ns.z,0,-Ns.x,br.z,0,-br.x,-Us.y,Us.x,0,-Ns.y,Ns.x,0,-br.y,br.x,0];return!Df(e,xo,yo,vo,vl)||(e=[1,0,0,0,1,0,0,0,1],!Df(e,xo,yo,vo,vl))?!1:(_l.crossVectors(Us,Ns),e=[_l.x,_l.y,_l.z],Df(e,xo,yo,vo,vl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new F,new F,new F,new F,new F,new F,new F,new F],vn=new F,yl=new cn,xo=new F,yo=new F,vo=new F,Us=new F,Ns=new F,br=new F,ka=new F,vl=new F,_l=new F,Mr=new F;function Df(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Mr.fromArray(i,r);let a=s.x*Math.abs(Mr.x)+s.y*Math.abs(Mr.y)+s.z*Math.abs(Mr.z),c=t.dot(Mr),l=e.dot(Mr),h=n.dot(Mr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Bx=new cn,Ua=new F,kf=new F,Ci=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bx.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ua.subVectors(t,this.center);let e=Ua.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ua,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ua.copy(t.center).add(kf)),this.expandByPoint(Ua.copy(t.center).sub(kf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},us=new F,Uf=new F,bl=new F,Fs=new F,Nf=new F,Ml=new F,Ff=new F,$l=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uf.copy(t).add(e).multiplyScalar(.5),bl.copy(e).sub(t).normalize(),Fs.copy(this.origin).sub(Uf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bl),a=Fs.dot(this.direction),c=-Fs.dot(bl),l=Fs.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*c-a,u=o*a-c,g=r*h,f>=0)if(u>=-g)if(u<=g){let x=1/h;f*=x,u*=x,d=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=g?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Uf).addScaledVector(bl,u),d}intersectSphere(t,e){us.subVectors(t.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,s,r){Nf.subVectors(e,t),Ml.subVectors(n,t),Ff.crossVectors(Nf,Ml);let o=this.direction.dot(Ff),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fs.subVectors(this.origin,t);let c=a*this.direction.dot(Ml.crossVectors(Fs,Ml));if(c<0)return null;let l=a*this.direction.dot(Nf.cross(Fs));if(l<0||c+l>o)return null;let h=-a*Fs.dot(Ff);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},de=class i{constructor(t,e,n,s,r,o,a,c,l,h,f,u,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,f,u,d,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,f,u,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/_o.setFromMatrixColumn(t,0).length(),r=1/_o.setFromMatrixColumn(t,1).length(),o=1/_o.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+g*l,e[5]=u-x*l,e[9]=-a*c,e[2]=x-u*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,g=l*h,x=l*f;e[0]=u+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+u*a,e[10]=o*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,g=l*h,x=l*f;e[0]=u-x*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,x=a*f;e[0]=c*h,e[4]=g*l-d,e[8]=u*l+x,e[1]=c*f,e[5]=x*l+u,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let u=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*f+g,e[10]=u-x*f}else if(t.order==="XZY"){let u=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+x,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=x*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ox,t,zx)}lookAt(t,e,n){let s=this.elements;return Zi.subVectors(t,e),Zi.lengthSq()===0&&(Zi.z=1),Zi.normalize(),Bs.crossVectors(n,Zi),Bs.lengthSq()===0&&(Math.abs(n.z)===1?Zi.x+=1e-4:Zi.z+=1e-4,Zi.normalize(),Bs.crossVectors(n,Zi)),Bs.normalize(),Sl.crossVectors(Zi,Bs),s[0]=Bs.x,s[4]=Sl.x,s[8]=Zi.x,s[1]=Bs.y,s[5]=Sl.y,s[9]=Zi.y,s[2]=Bs.z,s[6]=Sl.z,s[10]=Zi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],_=n[7],v=n[11],M=n[15],w=s[0],T=s[4],P=s[8],b=s[12],S=s[1],A=s[5],C=s[9],L=s[13],N=s[2],V=s[6],B=s[10],Y=s[14],G=s[3],j=s[7],nt=s[11],ht=s[15];return r[0]=o*w+a*S+c*N+l*G,r[4]=o*T+a*A+c*V+l*j,r[8]=o*P+a*C+c*B+l*nt,r[12]=o*b+a*L+c*Y+l*ht,r[1]=h*w+f*S+u*N+d*G,r[5]=h*T+f*A+u*V+d*j,r[9]=h*P+f*C+u*B+d*nt,r[13]=h*b+f*L+u*Y+d*ht,r[2]=g*w+x*S+m*N+p*G,r[6]=g*T+x*A+m*V+p*j,r[10]=g*P+x*C+m*B+p*nt,r[14]=g*b+x*L+m*Y+p*ht,r[3]=y*w+_*S+v*N+M*G,r[7]=y*T+_*A+v*V+M*j,r[11]=y*P+_*C+v*B+M*nt,r[15]=y*b+_*L+v*Y+M*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*f-s*l*f-r*a*u+n*l*u+s*a*d-n*c*d)+x*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+m*(+e*l*f-e*a*d-r*o*f+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*f+e*a*u+s*o*f-n*o*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=f*m*l-x*u*l+x*c*d-a*m*d-f*c*p+a*u*p,_=g*u*l-h*m*l-g*c*d+o*m*d+h*c*p-o*u*p,v=h*x*l-g*f*l+g*a*d-o*x*d-h*a*p+o*f*p,M=g*f*c-h*x*c-g*a*u+o*x*u+h*a*m-o*f*m,w=e*y+n*_+s*v+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/w;return t[0]=y*T,t[1]=(x*u*r-f*m*r-x*s*d+n*m*d+f*s*p-n*u*p)*T,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*T,t[3]=(f*c*r-a*u*r-f*s*l+n*u*l+a*s*d-n*c*d)*T,t[4]=_*T,t[5]=(h*m*r-g*u*r+g*s*d-e*m*d-h*s*p+e*u*p)*T,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*T,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*d+e*c*d)*T,t[8]=v*T,t[9]=(g*f*r-h*x*r-g*n*d+e*x*d+h*n*p-e*f*p)*T,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*d-e*a*d)*T,t[12]=M*T,t[13]=(h*x*s-g*f*s+g*n*u-e*x*u-h*n*m+e*f*m)*T,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*T,t[15]=(o*f*s-h*a*s+h*n*c-e*f*c-o*n*u+e*a*u)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,u=r*l,d=r*h,g=r*f,x=o*h,m=o*f,p=a*f,y=c*l,_=c*h,v=c*f,M=n.x,w=n.y,T=n.z;return s[0]=(1-(x+p))*M,s[1]=(d+v)*M,s[2]=(g-_)*M,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(u+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+_)*T,s[9]=(m-y)*T,s[10]=(1-(u+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=_o.set(s[0],s[1],s[2]).length(),o=_o.set(s[4],s[5],s[6]).length(),a=_o.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],_n.copy(this);let l=1/r,h=1/o,f=1/a;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=f,_n.elements[9]*=f,_n.elements[10]*=f,e.setFromRotationMatrix(_n),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Mn,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Mn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Va)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Mn,c=!1){let l=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Mn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Va)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_o=new F,_n=new de,Ox=new F(0,0,0),zx=new F(1,1,1),Bs=new F,Sl=new F,Zi=new F,Vm=new de,Gm=new Fe,Ji=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(le(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vm.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vm,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gm.setFromEuler(this),this.setFromQuaternion(Gm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hx=0,Wm=new F,bo=new Fe,fs=new de,wl=new F,Na=new F,Vx=new F,Gx=new Fe,qm=new F(1,0,0),Xm=new F(0,1,0),$m=new F(0,0,1),Ym={type:"added"},Wx={type:"removed"},Mo={type:"childadded",child:null},Bf={type:"childremoved",child:null},Re=class i extends gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=cc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new F,e=new Ji,n=new Fe,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new de},normalMatrix:{value:new Zt}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bo.setFromAxisAngle(t,e),this.quaternion.multiply(bo),this}rotateOnWorldAxis(t,e){return bo.setFromAxisAngle(t,e),this.quaternion.premultiply(bo),this}rotateX(t){return this.rotateOnAxis(qm,t)}rotateY(t){return this.rotateOnAxis(Xm,t)}rotateZ(t){return this.rotateOnAxis($m,t)}translateOnAxis(t,e){return Wm.copy(t).applyQuaternion(this.quaternion),this.position.add(Wm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qm,t)}translateY(t){return this.translateOnAxis(Xm,t)}translateZ(t){return this.translateOnAxis($m,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wl.copy(t):wl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(Na,wl,this.up):fs.lookAt(wl,Na,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),bo.setFromRotationMatrix(fs),this.quaternion.premultiply(bo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ym),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wx),Bf.child=t,this.dispatchEvent(Bf),Bf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ym),Mo.child=t,this.dispatchEvent(Mo),Mo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,t,Vx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,Gx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Re.DEFAULT_UP=new F(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new F,ds=new F,Of=new F,ps=new F,So=new F,wo=new F,Km=new F,zf=new F,Hf=new F,Vf=new F,Gf=new $e,Wf=new $e,qf=new $e,Hs=class i{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),ds.subVectors(n,e),Of.subVectors(t,e);let o=bn.dot(bn),a=bn.dot(ds),c=bn.dot(Of),l=ds.dot(ds),h=ds.dot(Of),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ps.x),c.addScaledVector(o,ps.y),c.addScaledVector(a,ps.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Gf.setScalar(0),Wf.setScalar(0),qf.setScalar(0),Gf.fromBufferAttribute(t,e),Wf.fromBufferAttribute(t,n),qf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gf,r.x),o.addScaledVector(Wf,r.y),o.addScaledVector(qf,r.z),o}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),ds.subVectors(t,e),bn.cross(ds).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),bn.cross(ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;So.subVectors(s,n),wo.subVectors(r,n),zf.subVectors(t,n);let c=So.dot(zf),l=wo.dot(zf);if(c<=0&&l<=0)return e.copy(n);Hf.subVectors(t,s);let h=So.dot(Hf),f=wo.dot(Hf);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(So,o);Vf.subVectors(t,r);let d=So.dot(Vf),g=wo.dot(Vf);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(wo,a);let m=h*g-d*f;if(m<=0&&f-h>=0&&d-g>=0)return Km.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(Km,a);let p=1/(m+x+u);return o=x*p,a=u*p,e.copy(n).addScaledVector(So,o).addScaledVector(wo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Y0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},El={h:0,s:0,l:0};function Xf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=kx(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xf(o,r,t+1/3),this.g=Xf(o,r,t),this.b=Xf(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let n=Y0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}copyLinearToSRGB(t){return this.r=Po(t.r),this.g=Po(t.g),this.b=Po(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return xe.workingToColorSpace(Si.copy(this),t),Math.round(le(Si.r*255,0,255))*65536+Math.round(le(Si.g*255,0,255))*256+Math.round(le(Si.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Si.copy(this),e);let n=Si.r,s=Si.g,r=Si.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Si.copy(this),e),t.r=Si.r,t.g=Si.g,t.b=Si.b,t}getStyle(t=Xe){xe.workingToColorSpace(Si.copy(this),t);let e=Si.r,n=Si.g,s=Si.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Os),this.setHSL(Os.h+t,Os.s+e,Os.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Os),t.getHSL(El);let n=Rf(Os.h,El.h,e),s=Rf(Os.s,El.s,e),r=Rf(Os.l,El.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Si=new Jt;Jt.NAMES=Y0;var qx=0,qs=class extends gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=cc(),this.name="",this.type="Material",this.blending=Tr,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=zl,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Er,this.stencilZFail=Er,this.stencilZPass=Er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Tr&&(n.blending=this.blending),this.side!==Oi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ol&&(n.blendSrc=this.blendSrc),this.blendDst!==zl&&(n.blendDst=this.blendDst),this.blendEquation!==Gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==td&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ce=class extends qs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ii=new F,Tl=new ae,Xx=0,di=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ed,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tl.fromBufferAttribute(this,e),Tl.applyMatrix3(t),this.setXY(e,Tl.x,Tl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix3(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Da(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Bi(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Da(e,this.array)),e}setX(t,e){return this.normalized&&(e=Bi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Da(e,this.array)),e}setY(t,e){return this.normalized&&(e=Bi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Da(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Bi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Da(e,this.array)),e}setW(t,e){return this.normalized&&(e=Bi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Bi(e,this.array),n=Bi(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Bi(e,this.array),n=Bi(n,this.array),s=Bi(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Bi(e,this.array),n=Bi(n,this.array),s=Bi(s,this.array),r=Bi(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ed&&(t.usage=this.usage),t}};var qa=class extends di{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xa=class extends di{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xi=class extends di{constructor(t,e,n){super(new Float32Array(t),e,n)}},$x=0,an=new de,$f=new Re,Eo=new F,ji=new cn,Fa=new cn,hi=new F,Hi=class i extends gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=cc(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_d(t)?Xa:qa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return $f.lookAt(t),$f.updateMatrix(),this.applyMatrix4($f.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eo).negate(),this.translate(Eo.x,Eo.y,Eo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xi(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ji.setFromBufferAttribute(r),this.morphTargetsRelative?(hi.addVectors(this.boundingBox.min,ji.min),this.boundingBox.expandByPoint(hi),hi.addVectors(this.boundingBox.max,ji.max),this.boundingBox.expandByPoint(hi)):(this.boundingBox.expandByPoint(ji.min),this.boundingBox.expandByPoint(ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if(ji.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Fa.setFromBufferAttribute(a),this.morphTargetsRelative?(hi.addVectors(ji.min,Fa.min),ji.expandByPoint(hi),hi.addVectors(ji.max,Fa.max),ji.expandByPoint(hi)):(ji.expandByPoint(Fa.min),ji.expandByPoint(Fa.max))}ji.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)hi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)hi.fromBufferAttribute(a,l),c&&(Eo.fromBufferAttribute(t,l),hi.add(Eo)),s=Math.max(s,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new di(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new F,c[P]=new F;let l=new F,h=new F,f=new F,u=new ae,d=new ae,g=new ae,x=new F,m=new F;function p(P,b,S){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,S),u.fromBufferAttribute(r,P),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),h.sub(l),f.sub(l),d.sub(u),g.sub(u);let A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-d.y).multiplyScalar(A),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(A),a[P].add(x),a[b].add(x),a[S].add(x),c[P].add(m),c[b].add(m),c[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,b=y.length;P<b;++P){let S=y[P],A=S.start,C=S.count;for(let L=A,N=A+C;L<N;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let _=new F,v=new F,M=new F,w=new F;function T(P){M.fromBufferAttribute(s,P),w.copy(M);let b=a[P];_.copy(b),_.sub(M.multiplyScalar(M.dot(b))).normalize(),v.crossVectors(w,b);let A=v.dot(c[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,A)}for(let P=0,b=y.length;P<b;++P){let S=y[P],A=S.start,C=S.count;for(let L=A,N=A+C;L<N;L+=3)T(t.getX(L+0)),T(t.getX(L+1)),T(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new di(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,h=new F,f=new F;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)u[g++]=l[d++]}return new di(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zm=new de,Sr=new $l,Al=new Ci,jm=new F,Rl=new F,Cl=new F,Pl=new F,Yf=new F,Il=new F,Jm=new F,Ll=new F,Ce=class extends Re{constructor(t=new Hi,e=new ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Il.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Yf.fromBufferAttribute(f,t),o?Il.addScaledVector(Yf,h):Il.addScaledVector(Yf.sub(e),h))}e.add(Il)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Al.copy(n.boundingSphere),Al.applyMatrix4(r),Sr.copy(t.ray).recast(t.near),!(Al.containsPoint(Sr.origin)===!1&&(Sr.intersectSphere(Al,jm)===null||Sr.origin.distanceToSquared(jm)>(t.far-t.near)**2))&&(Zm.copy(r).invert(),Sr.copy(t.ray).applyMatrix4(Zm),!(n.boundingBox!==null&&Sr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Sr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,M=_;v<M;v+=3){let w=a.getX(v),T=a.getX(v+1),P=a.getX(v+2);s=Dl(this,p,t,n,l,h,f,w,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=Dl(this,o,t,n,l,h,f,y,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,M=_;v<M;v+=3){let w=v,T=v+1,P=v+2;s=Dl(this,p,t,n,l,h,f,w,T,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let y=m,_=m+1,v=m+2;s=Dl(this,o,t,n,l,h,f,y,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Yx(i,t,e,n,s,r,o,a){let c;if(t.side===Pi?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Oi,a),c===null)return null;Ll.copy(a),Ll.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ll);return l<e.near||l>e.far?null:{distance:l,point:Ll.clone(),object:i}}function Dl(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Rl),i.getVertexPosition(c,Cl),i.getVertexPosition(l,Pl);let h=Yx(i,t,e,n,Rl,Cl,Pl,Jm);if(h){let f=new F;Hs.getBarycoord(Jm,Rl,Cl,Pl,f),s&&(h.uv=Hs.getInterpolatedAttribute(s,a,c,l,f,new ae)),r&&(h.uv1=Hs.getInterpolatedAttribute(r,a,c,l,f,new ae)),o&&(h.normal=Hs.getInterpolatedAttribute(o,a,c,l,f,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:c,c:l,normal:new F,materialIndex:0};Hs.getNormal(Rl,Cl,Pl,u.normal),h.face=u,h.barycoord=f}return h}var Xs=class i extends Hi{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new xi(l,3)),this.setAttribute("normal",new xi(h,3)),this.setAttribute("uv",new xi(f,2));function g(x,m,p,y,_,v,M,w,T,P,b){let S=v/T,A=M/P,C=v/2,L=M/2,N=w/2,V=T+1,B=P+1,Y=0,G=0,j=new F;for(let nt=0;nt<B;nt++){let ht=nt*A-L;for(let mt=0;mt<V;mt++){let zt=mt*S-C;j[x]=zt*y,j[m]=ht*_,j[p]=N,l.push(j.x,j.y,j.z),j[x]=0,j[m]=0,j[p]=w>0?1:-1,h.push(j.x,j.y,j.z),f.push(mt/T),f.push(1-nt/P),Y+=1}}for(let nt=0;nt<P;nt++)for(let ht=0;ht<T;ht++){let mt=u+ht+V*nt,zt=u+ht+V*(nt+1),Ft=u+(ht+1)+V*(nt+1),pt=u+(ht+1)+V*nt;c.push(mt,zt,pt),c.push(zt,Ft,pt),G+=6}a.addGroup(d,G,b),d+=G,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ei(i){let t={};for(let e=0;e<i.length;e++){let n=Fr(i[e]);for(let s in n)t[s]=n[s]}return t}function Kx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var K0={clone:Fr,merge:Ei},Zx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Sn=class extends qs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zx,this.fragmentShader=jx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fr(t.uniforms),this.uniformsGroups=Kx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},$a=class extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zs=new F,Qm=new ae,t0=new ae,ui=class extends $a{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Af*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gl*2*Math.atan(Math.tan(Af*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zs.x,zs.y).multiplyScalar(-t/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-t/zs.z)}getViewSize(t,e){return this.getViewBounds(t,Qm,t0),e.subVectors(t0,Qm)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Af*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},To=-90,Ao=1,Yl=class extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ui(To,Ao,t,e);s.layers=this.layers,this.add(s);let r=new ui(To,Ao,t,e);r.layers=this.layers,this.add(r);let o=new ui(To,Ao,t,e);o.layers=this.layers,this.add(o);let a=new ui(To,Ao,t,e);a.layers=this.layers,this.add(a);let c=new ui(To,Ao,t,e);c.layers=this.layers,this.add(c);let l=new ui(To,Ao,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ya=class extends Oe{constructor(t=[],e=Ur,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Kl=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ya(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Xs(5,5,5),r=new Sn({name:"CubemapFromEquirect",uniforms:Fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pi,blending:xs});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===js&&(e.minFilter=Ri),new Yl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},fi=class extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jx={type:"move"},Uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;l.inputState.pinching&&u>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Cr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pr=class extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var No=class extends Oe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=zi,h=zi,f,u){super(null,o,a,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ir=class extends di{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ro=new de,e0=new de,kl=[],i0=new cn,Qx=new de,Ba=new Ce,Oa=new Ci,yi=class extends Ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ro),i0.copy(t.boundingBox).applyMatrix4(Ro),this.boundingBox.union(i0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ro),Oa.copy(t.boundingSphere).applyMatrix4(Ro),this.boundingSphere.union(Oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(n),t.ray.intersectsSphere(Oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ro),e0.multiplyMatrices(n,Ro),Ba.matrixWorld=e0,Ba.raycast(t,kl);for(let o=0,a=kl.length;o<a;o++){let c=kl[o];c.instanceId=r,c.object=this,e.push(c)}kl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new No(new Float32Array(s*this.count),s,this.count,Mh,Tn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Kf=new F,ty=new F,ey=new Zt,Vn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Kf.subVectors(n,e).cross(ty.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Kf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ey.getNormalMatrix(t),s=this.coplanarPoint(Kf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},wr=new Ci,iy=new ae(.5,.5),Ul=new F,$s=class{constructor(t=new Vn,e=new Vn,n=new Vn,s=new Vn,r=new Vn,o=new Vn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],y=r[12],_=r[13],v=r[14],M=r[15];if(s[0].setComponents(l-o,d-h,p-g,M-y).normalize(),s[1].setComponents(l+o,d+h,p+g,M+y).normalize(),s[2].setComponents(l+a,d+f,p+x,M+_).normalize(),s[3].setComponents(l-a,d-f,p-x,M-_).normalize(),n)s[4].setComponents(c,u,m,v).normalize(),s[5].setComponents(l-c,d-u,p-m,M-v).normalize();else if(s[4].setComponents(l-c,d-u,p-m,M-v).normalize(),e===Mn)s[5].setComponents(l+c,d+u,p+m,M+v).normalize();else if(e===Va)s[5].setComponents(c,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(t){wr.center.set(0,0,0);let e=iy.distanceTo(t.center);return wr.radius=.7071067811865476+e,wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ul.x=s.normal.x>0?t.max.x:t.min.x,Ul.y=s.normal.y>0?t.max.y:t.min.y,Ul.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Lr=class extends Oe{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ka=class extends Oe{constructor(t,e,n=Js,s,r,o,a=zi,c=zi,l,h=Io,f=1){if(h!==Io&&h!==Vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ko(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Za=class extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ja=class i extends Hi{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new F,h=new ae;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new xi(o,3)),this.setAttribute("normal",new xi(a,3)),this.setAttribute("uv",new xi(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var wi=class i extends Hi{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,f=t/a,u=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let y=p*u-o;for(let _=0;_<l;_++){let v=_*f-r;g.push(v,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){let _=y+l*p,v=y+l*(p+1),M=y+1+l*(p+1),w=y+1+l*p;d.push(_,v,w),d.push(v,M,w)}this.setIndex(d),this.setAttribute("position",new xi(g,3)),this.setAttribute("normal",new xi(x,3)),this.setAttribute("uv",new xi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Fo=class extends qs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xd,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zl=class extends qs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=N0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jl=class extends qs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Nl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ny(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Dr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break i}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jl=class extends Dr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jf,endingEnd:jf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jf:r=t,a=2*e-n;break;case Qf:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Jf:o=t,c=2*n-e;break;case Qf:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,y=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+y*o[l+M]+_*o[c+M]+v*o[f+M];return r}},Ql=class extends Dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[l+u]*f+o[c+u]*h;return r}},th=class extends Dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nl(e,this.TimeBufferType),this.values=Nl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Nl(t.times,Array),values:Nl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new th(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case za:e=this.InterpolantFactoryMethodDiscrete;break;case Vl:e=this.InterpolantFactoryMethodLinear;break;case Fl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return za;case this.InterpolantFactoryMethodLinear:return Vl;case this.InterpolantFactoryMethodSmooth:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&ny(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fl,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,u=f-n,d=f+n;for(let g=0;g!==n;++g){let x=e[f+g];if(x!==e[u+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Qi.prototype.ValueTypeName="";Qi.prototype.TimeBufferType=Float32Array;Qi.prototype.ValueBufferType=Float32Array;Qi.prototype.DefaultInterpolation=Vl;var Ys=class extends Qi{constructor(t,e,n){super(t,e,n)}};Ys.prototype.ValueTypeName="bool";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=za;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}};eh.prototype.ValueTypeName="color";var ih=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}};ih.prototype.ValueTypeName="number";var nh=class extends Dr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Fe.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ja=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nh(this.times,this.values,this.getValueSize(),t)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends Qi{constructor(t,e,n){super(t,e,n)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=za;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}};sh.prototype.ValueTypeName="vector";var Bl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},rh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],g=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Z0=new rh,Bo=class{constructor(t){this.manager=t!==void 0?t:Z0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Co=new WeakMap,oh=class extends Bo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Bl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=Co.get(o);f===void 0&&(f=[],Co.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=Lo("img");function c(){h(),e&&e(this);let f=Co.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}Co.delete(this),r.manager.itemEnd(t)}function l(f){h(),s&&s(f),Bl.remove(`image:${t}`);let u=Co.get(this)||[];for(let d=0;d<u.length;d++){let g=u[d];g.onError&&g.onError(f)}Co.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Bl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var kr=class extends Bo{constructor(t){super(t)}load(t,e,n,s){let r=new Oe,o=new oh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Qa=class extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},tc=class extends Qa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Zf=new de,n0=new F,s0=new F,id=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=En,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;n0.setFromMatrixPosition(t.matrixWorld),e.position.copy(n0),s0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(s0),e.updateMatrixWorld(),Zf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ec=class extends $a{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nd=class extends id{constructor(){super(new ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends Qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new nd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ah=class extends ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Md="\\[\\]\\.:\\/",sy=new RegExp("["+Md+"]","g"),Sd="[^"+Md+"]",ry="[^"+Md.replace("\\.","")+"]",oy=/((?:WC+[\/:])*)/.source.replace("WC",Sd),ay=/(WCOD+)?/.source.replace("WCOD",ry),cy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sd),ly=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sd),hy=new RegExp("^"+oy+ay+cy+ly+"$"),uy=["material","materials","bones","map"],sd=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sy,"")}static parseTrackName(t){let e=hy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);uy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=sd;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rw=new Float32Array(1);function wd(i,t,e,n){let s=fy(n);switch(e){case pd:return i*t;case Mh:return i*t/s.components*s.byteLength;case Sh:return i*t/s.components*s.byteLength;case gd:return i*t*2/s.components*s.byteLength;case wh:return i*t*2/s.components*s.byteLength;case md:return i*t*3/s.components*s.byteLength;case ln:return i*t*4/s.components*s.byteLength;case Eh:return i*t*4/s.components*s.byteLength;case sc:case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oc:case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ah:case Ch:return Math.max(i,16)*Math.max(t,8)/4;case Th:case Rh:return Math.max(i,8)*Math.max(t,8)/2;case Ph:case Ih:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case qh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $h:case Yh:case Kh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zh:case jh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jh:case Qh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fy(i){switch(i){case En:case hd:return{byteLength:1,components:1};case Oo:case ud:case zo:return{byteLength:2,components:1};case _h:case bh:return{byteLength:2,components:4};case Js:case vh:case Tn:return{byteLength:4,components:1};case fd:case dd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function _g(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function py(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],x=f[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,f[u]=x)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let x=f[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var my=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gy=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_y=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,by=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,My=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sy=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,wy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ey=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ty=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ay=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ry=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cy=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Py=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ky=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ny=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fy=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,By=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Oy=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zy=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Hy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qy="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$y=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Yy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ky=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ev=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ov=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,av=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,cv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,dv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,pv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,mv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_v=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,wv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ev=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Av=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Iv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Dv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Bv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ov=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gv=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Wv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Qv=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,t_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,i_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,s_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,c_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,l_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,f_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,d_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x_=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,b_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,M_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,S_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,A_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,R_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,C_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,I_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,D_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,U_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,N_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,O_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,V_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,G_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,W_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,q_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,X_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,se={alphahash_fragment:my,alphahash_pars_fragment:gy,alphamap_fragment:xy,alphamap_pars_fragment:yy,alphatest_fragment:vy,alphatest_pars_fragment:_y,aomap_fragment:by,aomap_pars_fragment:My,batching_pars_vertex:Sy,batching_vertex:wy,begin_vertex:Ey,beginnormal_vertex:Ty,bsdfs:Ay,iridescence_fragment:Ry,bumpmap_pars_fragment:Cy,clipping_planes_fragment:Py,clipping_planes_pars_fragment:Iy,clipping_planes_pars_vertex:Ly,clipping_planes_vertex:Dy,color_fragment:ky,color_pars_fragment:Uy,color_pars_vertex:Ny,color_vertex:Fy,common:By,cube_uv_reflection_fragment:Oy,defaultnormal_vertex:zy,displacementmap_pars_vertex:Hy,displacementmap_vertex:Vy,emissivemap_fragment:Gy,emissivemap_pars_fragment:Wy,colorspace_fragment:qy,colorspace_pars_fragment:Xy,envmap_fragment:$y,envmap_common_pars_fragment:Yy,envmap_pars_fragment:Ky,envmap_pars_vertex:Zy,envmap_physical_pars_fragment:av,envmap_vertex:jy,fog_vertex:Jy,fog_pars_vertex:Qy,fog_fragment:tv,fog_pars_fragment:ev,gradientmap_pars_fragment:iv,lightmap_pars_fragment:nv,lights_lambert_fragment:sv,lights_lambert_pars_fragment:rv,lights_pars_begin:ov,lights_toon_fragment:cv,lights_toon_pars_fragment:lv,lights_phong_fragment:hv,lights_phong_pars_fragment:uv,lights_physical_fragment:fv,lights_physical_pars_fragment:dv,lights_fragment_begin:pv,lights_fragment_maps:mv,lights_fragment_end:gv,logdepthbuf_fragment:xv,logdepthbuf_pars_fragment:yv,logdepthbuf_pars_vertex:vv,logdepthbuf_vertex:_v,map_fragment:bv,map_pars_fragment:Mv,map_particle_fragment:Sv,map_particle_pars_fragment:wv,metalnessmap_fragment:Ev,metalnessmap_pars_fragment:Tv,morphinstance_vertex:Av,morphcolor_vertex:Rv,morphnormal_vertex:Cv,morphtarget_pars_vertex:Pv,morphtarget_vertex:Iv,normal_fragment_begin:Lv,normal_fragment_maps:Dv,normal_pars_fragment:kv,normal_pars_vertex:Uv,normal_vertex:Nv,normalmap_pars_fragment:Fv,clearcoat_normal_fragment_begin:Bv,clearcoat_normal_fragment_maps:Ov,clearcoat_pars_fragment:zv,iridescence_pars_fragment:Hv,opaque_fragment:Vv,packing:Gv,premultiplied_alpha_fragment:Wv,project_vertex:qv,dithering_fragment:Xv,dithering_pars_fragment:$v,roughnessmap_fragment:Yv,roughnessmap_pars_fragment:Kv,shadowmap_pars_fragment:Zv,shadowmap_pars_vertex:jv,shadowmap_vertex:Jv,shadowmask_pars_fragment:Qv,skinbase_vertex:t_,skinning_pars_vertex:e_,skinning_vertex:i_,skinnormal_vertex:n_,specularmap_fragment:s_,specularmap_pars_fragment:r_,tonemapping_fragment:o_,tonemapping_pars_fragment:a_,transmission_fragment:c_,transmission_pars_fragment:l_,uv_pars_fragment:h_,uv_pars_vertex:u_,uv_vertex:f_,worldpos_vertex:d_,background_vert:p_,background_frag:m_,backgroundCube_vert:g_,backgroundCube_frag:x_,cube_vert:y_,cube_frag:v_,depth_vert:__,depth_frag:b_,distanceRGBA_vert:M_,distanceRGBA_frag:S_,equirect_vert:w_,equirect_frag:E_,linedashed_vert:T_,linedashed_frag:A_,meshbasic_vert:R_,meshbasic_frag:C_,meshlambert_vert:P_,meshlambert_frag:I_,meshmatcap_vert:L_,meshmatcap_frag:D_,meshnormal_vert:k_,meshnormal_frag:U_,meshphong_vert:N_,meshphong_frag:F_,meshphysical_vert:B_,meshphysical_frag:O_,meshtoon_vert:z_,meshtoon_frag:H_,points_vert:V_,points_frag:G_,shadow_vert:W_,shadow_frag:q_,sprite_vert:X_,sprite_frag:$_},gt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},qn={basic:{uniforms:Ei([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Ei([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Ei([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Ei([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Ei([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Ei([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Ei([gt.points,gt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Ei([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Ei([gt.common,gt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Ei([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Ei([gt.sprite,gt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:Ei([gt.common,gt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:Ei([gt.lights,gt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};qn.physical={uniforms:Ei([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var tu={r:0,b:0,g:0},Br=new Ji,Y_=new de;function K_(i,t,e,n,s,r,o){let a=new Jt(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,M=g(_);M===null?p(a,c):M&&M.isColor&&(p(M,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){let M=g(v);M&&(M.isCubeTexture||M.mapping===ic)?(h===void 0&&(h=new Ce(new Xs(1,1,1),new Sn({name:"BackgroundCubeMaterial",uniforms:Fr(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Br.copy(v.backgroundRotation),Br.x*=-1,Br.y*=-1,Br.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Y_.makeRotationFromEuler(Br)),h.material.toneMapped=xe.getTransfer(M.colorSpace)!==we,(f!==M||u!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,u=M.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ce(new wi(2,2),new Sn({name:"BackgroundMaterial",uniforms:Fr(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=xe.getTransfer(M.colorSpace)!==we,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||u!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,u=M.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(tu,bd(i)),n.buffers.color.setClear(tu.r,tu.g,tu.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:m,dispose:y}}function Z_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(S,A,C,L,N){let V=!1,B=f(L,C,A);r!==B&&(r=B,l(r.object)),V=d(S,L,C,N),V&&g(S,L,C,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(S,A,C,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function f(S,A,C){let L=C.wireframe===!0,N=n[S.id];N===void 0&&(N={},n[S.id]=N);let V=N[A.id];V===void 0&&(V={},N[A.id]=V);let B=V[L];return B===void 0&&(B=u(c()),V[L]=B),B}function u(S){let A=[],C=[],L=[];for(let N=0;N<e;N++)A[N]=0,C[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:C,attributeDivisors:L,object:S,attributes:{},index:null}}function d(S,A,C,L){let N=r.attributes,V=A.attributes,B=0,Y=C.getAttributes();for(let G in Y)if(Y[G].location>=0){let nt=N[G],ht=V[G];if(ht===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(ht=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(ht=S.instanceColor)),nt===void 0||nt.attribute!==ht||ht&&nt.data!==ht.data)return!0;B++}return r.attributesNum!==B||r.index!==L}function g(S,A,C,L){let N={},V=A.attributes,B=0,Y=C.getAttributes();for(let G in Y)if(Y[G].location>=0){let nt=V[G];nt===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor));let ht={};ht.attribute=nt,nt&&nt.data&&(ht.data=nt.data),N[G]=ht,B++}r.attributes=N,r.attributesNum=B,r.index=L}function x(){let S=r.newAttributes;for(let A=0,C=S.length;A<C;A++)S[A]=0}function m(S){p(S,0)}function p(S,A){let C=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;C[S]=1,L[S]===0&&(i.enableVertexAttribArray(S),L[S]=1),N[S]!==A&&(i.vertexAttribDivisor(S,A),N[S]=A)}function y(){let S=r.newAttributes,A=r.enabledAttributes;for(let C=0,L=A.length;C<L;C++)A[C]!==S[C]&&(i.disableVertexAttribArray(C),A[C]=0)}function _(S,A,C,L,N,V,B){B===!0?i.vertexAttribIPointer(S,A,C,N,V):i.vertexAttribPointer(S,A,C,L,N,V)}function v(S,A,C,L){x();let N=L.attributes,V=C.getAttributes(),B=A.defaultAttributeValues;for(let Y in V){let G=V[Y];if(G.location>=0){let j=N[Y];if(j===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),j!==void 0){let nt=j.normalized,ht=j.itemSize,mt=t.get(j);if(mt===void 0)continue;let zt=mt.buffer,Ft=mt.type,pt=mt.bytesPerElement,W=Ft===i.INT||Ft===i.UNSIGNED_INT||j.gpuType===vh;if(j.isInterleavedBufferAttribute){let X=j.data,dt=X.stride,Dt=j.offset;if(X.isInstancedInterleavedBuffer){for(let wt=0;wt<G.locationSize;wt++)p(G.location+wt,X.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let wt=0;wt<G.locationSize;wt++)m(G.location+wt);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let wt=0;wt<G.locationSize;wt++)_(G.location+wt,ht/G.locationSize,Ft,nt,dt*pt,(Dt+ht/G.locationSize*wt)*pt,W)}else{if(j.isInstancedBufferAttribute){for(let X=0;X<G.locationSize;X++)p(G.location+X,j.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let X=0;X<G.locationSize;X++)m(G.location+X);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let X=0;X<G.locationSize;X++)_(G.location+X,ht/G.locationSize,Ft,nt,ht*pt,ht/G.locationSize*X*pt,W)}}else if(B!==void 0){let nt=B[Y];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(G.location,nt);break;case 3:i.vertexAttrib3fv(G.location,nt);break;case 4:i.vertexAttrib4fv(G.location,nt);break;default:i.vertexAttrib1fv(G.location,nt)}}}}y()}function M(){P();for(let S in n){let A=n[S];for(let C in A){let L=A[C];for(let N in L)h(L[N].object),delete L[N];delete A[C]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let A=n[S.id];for(let C in A){let L=A[C];for(let N in L)h(L[N].object),delete L[N];delete A[C]}delete n[S.id]}function T(S){for(let A in n){let C=n[A];if(C[S.id]===void 0)continue;let L=C[S.id];for(let N in L)h(L[N].object),delete L[N];delete C[S.id]}}function P(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function j_(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let g=0;g<f;g++)d+=h[g];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*u[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function J_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==ln&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let P=T===zo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==En&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Tn&&!P)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:M,maxSamples:w}}function Q_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Vn,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,_=y*4,v=p.clippingState||null;c.value=v,v=h(g,u,_,d);for(let M=0;M!==_;++M)v[M]=e[M];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(f[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function tb(i){let t=new WeakMap;function e(o,a){return a===gh?o.mapping=Ur:a===xh&&(o.mapping=Nr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===gh||a===xh)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Kl(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Wo=4,j0=[.125,.215,.35,.446,.526,.582],Hr=20,Ed=new ec,J0=new Jt,Td=null,Ad=0,Rd=0,Cd=!1,zr=(1+Math.sqrt(5))/2,Go=1/zr,Q0=[new F(-zr,Go,0),new F(zr,Go,0),new F(-Go,0,zr),new F(Go,0,zr),new F(0,zr,-Go),new F(0,zr,Go),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],eb=new F,nu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=eb}=r;Td=this._renderer.getRenderTarget(),Ad=this._renderer.getActiveCubeFace(),Rd=this._renderer.getActiveMipmapLevel(),Cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ig(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Td,Ad,Rd),this._renderer.xr.enabled=Cd,t.scissorTest=!1,eu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ur||t.mapping===Nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Td=this._renderer.getRenderTarget(),Ad=this._renderer.getActiveCubeFace(),Rd=this._renderer.getActiveMipmapLevel(),Cd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ri,minFilter:Ri,generateMipmaps:!1,type:zo,format:ln,colorSpace:Rr,depthBuffer:!1},s=tg(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=tg(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ib(r)),this._blurMaterial=nb(r,t,e)}return s}_compileMaterial(t){let e=new Ce(this._lodPlanes[0],t);this._renderer.compile(e,Ed)}_sceneToCubeUV(t,e,n,s,r){let c=new ui(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(J0),f.toneMapping=ys,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new ce({name:"PMREM.Background",side:Pi,depthWrite:!1,depthTest:!1}),m=new Ce(new Xs,x),p=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,p=!0):(x.color.copy(J0),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let M=this._cubeSize;eu(s,v*M,_>2?M:0,M,M),f.setRenderTarget(s),p&&f.render(m,c),f.render(t,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=u,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ur||t.mapping===Nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ig()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;eu(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ed)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Q0[(s-r-1)%Q0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ce(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Hr-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Hr;m>Hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hr}`);let p=[],y=0;for(let T=0;T<Hr;++T){let P=T/x,b=Math.exp(-P*P/2);p.push(b),T===0?y+=b:T<m&&(y+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;let v=this._sizeLods[s],M=3*v*(s>_-Wo?s-_+Wo:0),w=4*(this._cubeSize-v);eu(e,M,w,3*v,2*v),c.setRenderTarget(e),c.render(f,Ed)}};function ib(i){let t=[],e=[],n=[],s=i,r=i-Wo+1+j0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Wo?c=j0[o-i+Wo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*d),_=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let w=0;w<d;w++){let T=w%3*2/3-1,P=w>2?0:-1,b=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];y.set(b,x*g*w),_.set(u,m*g*w);let S=[w,w,w,w,w,w];v.set(S,p*g*w)}let M=new Hi;M.setAttribute("position",new di(y,x)),M.setAttribute("uv",new di(_,m)),M.setAttribute("faceIndex",new di(v,p)),t.push(M),s>Wo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function tg(i,t,e){let n=new Gn(i,t,e);return n.texture.mapping=ic,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function eu(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function nb(i,t,e){let n=new Float32Array(Hr),s=new F(0,1,0);return new Sn({name:"SphericalGaussianBlur",defines:{n:Hr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Od(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function eg(){return new Sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Od(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function ig(){return new Sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Od(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xs,depthTest:!1,depthWrite:!1})}function Od(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function sb(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===gh||c===xh,h=c===Ur||c===Nr;if(l||h){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new nu(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new nu(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rb(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Do("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ob(i,t,e,n){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let d in u)t.update(u[d],i.ARRAY_BUFFER)}function l(f){let u=[],d=f.index,g=f.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let M=y[_+0],w=y[_+1],T=y[_+2];u.push(M,w,w,T,T,M)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let M=_+0,w=_+1,T=_+2;u.push(M,w,w,T,T,M)}}else return;let m=new(_d(u)?Xa:qa)(u,1);m.version=x;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function ab(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,u*o,g),e.update(d,n,g))}function h(u,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function f(u,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=d[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function cb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lb(i,t,e){let n=new WeakMap,s=new $e;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let b=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,M=1;v>t.maxTextureSize&&(M=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*M*4*f),T=new Ga(w,v,M,f);T.type=Tn,T.needsUpdate=!0;let P=_*4;for(let S=0;S<f;S++){let A=m[S],C=p[S],L=y[S],N=v*M*4*S;for(let V=0;V<A.count;V++){let B=V*P;d===!0&&(s.fromBufferAttribute(A,V),w[N+B+0]=s.x,w[N+B+1]=s.y,w[N+B+2]=s.z,w[N+B+3]=0),g===!0&&(s.fromBufferAttribute(C,V),w[N+B+4]=s.x,w[N+B+5]=s.y,w[N+B+6]=s.z,w[N+B+7]=0),x===!0&&(s.fromBufferAttribute(L,V),w[N+B+8]=s.x,w[N+B+9]=s.y,w[N+B+10]=s.z,w[N+B+11]=L.itemSize===4?s.w:1)}}u={count:f,texture:T,size:new ae(v,M)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function hb(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var bg=new Oe,ng=new Ka(1,1),Mg=new Ga,Sg=new Xl,wg=new Ya,sg=[],rg=[],og=new Float32Array(16),ag=new Float32Array(9),cg=new Float32Array(4);function Xo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=sg[s];if(r===void 0&&(r=new Float32Array(s),sg[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function si(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ri(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ru(i,t){let e=rg[t];e===void 0&&(e=new Int32Array(t),rg[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ub(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;i.uniform2fv(this.addr,t),ri(e,t)}}function db(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(si(e,t))return;i.uniform3fv(this.addr,t),ri(e,t)}}function pb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;i.uniform4fv(this.addr,t),ri(e,t)}}function mb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(si(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ri(e,t)}else{if(si(e,n))return;cg.set(n),i.uniformMatrix2fv(this.addr,!1,cg),ri(e,n)}}function gb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(si(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ri(e,t)}else{if(si(e,n))return;ag.set(n),i.uniformMatrix3fv(this.addr,!1,ag),ri(e,n)}}function xb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(si(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ri(e,t)}else{if(si(e,n))return;og.set(n),i.uniformMatrix4fv(this.addr,!1,og),ri(e,n)}}function yb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function vb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;i.uniform2iv(this.addr,t),ri(e,t)}}function _b(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(si(e,t))return;i.uniform3iv(this.addr,t),ri(e,t)}}function bb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;i.uniform4iv(this.addr,t),ri(e,t)}}function Mb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(si(e,t))return;i.uniform2uiv(this.addr,t),ri(e,t)}}function wb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(si(e,t))return;i.uniform3uiv(this.addr,t),ri(e,t)}}function Eb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(si(e,t))return;i.uniform4uiv(this.addr,t),ri(e,t)}}function Tb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ng.compareFunction=yd,r=ng):r=bg,e.setTexture2D(t||r,s)}function Ab(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Sg,s)}function Rb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||wg,s)}function Cb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Mg,s)}function Pb(i){switch(i){case 5126:return ub;case 35664:return fb;case 35665:return db;case 35666:return pb;case 35674:return mb;case 35675:return gb;case 35676:return xb;case 5124:case 35670:return yb;case 35667:case 35671:return vb;case 35668:case 35672:return _b;case 35669:case 35673:return bb;case 5125:return Mb;case 36294:return Sb;case 36295:return wb;case 36296:return Eb;case 35678:case 36198:case 36298:case 36306:case 35682:return Tb;case 35679:case 36299:case 36307:return Ab;case 35680:case 36300:case 36308:case 36293:return Rb;case 36289:case 36303:case 36311:case 36292:return Cb}}function Ib(i,t){i.uniform1fv(this.addr,t)}function Lb(i,t){let e=Xo(t,this.size,2);i.uniform2fv(this.addr,e)}function Db(i,t){let e=Xo(t,this.size,3);i.uniform3fv(this.addr,e)}function kb(i,t){let e=Xo(t,this.size,4);i.uniform4fv(this.addr,e)}function Ub(i,t){let e=Xo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Nb(i,t){let e=Xo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fb(i,t){let e=Xo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bb(i,t){i.uniform1iv(this.addr,t)}function Ob(i,t){i.uniform2iv(this.addr,t)}function zb(i,t){i.uniform3iv(this.addr,t)}function Hb(i,t){i.uniform4iv(this.addr,t)}function Vb(i,t){i.uniform1uiv(this.addr,t)}function Gb(i,t){i.uniform2uiv(this.addr,t)}function Wb(i,t){i.uniform3uiv(this.addr,t)}function qb(i,t){i.uniform4uiv(this.addr,t)}function Xb(i,t,e){let n=this.cache,s=t.length,r=ru(e,s);si(n,r)||(i.uniform1iv(this.addr,r),ri(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||bg,r[o])}function $b(i,t,e){let n=this.cache,s=t.length,r=ru(e,s);si(n,r)||(i.uniform1iv(this.addr,r),ri(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Sg,r[o])}function Yb(i,t,e){let n=this.cache,s=t.length,r=ru(e,s);si(n,r)||(i.uniform1iv(this.addr,r),ri(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||wg,r[o])}function Kb(i,t,e){let n=this.cache,s=t.length,r=ru(e,s);si(n,r)||(i.uniform1iv(this.addr,r),ri(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Mg,r[o])}function Zb(i){switch(i){case 5126:return Ib;case 35664:return Lb;case 35665:return Db;case 35666:return kb;case 35674:return Ub;case 35675:return Nb;case 35676:return Fb;case 5124:case 35670:return Bb;case 35667:case 35671:return Ob;case 35668:case 35672:return zb;case 35669:case 35673:return Hb;case 5125:return Vb;case 36294:return Gb;case 36295:return Wb;case 36296:return qb;case 35678:case 36198:case 36298:case 36306:case 35682:return Xb;case 35679:case 36299:case 36307:return $b;case 35680:case 36300:case 36308:case 36293:return Yb;case 36289:case 36303:case 36311:case 36292:return Kb}}var Id=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pb(e.type)}},Ld=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zb(e.type)}},Dd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Pd=/(\w+)(\])?(\[|\.)?/g;function lg(i,t){i.seq.push(t),i.map[t.id]=t}function jb(i,t,e){let n=i.name,s=n.length;for(Pd.lastIndex=0;;){let r=Pd.exec(n),o=Pd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lg(e,l===void 0?new Id(a,i,t):new Ld(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Dd(a),lg(e,f)),e=f}}}var qo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);jb(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function hg(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Jb=37297,Qb=0;function tM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ug=new Zt;function eM(i){xe._getMatrix(ug,xe.workingColorSpace,i);let t=`mat3( ${ug.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Ha:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fg(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+tM(i.getShaderSource(t),a)}else return r}function iM(i,t){let e=eM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function nM(i,t){let e;switch(t){case R0:e="Linear";break;case C0:e="Reinhard";break;case P0:e="Cineon";break;case I0:e="ACESFilmic";break;case D0:e="AgX";break;case k0:e="Neutral";break;case L0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var iu=new F;function sM(){xe.getLuminanceCoefficients(iu);let i=iu.x.toFixed(4),t=iu.y.toFixed(4),e=iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lc).join(`
`)}function oM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function aM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function lc(i){return i!==""}function dg(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function pg(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cM=/^[ \t]*#include +<([\w\d./]+)>/gm;function kd(i){return i.replace(cM,hM)}var lM=new Map;function hM(i,t){let e=se[t];if(e===void 0){let n=lM.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kd(e)}var uM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mg(i){return i.replace(uM,fM)}function fM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gg(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function dM(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===od?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===a0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function pM(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ur:case Nr:t="ENVMAP_TYPE_CUBE";break;case ic:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mM(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Nr&&(t="ENVMAP_MODE_REFRACTION"),t}function gM(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mh:t="ENVMAP_BLENDING_MULTIPLY";break;case T0:t="ENVMAP_BLENDING_MIX";break;case A0:t="ENVMAP_BLENDING_ADD";break}return t}function xM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function yM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=dM(e),l=pM(e),h=mM(e),f=gM(e),u=xM(e),d=rM(e),g=oM(r),x=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(lc).join(`
`),p.length>0&&(p+=`
`)):(m=[gg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lc).join(`
`),p=[gg(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ys?"#define TONE_MAPPING":"",e.toneMapping!==ys?se.tonemapping_pars_fragment:"",e.toneMapping!==ys?nM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,iM("linearToOutputTexel",e.outputColorSpace),sM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lc).join(`
`)),o=kd(o),o=dg(o,e),o=pg(o,e),a=kd(a),a=dg(a,e),a=pg(a,e),o=mg(o),a=mg(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===vd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+m+o,v=y+p+a,M=hg(s,s.VERTEX_SHADER,_),w=hg(s,s.FRAGMENT_SHADER,v);s.attachShader(x,M),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(A){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(w)||"",V=C.trim(),B=L.trim(),Y=N.trim(),G=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,w);else{let nt=fg(s,M,"vertex"),ht=fg(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+V+`
`+nt+`
`+ht)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||Y==="")&&(j=!1);j&&(A.diagnostics={runnable:G,programLog:V,vertexShader:{log:B,prefix:m},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(M),s.deleteShader(w),P=new qo(s,x),b=aM(s,x)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Jb)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qb++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var vM=0,Ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Nd(t),e.set(t,n)),n}},Nd=class{constructor(t){this.id=vM++,this.code=t,this.usedTimes=0}};function _M(i,t,e,n,s,r,o){let a=new Wa,c=new Ud,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,A,C,L){let N=C.fog,V=L.geometry,B=b.isMeshStandardMaterial?C.environment:null,Y=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),G=Y&&Y.mapping===ic?Y.image.height:null,j=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let nt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ht=nt!==void 0?nt.length:0,mt=0;V.morphAttributes.position!==void 0&&(mt=1),V.morphAttributes.normal!==void 0&&(mt=2),V.morphAttributes.color!==void 0&&(mt=3);let zt,Ft,pt,W;if(j){let ge=qn[j];zt=ge.vertexShader,Ft=ge.fragmentShader}else zt=b.vertexShader,Ft=b.fragmentShader,c.update(b),pt=c.getVertexShaderID(b),W=c.getFragmentShaderID(b);let X=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Dt=L.isInstancedMesh===!0,wt=L.isBatchedMesh===!0,qt=!!b.map,ue=!!b.matcap,D=!!Y,te=!!b.aoMap,Bt=!!b.lightMap,Nt=!!b.bumpMap,St=!!b.normalMap,kt=!!b.displacementMap,ct=!!b.emissiveMap,Gt=!!b.metalnessMap,Pe=!!b.roughnessMap,me=b.anisotropy>0,I=b.clearcoat>0,E=b.dispersion>0,z=b.iridescence>0,K=b.sheen>0,et=b.transmission>0,Z=me&&!!b.anisotropyMap,At=I&&!!b.clearcoatMap,rt=I&&!!b.clearcoatNormalMap,xt=I&&!!b.clearcoatRoughnessMap,Et=z&&!!b.iridescenceMap,J=z&&!!b.iridescenceThicknessMap,tt=K&&!!b.sheenColorMap,Rt=K&&!!b.sheenRoughnessMap,yt=!!b.specularMap,at=!!b.specularColorMap,Ct=!!b.specularIntensityMap,k=et&&!!b.transmissionMap,st=et&&!!b.thicknessMap,ut=!!b.gradientMap,Tt=!!b.alphaMap,ot=b.alphaTest>0,Q=!!b.alphaHash,It=!!b.extensions,jt=ys;b.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(jt=i.toneMapping);let Se={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:zt,fragmentShader:Ft,defines:b.defines,customVertexShaderID:pt,customFragmentShaderID:W,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:wt,batchingColor:wt&&L._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&L.instanceColor!==null,instancingMorph:Dt&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Rr,alphaToCoverage:!!b.alphaToCoverage,map:qt,matcap:ue,envMap:D,envMapMode:D&&Y.mapping,envMapCubeUVHeight:G,aoMap:te,lightMap:Bt,bumpMap:Nt,normalMap:St,displacementMap:u&&kt,emissiveMap:ct,normalMapObjectSpace:St&&b.normalMapType===B0,normalMapTangentSpace:St&&b.normalMapType===xd,metalnessMap:Gt,roughnessMap:Pe,anisotropy:me,anisotropyMap:Z,clearcoat:I,clearcoatMap:At,clearcoatNormalMap:rt,clearcoatRoughnessMap:xt,dispersion:E,iridescence:z,iridescenceMap:Et,iridescenceThicknessMap:J,sheen:K,sheenColorMap:tt,sheenRoughnessMap:Rt,specularMap:yt,specularColorMap:at,specularIntensityMap:Ct,transmission:et,transmissionMap:k,thicknessMap:st,gradientMap:ut,opaque:b.transparent===!1&&b.blending===Tr&&b.alphaToCoverage===!1,alphaMap:Tt,alphaTest:ot,alphaHash:Q,combine:b.combine,mapUv:qt&&x(b.map.channel),aoMapUv:te&&x(b.aoMap.channel),lightMapUv:Bt&&x(b.lightMap.channel),bumpMapUv:Nt&&x(b.bumpMap.channel),normalMapUv:St&&x(b.normalMap.channel),displacementMapUv:kt&&x(b.displacementMap.channel),emissiveMapUv:ct&&x(b.emissiveMap.channel),metalnessMapUv:Gt&&x(b.metalnessMap.channel),roughnessMapUv:Pe&&x(b.roughnessMap.channel),anisotropyMapUv:Z&&x(b.anisotropyMap.channel),clearcoatMapUv:At&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:rt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:J&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&x(b.sheenRoughnessMap.channel),specularMapUv:yt&&x(b.specularMap.channel),specularColorMapUv:at&&x(b.specularColorMap.channel),specularIntensityMapUv:Ct&&x(b.specularIntensityMap.channel),transmissionMapUv:k&&x(b.transmissionMap.channel),thicknessMapUv:st&&x(b.thicknessMap.channel),alphaMapUv:Tt&&x(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(St||me),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(qt||Tt),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:dt,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:mt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:jt,decodeVideoTexture:qt&&b.map.isVideoTexture===!0&&xe.getTransfer(b.map.colorSpace)===we,decodeVideoTextureEmissive:ct&&b.emissiveMap.isVideoTexture===!0&&xe.getTransfer(b.emissiveMap.colorSpace)===we,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===he,flipSided:b.side===Pi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:It&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&b.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)S.push(A),S.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(y(S,b),_(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function _(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let S=g[b.type],A;if(S){let C=qn[S];A=K0.clone(C.uniforms)}else A=b.uniforms;return A}function M(b,S){let A;for(let C=0,L=h.length;C<L;C++){let N=h[C];if(N.cacheKey===S){A=N,++A.usedTimes;break}}return A===void 0&&(A=new yM(i,S,b,r),h.push(A)),A}function w(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function T(b){c.remove(b)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:P}}function bM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function MM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yg(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,u,d,g,x,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(f,u,d,g,x,m){let p=o(f,u,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,u){e.length>1&&e.sort(f||MM),n.length>1&&n.sort(u||xg),s.length>1&&s.sort(u||xg)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function SM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new yg,i.set(n,[o])):s>=r.length?(o=new yg,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function wM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Jt};break;case"SpotLight":e={position:new F,direction:new F,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function EM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var TM=0;function AM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function RM(i){let t=new wM,e=EM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new de,o=new de;function a(l){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,y=0,_=0,v=0,M=0,w=0,T=0;l.sort(AM);for(let b=0,S=l.length;b<S;b++){let A=l[b],C=A.color,L=A.intensity,N=A.distance,V=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=C.r*L,f+=C.g*L,u+=C.b*L;else if(A.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(A.sh.coefficients[B],L);T++}else if(A.isDirectionalLight){let B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Y=A.shadow,G=e.get(A);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=V,n.directionalShadowMatrix[d]=A.shadow.matrix,y++}n.directional[d]=B,d++}else if(A.isSpotLight){let B=t.get(A);B.position.setFromMatrixPosition(A.matrixWorld),B.color.copy(C).multiplyScalar(L),B.distance=N,B.coneCos=Math.cos(A.angle),B.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),B.decay=A.decay,n.spot[x]=B;let Y=A.shadow;if(A.map&&(n.spotLightMap[M]=A.map,M++,Y.updateMatrices(A),A.castShadow&&w++),n.spotLightMatrix[x]=Y.matrix,A.castShadow){let G=e.get(A);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=V,v++}x++}else if(A.isRectAreaLight){let B=t.get(A);B.color.copy(C).multiplyScalar(L),B.halfWidth.set(A.width*.5,0,0),B.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=B,m++}else if(A.isPointLight){let B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),B.distance=A.distance,B.decay=A.decay,A.castShadow){let Y=A.shadow,G=e.get(A);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=A.shadow.matrix,_++}n.point[g]=B,g++}else if(A.isHemisphereLight){let B=t.get(A);B.skyColor.copy(A.color).multiplyScalar(L),B.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let P=n.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==_||P.numSpotShadows!==v||P.numSpotMaps!==M||P.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=T,P.directionalLength=d,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=_,P.numSpotShadows=v,P.numSpotMaps=M,P.numLightProbes=T,n.version=TM++)}function c(l,h){let f=0,u=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let _=l[p];if(_.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function vg(i){let t=new RM(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function CM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new vg(i),t.set(s,[a])):r>=o.length?(a=new vg(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var PM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function LM(i,t,e){let n=new $s,s=new ae,r=new ae,o=new $e,a=new Zl({depthPacking:F0}),c=new jl,l={},h=e.maxTextureSize,f={[Oi]:Pi,[Pi]:Oi,[he]:he},u=new Sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:PM,fragmentShader:IM}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new Hi;g.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ce(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=od;let p=this.type;this.render=function(w,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(xs),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let L=p!==Wn&&this.type===Wn,N=p===Wn&&this.type!==Wn;for(let V=0,B=w.length;V<B;V++){let Y=w[V],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let j=G.getFrameExtents();if(s.multiply(j),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,G.mapSize.y=r.y)),G.map===null||L===!0||N===!0){let ht=this.type!==Wn?{minFilter:zi,magFilter:zi}:{};G.map!==null&&G.map.dispose(),G.map=new Gn(s.x,s.y,ht),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let nt=G.getViewportCount();for(let ht=0;ht<nt;ht++){let mt=G.getViewport(ht);o.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),C.viewport(o),G.updateMatrices(Y,ht),n=G.getFrustum(),v(T,P,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===Wn&&y(G,P),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,A)};function y(w,T){let P=t.update(x);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Gn(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(T,null,P,u,x,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(T,null,P,d,x,null)}function _(w,T,P,b){let S=null,A=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(A!==void 0)S=A;else if(S=P.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let C=S.uuid,L=T.uuid,N=l[C];N===void 0&&(N={},l[C]=N);let V=N[L];V===void 0&&(V=S.clone(),N[L]=V,T.addEventListener("dispose",M)),S=V}if(S.visible=T.visible,S.wireframe=T.wireframe,b===Wn?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:f[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let C=i.properties.get(S);C.light=P}return S}function v(w,T,P,b,S){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Wn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let L=t.update(w),N=w.material;if(Array.isArray(N)){let V=L.groups;for(let B=0,Y=V.length;B<Y;B++){let G=V[B],j=N[G.materialIndex];if(j&&j.visible){let nt=_(w,j,b,S);w.onBeforeShadow(i,w,T,P,L,nt,G),i.renderBufferDirect(P,null,L,nt,w,G),w.onAfterShadow(i,w,T,P,L,nt,G)}}}else if(N.visible){let V=_(w,N,b,S);w.onBeforeShadow(i,w,T,P,L,V,null),i.renderBufferDirect(P,null,L,V,w,null),w.onAfterShadow(i,w,T,P,L,V,null)}}let C=w.children;for(let L=0,N=C.length;L<N;L++)v(C[L],T,P,b,S)}function M(w){w.target.removeEventListener("dispose",M);for(let P in l){let b=l[P],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var DM={[ch]:lh,[hh]:dh,[uh]:ph,[Ar]:fh,[lh]:ch,[dh]:hh,[ph]:uh,[fh]:Ar};function kM(i,t){function e(){let k=!1,st=new $e,ut=null,Tt=new $e(0,0,0,0);return{setMask:function(ot){ut!==ot&&!k&&(i.colorMask(ot,ot,ot,ot),ut=ot)},setLocked:function(ot){k=ot},setClear:function(ot,Q,It,jt,Se){Se===!0&&(ot*=jt,Q*=jt,It*=jt),st.set(ot,Q,It,jt),Tt.equals(st)===!1&&(i.clearColor(ot,Q,It,jt),Tt.copy(st))},reset:function(){k=!1,ut=null,Tt.set(-1,0,0,0)}}}function n(){let k=!1,st=!1,ut=null,Tt=null,ot=null;return{setReversed:function(Q){if(st!==Q){let It=t.get("EXT_clip_control");Q?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),st=Q;let jt=ot;ot=null,this.setClear(jt)}},getReversed:function(){return st},setTest:function(Q){Q?X(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Q){ut!==Q&&!k&&(i.depthMask(Q),ut=Q)},setFunc:function(Q){if(st&&(Q=DM[Q]),Tt!==Q){switch(Q){case ch:i.depthFunc(i.NEVER);break;case lh:i.depthFunc(i.ALWAYS);break;case hh:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case uh:i.depthFunc(i.EQUAL);break;case fh:i.depthFunc(i.GEQUAL);break;case dh:i.depthFunc(i.GREATER);break;case ph:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=Q}},setLocked:function(Q){k=Q},setClear:function(Q){ot!==Q&&(st&&(Q=1-Q),i.clearDepth(Q),ot=Q)},reset:function(){k=!1,ut=null,Tt=null,ot=null,st=!1}}}function s(){let k=!1,st=null,ut=null,Tt=null,ot=null,Q=null,It=null,jt=null,Se=null;return{setTest:function(ge){k||(ge?X(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(ge){st!==ge&&!k&&(i.stencilMask(ge),st=ge)},setFunc:function(ge,gn,Di){(ut!==ge||Tt!==gn||ot!==Di)&&(i.stencilFunc(ge,gn,Di),ut=ge,Tt=gn,ot=Di)},setOp:function(ge,gn,Di){(Q!==ge||It!==gn||jt!==Di)&&(i.stencilOp(ge,gn,Di),Q=ge,It=gn,jt=Di)},setLocked:function(ge){k=ge},setClear:function(ge){Se!==ge&&(i.clearStencil(ge),Se=ge)},reset:function(){k=!1,st=null,ut=null,Tt=null,ot=null,Q=null,It=null,jt=null,Se=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,M=null,w=null,T=new Jt(0,0,0),P=0,b=!1,S=null,A=null,C=null,L=null,N=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Y=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=Y>=2);let j=null,nt={},ht=i.getParameter(i.SCISSOR_BOX),mt=i.getParameter(i.VIEWPORT),zt=new $e().fromArray(ht),Ft=new $e().fromArray(mt);function pt(k,st,ut,Tt){let ot=new Uint8Array(4),Q=i.createTexture();i.bindTexture(k,Q),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<ut;It++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(st+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return Q}let W={};W[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(i.DEPTH_TEST),o.setFunc(Ar),Nt(!1),St(rd),X(i.CULL_FACE),te(xs);function X(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function dt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Dt(k,st){return f[k]!==st?(i.bindFramebuffer(k,st),f[k]=st,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=st),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=st),!0):!1}function wt(k,st){let ut=d,Tt=!1;if(k){ut=u.get(st),ut===void 0&&(ut=[],u.set(st,ut));let ot=k.textures;if(ut.length!==ot.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,It=ot.length;Q<It;Q++)ut[Q]=i.COLOR_ATTACHMENT0+Q;ut.length=ot.length,Tt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(ut)}function qt(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let ue={[Gs]:i.FUNC_ADD,[l0]:i.FUNC_SUBTRACT,[h0]:i.FUNC_REVERSE_SUBTRACT};ue[u0]=i.MIN,ue[f0]=i.MAX;let D={[d0]:i.ZERO,[p0]:i.ONE,[m0]:i.SRC_COLOR,[Ol]:i.SRC_ALPHA,[b0]:i.SRC_ALPHA_SATURATE,[v0]:i.DST_COLOR,[x0]:i.DST_ALPHA,[g0]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[_0]:i.ONE_MINUS_DST_COLOR,[y0]:i.ONE_MINUS_DST_ALPHA,[M0]:i.CONSTANT_COLOR,[S0]:i.ONE_MINUS_CONSTANT_COLOR,[w0]:i.CONSTANT_ALPHA,[E0]:i.ONE_MINUS_CONSTANT_ALPHA};function te(k,st,ut,Tt,ot,Q,It,jt,Se,ge){if(k===xs){x===!0&&(dt(i.BLEND),x=!1);return}if(x===!1&&(X(i.BLEND),x=!0),k!==c0){if(k!==m||ge!==b){if((p!==Gs||v!==Gs)&&(i.blendEquation(i.FUNC_ADD),p=Gs,v=Gs),ge)switch(k){case Tr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wn:i.blendFunc(i.ONE,i.ONE);break;case ad:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Tr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ad:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,_=null,M=null,w=null,T.set(0,0,0),P=0,m=k,b=ge}return}ot=ot||st,Q=Q||ut,It=It||Tt,(st!==p||ot!==v)&&(i.blendEquationSeparate(ue[st],ue[ot]),p=st,v=ot),(ut!==y||Tt!==_||Q!==M||It!==w)&&(i.blendFuncSeparate(D[ut],D[Tt],D[Q],D[It]),y=ut,_=Tt,M=Q,w=It),(jt.equals(T)===!1||Se!==P)&&(i.blendColor(jt.r,jt.g,jt.b,Se),T.copy(jt),P=Se),m=k,b=!1}function Bt(k,st){k.side===he?dt(i.CULL_FACE):X(i.CULL_FACE);let ut=k.side===Pi;st&&(ut=!ut),Nt(ut),k.blending===Tr&&k.transparent===!1?te(xs):te(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Tt=k.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ct(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(k){S!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),S=k)}function St(k){k!==r0?(X(i.CULL_FACE),k!==A&&(k===rd?i.cullFace(i.BACK):k===o0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),A=k}function kt(k){k!==C&&(B&&i.lineWidth(k),C=k)}function ct(k,st,ut){k?(X(i.POLYGON_OFFSET_FILL),(L!==st||N!==ut)&&(i.polygonOffset(st,ut),L=st,N=ut)):dt(i.POLYGON_OFFSET_FILL)}function Gt(k){k?X(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function Pe(k){k===void 0&&(k=i.TEXTURE0+V-1),j!==k&&(i.activeTexture(k),j=k)}function me(k,st,ut){ut===void 0&&(j===null?ut=i.TEXTURE0+V-1:ut=j);let Tt=nt[ut];Tt===void 0&&(Tt={type:void 0,texture:void 0},nt[ut]=Tt),(Tt.type!==k||Tt.texture!==st)&&(j!==ut&&(i.activeTexture(ut),j=ut),i.bindTexture(k,st||W[k]),Tt.type=k,Tt.texture=st)}function I(){let k=nt[j];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(k){zt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),zt.copy(k))}function Rt(k){Ft.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Ft.copy(k))}function yt(k,st){let ut=l.get(st);ut===void 0&&(ut=new WeakMap,l.set(st,ut));let Tt=ut.get(k);Tt===void 0&&(Tt=i.getUniformBlockIndex(st,k.name),ut.set(k,Tt))}function at(k,st){let Tt=l.get(st).get(k);c.get(st)!==Tt&&(i.uniformBlockBinding(st,Tt,k.__bindingPointIndex),c.set(st,Tt))}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,nt={},f={},u=new WeakMap,d=[],g=null,x=!1,m=null,p=null,y=null,_=null,v=null,M=null,w=null,T=new Jt(0,0,0),P=0,b=!1,S=null,A=null,C=null,L=null,N=null,zt.set(0,0,i.canvas.width,i.canvas.height),Ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:dt,bindFramebuffer:Dt,drawBuffers:wt,useProgram:qt,setBlending:te,setMaterial:Bt,setFlipSided:Nt,setCullFace:St,setLineWidth:kt,setPolygonOffset:ct,setScissorTest:Gt,activeTexture:Pe,bindTexture:me,unbindTexture:I,compressedTexImage2D:E,compressedTexImage3D:z,texImage2D:Et,texImage3D:J,updateUBOMapping:yt,uniformBlockBinding:at,texStorage2D:rt,texStorage3D:xt,texSubImage2D:K,texSubImage3D:et,compressedTexSubImage2D:Z,compressedTexSubImage3D:At,scissor:tt,viewport:Rt,reset:Ct}}function UM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return d?new OffscreenCanvas(I,E):Lo("canvas")}function x(I,E,z){let K=1,et=me(I);if((et.width>z||et.height>z)&&(K=z/Math.max(et.width,et.height)),K<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Z=Math.floor(K*et.width),At=Math.floor(K*et.height);f===void 0&&(f=g(Z,At));let rt=E?g(Z,At):f;return rt.width=Z,rt.height=At,rt.getContext("2d").drawImage(I,0,0,Z,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Z+"x"+At+")."),rt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,E,z,K,et=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Z=E;if(E===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8)),E===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),E===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8)),E===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),E===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),E===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),E===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),E===i.RGBA){let At=et?Ha:xe.getTransfer(K);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=At===we?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function v(I,E){let z;return I?E===null||E===Js||E===Ho?z=i.DEPTH24_STENCIL8:E===Tn?z=i.DEPTH32F_STENCIL8:E===Oo&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Js||E===Ho?z=i.DEPTH_COMPONENT24:E===Tn?z=i.DEPTH_COMPONENT32F:E===Oo&&(z=i.DEPTH_COMPONENT16),z}function M(I,E){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==zi&&I.minFilter!==Ri?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function w(I){let E=I.target;E.removeEventListener("dispose",w),P(E),E.isVideoTexture&&h.delete(E)}function T(I){let E=I.target;E.removeEventListener("dispose",T),S(E)}function P(I){let E=n.get(I);if(E.__webglInit===void 0)return;let z=I.source,K=u.get(z);if(K){let et=K[E.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(I),Object.keys(K).length===0&&u.delete(z)}n.remove(I)}function b(I){let E=n.get(I);i.deleteTexture(E.__webglTexture);let z=I.source,K=u.get(z);delete K[E.__cacheKey],o.memory.textures--}function S(I){let E=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let et=0;et<E.__webglFramebuffer[K].length;et++)i.deleteFramebuffer(E.__webglFramebuffer[K][et]);else i.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)i.deleteFramebuffer(E.__webglFramebuffer[K]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let z=I.textures;for(let K=0,et=z.length;K<et;K++){let Z=n.get(z[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(z[K])}n.remove(I)}let A=0;function C(){A=0}function L(){let I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function N(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function V(I,E){let z=n.get(I);if(I.isVideoTexture&&Gt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let K=I.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(z,I,E);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+E)}function B(I,E){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){W(z,I,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+E)}function Y(I,E){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){W(z,I,E);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+E)}function G(I,E){let z=n.get(I);if(I.version>0&&z.__version!==I.version){X(z,I,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+E)}let j={[Ws]:i.REPEAT,[Vs]:i.CLAMP_TO_EDGE,[Hl]:i.MIRRORED_REPEAT},nt={[zi]:i.NEAREST,[U0]:i.NEAREST_MIPMAP_NEAREST,[nc]:i.NEAREST_MIPMAP_LINEAR,[Ri]:i.LINEAR,[yh]:i.LINEAR_MIPMAP_NEAREST,[js]:i.LINEAR_MIPMAP_LINEAR},ht={[O0]:i.NEVER,[q0]:i.ALWAYS,[z0]:i.LESS,[yd]:i.LEQUAL,[H0]:i.EQUAL,[W0]:i.GEQUAL,[V0]:i.GREATER,[G0]:i.NOTEQUAL};function mt(I,E){if(E.type===Tn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ri||E.magFilter===yh||E.magFilter===nc||E.magFilter===js||E.minFilter===Ri||E.minFilter===yh||E.minFilter===nc||E.minFilter===js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,j[E.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,j[E.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,j[E.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,nt[E.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,nt[E.minFilter]),E.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ht[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===zi||E.minFilter!==nc&&E.minFilter!==js||E.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function zt(I,E){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",w));let K=E.source,et=u.get(K);et===void 0&&(et={},u.set(K,et));let Z=N(E);if(Z!==I.__cacheKey){et[Z]===void 0&&(et[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),et[Z].usedTimes++;let At=et[I.__cacheKey];At!==void 0&&(et[I.__cacheKey].usedTimes--,At.usedTimes===0&&b(E)),I.__cacheKey=Z,I.__webglTexture=et[Z].texture}return z}function Ft(I,E,z){return Math.floor(Math.floor(I/z)/E)}function pt(I,E,z,K){let Z=I.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,z,K,E.data);else{Z.sort((J,tt)=>J.start-tt.start);let At=0;for(let J=1;J<Z.length;J++){let tt=Z[At],Rt=Z[J],yt=tt.start+tt.count,at=Ft(Rt.start,E.width,4),Ct=Ft(tt.start,E.width,4);Rt.start<=yt+1&&at===Ct&&Ft(Rt.start+Rt.count-1,E.width,4)===at?tt.count=Math.max(tt.count,Rt.start+Rt.count-tt.start):(++At,Z[At]=Rt)}Z.length=At+1;let rt=i.getParameter(i.UNPACK_ROW_LENGTH),xt=i.getParameter(i.UNPACK_SKIP_PIXELS),Et=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let J=0,tt=Z.length;J<tt;J++){let Rt=Z[J],yt=Math.floor(Rt.start/4),at=Math.ceil(Rt.count/4),Ct=yt%E.width,k=Math.floor(yt/E.width),st=at,ut=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,Ct,k,st,ut,z,K,E.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,rt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function W(I,E,z){let K=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=i.TEXTURE_3D);let et=zt(I,E),Z=E.source;e.bindTexture(K,I.__webglTexture,i.TEXTURE0+z);let At=n.get(Z);if(Z.version!==At.__version||et===!0){e.activeTexture(i.TEXTURE0+z);let rt=xe.getPrimaries(xe.workingColorSpace),xt=E.colorSpace===An?null:xe.getPrimaries(E.colorSpace),Et=E.colorSpace===An||rt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let J=x(E.image,!1,s.maxTextureSize);J=Pe(E,J);let tt=r.convert(E.format,E.colorSpace),Rt=r.convert(E.type),yt=_(E.internalFormat,tt,Rt,E.colorSpace,E.isVideoTexture);mt(K,E);let at,Ct=E.mipmaps,k=E.isVideoTexture!==!0,st=At.__version===void 0||et===!0,ut=Z.dataReady,Tt=M(E,J);if(E.isDepthTexture)yt=v(E.format===Vo,E.type),st&&(k?e.texStorage2D(i.TEXTURE_2D,1,yt,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,yt,J.width,J.height,0,tt,Rt,null));else if(E.isDataTexture)if(Ct.length>0){k&&st&&e.texStorage2D(i.TEXTURE_2D,Tt,yt,Ct[0].width,Ct[0].height);for(let ot=0,Q=Ct.length;ot<Q;ot++)at=Ct[ot],k?ut&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,at.width,at.height,tt,Rt,at.data):e.texImage2D(i.TEXTURE_2D,ot,yt,at.width,at.height,0,tt,Rt,at.data);E.generateMipmaps=!1}else k?(st&&e.texStorage2D(i.TEXTURE_2D,Tt,yt,J.width,J.height),ut&&pt(E,J,tt,Rt)):e.texImage2D(i.TEXTURE_2D,0,yt,J.width,J.height,0,tt,Rt,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){k&&st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,yt,Ct[0].width,Ct[0].height,J.depth);for(let ot=0,Q=Ct.length;ot<Q;ot++)if(at=Ct[ot],E.format!==ln)if(tt!==null)if(k){if(ut)if(E.layerUpdates.size>0){let It=wd(at.width,at.height,E.format,E.type);for(let jt of E.layerUpdates){let Se=at.data.subarray(jt*It/at.data.BYTES_PER_ELEMENT,(jt+1)*It/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,jt,at.width,at.height,1,tt,Se)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,at.width,at.height,J.depth,tt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,yt,at.width,at.height,J.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,at.width,at.height,J.depth,tt,Rt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,yt,at.width,at.height,J.depth,0,tt,Rt,at.data)}else{k&&st&&e.texStorage2D(i.TEXTURE_2D,Tt,yt,Ct[0].width,Ct[0].height);for(let ot=0,Q=Ct.length;ot<Q;ot++)at=Ct[ot],E.format!==ln?tt!==null?k?ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,at.width,at.height,tt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,yt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ut&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,at.width,at.height,tt,Rt,at.data):e.texImage2D(i.TEXTURE_2D,ot,yt,at.width,at.height,0,tt,Rt,at.data)}else if(E.isDataArrayTexture)if(k){if(st&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,yt,J.width,J.height,J.depth),ut)if(E.layerUpdates.size>0){let ot=wd(J.width,J.height,E.format,E.type);for(let Q of E.layerUpdates){let It=J.data.subarray(Q*ot/J.data.BYTES_PER_ELEMENT,(Q+1)*ot/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,J.width,J.height,1,tt,Rt,It)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,tt,Rt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,J.width,J.height,J.depth,0,tt,Rt,J.data);else if(E.isData3DTexture)k?(st&&e.texStorage3D(i.TEXTURE_3D,Tt,yt,J.width,J.height,J.depth),ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,tt,Rt,J.data)):e.texImage3D(i.TEXTURE_3D,0,yt,J.width,J.height,J.depth,0,tt,Rt,J.data);else if(E.isFramebufferTexture){if(st)if(k)e.texStorage2D(i.TEXTURE_2D,Tt,yt,J.width,J.height);else{let ot=J.width,Q=J.height;for(let It=0;It<Tt;It++)e.texImage2D(i.TEXTURE_2D,It,yt,ot,Q,0,tt,Rt,null),ot>>=1,Q>>=1}}else if(Ct.length>0){if(k&&st){let ot=me(Ct[0]);e.texStorage2D(i.TEXTURE_2D,Tt,yt,ot.width,ot.height)}for(let ot=0,Q=Ct.length;ot<Q;ot++)at=Ct[ot],k?ut&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,tt,Rt,at):e.texImage2D(i.TEXTURE_2D,ot,yt,tt,Rt,at);E.generateMipmaps=!1}else if(k){if(st){let ot=me(J);e.texStorage2D(i.TEXTURE_2D,Tt,yt,ot.width,ot.height)}ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt,Rt,J)}else e.texImage2D(i.TEXTURE_2D,0,yt,tt,Rt,J);m(E)&&p(K),At.__version=Z.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function X(I,E,z){if(E.image.length!==6)return;let K=zt(I,E),et=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+z);let Z=n.get(et);if(et.version!==Z.__version||K===!0){e.activeTexture(i.TEXTURE0+z);let At=xe.getPrimaries(xe.workingColorSpace),rt=E.colorSpace===An?null:xe.getPrimaries(E.colorSpace),xt=E.colorSpace===An||At===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Et=E.isCompressedTexture||E.image[0].isCompressedTexture,J=E.image[0]&&E.image[0].isDataTexture,tt=[];for(let Q=0;Q<6;Q++)!Et&&!J?tt[Q]=x(E.image[Q],!0,s.maxCubemapSize):tt[Q]=J?E.image[Q].image:E.image[Q],tt[Q]=Pe(E,tt[Q]);let Rt=tt[0],yt=r.convert(E.format,E.colorSpace),at=r.convert(E.type),Ct=_(E.internalFormat,yt,at,E.colorSpace),k=E.isVideoTexture!==!0,st=Z.__version===void 0||K===!0,ut=et.dataReady,Tt=M(E,Rt);mt(i.TEXTURE_CUBE_MAP,E);let ot;if(Et){k&&st&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Ct,Rt.width,Rt.height);for(let Q=0;Q<6;Q++){ot=tt[Q].mipmaps;for(let It=0;It<ot.length;It++){let jt=ot[It];E.format!==ln?yt!==null?k?ut&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,0,0,jt.width,jt.height,yt,jt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,Ct,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,0,0,jt.width,jt.height,yt,at,jt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It,Ct,jt.width,jt.height,0,yt,at,jt.data)}}}else{if(ot=E.mipmaps,k&&st){ot.length>0&&Tt++;let Q=me(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Ct,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(J){k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,tt[Q].width,tt[Q].height,yt,at,tt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ct,tt[Q].width,tt[Q].height,0,yt,at,tt[Q].data);for(let It=0;It<ot.length;It++){let Se=ot[It].image[Q].image;k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,0,0,Se.width,Se.height,yt,at,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,Ct,Se.width,Se.height,0,yt,at,Se.data)}}else{k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,yt,at,tt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ct,yt,at,tt[Q]);for(let It=0;It<ot.length;It++){let jt=ot[It];k?ut&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,0,0,yt,at,jt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,It+1,Ct,yt,at,jt.image[Q])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),Z.__version=et.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function dt(I,E,z,K,et,Z){let At=r.convert(z.format,z.colorSpace),rt=r.convert(z.type),xt=_(z.internalFormat,At,rt,z.colorSpace),Et=n.get(E),J=n.get(z);if(J.__renderTarget=E,!Et.__hasExternalTextures){let tt=Math.max(1,E.width>>Z),Rt=Math.max(1,E.height>>Z);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,Z,xt,tt,Rt,E.depth,0,At,rt,null):e.texImage2D(et,Z,xt,tt,Rt,0,At,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),ct(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,et,J.__webglTexture,0,kt(E)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,et,J.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(I,E,z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),E.depthBuffer){let K=E.depthTexture,et=K&&K.isDepthTexture?K.type:null,Z=v(E.stencilBuffer,et),At=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=kt(E);ct(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,Z,E.width,E.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,Z,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Z,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,I)}else{let K=E.textures;for(let et=0;et<K.length;et++){let Z=K[et],At=r.convert(Z.format,Z.colorSpace),rt=r.convert(Z.type),xt=_(Z.internalFormat,At,rt,Z.colorSpace),Et=kt(E);z&&ct(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,xt,E.width,E.height):ct(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,xt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,xt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(E.depthTexture);K.__renderTarget=E,(!K.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),V(E.depthTexture,0);let et=K.__webglTexture,Z=kt(E);if(E.depthTexture.format===Io)ct(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(E.depthTexture.format===Vo)ct(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function qt(I){let E=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let K=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){let et=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",et)};K.addEventListener("dispose",et),E.__depthDisposeCallback=et}E.__boundDepthTexture=K}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let K=I.texture.mipmaps;K&&K.length>0?wt(E.__webglFramebuffer[0],I):wt(E.__webglFramebuffer,I)}else if(z){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=i.createRenderbuffer(),Dt(E.__webglDepthbuffer[K],I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Z)}}else{let K=I.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Dt(E.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(I,E,z){let K=n.get(I);E!==void 0&&dt(K.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&qt(I)}function D(I){let E=I.texture,z=n.get(I),K=n.get(E);I.addEventListener("dispose",T);let et=I.textures,Z=I.isWebGLCubeRenderTarget===!0,At=et.length>1;if(At||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=E.version,o.memory.textures++),Z){z.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer[rt]=[];for(let xt=0;xt<E.mipmaps.length;xt++)z.__webglFramebuffer[rt][xt]=i.createFramebuffer()}else z.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){z.__webglFramebuffer=[];for(let rt=0;rt<E.mipmaps.length;rt++)z.__webglFramebuffer[rt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(At)for(let rt=0,xt=et.length;rt<xt;rt++){let Et=n.get(et[rt]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ct(I)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let rt=0;rt<et.length;rt++){let xt=et[rt];z.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[rt]);let Et=r.convert(xt.format,xt.colorSpace),J=r.convert(xt.type),tt=_(xt.internalFormat,Et,J,xt.colorSpace,I.isXRRenderTarget===!0),Rt=kt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,tt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,z.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),mt(i.TEXTURE_CUBE_MAP,E);for(let rt=0;rt<6;rt++)if(E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)dt(z.__webglFramebuffer[rt][xt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,xt);else dt(z.__webglFramebuffer[rt],I,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let rt=0,xt=et.length;rt<xt;rt++){let Et=et[rt],J=n.get(Et),tt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(tt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,J.__webglTexture),mt(tt,Et),dt(z.__webglFramebuffer,I,Et,i.COLOR_ATTACHMENT0+rt,tt,0),m(Et)&&p(tt)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(rt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,K.__webglTexture),mt(rt,E),E.mipmaps&&E.mipmaps.length>0)for(let xt=0;xt<E.mipmaps.length;xt++)dt(z.__webglFramebuffer[xt],I,E,i.COLOR_ATTACHMENT0,rt,xt);else dt(z.__webglFramebuffer,I,E,i.COLOR_ATTACHMENT0,rt,0);m(E)&&p(rt),e.unbindTexture()}I.depthBuffer&&qt(I)}function te(I){let E=I.textures;for(let z=0,K=E.length;z<K;z++){let et=E[z];if(m(et)){let Z=y(I),At=n.get(et).__webglTexture;e.bindTexture(Z,At),p(Z),e.unbindTexture()}}}let Bt=[],Nt=[];function St(I){if(I.samples>0){if(ct(I)===!1){let E=I.textures,z=I.width,K=I.height,et=i.COLOR_BUFFER_BIT,Z=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(I),rt=E.length>1;if(rt)for(let Et=0;Et<E.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let xt=I.texture.mipmaps;xt&&xt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Et=0;Et<E.length;Et++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);let J=n.get(E[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,z,K,0,0,z,K,et,i.NEAREST),c===!0&&(Bt.length=0,Nt.length=0,Bt.push(i.COLOR_ATTACHMENT0+Et),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Bt.push(Z),Nt.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Nt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let Et=0;Et<E.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,At.__webglColorRenderbuffer[Et]);let J=n.get(E[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,J,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){let E=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function kt(I){return Math.min(s.maxSamples,I.samples)}function ct(I){let E=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Gt(I){let E=o.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Pe(I,E){let z=I.colorSpace,K=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==Rr&&z!==An&&(xe.getTransfer(z)===we?(K!==ln||et!==En)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),E}function me(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=C,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=ue,this.setupRenderTarget=D,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=ct}function NM(i,t){function e(n,s=An){let r,o=xe.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===_h)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===fd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hd)return i.BYTE;if(n===ud)return i.SHORT;if(n===Oo)return i.UNSIGNED_SHORT;if(n===vh)return i.INT;if(n===Js)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===zo)return i.HALF_FLOAT;if(n===pd)return i.ALPHA;if(n===md)return i.RGB;if(n===ln)return i.RGBA;if(n===Io)return i.DEPTH_COMPONENT;if(n===Vo)return i.DEPTH_STENCIL;if(n===Mh)return i.RED;if(n===Sh)return i.RED_INTEGER;if(n===gd)return i.RG;if(n===wh)return i.RG_INTEGER;if(n===Eh)return i.RGBA_INTEGER;if(n===sc||n===rc||n===oc||n===ac)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ac)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Th||n===Ah||n===Rh||n===Ch)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Th)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ph||n===Ih||n===Lh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ph||n===Ih)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dh||n===kh||n===Uh||n===Nh||n===Fh||n===Bh||n===Oh||n===zh||n===Hh||n===Vh||n===Gh||n===Wh||n===qh||n===Xh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xh)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$h||n===Yh||n===Kh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$h)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zh||n===jh||n===Jh||n===Qh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ho?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var FM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Za(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Sn({vertexShader:FM,fragmentShader:BM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bd=class extends gs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Fd,p={},y=e.getContextAttributes(),_=null,v=null,M=[],w=[],T=new ae,P=null,b=new ui;b.viewport=new $e;let S=new ui;S.viewport=new $e;let A=[b,S],C=new ah,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let X=M[W];return X===void 0&&(X=new Uo,M[W]=X),X.getTargetRaySpace()},this.getControllerGrip=function(W){let X=M[W];return X===void 0&&(X=new Uo,M[W]=X),X.getGripSpace()},this.getHand=function(W){let X=M[W];return X===void 0&&(X=new Uo,M[W]=X),X.getHandSpace()};function V(W){let X=w.indexOf(W.inputSource);if(X===-1)return;let dt=M[X];dt!==void 0&&(dt.update(W.inputSource,W.frame,l||o),dt.dispatchEvent({type:W.type,data:W.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let W=0;W<M.length;W++){let X=w[W];X!==null&&(w[W]=null,M[W].disconnect(X))}L=null,N=null,m.reset();for(let W in p)delete p[W];t.setRenderTarget(_),d=null,u=null,f=null,s=null,v=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Dt=null,wt=null;y.depth&&(wt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=y.stencil?Vo:Io,Dt=y.stencil?Ho:Js);let qt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(qt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Gn(u.textureWidth,u.textureHeight,{format:ln,type:En,depthTexture:new Ka(u.textureWidth,u.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let dt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Gn(d.framebufferWidth,d.framebufferHeight,{format:ln,type:En,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),pt.setContext(s),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(W){for(let X=0;X<W.removed.length;X++){let dt=W.removed[X],Dt=w.indexOf(dt);Dt>=0&&(w[Dt]=null,M[Dt].disconnect(dt))}for(let X=0;X<W.added.length;X++){let dt=W.added[X],Dt=w.indexOf(dt);if(Dt===-1){for(let qt=0;qt<M.length;qt++)if(qt>=w.length){w.push(dt),Dt=qt;break}else if(w[qt]===null){w[qt]=dt,Dt=qt;break}if(Dt===-1)break}let wt=M[Dt];wt&&wt.connect(dt)}}let G=new F,j=new F;function nt(W,X,dt){G.setFromMatrixPosition(X.matrixWorld),j.setFromMatrixPosition(dt.matrixWorld);let Dt=G.distanceTo(j),wt=X.projectionMatrix.elements,qt=dt.projectionMatrix.elements,ue=wt[14]/(wt[10]-1),D=wt[14]/(wt[10]+1),te=(wt[9]+1)/wt[5],Bt=(wt[9]-1)/wt[5],Nt=(wt[8]-1)/wt[0],St=(qt[8]+1)/qt[0],kt=ue*Nt,ct=ue*St,Gt=Dt/(-Nt+St),Pe=Gt*-Nt;if(X.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Pe),W.translateZ(Gt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),wt[10]===-1)W.projectionMatrix.copy(X.projectionMatrix),W.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let me=ue+Gt,I=D+Gt,E=kt-Pe,z=ct+(Dt-Pe),K=te*D/I*me,et=Bt*D/I*me;W.projectionMatrix.makePerspective(E,z,K,et,me,I),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ht(W,X){X===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(X.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let X=W.near,dt=W.far;m.texture!==null&&(m.depthNear>0&&(X=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),C.near=S.near=b.near=X,C.far=S.far=b.far=dt,(L!==C.near||N!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,N=C.far),C.layers.mask=W.layers.mask|6,b.layers.mask=C.layers.mask&3,S.layers.mask=C.layers.mask&5;let Dt=W.parent,wt=C.cameras;ht(C,Dt);for(let qt=0;qt<wt.length;qt++)ht(wt[qt],Dt);wt.length===2?nt(C,b,S):C.projectionMatrix.copy(b.projectionMatrix),mt(W,C,Dt)};function mt(W,X,dt){dt===null?W.matrix.copy(X.matrixWorld):(W.matrix.copy(dt.matrixWorld),W.matrix.invert(),W.matrix.multiply(X.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(X.projectionMatrix),W.projectionMatrixInverse.copy(X.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Gl*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(W){return p[W]};let zt=null;function Ft(W,X){if(h=X.getViewerPose(l||o),g=X,h!==null){let dt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Dt=!1;dt.length!==C.cameras.length&&(C.cameras.length=0,Dt=!0);for(let D=0;D<dt.length;D++){let te=dt[D],Bt=null;if(d!==null)Bt=d.getViewport(te);else{let St=f.getViewSubImage(u,te);Bt=St.viewport,D===0&&(t.setRenderTargetTextures(v,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(v))}let Nt=A[D];Nt===void 0&&(Nt=new ui,Nt.layers.enable(D),Nt.viewport=new $e,A[D]=Nt),Nt.matrix.fromArray(te.transform.matrix),Nt.matrix.decompose(Nt.position,Nt.quaternion,Nt.scale),Nt.projectionMatrix.fromArray(te.projectionMatrix),Nt.projectionMatrixInverse.copy(Nt.projectionMatrix).invert(),Nt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),D===0&&(C.matrix.copy(Nt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Dt===!0&&C.cameras.push(Nt)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let D=f.getDepthInformation(dt[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(wt&&wt.includes("camera-access")&&x){t.state.unbindTexture(),f=n.getBinding();for(let D=0;D<dt.length;D++){let te=dt[D].camera;if(te){let Bt=p[te];Bt||(Bt=new Za,p[te]=Bt);let Nt=f.getCameraImage(te);Bt.sourceTexture=Nt}}}}for(let dt=0;dt<M.length;dt++){let Dt=w[dt],wt=M[dt];Dt!==null&&wt!==void 0&&wt.update(Dt,X,l||o)}zt&&zt(W,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}let pt=new _g;pt.setAnimationLoop(Ft),this.setAnimationLoop=function(W){zt=W},this.dispose=function(){}}},Or=new Ji,OM=new de;function zM(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,y,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Pi&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Pi&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,Or.copy(v),Or.x*=-1,Or.y*=-1,Or.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),m.envMapRotation.value.setFromMatrix4(OM.makeRotationFromEuler(Or)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pi&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function HM(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function l(y,_){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let M=_.program;n.updateUBOMapping(y,M);let w=t.render.frame;r[y.id]!==w&&(u(y),r[y.id]=w)}function h(y){let _=f();y.__bindingPointIndex=_;let v=i.createBuffer(),M=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let _=s[y.id],v=y.uniforms,M=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,T=v.length;w<T;w++){let P=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,S=P.length;b<S;b++){let A=P[b];if(d(A,w,b,M)===!0){let C=A.__offset,L=Array.isArray(A.value)?A.value:[A.value],N=0;for(let V=0;V<L.length;V++){let B=L[V],Y=x(B);typeof B=="number"||typeof B=="boolean"?(A.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,C+N,A.__data)):B.isMatrix3?(A.__data[0]=B.elements[0],A.__data[1]=B.elements[1],A.__data[2]=B.elements[2],A.__data[3]=0,A.__data[4]=B.elements[3],A.__data[5]=B.elements[4],A.__data[6]=B.elements[5],A.__data[7]=0,A.__data[8]=B.elements[6],A.__data[9]=B.elements[7],A.__data[10]=B.elements[8],A.__data[11]=0):(B.toArray(A.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,M){let w=y.value,T=_+"_"+v;if(M[T]===void 0)return typeof w=="number"||typeof w=="boolean"?M[T]=w:M[T]=w.clone(),!0;{let P=M[T];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return M[T]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function g(y){let _=y.uniforms,v=0,M=16;for(let T=0,P=_.length;T<P;T++){let b=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,A=b.length;S<A;S++){let C=b[S],L=Array.isArray(C.value)?C.value:[C.value];for(let N=0,V=L.length;N<V;N++){let B=L[N],Y=x(B),G=v%M,j=G%Y.boundary,nt=G+j;v+=j,nt!==0&&M-nt<Y.storage&&(v+=M-nt),C.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=Y.storage}}}let w=v%M;return w>0&&(v+=M-w),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var su=class{constructor(t={}){let{canvas:e=X0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=Xe;let w=0,T=0,P=null,b=-1,S=null,A=new $e,C=new $e,L=null,N=new Jt(0),V=0,B=e.width,Y=e.height,G=1,j=null,nt=null,ht=new $e(0,0,B,Y),mt=new $e(0,0,B,Y),zt=!1,Ft=new $s,pt=!1,W=!1,X=new de,dt=new F,Dt=new $e,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function ue(){return P===null?G:1}let D=n;function te(R,O){return e.getContext(R,O)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),D===null){let O="webgl2";if(D=te(O,R),D===null)throw te(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Bt,Nt,St,kt,ct,Gt,Pe,me,I,E,z,K,et,Z,At,rt,xt,Et,J,tt,Rt,yt,at,Ct;function k(){Bt=new rb(D),Bt.init(),yt=new NM(D,Bt),Nt=new J_(D,Bt,t,yt),St=new kM(D,Bt),Nt.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),kt=new cb(D),ct=new bM,Gt=new UM(D,Bt,St,ct,Nt,yt,kt),Pe=new tb(v),me=new sb(v),I=new py(D),at=new Z_(D,I),E=new ob(D,I,kt,at),z=new hb(D,E,I,kt),J=new lb(D,Nt,Gt),rt=new Q_(ct),K=new _M(v,Pe,me,Bt,Nt,at,rt),et=new zM(v,ct),Z=new SM,At=new CM(Bt),Et=new K_(v,Pe,me,St,z,d,c),xt=new LM(v,z,Nt),Ct=new HM(D,kt,Nt,St),tt=new j_(D,Bt,kt),Rt=new ab(D,Bt,kt),kt.programs=K.programs,v.capabilities=Nt,v.extensions=Bt,v.properties=ct,v.renderLists=Z,v.shadowMap=xt,v.state=St,v.info=kt}k();let st=new Bd(v,D);this.xr=st,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=Bt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Bt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(B,Y,!1))},this.getSize=function(R){return R.set(B,Y)},this.setSize=function(R,O,q=!0){if(st.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,Y=O,e.width=Math.floor(R*G),e.height=Math.floor(O*G),q===!0&&(e.style.width=R+"px",e.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(B*G,Y*G).floor()},this.setDrawingBufferSize=function(R,O,q){B=R,Y=O,G=q,e.width=Math.floor(R*q),e.height=Math.floor(O*q),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(ht)},this.setViewport=function(R,O,q,$){R.isVector4?ht.set(R.x,R.y,R.z,R.w):ht.set(R,O,q,$),St.viewport(A.copy(ht).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(mt)},this.setScissor=function(R,O,q,$){R.isVector4?mt.set(R.x,R.y,R.z,R.w):mt.set(R,O,q,$),St.scissor(C.copy(mt).multiplyScalar(G).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(R){St.setScissorTest(zt=R)},this.setOpaqueSort=function(R){j=R},this.setTransparentSort=function(R){nt=R},this.getClearColor=function(R){return R.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,q=!0){let $=0;if(R){let H=!1;if(P!==null){let lt=P.texture.format;H=lt===Eh||lt===wh||lt===Sh}if(H){let lt=P.texture.type,vt=lt===En||lt===Js||lt===Oo||lt===Ho||lt===_h||lt===bh,Ut=Et.getClearColor(),Pt=Et.getClearAlpha(),$t=Ut.r,Kt=Ut.g,Wt=Ut.b;vt?(g[0]=$t,g[1]=Kt,g[2]=Wt,g[3]=Pt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=$t,x[1]=Kt,x[2]=Wt,x[3]=Pt,D.clearBufferiv(D.COLOR,0,x))}else $|=D.COLOR_BUFFER_BIT}O&&($|=D.DEPTH_BUFFER_BIT),q&&($|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),Et.dispose(),Z.dispose(),At.dispose(),ct.dispose(),Pe.dispose(),me.dispose(),z.dispose(),at.dispose(),Ct.dispose(),K.dispose(),st.dispose(),st.removeEventListener("sessionstart",Di),st.removeEventListener("sessionend",so),fr.stop()};function ut(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let R=kt.autoReset,O=xt.enabled,q=xt.autoUpdate,$=xt.needsUpdate,H=xt.type;k(),kt.autoReset=R,xt.enabled=O,xt.autoUpdate=q,xt.needsUpdate=$,xt.type=H}function ot(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Q(R){let O=R.target;O.removeEventListener("dispose",Q),It(O)}function It(R){jt(R),ct.remove(R)}function jt(R){let O=ct.get(R).programs;O!==void 0&&(O.forEach(function(q){K.releaseProgram(q)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,q,$,H,lt){O===null&&(O=wt);let vt=H.isMesh&&H.matrixWorld.determinant()<0,Ut=ux(R,O,q,$,H);St.setMaterial($,vt);let Pt=q.index,$t=1;if($.wireframe===!0){if(Pt=E.getWireframeAttribute(q),Pt===void 0)return;$t=2}let Kt=q.drawRange,Wt=q.attributes.position,oe=Kt.start*$t,Ee=(Kt.start+Kt.count)*$t;lt!==null&&(oe=Math.max(oe,lt.start*$t),Ee=Math.min(Ee,(lt.start+lt.count)*$t)),Pt!==null?(oe=Math.max(oe,0),Ee=Math.min(Ee,Pt.count)):Wt!=null&&(oe=Math.max(oe,0),Ee=Math.min(Ee,Wt.count));let Ke=Ee-oe;if(Ke<0||Ke===1/0)return;at.setup(H,$,Ut,q,Pt);let Ue,Te=tt;if(Pt!==null&&(Ue=I.get(Pt),Te=Rt,Te.setIndex(Ue)),H.isMesh)$.wireframe===!0?(St.setLineWidth($.wireframeLinewidth*ue()),Te.setMode(D.LINES)):Te.setMode(D.TRIANGLES);else if(H.isLine){let Xt=$.linewidth;Xt===void 0&&(Xt=1),St.setLineWidth(Xt*ue()),H.isLineSegments?Te.setMode(D.LINES):H.isLineLoop?Te.setMode(D.LINE_LOOP):Te.setMode(D.LINE_STRIP)}else H.isPoints?Te.setMode(D.POINTS):H.isSprite&&Te.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Do("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Te.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Xt=H._multiDrawStarts,Ge=H._multiDrawCounts,ye=H._multiDrawCount,Xi=Pt?I.get(Pt).bytesPerElement:1,ro=ct.get($).currentProgram.getUniforms();for(let $i=0;$i<ye;$i++)ro.setValue(D,"_gl_DrawID",$i),Te.render(Xt[$i]/Xi,Ge[$i])}else if(H.isInstancedMesh)Te.renderInstances(oe,Ke,H.count);else if(q.isInstancedBufferGeometry){let Xt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ge=Math.min(q.instanceCount,Xt);Te.renderInstances(oe,Ke,Ge)}else Te.render(oe,Ke)};function Se(R,O,q){R.transparent===!0&&R.side===he&&R.forceSinglePass===!1?(R.side=Pi,R.needsUpdate=!0,Yc(R,O,q),R.side=Oi,R.needsUpdate=!0,Yc(R,O,q),R.side=he):Yc(R,O,q)}this.compile=function(R,O,q=null){q===null&&(q=R),p=At.get(q),p.init(O),_.push(p),q.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),R!==q&&R.traverseVisible(function(H){H.isLight&&H.layers.test(O.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let $=new Set;return R.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let lt=H.material;if(lt)if(Array.isArray(lt))for(let vt=0;vt<lt.length;vt++){let Ut=lt[vt];Se(Ut,q,H),$.add(Ut)}else Se(lt,q,H),$.add(lt)}),p=_.pop(),$},this.compileAsync=function(R,O,q=null){let $=this.compile(R,O,q);return new Promise(H=>{function lt(){if($.forEach(function(vt){ct.get(vt).currentProgram.isReady()&&$.delete(vt)}),$.size===0){H(R);return}setTimeout(lt,10)}Bt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let ge=null;function gn(R){ge&&ge(R)}function Di(){fr.stop()}function so(){fr.start()}let fr=new _g;fr.setAnimationLoop(gn),typeof self<"u"&&fr.setContext(self),this.setAnimationLoop=function(R){ge=R,st.setAnimationLoop(R),R===null?fr.stop():fr.start()},st.addEventListener("sessionstart",Di),st.addEventListener("sessionend",so),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(st.cameraAutoUpdate===!0&&st.updateCamera(O),O=st.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,O,P),p=At.get(R,_.length),p.init(O),_.push(p),X.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Ft.setFromProjectionMatrix(X,Mn,O.reversedDepth),W=this.localClippingEnabled,pt=rt.init(this.clippingPlanes,W),m=Z.get(R,y.length),m.init(),y.push(m),st.enabled===!0&&st.isPresenting===!0){let lt=v.xr.getDepthSensingMesh();lt!==null&&sf(lt,O,-1/0,v.sortObjects)}sf(R,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(j,nt),qt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,qt&&Et.addToRenderList(m,R),this.info.render.frame++,pt===!0&&rt.beginShadows();let q=p.state.shadowsArray;xt.render(q,R,O),pt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,H=m.transmissive;if(p.setupLights(),O.isArrayCamera){let lt=O.cameras;if(H.length>0)for(let vt=0,Ut=lt.length;vt<Ut;vt++){let Pt=lt[vt];kp($,H,R,Pt)}qt&&Et.render(R);for(let vt=0,Ut=lt.length;vt<Ut;vt++){let Pt=lt[vt];Dp(m,R,Pt,Pt.viewport)}}else H.length>0&&kp($,H,R,O),qt&&Et.render(R),Dp(m,R,O);P!==null&&T===0&&(Gt.updateMultisampleRenderTarget(P),Gt.updateRenderTargetMipmap(P)),R.isScene===!0&&R.onAfterRender(v,R,O),at.resetDefaultState(),b=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],pt===!0&&rt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function sf(R,O,q,$){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ft.intersectsSprite(R)){$&&Dt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(X);let vt=z.update(R),Ut=R.material;Ut.visible&&m.push(R,vt,Ut,q,Dt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ft.intersectsObject(R))){let vt=z.update(R),Ut=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Dt.copy(R.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Dt.copy(vt.boundingSphere.center)),Dt.applyMatrix4(R.matrixWorld).applyMatrix4(X)),Array.isArray(Ut)){let Pt=vt.groups;for(let $t=0,Kt=Pt.length;$t<Kt;$t++){let Wt=Pt[$t],oe=Ut[Wt.materialIndex];oe&&oe.visible&&m.push(R,vt,oe,q,Dt.z,Wt)}}else Ut.visible&&m.push(R,vt,Ut,q,Dt.z,null)}}let lt=R.children;for(let vt=0,Ut=lt.length;vt<Ut;vt++)sf(lt[vt],O,q,$)}function Dp(R,O,q,$){let H=R.opaque,lt=R.transmissive,vt=R.transparent;p.setupLightsView(q),pt===!0&&rt.setGlobalState(v.clippingPlanes,q),$&&St.viewport(A.copy($)),H.length>0&&$c(H,O,q),lt.length>0&&$c(lt,O,q),vt.length>0&&$c(vt,O,q),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function kp(R,O,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Gn(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?zo:En,minFilter:js,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let lt=p.state.transmissionRenderTarget[$.id],vt=$.viewport||A;lt.setSize(vt.z*v.transmissionResolutionScale,vt.w*v.transmissionResolutionScale);let Ut=v.getRenderTarget(),Pt=v.getActiveCubeFace(),$t=v.getActiveMipmapLevel();v.setRenderTarget(lt),v.getClearColor(N),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),qt&&Et.render(q);let Kt=v.toneMapping;v.toneMapping=ys;let Wt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),pt===!0&&rt.setGlobalState(v.clippingPlanes,$),$c(R,q,$),Gt.updateMultisampleRenderTarget(lt),Gt.updateRenderTargetMipmap(lt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let Ee=0,Ke=O.length;Ee<Ke;Ee++){let Ue=O[Ee],Te=Ue.object,Xt=Ue.geometry,Ge=Ue.material,ye=Ue.group;if(Ge.side===he&&Te.layers.test($.layers)){let Xi=Ge.side;Ge.side=Pi,Ge.needsUpdate=!0,Up(Te,q,$,Xt,Ge,ye),Ge.side=Xi,Ge.needsUpdate=!0,oe=!0}}oe===!0&&(Gt.updateMultisampleRenderTarget(lt),Gt.updateRenderTargetMipmap(lt))}v.setRenderTarget(Ut,Pt,$t),v.setClearColor(N,V),Wt!==void 0&&($.viewport=Wt),v.toneMapping=Kt}function $c(R,O,q){let $=O.isScene===!0?O.overrideMaterial:null;for(let H=0,lt=R.length;H<lt;H++){let vt=R[H],Ut=vt.object,Pt=vt.geometry,$t=vt.group,Kt=vt.material;Kt.allowOverride===!0&&$!==null&&(Kt=$),Ut.layers.test(q.layers)&&Up(Ut,O,q,Pt,Kt,$t)}}function Up(R,O,q,$,H,lt){R.onBeforeRender(v,O,q,$,H,lt),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),H.onBeforeRender(v,O,q,$,R,lt),H.transparent===!0&&H.side===he&&H.forceSinglePass===!1?(H.side=Pi,H.needsUpdate=!0,v.renderBufferDirect(q,O,$,H,R,lt),H.side=Oi,H.needsUpdate=!0,v.renderBufferDirect(q,O,$,H,R,lt),H.side=he):v.renderBufferDirect(q,O,$,H,R,lt),R.onAfterRender(v,O,q,$,H,lt)}function Yc(R,O,q){O.isScene!==!0&&(O=wt);let $=ct.get(R),H=p.state.lights,lt=p.state.shadowsArray,vt=H.state.version,Ut=K.getParameters(R,H.state,lt,O,q),Pt=K.getProgramCacheKey(Ut),$t=$.programs;$.environment=R.isMeshStandardMaterial?O.environment:null,$.fog=O.fog,$.envMap=(R.isMeshStandardMaterial?me:Pe).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,$t===void 0&&(R.addEventListener("dispose",Q),$t=new Map,$.programs=$t);let Kt=$t.get(Pt);if(Kt!==void 0){if($.currentProgram===Kt&&$.lightsStateVersion===vt)return Fp(R,Ut),Kt}else Ut.uniforms=K.getUniforms(R),R.onBeforeCompile(Ut,v),Kt=K.acquireProgram(Ut,Pt),$t.set(Pt,Kt),$.uniforms=Ut.uniforms;let Wt=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Wt.clippingPlanes=rt.uniform),Fp(R,Ut),$.needsLights=dx(R),$.lightsStateVersion=vt,$.needsLights&&(Wt.ambientLightColor.value=H.state.ambient,Wt.lightProbe.value=H.state.probe,Wt.directionalLights.value=H.state.directional,Wt.directionalLightShadows.value=H.state.directionalShadow,Wt.spotLights.value=H.state.spot,Wt.spotLightShadows.value=H.state.spotShadow,Wt.rectAreaLights.value=H.state.rectArea,Wt.ltc_1.value=H.state.rectAreaLTC1,Wt.ltc_2.value=H.state.rectAreaLTC2,Wt.pointLights.value=H.state.point,Wt.pointLightShadows.value=H.state.pointShadow,Wt.hemisphereLights.value=H.state.hemi,Wt.directionalShadowMap.value=H.state.directionalShadowMap,Wt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Wt.spotShadowMap.value=H.state.spotShadowMap,Wt.spotLightMatrix.value=H.state.spotLightMatrix,Wt.spotLightMap.value=H.state.spotLightMap,Wt.pointShadowMap.value=H.state.pointShadowMap,Wt.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=Kt,$.uniformsList=null,Kt}function Np(R){if(R.uniformsList===null){let O=R.currentProgram.getUniforms();R.uniformsList=qo.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Fp(R,O){let q=ct.get(R);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function ux(R,O,q,$,H){O.isScene!==!0&&(O=wt),Gt.resetTextureUnits();let lt=O.fog,vt=$.isMeshStandardMaterial?O.environment:null,Ut=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Rr,Pt=($.isMeshStandardMaterial?me:Pe).get($.envMap||vt),$t=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Kt=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Wt=!!q.morphAttributes.position,oe=!!q.morphAttributes.normal,Ee=!!q.morphAttributes.color,Ke=ys;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ke=v.toneMapping);let Ue=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Te=Ue!==void 0?Ue.length:0,Xt=ct.get($),Ge=p.state.lights;if(pt===!0&&(W===!0||R!==S)){let Ai=R===S&&$.id===b;rt.setState($,R,Ai)}let ye=!1;$.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Ge.state.version||Xt.outputColorSpace!==Ut||H.isBatchedMesh&&Xt.batching===!1||!H.isBatchedMesh&&Xt.batching===!0||H.isBatchedMesh&&Xt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Xt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Xt.instancing===!1||!H.isInstancedMesh&&Xt.instancing===!0||H.isSkinnedMesh&&Xt.skinning===!1||!H.isSkinnedMesh&&Xt.skinning===!0||H.isInstancedMesh&&Xt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Xt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Xt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Xt.instancingMorph===!1&&H.morphTexture!==null||Xt.envMap!==Pt||$.fog===!0&&Xt.fog!==lt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==rt.numPlanes||Xt.numIntersection!==rt.numIntersection)||Xt.vertexAlphas!==$t||Xt.vertexTangents!==Kt||Xt.morphTargets!==Wt||Xt.morphNormals!==oe||Xt.morphColors!==Ee||Xt.toneMapping!==Ke||Xt.morphTargetsCount!==Te)&&(ye=!0):(ye=!0,Xt.__version=$.version);let Xi=Xt.currentProgram;ye===!0&&(Xi=Yc($,O,H));let ro=!1,$i=!1,ya=!1,We=Xi.getUniforms(),nn=Xt.uniforms;if(St.useProgram(Xi.program)&&(ro=!0,$i=!0,ya=!0),$.id!==b&&(b=$.id,$i=!0),ro||S!==R){St.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),We.setValue(D,"projectionMatrix",R.projectionMatrix),We.setValue(D,"viewMatrix",R.matrixWorldInverse);let ki=We.map.cameraPosition;ki!==void 0&&ki.setValue(D,dt.setFromMatrixPosition(R.matrixWorld)),Nt.logarithmicDepthBuffer&&We.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&We.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,$i=!0,ya=!0)}if(H.isSkinnedMesh){We.setOptional(D,H,"bindMatrix"),We.setOptional(D,H,"bindMatrixInverse");let Ai=H.skeleton;Ai&&(Ai.boneTexture===null&&Ai.computeBoneTexture(),We.setValue(D,"boneTexture",Ai.boneTexture,Gt))}H.isBatchedMesh&&(We.setOptional(D,H,"batchingTexture"),We.setValue(D,"batchingTexture",H._matricesTexture,Gt),We.setOptional(D,H,"batchingIdTexture"),We.setValue(D,"batchingIdTexture",H._indirectTexture,Gt),We.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&We.setValue(D,"batchingColorTexture",H._colorsTexture,Gt));let sn=q.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&J.update(H,q,Xi),($i||Xt.receiveShadow!==H.receiveShadow)&&(Xt.receiveShadow=H.receiveShadow,We.setValue(D,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(nn.envMap.value=Pt,nn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&O.environment!==null&&(nn.envMapIntensity.value=O.environmentIntensity),$i&&(We.setValue(D,"toneMappingExposure",v.toneMappingExposure),Xt.needsLights&&fx(nn,ya),lt&&$.fog===!0&&et.refreshFogUniforms(nn,lt),et.refreshMaterialUniforms(nn,$,G,Y,p.state.transmissionRenderTarget[R.id]),qo.upload(D,Np(Xt),nn,Gt)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(qo.upload(D,Np(Xt),nn,Gt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&We.setValue(D,"center",H.center),We.setValue(D,"modelViewMatrix",H.modelViewMatrix),We.setValue(D,"normalMatrix",H.normalMatrix),We.setValue(D,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Ai=$.uniformsGroups;for(let ki=0,rf=Ai.length;ki<rf;ki++){let dr=Ai[ki];Ct.update(dr,Xi),Ct.bind(dr,Xi)}}return Xi}function fx(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function dx(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(R,O,q){let $=ct.get(R);$.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ct.get(R.texture).__webglTexture=O,ct.get(R.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){let q=ct.get(R);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};let px=D.createFramebuffer();this.setRenderTarget=function(R,O=0,q=0){P=R,w=O,T=q;let $=!0,H=null,lt=!1,vt=!1;if(R){let Pt=ct.get(R);if(Pt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(D.FRAMEBUFFER,null),$=!1;else if(Pt.__webglFramebuffer===void 0)Gt.setupRenderTarget(R);else if(Pt.__hasExternalTextures)Gt.rebindTextures(R,ct.get(R.texture).__webglTexture,ct.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Wt=R.depthTexture;if(Pt.__boundDepthTexture!==Wt){if(Wt!==null&&ct.has(Wt)&&(R.width!==Wt.image.width||R.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(R)}}let $t=R.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(vt=!0);let Kt=ct.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Kt[O])?H=Kt[O][q]:H=Kt[O],lt=!0):R.samples>0&&Gt.useMultisampledRTT(R)===!1?H=ct.get(R).__webglMultisampledFramebuffer:Array.isArray(Kt)?H=Kt[q]:H=Kt,A.copy(R.viewport),C.copy(R.scissor),L=R.scissorTest}else A.copy(ht).multiplyScalar(G).floor(),C.copy(mt).multiplyScalar(G).floor(),L=zt;if(q!==0&&(H=px),St.bindFramebuffer(D.FRAMEBUFFER,H)&&$&&St.drawBuffers(R,H),St.viewport(A),St.scissor(C),St.setScissorTest(L),lt){let Pt=ct.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pt.__webglTexture,q)}else if(vt){let Pt=O;for(let $t=0;$t<R.textures.length;$t++){let Kt=ct.get(R.textures[$t]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+$t,Kt.__webglTexture,q,Pt)}}else if(R!==null&&q!==0){let Pt=ct.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pt.__webglTexture,q)}b=-1},this.readRenderTargetPixels=function(R,O,q,$,H,lt,vt,Ut=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&vt!==void 0&&(Pt=Pt[vt]),Pt){St.bindFramebuffer(D.FRAMEBUFFER,Pt);try{let $t=R.textures[Ut],Kt=$t.format,Wt=$t.type;if(!Nt.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-$&&q>=0&&q<=R.height-H&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ut),D.readPixels(O,q,$,H,yt.convert(Kt),yt.convert(Wt),lt))}finally{let $t=P!==null?ct.get(P).__webglFramebuffer:null;St.bindFramebuffer(D.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(R,O,q,$,H,lt,vt,Ut=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&vt!==void 0&&(Pt=Pt[vt]),Pt)if(O>=0&&O<=R.width-$&&q>=0&&q<=R.height-H){St.bindFramebuffer(D.FRAMEBUFFER,Pt);let $t=R.textures[Ut],Kt=$t.format,Wt=$t.type;if(!Nt.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,oe),D.bufferData(D.PIXEL_PACK_BUFFER,lt.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ut),D.readPixels(O,q,$,H,yt.convert(Kt),yt.convert(Wt),0);let Ee=P!==null?ct.get(P).__webglFramebuffer:null;St.bindFramebuffer(D.FRAMEBUFFER,Ee);let Ke=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await $0(D,Ke,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,oe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,lt),D.deleteBuffer(oe),D.deleteSync(Ke),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,q=0){let $=Math.pow(2,-q),H=Math.floor(R.image.width*$),lt=Math.floor(R.image.height*$),vt=O!==null?O.x:0,Ut=O!==null?O.y:0;Gt.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,vt,Ut,H,lt),St.unbindTexture()};let mx=D.createFramebuffer(),gx=D.createFramebuffer();this.copyTextureToTexture=function(R,O,q=null,$=null,H=0,lt=null){lt===null&&(H!==0?(Do("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=H,H=0):lt=0);let vt,Ut,Pt,$t,Kt,Wt,oe,Ee,Ke,Ue=R.isCompressedTexture?R.mipmaps[lt]:R.image;if(q!==null)vt=q.max.x-q.min.x,Ut=q.max.y-q.min.y,Pt=q.isBox3?q.max.z-q.min.z:1,$t=q.min.x,Kt=q.min.y,Wt=q.isBox3?q.min.z:0;else{let sn=Math.pow(2,-H);vt=Math.floor(Ue.width*sn),Ut=Math.floor(Ue.height*sn),R.isDataArrayTexture?Pt=Ue.depth:R.isData3DTexture?Pt=Math.floor(Ue.depth*sn):Pt=1,$t=0,Kt=0,Wt=0}$!==null?(oe=$.x,Ee=$.y,Ke=$.z):(oe=0,Ee=0,Ke=0);let Te=yt.convert(O.format),Xt=yt.convert(O.type),Ge;O.isData3DTexture?(Gt.setTexture3D(O,0),Ge=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Gt.setTexture2DArray(O,0),Ge=D.TEXTURE_2D_ARRAY):(Gt.setTexture2D(O,0),Ge=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let ye=D.getParameter(D.UNPACK_ROW_LENGTH),Xi=D.getParameter(D.UNPACK_IMAGE_HEIGHT),ro=D.getParameter(D.UNPACK_SKIP_PIXELS),$i=D.getParameter(D.UNPACK_SKIP_ROWS),ya=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ue.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ue.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,$t),D.pixelStorei(D.UNPACK_SKIP_ROWS,Kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Wt);let We=R.isDataArrayTexture||R.isData3DTexture,nn=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){let sn=ct.get(R),Ai=ct.get(O),ki=ct.get(sn.__renderTarget),rf=ct.get(Ai.__renderTarget);St.bindFramebuffer(D.READ_FRAMEBUFFER,ki.__webglFramebuffer),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,rf.__webglFramebuffer);for(let dr=0;dr<Pt;dr++)We&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ct.get(R).__webglTexture,H,Wt+dr),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ct.get(O).__webglTexture,lt,Ke+dr)),D.blitFramebuffer($t,Kt,vt,Ut,oe,Ee,vt,Ut,D.DEPTH_BUFFER_BIT,D.NEAREST);St.bindFramebuffer(D.READ_FRAMEBUFFER,null),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||R.isRenderTargetTexture||ct.has(R)){let sn=ct.get(R),Ai=ct.get(O);St.bindFramebuffer(D.READ_FRAMEBUFFER,mx),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,gx);for(let ki=0;ki<Pt;ki++)We?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,sn.__webglTexture,H,Wt+ki):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,sn.__webglTexture,H),nn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ai.__webglTexture,lt,Ke+ki):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ai.__webglTexture,lt),H!==0?D.blitFramebuffer($t,Kt,vt,Ut,oe,Ee,vt,Ut,D.COLOR_BUFFER_BIT,D.NEAREST):nn?D.copyTexSubImage3D(Ge,lt,oe,Ee,Ke+ki,$t,Kt,vt,Ut):D.copyTexSubImage2D(Ge,lt,oe,Ee,$t,Kt,vt,Ut);St.bindFramebuffer(D.READ_FRAMEBUFFER,null),St.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else nn?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Ge,lt,oe,Ee,Ke,vt,Ut,Pt,Te,Xt,Ue.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Ge,lt,oe,Ee,Ke,vt,Ut,Pt,Te,Ue.data):D.texSubImage3D(Ge,lt,oe,Ee,Ke,vt,Ut,Pt,Te,Xt,Ue):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,lt,oe,Ee,vt,Ut,Te,Xt,Ue.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,lt,oe,Ee,Ue.width,Ue.height,Te,Ue.data):D.texSubImage2D(D.TEXTURE_2D,lt,oe,Ee,vt,Ut,Te,Xt,Ue);D.pixelStorei(D.UNPACK_ROW_LENGTH,ye),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Xi),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ro),D.pixelStorei(D.UNPACK_SKIP_ROWS,$i),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ya),lt===0&&O.generateMipmaps&&D.generateMipmap(Ge),St.unbindTexture()},this.initRenderTarget=function(R){ct.get(R).__webglFramebuffer===void 0&&Gt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Gt.setTextureCube(R,0):R.isData3DTexture?Gt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Gt.setTexture2DArray(R,0):Gt.setTexture2D(R,0),St.unbindTexture()},this.resetState=function(){w=0,T=0,P=null,St.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var zd=new Map;function ou(i){return Array.isArray(i)?i:(zd.has(i)||zd.set(i,new Jt(i).toArray()),zd.get(i))}function Ot(i,t,e){return i=ou(i),t=ou(t),[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e]}var Hd=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],VM=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],hc=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Eg=i=>hc(i,1/(Math.hypot(...i)||1)),Tg=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],GM=[0,0],WM=[1,0],qM=[1,1],XM=[0,1],ti=i=>Math.abs(1-i%8*.25),Ht=class{constructor(){this.p=[],this.c=[],this.tex=null}vertex(t,e,n){if(n){for(this.tex||(this.tex=[]);this.tex.length<this.p.length/3*2;)this.tex.push(0,0);this.tex.push(...n)}this.p.push(...t),this.c.push(...ou(e))}tri(t,e,n,s){let r=ou(s);this.p.push(...t,...e,...n),this.c.push(...r,...r,...r)}quad(t,e,n,s,r){this.tri(t,e,n,r),this.tri(n,s,t,r)}panel(t,e,n,s,r="#ffffff",o=GM,a=WM,c=qM,l=XM){this.vertex(t,r,o),this.vertex(e,r,a),this.vertex(n,r,c),this.vertex(n,r,c),this.vertex(s,r,l),this.vertex(t,r,o)}finish(t,e,n,s,r,o,a=0,c=1){let l=t==="paint"||t==="timber"?.51:.01,h=t==="timber"||t==="concrete"?.01:.51,f=h+.48*a,u=h+.48*c;this.panel(e,n,s,r,o,[l,f],[l+.48,f],[l+.48,u],[l,u])}band(t,e,n,s,r){this.panel(t,e,n,s,r,[.304,.04],[.99,.04],[.99,.19],[.304,.19])}box(t,e,n,s,r,o,a,c=0){let l=Math.cos(c),h=Math.sin(c),f=(T,P,b)=>[t+(l*T*s+h*b*o)*.5,e+P*r*.5,n+(l*b*o-h*T*s)*.5],u=f(-1,-1,1),d=f(1,-1,1),g=f(1,1,1),x=f(-1,1,1),m=f(-1,-1,-1),p=f(1,-1,-1),y=f(1,1,-1),_=f(-1,1,-1),v=typeof a=="object"&&a.top,M=v?a.front:a,w=v?a.side:a;this.quad(u,d,g,x,M),this.quad(p,m,_,y,M),this.quad(d,p,y,g,w),this.quad(m,u,x,_,w),this.quad(x,g,y,_,v?a.top:a),this.quad(m,p,d,u,w)}rings(t,e,n=12,s=Math.PI/n){let r;for(let o=0;o<t.length;o++){let[a,c,l=c,h=0,f=0]=t[o],u=[];for(let d=0;d<n;d++){let g=d*2*Math.PI/n+s;u.push([h+c*Math.sin(g),a,f+l*Math.cos(g)])}if(r)for(let d=0;d<n;d++){let g=(d+1)%n,x=typeof e=="function"?e(o-1,d):e;x&&this.quad(r[d],r[g],u[g],u[d],x)}if(o===0||o===t.length-1)for(let d=2;d<n;d++){let g=typeof e=="function"?e(o===0?0:o-1,d):e;g&&this.tri(u[0],u[o?d-1:d],u[o?d:d-1],g)}r=u}}ball(t,e,n,s,r,o,a,c=10,l=6){let h=[];for(let f=0;f<=l;f++){let u=(f/l-.5)*Math.PI;h.push([e+r*Math.sin(u),s*Math.cos(u),o*Math.cos(u),t,n])}this.rings(h,a,c)}pipe(t,e,n,s,r=6,o=n){let a=Eg(VM(e,t)),c=Eg(Tg(a,Math.abs(a[2])>.92?[1,0,0]:[0,0,1])),l=Tg(c,a),h,f;for(let u=0;u<=r;u++){let d=u*Math.PI*2/r,g=Hd(hc(c,Math.cos(d)),hc(l,Math.sin(d))),x=Hd(t,hc(g,n)),m=Hd(e,hc(g,o)),p=typeof s=="function"?s(u,g):s;u&&(this.quad(h,x,m,f,p),this.tri(t,x,h,p),this.tri(e,f,m,p)),h=x,f=m}}geometry(t=!1){let e=new Hi;if(e.setAttribute("position",new xi(this.p,3)),e.setAttribute("color",new xi(this.c,3)),this.tex){for(;this.tex.length<this.p.length/3*2;)this.tex.push(0,0);e.setAttribute("uv",new xi(this.tex,2))}if(t){e.computeVertexNormals();let n=new Map,s=e.attributes.normal,r=s.array.slice();for(let o=0;o<this.p.length;o+=3){let a=this.p.slice(o,o+3).map(c=>Math.round(c*1e5)).join(",");n.has(a)||n.set(a,[]),n.get(a).push(o)}for(let o of n.values())for(let a of o){let c=0,l=0,h=0;for(let u of o)r[a]*r[u]+r[a+1]*r[u+1]+r[a+2]*r[u+2]<.48||(c+=r[u],l+=r[u+1],h+=r[u+2]);let f=Math.sqrt(c*c+l*l+h*h)||1;s.setXYZ(a/3,c/f,l/f,h/f)}}return e.computeBoundingSphere(),e}mesh(t,e){let n=new Ce(this.geometry(!t.isMeshBasicMaterial),t);return e&&e.add(n),n}};function Ii(i,t=0,e=0,n=0){let s=new fi;return i.add(s),s.position.set(t,e,n),s}function Ze(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Lr(n);return s.colorSpace=Xe,s}function oi(i,t,e){i.beginPath();for(let n=0;n<e.length;n+=2)i.lineTo(e[n],e[n+1]);i.closePath(),i.fillStyle=t,i.fill()}var Qs=new F,$M=(i,t)=>t,$o=class{constructor(t){this.root=t?Ii(t):new fi,this.mount={side:new F,up:new F,back:new F,work:new F,axes:new de},this.slope=Ii(this.root),this.roll=Ii(this.slope),this.center=Ii(this.roll,0,.84),this.spin=Ii(this.center),this.frame=Ii(this.spin,0,-.84),this.deck=Ii(this.frame),this.rig=Ii(this.frame),this.body=Ii(this.rig),this.head=Ii(this.body,0,.556,.02),this.head.scale.set(.82,.86,.84),this.limbs=[-1,1].map(e=>({s:e,hip:new F,knee:new F,ankle:new F,boot:Ii(this.rig),shoulder:new F,elbow:new F,wrist:new F})),this.slide=this.tilt=this.lean=this.rise=0}onTrack(t){let{side:e,up:n,back:s,work:r,axes:o}=this.mount,{lo:a,t:c}=as(t.rail,t.grind.distance),l=t.rail.path[a],h=t.rail.path[a+1];e.fromArray(l.side).lerp(r.fromArray(h.side),c).normalize(),n.fromArray(l.up).lerp(r.fromArray(h.up),c),s.crossVectors(e,n).normalize(),n.crossVectors(s,e),this.root.quaternion.setFromRotationMatrix(o.makeBasis(e,n,s)),this.root.position.set(t.x,t.course.slope(t.s)+t.h,-t.s).addScaledVector(n,.056)}update(t,e){let n=e>=2?$M:Yt,s=t.course,r=t.air,o=t.grind,a=t.pipe,c=Math.atan((s.center(t.s+1)-s.center(t.s-1))/2),l=(s.slope(t.s+1)-s.slope(t.s-1))*.5,h=t.rail&&!a&&!t.rail.stunt?(Ni(t.rail,t.s+.16)-Ni(t.rail,t.s-.16))/.32:t.along||0,f=r?.landingCross??t.across??0,u=r?.landingGrade??l+h,d=u*Math.cos(c),g=(f/Math.cos(c)-u*Math.sin(c))/Math.hypot(1,d),x=r&&!a?_t(U((r.remaining??1)/.28,0,1)):0,m=t.rail?.bridge?o.pitch:a?Math.atan(l)+(r?Math.cos(a.angle)*U(t.vh*.013,-.1,.39):0):Lt(Math.atan(d),U(t.vh*.023,-.24,.32),x),p=o?.loft||0;this.slide=n(this.slide,t.rail?1-p:0,19,e),this.rise=n(this.rise,r?a?1:x:p,14,e),this.tilt=n(this.tilt,m,22,e),this.lean=a?a.angle-.045*t.turn*Math.cos(a.angle):n(this.lean,Lt(U(Math.atan(g),-.98,.98),t.turn*.09,x),22,e);let y=Math.sin(t.time*5.3),_=a?t.turn:t.edge??t.turn,v=Math.abs(_),M=(1-this.rise)*(1-this.slide),w=_*M,T=t.balance?.angle||0,P=Math.min(1,Math.abs(T)*1.7),b=o?.yaw?U(o.yaw,-.68,.68):T,S=bm(r||o),A=S?.id,C=S?.weight||0,L=S?.theta||0,N=A&&A!=="barrel"?C:0,V=(r?.gripPose||o?.gripPose||0)*(1-N),B=o?.press||(r?.entryPress||0)*Math.exp(-13*(r?.t||0)),Y=a?a.crouch:t.ramp?(t.ramp.pop?.38:.14)*(t.ramp.ready?.64:1):0,G=r?Math.max(0,1-(r.t-r.kickTime)*2.8):0,j=A==="hand"||A==="super"||A==="rocket",nt=Number.isFinite(t.squat)?t.squat:0,ht=U(.13+t.tuck*.41+v*.21+.42*this.rise+.37*V+.85*nt+.3*P+Y+Math.abs(B)*.22+G*.18-(j?.49:.11)*C,0,1),mt=r?.edge||0,zt=this.slide,Ft=t.yaw??t.turn*.72,pt=.22*(1-Math.min(1,Math.abs(Ft)*1.65))*(1-P),W=2.01-t.turn*.97+.085*Math.sin(t.time*1.6),X=(a?1.78-t.turn*1.29-(t.yaw||0):Lt(Math.PI/2+pt-Ft,W,this.rise))+t.brake*.78,dt=a?.angle||0;if(this.root.position.set(s.center(t.s)+t.x-.066*Math.sin(dt),s.slope(t.s)+t.h+.056*Math.cos(dt),-t.s),t.rail?.stunt)this.onTrack(t),this.slope.rotation.x=this.roll.rotation.z=0;else{let ct=-(r?.line===void 0?c:Lt(c,Math.atan(r.line),x))+(o?.yaw||(r?.railYaw?r.railYaw*Math.exp(-10*r.t):0));this.root.rotation.set(0,ct,0),this.slope.rotation.x=this.tilt,this.roll.rotation.z=this.lean}let Dt=A==="barrel"?L:A==="vortex"?L*2:0,wt=r?.spin.duration&&r?.flip.duration?Math.sin(r.flip.angle*.5)*.53:0;this.center.rotation.set((r?.flip.angle||0)+mt*.38+(A==="vortex"?.82*C:0),0,V*.34*(1-zt)+this.rise*.13*Math.sin((r?.t||0)*4)+Dt+wt,"ZXY");let qt=a?0:w*.49*(1-.42*(t.skid||0));this.frame.rotation.set(qt,0,B*.45),this.frame.position.set(B*.26,-.84+Math.abs(Math.sin(B*.45))*.65+.14*Math.abs(Math.sin(qt)),0),this.spin.rotation.y=Lt(X,Math.PI-.08,t.rail?.loop?zt*.21:zt)+(r?.spin.angle||o?.spin.angle||0)+this.rise*(.35+V*.31)+mt*.84+(A==="vortex"?L:0);let{rig:ue,deck:D}=this;D.position.set(0,0,0),D.rotation.set(0,0,0,"YXZ"),ue.position.set(0,0,0),ue.rotation.set(0,0,0,"ZXY");let te=0;if(A==="barrel")this.spin.rotation.y+=.42*C;else if(A==="kick")D.position.y=-.32*C,D.rotation.x=L*2,D.rotation.z=.19*C,ue.position.y=.19*C;else if(A==="heli")D.position.y=-.31*C,D.rotation.y=L*3,ue.position.y=.21*C;else if(A==="orbit")D.position.set(Math.sin(L)*1.17*C,(.63+.23*Math.sin(L*2))*C,Math.cos(L)*1.19*C),D.rotation.set(L*2,L,.59*Math.sin(L),"YXZ"),ue.position.y=.17*C;else if(A==="super")ue.rotation.z=-1.49*C,ue.position.set(-1.08*C,1.11*C,0),D.position.set(.99*C,.54*C,.1*C),D.rotation.z=.1*C;else if(A==="hand"){let kt=S.t,ct=_t(U(Math.min(kt,1-kt)*3.13,0,1)),Gt=kt<.5?ct*Math.PI:be-ct*Math.PI;ue.rotation.z=Gt,ue.position.set(.924*Math.sin(Gt),.924*(1-Math.cos(Gt))+.25*Math.sin(Gt)**2,0),te=ct}else A==="rocket"?(ue.position.set(-.26*C,.21*C,0),ue.rotation.z=.15*C,D.position.set(.59*C,.76*C,.15*C),D.rotation.z=1.51*C):A==="vortex"&&(D.position.y=-.26*C,D.rotation.y=-L*2,D.rotation.x=L*2,ue.position.y=.18*C);let Bt=.88-.31*ht+.009*y,Nt=-.075-.115*ht+t.turn*.046,St=-.012-w*.079-t.brake*.09;this.body.position.set(St,Bt,Nt),this.body.rotation.set(.24+.46*ht+t.turn*.073-.28*te,.53-.22*V-.46*te+w*.13,-.09-w*.16+b*.18,"YXZ"),this.head.rotation.set(-.19-.34*ht,.74-t.turn*.29+b*.34,.04-t.turn*.075,"YXZ"),this.body.updateMatrix();for(let kt of this.limbs){let ct=kt.s;kt.ankle.set(ct*.324,.203,-.023),kt.boot.position.copy(kt.ankle),kt.boot.quaternion.identity(),kt.hip.set(St+.138*ct,Bt-.015,Nt-.061*ct),kt.knee.set(.292*ct+St*.44,Bt*.45+.164,.114+.168*ht-.09*ct);let Gt=r?.grip==="Melon"||r?.grip==="Stalefish",Pe=r?.grip==="Tail grab"||r?.grip==="Nose grab",me=(r?.grip==="Tail grab"||r?.grip==="Melon"?-1:1)===ct?V:0,I=.154*zt+.14*this.rise+.13*P;kt.shoulder.set(.216*ct,.377,0).applyMatrix4(this.body.matrix),kt.wrist.set(Lt(ct*(.59+I-t.tuck*.28)-.15*t.tuck-.105*v,(Pe?.8:.06)*ct,me),Lt(Bt+.017+.069*y*ct+.14*t.turn*ct+I*1.93+b*ct*.21+(ct<0?.21*V:0)-.09*t.tuck,.08,me),Lt(ct<0?.087:.25,Gt?-.174:.185,me)),te&&kt.wrist.lerp(Qs.set(.31*ct,1.672,0),te),A==="super"&&ct===1&&kt.wrist.lerp(Qs.set(.6,1.78,.16),C),A==="rocket"&&ct===1&&kt.wrist.lerp(Qs.set(.723,1.19,.16),C),Qs.subVectors(kt.wrist,kt.shoulder);let E=Qs.length();Qs.normalize(),kt.elbow.set(ct*(.47+.27*me),-.61+t.tuck*.34+te,.42*me-.72),kt.elbow.addScaledVector(Qs,-Qs.dot(kt.elbow)).normalize();let z=Math.sqrt(Math.max(4e-4,.342**2-(E*.5)**2));kt.elbow.multiplyScalar(z).addScaledVector(kt.shoulder,.49).addScaledVector(kt.wrist,.51)}}};var uc=.073,Li=F,YM=new Li(0,1,0),au=new Li,Gr=new Li,Wr=new Li,Vr=new Li,Xn=new Li,KM=new Fe,ZM=new Fe,Vd=[];for(let i of[-1,1])for(let t of[-1,1])Vd.push(new Li(.9*i,.05,.108*t),new Li(.735*i,-.052,.15*t),new Li(.33*i,.076,.122*t));for(let i of[-1,1])Vd.push(new Li(i*.29,.26,-.14));function Ag(i,t,e,n,s,r){let{course:o,s:a}=i,c=e.add(Xn.set(0,uc,0).applyQuaternion(t.deck)).applyQuaternion(t.surface);c.add(Xn.set(o.center(a)+i.x,o.slope(a)+i.h,-a));let l=t.surface.clone().multiply(t.deck);i.air?.special&&(r.deck.localToWorld(c.set(0,uc,0)),r.deck.getWorldQuaternion(l));let h=i.pipe&&t.bank?-Math.sign(t.bank):t.side,f=i.air?.approach?.rail,u=h*((f?5.8:3.05)+1.25*t.severity)+U(s*.63,-5,5),d=(f?3.65:7.6)+2*t.severity,g=new Li(u,d,-(n*.94+(f?4:1.5))).applyQuaternion(t.surface);g.y+=4*Math.abs(Math.sin(t.bank));let x=new Li(-7.6,h*5.4,h*8.8).multiplyScalar(.72+.45*t.severity).applyQuaternion(t.surface);return{position:c,orientation:l,velocity:g,omega:x,contacts:[]}}function _s(i,t,e,n){let s=-n;if(i.inGap?.(s))return-1/0;let r=e-i.center(s),o=i.bank(r,s);for(let a=t;a<i.objects.length;a++){let c=i.objects[a];if(c.s-s>33)break;c.type==="ramp"&&s<=c.s&&s>=c.s-c.len&&Math.abs(r-c.x)<=c.w*.5+Bn&&(o=Math.max(o,li(c,s,r)))}return o+i.slope(s)}function jM(i,t){let{position:e,orientation:n,omega:s,velocity:r}=t,{course:o,first:a}=i,c=0;for(let x of Vd){Xn.copy(x).applyQuaternion(n),Gr.addVectors(e,Xn);let m=_s(o,a,Gr.x,Gr.z)-Gr.y;m>c&&(c=m,au.copy(Xn))}if(!c)return 0;Gr.addVectors(e,au);let{x:l,z:h}=Gr,f=_s(o,a,l-.1,h)-_s(o,a,l+.1,h),u=_s(o,a,l,h-.1)-_s(o,a,l,h+.1);Wr.set(Number.isFinite(f)?f:0,.2,Number.isFinite(u)?u:0).normalize(),e.addScaledVector(Wr,c*Wr.y);let d=-Xn.crossVectors(s,au).add(r).dot(Wr);if(d<=0)return 0;Xn.crossVectors(au,Wr),Vr.copy(Xn).applyQuaternion(ZM.copy(n).invert()),Vr.set(Vr.x*72,Vr.y*3.42,Vr.z*3.34).applyQuaternion(n);let g=d*(d>1.8?1.46:1)/(1+Xn.dot(Vr));return r.addScaledVector(Wr,g),s.addScaledVector(Vr,g),d}function Rg(i,t,e,n){let s={...t,position:t.position.clone(),orientation:t.orientation.clone(),velocity:t.velocity.clone(),omega:t.omega.clone()},{position:r,orientation:o,velocity:a,omega:c}=s;a.multiplyScalar(Math.exp(-n*.35)),a.y-=9.81*n,r.addScaledVector(a,n),c.multiplyScalar(Math.exp(-n*.26));let l=c.length();l&&o.premultiply(KM.setFromAxisAngle(Xn.copy(c).divideScalar(l),l*n)).normalize();let h=jM(i,s);return h>0&&(h>3&&e-(t.contacts.at(-1)?.time||0)>.17&&(s.contacts=[...t.contacts,{time:e,position:Gr.clone(),power:U(h/15,.24,.88),surface:new Fe().setFromUnitVectors(YM,Wr),board:!0}]),a.multiplyScalar(Math.exp(-n*1.2-Math.min(.26,h*.022))),c.multiplyScalar(Math.exp(-n*4-Math.min(.31,h*.033)))),s}function Cg(i,t,e,n,s){let r=e.localToWorld(new Li(0,uc,0)),o=e.getWorldQuaternion(new Fe),a=U(r.distanceTo(i.position)*.11,.46,1.3);return r.lerp(i.position,n),r.y+=a*4*n*(1-n),o.slerp(t.orientation,s*s),{position:r,orientation:o,velocity:new Li,omega:new Li,contacts:i.contacts}}var ai=F,je=[],mc=[];function pi(i,t){return je.push(i),mc.push(t),je.length-1}var Kr=[pi(9,.15),pi(9,.15)],lu=[pi(7,.145),pi(7,.145)],Ko=pi(6,.211),Rn=pi(5,.19),hu=[pi(1.9,.101),pi(1.9,.101)],gc=[pi(1.1,.107),pi(1.1,.107)],bs=[pi(5.7,.136),pi(5.7,.136)],tn=[pi(3.2,.102),pi(3.2,.102)],uu=[pi(1,.085),pi(1,.085)],qr=[pi(.8,.056),pi(.8,.056)],Lg=je.reduce((i,t)=>i+t,0),fu=uu[0],cu=je.slice(0,fu).reduce((i,t)=>i+t,0),$d=mc.slice(0,fu);for(let i of tn)$d[i]=.158;var Pg=()=>je.map(()=>new ai),Zr=new ai,Zo=new ai,$n=new ai,Yo=new ai,Xd=new Fe,Gd=new Fe,JM=new Ji;function Dg(i,t){let e=t.map(l=>new ai(...l)),n=i.reduce((l,h)=>l+je[h],0),s=new ai;i.forEach((l,h)=>s.addScaledVector(e[h],je[l]/n));let r=new Zt().set(0,0,0,0,0,0,0,0,0),o=e.map(l=>l.sub(s)),a=o.map(()=>new ai);o.forEach(({x:l,y:h,z:f},u)=>{let d=je[i[u]],g=new Zt().set(h*h+f*f,-l*h,-l*f,-l*h,l*l+f*f,-h*f,-l*f,-h*f,l*l+h*h);for(let x=0;x<9;x++)r.elements[x]+=d*g.elements[x]}),r.invert();function c(l,h){h.set(0,0,0);for(let f=0;f<i.length;f++)h.addScaledVector(l[i[f]],je[i[f]]/n);return h}return{put(l,h,f){for(let u=0;u<i.length;u++)l[i[u]].copy(o[u]).add(s).applyQuaternion(h).add(f)},position(l,h,f){return c(l,f).sub(Zr.copy(s).applyQuaternion(h))},project(l,h){c(l,$n),Yo.set(0,0,0);for(let f=0;f<i.length;f++){let u=i[f],d=a[f].copy(o[f]).applyQuaternion(h);Zo.subVectors(l[u],$n),Yo.addScaledVector(Zr.crossVectors(d,Zo),je[u])}Xd.copy(h).conjugate(),Yo.applyQuaternion(Xd).applyMatrix3(r).applyQuaternion(h),Gd.set(Yo.x*.5,Yo.y*.5,Yo.z*.5,1).normalize(),h.premultiply(Gd).normalize();for(let f=0;f<i.length;f++)l[i[f]].copy(a[f]).applyQuaternion(Gd).add($n)}}}var du=Dg([...Kr,...lu,Ko],[[-.149,-.015,0],[.149,-.015,0],[-.216,.377,0],[.216,.377,0],[0,.197,0]]),xc=Dg([...tn,...uu,...qr],[[-.324,.203,-.023],[.324,.203,-.023],[-.842,.123,0],[.842,.123,0],[0,.064,-.14],[0,.064,.14]]),Yd=[],Yn=[],Xr=[];function _e(i,t,e,n=e,s=Yd){s.push({a:i,b:t,lo:e,hi:n,share:je[t]/(je[i]+je[t])})}for(let i=0;i<2;i++){let t=Kr[i],e=lu[i],n=bs[i],s=tn[i],r=hu[i],o=gc[i];_e(t,s,.345,.776),_e(e,o,.205,.681),_e(t,Rn,.656,.739),_e(e,Rn,.341,.428),_e(n,uu[i],.542,.786,Yn),_e(n,qr[0],.536,.808,Yn),_e(n,qr[1],.406,.666,Yn),_e(t,qr[0],.4,1.04,Yn),_e(t,qr[1],.4,1.04,Yn),_e(n,tn[1-i],.61,.93,Yn),_e(n,tn[1-i],.275,1.13,Xr),_e(s,Ko,.37,1.08,Xr),_e(s,Rn,.39,1.55,Xr),_e(s,Kr[1-i],.35,1,Xr),_e(n,Ko,.352,.635),_e(n,Rn,.39,1.17),_e(r,Ko,.29,.64),_e(r,t,.245,.75),_e(o,Ko,.302,1),_e(o,Rn,.296,1.14),_e(o,t,.245,1.08),_e(o,n,.235,1.47),_e(t,n,.404),_e(n,s,.388),_e(e,r,.342),_e(r,o,.342)}_e(bs[0],bs[1],.326,.776);_e(Ko,Rn,.445,.54);_e(Rn,qr[1],.48,1.68,Yn);_e(Rn,qr[0],.48,1.68,Yn);_e(tn[0],tn[1],.32,1.24,Xr);Yn.push(...Yd);Xr.push(...Yd);var fc=new ai;function kg(i){let t=i.p,e=i.loose?Xr:Yn;if(i.loose){fc.set(0,0,1).applyQuaternion(i.body);for(let n=0;n<2;n++){let s=t[bs[n]],r=t[tn[n]],o=t[Kr[n]],a=Zr.addVectors(o,r).multiplyScalar(.5).sub(s).dot(fc),c=Math.max(0,a+.015)*.21;s.addScaledVector(fc,c),o.addScaledVector(fc,-c*.5*je[bs[n]]/je[Kr[n]]),r.addScaledVector(fc,-c*.5*je[bs[n]]/je[tn[n]])}}for(let n=0;n<e.length;n++){let{a:s,b:r,lo:o,hi:a,share:c}=e[n],l=Zo.subVectors(t[r],t[s]),h=l.length();if(!h||h>=o&&h<=a)continue;let f=1-(h<o?o:a)/h;t[s].addScaledVector(l,f*c),t[r].addScaledVector(l,f*(c-1))}du.project(t,i.body),i.loose?i.deck.multiplyQuaternions(i.body,i.rigOffset):xc.project(t,i.deck)}function Ug(i,t,e=0){let{course:n,x:s,s:r,pipe:o}=i,a=o?0:Math.atan((n.center(r+1)-n.center(r-1))*.5),c=o?i.h:n.bank(s,r),l=i.gradeAt(r),h=o?o.angle:Math.atan((n.bank(s+.13,r)-n.bank(s-.13,r))/.26);if(!o)for(let d=i.first;d<n.objects.length;d++){let g=n.objects[d];if(g.s-r>36)break;if(g.type!=="ramp"||r>g.s||g.s-r>g.len||Math.abs(s-g.x)>g.w*.5+Bn)continue;let x=li(g,r,s);x<=c||(l+=(x-li(g,r-.12,s))/.12,h=Math.atan((li(g,r,s+.12)-li(g,r,s-.12))/.24),c=x)}let f=Math.atan(l),u=e&&!o?4*e:1/0;return t.bank=U(h,(t.bank||0)-u,(t.bank||0)+u),t.pitch=U(f,(t.pitch||0)-u,(t.pitch||0)+u),t.surface.setFromEuler(JM.set(t.pitch,-a,t.bank,"YXZ")),c}var $r;function QM(i,t){let e=$r??($r=new $o);e.update(i,2),e.root.updateMatrixWorld(!0);let n=new ai(i.course.center(i.s)+i.x,i.course.slope(i.s)+i.h,-i.s),s=t.surface.clone().conjugate(),r=(c,l)=>c.applyMatrix4(l.matrixWorld).sub(n).applyQuaternion(s);e.rig.getWorldQuaternion(t.deck).premultiply(s),e.body.getWorldQuaternion(t.body).premultiply(s),xc.put(t.p,t.deck,r(new ai,e.rig)),du.put(t.p,t.body,r(new ai,e.body)),r(t.p[Rn].set(0,.155,.024),e.head),e.limbs.forEach((c,l)=>{r(t.p[hu[l]].copy(c.elbow),e.rig),r(t.p[gc[l]].copy(c.wrist),e.rig),r(t.p[bs[l]].copy(c.knee),e.rig)});for(let c=0;c<12;c++)kg(t);let o=-1/0,a=0;for(let c=0;c<je.length;c++){let l=mc[c]-t.p[c].y;l>o&&(o=l,a=c)}for(let c of t.p)c.y+=o;return a}function Yr(i,t){t.set(0,0,0);let e=i.length===fu?cu:Lg;for(let n=0;n<i.length;n++)t.addScaledVector(i[n],je[n]/e);return t}function Ig(i){let t=0;for(let e=0;e<i.length;e++)t+=je[e]*i[e].lengthSq();return t}function Ng(i,t,e,n,s=!1){let r=t.p[e].clone();return r.y=-t.clearance,r.applyQuaternion(t.surface),r.add(Zr.set(i.course.center(i.s)+i.x,i.course.slope(i.s)+i.h,-i.s)),{time:t.age,position:r,surface:t.surface,power:n,board:!t.loose&&e>=tn[0],rail:s}}function Fg(i,t,e=0){let n=i.air,s=i.pipe,r=n?.approach?.rail,o=n?.normal??Math.max(0,-i.vh),a=i.speed,c=n?.flip.duration?n.flip.sign:0,l=n?.spin.duration?n.spin.sign:0,h=Math.sign(t?i.x-t.x:r?-r.dir:e||i.vx||i.turn||n?.spin.sign||1)||1,f=c?.12+.13*(1-Math.cos(n.flip.angle)):l?.06+.12*Math.sin(n.spin.angle)**2:n?.special?.17:0,u=U(.016*(a-8)+.023*(o-4)+.098*(n?.edge||0)+f+(t?.31:r?.15:.39*Math.abs(Math.sin(e))),.08,1),d=Yp+u*2.04,g=Math.abs(i.x)>10?-Math.sign(i.x):h,x={p:Pg(),v:Pg(),body:new Fe,deck:new Fe,surface:new Fe,cameraSide:g,severity:u,side:h,duration:d,age:0,distance:0,bounces:0,clearance:0},m=Ug(i,x);s||(i.h=Math.max(m,i.h),x.clearance=i.h-m);let p=QM(i,x);x.contacts=[Ng(i,x,p,.55+.45*u,!!r)];let y=s&&!r,_=t?U((i.x-t.x)*3,-4,4)+h*.74:i.vx*.72+h*.72,v=y?-Math.sign(s.angle)*U(o*.63,6,18):r?-r.dir*5.5:U(_,-7,7),M=Math.max(6,a*(t?.38:.79));if(u+.018*Math.max(0,a-25)>=.67){let A=xc.position(x.p,x.deck,new ai);x.loose=Ag(i,x,A,M,v,$r),x.contacts[0].detached=!0,x.rigOffset=x.body.clone().invert().multiply(x.deck),x.p.length=x.v.length=fu}x.impacts=x.contacts,x.entrySpeed=Math.hypot(M,v);let w=1.12+4.68*u,T=n?.flip.count&&n.edge?n.flip.sign:0,P=(c||T||(e?-h:-1))*(5.35+u*7.3),b=(y?Math.sign(s.angle):h)*(2.15+u*4.3),S=new ai(P,(l||h)*(l?5.4:1.6+u*2.2),b);x.centroid=Yr(x.p,new ai),x.loose&&S.multiplyScalar(1.16);for(let A=0;A<x.p.length;A++){let C=x.v[A].crossVectors(S,Zo.subVectors(x.p[A],x.centroid));C.x+=v,C.y+=w,C.z-=M}for(let A=0;A<2;A++){let C=A?1:-1;x.v[gc[A]].addScaledVector(Zr.set(C*2.8,1.65-C*h,h*2.5),.55+u),x.loose&&x.v[tn[A]].add(Zr.set(C*3.3,1.2+C*h*2.1,C*h*3.4).applyQuaternion(x.deck))}return i.fall=x,i.crash=d,i.speed=M,i.vx=y?0:v,i.vh=0,x}function t2(i,t,e,n){let{p:s,v:r}=t,o=t.loose?$d:mc,a=Ig(r),c=-1,l=0;for(let x=0;x<8;x++){for(let m=0;m<s.length;m++){let p=s[m],y=o[m]-p.y-t.clearance;if(y<=0)continue;let _=-r[m].y;_>l&&(l=_,c=m),p.y+=y;let v=e.p[m].x-p.x,M=e.p[m].z-p.z,w=Math.min(1,y*(m>=uu[0]?.68:.29)/Math.max(1e-5,Math.sqrt(v*v+M*M)));p.x+=v*w,p.z+=M*w}kg(t)}let h=-Yr(r,$n).y,f=0;for(let x=0;x<s.length;x++)f=Math.max(f,o[x]-s[x].y-t.clearance),r[x].subVectors(s[x],e.p[x]).multiplyScalar(1/n);if(f>0)for(let x of s)x.y+=f;let u=t.contacts.at(-1).time,d=c>=0&&l>2.55&&t.age-u>=.125;if(t.grounded=c>=0&&!t.clearance,c>=0){let x=U((l-1)*.086,.18,1),m=Yr(r,$n).y,p=d&&h>1?h*(.26+.23*t.severity)+.47*x:m,y=Math.max(-h,Math.min(4.3,1.22+.58*Math.max(0,h))),_=Math.min(y,Math.max(p,m))-m;for(let v of r)v.y+=_;d&&(t.contacts=[...e.contacts,Ng(i,t,c,x)],t.bounces++)}let g=Ig(r);if(g>a){Yr(r,$n);let x=(t.loose?cu:Lg)*$n.lengthSq(),m=Math.sqrt(Math.max(0,a-x)/Math.max(1e-6,g-x));for(let p of r)p.sub($n).multiplyScalar(m).add($n)}}function e2(i,t,e){let n=i.pipe;if(n.skidFrom!=null){n.slideToWall(i);return}let s=n.direction,r=t*s;n.q+=t*e,n.speed=r;let{x:o,h:a,angle:c}=Ui(n.q);n.angle=c,n.energy=r*r/(2*9.81)+a-Vt.radius,i.x=o+n.offset,i.h=a,i.vx=s*r*Math.cos(c),i.vh=s*r*Math.sin(c)}var Wd=new ai,dc=new ai,qd=new ai;function i2(i,t,e,n){if(!i.loose||!n||e<1)return;Wd.set(t.z/e,0,-t.x/e),Yr(i.p,qd);let s=0,r=0;for(let h=0;h<i.p.length;h++)dc.crossVectors(Wd,Zo.subVectors(i.p[h],qd)),s+=je[h]*dc.lengthSq(),r+=je[h]*dc.dot(i.v[h]);let o=r/s,a=(.4+.32*i.severity)*cu*n/s,c=Math.sqrt(o*o+cu*n*(2*e-n)/s),l=Math.min(a,Math.min(c,12,e*1.36)-o);if(!(l<=0))for(let h=0;h<i.p.length;h++)dc.crossVectors(Wd,Zo.subVectors(i.p[h],qd)),i.v[h].addScaledVector(dc,l)}function n2(i,t,e){let n=i.fall,s=Yr(t.v,$n),r=Math.hypot(s.x,s.z),o=t.grounded?Math.max(0,Math.cos(t.bank)):0,a=o*(5.4+.11*r),c=r?Math.max(0,1-a*e/r):0;i2(t,s,r,r*(1-c));let l=s.x*c,h=U(-s.z*c,0,32);if(i.pipe&&i.pipe.skidFrom==null){let y=i.pipe.direction,_=(i.pipe.ending?-1.1:Vt.flat)-i.pipe.q*y;l=y*U(l*y,0,Math.max(0,_/e))}if(!i.pipe&&i.course.megaPark)for(let y of i.course.gaps)y.start>=i.s&&(h=Math.min(h,Math.sqrt(18*Math.max(0,y.start-i.s-.55))));let f=o*(1+12/(1+r*r*.12)),u=Math.exp(-e*(.23+f)),d=h*e,g=l*e;for(let y=0;y<t.p.length;y++){let _=t.p[y],v=t.v[y];_.x-=s.x*e,_.z-=s.z*e,v.x=(v.x-s.x)*u+l,v.y=(v.y-s.y)*u+s.y,v.z=(v.z-s.z)*u-h,v.clampLength(0,46)}let x=i.x,m=i.h;if(i.speed=h,i.s+=d,i.pipe)e2(i,l,e);else{let y=i.x+g*Math.cos(t.bank);if(i.x=U(y,-i.course.half+.05,i.course.half-.05),Math.abs(y)>i.course.half-.05)for(let _ of t.v)_.x-=l*1.25;i.vx=(i.x-x)/e}let p=Ug(i,t,e);if(!i.pipe){if(n.clearance>0){let y=0,_=t.loose?$d:mc;for(let v=0;v<t.p.length;v++)y=Math.max(y,_[v]-t.p[v].y);i.h-=y;for(let v of t.p)v.y+=y}t.clearance=i.h-p>(n.clearance?.08:.18)?i.h-p:0,i.h=p+t.clearance}t.distance=n.distance+Math.hypot(i.x-x,i.h-m,d),t.centroid=Yr(t.p,new ai)}var pc=.55;function s2(i,t,e){let n=(.55*e)**2,s=t.grounded&&!t.clearance&&i.pipe?.skidFrom==null&&i.speed<.18&&Math.hypot(i.vx,i.vh)<.18&&t.p.every((r,o)=>r.distanceToSquared(i.fall.p[o])<n);if(t.quiet=s?(t.quiet||0)+e:0,t.quiet>=.1){t.stoppedAt=t.age,t.duration=t.age+pc+.24+.17*t.severity;for(let r of t.v)r.set(0,0,0);i.speed=i.vx=i.vh=0,i.pipe&&(i.pipe.speed=0)}else t.duration=Math.max(t.duration,t.age+pc+.42)}function r2(i,t){let e=i.fall;if(!e.stoppedAt||i.crash>=pc||!i.crash)return;let n=_t(i.crash/pc),s=n/(t.recovery?.weight??1);$r.update(i,2);let r=$r.rig.getWorldQuaternion(new Fe).premultiply(Xd.copy(e.surface).invert()),o=(t.recovery?.deck||e.deck).clone().slerp(r,1-s),a=t.recovery?.body.clone()||e.deck.clone().invert().multiply(e.body);if(a.slerp($r.body.quaternion,1-s),e.recovery={weight:n,deck:o,body:a},e.loose){let c=t.recovery?.from||t.loose;e.recovery.from=c,e.loose=Cg(c,t.loose,$r.deck,n,s)}}function o2(i,t,e){let n={...t,age:t.age+e,p:t.p.map(c=>c.clone()),v:t.v.map(c=>c.clone()),deck:t.deck.clone(),body:t.body.clone(),surface:t.surface.clone()},s=9.81*Math.cos(n.pitch),r=i.pipe&&Math.abs(n.bank)>.001&&i.pipe.skidFrom==null?i.pipe.speed**2/Vt.radius:0,o=Zr.set(-s*Math.sin(n.bank),-s*Math.cos(n.bank)-r,9.81*Math.sin(n.pitch)),a=Math.exp(-.36*e);for(let c=0;c<n.p.length;c++)n.v[c].multiplyScalar(a).addScaledVector(o,e),n.p[c].addScaledVector(n.v[c],e);return t2(i,n,t,e),n2(i,n,e),s2(i,n,e),n}function Bg(i,t){let e=i.fall,n=e.stoppedAt?{...e,age:e.age+t}:o2(i,e,t);i.fall=n,i.crash=Math.max(0,n.duration-n.age),e.loose&&i.crash>=pc&&(n.loose=Rg(i,e.loose,n.age,t)),i.shield=Math.max(i.shield,i.crash+.75),i.turn=Yt(i.turn,0,6,t),i.squat=.78*_t(U((.62-i.crash)/.32,0,1)),i.rebound=0,r2(i,e),n.bounces>e.bounces&&(n.impacts=n.loose?[...n.impacts,n.contacts.at(-1)]:n.contacts),n.loose&&n.loose.contacts!==e.loose.contacts&&(n.impacts=[...n.impacts,n.loose.contacts.at(-1)]);for(let s=e.impacts.length;s<n.impacts.length;s++)i.emit("tumble",n.impacts[s]);i.crash||(i.fall=null,i.vh=i.pipe?i.vh:0,i.impact=.19)}var Og=5.8,Kd=6,zg=8,jo=class{constructor(t,e=()=>{},n="chill"){this.course=t,this.difficulty=cs.includes(n)?n:"chill",this.pipe=t.pipe?new mo(t):null,this.flow=t.city?km():null,this.emit=e,this.time=0,this.x=this.s=this.h=this.vx=this.vh=0,this.speed=this.boardSpeed=11,this.steer=this.tuck=this.brake=this.turn=this.pump=0,this.tour=0,Ps(this),this.squat=0,this.rebound=0,this.air=this.grind=this.rail=this.ramp=null,this.crash=this.shield=this.impact=this.boost=0,this.fall=null,this.balance=null,this.fallReason="",this.energy=this.rush=this.combo=this.chain=this.score=0,this.stats={best:0,jumps:0,tricks:0,spins:0,flips:0,grabs:0,airTime:0,rails:0,railTricks:0,rings:0,bolts:0,crashes:0,saves:0,perfectLandings:0,specials:0,rushes:0,bestName:"",bestMove:0,bestList:[],combo:0,boosts:0,topSpeed:0},this.parkStats=t.megaPark?{loops:0,spirals:0,gold:0,gaps:0,perfect:0}:null,this.finished=!1,this.tail=0,this.taps=Object.fromEntries(["jump",...vr].map(s=>[s,0])),this.collected=new Set,this.first=0,this.bankLock=0,this.bank={pool:0,links:0,queued:!1,best:0,total:0,count:0},this.lastName="",this.stale=0,this.spent=Object.fromEntries(vr.map(s=>[s,!1])),this.lastBolt=-50,this.boltStreak=0}get endless(){return!!this.flow||!!this.pipe?.endless}get bankMultiplier(){return Math.min(zg,this.bank.links)}get atStake(){return this.bank.pool*this.bankMultiplier+(this.flow?.pot||0)}settleBank(t="manual"){let e=this.bank,n=this.atStake,s=e.links;hl(this,t==="miss"),e.pool=e.links=0,e.queued=!1,n&&(t==="miss"?this.emit("bankLost",{pts:n,links:s}):(this.score+=n,e.total+=n,e.best=Math.max(e.best,n),e.count++,this.emit("banked",{pts:n,links:s,reason:t})))}press(t,e){if(!(this.finished||this.crash)){if(this.balance&&(t==="left"||t==="right")){mf(this.balance,t==="left"?-1:1);return}if(this.air&&xr(this)&&(t==="down"&&Kp(this,vr.some(n=>e?.[n])),vr.includes(t)&&lf(this.air,this.remainingAir)),t==="bank"){this.flow?.pot?this.settleBank():this.air||this.rail||this.balance?this.bank.queued=!this.bank.queued:this.settleBank();return}if(t==="grind"){this.pipe?.multi?this.pipe.requestRail(this):this.flow&&(this.flow.armed=!this.flow.armed);return}if(t==="jump"&&this.rail?.bridge&&(this.grind.hopOnJump=e&&!!e.grind),t==="jump"&&this.air?.approach){this.air.charged||this.emit("railCharge"),this.air.charged=!0;return}if(this.pipe&&(t==="left"||t==="right")&&this.pipe.steer(this,t==="left"?-1:1),t in this.spent&&(this.spent[t]=!1),!(t==="jump"&&this.air&&(this.air.boosted||this.remainingAir<.065))){if(this.air&&(Ds[t]||t==="wild")){if(this.difficulty==="pro"&&this.air.special)return;this.air.queue.length<(xr(this)?1:4)&&this.air.queue.push(t)}else if(t in this.taps){let n=this.air&&["front","flip","spin"].includes(t),s=this.pipe&&!this.air&&!this.rail&&this.pipe.sweetSpot;this.taps[t]=t==="jump"?.16:s?1.45:n?this.difficulty==="pro"?.12:.83:.37}}}}gradeAt(t){let e=this.course;return .5*(e.slope(t+1)-e.slope(t-1))}get velocity(){return Math.round(this.boardSpeed*3.6)}get timer(){return this.chain/Og}get multiplier(){return Math.max(1,this.combo)*(this.rush?2:1)}get remainingAir(){if(!this.pipe)return this.h<=0&&this.vh<=0?0:this.air?.remaining??0;let t=this.h-Vt.radius;return(this.vh+Math.sqrt(Math.max(0,this.vh*this.vh+2*9.81*t)))/9.81}gain(t){this.rush>0||this.finished||(this.energy=Math.min(1,this.energy+t),this.energy>=1&&(this.rush=Kd,this.stats.rushes++,this.energy=0,this.emit("rush")))}award(t,e,n={}){n.plain||(this.combo=Math.min(this.pipe||this.flow?10:5,this.combo+1),this.chain=Og),this.stats.best=Math.max(this.stats.best,this.combo);let s=Math.round(e*this.multiplier);if(this.score+=s,n.wall&&n.moves&&(this.pipe.points+=s,this.pipe.bestPoints=Math.max(this.pipe.bestPoints,this.pipe.points)),s>this.stats.bestMove&&(this.stats.bestMove=s,this.stats.bestName=t,this.stats.bestList=n.parts||[t]),this.emit("score",{name:t,pts:s,multiplier:this.multiplier,...n}),n.wall&&n.moves){let r=n.wall.count;(r===3||r%5===0||r===this.pipe.walls)&&this.emit("linked",n.wall)}}launch(t,e,n=!1,s=null){this.balance&&this.saveSlide(),this.rail=this.grind=this.ramp=null,this.air=ul(t,n),hf(this.air),this.air.velocity=e,this.vh=e,this.pipe||(this.across=this.along=0,lo(this)),this.taps.jump=0,this.impact=0,s?this.emit("railPop",s):(this.stats.jumps++,this.emit("jump",{kind:t,pop:n}))}airBoost(){let t=this.air;if(!t||t.approach||t.boosted||t.t<.1||this.remainingAir<.065)return;t.boosted=!0,t.kickTime=t.t,this.pipe&&this.vh<0&&(t.recoveryAngle=this.pipe.angle),this.taps.jump=0;let e=ho(this),n=e?64:t.gap?.jump?.id==="lava"?60:this.pipe?Vt.radius+Vt.boostedMax:t.gap?47:t.kind==="xl"?21:14.8,s=Math.sqrt(Math.max(0,2*9.81*(n-this.h))),r=this.vh;this.vh=Math.max(this.vh,Math.min(s,Math.max(e?16:7.35,this.vh+4.25))),e&&yr(this),this.vh>r&&(hf(t),this.pipe||lo(this)),this.stats.boosts++,this.emit("airBoost")}countTricks(t){this.stats.spins+=t.spin.count,this.stats.flips+=t.flip.count,this.stats.grabs+=t.grabs.length,this.stats.specials+=t.tricks.length}land(t=null){let e=this.air,n=e.combo;if(this.flow&&!n&&!e.pop&&e.t<.48&&!this.pipe&&!e.gap){this.air=null,this.vh=0;return}let s=rm(this,t);this.pipe||(e.normal=s.normal);let r=Qp(this,s,t);if(On(r)){this.wipeout(r);return}let o=r!=="skid"&&Math.abs(s.angle)<rl&&!e.flip.duration&&!e.spin.duration&&!e.special,a=r==="perfect";if(om(this,s,o,a),this.vh=0,this.air=null,this.emit("land",{clean:o,perfect:a,sliding:!!this.balance,impact:this.impact,normal:s.normal}),this.balance){this.yaw=(this.pipe?0:Math.atan2(this.vx,this.speed))+this.balance.angle,this.emit("skid");return}this.scoreLanding(e,o,a)}saveSlide(){let t=this.balance;this.balance=null,this.yaw=this.pipe?0:Math.atan2(this.vx,this.speed),this.stats.saves++;let e=Math.round(t.start*180/Math.PI);this.scoreLanding(em(t),!1,!1,e),this.emit("save",{angle:e,corrected:t.corrected})}scoreLanding(t,e,n,s=0){let r=t.spin.count,o=t.flip.count,a=t.combo;n&&this.stats.perfectLandings++;let c=Ca(t),l=c.join(" + "),h=Ef(t);this.countTricks(t),this.stats.railTricks+=t.entry?.railMoves??t.entry?.count??0,this.stats.tricks+=a,this.stats.combo=Math.max(this.stats.combo,a);let f=a>0&&l!==this.lastName;t.entry?.stunt&&(this.stats.rails++,t.entry.stunt.secret?(this.flow.secrets++,this.flow.discovered|=1<<t.entry.stunt.route,t.entry.shortcut&&this.flow.shortcuts++):this.parkStats[t.entry.stunt.loop?"loops":"spirals"]++,t.entry.sweet&&this.parkStats.gold++),t.gap&&(this.parkStats.gaps++,t.gap.jump?.grind&&this.stats.rails++,t.signature&&(this.flow.signatures++,this.flow.mastered|=1<<pr.indexOf(t.gap.jump)),t.rings===3&&this.parkStats.perfect++);let u=!!s&&!a,d=this.pipe?.link(this,t,e,f,u);if(this.flow&&Um(this,t,u),!d&&!this.parkStats&&(r&&(this.spent.spin=!0),o&&(this.spent.flip=this.spent.front=!0),t.grip&&(this.spent.grab=!0),t.tricks.length)){this.spent.wild=!0;for(let p of t.tricks)this.spent[p.id]=!0}this.stale=a&&!f?Math.min(3,this.stale+1):0;let g=d?d.scale:t.kind==="ollie"?.36:t.kind==="bank"?.78:1,x=t.gap?t.rings*350+(t.rings===3?1250:0):t.hoop?350:0,m=Math.round(g*(t.t*62+(d?d.bonus:t.pop?140:0)+x+fl(t))*(f?1.28:1-this.stale*.17)*(e?1.13:1)*(n?1+Cs:1));e&&a>0&&(this.pump=Math.min(3.1,1.2+a*.31)),(d||a||t.pop||t.kind==="ramp"||t.kind==="mega"||t.kind==="xl"||t.hoop)&&(this.award(h,m,{parts:c,moves:a,style:f,clean:e,perfect:n,saved:s,wall:d,plain:u||!a&&(!!this.flow||!!d||!t.hoop&&!t.pop),ring:t.hoop,gap:t.gap,rings:t.rings,stunt:t.entry?.stunt,signature:t.signature,gold:t.entry?.sweet,time:t.t+(t.entry?.airTime||0),pop:t.pop}),this.gain(g*(.035+Math.min(4,a)*.043+(f?.04:0)+(t.hoop?.05:0))),this.lastName=l),this.flow&&ym(this,t),a>0?(this.bank.pool+=Math.round(m/zg),this.bank.links++,this.bank.queued&&this.settleBank("landing")):u?this.bank.queued&&this.settleBank("landing"):this.settleBank("miss")}exitRail(t){let e=this.rail,n=this.grind;this.award(e.curve?"Rainbow slide":"Boardslide",155+24*(this.s-e.s)),this.gain(.2),this.stats.rails++;let s=(Ni(e,this.s+.15)-Ni(e,this.s-.15))/.3,r=t?U(this.speed*s*.42,-1.2,1.45):0;this.launch("rail",(t?7.9:4.5)+r,t),_r(this.air,n)}slam(t){this.wipeout("obstacle",t)}wipeout(t,e=null){let n=this.pipe,s=this.flow?.moves||n?.moves||this.combo,r=!!this.air?.approach,o=this.atStake,a=t==="edge"?this.balance:null,c=t==="edge"?a?.angle??this.air?.catchAngle??0:0,l=Fg(this,e,c);this.balance=null,Ps(this),this.settleBank("miss"),this.flow&&(this.flow.moves=0,this.flow.armed=!1,this.flow.next=null,n&&this.flow.walls++),n&&(n.moves=n.points=n.streak=n.buffered=n.pop=0,n.pumped=n.armed=n.autoRail=!1,n.target=3.5),this.fallReason=t,this.shield=l.duration+.75,this.grind=this.rail=this.ramp=this.air=null,this.pump=this.rush=this.combo=this.chain=this.boost=0,this.bankLock=0;for(let h in this.taps)this.taps[h]=0;this.energy*=.6,this.stats.crashes++,l.info={reason:t,lost:s,rail:r,bonus:o,angle:Math.round((a?.start??Math.abs(c))*180/Math.PI),recover:a?a.needsTap?-a.side:0:null,severity:l.severity,duration:l.duration,detached:!!l.loose},this.emit("crash",l.info)}pickup(t){this.collected.add(t.key),t.type==="bolt"?(this.boltStreak=this.time-this.lastBolt<.62?this.boltStreak+1:0,this.lastBolt=this.time,this.stats.bolts++,this.score+=65*this.multiplier,this.emit("bolt",{seq:this.boltStreak%6,object:t,pts:65*this.multiplier}),this.gain(.047)):t.type==="hoop"?(this.air&&(this.air.hoop=!0,this.air.gap&&this.air.rings++),this.stats.rings++,this.emit("hoop",{object:t}),this.gain(.1)):t.type==="boost"&&(this.boost=2.8,this.score+=120*this.multiplier,this.emit("boost"),this.gain(.13))}step(t,e={}){if(this.finished){if(this.tail>2)return;this.tail+=t,this.s+=this.speed*t,this.speed=Yt(this.speed,0,1.7,t),this.vx=Yt(this.vx,0,7,t),this.pipe&&(this.pipe.speed=Math.abs(this.vx),this.turn=Yt(this.turn,0,7,t),this.pipe.angle=Yt(this.pipe.angle,0,7,t),this.pipe.crouch=Yt(this.pipe.crouch,0,7,t),this.x+=this.vx*t),this.h=Yt(this.h,this.course.bank(this.x,this.s),7,t),this.brake=Yt(this.brake,1,7,t);return}let n=this.course;this.time+=t;for(let d of vr)e[d]||(this.spent[d]=!1);this.air&&this.taps.jump&&this.airBoost(),this.pump*=Math.exp(-t*1.42),am(this,t);let s=(this.balance||(this.pipe||this.parkStats)&&(this.air||this.rail))&&this.rush>0;this.rush=Math.max(s?.01:0,this.rush-t);for(let d of["boost","impact","bankLock","shield"])this[d]=Math.max(0,this[d]-t);!this.flow&&!this.pipe&&!this.air&&!this.rail&&!this.balance&&(this.chain=Math.max(0,this.chain-t),this.chain||(this.combo=0,this.bank.links&&this.settleBank("coast")));let r=this.crash?0:+!!e.right-+!!e.left,o=this.crash?0:e.axis??r;if(this.balance){let d=tm(this.balance,r,t);d==="saved"?this.saveSlide():d==="edge"&&this.wipeout("edge")}let a=this.bankLock>0?-Math.sign(this.x):o;this.steer=Yt(this.steer,a,16,t),this.tuck=Yt(this.tuck,e.up&&!this.crash?1:0,10,t),this.brake=Yt(this.brake,e.down&&!this.crash?1:0,10,t),this.fall||this.advanceSpeed(e,t,a);let c=this.flow?ba(this):0,l=this.s,h=n.center(this.s)+this.x,f=n.slope(this.s)+this.h;this.fall?Bg(this,t):this.rail?.stunt?Sm(this,e,t):(this.air?.approach?Im(this,this.air.approach,t):this.rail?.bridge?this.s=Math.min(this.rail.s+this.rail.len,this.s+this.speed*t):this.air&&!this.pipe?fm(this,a,t):this.s+=this.speed*t,this.score+=(this.s-l)*1.5,this.pipe?this.pipe.step(this,e,t):this.park(e,t,l,h));let u=Math.hypot(n.center(this.s)+this.x-h,n.slope(this.s)+this.h-f,this.s-l);this.boardSpeed=this.fall?.stoppedAt?0:Yt(this.boardSpeed,u/t,16,t),this.stats.topSpeed=Math.max(this.velocity,this.stats.topSpeed);for(let d in this.taps)this.taps[d]=Math.max(0,this.taps[d]-t);this.flow?(this.flow.distance+=ba(this)-c,!this.fall&&!this.balance&&Fm(this,e,t)):!this.fall&&!this.balance&&(this.pipe?this.pipe.done:this.s>=n.length&&!this.air)&&(this.settleBank("finish"),this.finished=!0,this.score=Math.round(this.score),this.emit("finish"))}advanceSpeed(t,e,n){if(this.rail?.bridge||this.rail?.stunt||this.air?.approach)return;let s=this.course;if(this.pipe&&!(this.flow&&this.pipe.ending)){let r=(s.city?.speed??s.speed)+this.tuck*2.5-this.brake*4+(this.rush?2:0);this.speed=Yt(this.speed,r,this.air?.24:1.3,e)}else{if(this.air)return;if(this.rail||this.pipe){let r=s.speed+this.tuck*4-this.brake*10+(this.rush?6:this.boost?5:0)+this.pump;this.speed+=U((r-this.speed)*(this.rush||this.boost||t.down?3.3:1.18),-18,12)*e}else im(this,n,e)}}park(t,e,n,s){let r=this.course;if(this.rail)this.x=Yt(this.x,this.rail.x,23,e),this.vx=0,this.h=Math.min(this.h+17*e,Ni(this.rail,this.s)),po(this,t,e),(this.taps.jump||this.s>this.rail.s+this.rail.len)&&this.exitRail(!!this.taps.jump);else if(!this.air){if(this.flow)for(let f of r.routes){if(f.s<n||f.s-this.s>Zc)continue;let u=f.hand;this.x*u>9&&this.vx*u>0&&(this.vx=u*Math.min(this.vx*u,Math.max(0,(13.45-this.x*u)*5)))}this.x=U(this.x+this.vx*e,-r.half,r.half)}let o=U(this.vx/13,-1,1);this.turn=Yt(this.turn,this.air?o:.73*o+.27*this.edge,12,e);let a=r.objects;for(;a[this.first]?.s<this.s-32;)this.first++;let c=r.bank(this.x,this.s),l=null,h=c;for(let f=this.first;f<a.length;f++){let u=a[f],d=u.s-this.s,g=Math.abs(u.x-this.x);if(d>(r.megaPark?34:25))break;if(!this.collected.has(u.key)){if(u.type==="stunt"&&!this.rail&&d<=19&&n<=u.s){if(d<=0&&(u.runIn||g<4.5&&this.h<=.25)){u.runIn&&(this.s=u.s),Mm(this,u);return}}else if(u.gap&&u.type==="ramp"&&d<=0&&n<=u.s&&this.air?.gap!==u.gap){if(wm(this,u,this.ramp?.pop||this.taps.jump>0),this.fall)return;l=null}else if(u.type==="ramp"&&!this.rail&&n<=u.s){let x=tl(u,this.s,this.x,c);x>h&&(h=x,l=u)}else if(u.type==="rail"&&!this.rail){let x=el(u,this.s,this.x,this.h,this.vh);if(x===null)continue;if(this.balance&&this.saveSlide(),this.air&&this.land(u),this.crash)return;Ps(this),this.rail=u,this.grind=ks(),this.ramp=null,this.h=Math.min(this.h+17*e,x),this.collected.add(u.key),this.emit("rail")}else if(u.type==="bolt"&&g<1.52&&Math.abs(d)<1.05&&Math.abs(this.h+.95-u.h)<1.85)this.pickup(u);else if(u.type==="hoop"&&this.air&&Math.abs(d)<.72&&Math.hypot(g,this.h+.9-u.h)<u.radius+.55)this.pickup(u);else if(u.type==="boost"&&d<=0&&d>-u.len&&g<=u.w/2&&this.h<.5)this.pickup(u);else if((u.type==="pine"||u.type==="log")&&!this.shield&&!this.rush&&Math.abs(d)<1&&g<u.radius&&this.h<u.height){this.slam(u),this.collected.add(u.key);return}}}if(l&&l.s<=this.s&&!this.rail){if(!this.air||this.h<=h){if(this.air&&this.land(l),this.crash)return;nm(this,l,h)}h=c,l=null}if(!(this.air&&(this.air.gap?.jump&&dm(this,n,s-r.center(n)),dl(this,t,e),this.h<=h&&(this.h=h,this.land(l),this.fall)))&&!this.air&&!this.rail){if(this.s>=r.length&&!this.flow)return;if(r.city&&this.s>=r.pipeStart){this.h=h,this.ramp=null;return}this.h>h+.28?this.launch("bank",3.7):(wa(this,h,l),l?gf(this,l):(this.ramp=null,!this.bankLock&&this.x*this.vx>0&&Math.abs(this.x)>=r.half-.012?sm(this):!this.balance&&this.taps.jump&&cm(this)))}}};var pu=new Uint8Array(4096);for(let i=0;i<pu.length;i++){let t=i/(pu.length-1);pu[i]=Math.round(255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055))}var Jo=i=>pu[Math.min(4095,i*4095|0)],Kn=(i,t,e)=>4278190080|e<<16|t<<8|i,hn=(i,t,e)=>i+((t-i)*e>>8)&255,Zd=(i,t,e)=>{let n=document.createElement("canvas");n.width=t,n.height=e;let s=n.getContext("2d",{willReadFrequently:!0});return s.imageSmoothingQuality="high",s.drawImage(i,0,0,t,e),new Uint32Array(s.getImageData(0,0,t,e).data.buffer)},jd=new de,Hg=new de,Vg=new de,a2=new Zt,Gg=new F,yc=new F,Wg=new Jt,Qo=class{constructor(t){this.ctx=t.getContext("2d",{alpha:!1}),this.canvas=t,this.cache=new WeakMap,this.indexed=new WeakMap,this.info={render:{calls:0,triangles:0,frame:0}},this.translucent=[],this.opaque=[],this.frustum=new $s,this.bounds=new cn,this.draw=e=>{if(e.isMesh)if(Object.hasOwn(e,"onBeforeRender")&&e.onBeforeRender(this,null,this.camera),e.isInstancedMesh)for(let n=0;n<e.count;n++)e.getMatrixAt(n,jd),Hg.multiplyMatrices(e.matrixWorld,jd),e.instanceColor&&e.getColorAt(n,Wg),this.mesh(e,Hg,e.instanceColor?Wg:e.material.color,e.geometry.attributes.fade?.array[n]);else this.mesh(e,e.matrixWorld,e.material.color)}}setSize(t,e){this.width===t&&this.height===e||(this.canvas.width=this.width=t,this.canvas.height=this.height=e,this.image=this.ctx.createImageData(t,e),this.buffer=new Uint32Array(this.image.data.buffer),this.depth=new Float32Array(t*e),this.radial=new Float32Array(t),this.edgeLo=new Uint16Array(e),this.edgeHi=new Uint16Array(e),this.sky=null)}backdrop(t){let e=this.width,n=this.height,s=Math.ceil(e/t.repeat.x),r=Math.ceil(n/t.repeat.y);(this.sky!==t.image||this.skyVersion!==t.version||this.sw!==s||this.sh!==r)&&(this.skyVersion=t.version,this.sky=t.image,this.skyData=Zd(this.sky,s,r),this.sw=s,this.sh=r);let o=U(Math.round(s*t.offset.x),0,s-e),a=Math.round(r*(1-t.offset.y-t.repeat.y));this.skyStart=o+a*s;let c=Math.min(n,r-a);for(let l=0;l<c;l++){let h=o+Math.max(0,l+a)*s;this.buffer.set(this.skyData.subarray(h,h+e),l*e)}this.buffer.fill(Kn(this.fr,this.fg,this.fb),c*e)}horizon(t,e){let{width:n,height:s,buffer:r,depth:o,focal:a,sw:c,sh:l,skyData:h,skyStart:f}=this,u=this.horizonZ,d=this.radial,g=t*t,x=e*e;for(let m=0;m<n;m++)d[m]=((m-n*.5)/a)**2;for(let m=0;m<s;m++){let p=this.edgeLo[m],y=this.edgeHi[m];if(p>=y)continue;let _=f+m*c;if(_<0||_+n>c*l)continue;let v=1+((m-s*.5)/a)**2;for(let M=p,w=n*m+p;M<y;M++,w++){let T=o[w];if(!T||T>=u)continue;let P=v+d[M],b=T*T;if(P<=g*b)continue;let S=h[_+M];if(P>=x*b){r[w]=S;continue}let A=(Math.sqrt(P)/T-t)/(e-t),C=Math.round(256*A*A*(3-2*A)),L=r[w];r[w]=Kn(hn(L&255,S&255,C),hn(L>>8&255,S>>8&255,C),hn(L>>16&255,S>>16&255,C))}}}render(t,e){t.updateMatrixWorld(),e.updateMatrixWorld(),this.info.render.frame++,this.info.render.calls=0,this.info.render.triangles=0,this.camera=e,this.frustum.setFromProjectionMatrix(jd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.focal=e.projectionMatrix.elements[5]*.5*this.height,this.fr=Jo(t.fog.color.r),this.fg=Jo(t.fog.color.g),this.fb=Jo(t.fog.color.b),this.near=t.fog.near,this.span=t.fog.far-t.fog.near,this.backdrop(t.background),this.depth.fill(0);let n=t.children.find(r=>r.isDirectionalLight);Gg.copy(n.position).normalize().transformDirection(e.matrixWorldInverse);let s=t.userData.horizon;this.opaque.length=this.translucent.length=0,this.horizonZ=s?Math.hypot(1,.5*this.width/this.focal,.5*this.height/this.focal)/s.x:0,this.edgeLo.fill(this.width),this.edgeHi.fill(0),t.traverseVisible(r=>{if(!r.isMesh||r.frustumCulled&&!this.frustum.intersectsObject(r))return;let o=0;if(s&&r.frustumCulled&&!r.isInstancedMesh&&r.geometry.attributes.position.count>480){r.geometry.boundingBox||r.geometry.computeBoundingBox();let a=this.bounds.copy(r.geometry.boundingBox).applyMatrix4(r.matrixWorld);if(o=a.distanceToPoint(e.position),o>s.y||!this.frustum.intersectsBox(a))return}r.material.transparent?this.translucent.push(r):(r.userData.softwareDistance=o,this.opaque.push(r))}),this.opaque.sort((r,o)=>r.userData.softwareDistance-o.userData.softwareDistance);for(let r of this.opaque)this.draw(r);s&&this.horizon(s.x,s.y),this.horizonZ=0;for(let r of this.translucent)this.draw(r);this.ctx.putImageData(this.image,0,0)}mesh(t,e,n,s=1){let r=t.geometry,o=t.material;this.additive=o.blending===wn,r.index&&(this.indexed.has(r)||this.indexed.set(r,r.toNonIndexed()),r=this.indexed.get(r));let a=r.attributes.position.array,c=r.attributes.color?.array,l=r.attributes.uv?.array,h=r.attributes.normal?.array,f=Vg.multiplyMatrices(this.camera.matrixWorldInverse,e).elements,u=!!(h&&o.isMeshLambertMaterial),d=o.side===Oi,g=o.userData.finishes,x=o.userData.lamp,m=u?a2.getNormalMatrix(Vg).elements:null;if(this.info.render.calls++,this.info.render.triangles+=a.length/9,this.texture=null,this.raw=!!o.map?.isDataTexture,this.mask=!!o.userData.mask,this.opacity=o.opacity*s,this.depthWrite=o.depthWrite,this.alphaTest=o.alphaTest*255,this.snow=!1,this.mipScale=0,o.map?.isDataTexture&&l){let{width:C,height:L,data:N}=o.map.image;this.tw=C,this.th=L,this.cache.has(N)||this.cache.set(N,new Uint32Array(N.buffer)),this.texture=this.cache.get(N)}else if(o.map&&l){let C=o.map.image;this.snow=o.map.wrapS===Ws,this.mipScale=o.userData.mipScale||0;let L=this.snow?512:C.width,N=this.snow?512:C.height;if(!this.cache.has(C)){let V=this.snow||this.mipScale?[512,256,128].map(B=>Zd(C,B,B)):Zd(C,L,N);if(this.snow)for(let B of V)for(let Y=0;Y<B.length;Y++){let G=B[Y],j=U(((G&255)-170)*.54+((G>>8&255)-170)*.19+((G>>16&255)-170)*.41|0,-47,14);B[Y]=j+(j*.81|0)*256+(j*.6|0)*65536}this.cache.set(C,V)}(this.snow||this.mipScale)&&(this.mips=this.cache.get(C)),this.texture=this.snow||this.mipScale?this.mips[0]:this.cache.get(C),this.tw=L,this.th=N}let p=this.snow?.002:u?.78:g?1.3:.52,y=n.r,_=n.g,v=n.b,M=this.width,w=this.height,T=M*.5,P=w*.5,b=this.focal,S=T/b,A=P/b;for(let C=0,L=0;C<a.length;C+=9,L+=6){let N=a[C],V=a[C+1],B=a[C+2],Y=a[C+3],G=a[C+4],j=a[C+5],nt=a[C+6],ht=a[C+7],mt=a[C+8],zt=-f[2]*N-f[6]*V-f[10]*B-f[14],Ft=-f[2]*Y-f[6]*G-f[10]*j-f[14],pt=-f[2]*nt-f[6]*ht-f[10]*mt-f[14];if(zt<=.08&&Ft<=.08&&pt<=.08||zt>238&&Ft>238&&pt>238)continue;let W=f[0]*N+f[4]*V+f[8]*B+f[12],X=f[0]*Y+f[4]*G+f[8]*j+f[12],dt=f[0]*nt+f[4]*ht+f[8]*mt+f[12];if(W<-S*zt&&X<-S*Ft&&dt<-S*pt||W>S*zt&&X>S*Ft&&dt>S*pt)continue;let Dt=f[1]*N+f[5]*V+f[9]*B+f[13],wt=f[1]*Y+f[5]*G+f[9]*j+f[13],qt=f[1]*nt+f[5]*ht+f[9]*mt+f[13];if(Dt<-A*zt&&wt<-A*Ft&&qt<-A*pt||Dt>A*zt&&wt>A*Ft&&qt>A*pt)continue;let ue=zt<=.08||Ft<=.08||pt<=.08,D=1/zt,te=1/Ft,Bt=1/pt,Nt=T+W*b*D,St=P-Dt*b*D,kt=T+X*b*te,ct=P-wt*b*te,Gt=T+dt*b*Bt,Pe=P-qt*b*Bt,me=(kt-Nt)*(Pe-St)-(Gt-Nt)*(ct-St);if(!ue&&(d?me>-p:Math.abs(me)<p))continue;let I=1;if(u){let J=h[C]+h[C+3]+h[C+6],tt=h[C+1]+h[C+4]+h[C+7],Rt=h[C+2]+h[C+5]+h[C+8];yc.set(m[0]*J+m[3]*tt+m[6]*Rt,m[1]*J+m[4]*tt+m[7]*Rt,m[2]*J+m[5]*tt+m[8]*Rt).normalize(),me>0&&yc.negate(),I=.48+.22*yc.y+.82*Math.max(0,yc.dot(Gg))+.2*Math.max(0,-yc.z)}let E=y*I,z=_*I,K=v*I;c&&(this.snow||this.mipScale&&!g?(E*=(c[C]+c[C+3]+c[C+6])/3,z*=(c[C+1]+c[C+4]+c[C+7])/3,K*=(c[C+2]+c[C+5]+c[C+8])/3):(E*=c[C],z*=c[C+1],K*=c[C+2]));let et=(zt+Ft+pt)/3;if(x){let J=Math.hypot((W+X+dt)/3,(Dt+wt+qt)/3,et);if(J>=100)continue;this.opacity=U((100-J)/48,0,1)}let Z=U((et-this.near)/this.span,0,1),At=Z*Z*(3-2*Z),rt=Math.round(Jo(E)*(1-At)+this.fr*At),xt=Math.round(Jo(z)*(1-At)+this.fg*At),Et=Math.round(Jo(K)*(1-At)+this.fb*At);if(this.red=rt,this.green=xt,this.blue=Et,this.fill=this.snow?Kn(Math.min(rt,241),Math.min(xt,244),Math.min(Et,247)):Kn(rt,xt,Et),this.useTex=!!this.texture&&(!this.snow||et<53)&&(!g||l[L]>0&&et<55),this.useTex&&this.snow){let J=et>28?2:et>14?1:0;this.tw=512>>J,this.texture=this.mips[J]}if(this.useTex&&this.mipScale){let J=et/this.mipScale,tt=J>47?2:J>24?1:0;this.tw=512>>tt,this.texture=this.mips[tt]}if(this.texFog=this.useTex&&!this.snow?At:0,ue){let J=[[W,Dt,zt,l?.[L]||0,l?.[L+1]||0],[X,wt,Ft,l?.[L+2]||0,l?.[L+3]||0],[dt,qt,pt,l?.[L+4]||0,l?.[L+5]||0]];this.clip(J);continue}this.useTex?this.tri(Nt,St,D,kt,ct,te,Gt,Pe,Bt,l[L]*D,l[L+1]*D,l[L+2]*te,l[L+3]*te,l[L+4]*Bt,l[L+5]*Bt):this.tri(Nt,St,D,kt,ct,te,Gt,Pe,Bt,0,0,0,0,0,0)}}clip(t){let e=[],n=t[2];for(let o of t){if(o[2]>.08!=n[2]>.08){let a=(.08-n[2])/(o[2]-n[2]);e.push(o.map((c,l)=>n[l]+a*(c-n[l])))}o[2]>.08&&e.push(o),n=o}let s=[],r=e.map(([o,a,c,l,h])=>(s.push(l/c,h/c),[this.width*.5+this.focal*o/c,this.height*.5-this.focal*a/c,1/c]));for(let o=2;o<r.length;o++)this.tri(...r[0],...r[o-1],...r[o],s[0],s[1],...s.slice(2*o-2,2*o+2))}tri(t,e,n,s,r,o,a,c,l,h,f,u,d,g,x){let m=s-t,p=r-e,y=a-t,_=c-e,v=m*_-y*p;if(Math.abs(v)<(this.snow?.002:.23))return;let M=Math.max(0,Math.ceil(Math.min(e,r,c)-.5)),w=Math.min(this.height,Math.ceil(Math.max(e,r,c)-.5));if(M>=w)return;if(Math.min(n,o,l)<this.horizonZ){let E=Math.max(0,Math.min(t,s,a)|0),z=Math.min(this.width,Math.ceil(Math.max(t,s,a)));for(let K=M;K<w;K++)E<this.edgeLo[K]&&(this.edgeLo[K]=E),z>this.edgeHi[K]&&(this.edgeHi[K]=z)}let T=((o-n)*_-(l-n)*p)/v,P=(m*(l-n)-y*(o-n))/v,b=t,S=e,A=this.width,C=0,L=0,N=0,V=0,B=this.useTex?this.texture:null,Y=this.fr*this.texFog,G=this.fg*this.texFog,j=this.fb*this.texFog;B&&(C=((u-h)*_-(g-h)*p)/v,L=((d-f)*_-(x-f)*p)/v,N=(m*(g-h)-y*(u-h))/v,V=(m*(x-f)-y*(d-f))/v);let nt;e>r&&(nt=t,t=s,s=nt,nt=e,e=r,r=nt),r>c&&(nt=s,s=a,a=nt,nt=r,r=c,c=nt),e>r&&(nt=t,t=s,s=nt,nt=e,e=r,r=nt);let ht=(a-t)/(c-e),mt=(s-t)/(r-e||1),zt=(a-s)/(c-r||1),Ft=this.fill,pt=this.depth,W=this.buffer,X=this.tw,dt=this.th,Dt=this.snow,wt=this.raw,qt=this.opacity,ue=this.alphaTest,D=this.depthWrite,te=this.red,Bt=this.green,Nt=this.blue,St=this.mipScale,kt=X-1,ct=this.mask,Gt=te-Y|0,Pe=Bt-G|0,me=Nt-j|0,I=Kn(Y|0,G|0,j|0);for(let E=M;E<w;E++){let z=E+.5,K=t+(z-e)*ht,et=z<r?t+(z-e)*mt:s+(z-r)*zt,Z=Math.max(0,Math.ceil(Math.min(K,et)-.5)),At=Math.min(A,Math.ceil(Math.max(K,et)-.5));if(At<=Z)continue;let rt=Z+.5-b,xt=z-S,Et=E*A+At,J=n+rt*T+xt*P,tt=E*A+Z;if(!B&&qt===1)for(;tt<Et;tt++,J+=T)pt[tt]<J&&(W[tt]=Ft,pt[tt]=J);else if(B&&St){let Rt=h+rt*C+xt*N,yt=f+rt*L+xt*V;for(;tt<Et;tt++,J+=T,Rt+=C,yt+=L){if(pt[tt]>=J)continue;let at=X/J,Ct=B[(Rt*at&kt)+(~(yt*at)&kt)*X];Ct>>>24<100||(W[tt]=I+((Ct&255)*Gt>>8)+((Ct>>>8&255)*Pe&65280)+(((Ct>>>16&255)*me&65280)<<8),pt[tt]=J)}}else if(B&&wt){let Rt=h+rt*C+xt*N,yt=f+rt*L+xt*V;for(;tt<Et;tt++,J+=T,Rt+=C,yt+=L){if(pt[tt]>=J)continue;let at=1/J,Ct=X*Rt*at-.5,k=dt*yt*at-.5,st=Ct|0,ut=k|0,Tt=ut*X+st;if(Ct<0||k<0||st>=X-1||ut>=dt-1)continue;let ot=B[Tt]>>>24,Q=B[Tt+1]>>>24,It=B[Tt+X]>>>24,jt=B[Tt+X+1]>>>24;if(!(ot|Q|It|jt))continue;let Se=Ct-st,ge=ot+(Q-ot)*Se,gn=It+(jt-It)*Se,Di=(ge+(gn-ge)*(k-ut))*qt|0,so=W[tt];W[tt]=Kn(hn(so&255,te,Di),hn(so>>8&255,Bt,Di),hn(so>>16&255,Nt,Di))}}else if(B&&ct){let Rt=h+rt*C+xt*N,yt=f+rt*L+xt*V;for(;tt<Et;tt++,J+=T,Rt+=C,yt+=L){if(pt[tt]>=J)continue;let at=X/J,Ct=(B[(Rt*at&kt)+(~(yt*at)&kt)*X]>>>24)*qt|0;if(Ct<3)continue;let k=W[tt];W[tt]=Kn(hn(k&255,te,Ct),hn(k>>8&255,Bt,Ct),hn(k>>16&255,Nt,Ct))}}else if(B&&Dt){let Rt=h+rt*C+xt*N,yt=f+rt*L+xt*V;for(;tt<Et;tt++,J+=T,Rt+=C,yt+=L){if(pt[tt]>=J)continue;let at=X/J;W[tt]=Ft+B[(Rt*at&kt)+(-yt*at&kt)*X],pt[tt]=J}}else{let Rt=h+rt*C+xt*N,yt=f+rt*L+xt*V;for(;tt<Et;tt++,J+=T,Rt+=C,yt+=L){if(pt[tt]>=J)continue;let at=255,Ct=Ft;if(B){let k=U(X*Rt/J|0,0,X-1),st=U(dt*(1-yt/J)|0,0,dt-1),ut=B[st*X+k];if(at=ut>>>24,!at||at<ue)continue;Ct=Kn((ut&255)*(te-Y)/255+Y|0,(ut>>8&255)*(Bt-G)/255+G|0,(ut>>16&255)*(Nt-j)/255+j|0)}if(qt!==1||at!==255){let k=W[tt],st=at*qt|0;this.additive?Ct=Kn(Math.min(255,(k&255)+((Ct&255)*st>>8)),Math.min(255,(k>>8&255)+((Ct>>8&255)*st>>8)),Math.min(255,(k>>16&255)+((Ct>>16&255)*st>>8))):Ct=Kn(hn(k&255,Ct&255,st),hn(k>>8&255,Ct>>8&255,st),hn(k>>16&255,Ct>>16&255,st))}W[tt]=Ct,D&&(pt[tt]=J)}}}}};function Jd(i,t,e,n,s=1){let r=n==="body",o=n==="hood",a=n==="pants",c;for(let l=0;l<t.length;l++){let[h,f,u,d,g,x=0]=t[l],m=[];for(let y=0;y<=e;y++){let _=(y/e-.25)*be,M=1+(Math.cos(5*_+l*2.2)*.024+Math.sin(3*_-l*1.72)*.047)*(r?.6:1),w=o?-.059*Math.cos(_):Math.sin(_*3+l*1.3)*.009*(r?1:3),T=[f*M*Math.sin(_),h+w,x+u*M*Math.cos(_)],P=1-(r?.21:.06)*Math.sin(_)**6,b=d*P;m.push({pos:T,value:b,u:y/e,v:g})}let p=(y,_)=>{if(r)return[_?.515+(y.u-.5)*.94:.012+y.u*.976,.985-y.v*.47];let v=s<0?1-y.u:y.u;return o?[.69+v*.29,.96-y.v*.38]:[(a?.51:.012)+v*.477,.488-y.v*.474]};if(c)for(let y=0;y<e;y++)for(let _ of[c[y],c[y+1],m[y+1],m[y+1],m[y],c[y]]){let v=_.value;i.vertex(_.pos,[v,v,v],p(_,y>=e/2))}if((r||o)&&(!l||l===t.length-1))for(let y=2;y<e;y++){let _=d*.71;for(let v of[m[0],m[l?y-1:y],m[l?y:y-1]])i.vertex(v.pos,[_,_,_],p(v,!1))}c=m}}function qg(i,t,e){let n=new Ht;Jd(n,[[-.097,.217,.153,.32,1],[-.083,.259,.18,.69,.977],[-.062,.269,.183,1,.94],[.002,.26,.171,.72,.84],[.054,.271,.183,.99,.75],[.083,.258,.172,.84,.704],[.177,.252,.178,.99,.54],[.29,.259,.18,.96,.369],[.367,.265,.178,.83,.24],[.421,.253,.158,1,.15],[.48,.178,.136,.8,.078],[.527,.131,.126,.53,.01]],20,"body"),Jd(n,[[.325,.077,.047,.36,.92,-.155],[.377,.183,.08,.71,.8,-.148],[.434,.221,.112,1,.59,-.143],[.467,.204,.113,.83,.4,-.144],[.515,.214,.121,1.06,.27,-.118],[.539,.189,.109,.86,.19,-.104],[.517,.17,.106,.34,.08,-.09]],16,"hood"),n.mesh(t,i);let s=new Ht;s.rings([[.464,.135,.118],[.542,.149,.135],[.59,.133,.128]],"#131a27",14);let r=(a,c)=>[a,c,-.189+a*a*1.22],o="#fffcf0";s.tri(r(.085,.156),r(.011,.24),r(-.054,.156),o),s.tri(r(-.017,.156),r(-.051,.21),r(-.094,.156),o),s.tri([.044,.154,-.191],[.011,.197,-.193],[-.021,.154,-.191],"#d74709");for(let a of[-1,1])s.pipe([a*.067,.48,.135],[a*.074,.398,.181],.004,"#142136",4),s.pipe([a*.074,.398,.181],[a*.074,.385,.185],.006,"#bcc5c9",4),s.pipe([a*.166,.133,.15],[a*.117,.017,.164],.005,"#321b18",4);s.mesh(e,i)}function mu(i,t,e,n,s){let r=new Ht;return Jd(r,s,12,n,e),r.mesh(t,i)}function Xg(i,t,e,n){let s=mu(i,e,n,"pants",[[-.22,.083,.092,.36,0],[.014,.141,.145,.55,.03],[.2,.146,.154,.79,.15],[.36,.143,.14,.96,.235],[.45,.141,.139,.93,.28],[.63,.143,.15,1,.36],[.82,.128,.128,.74,.44],[.94,.139,.139,1,.5],[1.14,.107,.107,.74,.54],[1.22,.069,.07,.55,.57]]),r=mu(i,e,n,"pants",[[-.2,.083,.084,.46,.46],[-.047,.138,.134,.86,.52],[.125,.135,.133,1,.6],[.28,.119,.114,.76,.66],[.37,.133,.136,.95,.7],[.51,.13,.123,.88,.75],[.668,.136,.14,1,.84],[.76,.121,.13,.76,.89],[.87,.13,.14,.91,.95],[.91,.116,.128,.6,1]]),o=mu(i,t,n,"sleeve",[[-.28,.036,.04,.86,0],[-.18,.091,.09,1,.04],[-.049,.116,.119,1,.097],[.15,.122,.118,.93,.18],[.26,.114,.114,1,.26],[.45,.111,.119,.91,.31],[.66,.104,.1,.98,.39],[.8,.109,.11,.89,.42],[.92,.1,.095,.83,.46],[1.1,.09,.09,.71,.51],[1.19,.06,.056,.55,.54]]),a=mu(i,t,n,"sleeve",[[-.19,.051,.052,.45,.43],[-.06,.094,.085,.77,.48],[.08,.101,.097,.93,.51],[.22,.092,.095,.79,.58],[.37,.106,.11,1,.66],[.58,.095,.093,.96,.72],[.69,.093,.09,.77,.82],[.79,.098,.1,1,.89],[.95,.084,.08,.89,.96],[.985,.081,.076,.48,1]]);return{upper:o,lower:a,top:s,calf:r}}var vi="#101722",Cn="#171f34",ep="#25344a",Qd="#374762",Ms="#070e1a",tp="#ff6314",vu="#fbfcff",_u="#c2d7e5",c2="#16f4ff";function l2(){return Ze(1024,192,(i,t,e)=>{i.fillStyle="#0bd3cf",i.fillRect(0,0,t,e),oi(i,"#018abb",[0,128,500,65,368,120,1024,4,1024,192,0,192]),oi(i,"#063464",[0,190,192,48,225,77,310,20,376,67,437,43,534,112,678,51,708,74,819,15,930,116,1024,90,1024,192]),oi(i,vu,[0,190,192,48,225,77,310,20,376,67,437,43,534,112,432,64,455,91,393,74,307,32,276,95,284,55,190,108,201,87]),oi(i,vu,[427,170,678,51,708,74,819,15,930,116,812,49,818,67,770,56,733,99,693,87,644,88]),oi(i,tp,[0,146,533,12,213,128,355,92,94,192,0,192]),oi(i,tp,[552,192,939,37,883,80,1024,15,1024,114,779,192]),oi(i,vu,[379,176,612,77,535,142,835,71,614,162,632,145,509,172,548,127]);let n=Ae(21550);for(let s=0;s<1440;s++){let r=t*n(),o=e*n();i.fillStyle=s%3?"#ffffff1f":"#06273025",i.fillRect(r,o,n()**4*156,.8+n())}for(let s=0;s<2850;s++){let r=t*n(),o=e*n(),a=n()**4*3+.5;i.fillStyle="rgba(248,253,255,"+n()*.75+")",i.fillRect(r,o,a,a)}for(let s of[-1,1]){let r=512+s*179,o=i.createRadialGradient(r,96,46,r,96,114);o.addColorStop(0,"#06213980"),o.addColorStop(1,"#09264000"),i.fillStyle=o,i.fillRect(r-114,0,228,192)}})}function h2(i,t,e,n){let s=new Ht,r=new Ht,o=(l,h,f)=>{let u=U((Math.abs(l)-.755)/.245,0,1),d=Math.sqrt(Math.max(0,1-Math.max(0,(u-.35)/.65)**2));return[l*.932,.045+u*u*.119+f,h*(.152+l*l*.036)*d]};for(let l=0;l<48;l++){let h=l/24-1,f=(l+1)/24-1,u=d=>[o(h,1,d),o(f,1,d),o(f,-1,d),o(h,-1,d)];for(let d of[.01,-.016]){let g=u(d),x=g.map(([m,,p])=>[.5+m/1.87,.5-p/.38]);r.panel(...g,"#ffffff",...x)}for(let d of[-1,1])s.quad(o(h,d,-.016),o(f,d,-.016),o(f,d,.012),o(h,d,.012),Math.abs(h)<.78?Ms:_u),s.quad(o(h,d,.014),o(f,d,.014),o(f,d*.94,.014),o(h,d*.94,.014),vu)}let a=l2(),c=new Fo({map:a,side:he});r.mesh(c,i);for(let{s:l,boot:h}of e){let f=l*.235,u=(x,m,p)=>[l*.324+x*Math.cos(f)+p*Math.sin(f),m,p*Math.cos(f)-x*Math.sin(f)];s.box(l*.324,.068,0,.208,.029,.294,Ms,f);for(let x=-3;x<3;x++){let m=(p,y,_)=>u(Math.sin(p*.37)*.112,_,y-Math.cos(p*.37)*.11);for(let[p,y,_]of[[.069,.25,vi],[.25,.308,Cn],[.308,.322,c2],[.322,.334,vi]]){let v=(M,w)=>m(M,-.057-w*.088,w-.022*(M/3)**2);s.quad(v(x,p),v(x+1,p),v(x+1,y),v(x,y),_)}}let d=Ii(h,0,-.135,.019);d.rotation.y=f;let g=new Ht;g.rings([[.002,.087,.162,0,.015],[.012,.099,.173,0,.022],[.022,.1,.175,0,.023],[.04,.104,.178,0,.027],[.078,.096,.172,0,.024],[.101,.093,.149,0,.01],[.152,.087,.118,0,-.013],[.209,.099,.105,0,-.02],[.282,.099,.1,0,-.022]],x=>[Ms,"#349fab","#52637a",vi,Cn,vi,ep,Cn][x],12);for(let x=0;x<4;x++){let m=.104+x*.024,p=.176-x*.022;g.pipe([-.054,m,p],[.054,m+.02,p-.022],.006,"#8193a9",4)}for(let x of[-1,1]){g.box(x*.098,.13,-.035,.019,.058,.1,vi),g.box(x*.107,.136,-.022,.014,.03,.057,_u),g.box(x*.094,.09,-.097,.019,.145,.056,Cn,-x*.48);for(let[m,p,y]of[[.109,.132,.054],[.171,.067,.059]])g.pipe([x*.11,m*.55,p-y*1.34],[x*.066,m,p],y*.44,Ms,6),g.box(0,m+.003,p,.143,.019,y,vi)}g.mesh(n,d)}return s.mesh(t,i)}function u2(i,t){let e=new Ht,n=Ii(i);n.scale.set(.92,.96,.94),e.rings([[-.063,.118,.13,0,.02],[-.006,.14,.149,0,.036],[.082,.163,.186,0,.026],[.12,.174,.176,0,.016],[.172,.159,.17]],(u,d)=>d===0||d===15?Cn:vi,16),e.rings([[.059,.175,.18,0,-.02],[.077,.198,.207,0,-.015],[.142,.215,.227,0,-.005],[.173,.218,.234],[.218,.215,.23],[.27,.193,.21],[.314,.146,.159],[.34,.088,.09],[.35,.026,.028]],u=>u===0?Ms:u===1?"#8ea3b7":u===2?"#d8e4ed":"#edf3f9",22),e.rings([[.091,.211,.219,0,-.012],[.102,.219,.224,0,-.011],[.166,.221,.237,0,-.004],[.178,.222,.237,0,-.004]],u=>u===1?vi:Cn,24),e.box(0,.132,-.238,.041,.105,.023,Ms),e.box(0,.132,-.251,.027,.054,.008,Qd);for(let u of[-1,1]){e.ball(u*.163,.054,-.005,.038,.083,.085,vi,10,5),e.pipe([u*.177,.088,.097],[u*.112,-.022,.128],.013,Cn,5),e.pipe([u*.163,.106,.112],[u*.132,.075,.162],.007,_u,4),e.pipe([u*.066,.336,.078],[u*.064,.348,-.043],.011,vi,6),e.pipe([u*.067,.348,-.044],[u*.075,.314,-.135],.011,vi,6),e.pipe([u*.119,.307,.072],[u*.125,.312,-.058],.009,Cn,5),e.pipe([u*.041,.249,-.216],[u*.11,.241,-.19],.009,Cn,5),e.pipe([u*.136,.215,-.181],[u*.189,.216,-.106],.007,vi,5),e.box(u*.216,.135,.024,.024,.052,.067,"#9cbacf",-u*.17),e.box(u*.226,.135,.024,.013,.026,.035,Ms,-u*.17);for(let d=0;d<3;d++){let g=.075+.021*d;e.pipe([u*g,.113,-.232+g*g*2.22],[u*(g-.018),.153,-.241+g*g*2.14],.005,_u,4)}}let s=new Ht,r=(u,d,g)=>{let x=u/10,m=1.32*x,p=g+.012*(1-d*d),y=.044*Math.max(0,1-Math.abs(x)*4.3)*(1-d)**2*.25;return[(.21+p)*Math.sin(m),.149+d*(.061-.013*x**6)+y,.04+(.216+p)*Math.cos(m)]},o=[[-1,"#043249"],[-.75,"#066996"],[-.17,"#30cee2"],[.25,"#61ffff"],[.84,"#12bfe2"],[1,"#073c5d"]];for(let u=-10;u<10;u++){for(let[d,g,x]of[[.006,1.32,Ms],[.015,1.14,"#829fae"]])e.quad(r(u,-g,d),r(u+1,-g,d),r(u+1,g,d),r(u,g,d),x);for(let d=1;d<o.length;d++)for(let[g,x]of[[u,d-1],[u+1,d-1],[u+1,d],[u+1,d],[u,d],[u,d-1]]){let[m,p]=o[x];s.vertex(r(g,m,.021),p,[.5+.033*g,.46+.29*m])}}e.mesh(t,n);let a=s.mesh(new ce({vertexColors:!0,side:he}),n),c=a.geometry.attributes.uv,l=c.array.slice(),h=new F,f=new F;return a.onBeforeRender=(u,d,g)=>{if(!a.material.map)return;let x=a.matrixWorld;h.setFromMatrixPosition(x).sub(g.position).normalize();let m=.146*h.dot(f.setFromMatrixColumn(x,0).normalize()),p=.132*h.dot(f.setFromMatrixColumn(x,1).normalize());for(let y=0;y<c.count;y++)c.setXY(y,l[y*2]+m,l[y*2+1]+p);c.needsUpdate=!0},a.material}var _c=new F(0,1,0),un=new F;function gu(i,t,e){i.position.copy(t),un.subVectors(e,t),i.scale.y=un.length(),i.quaternion.setFromUnitVectors(_c,un.normalize())}function f2(i,t,e){let n=new Ht;n.rings([[-.066,.081,.077],[-.038,.083,.082],[-.023,.072,.069],[.001,.073,.068],[.018,.071,.069],[.078,.077,.061],[.121,.071,.058],[.16,.063,.049,0,.008],[.18,.04,.038,0,.016]],s=>[vi,Qd,Ms,ep,vi,Cn,vi,vi][s],10),n.pipe([-.042*e,.036,.025],[-.072*e,.107,.048],.037,Cn,7,.029),n.ball(-.07*e,.108,.046,.03,.027,.03,vi,7,3);for(let s of[-1,1])n.pipe([s*.04,.05,-.056],[s*.039,.104,-.055],.004,Qd,4);return n.mesh(t,i)}var vc=new F,xu=new F,jr=new F,yu=new F,ta=new Fe,ea=new Fe,tr=new Fe;function d2(i,t){let{frame:e,spin:n,body:s,head:r,limbs:o}=i,a=t.fall,c=a.p,l=a.recovery?.weight??1;a.loose?vc.copy(a.centroid):xc.position(c,a.deck,vc),du.position(c,a.body,xu),n.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(n.matrixWorld),jr.x-=t.course.center(t.s)+t.x,jr.y-=t.course.slope(t.s)+t.h,jr.z+=t.s,ea.setFromRotationMatrix(n.matrixWorld).invert(),jr.applyQuaternion(ea),ea.multiply(a.surface),e.quaternion.multiplyQuaternions(ea,a.recovery?.deck||a.deck),e.position.lerp(un.copy(vc).applyQuaternion(ea).sub(jr),l),ta.copy(a.deck).invert(),s.position.lerp(un.subVectors(xu,vc).applyQuaternion(ta),l),a.recovery?s.quaternion.copy(a.recovery.body):s.quaternion.multiplyQuaternions(ta,a.body),un.subVectors(c[Rn],xu).applyQuaternion(tr.copy(a.body).invert()),un.sub(r.position).normalize(),tr.setFromUnitVectors(_c,un),tr.multiply(ta.setFromAxisAngle(_c,.48)),r.quaternion.slerp(tr,l),ta.copy(a.deck).invert();function h(f,u){f.lerp(un.subVectors(c[u],vc).applyQuaternion(ta),l)}for(let f=0;f<2;f++){let u=o[f];h(u.hip,Kr[f]),h(u.knee,bs[f]),a.loose&&(h(u.ankle,tn[f]),u.boot.position.copy(u.ankle),tr.setFromUnitVectors(_c,un.subVectors(u.knee,u.ankle).normalize()),u.boot.quaternion.slerp(tr,l)),h(u.shoulder,lu[f]),h(u.elbow,hu[f]),h(u.wrist,gc[f])}if(l<1){yu.copy(_c).applyQuaternion(ea);let f=jr.add(e.position).dot(yu),u=un.copy(yu).applyQuaternion(tr.copy(e.quaternion).invert()),d=xu.set(0,.133,.02).applyQuaternion(r.quaternion).add(r.position).applyQuaternion(s.quaternion).add(s.position),g=Math.min(s.position.dot(u)-.14,d.dot(u)-.18);a.loose||(g=Math.min(g,.104*u.y-.916*Math.abs(u.x)-.15*Math.abs(u.z)-.029,.048*u.y-.73*Math.abs(u.x)-.15*Math.abs(u.z)-.03));for(let x of o)g=Math.min(g,x.ankle.dot(u)-.15,x.knee.dot(u)-.13,x.wrist.dot(u)-.1,x.elbow.dot(u)-.1,x.shoulder.dot(u)-.15);f+g<0&&e.position.addScaledVector(yu,-f-g)}if(a.loose){let{position:f,orientation:u}=a.loose,{deck:d}=i;d.position.copy(f).sub(un.set(0,uc,0).applyQuaternion(u)),e.worldToLocal(d.position),d.quaternion.copy(e.getWorldQuaternion(tr).invert()).multiply(u)}}var ia=class extends $o{constructor(t){super(t);let e=new Fo({side:he,vertexColors:!0,flatShading:!1}),n=e.clone();n.side=Oi,h2(this.deck,e,this.limbs,n),this.shell=e.clone(),this.pants=e.clone(),this.shell.side=this.pants.side=Oi,this.shell.userData.mipScale=this.pants.userData.mipScale=.34,this.shell.color.set(tp),this.pants.color.set(ep),qg(this.body,this.shell,e),this.lens=u2(this.head,n);for(let s of this.limbs)Object.assign(s,Xg(this.rig,this.shell,this.pants,s.s)),s.glove=f2(this.rig,n,s.s)}reflect(t){this.lens.map?.image!==t.image&&(this.lens.map?.dispose(),this.lens.map=new Oe(t.image),this.lens.map.colorSpace=Xe,this.lens.map.needsUpdate=!0,this.lens.color.setRGB(2.65,1.8,1.38),this.lens.needsUpdate=!0)}dress(t){for(let e of[this.shell,this.pants])e.map=t,e.color.setRGB(1.22,1.17,1.12),e.needsUpdate=!0}update(t,e){super.update(t,e),t.fall&&d2(this,t);for(let n of this.limbs)gu(n.top,n.hip,n.knee),gu(n.calf,n.knee,n.ankle),gu(n.upper,n.shoulder,n.elbow),gu(n.lower,n.elbow,n.wrist),n.glove.position.copy(n.wrist),n.glove.quaternion.copy(n.lower.quaternion)}};var p2={Spin:"Tap Z for one full turn. Steer left to spin the other way.",Backflip:"Tap X to flip backwards. Tap again after one turn for a double.",Frontflip:"Tap V for each frontflip. Leave enough airtime to finish.",Cork:"Tap both together. Wait for the rotation to finish before repeating.","Orbit spin":"Spin while the board circles you. Finish before starting another special.","Rail 360":"Tap Z for one rotation on the rail. You can finish it on the way out."},m2=[["Spin","Z","Hold for more rotations. Steer left to spin the other way.",{spin:1}],["Backflip","X","Tuck and flip backwards. Hold X for doubles and triples.",{flip:1}],["Frontflip","V","Tip over the nose. Hold V to keep flipping forward.",{flip:-1}],["Indy","C","Reach between your boots. Hold the grab for more points.",{grab:"Indy"}],["Tail grab","\u2190 C","Steer left and reach back for the tail.",{grab:"Tail grab"}],["Nose grab","\u2192 C","Steer right and reach for the nose of the board.",{grab:"Nose grab"}],["Melon","\u2191 C","Tuck and use your front hand to grab the heel edge.",{grab:"Melon"}],["Stalefish","\u2193 C","Brake and grab the heel edge with your back hand.",{grab:"Stalefish"}]],g2=Ls.map((i,t)=>[i.name,String(t+1),i.hint,{special:i.id}]),x2=[["Cork","Z X","Spin and backflip together. Hold both to add more turns.",{spin:1,flip:1}],["Misty","Z V","Combine a spin and a frontflip to pitch forward off axis.",{spin:1,flip:-1}],["Rodeo","\u2190 Z X","Steer left, spin and backflip together for a reverse cork.",{spin:-1,flip:1}],["McTwist","\u2190 Z V","Steer left and mix a reverse spin with a frontflip.",{spin:-1,flip:-1}],["Rewind flip","X \u2192 V","Tap X, then tap V in the same jump to reverse your rotation.",{rewind:!0}],["Grabbed cork","Z X C","Hold a grab during a cork. Change direction to switch grabs.",{spin:1,flip:1,grab:"Indy"}],["Orbit spin","Z 4","Spin while your board circles you. Tap another number to queue a move.",{spin:1,special:"orbit"}],["Vortex misty","Z V 8","Stack a forward flip, a spin and a vortex. Tap Space in the air to go higher.",{spin:1,flip:-1,special:"vortex"}]],np=[["Boardslide","Auto","Ride straight onto the rail. The board turns sideways and lines up for you.",{}],["Rail 360","Z","Spin a full turn without leaving the rail. Hold for a second rotation.",{spin:1}],["Tail press","X","Balance on the tail and lift the nose. Hold X to flip as you leave.",{press:1}],["Nose press","V","Shift your weight forward to press the nose. Try switching to X halfway.",{press:-1}],["Grab slide","C","Crouch low to grab the edge of your board while sliding.",{grab:"Indy"}],["Handplant","B","Kick up onto your hands. Pop off early to finish the move in the air.",{special:"hand"}],["Inverted 360","Z B","Spin while upside down on a rail. The rotation carries into your jump.",{special:"hand",spin:1}],["Press to flip","X Space","Hold a tail press and tap Space to pop into a backflip.",{press:1,pop:!0}]],$g=[["Basics",m2,"Tap once or hold to repeat. Your board levels out to land."],["Wild",g2,"Hold B to chain wild tricks or tap the numbers in any order."],["Combos",x2,"Mix moves on one jump. Tap Space in the air for a second boost."],["Rails",np,"Steer onto a rail to slide. Use Space to launch and finish your combo in the air."]],y2=[...$g.slice(0,3),["Rails",[["Gap grind","G","Tap G on the wall to catch the lit rail. Ride off for a backflip into the next pipe.",{gap:!0,pop:!0}],["Rail hop","G","Tap G on a rail to flip onto the pink line. Aim with \u2190 or \u2192. A gold hop clears an extra crossing.",{gap:!0,hop:!0,pop:!0}],...np.slice(1,3),...np.slice(4,-1),["Nose to flip","V Space","Press V on the rail, then hit Space on gold to launch a frontflip.",{gap:!0,press:-1,pop:!0,flip:-1}]],"Holding G? Tap Space to hop. Release G and tap Space to drop into the next pipe."]],v2={center:()=>0,slope:()=>0,bank:()=>0},_2={s:-5,len:10,curve:!1};function ip(i=!1,t=!1){let e=new fi;function n(s,r,o,a,c=0,l=6.5,h=0){let f=new Ce(new Xs(r,o,l),new ce({color:s}));f.position.set(c,a,h),e.add(f)}n(t?"#bb1b81":i?"#15617d":"#6639d8",1.26,.35,-.24),n("#091832",1.28,.1,-.05);for(let s of[-1,1])n(t?"#ff69cb":i?"#47ffdb":"#ffe31e",.14,.021,.004,s*.57);return i&&!t&&n("#ffd610",1.29,.18,-.07,0,1.82,-2.34),e}var bc=i=>be*(i*.55+_t(i)*.45),sp=class{constructor(t){this.canvas=document.createElement("canvas"),this.canvas.setAttribute("aria-hidden","true"),this.draw=new Qo(this.canvas),this.draw.setSize(560,346),this.scene=new Pr,this.scene.fog=new Cr("#b5ddf8",32,120);let e=new Zs(16777215,1);e.position.set(5,8,-4),this.scene.add(e),this.sky=new Image,this.sky.src=t("clouds.webp");let n=new Oe(this.sky);n.repeat.set(.69,.93),n.offset.set(.14,.055),this.scene.background=n,this.camera=new ui(36,560/346,.05,28),this.camera.position.set(.5,1.22,-4.91),this.camera.lookAt(0,.81,0),this.rider=new ia(this.scene),new kr().load(t("shell.webp"),s=>{s.colorSpace=Xe,this.rider.dress(s),this.refresh?.()}),this.ride=new jo(v2),this.flight=ul("xl",!1),this.grind=ks(),this.rail=ip(),this.gap=ip(!0),this.target=ip(!0,!0),this.scene.add(this.rail,this.gap,this.target)}render(t,e,n){if(!this.sky.naturalWidth)return;let s=U((e-.105)/.79,0,1),r=t.hop?0:t.gap?.21:0,o=t.hop?.23:t.gap?.55:.29,a=t.hop?.77:1,c=s<r,l=!!t.pop&&s>o&&(s<a||!t.hop),h=n&&!l&&!c,f=this.ride;if(f.rail=h?_2:null,f.grind=h?this.grind:null,f.air=h?null:this.flight,this.rider.slide=h?1:0,this.rider.rise=h?0:1,this.rail.visible=n&&!t.gap,this.gap.visible=!!t.gap,this.target.visible=!!t.hop,this.gap.position.set(0,0,0),this.gap.rotation.y=0,t.hop){let g=_t(U((s-o)/(a-o),0,1)),x=(s-.5)*7.4;this.gap.rotation.y=.42,this.target.rotation.y=-.42,this.gap.position.set(Math.tan(.42)*(x+3.8)-g*3.4,0,x+3.8),this.target.position.set(-Math.tan(.42)*(x-3.8)+(1-g)*3.4,0,x-3.8)}else t.gap&&(this.gap.position.z=6.5*((s-r)/(o-r)-.5));c?s/=r:l?s=(s-o)/(a-o):t.gap&&(s=U((s-r)/(o-r),0,1)),this.rail.position.z=l?6.9*s:0,f.h=c||l?Math.sin(s*Math.PI)*(t.gap?1:.7):0,this.camera.position.set(t.gap?3.65:n?1.92:.5,(n?1.72:1.22)+f.h,t.gap?-3.86:-4.91),this.camera.lookAt(0,(n?.75:.81)+f.h,0);let u=h?f.grind:f.air;h?u.press=(t.press||0)*_t(Math.min(1,s*(t.pop?6:4),t.pop?1:(1-s)*4)):u.entryPress=l&&t.press||0;let d=t.rewind?s<.5?bc(s*2):-bc(s*2-1):(t.flip||0)*bc(s);u.spin.angle=(t.spin||0)*bc(s),u.spin.duration=t.spin?1:0,h||(u.flip.angle=c?0:l?(t.flip||1)*bc(s):d,u.flip.duration=u.flip.angle?1:0),u.grip=t.grab,u.gripPose=t.grab?_t(Math.min(1,s*4,(1-s)*4)):0,u.special=Ds[t.special],u.specialTime=s,u.specialLength=1,u.t=l?s:e*be/4,f.time=e*be/4,this.rider.update(this.ride,1/30),this.rider.reflect(this.scene.background),this.draw.render(this.scene,this.camera)}},er;function Yg(i,t,e=!1){let n=e?y2:$g;er??(er=new sp(i));let s=M=>document.getElementById(M),r=s("bookTabs"),o=s("bookList"),a=s("screen"),c=s("bookMotion"),l=s("previewTime");a.prepend(er.canvas);let h=1,f=0,u,d,g,x=!t.lowMotion;function m(){er.render(n[h][1][f][3],u,h===3),l.style.transform="scaleX("+u+")"}function p(M){x&&M-d>=1e3/40&&(u=(u+Math.min(M-d,100)/(h===2||h===3?2640:2150))%1,d=M,m()),x&&(g=requestAnimationFrame(p))}function y(M){f=M;let[w,T,P]=n[h][1][f];s("previewName").textContent=w,s("previewKeys").textContent=T,s("previewDesc").textContent=t.difficulty==="pro"&&p2[w]||P,[...o.children].forEach((b,S)=>b.setAttribute("aria-pressed",S===f)),u=x?0:.45,d=performance.now(),m()}function _(M,w=0){h=M;let[,T,P]=n[h];[...r.children].forEach((b,S)=>b.setAttribute("aria-pressed",M===S)),s("bookHint").textContent=t.difficulty==="pro"?"Tap once per move. Finish, release, then land on green. A boost can save a late trick.":t.difficulty==="sport"&&M===0?"Hold to repeat. Release before landing. Gold earns 25% extra.":P,o.innerHTML=T.map(([b,S])=>`<button><span>${b}</span><kbd>${S}</kbd></button>`).join(""),[...o.children].forEach((b,S)=>b.onclick=()=>y(S)),y(w)}function v(){c.setAttribute("aria-label",x?"Pause demo":"Play demo"),c.innerHTML=`<svg><use href="#i-${x?"pause":"play"}"/></svg>`,cancelAnimationFrame(g),d=performance.now(),x&&(g=requestAnimationFrame(p))}return c.onclick=()=>{x=!x,v()},r.innerHTML=n.map(([M])=>"<button>"+M+"</button>").join(""),[...r.children].forEach((M,w)=>M.onclick=()=>_(w)),er.refresh=er.sky.onload=m,e?_(3):_(1,3),v(),{stop(){cancelAnimationFrame(g),er.refresh=er.sky.onload=null},key(M){let w=Number(M.match(/^(?:Digit|Numpad)([1-8])$/)?.[1]),T=["KeyZ","KeyX","KeyV","KeyC"].indexOf(M);if(e&&M==="KeyG")_(3);else if(w)_(1,w-1);else if(T!==-1)_(0,T);else if(M==="KeyB")_(1,h===1?(f+1)%8:3);else if(M==="ArrowDown"||M==="ArrowUp")y((f+(M==="ArrowDown"?1:7))%8);else if(M==="ArrowLeft"||M==="ArrowRight")_((h+(M==="ArrowRight"?1:n.length-1))%n.length);else return!1;return!0}}}var jg=Math.round(5/ci),Jr=3*jg+1,Kg=(i,t)=>Object.assign(Object.create(Object.getPrototypeOf(i)),i,t),Zg=(i,t)=>t?.size===i.size?t:new Set(i);function bu(i,t){let{air:e,grind:n,pipe:s}=i;return Kg(i,{collected:Zg(i.collected,t?.course===i.course?t.collected:null),flow:i.flow&&{...i.flow},taps:{...i.taps},spent:{...i.spent},stats:{...i.stats},bank:{...i.bank},parkStats:i.parkStats&&{...i.parkStats},ramp:i.ramp&&{...i.ramp},balance:i.balance&&{...i.balance},air:e&&{...e,spin:{...e.spin},flip:{...e.flip},grabs:e.grabs.slice(),tricks:e.tricks.slice(),queue:e.queue.slice(),...e.approach&&{approach:{...e.approach}}},grind:n&&{...n,spin:{...n.spin},moves:n.moves.slice(),...n.incoming&&{incoming:{...n.incoming,queue:n.incoming.queue.slice()}}},pipe:s&&Kg(s,{visited:Zg(s.visited,t?.pipe?.visited)})})}var Mu=class{constructor(t,e){this.buffer=new Array(Jr),this.head=-1,this.size=0,this.record(t,e)}get steps(){return Math.min(jg,this.size-1)}at(t){return this.buffer[(this.head-Math.min(this.size-1,Math.max(0,t))+Jr)%Jr]}record(t,e){if(t.finished)return;let n=bu(t,this.buffer[this.head]?.ride);this.head=(this.head+1)%Jr,this.size=Math.min(Jr,this.size+1),this.buffer[this.head]={ride:n,start:e.start.slice(),flight:e.flight,flightEnd:e.flight?.length,last:e.last,lastEnd:e.last?.frames.length,best:e.best,bestEnd:e.best?.frames.length,longest:e.longest,remaining:e.remaining}}restore(t,e){let n=this.steps;if(!n)return 0;let s=this.at(n);Object.assign(t,bu(s.ride)),e.start=s.start.slice(),e.flight=s.flight,e.last=s.last,e.best=s.best,e.longest=s.longest,e.remaining=s.remaining,e.flight&&(e.flight.length=s.flightEnd),e.last&&(e.last.frames.length=s.lastEnd),e.best&&(e.best.frames.length=s.bestEnd);for(let r=0;r<n;r++)this.buffer[this.head]=void 0,this.head=(this.head+Jr-1)%Jr;return this.size-=n,n*ci}};function rp(i){let{course:t,s:e,x:n,h:s,vh:r,time:o,turn:a,squat:c,brake:l,tuck:h,edge:f,yaw:u,skid:d,along:g,across:x,rail:m,air:p}=i,y=i.ramp?{...i.ramp}:null,_=p&&{t:p.t,gap:p.gap,signature:p.signature,hit:p.hit,remaining:p.remaining,line:p.line,landingGrade:p.landingGrade,landingCross:p.landingCross,hop:p.approach?.hop,railYaw:p.railYaw,kickTime:p.kickTime,grip:p.grip,gripPose:p.gripPose,spin:{...p.spin},flip:{...p.flip},special:p.special,specialTime:p.specialTime,specialLength:p.specialLength,boosted:p.boosted,transfer:p.transfer,alley:p.alley,combo:p.combo,move:p.move,entryPress:p.entryPress,edge:p.edge},v=i.grind&&{...i.grind,moves:[...i.grind.moves],spin:{...i.grind.spin}},M=i.pipe&&{angle:i.pipe.angle,crouch:i.pipe.crouch,height:i.pipe.height,direction:i.pipe.direction,lane:i.pipe.lane};return{course:t,first:i.first,s:e,x:n,h:s,vh:r,time:o,turn:a,squat:c,brake:l,tuck:h,edge:f,yaw:u,skid:d,along:g,across:x,rail:m,air:_,grind:v,ramp:y,pipe:M,balance:i.balance&&{angle:i.balance.angle,corrected:i.balance.corrected},preview:i.flow?.next,crash:i.crash,fall:i.fall}}var wu=class{constructor(){this.start=[],this.flight=null,this.last=this.best=this.longest=null,this.remaining=0}event(t,e){if(t==="jump"||t==="stunt")this.flight=this.start,this.start=[],this.remaining=0;else if(t==="crash"){let n=(this.flight||this.start).slice(-Math.round(1.85/ci)),s=n.at(-1);s&&(this.last={frames:n,fall:e,wall:s.pipe?{side:s.pipe.direction,transfer:s.air?.transfer}:null}),this.start=[],this.flight=null,this.remaining=0}else t==="score"&&e.moves&&this.flight?.length&&(this.last={frames:this.flight,...e},(!this.best||this.last.pts>this.best.pts)&&(this.best=this.last),this.flight=null,this.remaining=e.wall?85:34)}playable(t){if(!t.fall||!this.last?.fall)return this.last;let e=bu(t);e.emit=()=>{};let n=this.last.frames.slice();for(;e.fall;)e.step(ci),e.fall&&n.push(rp(e));return{...this.last,frames:n}}rememberFall(t){(!this.longest||t.frames.at(-1).fall.distance>this.longest.frames.at(-1).fall.distance||t.fall===this.longest.fall&&t.frames.length>this.longest.frames.length)&&(this.longest=t)}record(t){if(t.crash){this.last?.fall&&(this.last.frames.push(rp(t)),this.longest!==this.last&&this.rememberFall(this.last));return}if(t.finished&&!this.remaining)return;let e=rp(t);(t.air||t.balance||t.rail?.bridge||t.rail?.stunt)&&this.flight?this.flight.push(e):(this.flight=null,this.start.push(e),!t.rail&&this.start.length>(t.pipe?100:28)&&this.start.shift(),this.remaining>0&&(this.last.frames.push(e),this.remaining--))}},ei=i=>document.getElementById(i),Jg=["Orbit","Side","Chase"],Su=[.25,.5,1],b2=["\xBC\xD7","\xBD\xD7","1\xD7"],Qg=(i,t)=>{i.textContent!==t&&(i.textContent=t)},Eu=class{constructor(t,e,n,s,r){this.mountain=t,this.clip=e,this.side=e.stunt?.hand||(e.wall?-e.wall.side:e.frames[0].x>0?-1:1),this.fallSide=e.fall&&e.frames.at(-1).pipe?.direction,this.exit=s,this.onImpact=r,this.camera=t.settings.lowMotion?1:0,this.speed=1,this.time=0,this.duration=(e.frames.length-1)*ci,this.scrub=ei("timeline"),this.scrub.max=e.frames.length-1,this.scrub.oninput=()=>{this.pause(),this.seek(this.scrub.valueAsNumber*ci)};let o=ei("filmParts");if(e.fall){let{reason:a,rail:c,bonus:l}=e.fall;ei("filmName").textContent=c?"Rail wipeout":"Wipeout",ei("filmStats").textContent=Sa[a]+(e.fall.angle?"  \xB7  "+e.fall.angle+"\xB0":""),ei("filmPoints").textContent=l?"\u2212"+l.toLocaleString("en-US")+" bonus":"Combo broken";let h=e.frames.at(-1).fall,f=h?.stoppedAt?"  \xB7  "+h.stoppedAt.toFixed(2)+" s to stop":"";o.textContent=h?Math.round(h.distance)+" m tumble  \xB7  "+h.contacts.length+(h.contacts.length===1?" impact":" impacts")+f:"Rewind five seconds to try again"}else{let a=e.wall?.transfer,c=e.wall?.rail?.rails;ei("filmName").textContent=e.stunt?e.stunt.name:e.gap?e.gap.name+" \xB7 "+e.gap.width+" m":a?"Pipe "+(a.from+1)+" \u2192 "+(a.to+1)+" \xB7 "+(c>1?c+" rails":a.rail?a.rail.name:a.distance+" m"):n?"Best trick":"Last trick",ei("filmPoints").textContent="+"+e.pts.toLocaleString("en-US"),o.textContent=Pa(e.parts).join(" + "),ei("filmStats").textContent=(e.saved?"Saved "+e.saved+"\xB0  \xB7  ":"")+e.moves+(e.moves===1?" move":" moves")+"  \xB7  "+e.time.toFixed(2)+" s air"+(e.wall?"  \xB7  "+e.wall.above.toFixed(1)+" m":"")}o.classList.toggle("long",o.textContent.length>130),o.scrollTop=0,ei("exitReplay").onclick=s,ei("replayPlay").onclick=()=>this.toggle(),ei("angle").onclick=()=>this.view(),ei("rate").onclick=()=>this.rate(),this.mountain.beginReplay(),this.buttons(),this.seek(0),this.play(),ei("replayPlay").focus({preventScroll:!0})}buttons(){let t=this.playing?"Pause replay":"Play replay";ei("replayPlay").setAttribute("aria-label",t),ei("replayPlay").innerHTML=`<svg><use href="#i-${this.playing?"pause":"play"}"/></svg>`,ei("angleName").textContent=Jg[this.camera],ei("rate").textContent=b2[this.speed],ei("rate").setAttribute("aria-label","Playback speed, "+Su[this.speed]+" times")}seek(t){this.time=U(t,0,this.duration);let e=Math.round(this.time/ci);this.scrub.value=e,this.scrub.style.setProperty("--progress",this.time/this.duration*100+"%"),this.scrub.setAttribute("aria-valuetext",this.time.toFixed(2)+" seconds");let n=this.clip.frames[e],s=n.air,r=n.grind?Ia(n.grind,!0).join(" + ")||"Boardslide":"";n.rail?.stunt&&(r=n.rail.name+" \xB7 "+Math.floor(n.grind.distance)+" m"+(r==="Boardslide"?"":" \xB7 "+r)),n.rail?.bridge&&(r=n.rail.name+" \xB7 "+Math.floor(n.grind.distance)+" m \xB7 "+r),s&&(r=[fo(s,!0),s.gripPose>.26?s.grip:"",s.special?.name].filter(Boolean).join(" + "),s.hop&&(r=(r?r+" \u2192 ":"Hop to ")+s.transfer.rail.name),!r&&s.transfer&&(r=s.transfer.steps===2?"Double transfer":"Transfer"),r||(r=s.combo?"Landing":"Takeoff")),n.balance?r=n.balance.corrected?"Countersteer":"Skid":this.clip.saved&&!s&&!n.rail&&this.time>this.clip.time&&(r="Saved!"),n.crash&&(r=n.fall.loose&&!n.fall.stoppedAt?"Board off!":"Wipeout!"),Qg(ei("filmMove"),r),Qg(ei("filmClock"),this.time.toFixed(2)+" s"),this.mountain.renderReplay(n,this.time/this.duration,this.camera,this.side,this.clip.wall?.transfer,this.clip.stunt,this.fallSide)}view(){this.camera=(this.camera+1)%Jg.length,this.buttons(),this.seek(this.time)}rate(){this.speed=(this.speed+1)%Su.length,this.buttons()}play(){if(this.playing)return;this.time>=this.duration&&(this.time=0),this.playing=!0,this.buttons();let t=performance.now(),e=n=>{if(!this.playing)return;let s=this.time+U(n-t,0,100)*.001*Su[this.speed];if(t=n,this.clip.fall){let r=this.clip.frames.at(-1).fall;for(let o of r.impacts){let a=this.duration-r.age+o.time;this.time<a&&s>=a&&this.onImpact?.(o,Su[this.speed])}}this.seek(s),s>=this.duration?this.pause():this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}pause(){this.playing=!1,cancelAnimationFrame(this.raf),this.buttons()}toggle(){this.playing?this.pause():this.play()}key(t){let e=t.code;if(!(e==="Tab"||e==="Enter"||e==="NumpadEnter")){if(t.preventDefault(),e==="ArrowLeft"||e==="ArrowRight"){this.pause(),this.seek(this.time+(e==="ArrowLeft"?-.075:.075));return}t.repeat||((e==="Escape"||e==="KeyY")&&this.exit(),(e==="Space"||e==="KeyP")&&this.toggle(),e==="KeyC"&&this.view(),e==="KeyS"&&this.rate(),(e==="Home"||e==="End")&&(this.pause(),this.seek(e==="Home"?0:this.duration)))}}close(){this.pause();for(let t of["exitReplay","replayPlay","angle","rate"])ei(t).onclick=null;this.scrub.oninput=null,this.mountain.endReplay()}};var Mc=Math.PI/180,M2=i=>Math.max(-1,Math.min(1,i));function op(i,t,e){let n=e===90?t:e===270?-t:e===180?-i:i;return Math.asin(M2(n))/Mc}function S2({beta:i,gamma:t},e){return Number.isFinite(i)?e===90||e===270?op(0,Math.sin(i*Mc),e):Number.isFinite(t)?op(Math.cos(i*Mc)*Math.sin(t*Mc),Math.sin(i*Mc),e):null:null}function t1(i,t,e=1){if(!i||![i.x,i.y,i.z].every(Number.isFinite))return null;let n=Math.hypot(i.x,i.y,i.z);return n<6||n>14?null:op(-e*i.x/n,e*i.y/n,t)}var na={relaxed:28,normal:20,quick:14};function w2(i,t){let e=2+t*.06,n=Math.min(1,Math.max(0,(Math.abs(i)-e)/(t-e)));return n?Math.sign(i)*n*(.68+.32*n):0}var Tu=class{constructor(t,e,n,s=window){this.host=s,this.change=t,this.preview=e,this.range=Number(na[n])||na.normal,this.state="off",this.session=0,this.center=null,this.keys={},this.reset(),this.orient=r=>this.read(S2(r,this.angle()),"deviceorientation"),this.motion=r=>{let o=r.accelerationIncludingGravity;if(!this.polarity&&t1(o,0)!==null){let a=this.angle(),c=a===90?o.x:a===270?-o.x:a===180?-o.y:o.y;this.polarity=Math.sign(Math.abs(o.z)>5?o.z:c)}this.read(t1(o,this.angle(),this.polarity||1),"devicemotion")},this.rotate=()=>{this.reset(),this.center=null,this.rotation=this.angle(),this.preview(0),clearTimeout(this.turnTimer),this.timeout??(this.timeout=setTimeout(()=>this.stop("silent"),3e3)),this.turnTimer=setTimeout(()=>{this.turnTimer=null,this.value!==null&&this.read(this.value,this.source)},300)}}angle(){let t=this.host.screen.orientation?.angle??this.host.orientation;return t==null?this.host.innerWidth>this.host.innerHeight?90:0:(t+360)%360}get active(){return this.state==="on"}setState(t){this.state=t,this.change(t)}reset(){this.value=null,this.filtered=this.axis=this.side=0}async enable({prompt:t=!0}={}){let e=this.host;if(!e.isSecureContext||!(e.DeviceOrientationEvent||e.DeviceMotionEvent)){this.stop("unavailable");return}if(this.active||this.state==="waiting"){this.listen();return}if(this.state==="asking")return;let n=++this.session,s=e.DeviceOrientationEvent?.requestPermission?e.DeviceOrientationEvent:e.DeviceMotionEvent;if(typeof s?.requestPermission=="function"){if(!t){this.setState("auto");return}this.setState("asking");let r;try{r=await s.requestPermission()}catch{}if(this.session!==n)return;if(r!=="granted"){this.stop("denied");return}}this.setState("waiting"),this.listen()}listen({dropIn:t=!1}={}){if(t&&this.state==="silent"&&this.setState("waiting"),this.host.document?.hidden||!(this.active||this.state==="waiting")||((!this.listening||t&&this.timeout)&&(clearTimeout(this.timeout),this.timeout=setTimeout(()=>this.stop("silent"),3e3)),this.listening))return;let e=this.host;if(this.listening=!0,this.rotation!==this.angle()&&(this.center=null),this.rotation=this.angle(),e.screen.orientation?.addEventListener?.("change",this.rotate),e.addEventListener("orientationchange",this.rotate),e.DeviceOrientationEvent&&e.addEventListener("deviceorientation",this.orient),e.DeviceMotionEvent){let n=()=>e.addEventListener("devicemotion",this.motion);!e.DeviceOrientationEvent||this.source==="devicemotion"?n():this.fallback=setTimeout(n,1100)}}suspend(){let t=this.host;clearTimeout(this.timeout),clearTimeout(this.fallback),clearTimeout(this.turnTimer),this.timeout=this.turnTimer=null,this.listening=!1,this.reset(),t.removeEventListener("deviceorientation",this.orient),t.removeEventListener("devicemotion",this.motion),t.removeEventListener("orientationchange",this.rotate),t.screen.orientation?.removeEventListener?.("change",this.rotate)}stop(t="off"){this.session++,this.suspend(),this.center=this.polarity=this.source=null,this.setState(t)}read(t,e){if(this.listening){if(t===null){this.reset(),this.preview(0),this.timeout??(this.timeout=setTimeout(()=>this.stop("silent"),3e3));return}this.timeout&&(e==="deviceorientation"?this.host.removeEventListener("devicemotion",this.motion):this.host.removeEventListener("deviceorientation",this.orient),this.source=e),clearTimeout(this.timeout),clearTimeout(this.fallback),this.timeout=null,this.angle()!==this.rotation&&this.rotate(),this.value=t,!this.turnTimer&&(this.center===null&&(this.center=Math.abs(t)<(this.active?5:25)?t:0),this.active||this.setState("on"),this.preview(this.target))}}get target(){return this.center===null||this.value===null?0:w2(this.value-this.center,this.range)}recenter(){return this.value===null||this.turnTimer?!1:(this.center=this.value,this.filtered=this.axis=this.side=0,this.preview(0),!0)}sample(t,e,n){let s=this.target;this.filtered+=(s-this.filtered)*(1-Math.exp(-t*24));let r=this.filtered;Math.abs(r-this.axis)>.04&&(this.axis=Math.round(r*16)/16);let o=this.side;if(this.side=Math.abs(r)>.19?Math.sign(r):r*o>.09?o:0,e.left||e.right)return e;let a=Object.assign(this.keys,e);return a.axis=this.axis,a.left=this.side<0,a.right=this.side>0,this.side&&this.side!==o&&n.press(a.left?"left":"right",a),a}};var E2=[[5.6,4.7,-4.3],[-6,3.55,-3.3],[4.5,6,-3],[5.2,6,-3.7],[5.6,6,-3],[-5.8,4.6,-3.5],[-6,4.35,-3.6]],sa=i=>i.region?.light??i.index,ir=i=>E2[sa(i)];function Ru(i,t){let e=sa(t),n=e===1||e>=5,s=e===2||e===4,{key:r,back:o,ambient:a}=i;r.position.set(...ir(t)),r.color.set(t.sun),r.intensity=s?2.36:n?3.67:3.12,a.color.set(s?"#bcdafe":n?"#ffedfc":"#eaf4ff"),a.groundColor.set(s?"#7c9adc":n?"#a6b6de":"#b6cefc"),a.intensity=s?1.63:1.94,o.position.set(-r.position.x,1.7,2.6),o.color.set(s?"#88eaff":n?"#c3d9ff":"#e2f3ff"),o.intensity=s?1.35:1.1}var T2=[[.8596,.7633,.54,"#ffecd2",.28],[.0752,.3644,.72,"#ffa056",.48],null,null,[.8492,.7179,.39,"#bed8ff",.25],[.1903,.4518,.61,"#ffad62",.45],[.0777,.7852,.6,"#ffb673",.37]],Au=class{constructor(t){let e=Ze(128,128,s=>{let r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#fff"),r.addColorStop(.068,"#ffffffcb"),r.addColorStop(.18,"#ffffff6a"),r.addColorStop(.49,"#ffffff25"),r.addColorStop(1,"#ffffff00"),s.fillStyle=r,s.fillRect(0,0,128,128)}),n=new ce({map:e,blending:wn,transparent:!0,depthWrite:!1,fog:!1});this.mist=new Ce(new wi(1,1),n),this.mist.renderOrder=-2,t.add(this.mist)}update(t,e,n){let{mist:s}=this;s.visible=!1;let r=t.region?t.region.glow:T2[t.index];if(!r)return;let[o,a,c,l,h]=r,f=(o-n.offset.x)/n.repeat.x-.5,u=(a-n.offset.y)/n.repeat.y-.5;if(Math.abs(f)>.5+c*.5/e.aspect||Math.abs(u)>.5+c*.5)return;let d=68,g=2*d/e.projectionMatrix.elements[5];s.visible=!0,s.position.set(f*e.aspect*g,u*g,-d).applyQuaternion(e.quaternion).add(e.position),s.quaternion.copy(e.quaternion),s.scale.setScalar(g*c),s.material.color.set(l),s.material.opacity=h}};function e1(i,t,e){let n=Math.abs(t),s=U((n-12.7)*.165,0,1),r=Math.sign(t*ir(i)[0]),o=.036*Math.sin(.31*t-.097*e)+.034*Math.sin(.17*t+.268*e),a=.5+.28*Math.cos(.181*t+.076*e)+.22*Math.sin(.114*t-.126*e),c=_t(U((n-5)/14,0,1)),h=(sa(i)===2?.55:sa(i)===1?.22:.23)+o+a*(.11+.13*c);return h+=c*(.23+.077*Math.sin(e*.31))+(r>0?.44:-.35)*s,(i.index===1||i.megaPark)&&(h+=.26*_t(U((a-.56)*2.6,0,1))),sa(i)===2&&(h-=.38*Math.exp(-((e%80-39)**2/250+t*t/110))),Ot(i.snow,i.shade,U(h,0,1))}function i1(i,t,e,n,s){let[r,o]=ir(i),a=e+(26-t*Math.sign(r))*o/Math.abs(r)-18,c=_t(U((a+4)/8,0,1)),l=Math.cos(n)*o-Math.sin(n)*r,h=U(l/Math.hypot(r,o),0,1),f=sa(i)===4?.18*Math.cos(s*.157-t*.058):0,u=.92-(.2+.69*h)*c+f+.035*Math.sin(s*.32+t*.25);return Ot(i.snow,i.shade,U(u,0,1))}function n1(i,t){i.uniforms.sunVector={value:t.position},i.vertexShader=`varying vec3 toCamera;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      toCamera=cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz;`),i.fragmentShader=`varying vec3 toCamera; uniform vec3 sunVector;
`+i.fragmentShader.replace("#include <map_fragment>",`
      vec2 uv=vMapUv*vec2(sign(sunVector.x),1.);
      vec3 closeSnow=texture2D(map,uv).rgb;
      vec3 cut=texture2D(map,uv*vec2(.56,.43)+vec2(uv.y*.076,uv.x*.042)).rgb;
      float relief=dot(closeSnow.rg-vec2(.667),vec2(.98,.31))+(cut.b-.667)*.68;
      vec3 view=normalize(toCamera);
      vec3 sun=normalize(sunVector);
      float grain=smoothstep(.757,.977,closeSnow.r+cut.g*.3-.2);
      float rim=max(0.,dot(view,-sun));
      diffuseColor.rgb*=1.+relief*vec3(1.24,1.09,.87);
      diffuseColor.rgb+=grain*grain*(.45+rim*.88);
    `)}function s1(i,t){i.uniforms.sunVector={value:t.position},i.vertexShader=`varying vec3 parkPosition;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      // mvPosition already includes per-instance transforms.
      parkPosition=cameraPosition+(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;`),i.fragmentShader=`varying vec3 parkPosition; uniform vec3 sunVector;
`+i.fragmentShader.replace("#include <map_fragment>",`
      if(vMapUv.x>0.) {
        vec3 albedo=texture2D(map,vMapUv).rgb;
        if(vMapUv.y>.5)albedo*=vMapUv.x<.5?1.76:1.24;
        diffuseColor.rgb*=albedo;
      }
    `).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 geomN=normalize(cross(dFdx(parkPosition),dFdy(parkPosition)));
      vec3 incident=normalize(sunVector);
      float key=dot(incident,geomN);
      vec3 lit=mix(vec3(.69,.79,.96), vec3(1.1,1.04,1.), smoothstep(-.34,.8,key));
      diffuseColor.rgb*=lit;
      if(vMapUv.x>0. && vMapUv.y>.5) {
        vec3 viewDir=normalize(cameraPosition-parkPosition);
        float rim=pow(1.-clamp(dot(geomN,viewDir),0.,1.),3.);
        float shine=pow(max(0.,dot(reflect(-incident,geomN),viewDir)),23.);
        vec3 bounce=mix(vec3(.38,.51,.82),vec3(1.,.83,.68),max(0.,key));
        float gloss=vMapUv.x<.5?1.:.24;
        diffuseColor.rgb+=bounce*gloss*(.034+.46*rim+shine*.71);
      }
    `)}function A2(i,t,e){let n=4+e()*3,s=n*.85,r=17+e()*38,o=e()>.5?"#fa59e9":"#3cd9ff",a=Ot("#161538","#4951aa",e()*.52),c=(l,h,f,u,d,g)=>{let x=(m,p)=>t(l+(h?m:0)*u,h?s+.05:m*u,f+p*d);i.quad(x(0,0),x(1,0),x(1,1),x(0,1),g)};i.box(...t(0,0,r*.5-24),2*n,r+48,2*s,{front:a,side:"#101b45",top:"#7686d1"}),i.box(...t(0,0,r+.83),1.37*n,1.72,1.39*s,"#182755"),c(-n,1,-8,.26,r+8,o),c(n-.29,1,-8,.26,r+8,o),c(-n,1,r-.51,2*n,.42,"#c2e8ff");for(let l=r-3;l>-9;l-=2.55){let h=e()<.3?Ot(o,"#ffffff",e()*.48):"#3c53a2",f=n*e();c(-n+.48,1,l,n-.64+f,.46,h),f<n*.55&&c(f+.4,1,l,n-.8-f,.46,o),c(-n-.05,0,l,s-.23,.44,e()>.76?o:"#303b8b"),c(n+.05,0,l,s-.23,.44,e()>.76?o:"#303b8b")}r>36&&(i.box(...t(0,0,r+4),.25,7,.25,"#875c9a"),i.box(...t(0,0,r+7.5),.52,.71,.52,"#ff5b89"))}function R2(i,t,e){let n=4+e()*17;for(let s=-3;s<=3;s++){let r=n+e()*3-Math.abs(s)*2.7,o=e()*3,a=s*2.4,c=t(-o+e(),a,-10-e()*35),l=t(-o-1,a-1.34,r-.8),h=t(-o-1.6,a+.27,r+.48),f=t(-o-.74,a+1.29,r),u=t(-o+e()*2,a,r+e()*8);i.tri(l,h,c,s%2?"#9aedff":"#279bcd"),i.tri(h,f,c,s%2?"#178dc6":"#40cef9"),i.tri(l,h,u,"#effdff"),i.tri(h,f,u,"#71deff"),i.tri(l,c,t(3,a-1,r),"#206eb1"),i.tri(f,c,t(3,a+1,r),"#48ccf1")}}function C2(i,t,e){let n=1.4+e()*9;for(let s=-2;s<=2;s++){let r=n-Math.abs(s)*1.3+e()*3,o=s*3.42,a=e()*4,c=t(a,o,r),l=e()>.6?"#522335":"#2a2035",h=t(a-2,o-2.2,r-1.13),f=t(a-3.8,o+.27,r-1.85),u=t(a-2,o+2.23,r-2.28),d=t(a-6.4,o,-29);if(i.tri(h,f,d,l),i.tri(f,u,d,"#251a2e"),i.tri(h,f,c,"#9a4843"),i.tri(f,u,c,l),i.tri(h,d,t(a+5,o-1.5,-15),l),i.tri(u,d,t(a+6,o+1.45,-16),l),s%2){let g=a-3.98,x=o+.3,m=r-1.84;for(let p=0;p<6;p++){let y=g-.69,_=x+e()-.44,v=m-4.35;i.quad(t(g,x,m),t(g,x+.78,m),t(y,_+.76,v),t(y,_,v),"#ff410f"),i.quad(t(g-.04,x+.23,m),t(g-.04,x+.54,m),t(y-.04,_+.51,v),t(y-.04,_+.25,v),"#ffca49"),g=y,m=v,x=_}}}}var P2={afterglow:A2,icefalls:R2,caldera:C2};function Cu(i,t,e,n,s){let r=P2[t.region?.sky];if(!r)return;let o=Ae(t.seed+e*607+s*37057);for(let a=e+10;a<e+n;a+=20){let c=t.pipe||t.routes.every(g=>g.hand!==s||a<g.s-10||a>g.s+g.len+10),l=!t.pipe&&t.inGap(a),h=t.pipe?68:c?l?36:31:60,f=t.pipe?17:l?-21:c?3:-14,u=h+o()*7;r(i,(g,x,m)=>[s*(u+g),t.slope(a)+f+m,-a+x],o)}}var Qr="#1d2c40",I2="#99aac2",Sc="#ffb11b",L2="#55ffe0",r1={front:"#8492a7",side:"#374963",top:"#e3ecf7"},nr=25;function wc(i,t,e){let{x:n,s,h:r}=Yi(t,e),{dx:o}=ml(t,e),a=1/Math.hypot(1,o);return(c,l=0)=>[n+c*a,i.slope(s)+r+l,-s+c*o*a]}function D2(i,t,e,n){let s=wc(e,n,0),r=Ot(n.color,Qr,.34),o=e.bank(n.mid),a=Vt.gap/2-(Vt.radius-o)/1.75-.04,[c,l,h]=ir(e),f=(g,x)=>[n.mid+U(g-n.mid,-a,a),o+e.slope(x)+.055,-x],u=(g,x)=>{let{x:m,h:p,s:y}=Yi(n,g),_=(p-o)/(l+e.slope(h));return f(m-c*_+x*.64,y+h*_)},d="#2f3966";for(let g=1;g<=nr;g++){let x=g/nr,m=(g-1)/nr,p=wc(e,n,x),y=m>=Ki,_=.43+.29*Math.cos((x-.5)*8+n.dir);i.finish("steel",s(-.34),s(.34),p(.34),p(-.34),y?Sc:Ot(Qr,"#abbaca",_),ti(g-1),ti(g));for(let v of[-1,1]){let M=v*.34,w=v*.44,T=v===1?I2:"#f4f7ff";i.quad(s(M),s(w,-.075),p(w,-.075),p(M),y?"#ffec8b":T),i.finish("paint",s(w,-.075),s(M,-.42),p(M,-.42),p(w,-.075),y?Sc:r,ti(g-1),ti(g))}if(g===1||g===nr){let v=g===1?s:p;i.quad(v(-.44),v(.44),v(.34,-.42),v(-.34,-.42),y?Sc:Qr)}t.band(u(m,-1),u(m,1),u(x,1),u(x,-1),d),s=p}for(let g of[.04,.28,.5,.72,.96]){if(n.dir<0&&g===.5)continue;let{x,s:m,h:p}=Yi(n,g),y=e.slope(m)+e.bank(x),_=e.slope(m)+p-.31;i.box(x,(_+y)*.5,-m,.28,_-y,.3,r1),i.box(x,y+.08,-m,.83,.34,.82,Qr);let v=(T,P)=>f(x-c*T,m+h*T+P*.28),M=(p-o)/(l+e.slope(h));t.band(v(0,-1),v(0,1),v(M,1),v(M,-1),d);let w=_-.24;i.quad([x-.3,w,-m+.18],[x+.3,w,-m+.18],[x+.39,_,-m+.18],[x-.39,_,-m+.18],r1.side)}}function o1(i,t,e,n,s){for(let r=0;r<i.pipes-1;r++){let o=new Ht,a=new Ht;for(let c=t/on;c<(t+e)/on;c++)for(let l of[-1,1])D2(o,a,i,pl(i,r,c,l));o.mesh(n.static,s),a.mesh(n.shade||n.static,s)}}function a1(i,t,e,n=!1){let s=n?"#ff52c6":L2,r=new Ht,o=wc(i,t,0);for(let a=1;a<=nr;a++){let c=wc(i,t,a/nr),l=!n&&(a-1)/nr>=Ki,h=l?Sc:s;r.finish("steel",o(-.33,.018),o(.33,.018),c(.33,.018),c(-.33,.018),l?"#ffb21b":n?"#cb1c98":"#1975a6",ti(a-1),ti(a));for(let f of[-1,1]){let u=f*.34,d=f*.47;r.quad(o(u,.028),o(d,.01),c(d,.01),c(u,.028),h),r.quad(o(d,.01),o(d,-.16),c(d,-.16),c(d,.01),l?"#fffdbc":s),r.quad(o(d,-.16),o(d,-.27),c(d,-.27),c(d,-.16),Qr)}if(a%2===0){let f=wc(i,t,(a-.5)/nr),u=l?Qr:"#f7ffff";r.tri(o(-.31,.051),o(.31,.051),f(0,.051),u)}o=c}if(n){let a=i.slope(t.s)+Yi(t,0).h;for(let c=0;c<2;c++){let l=(h,f)=>[t.x+h,a+2.42+c*.89+f,-t.s];for(let h of[-1,1])r.quad(l(0,0),l(h*1.18,.55),l(h*1.18,.96),l(0,.42),c?"#fff1fb":s)}}for(let[a,c]of n?[[0,s]]:[[0,s],[Ki,Sc]]){let{x:l,h,s:f}=Yi(t,a);for(let u of[-1,1]){let d=i.slope(f)+h,g=l+u*1.49;r.box(g,d+.35,-f,.18,1.65,.18,Qr),r.box(g,d+1.06,-f,.23,.99,.22,c),r.box(g,d+1.57,-f,.23,.12,.23,"#ffffff")}}return r.mesh(e)}var{radius:In,flat:Pn,rim:Ln,arc:fn}=Vt,Gi="#0c1b49",Ec="#3065db",k2="#c9edff",ap="#ffdd09",cp=(i,t)=>t>0?i.flags:i.second;function l1(){return Ze(1024,128,(i,t,e)=>{i.fillStyle="#0e1947",i.fillRect(0,0,t,e),i.font="italic 900 112px Race,sans-serif",i.textAlign="right",i.fillStyle="white",i.fillText("POWDER",535,103),i.textAlign="left",i.fillStyle=ap,i.fillText("RUSH",545,103);for(let n of[-1,1])for(let s=0;s<3;s++){let r=t*.5+n*(321+s*49);oi(i,s===0?ap:"#7eb8ff",[r-16,0,r+14,0,r-11,128,r-41,128])}})}function U2(i,t,e,n,s){let r=[0,4,Pn],o=t.colors?24:32;for(let c=1;c<=o;c++)r.push(Pn+(fn-Pn)*c/o);let a=r.map(c=>({...Ui(c),q:c}));for(let c of[-1,1]){let l=[...a];if(s.includes(c))for(let f of[2,6,12,25,45,72,130,240])l.push({x:Ln+f,h:t.bank(Ln+f),q:fn+f,angle:0});let h;for(let f=e;f<=e+n;f+=t.colors?10:5){let u=l.map(({x:d,h:g,q:x,angle:m})=>{let p=U((d-Ln-5)/20,0,1),y=p*(Math.cos(f*.14+x)*.57-.15),_=d>Ln?Ot(t.snow,t.shade,.17+.38*p):i1(t,c*d,g,c*m,f);return[[c*d,t.slope(f)+g+y,-f],_,[x*c/16,f/16]]});if(h)for(let d=1;d<u.length;d++)for(let g of[h[d-1],h[d],u[d],u[d],u[d-1],h[d-1]])i.vertex(...g);h=u}}}function N2(i,t,e,n,s){let r=cp(t,s),o=(c,l,h=.038)=>{let{x:f,h:u,angle:d}=Ui(c);return[s*(f-h*Math.sin(d)),t.slope(l)+u+h*Math.cos(d),-l]};function a(c,l,h,f=e,u=e+n){i.quad(o(c,f),o(c+l,f),o(c+l,u),o(c,u),h)}a(Pn-.14,.19,"#7ab5f3"),a(Pn+.22,.07,"#a6d0ff"),a(fn-1.05,.15,Ec),a(fn-.64,.63,r),a(fn-.68,.06,Gi),t.colors&&(a(fn-2.45,1.24,Ot(r,t.shade,.14)),a(fn-2.65,.21,Gi),a(Pn+.39,.14,r)),a(Vt.popLine-.28,.45,"#368fff"),a(Vt.popLine+.21,.13,"#f0fcff");for(let c=e;c<e+n;c+=20){let l=t.colors?2:1;for(let h=Pn;h<fn-.9;h+=l){let f=Math.min(fn-.9,h+l),d=h<=Pn+1||h>=fn-4?"#498af8":"#91c1ff";i.quad(o(h,c),o(h,c+.32),o(f,c+.32),o(f,c),Ot(d,t.shade,.36))}for(let h=0;h<5;h++){let f=c+h*4;a(fn-1.52,.46,Gi,f,f+.17),a(Pn-(h?.47:1.12),h?.3:.94,Ec,f,f+.16)}for(let h=0;h<3;h++){let f=Pn+13.3+h*2.32,u=Ot(h===2?r:Ec,t.shade,h===2?.12:.38),d=t.colors?3:8;for(let g=0;g<d;g++){let x=g/d,m=(g+1)/d,p=f-2.5*x,y=f-2.5*m;for(let _ of[-1,1]){let v=c+10+_*x*3.54,M=c+10+_*m*3.54;i.finish("paint",o(p,v,.062),o(y,M,.062),o(y+1.02,M,.062),o(p+1.02,v,.062),u)}}}if(!t.colors)for(let h=0;h<4;h++)a(.03,.15,"#87baf9",c+h*5,c+h*5+1.75)}}function F2(i,t,e,n,s,r){let o=cp(e,r),a=(c,l,h)=>[r*(Ln+c),e.slope(h)+In+l,-h];i.quad(a(0,.02,n),a(.7,.02,n),a(.7,.02,n+s),a(0,.02,n+s),o);for(let c=n;c<n+s;c+=10){let h=r>0?c+10:c,f=r>0?c:c+10;if(i.quad(a(4.45,-.09,h),a(4.45,-.09,f),a(4.45,1.29,f),a(4.45,1.29,h),Gi),i.quad(a(4.4,1.29,h),a(4.4,1.29,f),a(4.4,1.29+.12,f),a(4.4,1.29+.12,h),o),c/10%2===0)t.panel(a(4.4,.09,h),a(4.4,.09,f),a(4.4,1.24,f),a(4.4,1.24,h));else for(let u=0;u<7;u++){let d=c+u*1.36+.24;i.quad(a(4.39,.12,d),a(4.39,.12,d+.6),a(4.39,1.18,d+1.2),a(4.39,1.18,d+.6),u===3?ap:o)}if(i.pipe(a(4.36,0,c),a(4.36,1.41,c),.081,Gi,4),c/10%4===0){i.pipe(a(4.95,-.1,c),a(4.95,7.42,c),.062,Gi,4);let d=(g,x)=>a(4.95+g*.67,x,c+g*.81);i.quad(d(0,1.7),d(1.48,2.3),d(1.48,7.4),d(0,7.4),o);for(let g=0;g<3;g++){let x=g*.68+2.42;i.quad(d(.038,x),d(1.45,x+.69),d(1.45,x+.97),d(.038,x+.28),k2)}}}}function h1(){let i=Ze(256,160,e=>{let n=(s,r,o,a)=>{let c=e.createRadialGradient(s,r,0,s,r,o);c.addColorStop(0,a),c.addColorStop(.32,"#a2ceff84"),c.addColorStop(1,"#6294ff00"),e.fillStyle=c,e.fillRect(s-o,r-o,o*2,o*2)};e.globalCompositeOperation="lighter",n(104,80,78,"#c1e8ffa0"),n(152,80,78,"#c1e8ffa0");for(let s=-2;s<=2;s++)for(let r=-1;r<=1;r++){let o=128+s*20,a=80+r*18;n(o,a,15,"#fff"),e.fillStyle="#fffce8",e.beginPath(),e.arc(o,a,6.8,0,Math.PI*2),e.fill()}}),t=new ce({map:i,transparent:!0,depthWrite:!1,fog:!1,side:he,blending:wn});return t.forceSinglePass=!0,t.userData.lamp=!0,t}function B2(i,t,e,n){let s=n*(Ln+10.7),r=t.slope(e)+In,o=13.8,a=(h,f,u=0)=>[s+h,r+f,-e+u];i.pipe(a(0,-.9),a(0,o),.145,Gi,6),i.pipe(a(0,-.1),a(0,2.15),.43,cp(t,n),6);for(let h of[-1,1])i.pipe(a(0,o-2.5),a(-.29*n,o,h*1.65),.072,Gi,5);let c=(h,f,u=0)=>a(h*.48-n*(u*.88+f*.22),o+.97*f-u*.25,n*h*.88+f*.12+u*.48);i.quad(c(-2.29,-1.32),c(2.29,-1.32),c(2.29,1.32),c(-2.29,1.32),Gi);let l=(h,f)=>c(h*5.57,f*3.48,.11);(i.lamps??(i.lamps=new Ht)).panel(l(-1,-1),l(1,-1),l(1,1),l(-1,1))}function O2(i,t,e,n,s){let r=(a,c,l)=>[n*(Ln+a),t.slope(e+l)+In+c,-e-l],o=i.crowd??(i.crowd=new Ht);for(let a=0;a<4;a++){let c=5.4+a*1.42,l=.75*a;i.finish("concrete",r(c,-.34,0),r(c,-.34,25),r(c,l+.54,25),r(c,l+.54,0),"#637496"),i.quad(r(c,l+.54,0),r(c+1.43,l+.54,0),r(c+1.43,l+.54,25),r(c,l+.54,25),"#90a2b6");let h=s()*.65;for(let f=0;f<4;f++){let u=f*6.06+h,d=u+5.78,g=(a+f)%2?.08:.546,x=g+.381,m=s()<.5?.003:.997,p=1-m,y=c+.26+s()*.25,_=l+1.97+s()*.097,v=Ot("#93aaf2","#fff1eb",.25+s()*.61);o.panel(r(y,l+.51,u),r(y,l+.51,d),r(y,_,d),r(y,_,u),v,[m,g],[p,g],[p,x],[m,x])}}}function z2(i,t,e,n,s,r){let o=(c,l,h)=>[s*c,t.slope(l)+In+h,-l];for(let c of[0,1]){let l=86+c*46,h=f=>{let u=f*.066+c*4+s,d=-6+c*6+Math.sin(u*.58)*3+Math.sin(u*1.31)*4.3+Math.sin(u*3.4)*1.76;return o(l+6*Math.sin(u),f,d)};for(let f=e;f<e+n;f+=5){let u=h(f),d=h(f+5),g=u[1]<d[1],x=o(l-24,f,-12-c*10),m=o(l-24,f+5,-12-c*10),p=g?.23:.09,y=.11+r()*.3,_=(w,T,P)=>w.map((b,S)=>b+(T[S]-b)*P),v=_(u,x,y),M=_(d,m,p);i.quad(x,v,M,m,g?"#6080b1":"#36548b"),i.quad(u,d,M,v,g?"#cfdefb":"#83a4db")}}let a=i.forest??(i.forest=new Ht);for(let c=0;c<n*45/80;c++){let l=65+r()*15,h=e+n*r(),f=t.bank(l)-In-1.62,u=6+r()*9+Math.cos(h*.19)*2,d=u*(.21+r()*.08),g=r()>.5?.002:.502,x=g+.496,m=Ot("#455384","#bbd2ff",r()*.8),p=(y,_)=>o(l+y*d*.54,h+y*d,f+u*_);a.panel(p(-1,0),p(1,0),p(1,1),p(-1,1),m,[g,0],[x,0],[x,1],[g,1])}}function H2(i,t,e,n,s,r){let o=(f,u,d=0)=>[r*(Ln+f),e.slope(u)+e.bank(r*(Ln+f))+d,-u],a=Ot(e.flags,Gi,.08),c=5.5/1.75,l=(f,u,d,g=0)=>i.quad(o(f,n,g),o(u,n,g),o(u,n+s,g),o(f,n+s,g),d);l(0,.26,a),l(.32,.56,"#d5e4f4",.045),l(c,c+.38,Gi);let h=Ot(e.shade,"#9daec4",.63);for(let f=n;f<n+s;f+=10){let u=c+.38,d=10,g=r===1?"#9fa8bb":"#8995ae";i.finish("concrete",o(c,f),o(c,f+10),o(.26,f+10),o(.26,f),g),t.panel(o(u,f),o(d,f),o(d,f+10),o(u,f+10),h,[u*r/16,f/16],[d*r/16,f/16],[d*r/16,(f+10)/16],[u*r/16,(f+10)/16]),i.quad(o(.56,f,.055),o(.56,f+.14,.055),o(c,f+.14,.055),o(c,f,.055),"#34455d"),i.quad(o(.59,f,.06),o(.59,f+2.7,.06),o(.79,f+2.7,.06),o(.79,f,.06),a)}l(9.86,10,"#849ab5",.024)}var lp=i=>i.colors.map((t,e)=>V2(e+1,t));function V2(i,t){let e=Ze(512,384,(n,s,r)=>{n.fillStyle=Gi,oi(n,Gi,[52,0,510,0,460,384,2,384]),oi(n,t,[64,13,495,13,448,370,17,370]);for(let o=0;o<4;o++){let a=44+o*40;oi(n,Gi,[a,370,a+13,370,a+63,309,a+50,309])}n.fillStyle="#fff",n.font="italic 900 363px Race,sans-serif",n.textAlign="center",n.fillText(String(i).padStart(2,"0"),261,285);for(let o=0;o<3;o++){let a=248+o*52;oi(n,"#ffec6b",[a,349,a+24,349,a+56,303,a+32,303])}});return new ce({map:e,side:he,alphaTest:.42})}function G2(i,t,e,n,s,r,o){let a=new Ht,c=(h,f,u=.042)=>[h,i.slope(f)+u,-f],l=(h,f,u,d,g)=>r.quad(c(h,u),c(h+f,u),c(h+f,d),c(h,d),g);for(let h=t;h<t+e;h+=40){a.panel(c(-3.32,h+12),c(3.32,h+12),c(3.32,h+20),c(-3.32,h+20));for(let f of[-1,1]){l(f*4.67,.17,h+4,h+28,i.flags),l(f*4.99,.07,h+8,h+24,Ec),l(f*1.4,.19,h+26,h+36,i.flags);for(let p=0;p<3;p++)l(f*5.48,.33,h+10+p*4,h+11+p*4,Ec);let u=(p,y)=>{let{x:_,h:v,angle:M}=Ui(p);return[f*(_-.068*Math.sin(M)),i.slope(y)+v+.068*Math.cos(M),-y]},d=h+15,g=f>0?d+4:d,x=g-f*4,m=fn-8.17;for(let p=0;p<5;p++){let y=p/5,_=(p+1)/5,v=m+4*y,M=m+4*_;a.panel(u(v,g),u(v,x),u(M,x),u(M,g),"#fff",[0,y],[1,y],[1,_],[0,_])}}}o.lanes??(o.lanes=lp(i)),a.mesh(o.lanes[n],s)}function c1(i,t,e,n,s,r,o,a,c){let l=new Ht,h=new Ht,f=new Ht,u=t*n,d=Ae(i.seed+t*6793);U2(h,i,u,n,a),i.colors&&G2(i,u,n,o,c,l,e);for(let g of[-1,1]){if(N2(l,i,u,n,g),!a.includes(g)){H2(l,h,i,u,n,g);continue}F2(l,f,i,u,n,g),z2(l,i,u,n,g,Ae(i.seed+t*413+g*13)),Cu(l,i,u,n,g);let x=g===1?0:13;for(let p=7;p<n;p+=40)B2(l,i,u+p+x,g);let m=n<80;(t+g)%3!==0?O2(l,i,u+(m?6:14+x),g,d):r(l,i,g*45,u+(m?21:29+x),g);for(let p=0;p<n*18/80;p++){let y=u+n*d(),_=g*(43+d()*24);s(l,i,d,_,y,6+d()*13,!1)}}h.mesh(e.piste,c),l.mesh(e.static,c),l.forest?.mesh(e.pines,c),l.crowd?.mesh(e.crowd||e.pines,c),l.lamps?.mesh(e.lamps||e.static,c),f.p.length&&f.mesh(e.banner,c)}function u1(i,t,e,n,s,r){let o=new fi;if(i.pipes===1)return c1(i,t,e,n,s,r,0,[-1,1],o),o;i.centers.forEach((c,l)=>{let h=new fi;h.position.x=c,o.add(h);let f=l===0?[-1]:l===i.pipes-1?[1]:[],u=g=>i.bank(c+g),d={...i,bank:u,floor:(g,x)=>i.slope(x)+u(g),flags:i.colors[l],second:i.colors[l]};c1(d,t,e,n,s,r,l,f,h)}),o1(i,t*n,n,e,o);let a=[];for(let c of o.children)for(let l of c.isGroup?c.children:[c]){let h=l.geometry.attributes.position.array,f=1/0,u=-1/0,d=-1/0;for(let x=0;x<h.length;x+=3)f=Math.min(f,h[x]),u=Math.max(u,h[x]),d=Math.max(d,h[x+1]-i.slope(-h[x+2]));let g=c.position.x;a.push({node:l,left:f+g,right:u+g,top:d})}return o.userData.pipeBatches={batches:a,from:t*n,to:(t+1)*n,slope:i.slope,spacing:i.spacing,half:i.half},o}function f1(i,t){let e;for(let n of i.values()){let s=n.userData.pipeBatches;if(!s)continue;let r=n.position.z-t.z;if(r>=s.from&&r<s.to){e=n.userData.source;break}}for(let n of i.values()){let s=n.userData.pipeBatches;if(!s)continue;let{batches:r,slope:o,spacing:a,half:c}=s,l=t.x-n.position.x,h=t.y-n.position.y-o(n.position.z-t.z),f=a*Math.round(l/a),u=f-Ln,d=f+Ln,g=Math.max(0,Math.abs(l-f)-Pn),x=e!==void 0&&n.userData.source===e&&Math.abs(l)<c&&h<In-.2&&g*g+(In-h)**2<In*In;for(let{node:m,left:p,right:y,top:_}of r)m.visible=!x||(p<d||(_-h)*(d-l)>=(In-h-.12)*(p-l))&&(y>u||(_-h)*(l-u)>=(In-h-.12)*(l-y))}}var Tc="#12224b",hp="#faffff",d1="#16e6fb",p1="#ffdf11";function m1(){return Ze(1024,384,(i,t)=>{for(let[e,n]of["PIPE CITY","MEGA PARK"].entries()){i.save(),i.translate(0,192*e),i.fillStyle=Tc,i.fillRect(0,0,t,192),i.font="italic 900 152px Race,sans-serif",i.textAlign="center",i.fillStyle=hp,i.fillText(n,t/2,148,631);for(let s of[-1,1]){i.save(),i.translate(s<0?0:t,0),i.scale(-s,1);for(let r=0;r<3;r++){let o=r*48;oi(i,r===2?p1:e?"#ff4081":d1,[o,0,o+32,0,o+70,96,o+32,192,o,192,o+38,96])}i.restore()}i.restore()}})}function g1(i,t,e,n,s,r){let o=s>0,a=o?0:n.tail.x,c=o?2:n.tail.lane,l=n.colors[c],{arc:h,flat:f,rim:u}=Vt,d=(v,M,w=0)=>[v,n.floor(v,M)+w,-M],g=[0,4,f];for(let v=1;v<=24;v++)g.push(Ui(f+(h-f)*v/24).x);let x=[];for(let v of n.centers)for(let M of[-1,1]){let T=v*M===n.centers.at(-1)?[2,6,12,25,45,72,130]:[.26,5.5/1.75,6,10];for(let P of[...g,...T.map(b=>b+u)]){let b=v-a+M*P,S=P>u?.41:.32+U((P-f)/Vt.radius,0,1)*(M<0?.5:-.16);x.push({x:b,face:S})}}x.sort((v,M)=>v.x-M.x);let m;for(let v=s;v<=s+r;v+=4){let M=n.blend(v),w=[];for(let{x:T,face:P}of x){let b=U(T,-32,32),S=Lt(b,T,M),A=b===T?n.bank(T,v):Lt(n.bank(b,o?s:s+r),n.city.bank(T+a),M),C=.045*Math.cos(v*.24+S*.34)+.04*Math.sin(v*.11-S*.16),L=Lt(.19+U((Math.abs(T)-12)/6,0,1)*(T>0?.55:.09),P,M);w.push([[S,n.slope(v)+A,-v],Ot(n.snow,n.shade,U(L+C,0,1)),[T/16,v/16]])}if(m)for(let T=1;T<w.length;T++)for(let P of[m[T-1],m[T],w[T],w[T],w[T-1],m[T-1]])t.vertex(...P);m=w}for(let v of[-1,1]){for(let M=0;M<r;M+=4){let w=s+M,T=(b,S,A=.095)=>d(v*(Lt(15.6,7.86,n.blend(w+b))+S),w+b,A);i.quad(T(0,0),T(0,.33),T(4,.33),T(4,0),l),i.quad(T(0,.51),T(0,.63),T(4,.63),T(4,.51),Tc),M%12===0&&i.quad(T(0,-.45),T(0,-1),T(3,-1),T(3,-.45),d1);let P=(b,S)=>{let{x:A,angle:C}=Ui(S);return d(v*(A-.09*Math.sin(C)),w+b,.1)};for(let[b,S,A]of[[h-2.7,1.42,l],[h-.64,.63,Tc],[Vt.popLine-.25,.39,"#428aff"]])i.quad(P(0,b),P(0,b+S),P(4,b+S),P(4,b),A)}for(let M=0;M<4;M++){let w=s+11+18*M,T=v*20.8,P=n.floor(T,w),b=(C,L,N=0)=>[T+v*C,P+L,-w+N],S=C=>C*.115,A=1.64;i.pipe(b(0,-1),b(S(9),9),.117,Tc,5),i.quad(b(S(1),1),b(S(1)+A,1.4),b(S(9)+A,9.4),b(S(9),9),Tc);for(let C=0;C<5;C++){let L=2.05+1.26*C;i.quad(b(S(L),L,.034),b(S(L)+A,L+.4,.034),b(S(L)+A,L+1.08,.034),b(S(L),L+.68,.034),C===4?p1:C%2?hp:l)}}for(let M=0;M<3;M++){let w=s+54+M*6,T=(P,b)=>d(v*P,w+b,.065);i.quad(T(.12,1.62),T(3.4,0),T(3.4,1.04),T(.12,2.68),M===2?l:"#2680ed")}}let p=s+31,y=p+12,_=o?.5:0;e.panel(d(-6.1,p,.072),d(6.1,p,.072),d(6.1,y,.072),d(-6.1,y,.072),hp,[0,_],[1,_],[1,_+.5],[0,_+.5])}var Pu=class{constructor(t){this.m=t,this.ready=new Map,this.pending=new Map,this.prefetched=0;let e=Ze(32,32,o=>{let a=o.createRadialGradient(16,16,2,16,16,16);a.addColorStop(0,"white"),a.addColorStop(.5,"#ffffffbc"),a.addColorStop(1,"#fff0"),o.fillStyle=a,o.fillRect(0,0,32,32)}),n=new ce({map:e,transparent:!0,depthWrite:!1,fog:!1}),s=this.flakes=new yi(new wi(1,1),n,320);s.frustumCulled=!1,s.renderOrder=3,s.visible=!1,t.scene.add(s),this.particle=new Re;let r=Ae(43415);this.seeds=Array.from({length:320},()=>[r(),r(),r(),r()])}prepare(t,e){this.load=e,this.region=t.region,this.reflection=this.m.sky,this.ready.set(t.region.sky,this.m.sky),this.prefetched=0,this.surface(t.region.sky),this.m.scene.fog.far=t.region.sky==="whiteout"?130:232}surface(t){let e=t==="icefalls"?"glaze":t==="caldera"?"magma":null;if(!e||this.m.mixed[e].map)return;if(this.pending.has(e))return this.pending.get(e);let n=this.load(e).then(s=>{let r=this.m.mixed[e];s.anisotropy=2,r.map=s,r.color.set(16777215),r.needsUpdate=!0}).catch(()=>{}).finally(()=>this.pending.delete(e));return this.pending.set(e,n),n}warm(t,e=0){this.prefetched=t;let n=Kc(t+1+e).sky,s=this.surface(n);if(this.ready.has(n))return s;if(this.pending.has(n))return Promise.all([s,this.pending.get(n)]);let r=(this.m.backgrounds.get(n)||this.load(n)).then(o=>{this.ready.set(n,o)}).catch(()=>{}).finally(()=>this.pending.delete(n));return this.pending.set(n,r),Promise.all([s,r])}blend(t,e,n){let s=Math.round(n*30);if(s<=0)return t;if(s>=30)return e;if(!this.mix){let r=document.createElement("canvas");r.width=768,r.height=512,this.mix=new Lr(r),this.mix.colorSpace=Xe,this.mix.generateMipmaps=!1,this.mix.minFilter=Ri}if(this.frame!==s||this.to!==e||this.from!==t){let r=this.mix.image.getContext("2d");r.globalAlpha=1,r.drawImage(t.image,0,0,768,512),r.globalAlpha=_t(s/30),r.drawImage(e.image,0,0,768,512),this.mix.needsUpdate=!0,this.from=t,this.to=e,this.frame=s}return this.mix}update(t){let e=this.m,{course:n}=t;this.prefetched!==n.lap&&t.s>32&&this.warm(n.lap,n.startRegion);let s=n.region.sky,r=n.tail?.city,o=this.ready.get(r?.region.sky),a=this.ready.get(s),c=r?U((t.s+27)/36,0,1):1,l=c<.5?r:n;this.region!==l.region&&(this.region=l.region,e.scene.fog.color.set(l.fog),e.scene.fog.far=l.region.sky==="whiteout"?130:232,Ru(e,l));let h=this.ready.get(l.region.sky);h&&this.reflection!==h&&(this.reflection=h,e.rider.reflect(h));let f=a&&o&&c<1?this.blend(o,a,c):a||o;f&&e.sky!==f&&(f.repeat.copy(e.sky.repeat),f.offset.copy(e.sky.offset),f.updateMatrix(),e.sky=e.scene.background=e.skyMap.value=f,e.skyUV.value=f.matrix),this.flurry(t,this.region.sky)}flurry(t,e){let{m:n,flakes:s,particle:r}=this,o=t.grind?.progress,a=t.rail?.secret==="slide"&&o>.21&&o<.84,c=e==="whiteout"||a,l=e==="caldera"&&!a,h=c?320:l?76:e==="moonwood"?64:e==="icefalls"?42:0,f=t.rail?.secret==="ice"&&o>.27&&o<.8;if(s.visible=!!h&&!f&&!n.settings.lowMotion,!s.visible)return;let u=n.camera,d=t.time;s.material.color.set(l?"#ff9f32":"#efffff");let g=a?Math.sin(Math.PI*(o-.21)/.63):1;s.material.opacity=(c?.81:l?.9:.68)*g,s.count=h;for(let x=0;x<h;x++){let[m,p,y,_]=this.seeds[x],v=2+((y+12-d*(c?.36:.21))%1+1)%1*29,M=a&&x<44,w=M?t.rail.hand*v*(.74+m*1.19-.26*g+.13*Math.sin(d*4+p*12)):((m+d*(c?.26:.026)*(1+_))%1-.5)*v*3.05,T=M?v*(p*.68-.48+.2*Math.sin(d*3+_*12)):(((p+12-d*(l?-.2:.13)*(1+_))%1+1)%1-.5)*v*1.49;r.position.set(w,T,-v).applyQuaternion(u.quaternion).add(u.position),r.quaternion.copy(u.quaternion),r.rotateZ(c?1.02:.04);let P=M?v*(.39+_*.33):Math.min(.019*v,.042+_*.064);r.scale.set(P,P*(M?1:c?2:1.16),1),r.updateMatrix(),s.setMatrixAt(x,r.matrix)}s.instanceMatrix.needsUpdate=!0}};var ra=112,Ac=64,Ss=new F,sr=new F,Iu=new F,Rc=new F,Lu=new F,up=new F,W2=new de,Du=class{constructor(t){this.bytes=new Uint8Array(ra*Ac*4).fill(255);let e=new No(this.bytes,ra,Ac);e.minFilter=e.magFilter=Ri,e.needsUpdate=!0;let n=new wi(1,1,7,4);this.indices=n.index.array,this.grid=n.attributes;let s=n.toNonIndexed();s.attributes.position.setUsage(vs),this.mesh=new Ce(s,new ce({map:e,transparent:!0,depthWrite:!1,color:"#24447b",side:he})),this.mesh.material.forceSinglePass=!0,this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.joints=Array.from({length:19},()=>new F),t.add(this.mesh)}stroke(t,e,n,s=1){let r=this.bytes,o=(e.x-t.x)/s,a=e.y-t.y,c=1/(o*o+a*a||1),l=.94+Math.min(3.4,.46*(t.z+e.z)),h=n+l,f=Math.max(0,Math.floor(Math.min(t.x,e.x)-h*s)),u=Math.min(ra,Math.ceil(Math.max(t.x,e.x)+h*s)),d=Math.max(0,Math.floor(Math.min(t.y,e.y)-h)),g=Math.min(Ac,Math.ceil(Math.max(t.y,e.y)+h));for(let x=d;x<g;x++)for(let m=f,p=(x*ra+f)*4+3;m<u;m++,p+=4){let y=(m-t.x)/s,_=x-t.y,v=U((y*o+_*a)*c,0,1),M=(y-v*o)**2+(_-v*a)**2;if(M>=h*h)continue;let w=Math.min(1,(h-Math.sqrt(M))/(2*l));r[p]=Math.max(r[p],255*w*w*(3-2*w))}}update(t,e,n,s){let{mesh:r,joints:o}=this;if(r.visible=!1,!n.visible)return;Ss.set(0,0,1).applyQuaternion(n.quaternion);let a=Lu.copy(s.position).normalize(),c=Ss.dot(a);if(c<.25)return;let l=t.course;Rc.set(l.center(t.s)+t.x,n.position.y,-t.s),(t.pipe||t.fall)&&Rc.copy(n.position);let h=Math.max(0,Lu.subVectors(e.root.position,Rc).dot(Ss));if(h>=4.8)return;sr.copy(s.position).normalize().negate().addScaledVector(Ss,c);let f=sr.length()/c;if(f<.001)return;sr.normalize(),Iu.crossVectors(Ss,sr);let u=3.5+1.92*f,d=(h+.84)*f,g=ra/u,x=Ac/3.42;up.copy(Rc).addScaledVector(sr,d),r.position.copy(up),r.quaternion.setFromRotationMatrix(W2.makeBasis(sr,Iu,Ss));let{position:m,uv:p}=this.grid;for(let b=0;b<m.count;b++){let S=(p.getX(b)-.5)*u,A=(p.getY(b)-.5)*3.42,C=Lu.copy(up).addScaledVector(sr,S).addScaledVector(Iu,A),L=0;if(t.pipe){let N=Math.max(0,Math.abs(C.x-l.centers[t.pipe.lane])-Vt.flat);L=Math.hypot(N,Vt.radius+l.slope(-C.z)-C.y)-Vt.radius+.068}else if(Ss.y>.55){let N=_s(l,t.first,C.x,C.z);if(!Number.isFinite(N))return;L=(N+.069-C.y)*Ss.y}m.setXYZ(b,S,A,U(L,-.29,.55))}let y=r.geometry.attributes.position;for(let b=0;b<this.indices.length;b++)y.copyAt(b,m,this.indices[b]);y.needsUpdate=!0;for(let b=3;b<this.bytes.length;b+=4)this.bytes[b]=0;e.root.updateWorldMatrix(!0,!0);let _=0,v=(b,S=0,A=0,C=0)=>{let L=Lu.set(S,A,C).applyMatrix4(b.matrixWorld).sub(Rc),N=Math.max(0,L.dot(Ss));return o[_++].set((L.dot(sr)+N*f-d)*g+ra/2-.5,L.dot(Iu)*x+Ac/2-.5,N)},M=(b,S,A)=>this.stroke(b,S,A*x,g/x),w=v(e.head,0,.16,.02),T=v(e.body),P=v(e.body,0,.32);this.stroke(w,w,.168*x,g/x/c),M(P,w,.115),M(P,T,.213);for(let b of e.limbs){let S=v(b.upper),A=v(b.lower),C=v(b.calf),L=v(b.boot);M(P,S,.131),M(S,A,.111),M(A,v(b.glove,0,.11),.094);let N=v(b.top);M(T,N,.126),M(N,C,.139),M(C,L,.122),M(L,v(b.boot,0,-.079,.14),.106)}t.fall?.loose||M(v(e.deck,-.8,.064),v(e.deck,.8,.064),.147),r.material.map.needsUpdate=!0,r.material.opacity=(l.index===2?.34:.52)*Math.min(1,(c-.25)*5)*U(1-h/4.8,0,1),r.material.color.set(l.index===1||l.megaPark?"#362f66":l.pipe?"#142e6f":"#234875"),r.visible=!0}};var ku="#12315b",Uu="#f6ffff",q2="#ffb400",X2="#13fff6",Nu=(i,t,e)=>[i,fe*t+e,-t],Zn=(i,t,e)=>Nu(i.x+t,i.s,i.h+e),x1=i=>1-Math.abs(i%2-1);function Cc(i,t,e,n,s,r,o=0){let a=Math.sign(s),c;for(let l=0;l<=6;l++){let h=l*Math.PI/3,f=(d,g)=>Nu(t+Math.sin(h)*r*d+o*g,e+Math.cos(h)*r*d,n+s*g),u=[f(1,0),f(.83,.58),f(.26,.93)];if(c){let d=["","#106fa2","#d3fcff","#65ddea","#317bbc","#98ecff","#137daa"][l];for(let g=0;g<2;g++)i.quad(c[g],u[g],u[g+1],c[g+1],Ot(d,Uu,a>0?.16:.04));i.tri(c[2],u[2],f(0,1),a>0?"#dfffff":d)}c=u}}function $2(i,t,e,n){let{path:s}=e;for(let r=0;r<160;r+=2){let o=s[r],a=s[r+2];for(let c=-9;c<9;c++){let l=function(_,v){let M=_.x+v*4.28,w=U(_.at/21,0,1),T=Math.min(1,Math.abs(v)/3),P=T*(.69*Math.sin(v*1.66)+.33*Math.sin(_.s*.35+v)+.41*Math.sin(_.s*.18-v)),b=Math.max(0,Math.abs(v)-3),S=w*(P+b*(1.52+.8*Math.sin(v*3.32+_.s*.065))-.56),A=2.2*T*Math.sin(v*2.57)*Math.sin((_.s-e.s)/e.len*Math.PI)**2;return[[M,fe*_.s+_.h+S,-_.s+A],[x1((9+v)/4.5),x1(_.at/41)]]},[h,f]=l(o,c),[u,d]=l(o,c+1),[g,x]=l(a,c+1),[m,p]=l(a,c),y=U(.06+Math.abs(c+.5)*.045+Math.sin(c*1.5)*.11,0,1);if(t.panel(h,u,g,m,Ot("#f4ffff","#4095ca",y),f,d,x,p),r===158){let _=v=>[v[0],fe*a.s+a.h-6.8,v[2]+.24];t.panel(m,g,_(g),_(m),"#68c8f2",p,x,[x[0],.68],[p[0],.68])}}}for(let r of[-1,1]){for(let a=0;a<40;a++){let c=s[69+Math.round(n()*10)],l=r*(4+a*.76),h=c.h-.4+Math.abs(l)*.18;Cc(i,c.x+l,c.s+1.2,h,-(5+n()*22),.27+n()*.81,r*.45)}for(let a=0;a<29;a++){let c=s[37+Math.floor(n()*122)],l=r*(13.75+n()*17),h=8+n()*25;Cc(i,c.x+l,c.s,c.h-4,h,1.28+n()*3,r*n()*3)}let o=s.at(-1);for(let a=0;a<33;a++)Cc(i,o.x+r*(a+n())*1.16,o.s+.36,o.h-3.7,-(16+n()*34),.92+n(),r*1.4)}}function y1(i,t,e){let{path:n}=t,s=9;for(let r=e?90:47;r<=(e?141:159);r+=2){let o=n[r],a=n[Math.min(r+2,160)],c=(l,h)=>{let f=(h/s-.5)*Math.PI*2,u=e?1.05:1.35,d=u*(1+.05*Math.sin(h*45+l.s*.22));return Zn(l,Math.sin(f)*d,Math.cos(f)*d-u-.11)};for(let l=0;l<s;l++){let h=l===4?"#c7e7ff":l===3?"#975349":l===5?"#c97751":l%2?"#512942":"#743546";i.finish("timber",c(o,l),c(o,l+1),c(a,l+1),c(a,l),h,ti(r/2),ti(r/2+1))}if(r===90&&e)for(let l=0;l<s;l++)i.tri(c(o,l),c(o,l+1),Zn(o,0,-1.16),l%2?"#f6aa5b":"#e4893a");if(!e&&r%12===1){let l=r%24===1?1:-1,h=Zn(o,l*3.4,.56);i.pipe(Zn(o,0,-1.37),h,.41,"#673543",6,.26),i.pipe(h,Zn(o,l*3.4,1.05),.27,"#ffb452",6,.24)}}}function v1(i,t,e,n,s){let{path:r}=e,o=n?1:.82;for(let a=s?90:0;a<(s?142:160);a++){let c=r[a],l=r[a+1],h=a>=rn*160,f=h?q2:n?"#077fb1":s?"#ff56b4":X2,u=x=>o+(18.7-o)*af(x.at),d=(x,m,p=0)=>Zn(x,m*u(x),p),g=(x,m,p,y,_)=>i.quad(d(c,x,p),d(c,m,y),d(l,m,y),d(l,x,p),_);if(a<49){let x=(m,p)=>[(p*u(m)+19)/16,m.s/16];t.panel(d(c,-1),d(c,1),d(l,1),d(l,-1),n?"#b1efff":"#bbe7fe",x(c,-1),x(c,1),x(l,1),x(l,-1))}else i.finish(n?"steel":"timber",d(c,-1),d(c,1),d(l,1),d(l,-1),h?"#ffe080":n?"#c5fcff":"#ecaa78",ti(a),ti(a+1));for(let x of[-1,1])if(g(x*.78,x,.021,.021,f),g(x,x,.02,-.1,a%8<2?ku:Uu),g(x,x,-.1,-.44,n?"#0790c2":"#713842"),a%5===0&&(a<48||h||s)){let m=(p,y)=>d(r[a+p],y*x,.043);i.quad(m(0,.67),m(1,.67),m(2,0),m(1,0),h?ku:n?"#068ed1":"#055b84")}g(-1,1,-.44,-.44,ku)}}function _1(i,t,e,n,s){let r=e.runIn.jump.id==="falls",o=Ae(6671+e.s);if(r){let a=new Ht;$2(i,a,e,o),a.mesh(n.glaze||n.static,s)}else{y1(i,e,!1),y1(i,e.high,!0),v1(i,t,e.high,!1,!0);let a=e.high.path[91];for(let c of[-1,1]){let l=Zn(a,c*1.61,-1.5),h=Zn(a,c*1.61,-.24);i.pipe(l,h,.12,ku,5),i.pipe(h,Zn(a,c*1.61,.48),.2,"#ff4cab",5)}for(let c=Math.ceil(cf*160);c<90;c+=3){let l=e.high.path[c];i.ball(...Zn(l,0,.37),.18,.19,.19,"#ffdc4d",5,3)}}v1(i,t,e,r,!1)}function b1(i,t,e,n){let{gate:s,eye:r}=e;for(let o of[-1,1]){for(let a=0;a<25;a++){let c=s+(a-12)*4.2,l=o*(25+n()*7),h=32+n()*35,f=(d,g)=>Nu(l+o*d,c+d,h+g),u=d=>Nu(l+o*(d-5),c+d,-46);t.panel(u(-3),u(4),f(4,-4),f(-3,0),a%2?"#abefff":Uu),i.tri(f(-3,0),f(4,-4),f(9,-9),Uu),Cc(i,l-o*3,c,h-2,-7-n()*31,.5+n())}for(let a=0;a<6;a++)Cc(i,o*(12.2+a*2.63),s+1+n()*4,-36,r+48+n()*17,3.6,o*.18)}}var Pc=(i,t,e)=>[i,fe*t+e,-t];function oa(i,t,e,n,s,r,o){let c=(l,h)=>{let f=l*be/7,d=(1+.13*Math.sin(l*3+t))*[1,.85,.51,.33][h],g=[-14,-5,r*.79,r][h];return Pc(t+n*(d*Math.cos(f)+h*.045),e+s*d*Math.sin(f),g+Math.sin(t+l*5)*.12*(r+6))};for(let l=0;l<7;l++){let h=(l+1)%7,f=(1+Math.cos((l+.5)*be/7))*.5,u=Ot("#1a1121","#512236",f);for(let d=0;d<3;d++){let g=c(l,d),x=c(h,d),m=c(h,d+1),p=c(l,d+1);i.tri(g,x,p,d===0?"#fd4311":u),i.tri(x,m,p,d===0?"#8f211e":Ot(u,"#9e4c4b",o()*.2))}i.tri(c(l,3),c(h,3),Pc(t+.12*n,e,r+.18),"#49293e")}}function Fu(i,t,e,n,s){for(let r=0;r<3;r++){let o=n*(1-r*.26),a=(c,l)=>{let h=c*be/7+r+l*.28,f=s*(1-.126*l)*(1+.11*Math.sin(c*1.4+l*2.32)),u=l/7,d=Math.sign(t)*(r*(1+u*3)+u*1.35);return Pc(t+d+f*Math.cos(h),e+f*Math.sin(h)+r*2*u,-11+o*u*(1+.11*Math.sin(c*1.7)*u))};for(let c=0;c<7;c++)for(let l=0;l<7;l++){let h=a(l,c),f=a(l+1,c),u=a(l+1,c+1),d=a(l,c+1),g=c/9,x=(c+1)/9,m=l/10;i.panel(h,f,u,d,(l+r)%4?"#ffedaf":"#ffb24d",[g,m],[g,m+.1],[x,m+.1],[x,m])}}}function M1(i,t,e,n,s){let r=new Ht,o=new Ht,{s:a,width:c,gate:l,eye:h,lastRing:f}=t,u=(b,S)=>{let A=(b-14)*8,C=S/26,L=a+c*C+Math.sin(C*Math.PI)*(6*Math.sin(A*.08)+A*.09),N=-9+Math.sin(A*.13+L*.19)*.83+Math.cos(S*2.15)*.6;return Pc(A,L,N)},d=(b,S)=>[.1+.8*b/28,S/26];for(let b=0;b<28;b++)for(let S=0;S<26;S++){let A=S===0||S===25?"#ff944a":"#ffffff";r.panel(u(b,S),u(b+1,S),u(b+1,S+1),u(b,S+1),A,d(b,S),d(b+1,S),d(b+1,S+1),d(b,S+1))}for(let b of[-1,1]){for(let A=0;A<13;A++){let C=a+(A+.5)*c/13;oa(i,b*(29+s()*8),C,6+s()*10,9,13+s()*20,s),A%3===0&&oa(i,b*(35+s()*18),C,9,10,31+s()*21,s)}for(let A=0;A<11;A++){let C=b*(4+s()*21),L=a+c*(.35+.06*Math.sin(C*.23)+.31*(A%2))+s()*5;oa(i,C,L,1.7+s()*4,2.7+s()*3,-3+s()*6,s)}let S=b*(Ie+3.75);oa(i,S,l,8,7,6,s),Fu(o,S,l,h+26,4),Fu(o,b*24,f+9,43,4.3),Fu(o,b*28,a+25,35,4);for(let A=0;A<10;A++){let C=b*(3+s()*47);oa(i,C,a+s()*6,6,6,s()*5,s),oa(i,C,t.end-s()*5,6,6,s()*2,s)}}let g=f+13;Fu(o,0,g,33,5),o.mesh(e.magma||e.static,n);let m=r.mesh(e.magma||e.static,n).geometry.attributes.uv,p=m.array.slice();m.setUsage(vs);let y=new Float32Array(p.length*2);for(let b=0;b<p.length;b+=2){let S=p[b+1],A=S*21+Math.sin(S*27+p[b]*4);y[2*b]=.045*Math.sin(A),y[2*b+1]=.045*Math.cos(A),y[2*b+2]=.031*Math.sin(S*13),y[2*b+3]=.031*Math.cos(S*13)}let _=new Ht;_.rings([[-.67,.19],[0,.48],[.75,.08]],b=>b?"#ff7712":"#fff982",5);let v=134,M=new yi(_.geometry(),e.static,v);M.boundingSphere=new Ci(new F(...Pc(0,l,20)),132);let w=new Re,T=[];for(let b=0;b<v;b++){let S=s(),A=s()*22;T.push({phase:S,dx:Math.sin(A),ds:Math.cos(A),rate:.35+s()*.26,size:.3+s()*.81,height:s()*29})}let P;n.add(M),n.userData.obstacle=(b,S)=>{let A=S?0:b.time;if(A===P)return;P=A;let C=Math.cos(A*.7),L=Math.sin(A*.7),N=Math.cos(A*1.28),V=Math.sin(A*1.28),B=!S&&b.air?.gap===t&&b.air.signature?U(1.5-Math.abs(b.air.t-b.air.kickTime-.25)*2,0,1):0;for(let Y=0;Y<p.length;Y+=2){let G=2*Y;m.array[Y]=p[Y]+y[G]*C-y[G+1]*L+y[G+2]*N-y[G+3]*V}m.needsUpdate=!0;for(let Y=0;Y<v;Y++){let{phase:G,dx:j,ds:nt,rate:ht,size:mt,height:zt}=T[Y],Ft=Y%2?1:-1,pt=Y%3===0,W=(G+A*ht)%1,X=(pt?23+24*B:43)+zt,dt=(pt?0:Ft*14)+j*(2+9*W),Dt=(pt?g:l)+nt*(2+12*W),wt=4*X*W*(1-W)-7;w.position.set(dt,Dt*fe+wt,-Dt),w.rotation.set(.4*Math.sin(W*9+G),0,j*W*1.85),w.scale.set(mt,mt*(1+Math.abs(.5-W)*6),mt),w.updateMatrix(),M.setMatrixAt(Y,w.matrix)}M.instanceMatrix.needsUpdate=!0}}var Dn="#12203c",Lc="#455575",dn="#f4fbff",aa="#ed1835",Ic="#13fcfc",Bu="#ff168b",Wi=(i,t,e)=>[i,fe*t+e,-t];function Y2(i,t,e,n){let{gate:s,eye:r}=t,o=r-17,a=fe*s+o,c=(u,d,g)=>[u,a+d,-s+g];for(let u of[-1,1]){let d=(m,p,y=.3,_=Lc)=>i.pipe(c(...m),c(...p),y,_,5),g=u*3.33;for(let m=-6;m<6;m++){let p=m*14;d([p,0,g],[p+14,-10,g],.47,aa),d([p+14,0,g],[p,-10,g],.41,"#b3243a"),d([p,0,g],[p,-10,g],.29)}i.box(...c(0,-10,g),176,1.24,1.21,"#952035"),i.box(...c(0,.17,u*1.32),176,.35,.21,dn),i.box(...c(0,.26,g),176,.26,.34,aa);for(let m of[-42,42])i.box(...c(m,-41,g),8.2,62,3.9,Lc),i.box(...c(m,-10,g),11.5,2.2,6.1,Dn);let x=(Ie+3.25)*u;for(let m of[-1,1]){let p=x+m*1.68;d([p,.3,-3.2],[p,29,-3.2],.39,aa),d([p,.3,3.2],[p,29,3.2],.39,Dn);for(let y=0;y<7;y++)d([p,.3+y*4,3.2],[p,4.3+y*4,-3.2],.19,dn)}for(let m=0;m<7;m++){let p=4*m;d([x-u*1.6,p,3.32],[x+u*1.6,p+4,3.32],.26,aa),d([x-u*1.6,p+4,3.32],[x+u*1.6,p,3.32],.18,dn)}i.box(...c(x,29,0),4.86,1.28,7.44,aa),i.box(...c(x,29.93,0),3.65,.6,6.48,dn)}i.box(...c(0,-.59,0),176,1.4,7.6,{front:"#c92b3a",top:"#636980",side:Dn});let l=new Ht;l.box(0,.72,0,15.95,1.07,3.43,Dn),l.box(0,2.93,0,15.7,3.78,4.04,{front:aa,side:"#991735",top:dn}),l.box(0,4.82,0,15.25,.28,3.91,"#fff7eb"),l.box(.43,4.99,0,8.4,.24,2.24,"#738095"),l.box(-5,5.06,0,2.31,.41,2.26,Lc);for(let u of[-1,1]){let d=(g,x,m,p,y,_)=>{let v=(M,w)=>[g+M*p,x+w*y,u*m];l.quad(v(-.5,-.5),v(.5,-.5),v(.5,.5),v(-.5,.5),_)};d(0,2.12,2.032,15.71,.25,dn),d(0,3.4,2.038,15.72,1.92,Dn);for(let g=-3;g<=3;g++)d(g*1.92,3.45,2.08,1.67,1.57,g%3?"#3c6483":"#ffdf84"),d(g*1.92,3.97,2.13,1.67,.32,g%3?"#9ac8df":dn);for(let g of[-5.7,5.7])l.pipe([g,.76,u*1.2],[g,.76,u*1.77],.67,"#1c2546",8),l.pipe([g,.76,u*1.76],[g,.76,u*1.81],.33,"#8297b5",8);d(-6.99,2.9,2.09,1.06,3.21,dn),d(-6.99,3.45,2.17,.66,1.34,Dn)}let h=new yi(l.geometry(),e.static,10);n.add(h),h.boundingSphere=new Ci(new F(...c(0,2,0)),94);let f=new de;n.userData.obstacle=(u,d)=>{let g=d?0:u.time*18%16.35;for(let x=0;x<10;x++)h.setMatrixAt(x,f.makeTranslation((x-5)*16.35+g,a+.22,-s));h.instanceMatrix.needsUpdate=!0}}function K2(i,t,e,n){let{gate:s,eye:r}=t,o=(h,f,u=0)=>Wi(h,s-u,r+f),a="#fe4d12";for(let h of[-1,1]){let f=h*20;i.pipe(o(f,-85),o(f,-17),4.16,"#718da7",8,1.78),i.pipe(o(f,-20),o(f,-14),2.58,a);for(let u=0;u<5;u++)i.box(...o(f,-29-u*3.6),4.6,.61,4.6,dn)}let c=new Ht;for(let h=0;h<56;h++){let f=be*h/56,u=be*(h+1)/56,d=(m,p,y)=>[p*Math.sin(m),p*Math.cos(m),y],g=(m,p,y,_,v,M=!1)=>{let w=T=>M?T:o(...T);(M?c:i).quad(w(d(f,m,p)),w(d(u,m,p)),w(d(u,y,_)),w(d(f,y,_)),v)};if(g(25,-4,25,4,Lc),g(25,4,27,4,h%14<2?a:dn),g(27,4,28,2,"#86a3c6"),g(27,2,27,-2.5,Dn),g(Ie+.6,-1.55,Ie+.6,1.55,Lc,!0),g(Ie+.6,1.55,11.65,1.55,h%7<2?a:dn,!0),g(Ie+.12,1.24,Ie+.6,1.55,Ic,!0),g(11.65,1.55,11.65,-1.55,Dn,!0),h%4)continue;let x=(m,p,y,_,v,M,w)=>c.quad(d(f+y,m,_),d(f+y+.205,m,v),d(f+M+.3,p,v),d(f+M,p,_),w);x(11,19.18,0,1,-1.2,.124,"#b4d6e6"),x(19.18,21.08,.124,1,-1,.21,a),c.tri(d(f,11,1),d(f+.18,19.18,1),d(f+.36,19.18,-.6),"#eefeff")}let l=c.mesh(e.static,n);l.scale.set(1.18,1.18,1),l.position.set(...o(0,0)),n.userData.obstacle=(h,f)=>{l.rotation.z=f?0:-h.time*1.08}}function Z2(i,t,e,n,s){let{gate:r,eye:o}=t;for(let a of[-1,1]){for(let l=0;l<10;l++){let h=t.start+(l+.15+.7*n())/10*(t.end-t.start);s(i,e,n,a*(40+n()*26),h,36+n()*48,!0)}for(let l=0;l<7;l++){let h=a*(16+n()*4),f=o+21+n()*16,u=l===3,d=r+(l-3)*22,g=u?a*(Ie+4.7):h+a*14,x=Wi(g,d,-58),m=Wi(g+a*1.9,d,f);i.pipe(x,m,u?8:5,(p,y)=>Ot("#1f1836","#915245",.44+.38*y[0]),9,u?4.6:2);for(let p=0;p<5;p++){let y=p%2?1:-1,_=f-p*10-3,v=Wi(g,d,_),M=Wi(g+a*(y<0&&u?-3:8*y),d+y*7,_+3);i.pipe(v,M,1.9,"#5d3449",6,.58),i.pipe([v[0],v[1]+1.35,v[2]],[M[0],M[1]+.5,M[2]],.84,"#d3ebff",6,.35)}}for(let l=-1;l<=1;l++){let h=a*(Ie+4.56),f=r+l*1.65,u=Wi(h,f,o-4),d=Wi(a*12.65,f,o+10),g=Wi(a*6.8,f,o+17);i.pipe(u,d,3.7,"#60374b",7,2.1),i.pipe(d,g,2.1,"#744132",7,1.62),i.pipe(g,Wi(0,f,o+18),1.64,"#714147",7,1.12),i.pipe(Wi(a*6,f,o+17),Wi(0,f,o+19),1.01,"#c6e6ff",6,.85)}for(let l=0;l<14;l++){let h=t.start+21+l*12,f=a*((h<r-32?16:h>r+10?22:12.8)+n()*3),u=h<r-32?6:o+9*Math.sin(l),d=Wi(f,h,u);i.pipe(d,Wi(f,h,u+8),.08,Dn,4),i.ball(...d,.63,1.12,.63,"#ffb638",7,4),i.box(...d,1.45,.51,1.45,"#fff48d"),i.box(f,d[1]+1,-h,1.56,.32,1.56,Dn)}}}function j2(i,t,e,n,s){let{gate:r,eye:o}=t,a=(d,g,x=0)=>Wi(d,r+x,o+g);for(let d of[-1,1]){for(let g=-2;g<=2;g++){let x=10+s()*6,m=g*24,p=d*((g?22+s()*6:Ie+1.5)+x/2),y=g%2?Bu:Ic,_=g?s()*52+11:18;i.box(...a(p,_-87,m),x,174,16,{front:"#222563",side:"#101033",top:"#663287"});for(let v=-28;v<0;v++){let M=_+3*v,w=(P,b)=>a(p+P,M+b,m-8.04);i.quad(w(.5-x/2,0),w(x*.5-.5,0),w(x*.5-.5,.67),w(.5-x/2,.67),v%8?s()<.72?"#5372db":"#232567":y);let T=(P,b)=>a(p-d*(x*.5+.06),M+P,m+b);i.quad(T(0,-7),T(.29,-7),T(.29,7),T(0,7),v%8?"#373688":y)}for(let v of[-1,1])i.box(...a(p+x*.5*v,_-43,m-8.1),.31,86,.4,y);i.box(...a(p,_,m),x+.6,.73,16.8,y)}for(let g=0;g<7;g++){let x=-57+g*17;i.box(...a(0,-46-g*3,x),46,2.1,4.4,Dn),i.box(...a(0,-45-g*3,x+2),45,.4,.5,g%2?Bu:Ic)}for(let g of[-1,1]){let x=d*(Ie+1.26);i.box(...a(x,3,g*1.4),.62,25,.82,Ic),i.box(...a(0,d*12.3+3,g*1.4),20.6,.76,.82,Bu)}}let c=new Ht;c.box(0,0,0,.91,.94,.29,dn);let l=[];for(let d=-8;d<=14;d++)for(let g=-9;g<=9;g++){if(g*g+d*d<19)continue;let x=Math.abs(g-.62*d+Math.sign(d)*1.4)<2.2&&Math.abs(d)<8,m=Math.abs(Math.abs(g)-5.3-.55*Math.abs(d))<1.08,p=x?"#fff990":m?Ic:Math.abs(g)+Math.abs(d)%3>8?Bu:Ot("#380969","#fe24ca",.13+.18*Math.cos(d*.9+g*.22));l.push({i:g,j:d,neon:p,r:s(),s:s()})}let h=new yi(c.geometry(),e.static,l.length);h.position.set(...a(0,0,.48)),h.boundingSphere=new Ci(new F,55);let f=new Re;l.forEach((d,g)=>h.setColorAt(g,new Jt(d.neon))),n.add(h);let u;n.userData.obstacle=(d,g)=>{let x=d.course.gaps?.[0]===t,m=x&&d.s>=r,p=d.air,y=p?.spin,_=x&&!g&&(m?p?.signature:y?.duration||y?.count),v=x?U((d.s-r+14)/11,0,1):0,M=U(((d.h||0)-o-1.5)/4.5,0,1),w=U((Math.abs(d.x)-1)/3,0,1),T=_?v*Math.max(M,w):v,P=m?U((d.s-r)/47,0,1):0,b=m&&!!_;if(h.visible=!m||b&&P<1,!(!h.visible||T+P===u)){u=T+P;for(let S=0;S<l.length;S++){let{i:A,j:C,r:L,s:N}=l[S],V=b?1+P*(1.37+L*2.3):1,B=T*Math.max(0,14-C)*(C>0?1:0),Y=T*Math.max(0,10-Math.abs(A))*Math.sign(A||1);f.position.set((A+Y*.78)*V,(C+B*.84)*V-P*P*8,b?-P*(17+64*N):0),f.rotation.set(P*L*9,P*N*14,P*N*6),f.scale.setScalar(1-P*.89),f.updateMatrix(),h.setMatrixAt(S,f.matrix)}h.instanceMatrix.needsUpdate=!0}}}function S1(i,t,e,n,s,r){let o=Ae(e.seed+317);switch(t.jump.id){case"express":Y2(i,t,n,s);break;case"cyclone":K2(i,t,n,s);break;case"timber":Z2(i,t,e,o,r);break;case"neon":j2(i,t,n,s,o);break;case"falls":{let a=new Ht;b1(i,a,t,o),a.mesh(n.glaze||n.static,s);break}case"lava":M1(i,t,n,s,o);break}}var _i="#12214b",ca="#0c1430",kn="#2cffe9",Dc="#0079b8",w1="#ffbe0d",qi="#f7fcff",la="#566e8b",dp="#9cb7ce",He=(i,t,e)=>[i,e+fe*t,-t],ze=(i,t=0,e=0)=>He(i.x+t,i.s,i.h+e),ws=(i,t,e=0)=>[i.x+t*i.side[0]+e*i.up[0],fe*i.s+i.h+t*i.side[1]+e*i.up[1],-i.s+t*i.side[2]+e*i.up[2]];function E1(i,t,e,n,s){let r=(o,a)=>He(t+s*a*Math.sin(o*Math.PI/2),e,n+s*a*Math.cos(o*Math.PI/2));for(let o=0;o<4;o++){for(let[a,c,l]of[[1.1,.6,_i],[1,.75,kn],[.74,.69,qi]]){let h=(f,u)=>{let d=r(f,u);return d[2]+=.1*(1.15-a),d};i.quad(h(o,a),h(o+1,a),h(o+1,c),h(o,c),l)}i.tri(r(o,.46),r(o+1,.46),He(t,e-.32,n),[kn,Dc,"#0e5fec",qi][o])}}function J2(i,t){let{s:e,x:n}=t;for(let s of[-1,1]){let r=n+4.6*s,o=He(r,e,-.15),a=He(r,e,5.2);i.pipe(o,a,.245,_i,6),i.pipe(He(r-s*.15,e-.14,.5),He(r-s*.15,e-.14,5.12),.12,kn,5),i.pipe(a,He(n,e,6.9),.236,_i,6),i.pipe(He(r,e-.18,5.19),He(n,e-.18,6.89),.12,kn,5),i.box(...a,.79,.34,.76,qi);let c=(l,h,f)=>He(r+s*l,e+h,f);i.finish("paint",c(-.1,-.21,1.15),c(.89,-.21,.7),c(.89,-.21,4.44),c(-.1,-.21,4.84),Dc);for(let l=0;l<3;l++){let h=l*.85+1.42;i.quad(c(-.05,-.24,h),c(.89,-.24,h-.4),c(.89,-.24,h-.06),c(-.05,-.24,h+.34),kn)}for(let l=0;l<5;l++){let h=e-24+l*5,f=n-1.7*s,u=(d,g)=>He(f-1.37*s*d,h+g,.11);i.quad(u(0,1),u(1,0),u(1,.61),u(0,1.58),Dc),i.quad(u(0,1.57),u(1,.6),u(1,.87),u(0,1.84),kn)}}E1(i,n,e-.42,6.17,1.95)}function Q2(i,t){let{path:e,secret:n}=t,s=n==="lift",r=n==="ice",o=s?.27:r?.83:1.19;for(let a=0;a<100;a++){if(r&&a>=32&&a<76)continue;let c=e[a],l=e[a+1],h=a>=rn*100?w1:a>=10&&a<=31?kn:"#0399d6",f=g=>o+(4.5-o)*os(g.at),u=(g,x,m)=>ws(g,f(g)*x,m),d=(g,x,m,p,y)=>i.finish("steel",u(c,g,m),u(c,x,p),u(l,x,p),u(l,g,m),y,ti(a),ti(a+1));d(-1,1,0,0,a>=79?w1:s?dp:r?"#8dcded":"#d4eaff"),d(1,-1,-.42,-.42,_i);for(let g of[-1,1])if(d(.78*g,g,.022,.022,h),d(g,g,0,-.36,a%6?Dc:qi),a<32||a>=79){let x=(m,p)=>ws(e[a+p],f(e[a+p])*m*g,.04);a%4===1&&a<98&&i.quad(x(.62,0),x(.62,1),x(0,2),x(0,1),a>=79?_i:qi)}s&&a>9&&a%3===0&&i.pipe(ze(c,0,-.22),ze(c,0,-.55),.32,ca,5,.23)}for(let a of[12,20,84,91]){let c=e[a];c.h<2||(i.pipe(ze(c,0,-.33),He(c.x,c.s,-.3),.34,la,5,.53),i.box(...ze(c,0,-.49),2.95,.24,1.05,_i))}}function tS(i,t,e){let n=e/2,s=(a,c,l)=>[a,c,l*n],r=[[-4.36,1.54,.81,_i],[-4.18,1.88,.94,"#b30f32"],[-3.29,2.08,1,"#ff3147"],[-2.98,2.11,1,ca],[-2.78,2.08,1,"#244665"],[-1.82,2.04,.98,"#6da8c3"],[-1.59,2.01,.97,"#163857"],[-.65,1.92,.93,"#ee173e"],[-.3,1.95,.94,_i],[-.16,2.14,1,qi],[0,2.12,1]],o=(a,c)=>{let[l,h,f]=r[c],u=a%8,d=[-.83,.83,1,1,.83,-.83,-1,-1][u],g=[1,1,.83,-.83,-1,-1,-.83,.83][u];return s(d*h,l,g*f)};for(let a=0;a<8;a++){for(let c=0;c<10;c++){let l=Ot(r[c][3],ca,a===0?.02:a<=3?.21:.37);i.quad(o(a,c),o(a+1,c),o(a+1,c+1),o(a,c+1),l)}i.tri(o(a,0),o(a+1,0),s(0,-4.36,0),_i),i.tri(o(a,10),o(a+1,10),s(0,0,0),"#d8eaff")}for(let a of[-1,1]){i.box(...s(a*1.8,.056,0),.18,.1,.86*e,kn);for(let c of[-.81,-.35,0,.35,.81])i.pipe(s(a*2.09,-3,c),s(a*1.94,-.61,c),.07,ca,4);for(let c of[-.76,.76])i.pipe(s(c,-3,a),s(c,-.62,.93*a),.074,_i,4);i.box(...s(a*1.11,-3.55,a),.59,.24,.13,"#ffef96")}i.pipe(s(t*2,-.1,0),s(t*2.83,4.5,0),.165,_i,6),i.box(...s(t*2.83,4.5,0),.41,.49,1.6,la)}function eS(i,t,e,n){let{s,len:r,hand:o,path:a}=t,c=o*37.6,l=24.8;for(let u of[28,65]){let d=a[u],g=o*41;i.pipe(He(g,d.s,-5),He(g,d.s,29.5),.55,la,6,.32),i.box(...He(g,d.s,29.5),3,.47,.94,_i),i.box(...He(g,d.s,29.83),3,.24,1,qi),i.pipe(He(d.x,d.s,0),ze(d,0,-.52),.54,la,7,.38),i.box(...ze(d,0,-.54),3.82,.39,1.43,ca);for(let x of[-1,1])i.pipe(ze(d,0,-3.4),ze(d,x*1.76,-.67),.126,dp,5),i.box(...ze(d,x*1.64,-.23),.41,.28,.87,Dc)}for(let u of[0,.27])i.pipe(He(c+o*2.83,s-16,l+4.58+u),He(c+o*2.83,s+r+21,l+4.58+u),.079,ca,4);let h=new Ht;tS(h,o,r*.061);let f=h.mesh(n,e);f.rotation.x=Math.atan(fe),e.userData.ride=u=>{let d=s+.54*r,g=d+U(u.s-d,-.67*r,.66*r)*.57;f.position.set(...He(c,g,l))}}function iS(i,t,e){let n=Ae(938),{s,len:r,hand:o}=e,a=(l,h,f)=>{let u=_t(U((l-.62)/.38,0,1)),d=11*(1-_t(U((l-.65)/.35,0,1)));return He(o*31*(1-u)+f*Math.sin(h),s+l*r,d+6.8-f*Math.cos(h))},c=24;for(let l=0;l<c;l++){let h=l*2*Math.PI/c,f=(l+1)*2*Math.PI/c,u=Ot("#14588a","#6dc7fb",Math.abs(Math.cos(h*1.5))*.6);for(let g=0;g<12;g++){let x=.28+g*.044,m=x+.044,p=Ot(u,"#91faff",g%3?.24:n()*.62),y=(b,S)=>a(b,S,7.09),_=y(x,h),v=y(x,f),M=y(m,f),w=y(m,h);i.quad(a(x,h,10.2),a(m,h,10.2),a(m,f,10.2),a(x,f,10.2),Ot(u,"#cefbff",l*.03));let T=(b,S)=>[b/6,S*.42],P=Ot(p,_i,.065+n()*.21);t.vertex(_,p,T(l,g)),t.vertex(v,p,T(l+1,g)),t.vertex(w,p,T(l,g+1)),t.vertex(v,P,T(l+1,g)),t.vertex(M,P,T(l+1,g+1)),t.vertex(w,P,T(l,g+1)),g%3||i.quad(a(x,h,7.04),a(x,f,7.04),a(x+.003,f,7.04),a(x+.003,h,7.04),g%2?kn:qi)}let d=(g,x)=>a(.28,g,x);if(i.quad(d(h,7.1),d(h,10.2),d(f,10.2),d(f,7.1),u),l>=6&&l<=18){let g=a(.26+n()*.04,(h+f)*.5,11.6+n()*3);i.tri(d(h,8.1),d(f,8.1),g,l%2?qi:"#89edff"),i.tri(d(f,8.1),a(.39,f,10.4),g,u)}}for(let l of[e,e.high])for(let h=32;h<76;h+=2){let f=l.path[h],u=l.path[h+2];for(let d of[-1,1])i.quad(ws(f,d*.43),ws(f,d*.57),ws(u,d*.57),ws(u,d*.43),kn)}}function fp(i,t,e,n,s,r){let o=([a,,c])=>[a/9,c/9];i.panel(t,e,n,s,r,o(t),o(e),o(n),o(s))}function nS(i,t,e){let{s:n,len:s,hand:r}=e;for(let c=0;c<4;c++){let l=.275+c*.11,h=31*r,f=n+l*s,u=s*.098,d=c===0?12.12:13,g=(m,p,y)=>He(h+m,f+p,d+y);for(let m of[-1,1]){let p=m*u/2;i.finish("timber",g(-6.2,p,-13),g(6.2,p,-13),g(6.2,p,-2.8),g(-6.2,p,-2.8),"#9d5740"),i.tri(g(-6.2,p,-2.8),g(6.2,p,-2.8),g(0,p,0),"#582439"),i.finish("timber",g(6.2*m,-u/2,-13),g(6.2*m,u/2,-13),g(6.2*m,u/2,-2.8),g(6.2*m,-u/2,-2.8),"#72423e");let y=(_,v,M)=>g(m*_,v*(u/2+.55),M);fp(t,y(0,-1,-.06),y(0,1,-.06),y(7,1,-3.08),y(7,-1,-3.08),m>0?"#c2d7f7":qi),i.quad(y(7,-1,-3.08),y(7,1,-3.08),y(7,1,-3.55),y(7,-1,-3.55),_i);for(let _ of[-5.06,-8.47])for(let v of[-4.4,-1.48,1.48,4.4]){let M=(w,T)=>g(v+w,p+m*.038,_+T);i.quad(M(-.77,-.96),M(.77,-.96),M(.77,.96),M(-.77,.96),"#ffcf7a"),i.pipe(g(v,p+m*.081,_-.96),g(v,p+m*.081,_+.96),.072,_i,4)}}let x=c===2?3.3:.81;i.box(...g(r*4.2,0,x-2.8),1.95,5.6,2.35,"#793f3d"),i.box(...g(r*4.2,0,x),2.25,.38,2.62,_i),i.box(...g(r*4.2,0,x+.21),2.38,.13,2.73,qi)}let o=e.high.path[50],a=e.high.path[58];fp(t,ze(o,-1.88),ze(o,1.88),ze(a,1.88),ze(a,-1.88),qi);for(let c of[-1.76,1.76]){i.pipe(ze(o,c),ze(a,c),.16,kn,5),i.pipe(ze(o,c,-.23),ze(a,c,-.23),.24,_i,5);for(let l of[o,a])i.pipe(ze(l,c,-.23),ze(l,r*1.2,-2.1),.1,la,5)}for(let c of[o,a])i.pipe(ze(c,r*1.2,-2),ze(c,r*1.2,-9),.27,dp,6)}function sS(i,t,e,n,s){let r=Ae(2701),o=new Ht,{s:a,len:c,hand:l}=e;for(let f=0;f<40;f++){let u=1.2+r()*3.8,d=l*(r()*15+3.6),g=r()*6,x=r()*18;o.ball(d,g,x,u,u*1.41,u,(m,p)=>Ot("#769ac7",qi,U(m*.34+.066*Math.sin(p),0,1)),7,4)}let h=o.mesh(s,n);n.userData.ride=f=>{let u=U((f.s-a)/c,.16,.87),d=f.grind?.shortcut&&f.rail?.secret==="slide",g=_t(U((u-.32)*2.6,0,1)),x=a+u*c-7+24*Math.sin(u*Math.PI)-(d?23*g:0),m=l*(49-15*g+(d?12*Math.sin(Math.PI*g):0));h.position.set(...He(m,x,14+1.92*Math.sin(f.time*3.2))),h.rotation.x=Math.sin(8*u)*.42};for(let f=43;f<65;f+=2){let u=e.high.path[f],d=e.high.path[f+2];for(let g of[-1,1]){let x=M=>ws(M,g*1.72),m=M=>ze(M,g*(4.8+1.18*Math.cos(M.s)),-5.5+1.6*Math.sin(M.s)),p=x(u),y=x(d);fp(t,ws(u,0),ws(d,0),y,p,g>0?"#c1ddfc":qi);let _=m(u),v=m(d);i.tri(p,y,_,"#94c4ec"),i.tri(y,v,_,"#75acdf"),i.finish("concrete",_,v,ze(d,0,-26),ze(u,0,-26),la)}}}function T1(i,t,e,n,s){if(J2(i,e),Q2(i,e),e.secret==="lift"&&eS(i,e,s,n.static),e.secret==="roofs"&&nS(i,t,e),e.secret==="ice"&&iS(i,t,e),e.secret==="slide"&&sS(i,t,e,s,n.static),e.secret!=="ice"){let r=e.high.path[54],o=new Ht;E1(o,r.x,r.s,r.h+2.25,1.17);let a=o.mesh(n.static,s),c=s.userData.ride;s.userData.ride=l=>{c?.(l),a.visible=l.s<r.s-2.7}}}var rr="#132450",A1="#425f8c",zu="#f8fcff",rS="#ffbc08",R1="#fff25a",oS=i=>i.loop?["#f92c62","#940863","#ff7c3e"]:["#15ffe3","#1851e8","#91fcff"],eo=(i,t,e=0)=>[i,t*fe+e,-t],Ou=(i,t,e)=>[i.x+t*i.side[0]+e*i.up[0],fe*i.s+i.h+t*i.side[1]+e*i.up[1],-i.s+t*i.side[2]+e*i.up[2]];function P1(i,t,e){let{path:n,loop:s}=e,[r,o,a]=oS(e),c=s?2.54:.69,l=s?.63:.43,h=n.length-1,f=m=>(4.5-c)*os(m.at),u=i.shadows??(i.shadows=new Ht),d=(m,p)=>{let y=p*(c+f(m)+.32),_=Math.max(0,m.h+y*(m.side[1]+fe*m.side[2])),v=m.x+y*m.side[0]+_*1.19;return eo(Math.min(13.5,v),m.s-y*m.side[2]-_*.715,.068)},g=(m,p,y)=>Ou(m,p+Math.sign(p)*Math.min(Math.abs(p)/c,1)*f(m),y);for(let m=0;m<h;m++){let p=n[m],y=n[m+1],_=(S,A=0)=>g(p,S,A),v=(S,A=0)=>g(y,S,A),M=(S,A,C,L,N,V)=>V?i.finish(V,_(S,A),_(C,L),v(C,L),v(S,A),N,ti(m),ti(m+1)):i.quad(_(S,A),_(C,L),v(C,L),v(S,A),N),w=p.at/e.length>=rn,T=w?rS:r,P=Math.min(1,Math.max(0,.39+.48*p.up[1]-.38*p.up[0]-.26*p.up[2])),b=w?"#ffc417":s?Ot("#647faf","#fff2df",P):Ot("#122058","#3b78af",P);if(s&&!w){let S=p.at/12,A=y.at/12;t.panel(_(-c),_(c),v(c),v(-c),b,[0,S],[.44,S],[.44,A],[0,A])}else M(-c,0,c,0,b,"steel");M(c,-l,-c,-l,m%9===0?"#4a5872":"#293958","steel");for(let S of[-1,1]){let A=S*c,C=A+S*(s?.38:.165);if(M(A,0,C,.045,T,"paint"),M(C,.045,C,-.095,m%7===0?zu:w?R1:a),M(C,-.095,C,-l,w?"#ff8209":m%9===0?T:o,"paint"),M(C,-l,A,-l,rr),s&&M(A,-.64,S*(c-.47),-.99,m%9===0?r:"#213970"),m%8<3&&M(A-S*.15,.014,A-S*.28,.014,w?rr:r),s&&m%4===0){let L=Math.min(m+4,h);i.quad(_(S*1.65,-.65),_(S*1.78,-.65),Ou(n[L],S*.12,-1.19),Ou(n[L],0,-1.19),A1)}}if(m%6===0||m===h-1){let S=s?c+.38:c+.165;i.quad(_(-S,-.12),_(S,-.12),_(S,-l),_(-S,-l),rr)}if(m%7===1&&m+2<=h){let S=w?rr:s?"#3263ce":zu,A=(C,L)=>g(n[m+2],C,L);for(let C of[-1,1]){let L=C*c*.51;i.finish("paint",_(L,.041),v(L,.041),A(0,.041),v(0,.041),S)}}(p.h<17||y.h<17)&&u.band(d(p,-1),d(p,1),d(y,1),d(y,-1),"#384478")}let x=s?[.082,.123,.88,.92]:e.turns===2?[.115,.5,.885]:[.154,.846];for(let m of x){let p=n[Math.round(h*m)];if(!(p.h<.35))for(let y of[-1,1]){let _=p.x+y*(s?2:1.4);i.pipe(eo(_,p.s,-.06),Ou(p,y*c*.77,-l*.68),.17,A1,5),i.box(_,fe*p.s+.13,-p.s,.69,.27,.95,rr)}}for(let m of[-1,1]){let p=m*4.9,y=(_,v,M=0)=>eo(p+m*_,e.s+M,v);i.pipe(y(0,0),y(.58,6.5),.17,rr,5),i.pipe(y(.08,.3),y(.58,6.1),.117,r,5),i.finish("paint",y(.12,1.1),y(1.35,1.76),y(1.76,6.4),y(.53,5.9),o);for(let _=0;_<4;_++){let v=1.68+_*.95,M=.2+_*.077;i.quad(y(M,v,-.05),y(M+1,.5+v,-.05),y(M+1,.85+v,-.05),y(M,.35+v,-.05),_===3?R1:zu)}i.quad(y(0,.12,-18),y(-.28,.12,-18),y(-1.8,.12),y(-1.4,.12),r)}}var kc=[0,3.5,11,26,50,85,152],or=[1,.956,.86,.715,.51,.27,0];function to(i,t,e){let n=kc[e],s=i+t*351,r=Math.sin(s*.177)+.7*Math.sin(s*.097)+.45*Math.sin(s*.438),o=.88*Math.sin(s*.82)+.53*Math.sin(s*2.33)+.94*Math.cos(s*.29),c=(3.1+Math.max(0,r+.74)**1.56*1.5+o)*(1-e/kc.length)**2-n,l=43+r*3.1+o+n*(.53+.071*r);return eo(t*l,i,c)}function C1(i,t,e,n){let s=n?e.end:e.start,r=n?-1:1,o=n?"#3edcfc":"#fa4070",a=(h,f,u)=>eo(h,s+u*r,f);function c(h,f){if(h<0||h>20)return to(s,Math.sign(h),f);let u=(h-10)/10,d=Math.cos(h*.78)*.67+Math.sin(h*1.7+.6+s*.37),g=Math.sin(s*.12+h*2+f)*.6+d,x=kc[f],m=Math.sqrt(x),p=u*(32+.33*x)+.39*m*g,y=u**6,_=m*(1+.82*g)+x*.12+y*(1.44+d)*Math.min(1,x);return a(p,-x+m*d*.43,_)}for(let h=-1;h<=20;h++)for(let f=0;f<kc.length-1;f++){let u=c(h,f),d=c(h+1,f),g=c(h+1,f+1),x=c(h,f+1),m=(h+1)/22,p=m+1/22,y=Math.sin(h*.7)>.36,_=f===0?"#fbf6ff":f>=4?"#b1a8cc":y?"#dcedff":"#b1cbf9";t.panel(u,d,g,x,_,[m,or[f]],[p,or[f]],[p,or[f+1]],[m,or[f+1]])}if(i.quad(a(-18,-.04,.035),a(18,-.04,.035),a(18,-.82,.89),a(-18,-.82,.89),o),!n)return;let l=(h,f,u)=>eo(h,s+f,u);for(let h=-8;h<8;h++){let f=h*2;i.quad(l(f,0,.09),l(f+2,0,.09),l(f+2,1.3,.09),l(f,1.3,.09),h%2?rr:o)}for(let h of[-1,1]){let f=h*14;i.pipe(l(f,1,-.2),l(f,1,7),.22,rr,6);for(let u=0;u<3;u++)i.box(f,s*fe+3+u*1.23,-s-1,.69,.84,.68,u===1?zu:o);for(let u=0;u<5;u++){let d=8+u*5;i.quad(l(h*11,d,.1),l(h*8,d+2,.1),l(h*8,d+3,.1),l(h*11,d+1,.1),"#258dd9")}}}function I1(i,t,e,n,s,r,o,a,c,l){let h=n+s;for(let u of e.gaps)u.start>=n&&u.start<h&&C1(i,t,u,!1),u.end>=n&&u.end<h&&C1(i,t,u,!0);let f=(u,d)=>e.gaps.every(g=>u+d<g.start||u-d>g.end);for(let u of[-1,1]){Cu(i,e,n,s,u);let d=(x,m)=>f(x,m)&&e.routes.every(p=>u!==p.hand||x+m<p.s||x-m>p.s+p.len),g=x=>eo(u*32,x,e.bank(u*32,x));for(let x=n;x<h;x+=2){if(e.inGap(x+1))continue;let m=(x-n)/s,p=m+2/s;t.panel(g(x),g(x+2),to(x+2,u,0),to(x,u,0),"#f8faff",[m,1],[p,1],[p,.88],[m,.88]);for(let y=0;y<kc.length-1;y++)t.panel(to(x,u,y),to(x+2,u,y),to(x+2,u,y+1),to(x,u,y+1),u>0?"#dbe4ff":"#a9bce8",[m,or[y]],[p,or[y]],[p,or[y+1]],[m,or[y+1]])}for(let x=0;x<6;x++){let m=n+7+x*13.1+3.6*Math.sin(x*13+u*3+n);d(m,5)&&a(i,e,()=>.5+.5*Math.cos(m*.9),u*(31+3.2*Math.cos(m)),m,3.1+1.5*Math.sin(m*.38),6.4+3.1*Math.cos(m*.47))}for(let x=0;x<17;x++){let m=n+(x+r())*s/17,p=u*(20.5+r()*9);d(m,6)&&(e.region&&["caldera","afterglow","icefalls"].includes(e.region.sky)&&x%3||(x%4===0?a(i,e,r,p,m,1.7+r()*1.7,3+r()*4.7):o(i,e,r,p,m,(4+r()*9.5)*(e.region?.sky==="moonwood"?1.39:1))))}for(let x=0;x<4;x++){let m=n+x*20;!d(m,4)||e.gaps.some(p=>p.s>m&&p.s-m<32)||(c(i,e,u*17.65,m,-u,x%2?e.flags:e.second,x%2===1),f(m+8,9)&&l(i,e,u*16.5,u*16.69,m+1,14,e.second,.13))}}}var Es="#fffef6",Ti="#0b2343",aS="#ff4e16",ua="#ffdf00";var ve=(i,t,e,n=0)=>[i.center(e)+t,i.slope(e)+n,-e],bi=(i,t,e,n=0)=>[i.center(e)+t,i.floor(t,e)+n,-e];function k1(){let i=new Oe;return i.colorSpace=An,i.wrapS=i.wrapT=Ws,i.anisotropy=4,i}function U1(){return Ze(1024,128,(i,t,e)=>{i.fillStyle=Ti,i.fillRect(0,0,t,e);for(let n=0;n<32;n++)for(let s=0;s<4;s++)(n<9||n>22)&&(n+s)%2&&(i.fillStyle=Es,i.fillRect(n*32,s*32,32,32));i.fillStyle=ua,i.textAlign="center",i.textBaseline="middle",i.font="italic 900 124px Race, sans-serif",i.fillText("FINISH",t/2,e/2-5,420)})}function cS(i,t,e){let n=t.megaPark?[-32,-27,-22,-20,-18,-17.9,-17.6,-17,-16,-15,-14,-13,-10,-5,0,5,10,13,14,15,16,17,17.6,17.9,18,20,22,27,32]:[-100,-60,-44,-32,-27,-22,-20,-19,-18,-17.9,-17.6,-17,-16,-15,-14,-13,-11,-8,-5,-2,1,4,7,10,12,13,14,15,16,17,17.6,17.9,18,19,20,22,27,32,44,60,100],s;for(let r=e;r<=e+qe;r+=2){let o=n.map(a=>{let c=Math.abs(a),l=U((c-19)/8,0,1),h=t.megaPark?0:l*(Math.sin(a*.33+r*.071)*.86+.54*Math.cos(a*.36-r*.193));return[bi(t,a,r,h),e1(t,a,r),[a/16,r/16]]});t.megaPark&&t.inGap(r-1)&&(s=null);for(let a=1;s&&a<n.length;a++)for(let c of[s[a-1],s[a],o[a],o[a],o[a-1],s[a-1]])i.vertex(...c);s=o}}function Hu(i,t,e,n,s,r,o,a=.065){let c=Math.ceil(r/2);for(let l=0;l<c;l++){let h=s+l*r/c,f=s+(l+1)*r/c;i.quad(bi(t,e,h,a),bi(t,n,h,a),bi(t,n,f,a),bi(t,e,f,a),o)}}var mp=i=>i.index===2?"#152955":i.index===0||i.index===3?"#2a5289":"#393266";function N1(i,t,e,n,s,r=s){let o=(a,c)=>bi(t,e+s*a,n+r*c,.059);(i.shadows??(i.shadows=new Ht)).panel(o(-1,-1),o(1,-1),o(1,1),o(-1,1),mp(t),[.015,.004],[.265,.004],[.265,.254],[.015,.254])}function ha(i,t,e,n,s,r,o=!0){let[a,c,l]=bi(t,n,s,o?-.55:-1.35),h=r*(.188+e()*.068),f=e()<.5?.002:.502,u=f+.496,d=Math.sign(n)*(.37+e()*.51),[g,x,m]=ir(t),p=t.region?t.region.light===6||t.region.light===1:t.index===1||t.megaPark,y=Ot(t.snow,t.shade,o?.21:e()*.49+.22),_=Ot(t.shade,t.shadeDeep,.39),v=p?"#ffd5ae":t.snow,M=i.forest??(i.forest=new Ht),w=(L,N,V)=>{let B=(pt,W)=>[a+pt*L,c+W*r,l+pt*N],Y=Ot(V,_,.69),G=(pt,W)=>{let X=pt*L*g>0?v:V;return[B(pt,W),Ot(Y,X,W),[f+(u-f)*(.5+.5*pt),W]]},j=G(-1,0),nt=G(1,0),ht=G(1,.31),mt=G(-1,.31),zt=G(f>.5?.25:.5,1),Ft=G(f>.5?-.47:-.31,1);for(let pt of[j,nt,ht,ht,mt,j,mt,ht,zt,zt,Ft,mt])M.vertex(...pt)};if(w(h,h*d,y),o&&(Math.abs(n)<t.half||r>7)&&w(-h*d,h,Ot(y,_,.18)),!o||Math.abs(n)>28||(N1(i,t,n,s,h*1.43),g*n<0&&Math.abs(n)>t.half))return;let T=(r+(Math.abs(n)>17?2:0))/(x-m*.145),P=-g*T,b=m*T,S=(L,N)=>bi(t,n+P*N+h*L*m/g,s+b*N+h*L,.087),A=Math.ceil(Math.abs(P)/1.44),C=i.shadows??(i.shadows=new Ht);for(let L=0;L<A;L++){let N=L/A,V=(L+1)/A;if(t.inGap?.(s+b*V-h))break;let B=.27+N*.723,Y=.27+V*.723;C.panel(S(-1,N),S(1,N),S(1,V),S(-1,V),mp(t),[f,B],[u,B],[u,Y],[f,Y])}}function pp(i,t,e,n,s,r,o){let[a,c,l]=bi(t,n,s,-1.42),h=e()>.46,f=h?.522:.002,u=h?.999:.517,d=i.details??(i.details=new Ht),g=Ot(t.snow,t.shade,.27);N1(i,t,n,s,r*1.41,r*.94);let x=(m,p)=>[a+m*r,c+p*o,l+Math.sign(n)*m*r*.48];d.panel(x(-1,0),x(1,0),x(1,1),x(-1,1),g,[f,.003],[u,.003],[u,.997],[f,.997])}function Vu(i,t,e,n,s,r,o=!1){let[a,c,l]=bi(t,e,n),h=o?4.8:2.17;i.pipe([a,c-.12,l],[a,c+h,l],o?.055:.035,Ti,4);let f=a+s*(o?.9:.88);if(o){let u=(d,g,x=.04)=>[a+s*d,c+g,l+x];i.finish("paint",u(0,1.01),u(.82,1.36),u(.82,h-.03),u(0,h),r);for(let d=0;d<3;d++){let g=1.4+.61*d;i.quad(u(.02,g,.062),u(.82,g+.44,.062),u(.82,g+.64,.062),u(.02,g+.2,.062),Es)}}else i.tri([a,c+h,l],[f,c+h-.32,l-.16],[a,c+h-.63,l],r)}function L1(i,t,e,n,s){let[r,o,a]=bi(t,e,n,-1),c=(h,f,u)=>[r+h,o+f,a+u],l={front:"#87432a",side:"#602e29",top:"#af6a35"};for(let h of[-1,1]){i.finish("timber",c(-4,-1,3*h),c(4,-1,3*h),c(4,4.75,3*h),c(-4,4.75,3*h),"#e2dfeb"),i.finish("timber",c(4*h,-1,-3),c(4*h,-1,3),c(4*h,4.75,3),c(4*h,4.75,-3),"#c7c4de"),i.box(...c(h*4,4.54,0),.19,.3,6.31,"#4c2819");for(let f of[-1,1])i.box(...c(h*4,2,f*3),.27,5.86,.21,"#48292a")}i.box(...c(0,4.75,0),8.65,.25,6.42,Ti);for(let h of[1,-1])i.tri(c(0,7.23,3*h),c(-4,4.75,3*h),c(4,4.75,3*h),l.side),i.quad(c(0,7.45,4),c(0,7.45,-4),c(4.83*h,4.92,-4),c(4.83*h,4.92,4),h>0?t.snow:t.shade),i.quad(c(4.83*h,4.92,4),c(4.83*h,4.92,-4),c(4.83*h,4.51,-4),c(4.83*h,4.51,4),t.shade),i.quad(c(4.83*h,4.92,4),c(0,7.45,4),c(0,7.11,4),c(4.83*h,4.51,4),t.snow);i.box(...c(-2.2,6.8,-1),.82,2.6,.87,l),i.box(...c(-2.2,8.1,-1),1.04,.18,1.04,Es);for(let h=-1;h<2;h++){let f=t.index===0?"#ffed98":"#ffc733";i.box(...c(h*2.6,3.35,3.1),1.36,1.36,.15,Ti),i.box(...c(h*2.6,3.35,3.19),1.15,1.14,.14,f),i.box(...c(h*2.6,3.35,3.28),.074,1.23,.096,Ti),i.box(...c(-4.12*s,2.9,h*1.7),.21,1.67,.97,f)}}function F1(i,t,e,n,s,r,o){let a=(c,l)=>t(e+c*s,n+l*r);for(let c of[-1,1])i.finish("paint",a(0,.95),a(.5*c,.5),a(.5*c,.12),a(0,.57),o)}function lS(i,t,e,n){let{x:s,s:r,w:o,len:a,mega:c}=e,l=r-a,h=e.gap?"#ff2861":e.xl?"#6521d1":c?t.flags:t.second,f=(x,m,p=0)=>ve(t,x,m,li(e,m)+p),u=(x,m)=>ve(t,x,m,li(e,m,x)+.043),d=[0,.23,.77,1];for(let x=0;x<12;x++){let m=l+a*x/12,p=l+a*(x+1)/12,y=s-o*.5,_=s+o*.5,v=Ot(t.snow,t.shade,.16+.2*x/12);n.panel(f(y,m,.04),f(_,m,.04),f(_,p,.04),f(y,p,.04),v,[y/16,m/16],[_/16,m/16],[_/16,p/16],[y/16,p/16]),x===11&&i.quad(f(y,p-.32,.058),f(_,p-.32,.058),f(_,p,.058),f(y,p,.058),h);for(let M of[-1,1]){let w=s+M*o*.5;for(let T=1;T<d.length;T++){let P=w+M*Bn*d[T-1],b=w+M*Bn*d[T];i.quad(u(P,m),u(P,p),u(b,p),u(b,m),x===11?h:T===2?t.shadeDeep:t.shade),x===11&&i.quad(ve(t,P,r),u(P,r),u(b,r),ve(t,b,r),t.shadeDeep)}i.quad(f(w,m,.064),f(w-M*.27,m,.064),f(w-M*.27,p,.064),f(w,p,.064),h),i.quad(f(w-M*.31,m,.065),f(w-M*.43,m,.065),f(w-M*.43,p,.065),f(w-M*.31,p,.065),Es),(x===2||x===6||x===9)&&i.quad(f(w-M*.02,m,.077),f(w-M*.27,m,.077),f(w-M*.27,m+.36,.077),f(w-M*.02,m+.36,.077),Es)}}let g=(x,m)=>f(x,m,.093);for(let x=0;x<(e.xl?4:c?3:2);x++)F1(i,g,s,r-5.56-2.52*x,o*.4,2.63,Ot(h,t.shade,.15));for(let x of[-1,1])Vu(i,t,s+x*(o/2+.28),r-.35,x,h,!0);i.quad(f(s-o/2,r,.04),f(s+o/2,r,.04),ve(t,s+o/2,r),ve(t,s-o/2,r),t.shadeDeep)}function hS(i,t,e){let{x:n,s,len:r}=e,o=(u,d,g)=>ve(t,n+u,d,Ni(e,d)+g);for(let u=0;u<16;u++){let d=s+r*u/16,g=s+r*(u+1)/16,x=u===0||u===15?ua:t.rail;(u%4===0||u===15)&&(i.pipe(ve(t,n,d,-.22),o(0,d,-.1),.115,Ti,5),i.pipe(ve(t,n-.58,d,.04),ve(t,n+.58,d,.04),.103,Ti,5));for(let m of[-1,1])i.quad(o(.64*m,d,-.025),o(.64*m,g,-.025),o(.64*m,g,-.42),o(.64*m,d,-.42),x),i.quad(o(.64*m,d,0),o(.64*m,g,0),o(.64*m,g,-.08),o(.64*m,d,-.08),Es),i.quad(o(.44*m,d,.029),o(.44*m,g,.029),o(.64*m,g,.029),o(.64*m,d,.029),ua);i.finish("steel",o(-.64,d,0),o(.64,d,0),o(.64,g,0),o(-.64,g,0),u===0?ua:"#485875",ti(u),ti(u+1))}i.quad(o(-.64,s,0),o(.64,s,0),o(.64,s,-.42),o(-.64,s,-.42),t.rail);let a=i.shadows??(i.shadows=new Ht),[c,l,h]=ir(t),f=(u,d)=>{let g=Ni(e,d)/l;return bi(t,n+.97*u-c*g,d+h*g,.055)};for(let u=0;u<8;u++){let d=s+r*u/8,g=d+r/8;a.band(f(-1,d),f(1,d),f(1,g),f(-1,g),mp(t))}for(let u of[-1,1])i.quad(ve(t,n+u*1.73,s-3.6,.08),ve(t,n+u*1.73,s,.08),ve(t,n+u*1.13,s,1.06),ve(t,n+u*1.13,s-3.6,.07),t.shade);i.quad(ve(t,n-1.16,s-3.6,.08),ve(t,n+1.16,s-3.6,.08),ve(t,n+1.16,s,1.06),ve(t,n-1.16,s,1.06),t.rail)}function uS(i,t,e){let{x:n,s,len:r,w:o}=e,a=(c,l)=>ve(t,c,l,.124);Hu(i,t,n-o/2,n+o/2,s,r,"#0070db");for(let c=0;c<3;c++)F1(i,a,n,s+r*c/3,o*.73,3.7,ua);for(let c of[-1,1])Hu(i,t,n+o*c/2,n+o*c*.43,s,r,"#2df7ff",.13)}function D1(i,t,e,n){let{x:s,s:r,type:o}=n;o==="pine"?(ha(i,t,e,s,r,n.height),i.pipe(ve(t,s,r,.04),ve(t,s,r,1.35),.44,aS,8)):(i.pipe(ve(t,s-3.5,r,.49),ve(t,s+3.5,r,.49),.54,"#783b28",8),i.pipe(ve(t,s-3.42,r,.89),ve(t,s+3.42,r,.89),.27,t.snow,8));let a=s,c=o==="pine"?1.15:.64,l=(h,f)=>ve(t,a+h,r-(o==="pine"?1.72:.59),f+c);i.quad(l(-1,-.52),l(1,-.52),l(1,.52),l(-1,.52),"#ff4e24");for(let h=-1;h<=1;h++)i.quad(l(h*.6-.25,-.37),l(h*.6,-.37),l(h*.6+.27,.37),l(h*.6+.02,.37),Ti)}function fS(i,t,e){let n=t.length,s=(r,o,a=0)=>ve(t,r,n+a,o);for(let r of[-1,1]){i.box(...s(19*r,8.1),1.12,14,1.3,Ti),i.box(...s(19*r,5.1),1.44,8.25,1.46,t.flags);for(let o=0;o<4;o++)i.box(...s(19*r,4.2+o*1.28),1.5,.46,1.55,Es);for(let o=0;o<7;o++)Vu(i,t,(16+o*.55)*r,n+12-o*5,r,o%2?t.flags:t.second,!0)}for(let r=0;r<38;r++)for(let o=0;o<3;o++){let a=r-19,c=n+o;i.quad(bi(t,a,c,.19),bi(t,a+1,c,.19),bi(t,a+1,c+1,.19),bi(t,a,c+1,.19),(r+o)%2?Ti:Es)}e.panel(s(-19,11,-.8),s(19,11,-.8),s(19,15,-.8),s(-19,15,-.8)),i.box(...s(0,13),39.3,4.24,1.16,ua)}function dS(i,t,e,n,s){let r=t.center(e),o=(f,u=0,d=0)=>[r+f,t.slope(e)+16+2*(f/47)**2+u,-e-f*.26+d],a=f=>{let u=(m,p,y)=>[m,p,y];f.pipe(u(-.31,0,0),u(0,-1.27,0),.081,"#495761",5),f.pipe(u(-.32,-.06,0),u(-.11,-.86,0),.063,"#a4adc0",4),f.box(...u(-.31,0,0),.54,.24,.39,"#2c3c52");let d=[[-1.34,1],[1.34,1],[1.65,.65],[1.65,-.65],[1.34,-1],[-1.34,-1],[-1.65,-.65],[-1.65,.65]],g=[[-3.98,.74,"#102338"],[-3.86,.87,"#8b2028"],[-3.55,.986,"#c4322c"],[-3.02,1,"#131d2c"],[-2.94,1,"#182d45"],[-2.37,1,"#426680"],[-2.23,1,"#88adc2"],[-1.69,.946,"#13273b"],[-1.53,.94,"#d13d2f"],[-1.36,.97,"#22304a"],[-1.24,.92,"#e8f1fa"],[-1.16,.8]],x=(m,p)=>{let[y,_]=d[m%8],[v,M]=g[p];return u(y*M,v+(p===5?.147*Math.sin(m%8*1.3):0),_*M*1.19)};for(let m=0;m<8;m++){let p=m===0?.02:m===4?.34:m<4?.23:.52;for(let y=0;y<g.length-1;y++){let _=Ot(g[y][2],Ti,p);f.quad(x(m,y),x(m+1,y),x(m+1,y+1),x(m,y+1),_)}f.tri(x(m,0),x(m+1,0),u(0,-3.98,0),Ti),f.tri(x(m,11),x(m+1,11),u(0,-1.16,0),Es)}for(let m of[-1,1]){for(let p of[-1,-.33,.33,1]){let y=p*1.34;f.quad(u(y-.056,-2.97,1.2*m),u(y+.056,-2.97,1.2*m),u(y*.94+.056,-1.55,1.14*m),u(y*.94-.056,-1.55,1.14*m),"#102032")}f.quad(u(-1.21,-3.28,m*1.2),u(1.21,-3.28,m*1.2),u(1.21,-3.23,m*1.2),u(-1.21,-3.23,m*1.2),"#ffd19f")}};for(let f of[-42,42])i.pipe(o(f,-26),o(f,.64),.38,Ti),i.box(...o(f,.29),1.45,.43,4.7,Ti);for(let f=-90;f<90;f+=9)i.pipe(o(f,0,0),o(f+9,0,0),.087,Ti,3),i.pipe(o(f,.34,0),o(f+9,.34,0),.063,Ti,3);let c=new Ht;a(c);let l=new yi(c.geometry(),n.static,8),h=new Re;l.boundingSphere=new Ci(new F(...o(0)),95),s.add(l),s.userData.lift=f=>{for(let u=0;u<l.count;u++){let d=(u*22+f*4.2)%176-88;h.position.set(...o(d)),h.rotation.z=.016*Math.sin(f*1.88+u*4.3),h.updateMatrix(),l.setMatrixAt(u,h.matrix)}l.instanceMatrix.needsUpdate=!0},s.userData.lift(0)}function B1(i,t,e,n=qe){var u;if(i.pipe)return u1(i,t,e,n,ha,L1);let s=t*qe,r=i.city&&(s===i.pipeStart-qe||i.tail&&t===0),o=Ae(i.seed+6394349*(t+5)),a=new fi,c=new Ht,l=new Ht,h=new Ht,f=i.megaPark?new Ht:null;if(r||cS(l,i,s),r)g1(c,l,h,i,s,qe);else if(f)I1(c,f,i,s,qe,o,ha,pp,Vu,Hu);else for(let d of[-1,1]){for(let g=0;g<(i.index===3?5:13);g++){let x=s+(g+o())*qe/13,m=d*(19.8+o()*9.8),p=3.75+o()*8;g%5===2?pp(c,i,o,m,x,1.3+o()*2,2.6+o()*3):ha(c,i,o,m,x,p)}for(let g=0;g<(i.index===3?11:36);g++){let x=s+o()*qe,m=d*(30+o()*34);ha(c,i,o,m,x,4+o()*11,!1)}i.index!==3&&(t+d)%4===0&&L1(c,i,d*24,s+36,d),(t+d)%3===0&&pp(c,i,o,d*31,s+64,8.3,11.3);for(let g=0;g<4;g++){let x=s+20*g;Vu(c,i,d*17.65,x,-d,g%2?i.flags:i.second,g===0),Hu(c,i,d*16.5,d*16.64,x+1,15,Ot(i.second,i.shade,.42),.13)}if((t+d)%3===0)for(let g=0;g<7;g++){let x=s+6*g,m=d*18.15,p=(y,_)=>bi(i,m,x+y,_);c.pipe(p(0,-.2),p(0,1.52),.069,i.flags,5);for(let y=0;y<4;y++)c.quad(p(0,.18+y*.34),p(6,.18+y*.34),p(6,.27+y*.34),p(0,.27+y*.34),i.flags)}}!i.megaPark&&i.index!==3&&t>=0&&(t===0||t%5===0)&&s<i.length-130&&dS(c,i,s+73,e,a);for(let d of i.objects)if(!(d.s<s||d.s>=s+qe)){if(d.runIn?_1(c,l,d,e,a):d.secret?T1(c,l,d,e,a):d.type==="stunt"&&P1(c,l,d),d.type==="ramp"&&lS(c,i,d,l),d.type==="rail"&&hS(c,i,d),d.type==="boost"&&uS(c,i,d),d.type==="log"&&D1(c,i,o,d),d.type==="pine"){let g=new Ht;D1(g,i,o,d);let x=g.forest.mesh(e.pines,a);((u=a.userData).canopies??(u.canopies=[])).push({tree:x,s:d.s}),g.mesh(e.static,a),g.shadows?.mesh(e.shade||e.static,a)}d.type==="finish"&&fS(c,i,h)}if(i.region)for(let d of i.gaps)d.s>=s&&d.s<s+qe&&S1(c,d,i,e,a,ha);return l.mesh(e.piste,a),c.mesh(e.static,a),c.forest?.mesh(e.pines,a),c.details?.mesh(e.details,a),c.shadows?.mesh(e.shade||e.static,a),h.p.length&&h.mesh(r?e.junction:e.sign,a),f?.p.length&&f.mesh(e.cliff,a),a}function pS(){return Ze(160,160,i=>{let t=(s,...r)=>{let o=i.createLinearGradient(24,16,136,144);r.forEach((a,c)=>o.addColorStop(c/(r.length-1),a)),i.beginPath(),i.arc(80,80,s,0,be),i.fillStyle=o,i.fill()};t(79,"#fff5ae","#b46808","#66330e"),t(77,"#ffbc11","#fffde7","#ffca36","#bd5904","#fffdb0","#fdb626"),t(69,"#ac4302","#ff9400","#fffebc"),t(64,"#f79404","#ffb400","#ffe160","#ffaf00","#ed7000","#ffdf2c");let e=Ae(724);for(let s=0;s<300;s++){let r=be*e(),o=62*e();i.fillStyle=s%2?"#ffffff26":"#803e051c",i.fillRect(80+Math.cos(r)*o,80+Math.sin(r)*o,2,.75)}for(let s=0;s<40;s++)i.save(),i.translate(80,80),i.rotate(s*be/40),i.fillStyle=s%5?"#b46c0b83":"#fff9c8",i.fillRect(-.8,69,1.6,5),i.restore();let n=[84,24,37,88,69,88,48,138,126,65,94,65,117,24];i.save(),i.translate(1,4),oi(i,"#913c08",n),i.restore(),i.shadowColor="#d47409",i.shadowBlur=4,oi(i,"#fffef0",n)})}function mS(){let i=new Ht,t=(e,n,s)=>[Math.sin(e)*n,Math.cos(e)*n,s];for(let e=0;e<48;e++){let n=e*be/48,s=(e+1)*be/48,r=(c,l,h,f,u)=>i.quad(t(n,c,l),t(s,c,l),t(s,h,f),t(n,h,f),u),o=.5+.5*Math.sin(3*n+1.15),a=Ot("#be5b0a","#fff08a",o*o);r(2.56,-.23,2.56,-.036,Ot("#8c3605","#ffb015",.5+.5*Math.cos(n))),r(2.56,-.036,2.64,.035,"#fff8da"),r(2.64,.035,2.91,.035,e%12<2?"#fff8ce":e%12===2?"#cf5300":Ot("#ff8a00","#ffe324",o)),r(2.91,.035,2.98,-.038,a),r(2.98,-.038,2.98,-.23,Ot("#572d0f","#b46600",o)),e%12===0&&i.tri(t(n-.081,2.61,.081),t(n+.081,2.61,.081),t(n,2.24,.081),"#fffeda")}return i}var Gu=class{constructor(t,e){this.count=48;let n=new ja(.53,20),s=new ce({map:pS(),side:he,alphaTest:.4});this.tokens=new yi(n,s,this.count),this.tokens.frustumCulled=!1,this.tmp=new Re,t.add(this.tokens);let r=mS().geometry();this.hoops=Array.from({length:7},()=>{let a=new Ce(r,e);return t.add(a),a});let o=Ze(64,64,a=>{let c=a.createRadialGradient(32,32,0,32,32,31);c.addColorStop(0,"#fffcd3"),c.addColorStop(.24,"#ffed6999"),c.addColorStop(1,"#ffed5900"),a.fillStyle=c,a.fillRect(0,0,64,64)});this.glow=new yi(new wi(2.15,2.15),new ce({map:o,depthWrite:!1,opacity:.196,transparent:!0,blending:wn}),this.count),this.glow.frustumCulled=!1,t.add(this.glow)}update(t){let e=0,n=0,s=t.course,r=t.fall?Math.min(6,t.crash*14,t.fall.age*14)-1.2:-1.2;for(let o=t.first;o<s.objects.length;o++){let a=s.objects[o];if(a.s-t.s>145)break;if(!(a.s-t.s<r||a.type!=="bolt"&&a.type!=="hoop"||t.collected.has(a.key))){if(a.type==="bolt"&&e<this.count){let c=t.time*4.5+a.key*.47,l=this.tmp;l.position.set(...ve(s,a.x,a.s,a.h+Math.sin(c)*.104)),l.rotation.set(-.3,.51*Math.sin(c),.03*Math.cos(c)),l.updateMatrix(),this.tokens.setMatrixAt(e,l.matrix),l.position.z-=.12,l.updateMatrix(),this.glow.setMatrixAt(e,l.matrix),e++}if(a.type==="hoop"&&n<this.hoops.length){let c=this.hoops[n++];c.position.set(...ve(s,a.x,a.s,a.h)),c.visible=!0,c.scale.setScalar(a.radius/2.85),c.rotation.set(-.18,-Math.atan((s.center(a.s+2)-s.center(a.s-2))*.25),t.time*.83,"YXZ")}}}for(;n<this.hoops.length;n++)this.hoops[n].visible=!1;this.tokens.count=this.glow.count=e,this.tokens.instanceMatrix.needsUpdate=this.glow.instanceMatrix.needsUpdate=!0}};function gS(){return Ze(96,96,(i,t,e)=>{let n=Ae(428),s=i.createLinearGradient(0,0,t,0);for(let[r,o]of[[0,"#fff0"],[.08,"#f6faffaa"],[.19,"#fff9"],[.24,"#56729b8a"],[.28,"#365079cd"],[.33,"#5975a17a"],[.66,"#58719855"],[.75,"#7a99b7aa"],[.79,"#fcfdffde"],[.84,"#e7f4ff6e"],[1,"#fff0"]])s.addColorStop(r,o);i.fillStyle=s,i.fillRect(0,0,t,e);for(let r=0;r<480;r++){let o=n()*3;i.fillStyle=r%3?"#ffffffe0":"#7396c386",i.fillRect((r%2?.19:.8)*t+(n()-.5)*23,e*n(),o,1+o)}})}var Wu=class{constructor(t){this.max=350,this.seed=Ae(97),this.at=0,this.dust=[],this.tmp=new Re;let e=Ze(64,64,r=>{let o=Ae(721),a=r.createRadialGradient(32,32,1,32,32,31);a.addColorStop(0,"#ffffff97"),a.addColorStop(.31,"#ffffff82"),a.addColorStop(.7,"#ffffff21"),a.addColorStop(1,"#ffffff00"),r.fillStyle=a,r.fillRect(0,0,64,64);for(let c=0;c<23;c++){let l=o()*be,h=5+o()*15,f=32+Math.sin(l)*h,u=32+Math.cos(l)*h,d=r.createRadialGradient(f,u,1,f,u,3+o()*9);d.addColorStop(0,"#ffffffd0"),d.addColorStop(1,"#fff0"),r.fillStyle=d,r.fillRect(f-12,u-12,24,24)}for(let c=0;c<315;c++){let l=o()*be,h=o()*29,f=.37+o()**2*1.52;r.fillStyle="rgba(255,255,255,"+(.12+o()*.7)+")",r.fillRect(32+Math.sin(l)*h,32+Math.cos(l)*h,f,f)}});this.puffs=new yi(new wi(2,2),new ce({map:e,transparent:!0,depthWrite:!1}),this.max),this.puffs.frustumCulled=!1,this.puffs.renderOrder=2,t.add(this.puffs),this.fade=new Ir(new Float32Array(this.max),1).setUsage(vs),this.puffs.geometry.setAttribute("fade",this.fade),this.impacts=new yi(new wi(2,2),this.puffs.material.clone(),240),this.puffs.material.onBeforeCompile=r=>{r.vertexShader=`attribute float fade; varying float density;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 density=fade;`),r.fragmentShader=`varying float density;
`+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.a*=density;`)},this.impacts.frustumCulled=this.impacts.visible=!1,this.impacts.renderOrder=2,t.add(this.impacts);let n=new Hi;this.trails=new Float32Array(1944),n.setAttribute("position",new di(this.trails,3).setUsage(vs));let s=new Float32Array(1296);for(let r=0;r<s.length;r+=12)s.set([0,0,1,0,0,1,0,1,1,0,1,1],r);n.setAttribute("uv",new di(s,2)),this.track=new Ce(n,new ce({map:gS(),transparent:!0,opacity:.56,side:he,depthWrite:!1})),this.track.material.forceSinglePass=!0,this.track.frustumCulled=!1,t.add(this.track),this.last=null,this.pos=0,this.freq=0}reset(){this.dust.length=0,this.at=0,this.freq=0,this.last=null,this.impacts.visible=!1,this.trails.fill(0),this.track.geometry.attributes.position.needsUpdate=!0}rebase({city:t,x:e,s:n}){let s=t.slope(n);for(let o of this.dust)o.x-=e,o.y-=s,o.z+=n;this.last=null;let r=this.trails;for(let o=0;o<r.length;o+=3)r[o]-=e,r[o+1]-=s,r[o+2]+=n;this.track.geometry.attributes.position.needsUpdate=!0}spray(t,e,n,s="snow"){let r=this.seed,o=t.pipe?t.turn:t.edge??t.turn,a=-Math.sign(Math.abs(o)>.12?o:t.vx||1),c=t.course,l=c.center(t.s)+t.x,h=c.slope(t.s)+t.h,f=-t.s,u=t.pipe?.angle??Math.atan(t.across||0),d=-Math.sin(u),g=Math.cos(u);for(let x=0;x<e;x++){let m=s==="edge",p=s==="snow"||m,y=p&&r()<.52,_=p?(y?.012+r()*.048:.084+r()*.13)*n:.04+r()*.051,v=(m?.15:p?.31:.48)+r()*(m?.18:.29),M=r()-.5,w=this.dust[this.at];w||(this.dust[this.at]=w={});let T=s==="rail",P=p?0:T?.06:1.1;if(Object.assign(w,{x:l+M*.5-t.turn*.48-.1,y:h+P+.09+r()*.16,z:f+.32+r()*.43,dx:(M*7+(p?a*Math.abs(o)*3.1:0))*n,dy:(.62+r()*(T?2.62:4.1))*n,dz:-r()*2.6-(p?t.speed*.12:0),rot:r()*6.2,life:v,left:v,initial:_,color:p?Ot(c.snow,c.shade,r()*.75):r()>.6?"#fffad0":s==="rush"?"#08edff":"#ffcb00",rail:T,edge:m,drift:p&&!y}),m){let b=Math.abs(o)>.08?a:Math.sign(M);w.dx+=b*(.9+r()*3.78)*n,w.dz=-t.speed*(.42+r()*.33),w.dx+=t.vx*.57,w.dy=(.72+r()*(y?4.9:2.9))*n,w.color=Ot("#fbfdff",c.shade,r()*(y?.4:.36))}if(u){let b=w.y-h,S=M*.44;w.x=l+d*b+g*S,w.y=h+g*b-d*S;let A=w.dy,C=w.dx;w.dx=g*C+d*A,w.dy=g*A-d*C}this.at=(this.at+1)%this.max}}drawImpacts(t,e,n){let{impacts:s,tmp:r}=this,o=t.fall;if(s.visible=!1,!o)return;let a=0,c=o.impacts;for(let l=c.length-1;l>=0;l--){let h=c[l],f=o.age-h.time;if(f>.65)break;let u=Ae(273+l*73),d=h.power,g=(36+68*d)*(n?.36:1);for(let x=0;x<g&&a<s.instanceMatrix.count;x++){let m=h.rail&&x%3!==0,p=m||x%4===0,y=.24+u()*.4,_=u()-.5,v=u(),M=u(),w=u(),T=u()*be;if(f>y)continue;let P=.57+d*.82;r.position.set(_*(.45+f*P*11),.09+f*(.8+v*P*(p?7:4)),-f*(1+M*10)),r.position.applyQuaternion(h.surface).add(h.position),r.position.y-=9.81*.5*f*f,r.quaternion.copy(e.quaternion),r.rotateZ(T+f*3);let b=(1-f/y)*P*(p?.038+w*.06:.1+w**2*.25+f*.45);r.scale.set(b,m?b*4:b,1),r.updateMatrix(),s.setMatrixAt(a,r.matrix),m?Uc.set(x%2?"#ffae21":"#fff7b3"):Uc.setRGB(.49+.51*w,.65+.35*w,1),s.setColorAt(a++,Uc)}}s.visible=a>0,s.count=a,s.instanceMatrix.needsUpdate=!0,a&&(s.instanceColor.needsUpdate=!0)}update(t,e,n,s){let r=t.course;this.drawImpacts(t,s,n);let o=!t.air&&!t.rail&&!t.ramp&&(!t.fall||!t.fall.stoppedAt&&t.fall.centroid.y+t.fall.clearance<.5),a=t.skid||0,c=t.pipe?U(Math.abs(t.turn)+t.brake*.9+Math.abs(Math.sin(t.pipe.angle))*.35,0,1):U(Math.abs(t.edge)*.7+a,0,1),l=t.fall?Math.min(120,15*t.boardSpeed):(66+c*156)*U(t.speed/11,0,1),h=t.rail&&!t.grind.loft;if(this.freq+=e*(h?67:o?l:t.rush?22:0)*(n?.48:1),this.freq>1){let d=h?t.grind.snow?"snow":"rail":t.rush?"rush":"edge";this.spray(t,Math.floor(this.freq),h?.65:.79+c*.79,d),this.freq%=1}let f=t.fall?.44:t.pipe?.206+.18*c:.154+.05*c+.34*a;if(!o)this.last=null;else if(!this.last||this.last.s<t.s-.24){let d={s:t.s};if(t.pipe){let g=t.pipe.speed*t.pipe.direction,x=Math.hypot(g,t.speed)||1,m=p=>{let{x:y,h:_,angle:v}=Ui(t.pipe.q+p*t.speed/x);return ve(r,t.pipe.offset+y-.048*Math.sin(v),t.s-p*g/x,_+.048*Math.cos(v))};d.a=m(-f),d.b=m(f)}else{let g=(r.center(t.s+1)-r.center(t.s-1))*.5,x=t.vx+g*t.speed,m=1/(Math.hypot(t.speed,x)||1),p=y=>{let _=t.s-y*x*m,v=t.x+y*t.speed*m+r.center(t.s)-r.center(_);return ve(r,v,_,r.bank(v,_)+.045)};d.a=p(-f),d.b=p(f)}this.last&&(this.trails.set([...this.last.a,...this.last.b,...d.a,...d.a,...this.last.b,...d.b],this.pos),this.pos=(this.pos+18)%this.trails.length,this.track.geometry.attributes.position.needsUpdate=!0),this.last=d}let u=0;for(let d of this.dust){if(d.left<=0)continue;if(d.left-=e,d.x+=e*d.dx,d.y+=e*d.dy,d.z+=e*d.dz,d.dy-=9.81*e,d.y<r.slope(-d.z)-.12){d.left=0;continue}let g=1-U(d.left/d.life,0,1),x=d.drift?(1-g)**2*(d.edge?.54:.63):1-g*.66;if(x<.025)continue;this.fade.setX(u,x);let m=d.initial*(d.drift?1+g*1.87:1-g),p=this.tmp;p.position.set(d.x,d.y,d.z),s?p.quaternion.copy(s.quaternion):p.quaternion.identity(),p.rotateZ(d.rot+d.left*(d.rail?.6:2.2)),d.rail?p.scale.set(m*.62,m*3.45,1):p.scale.set(m,m,1),p.updateMatrix(),this.puffs.setMatrixAt(u,p.matrix),this.puffs.setColorAt(u,Array.isArray(d.color)?Uc.fromArray(d.color):Uc.set(d.color)),u++}this.fade.needsUpdate=!0,this.puffs.count=u,this.puffs.instanceMatrix.needsUpdate=!0,u&&(this.puffs.instanceColor.needsUpdate=!0)}},Uc=new Jt;function O1(i){let t=Ze(128,128,n=>{let s=n.createRadialGradient(64,64,0,64,64,62);s.addColorStop(0,"#fff"),s.addColorStop(.33,"#ffffffb5"),s.addColorStop(.76,"#ffffff2a"),s.addColorStop(1,"#fff0"),n.fillStyle=s,n.fillRect(0,0,128,128),n.filter="blur(5px)",n.fillStyle="#ffffffd8",n.beginPath(),n.ellipse(64,64,11,45,0,0,be),n.fill()}),e=new Ce(new wi(1.65,2.68),new ce({map:t,transparent:!0,opacity:.52,color:"#142c58",depthWrite:!1,side:he}));return e.material.forceSinglePass=!0,i.add(e),e}var qu=class{constructor(t){this.verts=14,this.sides=[-1,1].map((e,n)=>{let s=new Hi,r=new Float32Array((this.verts-1)*18),o=new di(r,3).setUsage(vs);s.setAttribute("position",o);let a=new ce({color:n?"#ffde29":"#27f9fb",opacity:.83,transparent:!0,side:he,depthWrite:!1}),c=new Ce(s,a);return c.frustumCulled=!1,t.add(c),{side:e,pos:o,array:r,mesh:c,mat:a,dots:[]}}),this.clock=0}reset(){for(let t of this.sides)t.mesh.visible=!1,t.dots.length=0}update(t,e,n,s){let r=e.air,o=e.fall?.loose&&e.fall.age<.85,a=o||e.rail?.stunt||r&&(r.special||r.spin.duration||r.flip.duration||r.boosted);if(s||!a&&!e.rush){this.reset();return}this.clock+=n,t.deck.updateWorldMatrix(!0,!1);for(let{pos:c,array:l,mesh:h,mat:f,dots:u,side:d}of this.sides){let g=new F(d*.949,.12,0).applyMatrix4(t.deck.matrixWorld),x=u.at(-1);for((!x||this.clock-x.t>.009)&&u.push({p:g,t:this.clock});u.length>this.verts||this.clock-u[0].t>.163;)u.shift();if(h.visible=u.length>=2,!h.visible)continue;f.color.set(d<0?"#00eaff":r?.special?.color||"#ffbd0c"),f.opacity=.83*(o?U((.85-e.fall.age)/.36,0,1):1);let m=0;for(let p=1;p<u.length;p++){let y=u[p].p,_=u[p-1].p,v=.065*(p-1)/u.length,M=.065*p/u.length;l.set([_.x,_.y+v,_.z,y.x,y.y+M,y.z,y.x,y.y-M,y.z,y.x,y.y-M,y.z,_.x,_.y-v,_.z,_.x,_.y+v,_.z],m),m+=18}l.fill(0,m),c.needsUpdate=!0}}};var Nc=new F,Xu=new F;function z1(i){let t=i.fall;return Nc.copy(t.centroid).applyQuaternion(t.surface),Nc.x+=i.course.center(i.s)+i.x,Nc.y+=i.course.slope(i.s)+i.h,Nc.z-=i.s,Nc}function H1(i,t){let e=i.fall;if(!e.loose||e.age>=2.4)return 0;let n=_t(U((2.4-e.age)/1.05,0,1))*_t(U(e.age/.28,0,1));return Xu.subVectors(e.loose.position,t).clampLength(0,5.8),t.addScaledVector(Xu,(i.pipe?.145:.34)*n),Xu.length()*.54*n}function V1(i,t,e){for(let n=12;n>0;n--){let s=n/12,r=-Lt(e.z,t.z,s),o=Lt(e.x,t.x,s)-i.center(r),a=i.floor(o,r);t.y=Math.max(t.y,e.y+(a+.1-e.y)/s+.95)}}function G1(i,t){let{size:e,horizon:n,key:s}=t;for(let r of Object.values(i).flat()){let o=r===i.cliff,a=r===i.piste?"snow":r===i.static?"surfaces":o?"granite":r.userData.lamp?"lamps":"sky";r.customProgramCacheKey=()=>"park "+a,r.onBeforeCompile=c=>{r===i.piste&&n1(c,s),r===i.static&&s1(c,s),c.uniforms.parkSky=t.skyMap,c.uniforms.parkUV=t.skyUV,c.uniforms.parkSize={value:e},c.uniforms.horizon={value:n};let l=o?"varying float belowSnow;":"";if(c.vertexShader=l+`varying vec3 parkView;
`+c.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          parkView=mvPosition.xyz;
          ${o?`vec3 crag=(modelMatrix*vec4(transformed,1.)).xyz;
          belowSnow=-crag.y-crag.z*(${fe});`:""}
        `),r.userData.lamp){c.fragmentShader=`varying vec3 parkView;
`+c.fragmentShader.replace("#include <fog_fragment>","gl_FragColor.a*=1.-smoothstep(52.,100.,length(parkView));");return}c.fragmentShader=l+`varying vec3 parkView;
        uniform sampler2D parkSky;
        uniform mat3 parkUV;
        uniform vec2 parkSize;
        uniform vec2 horizon;
      `+c.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
        float fade=smoothstep(horizon.x,horizon.y,length(parkView));
        ${o?"fade=max(fade,smoothstep(3.,64.,belowSnow));":""}
        if (fade > 0.) {
          vec2 skyUV=(parkUV*vec3(gl_FragCoord.xy/parkSize,1.)).xy;
          vec3 backdrop=linearToOutputTexel(texture2D(parkSky,skyUV)).rgb;
          gl_FragColor.rgb=mix(gl_FragColor.rgb,backdrop,fade);
        }
      `)}}}var $u=class{constructor(t,e,n){this.settings=e,this.media=n,this.canvas=t;let r=document.createElement("canvas").getContext("webgl2",{powerPreference:"high-performance"}),o=r?.getExtension("WEBGL_debug_renderer_info");this.software=!r||!!(o&&/swiftshader|llvmpipe|software renderer/i.test(r.getParameter(o.UNMASKED_RENDERER_WEBGL))),r?.getExtension("WEBGL_lose_context")?.loseContext(),this.software?this.renderer=new Qo(t):this.renderer=new su({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.camera=new ui(60,1,.06,265),this.aim=new F,this.scene=new Pr,this.materials={lamps:h1(),banner:new ce({map:l1(),side:he}),cliff:new ce({vertexColors:!0,side:he}),static:new ce({vertexColors:!0,side:he}),piste:new ce({vertexColors:!0,side:he,map:k1()}),shade:new ce({vertexColors:!0,side:he,transparent:!0,depthWrite:!1,opacity:.53}),pines:new ce({vertexColors:!0,side:he,alphaTest:.39}),sign:new ce({map:U1(),side:he})},this.materials.static.userData.mipScale=1,this.materials.static.userData.finishes=!0,this.materials.shade.forceSinglePass=!0,this.materials.shade.userData.mask=!0,this.materials.pines.userData.mipScale=1,this.materials.cliff.userData.mipScale=4,this.materials.details=this.materials.pines.clone(),this.materials.crowd=this.materials.pines.clone(),this.ambient=new tc("#fffaf1","#bccaf7",1.9),this.key=new Zs("#fff2d0",2.2),this.back=new Zs("#d1f4ff",.89),this.back.position.set(-4,3,-3),this.scene.add(this.ambient,this.key,this.back),this.sections=new Map,this.backgrounds=new Map,this.rider=new ia(this.scene),this.software||(this.haze=new Au(this.scene)),this.sunShadow=new Du(this.scene),this.shadow=O1(this.scene),this.boardShadow=this.shadow.clone(),this.boardShadow.material=this.shadow.material.clone(),this.boardShadow.visible=!1,this.grindShadow=this.shadow.clone(),this.grindShadow.material=this.shadow.material.clone(),this.grindShadow.visible=!1,this.scene.add(this.boardShadow,this.grindShadow),this.collect=new Gu(this.scene,this.materials.static),this.spray=new Wu(this.scene),this.trails=new qu(this.scene),this.maxWidth=this.software?1190:1920,this.limit=this.maxWidth,this.count=0,this.average=0,this.smoothRuns=0,this.cameraState={},this.size=new ae,this.horizon=new ae(105,171),this.skyMap={value:null},this.skyUV={value:null},this.software||G1(this.materials,this),this.resize()}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight,n=this.settings.quality,s=n==="High"?2560:n==="Low"?950:this.limit,r=Math.min(devicePixelRatio||1,1.65,s/t,s*.78/e);this.renderer.setSize(Math.round(t*r),Math.round(e*r),!1),this.size.set(this.canvas.width,this.canvas.height),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.aspect=t/e}performance(t){if(!(this.settings.quality!=="Auto"||t>.24)&&(this.count++,this.average+=t,this.count>33)){let e=this.average/this.count;this.smoothRuns=e<1/58?this.smoothRuns+1:0;let s=e>1/(this.software?48:44)?Math.max(640,Math.round(this.limit*(e>1/34?.8:.9))):this.smoothRuns>=5?Math.min(this.maxWidth,this.limit+80):this.limit;s!==this.limit&&(this.smoothRuns=0),this.limit!==s&&(this.limit=s,this.resize()),this.count=0,this.average=0}}async prepare(t,e){let n=async c=>{let l=await e?.get(c),h=l?new Oe(l):await new kr().loadAsync(this.media(c+".webp"));return l&&(h.needsUpdate=!0),h.colorSpace=Xe,h};this.surfaces||(this.surfaces=Promise.all([n("snow"),n("pines"),n("shell"),n("surfaces")]).then(([c,l,h,f])=>{this.materials.static.map=f,this.rider.dress(h);let{piste:u,pines:d,shade:g}=this.materials;u.map.image=c.image,u.map.needsUpdate=!0,d.map=l,g.map=Ze(512,512,x=>{x.filter="blur(1.65px)",x.drawImage(d.map.image,0,0,512,372),x.filter="none",x.globalCompositeOperation="source-in",x.fillStyle="#fff",x.fillRect(0,0,512,379),x.globalCompositeOperation="source-over";let m=x.createRadialGradient(72,445,0,72,445,64);m.addColorStop(0,"#fffffff0"),m.addColorStop(.58,"#ffffff66"),m.addColorStop(1,"#fff0"),x.fillStyle=m,x.fillRect(4,381,136,131);let p=x.createLinearGradient(155,0,507,0);p.addColorStop(0,"#fff0"),p.addColorStop(.19,"#fffffff3"),p.addColorStop(.81,"#fffffff3"),p.addColorStop(1,"#fff0"),x.fillStyle=p,x.fillRect(155,389,352,121)})})),!t.pipe&&!this.details&&(this.details=n("rocks").then(c=>{this.materials.details.map=c})),t.megaPark&&!this.cliff&&(this.cliff=n("cliff").then(c=>{this.materials.cliff.map=c}));let s=t.pipe||t.city;s&&!this.crowd&&(this.crowd=n("crowd").then(c=>{this.materials.crowd.map=c}));let r=t.region?.sky||t.id;if(!this.backgrounds.has(r)){let c=this.weather?.ready.get(r);this.backgrounds.set(r,c?Promise.resolve(c):n(r))}try{[this.sky]=await Promise.all([this.backgrounds.get(r),this.surfaces,t.pipe?null:this.details,t.megaPark?this.cliff:null,s?this.crowd:null])}catch(c){throw this.backgrounds.delete(r),this.surfaces=this.details=null,t.megaPark&&(this.cliff=null),s&&(this.crowd=null),c}this.scene.background=this.skyMap.value=this.sky,this.skyUV.value=this.sky.matrix,this.rider.reflect(this.sky),this.scene.fog=new Cr(t.fog,35,232),Ru(this,t),this.rider.tilt=this.rider.lean=this.rider.slide=this.rider.rise=0,this.spray.reset(),this.trails.reset(),this.cameraState={};let o=t.pipes>1;this.scene.userData.horizon=this.horizon,o?this.horizon.set(105,171):this.horizon.set(t.pipe?99:106,177);let a=t.city?"mixed":"park";if(o&&!this[a]){let{piste:c,banner:l,pines:h,static:f,details:u,cliff:d,shade:g,lamps:x,crowd:m}=this.materials,p=this[a]={piste:c.clone(),static:f.clone(),banner:l.clone(),pines:h.clone(),shade:g.clone(),crowd:m.clone(),lamps:x.clone(),lanes:lp(t)};t.city&&Object.assign(p,{cliff:d.clone(),details:u.clone(),glaze:new ce({vertexColors:!0,side:he,color:"#6fdefd"}),magma:new ce({vertexColors:!0,side:he,color:"#ff5d17"}),junction:new ce({map:m1(),side:he})}),this.software||G1(p,this)}t.region?(this.weather??(this.weather=new Pu(this))).prepare(t,n):this.weather&&(this.weather.flakes.visible=!1),this.track(t,0),this.resize()}removeSection(t){let e=this.sections.get(t);this.scene.remove(e),e.traverse(n=>{n.geometry?.dispose(),n.isInstancedMesh&&n.dispose()}),this.sections.delete(t)}range(t,e,n,s,r=qe,o=0,a=0){if(e>=n)return;let c=t.megaPark&&(t.city||t.pipe)?t:t.id;for(let l=Math.floor(e/r);l*r<n;l++){let h=(t.pipe?"wall":"slope")+l,f=this.sections.get(h);f&&f.userData.source!==c&&(this.removeSection(h),f=null),f||(f=B1(t,l,s,r),f.userData.source=c,this.sections.set(h,f),this.scene.add(f)),f.userData.active=!0,f.position.set(o,t.slope(a)-t.slope(0),-a)}}track(t,e,n=!1,s=null){s&&(t=s,e-=t.tail.s);let r=t.pipes>1,o=t.city&&t.gaps[0],a=t.feeder,c=t.megaPark&&t.tracks.find(u=>e>=u.s&&e<=u.s+u.len+(t.city?48:16)),l=e-(t.city&&!n?34:r?182:n||t.pipe?156:16),h=c?Math.min(l,c.s):l;a&&e>=a.s&&e<=a.s+a.len+22&&(h=Math.min(h,a.s)),o&&e>=o.s&&e<=o.end+24&&(h=Math.min(h,o.s));let f=e+(n&&!r?150:182);if(t.city){let u=t.tail,d=s?u.x:0,g=s?u.s:0;u&&h<0&&this.range(u.city,h+u.s,Math.min(0,f)+u.s,this.mixed,on,d-u.x,g-u.s),this.range(t,u?Math.max(0,h):h,Math.min(t.pipeStart,f),this.mixed,qe,d,g),this.range(t.city,Math.max(t.pipeStart,h),f,this.mixed,on,d,g)}else this.range(t,h,f,r?this.park:this.materials);for(let[u,d]of this.sections){if(!d.userData.active){this.removeSection(u);continue}d.userData.active=!1;let g=d.userData.canopies;if(g)for(let x of g)x.tree.visible=e<x.s+.2||e>x.s+11}}pose(t,e){if(!t.flow)return this.follow(t,e);let n=this.camera,s=this.cameraState,r=!!t.pipe,o=t.x,a=t.h+t.course.slope(t.s),c=-t.s;s.wasPipe!==r&&(s.boom&&(s.change={boom:s.boom.clone(),rotation:n.quaternion.clone(),fov:n.fov,t:0}),s.y=s.lead=s.yaw=s.follow=s.lift=s.span=s.fly=void 0,s.wasPipe=r),this.follow(t,e);let l=s.change;if(l){l.t=Math.min(1,l.t+e/.66);let u=_t(l.t),d=n.position;d.set(Lt(o+l.boom.x,d.x,u),Lt(a+l.boom.y,d.y,u),Lt(c+l.boom.z,d.z,u)),n.quaternion.slerp(l.rotation,1-u),n.fov=Lt(l.fov,n.fov,u),n.updateProjectionMatrix(),u>=1&&(s.change=null)}(s.boom??(s.boom=new F)).set(n.position.x-o,n.position.y-a,n.position.z-c);let h=U(.89*this.aspect/1.68,.33,.92),f=U(-n.rotation.y*.14,-(1-h)*.48,(1-h)*.48);this.sky.repeat.set(h,.824),this.sky.offset.set((1-h)*.5+f,U(.099+(n.rotation.x+.39)*.36,.002,.176))}follow(t,e){let n=this.camera,s=t.course,r=this.cameraState,o=(S,A,C=8)=>r[S]=r[S]===void 0?A:Yt(r[S],A,C,e);if(t.pipe)return this.pipeCamera(t,o);let a=this.settings.lowMotion?0:1,c=t.s,l=t.turn,h=o("fast",t.rush?1:t.boost?.6:0,3),f=Math.atan((s.center(c+9)-s.center(c-6))/15),u=o("head",f,9),d=U(t.h/5,0,1),g=4.87+d*.48+Math.max(0,1.2-this.aspect)*1.4,x=-.398+((s.slope(c+9)-s.slope(c-7))/16+.218)*.5-.025*d,m=o("roll",.05*l*a,6),p=s.slope(c)+4.46+o("y",t.h*.885+Math.max(0,t.h-6)*.099,22)-(.25*h+.15*(t.squat||0))*a,y=s.center(c)+t.x,_=o("lead",l*.53,10);n.position.set(y-g*Math.sin(u)-_,p,-c+g*Math.cos(u));let v=o("pitch",x,6);n.rotation.set(v,-u-l*.066+U(t.x*.0045,-.07,.07),m,"YXZ"),n.fov=60+Math.max(0,1-this.aspect)*9+a*(h*5.25+t.tuck*1.8+d*1.75),s.megaPark&&this.parkCamera(t),t.fall&&this.tumbleCamera(t,f),n.updateProjectionMatrix();let M=this.sky,w=U(.89*(this.aspect/1.68),.33,.92),T=s.megaPark?.824:1.99+Math.max(0,1.5-this.aspect)*.19;M.repeat.set(w,T);let P=s.megaPark?-n.rotation.y*.14:-n.rotation.y*.105,b=s.megaPark?U(.099+(n.rotation.x+.39)*.36,.002,1-T):1-T-.131+(n.rotation.x+.397)*.63;M.offset.set((1-w)*.5+U(P,-(1-w)*.48,(1-w)*.48),b),this.placeShadow(t,f)}tumbleCamera(t,e){let{camera:n,aspect:s}=this,{fall:r,course:o}=t,a=_t(U(r.age/.42,0,1))*_t(U(t.crash/.57,0,1)),c=(t.pipe?t.pipe.direction:r.cameraSide)*(.7+.32*r.age/r.duration)-e,l=z1(t),h=H1(t,l),f=(4.36+.32*r.severity+h)*Math.max(1,.86/s),u=n.position,d=n.getWorldDirection(this.aim).multiplyScalar(6).add(u);if(this.settings.lowMotion){l.y+=.58,n.lookAt(d.lerp(l,.65*a));return}let g=n.rotation.z;u.x=Lt(u.x,l.x+f*Math.sin(c),a),u.z=Lt(u.z,l.z+f*Math.cos(c),a),u.y=Lt(u.y,l.y+f*.47-(r.centroid.y-.75)*.55,a),V1(o,u,l),l.y+=.43,d.lerp(l,a),n.lookAt(d);let x=r.contacts.at(-1),m=(r.age-x.time)*28,p=Math.sin(m)*Math.exp(-m*.43)*x.power;n.rotateZ(g*(1-a)+r.side*(.036*a+.105*p)),n.fov=Lt(n.fov,54+Math.max(0,1-s)*8,a)+p*4}parkCamera(t,e=null){let{camera:n,aspect:s}=this,{s:r,x:o,h:a,rail:c}=t;if(e===null&&(n.position.z+=.46),e===null&&!this.settings.lowMotion&&t.time<2.2){let j=1-_t(U((t.time-.2)/2,0,1));n.position.z+=j*3.4,n.position.y+=j*1.45,n.rotation.x+=j*.145,n.fov+=j*9}if(t.air?.gap&&e===null){let j=_t(U(t.air.t/.85,0,1))*_t(U(a/12,0,1));n.position.z+=j*3.5,n.position.y+=j*2.8,n.rotation.x-=j*.152,n.fov+=j*5;let nt=t.air.gap.jump;if(nt){let ht=nt.id==="lava"||nt.id==="express",mt=n.position,zt=ht&&!this.settings.lowMotion?j*_t(U((t.air.gap.lastRing+30-r)/42,0,1)):0,Ft=2.9*zt,pt=1-_t(U((Math.abs(r-t.air.gap.gate)-12)/21,0,1));mt.x+=Ft*U((Ie-1-o)/3,0,1)-pt*o*.49,mt.y+=zt*(nt.id==="lava"?5.35:3.05)-pt*Math.abs(o)*.19;let W=n.getWorldDirection(this.aim).multiplyScalar(9).add(mt),X=U(.2+t.air.t*2,0,1)*_t(U(a/7,0,1));W.x=Lt(W.x,o,X),W.y=Lt(W.y,t.course.slope(r)+a+1.53,X),W.z=Lt(W.z,-r-1.24,X),n.lookAt(W)}}if(!c?.stunt)return;let l=t.grind,h=_t(U(Math.min(l.progress,1-l.progress)/.175,0,1)),{lo:f,t:u}=as(c,l.distance),d=c.path[f].up,g=c.path[f+1].up,x=Lt(d[0],g[0],u),m=Lt(d[1],g[1],u),p=Lt(d[2],g[2],u),y=e!==null,_=(y?.82:1)*Math.max(1,.79/s),v=t.course.slope(r)+a,M=c.hand,w=y?e===0?Math.sin(l.progress*Math.PI*2)*.28:e===2?-.21:.1:0;if(c.runIn){let j=c.runIn.jump.id==="falls",nt=m>0?p/m:0,ht=j?U(-nt/1.65,0,1):0,mt=Math.min(1,l.distance/18)*_t(U((c.length-l.distance)/14,0,1)),zt=j||l.shortcut?-.88:-.12,Ft=(e===1?1.19:e===0?zt:e===2?.24:this.settings.lowMotion?0:j?.48:.29)*M,pt=j?9.25:7.6,W=pt*Math.cos(Ft),X=n.position,dt=y?this.aim.set(o,v+.78,-r):n.getWorldDirection(this.aim).multiplyScalar(6.3).add(X),Dt=as(c,Math.max(0,l.distance-W),l.offset),wt=t.course.slope(Dt.s)+Dt.h-v,qt=3.55+ht*2+Math.max(-1.7,wt*.8);X.x=Lt(X.x,o+pt*Math.sin(Ft),mt),X.y=Lt(X.y,v+qt,mt),X.z=Lt(X.z,-r+W*(1-.51*ht),mt),dt.x=Lt(dt.x,o,mt),dt.y=Lt(dt.y,v+1.37+.52*ht,mt),dt.z=Lt(dt.z,-r-.5,mt),n.lookAt(dt),n.fov=Lt(n.fov,(y?52:67)+Math.max(0,1-s)*10,mt);return}if(c.secret){let j=c.secret==="ice",nt=j?4.8:7,ht=as(c,Math.max(0,l.distance-nt)),mt=as(c,Math.min(c.length,l.distance+4.5)),zt=(j?0:1.86)*M,Ft=n.position,pt=this.aim;y?pt.set(o,v+.72,-r):n.getWorldDirection(pt).multiplyScalar(7).add(Ft);let W=j?2.65:3.45,X=j?0:zt*(y?e===1?-1.77:e===0?1.32:-.48:.94);Ft.x=Lt(Ft.x,ht.x+X+W*x,h),Ft.y=Lt(Ft.y,t.course.slope(ht.s)+ht.h+W*m+(j?.26:.84),h),Ft.z=Lt(Ft.z,-ht.s+W*p,h),pt.x=Lt(pt.x,Lt(o,mt.x,.25)+x*.73,h),pt.y=Lt(pt.y,Lt(v,t.course.slope(mt.s)+mt.h,.21)+m*.7+.54,h),pt.z=Lt(pt.z,Lt(-r,-mt.s,.25),h),n.lookAt(pt),n.fov=Lt(n.fov,(j?78:65)+Math.max(0,1-s)*10,h);return}let T=c.loop?1.47+w:.13+w,P=_*(c.loop?7.2:6.6),b=Math.sin(T)*M*P,S=Math.cos(T)*P,A=b*x+.45*m+S*p,C=c.loop?2.68-A*.81:Math.max(2.53,2.28-A),L=b+x*C,N=.45+m*C,V=S+p*C,B=n.position,Y=y?this.aim.set(o,v+.79,-r):n.getWorldDirection(this.aim).multiplyScalar(6.1).add(B),G=n.rotation.z;B.x=Lt(B.x,o+L,h),B.y=Lt(B.y,v+N,h),B.z=Lt(B.z,-r+V,h),Y.x=Lt(Y.x,o+x*.78,h),Y.y=Lt(Y.y,v+m*.78+.45,h),Y.z=Lt(Y.z,-r+p*.78,h),n.lookAt(Y),n.rotateZ(G*(1-h)),n.fov=Lt(n.fov,(y?49:62)+Math.max(0,1-s)*9,h)}syncRail(t){let e=t.rail?.bridge?t.rail:t.air?.transfer?.rail,n=t.grind?.next;e!==this.litRail&&(this.litRail=e,this.line=this.changeGuide(this.line,t.course,e,!1)),n!==this.previewRail&&(this.previewRail=n,this.preview=this.changeGuide(this.preview,t.course,n,!0))}changeGuide(t,e,n,s){if(t&&(this.scene.remove(t),t.geometry.dispose()),!n)return null;let r=a1(e,n,(e.city?this.mixed:this.park).static,s);return this.scene.add(r),r}pipeCamera(t,e){let{camera:n,sky:s,aspect:r}=this,{course:o,s:a,x:c,pipe:l}=t,h=Math.sin(l.angle),f=this.settings.lowMotion?0:1,u=_t(U(l.height/19,0,1)),d=t.rail?.bridge,g=d?t.grind.incoming.transfer:t.air?.transfer,x=e("onLine",d?1:0,10),m=t.air?.approach?.hop,p=this.cameraState.drop=d||m?.44:g&&!t.air.approach?Math.max(this.cameraState.drop||0,1-_t(U((t.remainingAir-.065)/.86,0,1))):0,y=g?l.direction*(1-2*p):U((c-l.offset)/Vt.rim,-1,1),_=y*y,v=f*(1-_t(U((t.time-.32)/1.45,0,1))),M=e("fast",t.rush?1:0,4),w=e("span",u,7),T=f?w:0,P=l.multi&&f?1-_t(U((t.time-.25)/1.03,0,1)):0;l.multi&&this.horizon.set(105+70*P,171+62*P);let b=e("fly",g?1:0,7)*f,S=6.45-_*.91+v*3.9+Math.max(0,1.25-r)*2.3+62*P**1.6-b*.24-x*.69,A=g?l.direction*Lt(-.52-.45*T,.39,p):y*(-.45*_+T*1.22);if(d){let mt=Yi(t.rail,t.grind.progress+8/t.rail.len);A=Math.atan2(c-mt.x,10)*(.34+f*.57)}else if(m){let mt=t.air.approach.rail;A=Math.atan2(c-mt.x,Math.max(17,mt.s-a))*(.4+f*.6)}let C=e("yaw",A-t.turn*.091*f,d||m?5:8),L=c-h*.61,N=o.slope(a)+t.h+.68*Math.cos(l.angle),V=[1,3,7].includes(g?.rail?.shape),B=.615+w*(f?.219:.08)-_*.037+P*.16+b*.062+x*(V?.174:-.114),Y=e("lift",B,10),G=e("follow",t.turn*.119-.075*y*_,6)*f;n.position.set(L+Math.sin(C)*S,N+Math.tan(Y)*S,-a+Math.cos(C)*S);let j=.156+v*.065-w*.081+P*.037;n.rotation.set(-Y+j,C-G,e("roll",t.turn*.052*f,6),"YXZ"),n.fov=64+Math.max(0,1-r)*8+f*(v*1.5+M*3.1+_*1.5+w*3+P*10+b),t.fall&&this.tumbleCamera(t,0),n.updateProjectionMatrix();let nt=U(.91*r/1.75,.29,.94),ht=l.multi?1.66:1.75;s.repeat.set(nt,ht),s.offset.set((1-nt)*.5+U(n.rotation.y*-.17,-(1-nt)*.49,(1-nt)*.49),1-ht-.165-w*.081),this.placeShadow(t,0)}looseShadow(t){let{boardShadow:e}=this;e.visible=!1;let n=t.fall?.loose;if(!n)return;let{x:s,y:r,z:o}=n.position,a=(d,g)=>_s(t.course,t.first||0,d,g),c=a(s,o),l=Math.max(0,r-c);if(l>7||r<c-.22)return;let h=Math.atan((a(s,o-.1)-a(s,o+.1))/.2),f=Math.atan((a(s+.1,o)-a(s-.1,o))/.2);if(!Number.isFinite(h+f))return;e.visible=!0,e.position.set(s,c+.065,o),e.rotation.set(h,0,f,"XYZ"),e.rotateX(-Math.PI/2);let u=Xu.set(1,0,0).applyQuaternion(n.orientation);e.rotateZ(Math.atan2(u.x,u.z)),e.scale.set(.48+.08*l,.4+.55*Math.hypot(u.x,u.z),1),e.material.opacity=.47/(1+l)*(t.fall.recovery?.weight??1)}placeShadow(t,e){let{course:n,s}=t,r=n.center(s)+t.x;if(this.looseShadow(t),t.rail?.stunt||n.inGap?.(s)){this.shadow.visible=!1;return}if(t.fall){let{surface:f,centroid:u,clearance:d}=t.fall,g=Math.max(0,u.y+d-.47),x=1.23+g*.16;this.shadow.visible=!0,this.shadow.scale.set(x,x*.93,1),this.shadow.position.set(u.x,.063,u.z).applyQuaternion(f),this.shadow.position.add(this.aim.set(r,n.slope(s)+t.h-d,-s)),this.shadow.quaternion.copy(f),this.shadow.rotateX(-Math.PI/2),this.shadow.material.opacity=.56/(1+g*.8);return}if(t.pipe){if(this.shadow.visible=!t.air&&!t.rail,!this.shadow.visible)return;let f=t.pipe.angle,u=Math.atan((n.slope(s+1)-n.slope(s-1))*.5);this.shadow.position.set(r-Math.sin(f)*.055,n.slope(s)+t.h+Math.cos(f)*.06,-s),this.shadow.rotation.set(u,0,f,"XYZ"),this.shadow.rotateX(-Math.PI/2),this.shadow.rotateZ(-t.turn*1.12),this.shadow.scale.set(1,1,1),this.shadow.material.opacity=.51;return}let o=t.air||t.rail?n.bank(t.x,s):t.h,a=Math.max(0,t.h-o);this.shadow.scale.set(.73+a*.087,.76+a*.032,1),this.shadow.position.set(r-this.key.position.x*(.019+a*.032),n.slope(s)+o+.072,-s+.081+a*.11);let c=n.bank(t.x+.5,s)-n.bank(t.x-.5,s),l=n.floor(t.x,s+.5)-n.floor(t.x,s-.5);if(t.ramp){let f=n.objects[t.ramp.id];c=li(f,s,t.x+.5)-li(f,s,t.x-.5),l+=li(f,s+.5,t.x)-li(f,s-.5,t.x)}l-=c*Math.tan(e);let h=new F(-c,1,l).normalize();this.shadow.quaternion.setFromUnitVectors(new F(0,0,1),h),this.shadow.rotateZ(e+.22-(t.yaw??t.turn*.85)),this.shadow.material.opacity=.42-U(a*.054,0,.39),this.shadow.visible=!0}beginReplay(){let{tilt:t,rise:e,lean:n,slide:s}=this.rider;this.riderState={tilt:t,rise:e,lean:n,slide:s};let r=[this.spray.track,this.spray.puffs,this.collect.glow,this.collect.tokens,...this.collect.hoops,...this.trails.sides.map(o=>o.mesh)];this.filmHidden=r.filter(o=>o.visible);for(let o of this.filmHidden)o.visible=!1}endReplay(){for(let t of this.filmHidden)t.visible=!0;Object.assign(this.rider,this.riderState),this.filmHidden=this.riderState=null}renderReplay(t,e,n,s,r,o,a){let{course:c,s:l}=t;this.track(c,l,!0,t.preview),this.syncRail(t);let h=Math.atan((c.center(l+2)-c.center(l-2))*.25);this.placeShadow(t,h),this.rider.update(t,2);let f=this.camera,u=n===0?(.68+3.22*e)*s:n===1?1.24*s:.12;if(o&&n===0&&(u=s*(.36+1.52*e+1.93*_t(U((e-.74)/.26,0,1)))),o&&t.rail?.stunt&&t.grind.distance<21&&(u=Lt(-Math.atan2(t.x-t.rail.x,5),u,_t(U((t.grind.distance-8)/13,0,1)))),t.rail?.runIn||t.air?.gap?.jump?.grind){let P=t.rail?.runIn?.s??t.air.gap.s;u*=_t(U(Math.abs(l-P)/17,0,1))}if(t.air?.gap?.jump){let P=Math.abs(l-t.air.gap.gate),b=_t(U((P-18)/12,0,1)),S=-.08*t.x+U(u,-.33,.33),A=_t(U((Math.abs(t.x)-11)/5,0,1));u=Lt(S,u,b*(1-A))}if(t.pipe&&(u=n===0?(.28+2.55*e)*s:n===1?1.45*s:.52*s),r){let P=r.rail?U((e-.095)/.81,0,1):U(1+(r.target-t.x)*s/r.distance,0,1),b=_t(P);n===0&&(u=(1.4+(Math.PI*2-2.8)*b)*s),n===1&&(u=1.38*(1-2*_t(U((P-.52)/.44,0,1)))*s),n===2&&(u=.36*(1-2*b)*s)}a&&(u=(n===0?.54+2.03*e:n===1?1.44:.58)*a);let d=u-h,g=t.pipe?.angle||0,x=this.aim.set(c.center(l)+t.x-.78*Math.sin(g),c.slope(l)+t.h+.85*Math.cos(g),-l),m=t.fall?_t(U(t.fall.age/.18,0,1))*_t(U(t.crash/.52,0,1)):0,p=0;if(m){let P=z1(t);p=H1(t,P),x.lerp(P,m)}let y=((n===2?5.5:5.1)+p)*Math.max(1,.79/this.aspect),_=(n===2?2.52:.7+.78*Math.cos(u))+(t.pipe?1.15*t.pipe.height/(t.pipe.height+9):0),v=y,M=_;if(o?.secret&&n===2&&(M+=Math.max(0,.82/this.aspect-1)*1.65),r?.rail){let P=t.rail||t.air?.transfer?.rail||r.rail,b=_t(U(1+Math.min(l-P.s,P.s+P.len-l)/11,0,1))*(t.fall?1-_t(U(t.fall.age/.65,0,1)):1),S=_t(U((Vt.radius+.85-t.h)/3.6,0,1)),A=[1,3,7].includes(P.shape),C=Lt(Math.atan2(_,y),A?.71+.28*S:.38+.28*S,b),L=Math.hypot(y,_);v=L*Math.cos(C),M=L*Math.sin(C)}f.position.set(x.x+Math.sin(d)*v,x.y+M,x.z+Math.cos(d)*v),(t.fall||a||t.pipe&&!r&&!t.rail)&&V1(c,f.position,x),f.lookAt(x.x,x.y-.06,x.z),f.fov=(n===2?51:47)+m*3,t.rail?.stunt&&this.parkCamera(t,n),f.updateProjectionMatrix();let w=U(this.aspect*.42,.26,.87),T=c.megaPark?.69:n===2?1.85:1.3;this.sky.repeat.set(w,T),this.sky.offset.set((1-w)*(.5-.43*Math.sin(d)),c.megaPark?.25:1-T-.095),this.spray?.drawImpacts(t,f,this.settings.lowMotion),this.draw(t)}event(t,e,n){let s=this.spray;e==="rebase"&&(s.rebase(n),this.trails.reset()),e==="rail"&&t.rail?.bridge&&s.spray(t,43,1.26,"rail"),e==="railPop"&&s.spray(t,n.sweet?69:33,1.25,"rail"),e==="land"&&s.spray(t,Math.round(14+82*n.impact),.55+.96*n.impact),e==="jump"&&s.spray(t,29,.97),e==="clipGate"&&s.spray(t,47,1.13,"rail"),e==="signature"&&!this.settings.lowMotion&&s.spray(t,27,1.35,"gold"),e==="gust"&&!this.settings.lowMotion&&s.spray(t,65,1.75),e==="airBoost"&&s.spray(t,68,1.22,"rush"),e==="linked"&&!this.settings.lowMotion&&s.spray(t,62,1.92,"gold"),e==="transfer"&&s.spray(t,n.steps===2?65:32,1.3,"rush"),e==="alley"&&s.spray(t,15,.99,"rush"),e==="specialDone"&&s.spray(t,12,.74,"gold"),e==="secretMove"&&s.spray(t,54,1.56,"rush"),e==="dareWin"&&s.spray(t,n.jackpot?90:32,1.45,"gold"),e==="hoop"&&s.spray(t,37,1.69,"gold"),e==="bolt"&&s.spray(t,14,.75,"gold"),e==="rush"&&s.spray(t,40,1.33,"rush")}grindContact(t){let e=this.grindShadow;if(e.visible=!!t.rail&&!t.grind.loft,!e.visible)return;let{stunt:n,bridge:s,loop:r}=t.rail,{root:o,slope:a}=this.rider;e.quaternion.copy(o.quaternion),n||e.rotateX(s?t.grind.pitch:a.rotation.x),e.position.copy(o.position),e.translateY(s?.019:.006),e.rotateX(-Math.PI/2),e.scale.set(r?1:s?.45:.74,r?.84:s?.35:.52,1),e.material.opacity=s?.85:.72}draw(t){if(t.course.region&&this.weather?.update(t),this.sections){t.course.pipes>1&&f1(this.sections,this.camera.position);for(let{userData:e}of this.sections.values())e.lift?.(t.time),e.ride?.(t),e.obstacle?.(t,!!this.settings?.lowMotion)}this.grindShadow&&this.grindContact(t),this.sunShadow?.update(t,this.rider,this.shadow,this.key),this.haze?.update(t.course,this.camera,this.sky),this.renderer.render(this.scene,this.camera)}scrub(t){this.cameraState={},this.track(t.course,t.s,!1,t.flow?.next),this.syncRail(t),this.pose(t,2),this.rider.update(t,2),this.collect.update(t),this.spray.puffs.count=0,this.spray.drawImpacts(t,this.camera,this.settings.lowMotion),this.draw(t)}render(t,e){this.track(t.course,t.s,!1,t.flow?.next),this.syncRail(t),this.pose(t,e),this.rider.update(t,e),this.collect.update(t),this.spray.update(t,e,this.settings.lowMotion,this.camera),this.trails.update(this.rider,t,e,this.settings.lowMotion),this.draw(t)}};var it=i=>document.getElementById(i),jn=i=>Math.round(i).toLocaleString("en-US"),Ts=(i,t)=>i.style.setProperty("--fill",t.toFixed(3)),ne=(i,t)=>{i.textContent!==t&&(i.textContent=t)},Le=(i,t)=>{i.hidden===!!t&&(i.hidden=!t)},Ve=i=>"<kbd>"+i+"</kbd>";function fa(i,t="pop"){i.classList.remove(t),i.offsetWidth,i.classList.add(t)}function xS(i,t){return(t?"":Ve(i.key)+" ")+i.action}function yS(i,t){let e=i.air,n=e.gap,s=n?.jump;if(!s||e.signature)return"";if(e.hit)return Math.abs(i.x)>Ie?(i.x<0?"\u2192":"\u2190")+" Steer to centre":"Back on line";if(s.grind)return"";if(s.id==="lava"){if(e.boosted||i.s>n.lastRing+33)return"";if(ho(i))return t?"Tap Boost now!":"Space \xB7 Boost now!"}else if(i.s>=n.gate)return"";return(t?"":s.key+" \xB7 ")+s.action}function vS(i,t,e,n){let s=i.difficulty==="pro"?"Tap ":"Hold ";if(i.flow){if(i.pipe)return"";let r=i.course,o=r.routes.find(c=>c.s>=i.s&&c.s-i.s<=Zc);if(o&&!i.ramp){let c=o.hand<0?"\u2190":"\u2192";return(n?"Tilt ":e?"Carve ":"")+(e?c:Ve(c))+" for the cyan diamond"}let a=r.gaps.find(c=>c.jump&&c.start>=i.s&&c.start-i.s<124);return a?xS(a.jump,e):i.flow.pot&&!i.ramp&&i.s<r.pipeStart-115?(e?"Tap Bank":Ve("E")+" Bank")+" or risk the next landing":i.s>r.pipeStart-110?i.flow.armed||t.grind?"Rail lined up":e?"First rail lined up":"First rail automatic  \xB7  "+Ve("G")+" to hop":i.ramp&&r.objects[i.ramp.id].gap?"Aim through all three rings":r.tail&&i.s<qe?r.gaps[0]?.s<r.tracks[0].s?"Canyon ahead  \xB7  Hit all three rings":"Straight ahead  \xB7  "+r.tracks[0].name:r.tracks.some(c=>c.s>i.s&&c.s-i.s<55)?"Ride through the centre gate":r.gaps.some(c=>c.s>i.s&&c.s-i.s<88)?"Canyon ahead  \xB7  Aim for the rings":""}return i.course.megaPark?i.s<43?"Go straight for the loop":i.ramp&&i.course.objects[i.ramp.id].gap?"Aim through all three rings":i.s>176&&i.s<222?e?s+"Wild + Spin":s+Ve("B")+" + "+Ve("Z")+" through the jump":i.s>380&&i.s<443?e?"Tap Bank or keep linking":Ve("E")+" Bank bonus  \xB7  "+Ve("Q")+" Rewind 5s":i.s>817&&i.s<866?"Try a side jump or rail":"":i.course.id==="clouds"?i.s<38?e?s+"Wild as you take off":s+Ve("B")+" as you take off":i.s>131&&i.s<158?e?"Try Backflip and Spin together":"Try "+Ve("Z")+" + "+Ve("X")+" together":i.s>226&&i.s<267?e?"Tap Jump in the air to boost":Ve("Space")+" Boost again in the air":i.s>339&&i.s<377&&!e?Ve("1")+" \u2013 "+Ve("8")+" Pick your tricks":"":i.course.index!==0?"":i.s<39&&!e?Ve("\u2190")+Ve("\u2192")+" Carve  \xB7  "+Ve("Space")+" Jump":i.s<39&&e?n?"Tilt to carve  \xB7  Tap Center to reset":"Carve with the arrows or tap Tilt":i.s<56?e?"Tap Pop near the lip for more air":Ve("Space")+" Pop near the lip for more air":i.s>92&&i.s<132&&!i.rail?"Line up with the rail to slide":i.s>158&&i.s<195?e?"Tap Jump anywhere":Ve("Space")+" Jump anywhere":i.s>250&&i.s<287?"Ride up either bank for a wall air":i.s>390&&i.s<427?"Try a grab and a spin together":i.s>736&&i.s<772?e?"Tap Jump on a ramp for extra air":Ve("Space")+" On the ramp for extra air":""}var Yu=class{constructor(t,e){this.touch=e,this.settings=t;let n=e?"Land":"\u2193";this.landingLabels={square:"Ease off arrows",hurry:"Release now!",loose:"Off balance",ride:"Release on green",prepare:"Release tricks",release:"Release tricks!",safe:"Board level",late:"Too late!",early:"Too early!",held:"Release first!",short:"Unfinished trick",finishing:"Finishing trick",rescue:e?"Boost now!":"Space \xB7 Boost!",ready:"Tap "+n+" on green",stomp:"Tap "+n+" now!",good:"Landing set",perfect:"Perfect!"},this.releaseAndTap="Let go, then "+n,this.progress=it("distance").querySelector(".progress"),this.bar=it("meter"),it("railTrack").style.setProperty("--gold",Ki*100+"%"),this.grindButton=document.querySelector("[data-hold=grind]"),this.jumpButton=document.querySelector("[data-hold=jump]"),this.railButtons=["flip","front","wild"].map(r=>document.querySelector("[data-hold="+r+"]")),this.spans=[...it("keyline").children],this.arrows=["left","right"].map(r=>document.querySelector("[data-hold="+r+"]")),this.reset();let s="";for(let r=0;r<52;r++){let o=Math.random()*52-26+r%2*180;s+=' <i style="--dir:'+o+"deg;--t:"+(Math.random()*.35+.32)+"s;--d:-"+Math.random()+'s"></i>'}it("rushFlash").innerHTML=s}reset(){this.holdUntil=0,this.pickupEnd=0,this.tipText="",this.flashUntil=this.noteEnd=this.jackpotEnd=0,this.offer=this.region=null,it("dare").hidden=it("region").hidden=!0,this.pipeMode=null,this.cue="",this.mapState="";for(let t of this.arrows)t.classList.remove("aim");this.fallUntil=0,it("landing").dataset.cue="",delete it("landing").dataset.balance,delete it("hud").dataset.counter;for(let t of["pipeHud","pumpCue","pipeCombo","landing","stomp"])it(t).hidden=!0;it("hud").classList.remove("fallen"),it("trick").classList.remove("wipeout");for(let t of["tip","pickup","trick","chain","rushLabel","bank","bankNote"])it(t).hidden=!0;it("rushFlash").classList.remove("active"),it("keyline").style.opacity="1"}popup(t,e,n,s=!1,r=!1){let o=it("trick");o.hidden=!1,o.classList.toggle("air",!!s);let a=t.length>19?"true":"false";o.dataset.wide!==a&&(o.dataset.wide=a),it("trickInfo").classList.toggle("signal",r),ne(it("trickInfo"),e||""),ne(it("trickName"),t),ne(it("points"),n||""),s||fa(o)}pickup(t,e){this.pickupEnd=e+.8;let n=it("pickup");n.hidden=!1,ne(n,t),fa(n)}event(t,e,n){let s=t.time;if(e==="score"){this.holdUntil=s+(n.moves>=3?1.55:1.22);let r=n.ring?"Ring bonus":n.pop?"Super pop":n.style?"Fresh trick":n.clean?"Clean landing":"Landed",o=n.moves>=2?n.moves+" moves  \xB7  "+(n.clean?"Clean landing":"Landed"):r,a=n.name;if(n.stunt&&(o=(n.gold?"Gold exit":n.stunt.name)+"  \xB7  "+n.moves+" moves"),n.gap&&(o=n.gap.width+" m gap  \xB7  "+(n.rings===3?"Perfect rings":n.rings+"/3 rings")),n.wall){let c=n.wall.transfer;o=n.wall.complete?"All 5 pipes!":c?c.distance+" m gap":n.wall.above.toFixed(1)+" m air",n.wall.rail&&!n.wall.complete&&(o=Math.round(n.wall.rail.distance)+" m grind"),n.wall.complete&&this.pickup("Park bonus!",s),n.moves?(o+="  \xB7  "+n.moves+(n.moves===1?" move":" moves"),fa(it("pipeCombo"),"linked")):n.wall.perfect&&(a="Perfect pop")}if(t.flow&&n.moves){let c=t.flow.moves;Math.floor(c/50)>Math.floor((c-n.moves)/50)&&(this.pickup(jn(c)+" moves linked!",s),fa(it("pipeCombo"),"linked"))}n.perfect&&(o="Perfect +"+Cs*100+"%"+(n.moves?"  \xB7  "+n.moves+(n.moves===1?" move":" moves"):"")),n.signature&&(o=n.signature+"  \xB7  "+(n.perfect?"Perfect +"+Cs*100+"%":n.rings===3?"Perfect rings":n.moves+" moves")),n.saved&&(o="Saved!  \xB7  "+n.saved+"\xB0 skid"),this.popup(a,o+(n.multiplier>1?"  \xD7"+n.multiplier:""),"+"+jn(n.pts))}else if(e==="skid")this.pickupEnd=this.holdUntil=0;else if(e==="save"&&this.holdUntil<=s)this.pickup("Saved!",s);else if(e==="banked"||e==="bankLost"){let r=e==="bankLost",o=it("bankNote");this.noteEnd=s+1.78,o.classList.toggle("lost",r),ne(o,r?this.touch?"Bonus lost \xB7 Rewind?":"Bonus lost \xB7 Q to retry":"Banked +"+jn(n.pts)),Le(o,!0),fa(o)}else if(e==="dareWin"||e==="dareMiss"){let r=e==="dareWin";if(r||n.pts){let o=jn(n.pts);n.jackpot&&(this.jackpotEnd=s+1.58),this.pickup(r?(n.jackpot?"Jackpot +":n.pts===5e3?"Prize ":"Doubled! ")+o:"Lost "+o,s),it("dare").dataset.result=r?"won":"lost",fa(it("dare"),"resolved")}}else if(e==="stunt"&&n.secret)this.pickup("Secret route!",s);else if(e==="secretMove")this.pickup(n.move+"!",s);else if(e==="lap")this.pickup(t.course.region.name+"!",s);else if(e==="stuntCharge")this.pickup(n.sweet?"Gold exit!":"Pop loaded!",s);else if(e==="gap")this.pickup(n.jump?n.name+"!":n.width+" m gap!",s);else if(e==="signature")this.pickup(n+"!",s);else if(e==="gust")this.pickup("Updraft!",s);else if(e==="clipGate")this.pickup("Clipped!",s);else if(e==="shortcut"&&n.runIn)this.pickup("High branch!",s);else if(e==="perfectCatch")this.pickup("Perfect rail +"+Cs*100+"%!",s);else if(e==="crash"){this.pickupEnd=this.flashUntil=0,this.holdUntil=this.fallUntil=s+Math.max(1.6,n.duration+.1);let r=n.reason==="missed"?this.touch?"Tap Land on green":"Tap \u2193 on green":Sa[n.reason],o=n.lost&&(t.flow||t.pipe)?"  \xB7  "+jn(n.lost)+(n.lost===1?" move":" moves")+" lost":"";n.bonus&&ne(it("bankNote"),"Lost "+jn(n.bonus)+" bonus");let a=n.detached?"Board off!  \xB7  ":"",c=n.recover==null?"Straighten sooner":n.recover?(this.tilt?"Tilt ":"Tap ")+(n.recover<0?"\u2190":"\u2192")+" sooner":this.tilt?"Level your phone":"Let go of arrows";this.popup(n.reason==="edge"?"Caught an edge!":n.rail?"Rail wipeout!":"Wipeout!",a+(n.reason==="edge"?n.angle+"\xB0  \xB7  "+c:r)+o,this.touch?"Tap rewind to retry":"Q  Rewind   \xB7   Y  Replay")}else e==="pump"&&this.pickupEnd<=s?this.pickup("Pumped!",s):e==="alley"?this.pickup("Alley-oop!",s):e==="railAim"?this.pickup(n.name+"!",s):e==="railCharge"?this.pickup("Kicker charged!",s):e==="rail"&&n?.bridge?this.pickup(t.grind.number>1?"Rail "+t.grind.number+" linked!":"Locked on!",s):e==="railPop"?this.pickup(n.hop?n.sweet?"Gold hop!":"Rail hop!":n.sweet?"Perfect pop!":"Kick out!",s):e==="transfer"?this.pickup(n.steps===2?"Double transfer!":n.distance+" m transfer!",s):e==="linked"&&!n.complete&&(!t.flow||this.pickupEnd<=s)?this.pickup(n.count+" walls linked!",s):e==="perfectPop"||e==="pipePop"&&n.perfect?this.pickup("Perfect pop!",s):e==="bolt"?this.pickup("+"+n.pts,s):e==="airBoost"&&t.air?.signature!=="Eruption"?this.pickup("Air boost!",s):e==="boost"?this.pickup("Boost!",s):e==="hoop"?this.pickup(t.air?.gap?t.air.rings===3?"Perfect rings!":t.air.rings+"/3 rings":"Ring +350",s):e==="rush"&&(this.pickup("Rush!",s),this.flashUntil=s+1.35)}setupMap(t){let e=it("cityMap").querySelector("svg");e.innerHTML=t.centers.map((n,s)=>`<g transform="translate(${90+n/2},0)">
      <path d="M-13 21Q-13 34 -4 34H4Q13 34 13 21" stroke="${t.colors[s]}"/>
      <text y="54">${s+1}</text><path class="tick" d="M7 47l2.5 2.5L14 44"/>
    </g>`).join("")+'<circle id="cityDot" r="5" fill="#ffdf00" stroke="#071938" />',this.mapLanes=[...e.querySelectorAll("g")]}cityMap(t){let e=t.pipe,n=t.air?.transfer||t.grind?.incoming?.transfer,s=[e.lane,n?.to,e.visited.size,e.direction,e.hits].join(",");if(this.mapState!==s){this.mapState=s,this.mapLanes.forEach((c,l)=>{c.classList.toggle("active",l===e.lane),c.classList.toggle("target",l===n?.to),c.classList.toggle("visited",e.visited.has(l))});let o=n?"Pipe "+(n.from+1)+" \u2192 "+(n.to+1)+" \xB7 "+n.distance+" m":"Pipe "+(e.lane+1)+" \xB7 "+e.visited.size+"/5 visited",a=e.ending?"Next lap":"Wall "+(e.hits+1)+" / "+e.walls;ne(it("cityRoute"),t.flow&&!n?a+" \xB7 Pipe "+(e.lane+1):o),it("pipeHud").dataset.direction=e.direction>0?"right":e.direction<0?"left":""}let r=it("cityDot");r.setAttribute("cx",(90+(t.x+(e.ending&&t.flow&&t.course.tail?t.course.tail.x:0))/2).toFixed(2)),r.setAttribute("cy",(34-13*Math.min(1,t.h/Vt.radius)-15*Math.sqrt(e.height/Vt.boostedMax)).toFixed(2))}pipe(t,e){let n=t.pipe,s=n.hits,r=!!t.air,o=Math.min(s+1,n.walls);if(!n.endless&&!t.flow&&Ts(this.progress,s/n.walls),t.flow||ne(it("distanceText"),n.endless?"Endless  \xB7  Wall "+o:"Wall "+o+" / "+n.walls),n.multi)this.cityMap(t);else{let B=it("pipeDot");B.setAttribute("cx",(42+32*t.x/Vt.rim).toFixed(2)),B.setAttribute("cy",(60-22*Math.min(1,t.h/Vt.radius)-31*Math.sqrt(n.height/Vt.boostedMax)).toFixed(2)),it("pipeGuide").style.transform=n.direction>0?"translateX(64px)":"",it("pipeGuide").style.opacity=n.direction?"1":"0"}let a=r&&t.vh>0&&n.height===n.peak,c=t.rail?.bridge&&t.grind,l=t.air?.approach,h=n.armed||n.autoRail&&!e.left&&!e.right||!!(e.grind&&(!n.direction||n.hasLane())),f=c&&c.progress>=Ki,u=c?.next,d=u&&e.grind,g=u?.dir===1?"left":"right";ne(this.grindButton,c?u?"Hop":"Drop":"Grind");let x=this.spans[7].lastChild,m=c?u?" Hop":" Drop":" Grind";x.textContent!==m&&(x.textContent=m);let p=this.spans[0].lastChild,y=c?" Aim":" Transfer";n.multi&&p.textContent!==y&&(p.textContent=y),ne(it("heightLabel"),c?"Grind":a?"Above lip":r?"Peak air":s?"Last air":"Above lip"),ne(it("heightValue"),(c?c.distance:r?n.peak:n.lastPeak).toFixed(1));let _=n.moves+(c?c.incoming.combo+1+c.moves.length+c.spin.count:t.air?.combo||0);t.flow||Le(it("pipeCombo"),_>0),_&&!t.flow&&(ne(it("linkCount"),n.streak?n.streak+(n.streak===1?" wall":" walls"):"Combo"),ne(it("linkMoves"),_+(_===1?" move":" moves")));let v=it("pumpCue"),M=r?n.transferOption(t):0,w=n.multi&&(!n.direction||n.canCatch(t)),T=w&&!l&&!c&&!h&&(r?M>0:!n.sweetSpot),P=this.settings.hints&&!t.crash&&!n.ending&&(c||(r?M>0||l||w:n.pop!==2));Le(v,P);let b=it("grindOffer");if(Le(b,(T||!!(u&&!d))&&!this.touch),!b.hidden){ne(b.firstElementChild,c?"Space":"G");let B=c?" Drop":" Grind";b.lastChild.textContent!==B&&(b.lastChild.textContent=B)}if(Le(it("railTrack"),!!c),c&&Ts(it("railTrack"),c.progress),this.grindButton.classList.toggle("aim",!!(w&&P&&!h)),this.grindButton.classList.toggle("active",!!(c||l||h&&!r)),this.spans[7].classList.toggle("ready",!!(c||l||h&&!r)),this.touch&&this.arrows.forEach((B,Y)=>B.classList.toggle("aim",!!(P&&(u?u.dir===1-Y*2:!c&&!l&&(M||(n.multi?n.hasLane():!n.pumped))&&n.direction===Y*2-1)))),!P)return;let S=n.direction>0?"right":"left",A=n.direction>0?"\u2192":"\u2190",C=this.touch?"Pop":"Space",L,N,V;c?(L=f?"gold":"grinding",u?(N=this.touch?"Hop":d?"Space":"G",V=this.touch?(f?"Gold \xB7 ":"To the ")+g:(f?"Big hop ":"Hop ")+g):(N=this.touch?"Drop":"Space",V=f?"Gold drop!":(this.touch?"Into pipe ":"Drop into pipe ")+(c.incoming.transfer.to+1))):l?(L=t.air.charged?"charged":"charge",N=t.air.charged?"\u2713":this.touch?"Charge":"Space",V=t.air.charged?"Kicker ready":"Charge kicker"):n.multi&&r&&w&&!M?(L="grind",N=this.touch?"Grind":"G",V="Catch rail"):n.multi&&r?(L=M===2?"skip":S,N=A,V=(this.tilt?"Tilt":"Tap")+(M===2?" again \xB7 Skip to ":" to pipe ")+(n.lane+1+n.direction*M)):n.multi&&h&&!n.sweetSpot?(L="armed",N="\u2713",V=n.direction?"Rail to pipe "+(n.lane+1+n.direction):"Rail lined up"):n.multi&&!n.direction?(L="start",N=this.tilt?"Tilt":"\u2190 \u2192",V=this.tilt?"To transfer":"Hold to transfer"):n.multi&&!n.sweetSpot&&n.hasLane()?(L=S,N=A,V=(this.tilt?"Tilt":"Hold")+" to pipe "+(n.lane+1+n.direction)):n.multi&&!n.sweetSpot?(L="outer",N=this.touch?"Wild":"B",V="Outer wall \xB7 Trick"):(L=n.direction?n.sweetSpot?"pop":n.pumped?n.pop?"loaded":"pumped":S:"start",[N,V]={start:[this.tilt?"Tilt":"\u2190 \u2192","Choose a wall"],left:["\u2190","Pump left"],right:["\u2192","Pump right"],pumped:[C,this.touch?"At blue line":"Pop at blue line"],loaded:["\u2713","Pop ready"],pop:[C,this.touch?"Now!":"Pop now!"]}[L]),this.cue!==L&&(this.cue=v.dataset.cue=L),ne(v.firstElementChild,N),ne(it("cueText"),V)}double(t){let e=t.flow,n=it("dare");if(Le(n,!t.crash),n.hidden)return;let{where:s,goals:r}=bf(t),o=f=>f/1e3+"k",a=t.time<this.jackpotEnd;n.classList.toggle("jackpot",a),ne(it("dareTitle"),a?"Jackpot banked!":"Double or Nothing"),ne(it("prize"),a?"+"+o(64e4):e.pot?o(e.pot)+" \u2192 "+o(2*e.pot):"+"+o(5e3)),ne(it("darePlace"),s),this.offer!==r&&(this.offer=r,n.classList.toggle("long",r.map(f=>f.label).join(" + ").length>=19),this.tasks=r.map(f=>{let u=document.createElement("b");return u.textContent=f.label,u}),it("dareGoal").replaceChildren(...this.tasks));let c=t.air||t.balance?.air,l=c?.entry?.stunt||c?.gap||c?.wall||c?.kind==="mega"||t.rail?.stunt||t.rail?.bridge,h=Mf(r,l?c:null,l?t.grind:null);this.tasks.forEach((f,u)=>f.classList.toggle("done",h[u])),n.classList.toggle("ready",h.every(Boolean))}endlessPark(t){this.double(t);let e=t.pipe?.ending&&t.course.tail?t.course.tail.city.region:t.course.region;if(this.region!==e){this.region=e;let l=it("region");ne(l,e.name),Le(l,!0),l.style.color=e.accent}let n=t.grind,s=t.pipe,r=t.flow.moves+(t.air?.combo||0);n&&(r+=(n.incoming?.combo||0)+n.moves.length+n.spin.count),Le(it("pipeCombo"),r>0),r&&(ne(it("linkCount"),"Combo"),ne(it("linkMoves"),jn(r)+(r===1?" move":" moves")));let o=t.course.lap-+!!(s?.ending&&t.course.tail),a=t.flow.distance,c=a<1e3?Math.floor(a)+" m":(a/1e3).toFixed(2)+" km";ne(it("distanceText"),"Lap "+jn(o)+"  \xB7  "+c)}stunt(t){let e=it("pumpCue");if(Le(e,t.rail?.stunt&&this.settings.hints),e.hidden)return;let n=t.grind,s=n.progress>=rn;Le(it("grindOffer"),!1),Le(it("railTrack"),!0),Ts(it("railTrack"),n.progress);let r=_a(t.rail,n),o=r?"secret":s?"gold":"grinding";this.cue!==o&&(this.cue=e.dataset.cue=o),ne(e.firstElementChild,n.sweet?"\u2713":this.touch?r?"Hop":"Pop":"Space"),ne(it("cueText"),r?t.rail.runIn?"High branch":t.rail.action:n.sweet?"Gold exit!":s?"Pop now!":n.pop?"Tap again on gold":"Pop on gold")}bank(t){let e=t.bank,n=it("bank"),s=!e.links&&!e.queued,r=t.rail?.stunt||t.rail?.bridge||t.air?.combo>0||t.balance?.air.combo>0||t.balance?.spin;if(Le(it("bankNote"),this.noteEnd>t.time&&s),Le(n,!t.finished&&(!s||r&&this.noteEnd<=t.time)),n.hidden)return;let o=e.queued?"true":"false";n.getAttribute("aria-pressed")!==o&&n.setAttribute("aria-pressed",o),ne(it("bankLabel"),t.flow?.pot?"Bank":t.balance?e.queued?"On save":"Bank on save":e.queued?"On landing":s?"Bank on landing":"Bank"),ne(it("stake"),t.atStake?"+"+jn(t.atStake):""),ne(it("factor"),e.links?"\xD7"+t.bankMultiplier:"")}landing(t){let e=it("landing"),n=it("stomp"),s=t.difficulty==="pro",r=t.balance;if(r){let c=r.needsTap&&!r.corrected,l=c?r.side>0?"left":"right":r.leaning?"ease":"sliding";e.dataset.balance!==l&&(e.dataset.balance=l,e.dataset.cue="balance",it("hud").dataset.counter=l,c?it("landAction").innerHTML=(this.tilt?"Tilt ":"Tap ")+Ve(r.side>0?"\u2190":"\u2192")+" to save":ne(it("landAction"),r.leaning?this.tilt?"Level your phone":"Let go of arrows":"Straightening"));let h=c||r.leaning;return ne(it("landTime"),h?r.left.toFixed(2)+" s":Math.ceil(Math.abs(r.angle)*180/Math.PI)+"\xB0"),Ts(e,.5+.48*r.angle/r.limit),Le(e,!0),Le(n,!1),Le(it("pumpCue"),!1),!0}e.dataset.balance&&(delete e.dataset.balance,delete it("hud").dataset.counter);let o=Jp(t);if(t.air&&!t.air.approach&&!t.air.landingRail&&t.remainingAir<.65&&(!o||o==="safe"||o==="perfect"||o==="good")&&Math.abs(ol(t))>.27&&(o="square"),Le(e,o||t.fall),Le(n,this.touch&&s&&o&&o!=="square"),t.fall){let{contacts:c,distance:l,entrySpeed:h,stoppedAt:f}=t.fall;return e.dataset.cue!=="tumble"&&(e.dataset.cue="tumble"),ne(it("landAction"),Math.round(l)+" m tumble"),ne(it("landTime"),f?"Stopped":c.length+(c.length===1?" impact":" impacts")),Ts(e,f?1:Math.min(.97,Math.max(0,1-t.boardSpeed/h))),Le(it("pumpCue"),!1),!0}if(!o)return!1;e.dataset.cue!==o&&(e.dataset.cue=o,ne(it("landAction"),o==="square"&&this.tilt?"Level your phone":s&&o==="release"?this.releaseAndTap:this.landingLabels[o]),n.classList.toggle("now",o==="stomp"),ne(n,On(o)?"Miss":t.air.stomp?"Set":"Land"));let a=t.remainingAir;return Ts(e,1-a/co),ne(it("landTime"),a.toFixed(2)+" s"),Le(it("pumpCue"),!1),!0}update(t,e){let n=t.time;if(t.fall&&(this.fallUntil||this.event(t,"crash",t.fall.info),this.fallUntil=this.holdUntil=n+t.crash+.1),it("hud").classList.toggle("fallen",t.fall?.age<.45),it("trick").classList.toggle("wipeout",n<this.fallUntil&&!t.air&&!t.rail),ne(it("score"),jn(t.score)),this.bank(t),ne(it("speed"),String(t.velocity)),Le(it("chain"),!t.finished&&t.combo>=2),t.combo>=2&&(ne(it("combo"),"\xD7"+t.multiplier),Ts(it("comboTime"),t.timer)),Le(it("rushLabel"),t.rush),Ts(this.bar,t.rush?t.rush/Kd:t.energy),this.pipeMode!==!!t.pipe){this.pipeMode=!!t.pipe;let y=t.difficulty==="pro",_=w=>(100*(1-w/co)).toFixed(2)+"%",v=it("landing");v.style.setProperty("--green",_(y?Rs:Ma)),v.style.setProperty("--gold",_(y?il:Rs)),v.style.setProperty("--end",_(y?0:yn)),it("railTrack").style.setProperty("--gold",(!t.pipe&&t.course.megaPark?rn:Ki)*100+"%"),it("hud").classList.toggle("mega",!!t.course.megaPark),it("hud").classList.toggle("mixed",!!t.flow),Le(it("pipeHud"),this.pipeMode||!!t.flow),Le(it("pipeHeight"),this.pipeMode);for(let w of this.arrows)w.classList.remove("aim");this.mapState="";let M=!!t.pipe?.multi;Le(it("cityMap"),M),it("soloMap").toggleAttribute("hidden",M),M&&this.setupMap(t.course),it("hud").classList.toggle("city",M),it("hud").classList.toggle("pipe",this.pipeMode),it("distance").classList.toggle("endless",t.endless),it("distance").querySelector("use").setAttribute("href",t.endless?"#i-infinity":M?"#i-city":t.pipe?"#i-pipe":t.course.megaPark?"#i-loop":"#i-peak"),this.spans[7].hidden=!M,this.spans[0].lastChild.textContent=M?" Transfer":t.pipe?" Pump":" Carve"}if(t.pipe)this.pipe(t,e);else if(t.course.megaPark&&this.stunt(t),!t.flow){let y=ba(t);Ts(this.progress,Math.min(1,y/t.course.length)),ne(it("distanceText"),Math.max(0,Math.ceil((t.course.length-y)/10)*10).toLocaleString("en-US")+" m")}t.flow&&this.endlessPark(t),it("rushFlash").classList.toggle("active",!this.settings.lowMotion&&!!(t.rush||t.boost)),Le(it("pickup"),this.pickupEnd>n);let s=t.air,r=this.settings.hints&&(this.settings.plays<3||t.course.id==="clouds"||t.course.megaPark),o="";if(s&&!t.finished){let y=fo(s,!0),_=y||s.grip||s.tricks.length||s.special||s.entry?.count||s.signature,v=r?yS(t,this.touch):"",M=ho(t)&&!s.boosted;if(_){let w=s.combo+(s.spin.duration?1:0)+(s.flip.duration?1:0)+(s.special?1:0),T=s.approach?.hop?"To rail "+(s.entry.rails+1)+"  \xB7  ":w>1?w+" moves  \xB7  ":s.pop?"Super pop  \xB7  ":"",P="",b=s.special?.name||(s.gripPose>.25?s.grip:"");if(b&&y?P=y:b&&s.gripPose>.25&&b!==s.grip&&(P=s.grip),s.queue.length){let A=s.queue[0]==="wild"?Ra[t.tour%Ra.length]:s.queue[0];P+=(P?"   \xB7   ":"")+"Next  "+Ds[A].name}let S=s.gap?(s.gap.jump?s.gap.name:s.gap.width+" m gap")+"  \xB7  "+s.rings+"/3 rings":s.t.toFixed(1)+" s airtime";this.popup(b||s.move,v||T+S,P,!0,!!(v&&(M||s.hit)))}else it("trick").hidden=!0,this.settings.hints&&(t.difficulty==="chill"||t.remainingAir>co)&&(v?o=M&&!this.touch?Ve("Space")+" Boost now!":v:o=this.touch?"Tap Wild for tricks":Ve("B")+" Wild tricks",!v&&s.gap&&s.rings<3?o+="  \xB7  "+s.rings+"/3 rings":!v&&!s.boosted&&!s.approach&&(o+=this.touch?"  \xB7  Tap Boost":"  \xB7  "+Ve("Space")+" Air boost"));this.holdUntil=0}else if(t.balance){let y=t.balance;this.popup(y.air.move||"Landing",Math.round(y.start*180/Math.PI)+"\xB0 skid","",!0)}else if(t.rail){let y=t.rail.stunt?t.rail.name:t.rail.bridge?"Rail "+t.grind.number+"/"+Tf+" \xB7 "+t.rail.name:t.rail.curve?"Rainbow slide":"Boardslide",_=Ia(t.grind,!0),v=Math.floor(t.grind.distance??Math.max(0,t.s-t.rail.s))+" m",M=t.rail.secret,w=M&&t.grind.shortcut&&t.grind.progress<.74,T=w?t.rail.move:t.rail.runIn&&!_.length&&t.grind.shortcut?"High branch":_.length?_.slice(-2).join(" + "):t.rail.bridge?"Boardslide":y,P=(t.rail.bridge||t.rail.stunt)&&(!t.rail.runIn||t.grind.outFlip)?(t.grind.outFlip==="front"?"Frontflip":"Backflip")+" ready":"",b=t.rail.runIn?t.rail.runIn.name+"  \xB7  "+v:M?(w?y:"Secret route")+"  \xB7  "+v:_.length||t.rail.bridge?y+"  \xB7  "+v:v;this.popup(T,b,P,!0)}else this.holdUntil<=n&&(it("trick").hidden=!0,this.flashUntil>n?this.popup("Rush!","Double points","",!0):r&&(o=vS(t,e,this.touch,this.tilt)));(this.landing(t)||t.crash)&&(o=""),this.tipText!==o&&(this.tipText=o,it("tip").innerHTML=o,it("tip").hidden=!o);let a=this.settings.hints&&(!!s||!!t.balance||!!t.rail||!!t.pipe||n<(this.settings.plays===0?30:10));it("keyline").style.opacity=a?"1":"0";let c=!!s?.approach,l=!!s&&(c?!s.charged:!s.boosted),h=this.jumpButton,f=!!t.rail;if(this.grinding!==f){this.grinding=f;let y=f?["Tail press","Nose press","Handplant"]:["Backflip","Frontflip","Wild"];[3,5,6].forEach((_,v)=>{this.spans[_].lastChild.textContent=" "+y[v],this.railButtons[v].textContent=y[v]})}let u=t.ramp&&!t.course.objects[t.ramp.id].gap,d=f||!!t.pipe||u,g=_a(t.rail,t.grind),x=l&&ho(t);(this.touch?h:this.spans[1]).classList.toggle("vent",!!x);let m=g||l||u&&t.ramp.ready&&t.ramp.power<1||(t.rail?.stunt?t.grind.progress>=rn:t.rail?.bridge?t.grind.progress>=Ki:!s&&t.pipe?.sweetSpot&&t.pipe.pop!==2),p=g?"Hop":t.rail?.bridge?t.grind.next&&e.grind?"Hop":"Drop":c?l?"Charge":"Ready":l?this.touch?"Boost":"Air boost":s?"Used":d?"Pop":"Jump";if(this.touch)ne(h,p),h.classList.toggle("ready",!!m);else{ne(it("spaceLabel"),p),this.spans[1].classList.toggle("ready",!!m);let y=[e.left||e.right,e.jump,e.spin,e.flip,e.grab,e.front,e.wild,e.grind];this.spans.forEach((_,v)=>_.classList.toggle("held",!!y[v]))}}};var Ku=class{constructor(t,e){this.settings=t,this.url=e,this.playing=!1,this.windLevel=0,this.surfLevel=0,this.grindLevel=0}async unlock(){let t=window.AudioContext||window.webkitAudioContext;if(t){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{let e=this.ctx=new t;this.master=e.createGain(),this.master.connect(e.destination),this.music=e.createGain(),this.music.connect(this.master),this.fx=e.createGain(),this.fx.connect(this.master),this.music.gain.value=0,this.noise=e.createBuffer(1,2*e.sampleRate,e.sampleRate);let n=this.noise.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;this.wind=this.loop("lowpass",490,.2),this.surf=this.loop("bandpass",2600,.65),this.grind=this.loop("bandpass",5100,5.1),this.volume(),e.state==="suspended"&&await e.resume()}catch{this.ctx=null}}}loop(t,e,n){let s=this.ctx,r=s.createBufferSource();r.buffer=this.noise,r.loop=!0;let o=s.createBiquadFilter();o.type=t,o.frequency.value=e,o.Q.value=n;let a=s.createGain();return a.gain.value=0,r.connect(o).connect(a).connect(this.fx),r.start(0,Math.random()),{source:r,filter:o,level:a}}async load(){if(!(this.loading||!this.ctx)){this.loading=!0;try{let t=await(await fetch(this.url)).arrayBuffer();this.buffer=await this.ctx.decodeAudioData(t),this.musicStart()}catch{this.loading=!1}}}musicStart(){if(!this.ctx||!this.buffer||!this.playing||this.track)return;let t=this.ctx.createBufferSource();t.buffer=this.buffer,t.loop=!0,t.loopEnd=Math.min(72,this.buffer.duration),t.connect(this.music),this.track=t,this.offset=this.offset||0,t.start(0,this.offset%t.loopEnd),this.began=this.ctx.currentTime-this.offset,this.volume()}run(t,e=!1){this.playing=t,this.ctx&&((!t||e)&&(this.track&&(this.offset=this.ctx.currentTime-this.began,this.track.stop(this.ctx.currentTime+.04),this.track=null),e&&(this.offset=0),this.activity(0,0,0)),t&&(this.load(),this.musicStart()),this.volume())}volume(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this.settings;this.master.gain.setTargetAtTime(e.sound?.86:0,t,.012),this.fx.gain.setTargetAtTime(e.effects,t,.013),this.music.gain.setTargetAtTime(this.playing?e.music*.86:0,t,.023)}beep(t,e,n,s=.1,r=0,o="sine"){if(!this.ctx||!this.settings.sound)return;let a=this.ctx,c=a.currentTime+r,l=a.createOscillator(),h=a.createGain();l.type=o,l.frequency.setValueAtTime(t,c),l.frequency.exponentialRampToValueAtTime(e,c+n),h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(s,c+.007),h.gain.exponentialRampToValueAtTime(1e-4,c+n),l.connect(h).connect(this.fx),l.start(c),l.stop(c+n+.02)}swish(t,e,n,s=.22,r=0){if(!this.ctx||!this.settings.sound)return;let o=this.ctx,a=o.currentTime+r,c=o.createBufferSource();c.buffer=this.noise,c.loop=n>1;let l=o.createBiquadFilter(),h=o.createGain();l.type="bandpass",l.Q.value=1.3,l.frequency.setValueAtTime(t,a),l.frequency.exponentialRampToValueAtTime(e,a+n),h.gain.setValueAtTime(0,a),h.gain.linearRampToValueAtTime(s,a+.02),h.gain.exponentialRampToValueAtTime(1e-4,a+n),c.connect(l).connect(h).connect(this.fx),c.start(a,Math.random()),c.stop(a+n+.04)}play(t,e){if(e?.detached&&(t==="crash"||t==="tumble")){let n=1/Math.sqrt(e.rate||1);this.beep(1430/n,208,.076*n,.18,.032,"triangle"),this.swish(6100/n,820,.147*n,.41,.055),this.beep(971/n,165,.092*n,.13,.086,"triangle")}switch(t){case"ui":this.beep(590,850,.09,.096,0,"triangle");break;case"rewind":this.swish(6200,190,.4,.27),this.beep(1300,130,.35,.08,0,"triangle");break;case"dareWin":this.beep(630,e.jackpot?2650:1570,.3,.062,.08);break;case"dareMiss":e.pts&&this.beep(318,139,.27,.055,.06,"triangle");break;case"shortcut":this.swish(420,2900,.32,.26);break;case"secretMove":this.beep(510,1720,.25,.11),this.swish(1210,3500,.33,.13);break;case"banked":this.beep(530,1740,.22,.083),this.beep(950,2020,.24,.063,.081);break;case"bankLost":this.beep(280,92,.27,.077,0,"triangle");break;case"landNow":this.beep(570,920,.11,.072,0,"triangle");break;case"perfectCatch":this.beep(1400,2050,.22,.072,.04);break;case"stunt":this.swish(170,4100,.56,.31),e.secret==="slide"&&this.swish(62,380,2.6,.38,.4),e.runIn?.jump.id==="falls"&&(this.swish(2400,120,2.4,.46,1.99),this.beep(1720,150,.34,.097,2.16,"triangle")),e.runIn?.jump.id==="timber"&&this.swish(380,65,.55,.28);break;case"gap":e.jump?.id==="express"&&(this.swish(110,970,1.92,.37,.98),this.beep(324,245,.85,.057,1.21,"sawtooth"),this.beep(391,285,.85,.035,1.21,"sawtooth")),e.jump?.id==="cyclone"&&this.swish(240,2400,2.6,.42,1.44),e.jump?.id==="lava"&&this.swish(150,71,3.6,.51);break;case"signature":this.beep(520,2240,.31,.081,.014,"triangle"),e==="Pixel smash"&&this.swish(5800,240,.51,.52),e==="Eruption"&&(this.swish(420,85,1.42,.6),this.beep(109,33,.94,.29));break;case"gust":this.swish(113,3200,.85,.38);break;case"clipGate":this.swish(2240,234,.37,.41),this.beep(249,81,.21,.21,0,"triangle");break;case"stuntCharge":this.beep(340,e.sweet?1480:740,.23,.078);break;case"go":this.swish(250,4900,.42,.29),this.beep(127,560,.32,.13,0,"triangle");break;case"pump":this.swish(170,1400,.38,.23),this.beep(112,250,.24,.086,0,"triangle");break;case"transfer":this.swish(320,e.steps===2?6100:3100,.68,.22),this.beep(165,e.steps===2?1430:880,.39,.072,.06,"triangle");break;case"pipePop":this.swish(530,3700,.25,.23),this.beep(320,e.perfect?1300:650,.22,.085,0,"triangle"),e.perfect&&this.beep(580,1750,.27,.06,.049);break;case"jump":this.swish(800,6700,.45,.28),this.beep(149,76,.139,.093);break;case"linked":this.swish(175,2350,.63,.26,.12),this.beep(276,938,.29,.071,.16,"triangle"),this.beep(375,1550,.4,.053,.25,"triangle");break;case"alley":this.swish(400,3500,.45,.18);break;case"trick":this.swish(400,1850,.5,.12);break;case"special":this.swish(190,3800,e.duration*.8,.19),this.beep(355,1255,.27,.042,0,"triangle");break;case"specialDone":this.swish(2100,710,.2,.13),this.beep(1345,870,.147,.067);break;case"airBoost":this.swish(818,6110,.52,.33),this.beep(134,890,.31,.13,0,"triangle"),this.beep(369,960,.43,.064,.048);break;case"railAim":this.swish(260,2900,.41,.21),this.beep(320,980,.18,.07,0,"triangle");break;case"railCharge":this.swish(500,6300,.55,.24),this.beep(190,1200,.43,.064);break;case"railPop":this.beep(1890,440,.13,.093),this.swish(320,e.sweet?7100:4e3,.48,.34),e.hop&&this.swish(290,4650,.51,.22,.1),e.sweet&&this.beep(170,1330,.29,.078,.039,"triangle");break;case"rail":this.beep(1870,890,.23,.1),this.swish(6410,3025,.18,.18);break;case"land":{let n=e.impact;this.swish(1700+1200*n,180,.21+.27*n,.16+.28*n),this.beep(142,66-24*n,.11+.14*n,.045+.22*n),e.perfect&&this.beep(1400,2050,.22,.072,.04);break}case"skid":this.swish(5700,1120,.49,.27);break;case"save":this.swish(950,3700,.2,.16),this.beep(590,1540,.19,.066);break;case"score":this.beep(720,1100,.22,.04,.024),this.beep(980,1400,.23,.04,.09);break;case"bolt":{let n=710+e.seq*132;this.beep(n,n*1.24,.17,.098),this.beep(n*1.5,n*1.63,.26,.055,.031);break}case"hoop":this.beep(661,1490,.37,.11),this.swish(1200,5200,.51,.21);break;case"rush":case"boost":this.swish(185,1070,.74,.48),this.beep(92,439,.56,.135,0,"triangle"),this.beep(868,1710,.42,.038,.1);break;case"crash":this.swish(2750,91,.52+.38*e.severity,.37+.21*e.severity),this.swish(2940,164,.63,.21,.15),this.beep(e.rail?520:231,42,.29,.16+.1*e.severity,0,"triangle");break;case"tumble":{let n=e.power,s=1/Math.sqrt(e.rate||1);this.swish((e.board?3100:1780)/s,120,(.18+.29*n)*s,.13+.32*n),this.beep((e.rail?520:e.board?184:117)/s,41,(.084+.143*n)*s,.07+.15*n,0,"triangle");break}case"finish":this.swish(400,3100,.78,.29),this.beep(598,1350,.27,.1),this.beep(970,1810,.47,.07,.12),this.beep(1302,1783,.6,.058,.21);break}}activity(t,e,n){if(!this.ctx)return;let s=this.ctx.currentTime;this.wind.level.gain.setTargetAtTime(t*.195,s,.12),this.wind.filter.frequency.setTargetAtTime(370+464*t,s,.094),this.surf.level.gain.setTargetAtTime(e*.071,s,.04),this.surf.filter.frequency.setTargetAtTime(1800+1100*e,s,.04),this.grind.level.gain.setTargetAtTime(n*.13,s,.015),this.grind.filter.frequency.setTargetAtTime(3590+Math.random()*1307,s,.025)}update(t){if(!this.playing||!this.ctx)return;let e=Math.min(1.58,t.velocity/(t.pipe?106:80)),n=t.air||t.grind?.loft||t.fall&&t.fall.centroid.y+t.fall.clearance>.55,s=t.balance?.4+1.45*Math.abs(t.balance.angle):t.pipe?Math.abs(t.turn)+t.brake:.78*Math.abs(t.edge)+1.23*t.skid,r=t.rail&&!t.grind.snow;this.activity(e*(n?1.12:.82),n||r?0:e*(.38+s),r&&!n?1:0),this.music.gain.setTargetAtTime(this.settings.music*(t.air?.67:.86),this.ctx.currentTime,.14)}};var ft=i=>document.getElementById(i),Je=i=>Math.round(i).toLocaleString("en-US"),ga=i=>window.embeddedMedia?.[i]||"media/"+i,pe=i=>'<svg aria-hidden="true"><use href="#i-'+i+'"/></svg>',Me=window.matchMedia("(pointer: coarse)").matches,bS=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Mt={sound:!0,music:.32,effects:.72,hints:!0,lowMotion:bS,quality:"Auto",trail:0,best:[],endlessBest:0,cityBest:0,megaBest:0,megaCombo:0,plays:0};try{let i=JSON.parse(localStorage.getItem("powder.rush.v1"));i&&Array.isArray(i.best)&&Be[i.trail]&&Object.assign(Mt,i)}catch{}function vp(i){let t={best:Be.map((e,n)=>Number(i?.best?.[n])||0)};for(let e of["endlessBest","cityBest","megaBest","megaCombo"])t[e]=Number(i?.[e])||0;return t}Object.assign(Mt,vp(Mt));Mt.records={sport:vp(Mt.records?.sport),pro:vp(Mt.records?.pro)};cs.includes(Mt.difficulty)||(Mt.difficulty="sport");var Ju=()=>Mt.difficulty==="chill"?Mt:Mt.records[Mt.difficulty],lr=i=>i[0].toUpperCase()+i.slice(1),MS={chill:"Assisted landings",sport:"Release tricks before landing",pro:Me?"Release tricks, tap Land on green":"Release tricks, tap \u2193 on green"},Mp={chill:"Tricks land automatically. You can still catch an edge or hit an obstacle.",sport:"Let go of all trick buttons before touchdown. Release in the gold zone for a 25% bonus.",pro:"Tap once per rotation and let it finish. Release tricks, then "+(Me?"tap Land":"tap \u2193 or S")+" on green. Your first tap counts."},SS=Be.findIndex(i=>i.id==="clouds"),Y1=Be.findIndex(i=>i.id==="halfpipe"),da=Be.findIndex(i=>i.id==="pipe-city"),Un=Be.findIndex(i=>i.id==="mega-park"),Zu=i=>i===Un?"megaBest":i===da?"cityBest":"endlessBest",K1=()=>xn.findIndex(i=>"#mega-endless/"+zp(i)===location.hash),Sp=()=>location.hash==="#mega-endless/regions",Z1=K1(),ar=Math.max(0,Z1),wS=Sp()||Z1>=0||["#mega-endless","#endless-mega-park","#mega-park-endless"].includes(location.hash),De=wS||!location.hash&&Mt.trail===Un&&!!Mt.endlessMega,q1=Be.findIndex(i=>"#"+i.name.toLowerCase().replaceAll(" ","-")===location.hash),Qt="home",re=De?Un:q1<0?Mt.trail:q1,j1=i=>i.pipe?i.walls+" walls":i.length.toLocaleString("en-US")+" m",ns=()=>{try{localStorage.setItem("powder.rush.v1",JSON.stringify(Mt))}catch{}};function xa(){let i=Be[re],t=Ju();for(let[n,s]of cs.entries())ft(s).setAttribute("aria-pressed",s===Mt.difficulty),ft(s).title=lr(s)+" ("+(n+1)+") \xB7 "+Mp[s];ft("app").dataset.level=Mt.difficulty,ft("rule").textContent=MS[Mt.difficulty],ft("modeLabel").textContent=lr(Mt.difficulty),ft("trailName").textContent=De?"Endless Mega Park":i.name,ft("app").classList.toggle("endlessMega",De),ft("trailIcon").innerHTML='<use href="#i-'+(De?"infinity":i.icon)+'"/>',ft("chooseRegion").hidden=re!==Un,ft("level").textContent=De&&ar?"Start":De?t.megaCombo?"Best combo":"5 pipes":i.level;for(let[n,s]of[["quickPipe",Y1],["quickCity",da]]){let r=s===re,o=Be[s],a=ft(n);a.innerHTML=r?pe("infinity")+"Endless":pe(o.icon)+o.name,a.title=r?"Endless "+o.name+" \xB7 Best "+Je(t[Zu(s)]):s===da?"Grind or jump between five giant halfpipes":"Ride the 18-wall halfpipe",a.setAttribute("aria-label",r?"Endless "+o.name:"Ride "+o.name)}let e=t.megaCombo?Je(t.megaCombo):xn.length+" regions";ft("length").textContent=De?ar?xn[ar].name:e:i.pipe?j1(i):Number(i.length/1e3).toFixed(2).replace(/0$/,"")+" km",ft("best").textContent=Je(De?t.megaBest:t.best[re]),ft("best").classList.toggle("long",ft("best").textContent.length>9),ft("app").dataset.trail=re}function ES(){let i=Ae(782);for(let t=0;t<83;t++){let e=document.createElement("i"),n=i()**3;e.style.cssText="left:"+i()*121+"%;width:"+(2+5*n)+"px;height:"+(2+3*n)+"px;--a:"+(.25+i()*.65)+";animation-duration:"+(5+(1-n)*10+i()*3)+"s;animation-delay:-"+i()*18+"s",ft("drift").append(e)}}ES();xa();var ke=new Ku(Mt,ga("first-chair.mp3")),mn=new Yu(Mt,Me),ee=Me?new Tu(Cp,Rp,Mt.sensitivity):null,Fc=ft("trim"),xp=0,_p=!1,Oc=!!ee&&Mt.tilt!==!1;if(ee){ft("tilt").hidden=!1,ft("tilt").onclick=nx;let i;Fc.onclick=()=>{Qt!=="playing"||!ee.recenter()||(clearTimeout(i),Fc.firstElementChild.textContent="Centered",i=setTimeout(()=>Fc.firstElementChild.textContent="Center",900))}}var pa=new Set,cr=new Map,en={},pn=ft("panel"),TS=ft("panelTitle"),J1=ft("panelBody"),Ye=(i,t,e="primary",n="")=>`<button id="${i}" class="slab ${e}">${n?pe(n):""}${t}</button>`,AS=i=>"<kbd>"+i+"</kbd>",Qe="",zc,mi,bt,ni,Qn,As,Hc=0,Bc=0,ts,ju,X1,bp;window.addEventListener("load",()=>{let i=navigator.connection;if(!location.protocol.startsWith("http")||!Image.prototype.decode||i?.saveData||i?.effectiveType?.includes("2g"))return;let t=()=>{if(Qt!=="home"||document.hidden||mi)return;let e=Be[re],n=["snow","pines","shell","surfaces",De?xn[ar].sky:e.id];(e.pipe||De)&&n.push("crowd"),e.pipe||n.push("rocks"),e.megaPark&&n.push("cliff"),bp=new Map(n.map(s=>{let r=new Image;return r.fetchPriority="low",r.src=ga(s+".webp"),[s,r.decode().then(()=>r,()=>null)]}))};window.requestIdleCallback?window.requestIdleCallback(t):setTimeout(t,100)},{once:!0});var es={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"jump",KeyG:"grind",KeyZ:"spin",KeyJ:"spin",KeyX:"flip",KeyK:"flip",KeyC:"grab",KeyL:"grab",KeyV:"front",KeyI:"front",KeyB:"wild",KeyO:"wild"};Ls.forEach(({id:i},t)=>{es["Digit"+(t+1)]=es["Numpad"+(t+1)]=i});function Nn(i){let t=Qt==="loading";Qt=i,ee&&(i==="playing"?ee.listen({dropIn:t}):ee.suspend()),ft("app").dataset.state=i,ft("home").hidden=!["home","loading"].includes(i),ft("replay").hidden=i!=="replay",ft("hud").hidden=!["playing","finishing"].includes(i),ft("mountain").hidden=i==="home",ft("pause").hidden=ft("rewind").hidden=i!=="playing",ft("rewindFx").hidden=i!=="rewinding",ft("toolbar").hidden=i!=="playing"&&i!=="home",ft("loading").hidden=i!=="loading"}function wp(){ft("app").classList.toggle("reduced",!!Mt.lowMotion),ft("drift").hidden=Mt.lowMotion;let i=Mt.sound?"Mute sound":"Turn sound on";ft("sound").setAttribute("aria-label",i),ft("sound").title=i+" (M)",ft("sound").innerHTML=pe(Mt.sound?"sound":"mute"),ft("fullscreen").hidden=!document.fullscreenEnabled}wp();function Ep(i){Mt.difficulty=i,xa(),ns()}for(let i of cs)ft(i).onclick=()=>Ep(i);function Q1(){let i=Qt==="paused";rs("difficulty","Difficulty",`
    <p class="intro">${i?"Changing difficulty restarts this ride.":"Each difficulty has its own personal bests. Original scores are saved in Chill."}</p>
    ${cs.map(t=>`<button id="pick-${t}" class="difficultyChoice" aria-pressed="${t===Mt.difficulty}">
      <strong>${lr(t)}</strong><span>${Mp[t]}</span>${t===Mt.difficulty?pe("check"):""}
    </button>`).join("")}
    ${Ye("doneLevel",i?"Back":"Done","dark")}`,{doneLevel:is},"pick-"+Mt.difficulty);for(let t of cs)ft("pick-"+t).onclick=()=>{if(t===Mt.difficulty){is();return}Ep(t),i?ma():is()}}function Jn(i){De=Mt.endlessMega=!1,re=Mt.trail=(Be.length+re+i)%Be.length,xa(),ns();let t=ft("trailInfo");t.classList.remove("switch"),t.offsetWidth,t.classList.add("switch"),ke.play("ui")}function Vc(i){clearTimeout(X1),ft("toast").textContent=i,ft("toast").hidden=!1,X1=setTimeout(()=>ft("toast").hidden=!0,2e3)}function ss(i=!1){i||pa.clear(),cr.clear(),sx();for(let t in en)en[t]=!1;if(i)for(let t of pa)en[es[t]]=!0;if(bt)for(let t in bt.taps)bt.taps[t]=0;document.querySelectorAll("[data-hold]").forEach(t=>t.classList.remove("down"))}function RS(){zc?.stop(),zc=null}function tx(){RS(),Qe==="tilt"&&(ee.active?ee.suspend():ee.state!=="off"&&ee.stop())}function io(){tx(),pn.open&&pn.close(),Qe=""}function rs(i,t,e,n,s){tx(),Qe=i,TS.textContent=t,J1.innerHTML=e,pn.dataset.mode=i,ft("close").hidden=i==="pause"||i==="results";for(let[r,o]of Object.entries(n))o&&(ft(r).onclick=o);pn.open||pn.showModal(),s?ft(s).focus({preventScroll:!0}):ft("close").focus({preventScroll:!0}),pn.scrollTop=0}function is(){Qt==="paused"?Qe==="pause"||Qe==="tilt"&&_p?hr():Ip():Qt==="results"?Qe==="results"?Qu():ef():(io(),ft("play").focus({preventScroll:!0}))}function Qu(){cancelAnimationFrame(ts),io(),ss(),ke.run(!1,!0),As=null,xa(),Nn("home"),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function tf(){Qt==="playing"&&no();let i=Qt==="home",t=Be[re].pipe||re===Un?re:SS;rs("book","Trick book",`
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
      ${Ye("bookPlay",i?De?"Ride endless":"Ride "+Be[t].name:"Resume","primary",i?"bolt":"play")}
    </div>`,{bookPlay:i?()=>{re!==t&&Jn(t-re),ur()}:hr},"bookPlay"),zc=Yg(ga,Mt,re===da||De)}function Tp(){let i=(f,u)=>`<div><span>${f.map(AS).join("")}</span>${u}</div>`,t=Be[re].pipe,e=re===da||De,n=re===Un,s=Mt.difficulty==="pro",r=s?"Tap":"Hold",o=ee?.active,a=De?`${r} ${Me?"Wild + Spin":"B + Z"} in the air. A new landscape starts after each set of halfpipes. Keep your combo across all six.`:n?"Ride straight through the pink gates for giant loops and the blue gates for corkscrews. Steer wide for side jumps and rails.":e?`Start in pipe 3. Tap ${Me?"Grind":"G"} to catch a rail. On the rail, aim with ${o?"a tilt":"\u2190 \u2192"} and tap ${Me?"Hop":"G again"} to flip onto the pink line. Chain up to five rails in one jump.`:t?`${o?"Tilt to choose a wall.":"Pick a wall with an arrow."} The board carries you across after each landing. ${o?"Tilt":"Press the arrow"} toward the next wall to pump for more height.`:`${o?"Tilt to carve. Level the phone to straighten out.":"Carve with the arrows. Ease off to straighten out."} Ramps launch you automatically. Tap ${Me?"Pop":"Space"} near the lip for extra air.`,c=De?`<p>${pe("loop")}<span><b>Double or Nothing.</b> Land the moves on the card for 5,000. Each win doubles the prize. Miss a goal and lose the prize. Eight wins pay 640,000 automatically.</span></p>
      <p>${pe("bolt")}<span><b>Six signature jumps.</b> Stay between the markers, follow each jump\u2019s cue and land it for ${Je(Ea)} base points. Clip an obstacle and steer back to the middle to save your combo.</span></p>
      <p>${pe("peak")}<span><b>Find four secret routes.</b> ${o?"Tilt":"Carve"} toward the cyan diamond before a loop or spiral. ${Me?"Tap Hop":"Press Space"} at the entrance for the high line, then again on gold for a bigger exit.</span></p>
      <p>${pe("city")}<span><b>Chain the rails.</b> Ride straight for the first grind. ${Me?"Tap Hop":"Tap G"} on a rail to flip to the next one. ${Me?"Hold Grind":"Hold G"} to catch more as you cross the pipes.</span></p>
      <p>${pe("pipe")}<span><b>Pick a line.</b> Ride through the center gates for loops and spins. ${o?"Keep tilting":"Hold an arrow"} off a halfpipe lip to transfer.</span></p>`:n?`<p>${pe("loop")}<span><b>Time your exit.</b> Tap ${Me?"Pop":"Space"} when the track turns gold for extra air. Hold ${Me?"Nose press":"V"} to exit with a frontflip.</span></p>
      <p>${pe("bolt")}<span><b>Cross the canyon.</b> Stay centered to hit all three rings. ${r} ${Me?"Wild and Spin":"B + Z"} to stack tricks, then boost after the last ring.</span></p>`:e?`<p>${pe("bolt")}<span><b>Jump farther.</b> ${Me?"Tap Hop":"Tap G"} on gold to clear an extra crossing. ${Me?"Charge":"Space"} in the air powers up your next jump.</span></p>
      <p>${pe("pipe")}<span><b>Flip into the pipe.</b> Ride off the end, or ${Me?"tap Drop":"release G and tap Space"}. Press ${Me?"Nose press":"V"} for a frontflip. ${r} ${Me?"Spin + Wild":"Z + B"} to stack tricks.</span></p>
      <p>${pe("city")}<span><b>Keep going.</b> ${Me?"Hold Grind to take every rail.":"Hold G to catch each rail and tap Space to hop."} To fly straight across, ${o?"tilt off the lip. Level out and tilt again":"hold just an arrow off the lip. Tap again"} to skip a pipe.</span></p>`:t?`<p>${pe("pipe")}<span><b>Go higher.</b> Tap ${Me?"Pop":"Space"} as you cross the blue line. Tap ${Me?"Boost":"Space again"} in the air for extra lift.</span></p>
      <p>${pe("bolt")}<span><b>Link walls.</b> ${r} ${Me?"Wild":"B"} on takeoff and add ${Me?"a spin or flip":"Z + X"} in the air. Land a trick on every wall to keep your streak. Rush doubles your points.</span></p>
      <p>${pe("pipe")}<span><b>Alley-oop.</b> ${o?"Tilt":"Hold the arrow"} toward the opposite wall and tap ${Me?"Spin":"Z"} to spin uphill.</span></p>`:`<p>${pe("peak")}<span><b>Stack tricks.</b> ${r} ${Me?"Wild":"B"} to start a wild move. Add a flip or a spin. Release the buttons and try a new combination on the next jump.</span></p>
    <p>${pe("bolt")}<span><b>Build Rush.</b> Collect bolts, hit rings and mix up tricks for double points and a burst of speed. Try the same keys on rails.</span></p>`,l=Me,h=l?`<div class="controls">
    <div><h3>On the snow</h3>${i(o?["Tilt"]:["\u2190","\u2192"],De?"Carve / transfer":e?"Transfer":t?"Pump":"Carve")}${e?i(["Grind"],"Catch / hop"):t||n?i(["Pop"],"Extra height"):i(["Jump"],"Ollie")}</div>
    <div><h3>In the air</h3>${i(["Wild"],"Tricks")}${i(["Boost"],"More air")}${s?i(["Land"],"Touchdown"):""}</div>
  </div>`:`<div class="controls">
    <div><h3>On the snow</h3>
    ${i(["\u2190","\u2192"],De?"Carve / transfer":e?"Pump / transfer":t?"Pump left / right":"Carve")}
    ${e?i(["G"],"Catch / hop"):i(["\u2191","\u2193"],"Tuck / brake")}
    ${i(["Space"],t?"Pop off lip":n?"Pop on gold":"Jump")}
    ${i(["T"],"Trick book")}</div>
    <div><h3>In the air</h3>
    ${i(["X","V"],"Backflip / frontflip")}
    ${i(["Z","C"],"Spin / grab")}
    ${i(["B"],"Wild tricks")}
    ${i(["Space"],"Air boost")}${s?i(["\u2193","S"],"Land on green"):""}</div>
    </div>`;rs("help",De?"Endless Mega Park":n?"Ride Mega Park":e?"Ride Pipe City":t?"Ride the pipe":"How to play",`
    <p class="intro"><b>${lr(Mt.difficulty)} \xB7 ${Mp[Mt.difficulty]}</b> ${a}</p>
    ${h}
    <div class="advice">
      ${l?`<p>${pe("tilt")}<span><b>Ride with two thumbs.</b> ${o?`Tap Center in your usual riding position. ${r} Spin on the left and Backflip on the right for a cork. Slide your right thumb to Wild to add a trick.`:"Slide between arrows to steer. Slide from Spin to Backflip for a cork. Tap Tilt in the upper right to free both thumbs."} Lift your thumbs to release tricks.</span></p>`:""}
      <p>${pe("check")}<span><b>Save a skid.</b> ${Mt.difficulty==="chill"?"Your board straightens itself on most skids.":o?"Level your phone on a small skid. For a bigger one, tilt toward the highlighted arrow to save your combo.":"Let go of the arrows on a small skid. For a bigger one, tap the highlighted arrow to keep your combo."} Land too far sideways and you\u2019ll catch an edge.</span></p>
      ${c}
      <p>${pe("rewind")}<span><b>${Me?"Tap Bank":"Press E"} to save your bonus.</b> ${De?"Take the prize and your regular bonus together, even in midair. Your combo continues. A crash costs both.":"Land more tricks to grow it up to 8\xD7. Miss a trick and lose the bonus."} ${Me?"Tap the rewind button":"Press Q"} to retry the last five seconds.</span></p>
    </div>
    <p class="aliases">${l?"Pause to replay tricks or finish an endless ride.":"WASD to ride &nbsp; \xB7 &nbsp; 1\u20138 for specials &nbsp; \xB7 &nbsp; Y to replay &nbsp; \xB7 &nbsp; Esc to pause &nbsp; \xB7 &nbsp; R to restart"}</p>
    <div class="helpButtons">${Ye("helpBook","Trick book","light","book")}${Ye("okHow",Qt==="home"?"Drop in":"Resume","primary","play")}</div>
  `,{okHow:Qt==="home"?ur:hr,helpBook:tf},"okHow")}function ex(i,t){return'<div class="medals">'+i.medals.map((e,n)=>`<span class="${t>=e?"achieved":""}">${pe("cup")}<strong>${Je(e)}</strong>${t>=e?pe("check"):""}</span>`).join("")+"</div>"}function Ap(){let i=Be[re],t=i.pipe||i.megaPark,e=Be.map((n,s)=>`<button class="choice ${s===re?"selected":""}" id="course${s}" aria-pressed="${s===re}">
   <img src="${ga(n.id+".webp")}" alt="">
   <span>${n.name}<small>${n.level} &nbsp; \xB7 &nbsp; ${j1(n)}</small></span>
   ${s===re?pe("check"):""}</button>`).join("");rs("trails","Choose a trail",`<div class="courses">${e}</div>
    <h3>${lr(Mt.difficulty)} \xB7 Medal targets</h3>${ex(i,Ju().best[re])}
    <div class="trailActions">${Ye("goTrail","Drop in","primary","play")}${t?Ye("goEndless","Endless","light","infinity"):""}${i.megaPark?Ye("goRegions","Regions","dark","peak"):""}</div>`,{goTrail:()=>Xc(!1),goEndless:t&&qc,goRegions:i.megaPark&&Wc},De?"goEndless":"goTrail"),Be.forEach((n,s)=>ft("course"+s).onclick=()=>{Jn(s-re),Ap()})}function Wc(){let i=pr.filter((e,n)=>Mt.masteredJumps&1<<n).length,t=xn.map((e,n)=>{let s=pr[n],r=!!(Mt.masteredJumps&1<<n);return`<button class="choice drop" id="region${n}" style="--accent:${e.accent}">
      <img src="${ga(e.sky+".webp")}" alt="">
      <span><em>${e.name}</em>${s.name}<small>${Me?"":s.key+" \xB7 "}${s.action}</small></span>
      ${r?'<b title="Landed '+s.move+'" aria-label="'+s.move+' landed">'+pe("check")+"</b>":""}
    </button>`}).join("");rs("regions","Choose a region",`
    <p class="regionLead">Endless Mega Park &nbsp; \xB7 &nbsp; <b>${i}/${pr.length} signatures</b> &nbsp; \xB7 &nbsp; +${Je(Ea)} base points each</p>
    <div class="courses">${t}</div>`,{},"region"+ar),xn.forEach((e,n)=>ft("region"+n).onclick=()=>{ar=n,re=Un,qc()})}function ix(){let i=(e,n)=>`<label class="setting">${e}<input type="checkbox" id="opt-${n}" ${Mt[n]?"checked":""}></label>`,t=(e,n)=>`<label class="setting">${e}<input id="opt-${n}" type="range" min="0" max="100" value="${Math.round(Mt[n]*100)}"></label>`;rs("options","Settings",`
    <button class="setting" id="changeDifficulty">Difficulty<span>${lr(Mt.difficulty)} ${pe("next")}</span></button>
    ${ee?'<button class="setting" id="tiltOption">Tilt steering<span>'+(ee.active?"On":ee.state==="auto"?"Auto":"Off")+" "+pe("next")+"</span></button>":""}
    ${i("Sound","sound")}
    ${t("Music","music")}
    ${t("Riding sounds","effects")}
    ${i("Control hints","hints")}
    ${i("Reduce motion","lowMotion")}
    <label class="setting">Graphics<select id="quality">${["Auto","Low","High"].map(e=>"<option "+(Mt.quality===e?"selected":"")+">"+e+"</option>").join("")}</select></label>
    ${Ye("saveOptions","Done")}
  `,{saveOptions:is,changeDifficulty:Q1,tiltOption:ee&&nx},"saveOptions");for(let e of["sound","music","effects","hints","lowMotion"]){let n=ft("opt-"+e);n.oninput=()=>{let s=n.type==="range";Mt[e]=s?n.valueAsNumber/100:n.checked,s&&Mt[e]>0&&(Mt.sound=ft("opt-sound").checked=!0),ke.volume(),wp(),ns()},e==="effects"&&(n.onchange=()=>ke.play("ui"))}ft("quality").onchange=()=>{Mt.quality=ft("quality").value,ns(),mi?.resize()}}function nx(){Oc=!1,_p=Qt==="playing",_p&&cx(),rs("tilt","Tilt steering",`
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
      ${Object.keys(na).map(e=>'<button data-range="'+e+'">'+e+"</button>").join("")}
    </div>
    <div class="tiltActions">${Ye("tiltOff","Use arrows","dark")}${Ye("rideTilt","Drop in")}</div>
  `,{centerTilt:()=>ee.recenter(),tiltOff:()=>{Mt.tilt=!1,ns(),ee.stop(),is()},rideTilt:()=>{ee.active?Qt==="paused"?hr():ur():ee.enable()}});let i=ft("tiltResponse").querySelectorAll("button"),t=()=>i.forEach(e=>e.setAttribute("aria-pressed",na[e.dataset.range]===ee.range));for(let e of i)e.onclick=()=>{Mt.sensitivity=e.dataset.range,ee.range=na[Mt.sensitivity],ns(),t(),Rp(ee.target)};t(),ee.active||ee.state==="waiting"?(Cp(ee.state),ee.listen()):ee.enable()}function Rp(i){if(Qe!=="tilt")return;let t=ft("tiltDial");t.setAttribute("aria-valuenow",Math.round(i*100)),t.style.setProperty("--lean",i.toFixed(3)),t.dataset.side=i<0?"left":i>0?"right":""}function sx(){!cr.size&&ee?.active&&!mn.tilt&&Cp("on")}function Cp(i){let t=ee.active,e=mn.tilt,n=i==="auto";if(t&&!e&&cr.size)return;if(t&&Mt.tilt===!1&&(Mt.tilt=!0,ns()),ft("tilt").classList.toggle("enabled",t),ft("tilt").setAttribute("aria-label",t?"Tilt steering on":n?"Automatic tilt steering on drop-in":"Tilt steering"),ft("tilt").querySelector("span").textContent=t?"Tilt on":n?"Auto tilt":"Tilt",ft("hud").classList.toggle("tilting",t),Fc.hidden=!t,e!==t&&(mn.tilt=t,ft("landing").dataset.cue="",delete ft("landing").dataset.balance,delete ft("hud").dataset.counter),Qe!=="tilt"){t&&Qt==="home"&&(ee.suspend(),ee.center=null),i==="silent"&&e&&Qt==="playing"&&(ss(!0),Vc("Motion unavailable \xB7 Use arrows"));return}let s=i==="asking"||i==="waiting";ft("tiltHelp").textContent={asking:"Allow motion access to steer. Readings stay on your phone.",waiting:"Hold your phone still in your riding position.",on:"Lower either edge to carve. Try Spin and Backflip together for a cork.",denied:"Motion access is off. Allow motion for this site in your browser, then try again.",silent:"No motion readings. Check motion access on your phone or use the arrows.",unavailable:"Tilt needs a phone with motion sensors and a secure page. You can still ride with arrows."}[i]||"",ft("tiltLive").hidden=ft("tiltResponse").hidden=!t,ft("rideTilt").hidden=s||i==="unavailable",ft("rideTilt").textContent=t?Qt==="paused"?"Resume":"Drop in":"Try again",Rp(0)}function Pp(){rx(Qt==="results"?ni.best||ni.longest:ni.playable(bt))}function rx(i){let t=Qt==="results";if(!i){Vc("Land a trick to watch the replay");return}let e=Qt;e==="playing"&&(cancelAnimationFrame(ts),ss(),ke.run(!1)),io(),Nn("replay"),Qn=new Eu(mi,i,t,()=>{Qn.close(),Qn=null,Nn(t?"results":"paused"),mi.render(bt,0),e==="playing"?hr():t?ef():Ip()},(n,s)=>ke.play("tumble",{...n,rate:s}))}function ox(i){let t=Mt.secretRoutes|0|i.discovered;return ao.filter((e,n)=>t&1<<n)}function Ip(){let i=bt.endless,t=bt.pipe?.ending&&bt.course.tail?bt.course.tail.city.region:bt.course.region;rs("pause","Paused",`
  <p class="runInfo"><button class="pauseLevel" id="pauseLevel" title="Change difficulty">${lr(bt.difficulty)}${pe("next")}</button>${pe(bt.course.icon)} ${(i?"Endless ":"")+bt.course.name} <b>\xB7</b> ${Je(bt.score)} pts</p>
  ${bt.flow?`<p class="parkLog">${t.name} \xB7 ${ox(bt.flow).length}/${ao.length} secret routes \xB7 ${bt.flow.streak}/${8} wins</p>`:""}
  <div class="menuButtons">
   ${Ye("resume","Resume","primary","play")}
   <div>${Ye("rewindPaused","Rewind 5s","dark","rewind")}${ni.last?Ye("seeLast",ni.last.fall?"View wipeout":"Replay trick","dark","film"):""}</div>
   <div>${Ye("restart","Restart","dark","restart")}${Ye("pauseBook","Trick book","dark","book")}</div>
   <div>${Ye("pauseHelp","Controls","dark","keyboard")}${Ye("pauseSettings","Settings","dark","gear")}</div>
  </div>
  <button class="textBtn" id="quit">${i?"End ride & save score":"Back to main menu"}</button>`,{resume:hr,pauseLevel:Q1,rewindPaused:Lp,seeLast:ni.last&&Pp,restart:ma,pauseHelp:Tp,pauseBook:tf,pauseSettings:ix,quit:i?CS:Qu},"resume")}function ax(){let i=bt.endless,t=Ju();ju=bt.score>(i?t[Zu(re)]:t.best[re]),ju&&(i?t[Zu(re)]=bt.score:t.best[re]=bt.score),bt.flow&&(t.megaCombo=Math.max(t.megaCombo,bt.flow.best),Mt.secretRoutes=Mt.secretRoutes|0|bt.flow.discovered,Mt.masteredJumps=Mt.masteredJumps|0|bt.flow.mastered),Mt.plays++,ns()}function CS(){bt.settleBank("finish"),bt.fall&&ni.last?.fall&&ni.rememberFall(ni.playable(bt)),As=null,bt.score=Math.round(bt.score),ax(),Nn("results"),ke.run(!1,!0),ke.play("finish"),ef()}function ef(){let i=bt.course,t=bt.stats,e=bt.pipe,{endless:n,flow:s}=bt,r=Ju(),o=n?r[Zu(re)]:r.best[re],a=ni.best,c=ni.longest?.frames.at(-1).fall,l=c?`<button id="seeFall">${pe("film")} Replay ${Je(c.distance)} m tumble</button>`:"",h=Pa(a?.parts||t.bestList).join(" + "),f=n?"Endless ride":["Run complete","Bronze run","Silver run","Gold run"][$p(i,bt.score)],u=Math.round(bt.time*10),d=Math.floor(u/600),g=(u%600/10).toFixed(1).padStart(4,"0"),x=s?[[Je(s.best),"Best combo"],[Je(t.tricks),"Tricks"],[Je(s.walls),"Walls"],[Je(s.hops),"Rail hops"]]:e?[[e.highest.toFixed(1)+" m","Peak air"],[e.bestWalls,"Walls linked"],[e.bestMoves,"Combo moves"],e.multi?[e.transfers,"Transfers"]:[e.perfect,"Perfect pops"]]:[[t.tricks,"Tricks"],[t.combo,"In one jump"],[t.airTime.toFixed(1)+"s","Air time"],[t.best+"\xD7","Best chain"]],m=i.megaPark?Ye("otherTrail",s?"Classic park":"Ride endless","dark",s?"loop":"infinity"):e?Ye("otherTrail",e.endless?Be[re].walls+" walls":"Ride endless","dark",e.endless?i.icon:"infinity"):Ye("otherTrail","Next trail","dark","next"),p=!s&&e?.multi?[`${e.visited.size} / ${e.centers.length} pipes visited`,t.rails&&`${t.rails} grind${t.rails===1?"":"s"} (${Je(e.railDistance)} m)`,e.hops&&`${e.longestLine} rails in one jump`,e.railPops&&`${e.railPops} gold pop${e.railPops===1?"":"s"}`,(e.doubles||!t.rails)&&`${e.doubles} double transfer${e.doubles===1?"":"s"}`].filter(Boolean).join(" &nbsp; \xB7 &nbsp; "):"",y=bt.parkStats,_=(b,S)=>Je(b)+" "+S+(b===1?"":"s"),v=s?[_(y.loops+y.spirals+s.secrets,"stunt"),...s.shortcuts?[_(s.shortcuts,"high line")]:[],_(y.gaps,"gap"),...s.signatures?[_(s.signatures,"signature")]:[],_(s.rails,"crossing rail"),_(s.transfers,"transfer")].join(" &nbsp; \xB7 &nbsp; "):y?`${y.loops+y.spirals} / 6 stunts &nbsp; \xB7 &nbsp; ${y.gold} gold exits &nbsp; \xB7 &nbsp; ${y.gaps} / 4 gaps &nbsp; \xB7 &nbsp; ${y.perfect} perfect`:"",M=bt.bank,w=s&&ox(s),T=M.total+(s?.jackpots||0)*64e4,P=s&&r.megaCombo?"Combo record &nbsp; "+_(r.megaCombo,"move")+" &nbsp; \xB7 &nbsp; ":!s&&e?.bestPoints?"Best combo &nbsp; "+Je(e.bestPoints)+" &nbsp; \xB7 &nbsp; ":"";rs("results",f,`
    <p class="runInfo">${pe(i.icon)} ${i.name} <b>\xB7</b> ${s?(s.distance/1e3).toFixed(2)+" km <b>\xB7</b> ":e?e.hits+(e.hits===1?" wall":" walls")+" <b>\xB7</b> ":""}${d}:${g}</p>
    <div class="bigScore">${Je(bt.score)}</div>
    <span class="newBest">${lr(bt.difficulty)} &nbsp; \xB7 &nbsp; ${ju?"New personal best!":"Best  "+Je(o)}</span>
    ${n?"":ex(i,bt.score)}
    <div class="stats">${x.map(([b,S])=>`<span><b>${b}</b>${S}</span>`).join("")}</div>
    <p class="landingStats">${bt.difficulty!=="chill"?_(t.perfectLandings,"perfect landing")+" &nbsp; \xB7 &nbsp; ":""}${t.saves?_(t.saves,"save")+" &nbsp; \xB7 &nbsp; ":""}${_(t.crashes,"wipeout")}${l}</p>
    ${p||v?`<p class="cityStats">${p||v}</p>`:""}
    ${s?`<div class="parkLog"><b>Double or Nothing</b> \xB7 ${_(s.wins,"win")} \xB7 Best streak ${s.bestStreak} \xB7 Secured +${Je(s.cashed)}
      <br><b>${w.length}/${ao.length} secret routes</b> \xB7 ${w.map(b=>b.name).join(" \xB7 ")||"Find the cyan diamonds"}</div>`:""}
    ${T?`<p class="bankStats">${s?"Total bonuses":"Banked bonus"} &nbsp; <strong>+${Je(T)}</strong>${s?.jackpots?" &nbsp; \xB7 &nbsp; "+_(s.jackpots,"jackpot"):M.count>1?" &nbsp; \xB7 &nbsp; Best bank "+Je(M.best):""}</p>`:""}
    ${t.bestMove?'<p class="bestMove">'+P+"Best move &nbsp; +"+Je(a?.pts||t.bestMove)+"<b>"+h+"</b></p>":""}
    <div class="menuButtons">${Ye("retry","Ride again","primary","restart")}
      <div>${ni.best?Ye("seeBest","Replay best","dark","film"):""}${m}</div>
    </div>
    <button id="homeResults" class="textBtn">Main menu</button>`,{retry:ma,seeBest:ni.best&&Pp,seeFall:c&&(()=>rx(ni.longest)),otherTrail:i.megaPark||e?n?()=>Xc(!1):qc:()=>{Jn(1),ur()},homeResults:Qu},"retry")}function cx(){cancelAnimationFrame(ts),ss(),Nn("paused"),ke.run(!1)}function no(){Qt==="playing"&&(cx(),Ip())}function hr(){Qt==="paused"&&(io(),ss(),Nn("playing"),ke.run(!0),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Hc=performance.now(),ts=requestAnimationFrame(nf))}function Lp(){if(Qt!=="playing"&&Qe!=="pause")return;if(!As.steps){Vc("At the start of the run");return}cancelAnimationFrame(ts),io(),ss(!0),Nn("rewinding"),ke.run(!1),ke.play("rewind"),mi.spray.reset(),mi.trails.reset();let i=performance.now(),t=As.steps,e=!1,n=()=>{e=!0};window.addEventListener("blur",n);function s(r){let o=Mt.lowMotion?1:Math.max(0,Math.min(1,(r-i)/435));if(o<1){let c=Math.round(t*o);ft("rewindTime").textContent="\u2212"+(c*ci).toFixed(1)+" s",mi.scrub(As.at(c).ride),ts=requestAnimationFrame(s);return}window.removeEventListener("blur",n);let a=As.restore(bt,ni);Bc=0,mn.reset(),Nn("playing"),mi.scrub(bt),mn.update(bt,en),ke.run(!0),Mt.lowMotion&&Vc("Rewound "+a.toFixed(1)+" s"),Hc=performance.now(),ts=requestAnimationFrame(nf),(document.hidden||e)&&no()}s(i)}function PS(i,t){ni.event(i,t),ke.play(i,t),mi.event(bt,i,t),mn.event(bt,i,t),i==="finish"&&(Qt="finishing",ee?.active&&ee.suspend(),ax(),ss(),mn.update(bt,en),ft("pumpCue").hidden=!0,ft("toolbar").hidden=!0,ft("tip").hidden=!0,mn.popup("Finish!",ju?"New personal best":bt.course.name,Je(bt.score)))}function nf(i){if(Qt!=="playing"&&Qt!=="finishing")return;let t=Math.max(0,(i-Hc)*.001),e=Math.min(.12,t);Hc=i;let n=en;for(mn.tilt&&Qt==="playing"&&(n=ee.sample(e,en,bt),ee.axis!==xp&&(xp=ee.axis,Fc.style.setProperty("--lean",xp))),Bc+=e;Bc>=ci;)bt.step(ci,n),ni.record(bt),bt.finished?As=null:As.record(bt,ni),Bc-=ci;if(Qt==="playing"&&mi.performance(t),mi.render(bt,e),ke.update(bt),Qt==="playing")mn.update(bt,n);else if(bt.tail>=1.15){Nn("results"),ke.run(!1,!0),ef();return}ts=requestAnimationFrame(nf)}function ur(){return Xc(De)}function ma(){return Xc(!!bt?.endless)}function qc(){return Xc(!0)}function $1(i){if(re===i)return qc();Jn(i-re),ur()}async function Xc(i){if(Qt==="loading")return;cancelAnimationFrame(ts),io(),ss(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),ke.unlock(),ke.run(!1,!0),ke.play("go"),Nn("loading");let t=Oc&&!ee.active?ee.enable():null;Oc=!1,De=Mt.endlessMega=re===Un&&i,Mt.trail=re,xa(),ns();let e=Qc(re,{lap:De?1:0,startRegion:De?ar:0});e.pipe&&i&&(e.walls=1/0),ft("mountain").style.setProperty("--sky",e.sky),ni=new wu,bt=new jo(e,PS,Mt.difficulty),As=new Mu(bt,ni),mn.reset();try{if(!mi){let s=document.fonts.load("italic 900 112px Race").catch(()=>{});await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0))),await Promise.race([s,new Promise(r=>setTimeout(r,180))]),mi=new $u(ft("world"),Mt,ga)}let n=bp;bp=null,await mi.prepare(e,n),mi.render(bt,.18),t&&await t}catch(n){console.error("Unable to start the run",n),Qu(),rs("error","Lift stopped",`<p class="intro">The mountain couldn\u2019t load. Check your connection and make sure your browser has hardware acceleration enabled.</p>${Ye("tryAgain","Try again")}`,{tryAgain:ma},"tryAgain");return}Nn("playing"),mn.update(bt,en),ke.run(!0,!0),Bc=0,Hc=performance.now(),ts=requestAnimationFrame(nf),document.hidden&&no()}function lx(){Mt.sound=!Mt.sound,ns(),ke.volume(),wp(),ke.play("ui"),ft("opt-sound")&&(ft("opt-sound").checked=Mt.sound)}async function hx(){if(document.fullscreenEnabled)try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Vc("Full screen is unavailable here.")}}document.addEventListener("fullscreenchange",()=>{let i=!!document.fullscreenElement;ft("fullscreen").innerHTML=pe(i?"reduce":"full");let t=i?"Exit full screen":"Full screen";ft("fullscreen").title=t+" (F)",ft("fullscreen").setAttribute("aria-label",t)});function Gc(i){en[i]=[...pa].some(t=>es[t]===i)||[...cr.values()].includes(i),document.querySelector('[data-hold="'+i+'"]')?.classList.toggle("down",en[i])}function IS(i,t){let e=es[i];e&&(pa.add(i),Gc(e),t.repeat||bt.press(e,en))}document.addEventListener("pointerdown",()=>ke.unlock(),{capture:!0});document.addEventListener("keydown",i=>{if(ft("app").inert||i.metaKey||i.ctrlKey||i.altKey||i.isComposing)return;let t=i.code;i.repeat||ke.unlock();let e=t==="Enter"||t==="NumpadEnter";if(t==="KeyM"){i.repeat||lx();return}if(t==="KeyF"&&!pn.open){i.repeat||hx();return}if(Qn){Qn.key(i);return}if(t==="KeyQ"&&(Qt==="playing"||Qe==="pause")){i.preventDefault(),i.repeat||Lp();return}if(t==="KeyY"&&(Qt==="playing"||Qe==="pause"||Qe==="results")){i.preventDefault(),i.repeat||Pp();return}if(t==="KeyT"&&(Qe==="book"||Qe==="pause"||Qe==="help"||!pn.open&&["home","playing"].includes(Qt))){i.preventDefault(),i.repeat||(Qe==="book"?Qt==="paused"?hr():is():tf());return}if(pn.open){if(zc&&zc.key(t)){i.preventDefault();return}if(t==="Escape"){i.preventDefault(),i.repeat||is();return}if(i.repeat&&(e||t==="Space")){i.preventDefault();return}if(!i.repeat&&Qe==="trails"&&["ArrowLeft","ArrowRight"].includes(t))i.preventDefault(),Jn(t==="ArrowLeft"?-1:1),Ap();else if(Qe==="regions"&&/^Arrow/.test(t)){i.preventDefault();let n=getComputedStyle(J1.querySelector(".courses")).gridTemplateColumns.split(" ").length,s={ArrowLeft:-1,ArrowRight:1,ArrowUp:-n,ArrowDown:n},r=Number(document.activeElement.id.slice(6))||0;ft("region"+(r+s[t]+xn.length)%xn.length).focus()}else!i.repeat&&Qe==="pause"&&t==="KeyP"?hr():!i.repeat&&["pause","results"].includes(Qe)&&t==="KeyR"&&ma();return}if(Qt==="home"){if(i.repeat)return;if(e||t==="Space"){if(i.target instanceof HTMLButtonElement&&i.target.matches(":focus-visible"))return;i.preventDefault(),ur()}else t==="ArrowLeft"||t==="ArrowRight"?(i.preventDefault(),Jn(t==="ArrowLeft"?-1:1),document.activeElement.blur()):t==="KeyH"?Tp():t==="KeyR"?Wc():/^(Digit|Numpad)[1-3]$/.test(t)&&(i.preventDefault(),Ep(cs[Number(t.at(-1))-1]),ke.play("ui"),document.activeElement.blur())}else if(Qt==="rewinding"&&es[t])i.preventDefault(),pa.add(t),Gc(es[t]);else if(Qt==="playing"){if(t==="Escape"||t==="KeyP"){i.preventDefault(),i.repeat||no();return}if(t==="KeyE"){i.preventDefault(),i.repeat||bt.press("bank");return}if(t==="KeyR"){i.repeat||ma();return}es[t]&&(i.preventDefault(),i.repeat||IS(t,i))}});document.addEventListener("keyup",i=>{pa.delete(i.code),es[i.code]&&Gc(es[i.code])});ft("stomp").onpointerdown=i=>{Qt==="playing"&&(i.preventDefault(),bt.press("down",en))};function yp(i,t){let e=cr.get(i);e!==t&&(t?cr.set(i,t):cr.delete(i),e&&Gc(e),t?(Gc(t),bt.press(t,en)):sx())}for(let i of document.querySelectorAll("[data-hold]")){i.addEventListener("pointerdown",e=>{Qt==="playing"&&(e.preventDefault(),i.setPointerCapture(e.pointerId),yp(e.pointerId,i.dataset.hold))}),i.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"||!cr.has(e.pointerId))return;let n=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-hold]");if(n?.parentElement!==i.parentElement)return;let s=n.dataset.hold;s!=="jump"&&s!=="grind"&&yp(e.pointerId,s)});let t=e=>yp(e.pointerId);i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t),i.addEventListener("lostpointercapture",t),i.oncontextmenu=e=>e.preventDefault()}for(let[i,t]of Object.entries({bank:()=>{Qt==="playing"&&bt.press("bank")},rewind:Lp,play:ur,chooseRegion:Wc,quickMega:()=>{Jn(Un-re),ur()},quickEndless:()=>{Jn(Un-re),qc()},quickPipe:()=>$1(Y1),quickCity:()=>$1(da),help:Tp,guide:tf,previous:()=>Jn(-1),next:()=>Jn(1),trailInfo:Ap,settings:ix,fullscreen:hx,sound:lx,close:is,pause:no}))ft(i).onclick=t;document.addEventListener("click",i=>{i.target.closest("button:not(#play,#sound,#previous,#next)")&&ke.play("ui"),i.detail&&i.target.closest("button:focus")&&i.target.closest("button").blur()});pn.addEventListener("cancel",i=>{i.preventDefault(),is()});pn.addEventListener("click",i=>{i.target===pn&&!["pause","results"].includes(Qe)&&is()});window.addEventListener("blur",()=>{ss(),Qn?.pause(),Qt==="playing"&&no()});document.addEventListener("visibilitychange",()=>{document.hidden?(ss(),Qn?.pause(),no(),ee?.listening&&ee.suspend()):(Qe==="tilt"||Qt==="home"&&Oc&&!ee.active)&&ee.listen()});window.addEventListener("resize",()=>{mi?.resize(),Qn&&Qn.seek(Qn.time),mi&&bt&&(Qt==="paused"||Qt==="results")&&mi.render(bt,0)});window.addEventListener("hashchange",()=>{Qt!=="home"||!location.hash.startsWith("#mega-endless")||(io(),ar=Math.max(0,K1()),re=Un,De=!0,xa(),Sp()&&Wc())});Sp()&&ft("app").addEventListener("menuReady",Wc,{once:!0});ft("startup").dispatchEvent(new Event("ready"));Oc&&ee.enable({prompt:!1});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
