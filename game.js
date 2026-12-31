(()=>{var au=2*Math.PI,Fo=i=>i*i*(3-2*i),Id=(i,t,e)=>{let n=Math.hypot(i,t,e);return[i/n,t/n,e/n]},Rd=(i,t)=>Id(i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]),as=.79,hi=-.19,Be=80,Ys=i=>1-Fo(Math.min(1,i/18));function Xs(i,t,e,n,s,r=1){let o=[],a=i==="loop",l=a?72:r===2?128:98,c=(h,f,d,g)=>o.push({x:s*h,s:e+f,h:d,up:g});if(a){let f=l-56,d=-n*.42,g=d/(n+f/au),x=p=>-6*Fo(p)+g*28*p*p*(p-1);for(let p=0;p<24;p++){let m=p/24;c(x(m),m*28,1.85*Fo(m),[0,1,hi*Ys(m*28)])}for(let p=0;p<=128;p++){let m=p/128,y=au*m;c(-6*Math.cos(Math.PI*m)+d*Math.sin(y),28+f*m+n*Math.sin(y),1.85+n*(1-Math.cos(y)),[0,Math.cos(y),Math.sin(y)])}for(let p=1;p<=24;p++){let m=1-p/24;c(-x(m),l-m*28,1.85*Fo(m),[0,1,hi*Ys(m*28)])}}else{let h=128*r;for(let f=0;f<=h;f++){let d=f/h,g=au*r*Fo(d),x=n*(1-Math.cos(g))+4.85*Math.sin(d*Math.PI)**2,p=Ys(l*Math.min(d,1-d));c(n*Math.sin(g),l*d,x,[-s*Math.sin(g)*(1-p),p+Math.cos(g)*(1-p),hi*p])}o[h].x=o[h].h=0}let u=0;for(let h=0;h<o.length;h++){let f=o[h],d=o[h-1]||f,g=o[h+1]||f;u+=Math.hypot(f.x-d.x,f.h-d.h+hi*(f.s-d.s),f.s-d.s),f.at=u,f.tangent=Id(g.x-d.x,g.h-d.h+hi*(g.s-d.s),d.s-g.s),f.side=Rd(f.tangent,f.up),f.up=Rd(f.side,f.tangent)}return{type:"stunt",kind:i,name:t,x:0,s:e,len:l,hand:s,turns:r,path:o,length:u,loop:a,stunt:!0}}function Ur(i,t,e=0){let n=i.path,s=0,r=n.length-1;for(;r-s>1;){let h=r+s>>1;n[h].at<=t?s=h:r=h}let o=n[s],a=n[r],l=Math.max(0,Math.min(1,(t-o.at)/(a.at-o.at))),c=(h,f)=>h+(f-h)*l,u={x:c(o.x,a.x),s:c(o.s,a.s),h:c(o.h,a.h),lo:s,t:l};if(e&&t<18){let h=d=>e*c(Ys(o.at)*o.side[d],Ys(a.at)*a.side[d]),f=-h(2);u.x+=h(0),u.h=Math.max(0,u.h+h(1)-f*hi),u.s+=f}return u}function Bo(i){return i.rail?.stunt?i.rail.s+i.rail.len*i.grind.progress:i.s}function F0(){return{tracks:[Xs("loop","Sky loop",44,17,1),Xs("twist","Corkscrew",458,6.6,1),Xs("loop","Switch loop",896,21,-1),Xs("twist","Double helix",1112,6.3,-1,2),Xs("loop","Summit loop",1588,23,1),Xs("twist","Twin spiral",1800,7,1,2)],jumps:[[256,76,"First light"],[692,84,"Glacier gap"],[1376,94,"Cloud nine"],[2064,100,"Last flight"]]}}var Cd=[["loop","gap"],["twist","loop"],["gap","double"],["loop","gap","twist"],["gap","loop"],["double","gap"],["loop","twist","gap"],["gap","loop","double"]],Pd=["First light","Glacier gap","Cloud nine","Skyfall","Split peak","Whiteout"];function B0(i,t){let e=i===1,n=[],s=[],r=Cd[(i-1)%Cd.length],o=e?44:r[0]==="gap"?136:108,a=i%2?1:-1;for(let l of r)if(l==="gap"){let c=e?80:76+2*Math.floor(t()*13);s.push([o,c,Pd[(i-1)%Pd.length]]),o+=224}else{let c=l==="loop",u=l==="double",h=c?e?17:17+Math.floor(t()*7):6+t()*1.25,f=c?e?"Sky loop":a>0?"Summit loop":"Switch loop":u?a>0?"Twin spiral":"Double helix":"Corkscrew",d=Xs(c?"loop":"twist",f,o,h,a,u?2:1);n.push(d),o+=d.len+140,a=-a}return{tracks:n,jumps:s,pipeStart:Math.ceil(o/Be)*Be,walls:e?3:2+Math.floor(t()*3)}}function Ld(i,t,e,n){let{tracks:s,jumps:r,...o}=e?B0(e,n):F0(),a=[];e>1&&i("boost",0,12,{len:11,w:8});let l=(c,u,h,f)=>{for(let d=0;d<h;d++)i("bolt",u,c+d*f,{h:1.14})};for(let c of s){t.push(c),l(c.s-29,0,5,5.2);for(let u of[-1,1]){let h=u*12.6;if(u===c.hand){let f=c.s+(c.loop?61:14);i("ramp",h,f,{w:6.85,len:16,mega:!0,height:4.5}),i("hoop",h,f+26,{radius:2.85,h:13.1})}else i("rail",h,c.s+5,{len:c.len*.68,curve:!0});l(c.s-19,h,3,5.5)}}for(let[c,u,h]of r){let f={s:c,width:u,end:c+u,name:h};a.push(f),i("ramp",0,c,{gap:f,xl:!0,mega:!0,w:37,len:32,height:10.6}),l(c-60,0,5,5.5);for(let[d,g]of[[24,27.35],[54,36.15],[86,30.35]])i("hoop",0,c+d,{h:g,radius:4.15,gap:f})}return{...o,tracks:s,gaps:a,inGap:c=>a.some(u=>c>u.s&&c<u.end)}}var O=(i,t,e)=>Math.max(t,Math.min(e,i)),Qt=(i,t,e)=>i+(t-i)*e,kt=i=>i*i*(3-2*i),Vt=(i,t,e,n)=>Qt(i,t,1-Math.exp(-e*n)),Ue=Math.PI*2;function pi(i){return()=>(i=Math.imul(i,1664525)+1013904223|0,(i>>>0)/4294967296)}var Oe=[{name:"Bluebird Peak",id:"peak",level:"Easy",icon:"sun",seed:176,speed:21,length:1600,medals:[15e3,45e3,95e3],snow:"#fffef8",shade:"#82a8d4",shadeDeep:"#587bac",fog:"#93b9db",tree:"#13486a",rock:"#4d7198",flags:"#ff4d19",second:"#0071ed",sky:"#0060ce",rail:"#0758cf",sun:"#fff5dd",lines:[[57,"K0"],[133,"B-7 R5"],[208,"P-10 K0 K10"],[292,"R-8 K5"],[362,"K-4 P8"],[440,"K-11 R0 B10"],[525,"B0"],[615,"R-7 K6"],[692,"K-10 P0 K10"],[778,"R-11 K-1 R9"],[847,"K-10 T-2 B7"],[927,"B-5 R9"],[1015,"K-9 R0 K9"],[1092,"P-6 K5"],[1160,"B0"],[1250,"K-10 L0 R9"],[1318,"R-7 B6"],[1400,"B-7 K6"],[1500,"K-11 B0 K11"]]},{name:"Ember Pass",id:"sunset",level:"Medium",icon:"sunset",seed:214,speed:23,length:1950,medals:[25e3,65e3,14e4],snow:"#ffe6c4",shade:"#8078a6",shadeDeep:"#5c528e",fog:"#d89da7",tree:"#382d67",rock:"#644f77",flags:"#fc3075",second:"#5435bf",sky:"#6350b2",rail:"#602392",sun:"#ffce88",lines:[[60,"R-11 B0 R11"],[150,"B-8 T0 K9"],[230,"P-9 R0 K10"],[295,"K-10 K0 R10"],[370,"R-12 B-2 P10"],[458,"K-10 L0 K8"],[530,"K-8 R1 K10"],[600,"R-9 K1 T10"],[678,"B-9 B8"],[767,"R-11 K-1 R9"],[842,"K-9 R0 K10"],[914,"P-10 K-1 T9"],[990,"B-8 R6"],[1080,"T-9 R0 B10"],[1164,"K-11 R-1 K9"],[1239,"R-9 B1 P12"],[1324,"B-10 R2 K12"],[1419,"P-10 K0 R10"],[1489,"K-9 T-2 K8"],[1564,"B-8 R6"],[1656,"R-9 L1 B10"],[1746,"P-11 K-2 K8"],[1836,"B-9 B8"]]},{name:"Aurora Ridge",id:"aurora",level:"Expert",icon:"moon",seed:537,speed:25,length:2300,medals:[4e4,9e4,18e4],snow:"#c5e3ff",shade:"#465e9a",shadeDeep:"#263f78",fog:"#394a7c",tree:"#121746",rock:"#302862",flags:"#fb3182",second:"#20f3ff",sky:"#171951",rail:"#fd357b",sun:"#cacfff",lines:[[59,"K-10 R0 B10"],[146,"K-10 B1 R11"],[236,"B-9 T0 K8"],[324,"R-11 K-1 L9"],[398,"K-10 T0 R9"],[474,"P-9 B0 K11"],[562,"R-10 T-1 B9"],[653,"B-9 R1 K11"],[741,"K-10 R0 K10"],[816,"P-10 K-1 R9"],[892,"K-10 R0 T9"],[966,"T-9 B1 R11"],[1050,"R-12 K-2 B10"],[1146,"B-10 R2 T10"],[1234,"K-11 L0 K9"],[1312,"R-10 B0 K11"],[1400,"P-9 K0 R9"],[1479,"K-11 T-1 B8"],[1569,"B-9 R4"],[1659,"R-10 K-1 T9"],[1734,"K-9 R1 K10"],[1811,"R-11 L-2 B9"],[1902,"B-10 R1 K11"],[1996,"T-9 K0 R9"],[2070,"P-10 R0 K9"],[2175,"K-11 B0 K11"]]},{name:"Big Air",id:"clouds",level:"Freestyle",icon:"bolt",seed:1442,speed:22,length:1850,medals:[1e5,225e3,45e4],snow:"#fffdf4",shade:"#8baee0",shadeDeep:"#5c77ac",fog:"#b6cce5",tree:"#17508a",rock:"#5567a3",flags:"#e33285",second:"#5838cf",sky:"#008bff",rail:"#5d32d8",sun:"#fff4d9",lines:[[48,"R-11 X0 R11"],[158,"K-11 X0 K11"],[268,"R-10 X0 B11"],[378,"B-11 X0 R11"],[488,"P-10 X0 K11"],[598,"R-11 X0 P10"],[708,"K-11 X0 K11"],[818,"R-11 X0 R11"],[928,"B-11 X0 P11"],[1038,"P-10 X0 K11"],[1148,"R-10 X0 R10"],[1258,"B-11 X0 K11"],[1368,"K-11 X0 B11"],[1478,"R-11 X0 P10"],[1588,"B-11 X0 R10"],[1698,"B-11 X0 B11"]]},{name:"Halfpipe",id:"halfpipe",level:"Freestyle",icon:"pipe",pipe:!0,seed:3917,speed:18,walls:18,medals:[1e5,6e5,15e5],snow:"#e7f4ff",shade:"#5477aa",shadeDeep:"#2f5585",fog:"#5874a4",tree:"#132960",rock:"#485d9e",flags:"#ff2675",second:"#06e5ff",sky:"#282bb5",rail:"#3153c3",sun:"#ffe5fb"},{name:"Pipe City",id:"pipe-city",level:"5 pipes",icon:"city",pipe:!0,seed:6238,speed:19,walls:20,medals:[175e3,9e5,25e5],snow:"#ffecd6",shade:"#7284b4",shadeDeep:"#4b5984",fog:"#b7aed1",tree:"#192c68",rock:"#3f528c",flags:"#ff3066",second:"#993eff",sky:"#3650bf",rail:"#4b4dcb",sun:"#ffe0bd",colors:["#963cff","#00cbcf","#ff6729","#0088ff","#ff266a"]},{name:"Mega Park",id:"mega-park",level:"Stunts",icon:"loop",megaPark:!0,seed:76476,speed:28.8,length:2290,medals:[195e3,405e3,68e4],snow:"#fff1da",shade:"#8598c6",shadeDeep:"#50618e",fog:"#c4bbd4",tree:"#284675",rock:"#394977",flags:"#fc3067",second:"#0b9add",sky:"#3167aa",rail:"#16357e",sun:"#ffdebd",lines:[]}],al=18,ll=8,ii=1/120,ie=9.81,Bt={radius:al,flat:ll,rim:ll+al,arc:ll+Math.PI*al/2,popLine:ll+al*.65,maxAir:56,boostedMax:66,gap:20};function Ti(i){let{radius:t,flat:e,arc:n}=Bt,s=Math.sign(i);if(Math.abs(i)<=e)return{x:i,h:0,angle:0};let r=(Math.min(Math.abs(i),n)-e)/t;return{x:s*(e+t*Math.sin(r)),h:t*(1-Math.cos(r)),angle:r*s}}function Dd(i,t){let{flat:e,radius:n,rim:s}=Bt,r=i.colors?.length||1,o=2*s+Bt.gap,a=Array.from({length:r},(f,d)=>(d-(r-1)/2)*o),l=a.at(-1)+s,c=()=>0,u=f=>(i.megaPark?hi:-.165)*f,h=f=>{if(Math.abs(f)>l)return n-Math.max(0,Math.abs(f)-l-26)*.27;let d=Math.abs(f-Math.round(f/o)*o);if(d>s)return n-Math.min(5.5,(d-s)*1.75);let g=Math.max(0,d-e);return n-Math.sqrt(Math.max(0,n*n-g*g))};return{...i,index:t,pipes:r,centers:a,spacing:o,half:l,center:c,slope:u,bank:h,floor:(f,d)=>u(d)+h(f),objects:[]}}function cl(i=0,{lap:t=0,tail:e=null}={}){let n=Oe[i];if(n.pipe)return Dd(n,i);let s=[],r=(y,_,v,S)=>s.push({type:y,x:_,s:v,...S}),o=t?n.seed+Math.imul(t,2654435761)>>>0:n.seed,a=pi(o),l=18,c=n.megaPark?()=>0:y=>{let _=i===3?.73:1+i*.24;return(14*Math.sin(y*.0104)-9.5*Math.sin(y*.016+.3)+7.1*Math.sin(y*.025-.6))*_},u=n.megaPark?y=>hi*y:y=>-.218*y+2.9*Math.cos(y/47)+1.1*Math.sin((y-20)/19)+(i===3?.85:i)*1.12*Math.sin(y/31),h=n.megaPark?Ld(r,s,t,a):null,f=t&&n.megaPark?Dd({...n,pipe:!0,seed:o,speed:19,colors:Oe.find(y=>y.id==="pipe-city").colors,walls:h.walls},i):null,d=(y,_)=>{let v=Math.max(0,Math.abs(y)-13.5);if(!v)return 0;let S=1+.23*Math.sin(.017*_);if(h)for(let A of h.gaps)S*=kt(O(Math.max(A.s-_,_-A.end)/18,0,1));if(v<=3)return v*v*.132*S;if(v<5){let A=Math.min(1,(v-3)/1.5);return(1.188*(1+A)+.924*(1-Math.sqrt(1-A*A)))*S}let T=(v-5)*(.036+.095*Math.sin(_*.034+Math.sign(y)*.9));return 3.3*S+T*(h?S:1)},g=y=>kt(O(Math.max((y-h.pipeStart+Be)/Be,e?1-y/Be:0),0,1)),x=f?(y,_)=>{let v=g(_);if(v===0)return d(y,_);let S=f.bank(y+(_<Be&&e?e.x:0));return v===1?S:Qt(d(y,_),S,v)}:d,p=(y,_)=>u(_)+x(y,_);for(let y=0;y<n.lines.length;y++){let[_,v]=n.lines[y],S=v.split(" ");for(let[T,A]of S.entries()){let I=A[0],M=Number(A.slice(1));if(["K","B","X"].includes(I)){let C=I==="X",L=I==="B"||C;if(r("ramp",M,_,{xl:C,mega:L,w:C?11.5:y===0&&!i?10.4:L?8.6:7.3,height:C?5.2:L?3.5:2.25,len:C?18.5:L?14.5:11}),L||y===0||(y+T+i)%4===0){let Z=(C?25:L?22:16)*n.speed/21,V=(C?3.18:L?2.46:1.95)*n.speed,et=Qt(c(_),c(_+V),Z/V),nt=u(_)+Z*(u(_+1)-u(_-1))/2-u(_+Z);r("hoop",M+et-c(_+Z),_+Z,{h:(C?16.15:L?10.72:7.63)+nt,radius:2.85})}}if(I==="R"&&r("rail",M,_-6,{len:18+a()*7,curve:y%3===0}),I==="P"&&r("boost",M,_-9,{len:11,w:6}),I==="T"&&r("pine",M,_,{radius:1.35,height:6.6}),I==="L"&&r("log",M,_,{radius:3.5,height:1.1}),I==="L"||I==="T"||(i===3?I!=="X":T>0&&(T+y)%2)||y===0&&M!==0&&i===0)continue;let b=I==="X"?23:I==="B"?19:16,R=y===0||i===3?0:(a()-.5)*7;for(let C=0;C<4;C++)r("bolt",M+R*C/3,_-b-C*6,{h:1.15})}}if(!h)for(let y=115;y<n.length-80;y+=112){let _=a()>.5?1:-1;for(let v=0;v<5;v++){let S=_*(14+v*.7),T=y+v*5;r("bolt",S,T,{h:1.25+x(S,T)})}}f||r("finish",0,n.length,{}),s.sort((y,_)=>y.s-_.s),s.forEach((y,_)=>y.key=_);let m={...n,...h,index:i,seed:o,half:l,center:c,slope:u,floor:p,bank:x,objects:s};return f&&Object.assign(m,{lap:t,city:f,tail:e,blend:g,length:1/0,centers:f.centers,colors:f.colors,pipes:f.pipes}),m}var bn=1.65;function ni(i,t,e=i.x,n=null){let s=O(1+(t-i.s)/i.len,0,1),r=O((Math.abs(e-i.x)-i.w*.5)/bn,0,1),o=i.height*s*(.25+.75*s),a=1-kt(r);return n&&(n.along=i.height*(.25+1.5*s)*a/i.len,n.across=-Math.sign(e-i.x)*o*6*r*(1-r)/bn),o*a}function hl(i,t,e,n){if(t<i.s-i.len||Math.abs(e-i.x)>i.w*.5+bn)return 0;let s=ni(i,t,e);return s>n+(t>=i.s?.2:0)?s:0}function Ei(i,t){return t<i.s?1.06*O(1+(t-i.s)/3.6,0,1):1.06+(i.curve?Math.sin(O((t-i.s)/i.len,0,1)*Math.PI)*1.24:0)}function ul(i,t,e,n,s){let r=i.s-t;if(s>0||r>=3.6||r<=2-i.len||Math.abs(i.x-e)>=1.5)return null;let o=Ei(i,t);return n>o+.18||r<=-.68&&n<o-.23?null:o}function kd(i,t){return i.medals.reduce((e,n)=>e+(t>=n?1:0),0)}var Vn=["chill","sport","pro"],Nr=1.3,Oo=.72,sn=.16,ls=.46,fl=.2,$s=.25,Ud=.98,dl=.75,O0=.23,Ks=i=>i.difficulty!=="chill";function lu(i,t){i.lastTrick=i.t,i.inputLeft=t,i.stomp&&i.stomp!=="early"&&(i.stomp="held")}function Nd(i,t){let e=i.air;if(i.difficulty!=="pro"||!e||e.stomp||i.crash)return;let n=i.remainingAir;n>Nr||e.t+n<dl||(e.stomp=n>ls?"early":t?"held":n<=fl?"perfect":"good")}function cu(i){i.stomp="",i.window=0,i.edge=0,i.inputLeft=void 0}function hu(i,t){return((i.difficulty==="chill"?68:i.difficulty==="pro"?41:48)-O(.26*(i.speed-20)+.32*(t-10),-3,6))*Math.PI/180}var uu=i=>Ue*(i*.55+kt(i)*.45);function fu(i,t=0){let e=i.spin;if(!e.duration||e.t+t>=e.duration||i.flip.duration-i.flip.t>t||i.special&&i.specialLength-i.specialTime>t)return 0;let n=t?uu((e.t+t)/e.duration):Math.abs(e.angle);return e.sign*(Ue-n)}function Fd(i){return Math.max(i.flip.duration-i.flip.t,i.spin.duration-i.spin.t,i.special?i.specialLength-i.specialTime:0)}function Bd(i,t,e,n){let s=i.air;t&&lu(s,e);let r=i.difficulty==="pro";e<=(r?ls:Oo)&&s.t+e>=dl&&(!s.window&&(r||t)&&i.emit("landNow"),s.window+=n);let o=s.t-(s.lastTrick??-1),a=Math.min(1,Math.max(0,1-e/Oo));s.edge=a*Math.max(0,1-o/(r?.1:sn))}function pl(i){let t=i.air;if(!Ks(i)||t.t<dl||t.window<O0)return"safe";if(i.difficulty==="pro")return!t.stomp&&i.remainingAir>fl*.5?"safe":Fd(t)>0?"short":t.stomp||(t.lastTrick===t.t?"held":"missed");let e=t.t-(t.lastTrick??-1);return e?t.inputLeft>=sn?t.inputLeft<=ls?"perfect":"safe":e<sn?"late":"safe":"late"}var Mn=i=>Object.hasOwn(zo,i),zo={late:"Release tricks sooner",early:"Wait for green",held:"Release tricks first",short:"Unfinished trick",missed:"Missed the landing",edge:"Caught an edge",obstacle:"Clipped an obstacle"};function Od(i){let t=i.air;if(!Ks(i)||!t||i.crash)return"";let e=i.remainingAir;if(e>Nr||t.t+e<dl)return"";let n=t.lastTrick===t.t,s=!t.approach&&!t.landingRail;if(i.difficulty==="pro"){let o=Fd(t);if(o>e+.006){let a=s&&fu(t,e),l=i.pipe?0:Math.max(0,ie*e-i.vh-t.gradeSpeed+i.speed*t.landingGrade+i.vx*t.landingCross);if(!a||Math.abs(a)>=hu(i,l))return!t.approach&&!t.boosted&&e>.065?"rescue":"short";if(t.stomp)return Mn(t.stomp)?t.stomp:"loose"}return t.stomp?o>0&&!Mn(t.stomp)?"finishing":t.stomp:n?e>ls?"prepare":"release":e>ls?"ready":"stomp"}if(t.lastTrick===void 0)return"";if(n)return e<sn?s&&e>=sn/2?"hurry":"late":e<=Oo?"release":"ride";let r=Math.max(t.inputLeft??0,e+t.t-t.lastTrick);return r<sn?s&&r>=sn/2?"loose":"late":"safe"}var cs=[{id:"barrel",name:"Barrel roll",duration:.71,points:340,color:"#37e8ff",hint:"Roll a full turn sideways, like a stunt plane."},{id:"kick",name:"Kickflip",duration:.68,points:380,color:"#ffce18",hint:"Kick the board loose and flip it twice under your boots."},{id:"heli",name:"Helicopter",duration:.76,points:410,color:"#65fbd5",hint:"Float above your board while it spins three times."},{id:"orbit",name:"Orbit",duration:1.05,points:560,color:"#ff4f9b",hint:"Send a free-spinning board on a full orbit around you."},{id:"super",name:"Superman",duration:.96,points:500,color:"#ff9633",hint:"Stretch out in flight and tow your board by one hand."},{id:"hand",name:"Handstand",duration:1.06,points:600,color:"#40ecff",hint:"Plant both hands on the board and kick your feet into the sky."},{id:"rocket",name:"Rocket ride",duration:.9,points:470,color:"#ff7c3e",hint:"Stand the board on its tail and launch upright like a rocket."},{id:"vortex",name:"Vortex",duration:1.04,points:660,color:"#d389ff",hint:"Whip around a tilted axis as the board spins the other way."}],hs=Object.fromEntries(cs.map(i=>[i.id,i])),Ho=["orbit","kick","barrel","hand","vortex","super","heli","rocket"],Zs=["spin","flip","front","grab","wild",...cs.map(i=>i.id)],du=()=>({count:0,positive:0,t:0,duration:0,angle:0,sign:1});function ml(i,t){return{kind:i,pop:t,t:0,spin:du(),flip:du(),grip:"",gripTime:0,gripPose:0,grabs:[],hoop:!1,move:"",boosted:!1,kickTime:-5,special:null,specialTime:0,specialLength:0,queue:[],tricks:[],specialPoints:0,combo:0,gripLock:0}}var zd=i=>["","","Double ","Triple ","Quad ","Quintuple "][i]??i+"\xD7 ";function Fr(i,t=!1){let{spin:e,flip:n}=i,s=n.count+(t&&n.duration?1:0),r=e.count+(t&&e.duration?1:0),o=n.positive+(t&&n.duration&&n.sign>0?1:0),a=e.positive+(t&&e.duration&&e.sign>0?1:0),l=s>o&&o>0,c=r*360;if(s&&r){if(l)return"Rewind cork "+c;let u=o?a?"Cork":"Rodeo":a?"Misty":"McTwist";return zd(s)+u+" "+c}return s?l?"Rewind flip":zd(s)+(o?"Backflip":"Frontflip"):r?(a===0?"BS ":a===r?"FS ":"Revert ")+c:""}function gl(i){let t=i.spin.count,e=i.flip.count,n=+(t>0)+ +(e>0)+ +(i.grabs.length>0)+ +(i.tricks.length>0),r=(i.entry?.points||0)+(i.entry?.count&&n?165:0)+Math.max(0,n-1)*130+Math.max(0,i.grabs.length-1)*100,o=e>i.flip.positive&&i.flip.positive>0;return t*155+e*215+i.specialPoints+i.gripTime*108+(i.grip?90:0)+r+(o?280:0)}function Vo(i,t=!1){let e=i.transfer?.rail&&i.entry?[...i.entry.parts]:[],n=Fr(i,t);return n&&e.push(n),i.transfer&&!i.approach&&e.push(i.transfer.steps===2?"Double transfer":"Transfer"),i.alley&&e.push("Alley-oop"),i.entry&&!i.transfer?.rail&&e.push(...i.entry.parts),e.push(...i.grabs,...i.tricks.map(s=>s.name)),t&&i.special&&e.push(i.special.name),!e.length&&!i.approach&&e.push({canyon:"Canyon jump",stunt:"Kick out",pipe:"Wall air",rail:"Rail pop",bank:"Wall air",mega:"Big air",xl:"Sky high",ramp:"Air",ollie:"Ollie"}[i.kind]||"Air"),e}function Go(i){let t=[];for(let e=0;e<i.length;){let n=i[e],s=1;for(;e+s<i.length&&i[e+s]===n;)s++;t.push((s===1?"":s+"\xD7 ")+n),e+=s}return t}function mu(i,t=!1){let e=Go(Vo(i,t));if(i.entry&&i.transfer?.rail){let a=Fr(i,t)||i.special?.name||i.tricks.at(-1)?.name,l=i.approach?"Hop to "+i.transfer.rail.name:i.entry.rails>1?i.entry.rails+" rails":i.transfer.rail.name;return a?l+" + "+a:l+" transfer"}let n=e.join(" + ");if(n.length<=29||e.length===2)return n;let s=e[e.length-1],r=e[0].length+s.length<=21;return(r?e[0]+" + "+s:e[0])+" + "+(e.length-(r?2:1))+" more"}function pu(i,t,e,n,s,r,o,a){if(!t.duration&&(a||i.taps[e])){let c=i.difficulty==="pro",u=i.taps[e]?.29:t.count?s*.83:.4;(c||r>u+.07)&&(t.sign=n,t.t=0,t.duration=c?s:Math.min(r-.065,s),c&&(i.spent[e]=!0),i.taps[e]=0,i.emit("trick",e))}if(!t.duration)return;t.t+=o;let l=Math.min(1,t.t/t.duration);if(t.angle=t.sign*uu(l),l>=1){t.count++,t.sign>0&&t.positive++;let c=i.air;e==="spin"&&c?.wall&&t.sign===-c.wall&&!c.alley&&(c.alley=!0,i.emit("alley")),t.t=t.duration=t.angle=0,i.emit("rotation",e)}}function z0(i,t,e,n,s){if(!t.special){let r=t.queue[0];if(r||(r=cs.find(u=>i.taps[u.id])?.id),!r&&(i.taps.wild||e("wild"))&&(r="wild"),r||(r=cs.find(u=>e(u.id))?.id),!r)return;let o=r==="wild",a=hs[o?Ho[i.tour%Ho.length]:r],l=i.taps[r]||t.queue.length,c=i.difficulty==="pro";if(!c&&s<a.duration*(l?.55:.79)+.08)return;t.queue.length&&t.queue.shift(),o&&i.tour++,i.taps[r]=0,t.special=a,t.specialTime=0,t.specialLength=c?a.duration:Math.min(s-.07,a.duration),c&&(i.spent[r]=!0),i.emit("special",a)}if(t.specialTime+=n,t.specialTime>=t.specialLength){let r=t.special;t.specialPoints+=r.points*(t.tricks.includes(r)?.45:1),t.tricks.push(r),t.special=null,t.specialTime=0,t.specialLength=0,i.emit("specialDone",r)}}function xl(i,t,e){let n=i.air;n.t+=e,i.stats.airTime+=e;let s=i.remainingAir,r=l=>t[l]&&!i.spent[l];Ks(i)&&Bd(i,Zs.some(l=>t[l]),s,e);let o=i.taps.front>0||!i.taps.flip&&r("front")&&(!r("flip")||n.flip.sign>0);pu(i,n.spin,"spin",t.left?-1:1,.71,s,e,r("spin")),pu(i,n.flip,o?"front":"flip",o?-1:1,.78,s,e,r(o?"front":"flip"));let a=s>.115&&(i.taps.grab>0||r("grab"));if(a){let l=t.left?"Tail grab":t.right?"Nose grab":t.down?"Stalefish":t.up?"Melon":"Indy";n.gripLock=Math.max(0,n.gripLock-e),(!n.grip||!n.gripLock&&l!==n.grip)&&(n.grip=l,n.gripLock=.22,n.grabs.includes(l)||(n.grabs.push(l),i.emit("trick","grab"))),n.gripTime+=e}n.gripPose=Vt(n.gripPose,a?1:0,16,e),z0(i,n,r,e,s),n.combo=n.spin.count+n.flip.count+n.grabs.length+n.tricks.length+(n.entry?.count||0)+ +!!n.transfer,n.move=mu(n,!0)}function Hd(i){if(!i?.special)return null;let t=O(i.specialTime/i.specialLength,0,1),e=kt(O(Math.min(t,1-t)*4.35,0,1)),n=Ue*(.3*t+.7*kt(t));return{id:i.special.id,weight:e,theta:n,t}}function us(){return{t:0,spin:du(),gripPose:0,press:0,pressHold:0,pressDir:0,moves:[],special:null,specialTime:0,specialLength:0,handDone:!1}}function Wo(i,t=!1){let e=[...i.moves],n=i.spin.count+(t&&i.spin.duration?1:0);return n&&e.unshift("Rail "+n*360),t&&i.special&&e.push("Handplant"),e}function Br(i,t,e){let n=i.grind;n.t+=e;let s=l=>t[l]&&!i.spent[l];pu(i,n.spin,"spin",t.left?-1:1,.56,1/0,e,s("spin")),!n.special&&!n.handDone&&(s("wild")||i.taps.wild||s("hand")||i.taps.hand)&&(n.special=hs.hand,n.specialTime=0,n.specialLength=.83,i.taps.wild=i.taps.hand=0,i.emit("special",n.special)),n.special&&(n.specialTime+=e,n.specialTime>=n.specialLength&&(n.moves.push("Handplant"),n.handDone=!0,i.emit("specialDone",n.special),n.special=null)),(i.taps.flip||i.taps.front)&&(n.pressHold=.36,n.pressDir=i.taps.front?-1:1,i.taps.flip=i.taps.front=0),n.pressHold=Math.max(0,n.pressHold-e);let r=s("front")?-1:s("flip")?1:n.pressHold?n.pressDir:0;n.press=Vt(n.press,r,14,e);let o=!n.special&&(s("grab")||i.taps.grab>0);n.gripPose=Vt(n.gripPose,o?1:0,16,e);let a=l=>{n.moves.includes(l)||(n.moves.push(l),i.emit("trick","grind"))};Math.abs(n.press)>.74&&a(n.press>0?"Tail press":"Nose press"),n.gripPose>.78&&a("Grab slide")}function Or(i,t){let e=Wo(t),n=t.moves.length+t.spin.count,s=t.moves.length*180+(t.handDone?285:0)+t.spin.count*210;i.entry={parts:e,count:n,points:s},i.entryPress=t.press,t.spin.duration&&(i.spin={...t.spin,count:0,positive:0}),t.special&&(i.special=t.special,i.specialTime=t.specialTime,i.specialLength=t.specialLength)}var Vd=Math.PI/180,yl=14*Vd;function vl(i){let t=i.yaw-(i.pipe?0:Math.atan2(i.vx,i.speed));return t-Math.round(t/Math.PI)*Math.PI}function Gd(i,t,e){let n=i.air,s=pl(i);if(e?.type==="rail"||e?.type==="stunt")return s;let r=s==="short"&&(n.stomp==="good"||n.stomp==="perfect")?fu(n):0;if(Math.abs(r)>Math.PI/2)return s;let o=n.t-n.lastTrick,a=s==="late"&&o>=sn/2;if(Mn(s)&&!r&&!a)return s;let l=t.angle+r-(a?n.edge*.84:0),c=hu(i,t.normal);if(Math.abs(l)>=c||Math.abs(r)>c)return n.catchAngle=Math.abs(l)>=c?l:r,"edge";if(!a&&!r&&Math.abs(l)<yl)return s;let u=Math.sign(l)||1,h=Math.max(yl,Math.abs(l)),f=i.difficulty==="pro",d=i.difficulty==="chill",g=!d&&h>(f?24:30)*Vd,x=(f?.72:.91)-.15*h/c;t.angle=u*h;let p=i.pipe?n.lastSteer:n.direction;return i.balance={air:n,side:u,start:h,angle:t.angle,limit:c,needsTap:g,assisted:d,spin:!!r,left:x,corrected:!1,leaning:!d&&p===u},"skid"}function gu(i,t){t===-i.side&&(i.corrected=!0)}function Wd(i,t,e){gu(i,t),i.leaning=!i.assisted&&!i.corrected&&t===i.side;let n=Math.abs(i.angle);if(i.corrected||!i.leaning&&!i.needsTap){let s=i.corrected?3.4:1.1;if(i.angle=i.side*Math.max(0,n-s*e),!i.angle)return"saved"}else{let s=Math.min(1,e/i.left*(i.leaning?1.5:1));if(i.angle=i.side*(n+(i.limit-n)*s),i.left=Math.max(0,i.left-e),!i.left)return"edge"}}function qd(i){let t=i.air;if(!i.spin)return t;let e=t.spin,n={...e,count:e.count+1,positive:e.positive+ +(e.sign>0),angle:0,duration:0,t:0};return{...t,spin:n,combo:t.combo+1,alley:t.alley||e.sign===-t.wall}}function fs(i){i.edge=i.skid=i.yaw=i.across=i.along=0}function Xd(i,t,e){let n=i.course,s=Math.hypot(1,i.across),r=Math.hypot(i.speed,i.vx*s),o=Math.atan2(i.vx*s,i.speed),a=i.balance,l=!a&&n.megaPark&&!t&&Math.abs(i.x)<7&&n.tracks.some(C=>C.s>=i.s&&C.s-i.s<23);i.ramp&&n.objects[i.ramp.id].gap&&t*i.x>0&&(t*=kt(O((n.half-Math.abs(i.x))/6,0,1)));let c=Math.asin(Math.min(.59,13.5/Math.max(1,r))),u=l?Math.asin(O(-i.x*6.5/Math.max(1,r),-.55,.55)):t*c,h=Vt(i.yaw,u,l?24:t?14:19,e);a?i.yaw=o+a.angle:i.yaw+=O(h-i.yaw,-7*e,7*e);let f=r*Math.sin(i.yaw-o),d=O((Math.abs(f)-(a?1:4))/9,0,1);i.skid=Vt(i.skid,Math.max(d,i.brake),d>i.skid?14:7,e);let g=l?46:Math.min(38,r*r/5.25)*(1-.15*i.skid-.18*Math.max(0,i.squat)),x=a?f*.38:O(f*(l?22:15),-g,g),p=ie*i.across/Math.hypot(1,i.across),m=O(o+(x-p*Math.cos(o))*e/Math.max(1,r),-.92,.92);i.edge=Vt(i.edge,O(.79*x/Math.max(1,g)+.65*Math.sin(m),-1,1),16,e);let y=-i.gradeAt(i.s),_=n.speed+4*i.tuck-10*i.brake+(i.rush?6:i.boost?5:0)+i.pump,S=ie*.218*(.25+.75*(r/_)**2),T=ie*y*Math.cos(m),A=i.boost||i.rush||i.brake>.05?2.9:r<_?1.08:.56,I=a?0:(_-r)*A*(i.ramp?.34:1),M=.36*i.edge*i.edge+6.5*i.skid*i.skid,b=Math.max(.1,r+O(T-S+I-M,-18,12)*e),R=b*Math.sin(m);i.vx=l?i.vx+O(R-i.vx,-46*e,46*e):R,i.speed=Math.sqrt(Math.max(.01,b*b-i.vx*i.vx)),i.vx/=s}function _l(i,t){let{x:e,s:n,course:s}=i;t?.type==="ramp"?ni(t,n,e,i):t?.type==="rail"?(i.along=(Ei(t,n+.08)-Ei(t,n-.08))/.16,i.across=0):(i.across=(s.bank(e+.02,n)-s.bank(e-.02,n))/.04,i.along=(s.bank(e,n+.1)-s.bank(e,n-.1))/.2)}function qo(i,t,e){if(!t&&!i.h&&!i.across&&!i.along)return;let n=i.vx*Math.hypot(1,i.across),r=!e&&!i.ramp?0:i.speed*i.gradeAt(i.s),o=r+i.along*i.speed+i.across*i.vx,l=i.speed*i.speed+i.vx*i.vx+o*o-2*ie*(t-i.h);_l(i,e),i.vx=n/Math.hypot(1,i.across);let c=r+i.along*i.speed+i.across*i.vx,u=i.speed*i.speed+i.vx*i.vx,h=Math.sqrt(Math.max(Math.min(1,49/u),l/(u+c*c)));i.speed*=h,i.vx*=h,i.h=t}function xu(i,t){i.ramp||(i.ramp={pop:!1,power:0});let e=i.ramp;e.id=t.key;let n=1+(i.s-t.s)/t.len,s=1-O(.18*i.speed/t.len,.25,.5);e.ready=n>=s,i.taps.jump&&(e.pop=!0,e.power=Math.max(e.power,kt(O((n-.25)/(s-.25),0,1))),i.taps.jump=0)}function Yd(i,t,e){qo(i,e,t),xu(i,t);let{pop:n,power:s}=i.ramp,r=i.speed*i.along+i.vx*i.across,o=t.xl?3.45-O((i.speed-20)*.23,0,2):t.mega?1.28:1.06,a=n?1.05+1.25*s:0,l=O(r,0,i.speed*1.75*t.height/t.len+1.5)+o+a;i.launch(t.xl?"xl":t.mega?"mega":"ramp",l,n),n&&s===1&&i.emit("perfectPop")}function $d(i){let t=Math.abs(i.vx)*Math.hypot(1,i.across),e=O(t*.79,5.8,10.25)+(i.taps.jump?1.8:0);i.vx=0,i.bankLock=.87,i.launch("bank",e,!!i.taps.jump)}function Kd(i,t){let e=vl(i);if(i.pipe)return{normal:0,angle:e};_l(i,t);let{course:n,s,speed:r,vx:o,across:a,along:l}=i,c=(n.center(s+1)-n.center(s-1))*.5,u=i.gradeAt(s)+l,h=u-a*c,f=r*l+(o+r*(i.air.line-c)*(i.air.scale??1))*a;return{normal:Math.max(0,(f-i.vh)/Math.hypot(1,a,h)),angle:e,grade:u}}function Zd(i,t,e,n){let{normal:s,angle:r,grade:o}=t,a=Math.sin(r),l=e?Math.abs(a):Math.min(1,.45+Math.abs(a)),c=O(s/17+l*.32,0,1);if(i.impact=i.pipe?.13+l*.42:O(c,.07,1),i.rebound=.12+1.36*i.impact*(n?.9:1),i.pipe)return;let{speed:u,vx:h,along:f,across:d}=i,g=(u*f+h*d-i.vh)/(1+d*d+o*o),x=-o*g,p=O(.16*l*l+.044*c*c,0,.23);i.speed=Math.max(1,u*(1-p)+(x>0?Math.min(x*.38,1.4):x)),i.vx=(h-d*g)*(1-.52*l),i.skid=Math.max(i.skid,l),Math.abs(i.x)>i.course.half-.2&&i.x*i.across>0&&(i.bankLock=.48)}function Jd(i,t){i.rebound-=(i.squat*11+i.rebound*15)*t,i.squat=O(i.squat+i.rebound*t*11,-.05,.86)}function jd(i){let t=i.speed*i.along+i.vx*i.across,e=6.1+.45*i.tuck-.65*i.skid-.7*Math.max(0,i.squat);i.launch("ollie",e+O(t,-2.5,5))}function Qd(i,t){if(i.balance&&i.saveSlide(),i.air&&i.land(t),i.crash)return;fs(i),i.ramp=null,i.rail=t;let e=i.grind=us();e.distance=e.progress=0,e.offset=i.x,e.startSpeed=Math.max(t.loop?36:29,i.speed+3.5),i.vh=i.vx=0,i.h=0,i.s=t.s,i.collected.add(t.key),i.taps.jump=0,i.emit("stunt",t)}function tp(i,t,e){let n=i.rail,s=i.grind,r=i.course.slope(n.s)-i.course.slope(i.s)-i.h;i.speed=Math.sqrt(Math.max(1,s.startSpeed**2+2*ie*(r-.038*s.distance)));let o=Math.min(n.length-s.distance,i.speed*e);s.distance+=o,s.progress=s.distance/n.length,i.score+=o*1.5;let a=Ur(n,s.distance,s.offset);if(i.vx=(a.x-i.x)/e,i.vh=(a.h-i.h)/e,i.s=a.s,i.x=a.x,i.h=a.h,i.turn=Vt(i.turn,i.steer*.32,8,e),t.front||i.taps.front?s.outFlip="front":(t.flip||i.taps.flip)&&(s.outFlip="flip"),Br(i,t,e),i.taps.jump){let c=s.progress>=as;(!s.pop||c&&!s.sweet)&&i.emit("stuntCharge",{sweet:c}),s.pop=!0,s.sweet=c,i.taps.jump=0}if(s.distance<n.length)return;i.speed=O(i.speed*.89,25,31),i.vx=0,i.stats.jumps++,i.launch("stunt",s.sweet?14.2:s.pop?12.2:10.1,!0,{sweet:s.sweet,stunt:n});let l=i.air;Or(l,s),l.entry.stunt=n,l.entry.sweet=!!s.sweet,l.entry.parts.unshift(n.name),l.entry.count+=n.turns,l.entry.points+=Math.round(s.distance*5)+(s.sweet?1150:s.pop?380:0),l.combo=l.entry.count,i.taps[s.outFlip||"flip"]=.32}function ep(i,t,e){if(i.air){let r=i.s;if(i.s=t.s,i.land(),i.crash)return;i.s=r}i.ramp&&qo(i,t.height,t);let n=i.speed;i.speed=O(n,24.6,28.3);let s=22+(e?1.65:0)+O((n-25)*.125,0,.65);i.h=Math.max(i.h,t.height),i.launch("canyon",s,e),i.air.gap=t.gap,i.air.rings=0,i.emit("gap",t.gap)}var Xo=46e-5,bl=(i,t)=>Math.log1p(Xo*i*t)/Xo,ip=(i,t,e)=>i.aim*e-(t-i.aim)*Math.expm1(-i.rate*e)/i.rate;function np(i,t,e){if(!e)return O(i,-t,t);let n=Math.abs(i)-t+e;return n<=0?i:Math.sign(i)*(t-e*Math.exp(-n/e))}function H0(i){let{course:t,s:e,h:n,speed:s,air:r}=i;if(t.megaPark)return 0;let o=(i.vh+Math.sqrt(i.vh*i.vh+2*ie*Math.max(0,n)))/ie,a=i.vh+r.gradeSpeed;for(let c=0;c<3;c++){let u=e+bl(s,o),h=n+a*o-ie*o*o/2+t.slope(e)-t.slope(u),f=ie*o-a+i.gradeAt(u)*s/(1+Xo*s*o);o=Math.max(.04,o+h/Math.max(2,f))}let l=bl(s,o);return(t.center(e+l)-t.center(e)-r.bend)/l}function V0(i){let{course:t,air:e,speed:n}=i,s=t.center(i.s)+e.x,r=t.slope(i.s)+i.h,o=i.vh+e.gradeSpeed,a=[];for(let c=i.first;c<t.objects.length;c++){let u=t.objects[c];if(u.s>i.s+n*10+34)break;(u.type==="ramp"||u.type==="rail"||u.type==="stunt")&&(i.collected.has(u.key)||a.push(u))}let l=i.s;for(let c=1;c*ii<10;c++){let u=c*ii,h=bl(n,u),f=i.s+h,d=r+o*u-ie*u*u/2-t.slope(f),g=np(s+h*e.line+ip(e,e.vx,u)-t.center(f),t.half,e.room),x=t.bank(g,f),p=null,m=x;for(let y of a){if(y.s>f+34)break;let _=l<y.s&&f>=y.s;if(y.type==="ramp"&&l<y.s){if(_&&y.gap){p=y;break}let v=hl(y,f,g,x);v>m&&d<=v&&(m=v,p=y);continue}else if(y.type==="rail"&&y.s-f<3.6&&y.s+y.len>f){let v=o-ie*u-i.gradeAt(f)*n/(1+Xo*n*u);if(ul(y,f,g,d,v)!==null){p=y;break}}else if(y.type==="stunt"&&_&&Math.abs(g)<4.5&&d<=.25){p=y;break}}if(p||d<=m){let y={course:t,x:g,s:f};return _l(y,p),e.landingRail=p?.type==="rail"||p?.type==="stunt",e.landingGrade=i.gradeAt(f)+y.along,e.landingCross=y.across,u}l=f}return 10}function sp(i,t){let e=i.air;e.x=i.x,e.vx=i.vx,e.room=O(i.course.half-Math.abs(i.x),0,3.4),e.direction=t,e.aim=t*Math.max(8.3,t*i.vx),e.rate=t?1.36:.12,e.remaining=V0(i)}function yu(i){let t=i.air;t.gradeSpeed=i.speed*i.gradeAt(i.s),t.bend??(t.bend=0),t.line=H0(i),sp(i,t.direction||0)}function rp(i,t,e){let{course:n,air:s}=i;s.direction!==t&&sp(i,t);let r=bl(i.speed,e),o=i.s+r,a=r*s.line+n.center(i.s)-n.center(o);s.bend+=a,s.x+=a+ip(s,s.vx,e),s.vx=Vt(s.vx,s.aim,s.rate,e),i.x=np(s.x,n.half,s.room),s.scale=i.x===s.x?1:s.room?(n.half-Math.abs(i.x))/s.room:0,i.vx=s.vx*s.scale;let l=i.vh+s.gradeSpeed;i.h+=l*e-.5*ie*e*e+n.slope(i.s)-n.slope(o),i.s=o,i.speed/=1+e*Xo*i.speed,s.gradeSpeed=i.speed*i.gradeAt(o),i.vh=l-ie*e-s.gradeSpeed,s.remaining=Math.max(0,s.remaining-e);let c=O((.95-s.remaining)/.44,0,1),h=Math.min(1,2*Math.abs(t))*(.34+.61*c)*(t-O(s.vx/8.3,-1,1)),f=Math.atan2(i.vx,i.speed)+(i.bankLock?0:O(h,-1.45,1.45));i.yaw=Vt(i.yaw,f,10,e),i.edge=Vt(i.edge,0,10,e),i.skid=Vt(i.skid,0,10,e)}var Yi=40,G0=33,Gn=18,Ni=.72,vu=5,op=2.4,W0=[{name:"Sky arch",color:"#02f6ff"},{name:"Riptide",color:"#ff429a"},{name:"Switchback",color:"#ad74ff"},{name:"Double dip",color:"#ff9930"},{name:"Scissors",color:"#fa3d85"},{name:"High wire",color:"#4ad9ff"},{name:"Sidewinder",color:"#994cfd"},{name:"Roller",color:"#ff7951"}];function Ml(i,t,e,n){let s=(2+2*Math.abs(e%2)+t*3)%4+(Math.floor(e/2)%2?0:4),r=(i.centers[t]+i.centers[t+1])*.5;return{bridge:!0,dir:n,mid:r,gap:t,slot:e,shape:s,...W0[s],s:e*Yi+4,len:G0,x:r-n*(Bt.gap/2-op)}}function Ui(i,t){let e=O(t,0,1),n=Math.sin(Math.PI*e),s=2*e-1,r=Bt.gap/2-op,o=r*(2*kt(e)-1),a=0;switch(i.shape){case 0:a=1.78*n*n;break;case 1:a=1.26*n*n-4.42*n**8;break;case 2:a=1.18*n*n,o=Math.sign(s)*r*kt(Math.abs(s))+4.1*Math.sin(4*Math.PI*e)*n*n;break;case 3:a=1.69*n*n-3.66*Math.sin(2*Math.PI*e)**2;break;case 4:o+=8.25*Math.sin(2*Math.PI*e)*n*n,a=.85*n*n+1.6*Math.sin(2*Math.PI*e)**2;break;case 5:a=3.85*n*n;break;case 6:o-=3.55*Math.sin(6*Math.PI*e)*n**4,a=1.33*Math.sin(3*Math.PI*e)**2;break;case 7:a=2.26*Math.sin(3*Math.PI*e)*n*n;break}let l=O((e-.82)/.18,0,1);return{x:i.mid+o*i.dir,h:Bt.radius+a+1.39*l*l,s:i.s+i.len*e}}function Sl(i,t){let e=Ui(i,t-.001),n=Ui(i,t+.001),s=n.s-e.s;return{dx:(n.x-e.x)/s,dh:(n.h-e.h)/s}}function ap(i,t,e){let n=i.remainingAir,s=i.speed,r=(s+Gn)*.5,o=r*n,a=Math.round((i.s+o-4)/Yi),l=Math.ceil((i.s+o*.56-4)/Yi),c=Ml(i.course,t>0?e:e-1,Math.max(a,l),t),u=c.s-i.s,h=r+Math.max(0,38-Math.max(Gn,s))/1.5,f=Math.max(n,u/h);return f>n&&(i.vh=.5*ie*f-(i.h-Bt.radius)/f),{rail:c,start:i.s,speed:s,duration:f,adjust:u-r*f,elapsed:0}}function wl(i,t){let e=i.rail,n=i.grind;if(n.number>=vu)return null;let s=n.progress>=Ni,r=t?-t:s?e.dir:-e.dir,o=e.slot+(s?2:1);return n.next?.dir===r&&n.next.slot===o?n.next:Ml(i.course,e.gap,o,r)}function lp(i,t,e){let n=t.s-i.s,s=.5*(i.speed+Gn),r=O(n/s,1.29,3.07),o=()=>{let a=Math.min(i.speed,1.19*n/r),l=n-.5*(a+Gn)*r;return{rail:t,start:i.s,speed:a,duration:r,adjust:l,elapsed:0,hop:!0}};for(let a=0;a<3;a++){let l=o(),c=r;for(let u=1;u<32;u++){let h=u/32,f=(hp(l,h)-i.rail.s)/i.rail.len;if(f>=1)break;let x=2*((Ui(i.rail,f).h-i.h-(Bt.radius-i.h)*h)/(h*(1-h))+1.35)/ie;x>c*c&&(c=Math.sqrt(x))}if(c<=r+.001)break;r=Math.min(3.12,c)}return e&&(r+=.21),o()}function cp(i){let t=i.rail,e=i.grind,n=i.course.slope(t.s)+Bt.radius-i.course.slope(i.s)-i.h,s=e.entrySpeed2+2*ie*(n-.059*e.distance);return Math.sqrt(Math.max(0,s))*Math.cos(e.pitch)*Math.cos(e.yaw)}function hp({duration:i,start:t,speed:e,adjust:n},s){return t+i*s*(e+.5*(Gn-e)*s)+n*kt(s)}function up(i,t,e){let{duration:n,speed:s,adjust:r}=t;t.elapsed=Math.min(n,t.elapsed+e);let o=t.elapsed/n,a=(Gn-s)*o;i.s=hp(t,o),i.speed=s+a+6*o*(1-o)*r/n}var{radius:Sn,arc:Yo,flat:fp,popLine:q0,maxAir:dp}=Bt,Tl=Math.PI*.5,zr=class{constructor(t){this.walls=t.walls,this.centers=t.centers,this.lane=Math.floor(this.centers.length/2),this.visited=new Set([this.lane]),this.transfers=this.doubles=0,this.armed=!1,this.railDistance=this.railPops=this.hops=this.longestLine=0,this.hits=0,this.q=0,this.angle=0,this.direction=0,this.speed=0,this.target=this.energy=4.25,this.pumped=!1,this.pop=0,this.height=this.peak=this.lastPeak=0,this.streak=this.moves=this.points=0,this.pumps=this.perfect=0,this.bestWalls=this.bestMoves=this.bestPoints=this.highest=0,this.done=!1,this.crouch=0,this.lastDirection=0,this.buffered=0}get offset(){return this.centers[this.lane]}get multi(){return this.centers.length>1}hasLane(t=1){let e=this.lane+t*this.direction;return!!this.direction&&e>=0&&e<this.centers.length}get ending(){return this.hits>=this.walls}get sweetSpot(){return this.q*this.direction>=q0}get endless(){return this.walls===1/0}addEnergy(t){this.target=O(this.target+t*(1-this.target/dp),2.2,dp)}steer(t,e){if(!(!e||this.ending)){if(t.rail){t.grind.side=e,t.grind.next=wl(t,e);return}if(t.air){this.multi&&e===this.direction&&this.transfer(t);let n=t.air.transfer?this.direction:-this.direction;e===n&&t.remainingAir<.46&&(this.buffered=e);return}this.direction||(this.direction=e),e===this.direction&&!this.pumped&&(this.pumped=!0,this.pumps++,this.addEnergy(3.35),t.emit("pump",{side:e}))}}transferOption(t){let e=t.air;return!this.multi||!e||e.transfer?.rail||t.vh<0||!this.hasLane()?0:e.transfer?e.transfer.steps===1&&this.hasLane(2)&&e.skipReady&&t.remainingAir>=2.2?2:0:t.remainingAir>=.88?1:0}canCatch(t){let e=t.air;return!this.multi||this.ending||!this.hasLane()||t.rail?!1:e?e.transfer?.rail||e.transfer?.steps===2||t.vh<0||t.remainingAir<.88?!1:(t.x-this.offset)*this.direction<Bt.rim+2.2:!0}requestRail(t){if(!(!this.multi||this.ending)){if(this.autoRail=!1,t.rail){t.grind.pop=!0,t.grind.hop=!!t.grind.next;return}if(t.air?.approach&&t.remainingAir<.27&&(t.air.hopQueued=!0),!t.air){(!this.direction||this.hasLane())&&(this.armed=!this.armed);return}this.canCatch(t)&&this.transfer(t,!0)}}transfer(t,e=!1){let n=e&&this.hasLane()?1:this.transferOption(t);if(!n)return;let s=this.lane,r=s+n*this.direction,o=this.centers[r]-this.direction*Bt.rim,a=Math.abs(o-(this.offset+this.direction*Bt.rim));if(t.air.transfer={steps:n,from:s,to:r,target:o,distance:a},e){let l=ap(t,this.direction,this.lane);t.air.approach=l,t.air.transfer.rail=l.rail,t.emit("railAim",l.rail)}else t.emit("transfer",t.air.transfer)}flyAcross(t,e){let n=t.air.approach?.rail.x??t.air.transfer.target,s=t.remainingAir;if(s<=e||Math.abs(n-t.x)<1e-8){t.x=n,t.vx=0;return}let r=e/s,o=n-t.x,a=t.vx;if(a*s/o>3){let l=a*s/o,c=(1-r)**(l-1);t.x+=o*(1-(1-r)*c),t.vx*=c}else t.x+=o*kt(r)+a*e*(1-r)**2,t.vx=(1-r)*(6*r*o/s+a*(1-3*r))}popOff(t){let e=this.sweetSpot?2:1;e>this.pop&&(this.addEnergy((e===2?3.6:1.45)-(this.pop?1.45:0)),this.pop=e,e===2&&this.perfect++,t.emit("pipePop",{perfect:e===2})),t.taps.jump=0}onSnow(t,e,n,s){let r=+!!e.right-+!!e.left;t.yaw=t.balance?.angle||0,this.steer(t,this.buffered||r),this.buffered=0;let o=this.multi&&(this.armed||e.grind||this.autoRail&&!r);if(!this.direction&&t.time>=(o?.21:.88)&&(this.direction=1),o&&this.hasLane()&&!this.pumped&&this.steer(t,this.direction),t.taps.jump&&!this.ending&&this.popOff(t),!this.direction)return;let a=this.direction;this.target=Math.max(2.2,this.target-t.brake*n*5),this.energy=Vt(this.energy,this.target,this.q*a<0?3.3:10,n);let l=Math.max(0,Sn+this.energy-t.h),c=Math.sqrt(2*s*l),u=Ti(this.q+a*c*n*.5),h=Math.sqrt(2*s*Math.max(0,Sn+this.energy-u.h));this.speed=this.hits||this.q*a>fp?h:Vt(this.speed,h,4.2,n);let f=this.ending&&t.flow;f&&(this.speed*=Math.sqrt(O(-this.q*a/fp,0,1))),this.q=O(this.q+a*this.speed*n,-Yo,Yo),f&&this.q*a>=-.01?(this.q=this.speed=0,this.done=!0):!f&&this.ending&&this.q*a>=-1&&(this.q=-a,this.done=!0);let{x:d,h:g,angle:x}=Ti(this.q);this.angle=x,t.x=this.offset+d,t.h=g,t.vx=a*this.speed*Math.cos(x),t.vh=a*this.speed*Math.sin(x),t.turn=Vt(t.turn,a*O(this.speed/34,.53,.95),9,n);let p=x?O(this.speed**2/(s*Sn*6),0,1):0,y=((this.pop?.49:this.pumped?.28:.075)+.29*p)*(1-.68*Math.abs(x)/Tl);this.crouch=Vt(this.crouch,y,12,n),!(this.q*a<Yo||this.ending)&&(this.energy=this.target,t.vx=0,this.peak=this.height=0,t.h=Sn,t.launch("pipe",Math.sqrt(2*s*this.energy),!!this.pop),t.air.wall=a,t.air.perfect=this.pop===2,t.air.pumped=this.pumped,o&&this.hasLane()?this.transfer(t,!0):this.multi&&r===a&&this.transfer(t),this.autoRail=!1,this.armed=!1)}catchRail(t){let e=t.air,n=e.approach.rail,s=pl(t);if(Mn(s)){t.wipeout(s),this.lane=n.gap+ +(n.dir<0),this.direction=-n.dir,this.q=n.dir*Yo,this.lastPeak=this.peak,this.skidFrom=t.x,t.vx=0;return}e.cleanCatch=s==="perfect",e.cleanCatch&&t.stats.perfectLandings++;let r=t.grind=us();r.incoming=e,r.number=(e.entry?.rails||0)+1,r.progress=r.distance=0;let o=t.gradeAt(n.s);r.yaw=0,r.pitch=Math.atan(o),r.entrySpeed2=Gn**2*(1+o*o),this.angle=0,t.rail=n,r.next=wl(t,0),e.hopQueued&&r.next&&(r.pop=r.hop=!0),t.air=null,t.s=n.s,t.x=n.x,t.speed=Gn,t.vx=t.vh=0,t.squat=.42,t.emit("rail",n),e.cleanCatch&&t.emit("perfectCatch")}slideToWall(t){let e=O(t.fall.age/.48,0,1),n=-this.direction;t.x=this.skidFrom+(this.offset+n*Bt.rim-this.skidFrom)*kt(e),this.angle=n*Tl*kt(e),e>=1&&(this.skidFrom=null,this.hits++,this.speed=0,this.energy=0)}onRail(t,e,n){let s=t.rail,r=t.grind,o=r.progress=O((t.s-s.s)/s.len,0,1),a=Ui(s,o),l=Sl(s,o),c=a.s-(r.s??s.s),u=t.course.slope(a.s+1)-t.course.slope(a.s);r.distance+=Math.hypot(a.x-t.x,a.h-t.h+c*u,c),r.s=a.s,t.x=a.x,t.h=a.h,r.yaw=-Math.atan(l.dx),r.pitch=Math.atan((l.dh+u)*Math.cos(r.yaw)),t.speed=cp(t),t.vx=l.dx*t.speed,t.vh=l.dh*t.speed,this.height=Math.max(0,t.h-Sn),this.crouch=Vt(this.crouch,o>=Ni?.4:.12,12,n),t.turn=Vt(t.turn,O(l.dx*1.3,-.8,.8),9,n);let h=+!!e.right-+!!e.left;h&&(r.side=h),r.next=wl(t,r.side),e.front||t.taps.front?r.outFlip="front":(e.flip||t.taps.flip)&&(r.outFlip="flip"),Br(t,e,n),t.taps.jump&&(r.pop=!0,r.next&&(r.hopOnJump??e.grind)&&(r.hop=!0),t.taps.jump=0),(o>=1||r.pop&&o>=.15)&&this.kickOut(t)}kickOut(t){let e=t.grind,n=e.incoming,s=!!e.pop&&e.progress>=Ni,r=e.hop?lp(t,e.next,n.charged):null,o=r?.duration?.5*ie*r.duration+(Sn-t.h)/r.duration:10.6+(e.pop?1.35:0)+(s?2.4:0)+(n.charged?1.85:0)+O(t.vh*.18,-.85,1.65);t.launch("pipe",o,!0,{sweet:s,rail:n.transfer.rail,hop:!!r});let a=t.air;a.transfer=r?{...n.transfer,rail:r.rail}:n.transfer,r&&(a.approach=r),a.railYaw=e.yaw,a.wall=n.wall,a.pumped=n.pumped,a.perfect=n.perfect,a.queue=n.queue,Or(a,e);let l=a.entry,c=n.entry;l.rails=e.number,l.airTime=n.t+(c?.airTime||0),l.railTime=e.t+(c?.railTime||0),l.distance=e.distance+(c?.distance||0),l.railMoves=l.count+1+(c?.railMoves||0),l.sweet=s,l.gold=(c?.gold||0)+Number(s),l.parts=[...Vo(n),n.transfer.rail.name,...l.parts],l.count+=n.combo;let u=410+e.distance*24+(s?620:0)+(e.number-1)*375;l.points+=gl(n)+n.t*62+u*(n.cleanCatch?1+$s:1),a.combo=l.count+1,t.countTricks(n),t.taps[e.outFlip||"flip"]=.32}inAir(t,e,n,s){let r=t.air,o=this.direction;r.transfer&&this.flyAcross(t,n),t.h+=t.vh*n-s*n*n*.5,t.vh-=s*n,this.height=Math.max(0,t.h-Sn),this.peak=Math.max(this.peak,this.height),this.highest=Math.max(this.highest,this.peak),this.crouch=Vt(this.crouch,0,12,n);let a=t.remainingAir;r.transfer?.steps===1&&r.t>.08&&a>=2.65&&(r.skipReady=!0);let l=r.approach?0:r.transfer?-o:o,c=+!!e.right-+!!e.left;a<.55&&l&&c===l&&c!==r.lastSteer&&(r.cut=!0),(a>.55||c!==l)&&(r.cut=!1),r.lastSteer=c,t.yaw=Vt(t.yaw,r.cut?l*1.08:0,r.cut?6.5:12,n);let u=kt(O(Math.min(r.t,a)/.36,0,1)),h=r.entry?0:o;this.angle=(r.t<a?h:l)*Tl*(1-u),r.recoveryAngle&&(this.angle+=r.recoveryAngle*(1-kt(O((r.t-r.kickTime)/.36,0,1))));let f=r.transfer?.58+Math.min(.36,Math.abs(t.vx)/80):.75*O(t.vh/7,-1,1);if(t.turn=Vt(t.turn,o*f,11,n),xl(t,e,n),t.vh>0||t.h>Sn)return;let d=Math.sqrt(Math.max(0,t.vh*t.vh+2*s*(t.h-Sn)));if(t.h=Sn,r.approach){this.catchRail(t);return}r.transfer&&(this.lane=r.transfer.to,this.q=l*Yo,t.x=r.transfer.target,t.vx=0),this.angle=l*Tl,this.height=0,this.lastPeak=this.peak,this.hits++,t.land(),this.direction=-l,this.pumped=!1,this.pop=0,t.balance&&(this.target=Math.max(2.2,this.target-2*Math.abs(t.balance.angle))),this.speed=d*(t.crash?.34:t.balance?.88:1),this.energy=this.speed*this.speed/(2*s),t.vh=-this.speed}link(t,e,n,s,r){e.combo?(this.streak=this.lastDirection===-e.wall?this.streak+1:1,this.moves+=e.combo,this.bestMoves=Math.max(this.bestMoves,this.moves),this.bestWalls=Math.max(this.bestWalls,this.streak)):r||(this.streak=this.moves=this.points=0,t.chain=t.combo=0),this.lastDirection=e.transfer?-e.wall:e.wall;let o=0,a=!1;if(e.entry&&(this.railDistance+=e.entry.distance,this.railPops+=e.entry.gold,this.hops+=e.entry.rails-1,this.longestLine=Math.max(this.longestLine,e.entry.rails),t.stats.rails+=e.entry.rails),e.transfer){this.transfers++;let c=e.transfer.steps===2;c&&this.doubles++;let u=!this.visited.has(this.lane);this.visited.add(this.lane),a=u&&this.visited.size===this.centers.length,o=(c?2100:660)+(u?500:0)+(a?4500:0)}this.addEnergy(.55+(e.transfer?1.1:0)+(e.combo?1.45:0)+(n&&s?.85:0)+(e.boosted?.9:0));let l=Math.round(this.peak*10)/10;return{count:this.streak,moves:this.moves,above:l,transfer:e.transfer,complete:a,rail:e.entry,perfect:e.perfect,pumped:e.pumped,side:e.wall,scale:1+(e.pumped?.14:0)+(e.perfect?.16:0),bonus:Math.round(o+l*12+(e.perfect?340:e.pop?90:0)+(e.pumped?140:0)+(e.alley?330:0))}}step(t,e,n){this.done||(t.rail?this.onRail(t,e,n):t.air?this.inAir(t,e,n,ie):this.onSnow(t,e,n,ie))}};function pp(){return{distance:0,moves:0,best:0,walls:0,transfers:0,hops:0,rails:0,armed:!1,next:null}}function mp(i,t,e){let n=i.flow;t.combo?(n.moves+=t.combo,n.best=Math.max(n.best,n.moves)):e||(n.moves=i.chain=i.combo=0),i.pipe&&(n.walls++,t.transfer&&n.transfers++,t.entry&&(n.rails+=t.entry.rails,n.hops+=t.entry.rails-1))}function X0(i,t){fs(i);let e=i.course,n=i.pipe=new zr(e.city),s=Math.max(0,Math.abs(i.x)-Bt.flat);n.q=s?Math.sign(i.x)*(Bt.flat+Bt.radius*Math.asin(s/Bt.radius)):i.x,n.angle=Math.sign(i.x)*Math.asin(s/Bt.radius);let r=+!!t.right-+!!t.left;n.direction=r||(Math.abs(i.x)>4?-Math.sign(i.x):e.lap%2?1:-1),n.speed=Math.max(0,n.direction*i.vx),n.target=n.energy=O(8+i.speed*.22+(i.rush?2:0),11,19),n.autoRail=!0,n.armed=i.flow.armed,i.flow.armed=!1,i.bankLock=0}function gp(i){let{course:t,pipe:e,air:n,flow:s}=i,r=n?.transfer?.to??e.lane,o=n?i.remainingAir:0,a=t.city.speed+i.tuck*2.5-i.brake*4+(i.rush?2:0),l=i.s+a*o+(i.speed-a)*(1-Math.exp(-.24*o))/.24,c=s.next?.tail.s-l;if(s.next&&r===s.next.tail.lane&&c>=28&&c<=86)return;let u=Math.ceil((l+38)/Yi)*Yi,h={city:t.city,s:u,x:e.centers[r],lane:r};s.next=cl(t.index,{lap:t.lap+1,tail:h})}function Y0(i){gp(i);let t=i.pipe,e=i.flow.next.tail,{x:n,s}=e;i.course=i.flow.next,i.flow.next=null,i.x-=n,i.s-=s,t.centers=t.centers.map(r=>r-n),i.first=0,i.collected=new Set,i.emit("rebase",e)}function xp(i,t,e){let n=i.pipe;if(!n){i.s>=i.course.pipeStart&&!i.air&&!i.rail&&X0(i,t);return}if(!n.ending){n.hits===n.walls-1&&(i.air&&!i.air.approach?gp(i):i.flow.next=null);return}i.s>=i.course.pipeStart&&Y0(i),n.done&&(i.turn=Vt(i.turn,0,9,e),n.crouch=Vt(n.crouch,0,9,e),i.s>=0&&(i.pipe=null,i.emit("lap",i.course.lap)))}var Op=0,ju=1,zp=2;var Qu=1,Hp=2,Rn=3,Ri=0,_i=1,fe=2,Jn=0,ir=1,hn=2,tf=3,ef=4,Vp=5,bs=100,Gp=101,Wp=102,qp=103,Xp=104,Yp=200,$p=201,Kp=202,Zp=203,Yl=204,$l=205,Jp=206,jp=207,Qp=208,tm=209,em=210,im=211,nm=212,sm=213,rm=214,gc=0,xc=1,yc=2,nr=3,vc=4,_c=5,bc=6,Mc=7,Sc=0,om=1,am=2,jn=0,lm=1,cm=2,hm=3,um=4,fm=5,dm=6,pm=7;var nf=300,hr=301,ur=302,wc=303,Tc=304,ya=306,Ms=1e3,_s=1001,Kl=1002,Ci=1003,mm=1004;var va=1005;var Oi=1006,Ec=1007;var Cs=1008;var un=1009,sf=1010,rf=1011,ho=1012,Ac=1013,Ps=1014,fn=1015,uo=1016,Rc=1017,Cc=1018,fo=1020,of=35902,af=35899,lf=1021,cf=1022,Zi=1023,io=1026,po=1027,Pc=1028,Ic=1029,hf=1030,Lc=1031;var Dc=1033,_a=33776,ba=33777,Ma=33778,Sa=33779,kc=35840,Uc=35841,Nc=35842,Fc=35843,Bc=36196,Oc=37492,zc=37496,Hc=37808,Vc=37809,Gc=37810,Wc=37811,qc=37812,Xc=37813,Yc=37814,$c=37815,Kc=37816,Zc=37817,Jc=37818,jc=37819,Qc=37820,th=37821,eh=36492,ih=36494,nh=36495,sh=36283,rh=36284,oh=36285,ah=36286;var ea=2300,Zl=2301,ql=2302,Wu=2400,qu=2401,Xu=2402;var gm=3200,xm=3201;var uf=0,ym=1,dn="",We="srgb",sr="srgb-linear",ia="linear",Me="srgb";var er=7680;var Yu=519,vm=512,_m=513,bm=514,ff=515,Mm=516,Sm=517,wm=518,Tm=519,$u=35044,fr=35048;var df="300 es",ln=2e3,na=2001;var Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _u=Math.PI/180,Jl=180/Math.PI;function wa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mi[i&255]+mi[i>>8&255]+mi[i>>16&255]+mi[i>>24&255]+"-"+mi[t&255]+mi[t>>8&255]+"-"+mi[t>>16&15|64]+mi[t>>24&255]+"-"+mi[e&63|128]+mi[e>>8&255]+"-"+mi[e>>16&255]+mi[e>>24&255]+mi[n&255]+mi[n>>8&255]+mi[n>>16&255]+mi[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function $0(i,t){return(i%t+t)%t}function bu(i,t,e){return(1-e)*i+e*t}function $o(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ai(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ae=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let p=1-a,m=l*f+c*d+u*g+h*x,y=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let S=Math.sqrt(_),T=Math.atan2(S,m*y);p=Math.sin(p*T)/S,a=Math.sin(a*T)/S}let v=a*y;if(l=l*p+f*v,c=c*p+d*v,u=u*p+g*v,h=h*p+x*v,p===1-a){let S=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=S,c*=S,u*=S,h*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-a*d,t[e+2]=c*g+u*d+a*f-l*h,t[e+3]=u*g-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Mu.copy(this).projectOnVector(t),this.sub(Mu)}reflect(t){return this.sub(Mu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mu=new U,yp=new Pe,qt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=s[0],p=s[3],m=s[6],y=s[1],_=s[4],v=s[7],S=s[2],T=s[5],A=s[8];return r[0]=o*x+a*y+l*S,r[3]=o*p+a*_+l*T,r[6]=o*m+a*v+l*A,r[1]=c*x+u*y+h*S,r[4]=c*p+u*_+h*T,r[7]=c*m+u*v+h*A,r[2]=f*x+d*y+g*S,r[5]=f*p+d*_+g*T,r[8]=f*m+d*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=e*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Su.makeScale(t,e)),this}rotate(t){return this.premultiply(Su.makeRotation(-t)),this}translate(t,e){return this.premultiply(Su.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Su=new qt;function pf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function no(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Em(){let i=no("canvas");return i.style.display="block",i}var vp={};function so(i){i in vp||(vp[i]=!0,console.warn(i))}function Am(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var _p=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bp=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function K0(){let i={enabled:!0,workingColorSpace:sr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Me&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(s.r=eo(s.r),s.g=eo(s.g),s.b=eo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===dn?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return so("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return so("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sr]:{primaries:t,whitePoint:n,transfer:ia,toXYZ:_p,fromXYZ:bp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:_p,fromXYZ:bp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var ue=K0();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hr,jl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hr===void 0&&(Hr=no("canvas")),Hr.width=t.width,Hr.height=t.height;let s=Hr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=no("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Kn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Z0=0,ro=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=wa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wu(s[o].image)):r.push(wu(s[o]))}else r=wu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var J0=0,Tu=new U,Ie=class i extends Zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_s,s=_s,r=Oi,o=Cs,a=Zi,l=un,c=i.DEFAULT_ANISOTROPY,u=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=wa(),this.name="",this.source=new ro(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tu).x}get height(){return this.source.getSize(Tu).y}get depth(){return this.source.getSize(Tu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case _s:t.x=t.x<0?0:1;break;case Kl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case _s:t.y=t.y<0?0:1;break;case Kl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=nf;Ie.DEFAULT_ANISOTROPY=1;var Ne=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(d+1)/2,S=(m+1)/2,T=(u+f)/4,A=(h+x)/4,I=(g+p)/4;return _>v&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=A/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=I/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=A/r,s=I/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends Zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ie(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ro(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends Ql{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sa=class extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var tc=class extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ci,this.minFilter=Ci,this.wrapR=_s,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),El.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),El.copy(n.boundingBox)),El.applyMatrix4(t.matrixWorld),this.union(El)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ko),Al.subVectors(this.max,Ko),Vr.subVectors(t.a,Ko),Gr.subVectors(t.b,Ko),Wr.subVectors(t.c,Ko),ds.subVectors(Gr,Vr),ps.subVectors(Wr,Gr),Js.subVectors(Vr,Wr);let e=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-Js.z,Js.y,ds.z,0,-ds.x,ps.z,0,-ps.x,Js.z,0,-Js.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-Js.y,Js.x,0];return!Eu(e,Vr,Gr,Wr,Al)||(e=[1,0,0,0,1,0,0,0,1],!Eu(e,Vr,Gr,Wr,Al))?!1:(Rl.crossVectors(ds,ps),e=[Rl.x,Rl.y,Rl.z],Eu(e,Vr,Gr,Wr,Al))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wn=[new U,new U,new U,new U,new U,new U,new U,new U],rn=new U,El=new Ki,Vr=new U,Gr=new U,Wr=new U,ds=new U,ps=new U,Js=new U,Ko=new U,Al=new U,Rl=new U,js=new U;function Eu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){js.fromArray(i,r);let a=s.x*Math.abs(js.x)+s.y*Math.abs(js.y)+s.z*Math.abs(js.z),l=t.dot(js),c=e.dot(js),u=n.dot(js);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var j0=new Ki,Zo=new U,Au=new U,En=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):j0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zo.subVectors(t,this.center);let e=Zo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Zo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Au.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zo.copy(t.center).add(Au)),this.expandByPoint(Zo.copy(t.center).sub(Au))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qn=new U,Ru=new U,Cl=new U,ms=new U,Cu=new U,Pl=new U,Pu=new U,ec=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ru.copy(t).add(e).multiplyScalar(.5),Cl.copy(e).sub(t).normalize(),ms.copy(this.origin).sub(Ru);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Cl),a=ms.dot(this.direction),l=-ms.dot(Cl),c=ms.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ru).addScaledVector(Cl,f),d}intersectSphere(t,e){qn.subVectors(t.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,s,r){Cu.subVectors(e,t),Pl.subVectors(n,t),Pu.crossVectors(Cu,Pl);let o=this.direction.dot(Pu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ms.subVectors(this.origin,t);let l=a*this.direction.dot(Pl.crossVectors(ms,Pl));if(l<0)return null;let c=a*this.direction.dot(Cu.cross(ms));if(c<0||l+c>o)return null;let u=-a*ms.dot(Pu);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pe=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,f,d,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,d,g,x,p)}set(t,e,n,s,r,o,a,l,c,u,h,f,d,g,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/qr.setFromMatrixColumn(t,0).length(),r=1/qr.setFromMatrixColumn(t,1).length(),o=1/qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;e[0]=f-x*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-x*h}else if(t.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Q0,t,t1)}lookAt(t,e,n){let s=this.elements;return Fi.subVectors(t,e),Fi.lengthSq()===0&&(Fi.z=1),Fi.normalize(),gs.crossVectors(n,Fi),gs.lengthSq()===0&&(Math.abs(n.z)===1?Fi.x+=1e-4:Fi.z+=1e-4,Fi.normalize(),gs.crossVectors(n,Fi)),gs.normalize(),Il.crossVectors(Fi,gs),s[0]=gs.x,s[4]=Il.x,s[8]=Fi.x,s[1]=gs.y,s[5]=Il.y,s[9]=Fi.y,s[2]=gs.z,s[6]=Il.z,s[10]=Fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],p=n[10],m=n[14],y=n[3],_=n[7],v=n[11],S=n[15],T=s[0],A=s[4],I=s[8],M=s[12],b=s[1],R=s[5],C=s[9],L=s[13],N=s[2],G=s[6],H=s[10],Z=s[14],V=s[3],et=s[7],nt=s[11],yt=s[15];return r[0]=o*T+a*b+l*N+c*V,r[4]=o*A+a*R+l*G+c*et,r[8]=o*I+a*C+l*H+c*nt,r[12]=o*M+a*L+l*Z+c*yt,r[1]=u*T+h*b+f*N+d*V,r[5]=u*A+h*R+f*G+d*et,r[9]=u*I+h*C+f*H+d*nt,r[13]=u*M+h*L+f*Z+d*yt,r[2]=g*T+x*b+p*N+m*V,r[6]=g*A+x*R+p*G+m*et,r[10]=g*I+x*C+p*H+m*nt,r[14]=g*M+x*L+p*Z+m*yt,r[3]=y*T+_*b+v*N+S*V,r[7]=y*A+_*R+v*G+S*et,r[11]=y*I+_*C+v*H+S*nt,r[15]=y*M+_*L+v*Z+S*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],x=t[7],p=t[11],m=t[15];return g*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+p*(+e*c*h-e*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+m*(-s*a*u-e*l*h+e*a*f+s*o*h-n*o*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],x=t[13],p=t[14],m=t[15],y=h*p*c-x*f*c+x*l*d-a*p*d-h*l*m+a*f*m,_=g*f*c-u*p*c-g*l*d+o*p*d+u*l*m-o*f*m,v=u*x*c-g*h*c+g*a*d-o*x*d-u*a*m+o*h*m,S=g*h*l-u*x*l-g*a*f+o*x*f+u*a*p-o*h*p,T=e*y+n*_+s*v+r*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return t[0]=y*A,t[1]=(x*f*r-h*p*r-x*s*d+n*p*d+h*s*m-n*f*m)*A,t[2]=(a*p*r-x*l*r+x*s*c-n*p*c-a*s*m+n*l*m)*A,t[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*d-n*l*d)*A,t[4]=_*A,t[5]=(u*p*r-g*f*r+g*s*d-e*p*d-u*s*m+e*f*m)*A,t[6]=(g*l*r-o*p*r-g*s*c+e*p*c+o*s*m-e*l*m)*A,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*d+e*l*d)*A,t[8]=v*A,t[9]=(g*h*r-u*x*r-g*n*d+e*x*d+u*n*m-e*h*m)*A,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*m+e*a*m)*A,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*d-e*a*d)*A,t[12]=S*A,t[13]=(u*x*s-g*h*s+g*n*f-e*x*f-u*n*p+e*h*p)*A,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*p-e*a*p)*A,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*f+e*a*f)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,x=o*u,p=o*h,m=a*h,y=l*c,_=l*u,v=l*h,S=n.x,T=n.y,A=n.z;return s[0]=(1-(x+m))*S,s[1]=(d+v)*S,s[2]=(g-_)*S,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+m))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(g+_)*A,s[9]=(p-y)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=qr.set(s[0],s[1],s[2]).length(),o=qr.set(s[4],s[5],s[6]).length(),a=qr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],on.copy(this);let c=1/r,u=1/o,h=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=u,on.elements[5]*=u,on.elements[6]*=u,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,e.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ln,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ln)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===na)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ln,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ln)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===na)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},qr=new U,on=new pe,Q0=new U(0,0,0),t1=new U(1,1,1),gs=new U,Il=new U,Fi=new U,Mp=new pe,Sp=new Pe,zi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Mp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sp.setFromEuler(this),this.setFromQuaternion(Sp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var ra=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},e1=0,wp=new U,Xr=new Pe,Xn=new pe,Ll=new U,Jo=new U,i1=new U,n1=new Pe,Tp=new U(1,0,0),Ep=new U(0,1,0),Ap=new U(0,0,1),Rp={type:"added"},s1={type:"removed"},Yr={type:"childadded",child:null},Iu={type:"childremoved",child:null},qe=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new zi,n=new Pe,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new qt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(t,e){return Xr.setFromAxisAngle(t,e),this.quaternion.premultiply(Xr),this}rotateX(t){return this.rotateOnAxis(Tp,t)}rotateY(t){return this.rotateOnAxis(Ep,t)}rotateZ(t){return this.rotateOnAxis(Ap,t)}translateOnAxis(t,e){return wp.copy(t).applyQuaternion(this.quaternion),this.position.add(wp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tp,t)}translateY(t){return this.translateOnAxis(Ep,t)}translateZ(t){return this.translateOnAxis(Ap,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ll.copy(t):Ll.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Jo,Ll,this.up):Xn.lookAt(Ll,Jo,this.up),this.quaternion.setFromRotationMatrix(Xn),s&&(Xn.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(Xn),this.quaternion.premultiply(Xr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rp),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(s1),Iu.child=t,this.dispatchEvent(Iu),Iu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rp),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,t,i1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jo,n1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};qe.DEFAULT_UP=new U(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=new U,Yn=new U,Lu=new U,$n=new U,$r=new U,Kr=new U,Cp=new U,Du=new U,ku=new U,Uu=new U,Nu=new Ne,Fu=new Ne,Bu=new Ne,vs=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){an.subVectors(s,e),Yn.subVectors(n,e),Lu.subVectors(t,e);let o=an.dot(an),a=an.dot(Yn),l=an.dot(Lu),c=Yn.dot(Yn),u=Yn.dot(Lu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(o,$n.y),l.addScaledVector(a,$n.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Nu.setScalar(0),Fu.setScalar(0),Bu.setScalar(0),Nu.fromBufferAttribute(t,e),Fu.fromBufferAttribute(t,n),Bu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nu,r.x),o.addScaledVector(Fu,r.y),o.addScaledVector(Bu,r.z),o}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),Yn.subVectors(t,e),an.cross(Yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),an.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;$r.subVectors(s,n),Kr.subVectors(r,n),Du.subVectors(t,n);let l=$r.dot(Du),c=Kr.dot(Du);if(l<=0&&c<=0)return e.copy(n);ku.subVectors(t,s);let u=$r.dot(ku),h=Kr.dot(ku);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector($r,o);Uu.subVectors(t,r);let d=$r.dot(Uu),g=Kr.dot(Uu);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Kr,a);let p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return Cp.subVectors(r,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(Cp,a);let m=1/(p+x+f);return o=x*m,a=f*m,e.copy(n).addScaledVector($r,o).addScaledVector(Kr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},Dl={h:0,s:0,l:0};function Ou(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=$0(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ou(o,r,t+1/3),this.g=Ou(o,r,t),this.b=Ou(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=Rm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=eo(t.r),this.g=eo(t.g),this.b=eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ue.workingToColorSpace(gi.copy(this),t),Math.round(ce(gi.r*255,0,255))*65536+Math.round(ce(gi.g*255,0,255))*256+Math.round(ce(gi.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(gi.copy(this),e);let n=gi.r,s=gi.g,r=gi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(gi.copy(this),e),t.r=gi.r,t.g=gi.g,t.b=gi.b,t}getStyle(t=We){ue.workingToColorSpace(gi.copy(this),t);let e=gi.r,n=gi.g,s=gi.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xs),this.setHSL(xs.h+t,xs.s+e,xs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xs),t.getHSL(Dl);let n=bu(xs.h,Dl.h,e),s=bu(xs.s,Dl.s,e),r=bu(xs.l,Dl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gi=new Jt;Jt.NAMES=Rm;var r1=0,Ss=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=wa(),this.name="",this.type="Material",this.blending=ir,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=$l,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ir&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yl&&(n.blendSrc=this.blendSrc),this.blendDst!==$l&&(n.blendDst=this.blendDst),this.blendEquation!==bs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},me=class extends Ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new U,kl=new ae,o1=0,ai=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$u,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kl.fromBufferAttribute(this,e),kl.applyMatrix3(t),this.setXY(e,kl.x,kl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$o(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ai(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$o(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ai(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$o(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ai(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$o(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ai(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$o(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ai(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ai(e,this.array),n=Ai(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ai(e,this.array),n=Ai(n,this.array),s=Ai(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ai(e,this.array),n=Ai(n,this.array),s=Ai(s,this.array),r=Ai(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==$u&&(t.usage=this.usage),t}};var oa=class extends ai{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var aa=class extends ai{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ui=class extends ai{constructor(t,e,n){super(new Float32Array(t),e,n)}},a1=0,$i=new pe,zu=new qe,Zr=new U,Bi=new Ki,jo=new Ki,si=new U,Pi=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pf(t)?aa:oa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return $i.makeRotationFromQuaternion(t),this.applyMatrix4($i),this}rotateX(t){return $i.makeRotationX(t),this.applyMatrix4($i),this}rotateY(t){return $i.makeRotationY(t),this.applyMatrix4($i),this}rotateZ(t){return $i.makeRotationZ(t),this.applyMatrix4($i),this}translate(t,e,n){return $i.makeTranslation(t,e,n),this.applyMatrix4($i),this}scale(t,e,n){return $i.makeScale(t,e,n),this.applyMatrix4($i),this}lookAt(t){return zu.lookAt(t),zu.updateMatrix(),this.applyMatrix4(zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ui(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bi.setFromBufferAttribute(r),this.morphTargetsRelative?(si.addVectors(this.boundingBox.min,Bi.min),this.boundingBox.expandByPoint(si),si.addVectors(this.boundingBox.max,Bi.max),this.boundingBox.expandByPoint(si)):(this.boundingBox.expandByPoint(Bi.min),this.boundingBox.expandByPoint(Bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Bi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];jo.setFromBufferAttribute(a),this.morphTargetsRelative?(si.addVectors(Bi.min,jo.min),Bi.expandByPoint(si),si.addVectors(Bi.max,jo.max),Bi.expandByPoint(si)):(Bi.expandByPoint(jo.min),Bi.expandByPoint(jo.max))}Bi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)si.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(si));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)si.fromBufferAttribute(a,c),l&&(Zr.fromBufferAttribute(t,c),si.add(Zr)),s=Math.max(s,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ai(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new U,l[I]=new U;let c=new U,u=new U,h=new U,f=new ae,d=new ae,g=new ae,x=new U,p=new U;function m(I,M,b){c.fromBufferAttribute(n,I),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let R=1/(d.x*g.y-g.x*d.y);isFinite(R)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(R),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(R),a[I].add(x),a[M].add(x),a[b].add(x),l[I].add(p),l[M].add(p),l[b].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,M=y.length;I<M;++I){let b=y[I],R=b.start,C=b.count;for(let L=R,N=R+C;L<N;L+=3)m(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let _=new U,v=new U,S=new U,T=new U;function A(I){S.fromBufferAttribute(s,I),T.copy(S);let M=a[I];_.copy(M),_.sub(S.multiplyScalar(S.dot(M))).normalize(),v.crossVectors(T,M);let R=v.dot(l[I])<0?-1:1;o.setXYZW(I,_.x,_.y,_.z,R)}for(let I=0,M=y.length;I<M;++I){let b=y[I],R=b.start,C=b.count;for(let L=R,N=R+C;L<N;L+=3)A(t.getX(L+0)),A(t.getX(L+1)),A(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ai(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)si.fromBufferAttribute(t,e),si.normalize(),t.setXYZ(e,si.x,si.y,si.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new ai(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pp=new pe,Qs=new ec,Ul=new En,Ip=new U,Nl=new U,Fl=new U,Bl=new U,Hu=new U,Ol=new U,Lp=new U,zl=new U,Ee=class extends qe{constructor(t=new Pi,e=new me){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Ol.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Hu.fromBufferAttribute(h,t),o?Ol.addScaledVector(Hu,u):Ol.addScaledVector(Hu.sub(e),u))}e.add(Ol)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(r),Qs.copy(t.ray).recast(t.near),!(Ul.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Ul,Ip)===null||Qs.origin.distanceToSquared(Ip)>(t.far-t.near)**2))&&(Pp.copy(r).invert(),Qs.copy(t.ray).applyMatrix4(Pp),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,S=_;v<S;v+=3){let T=a.getX(v),A=a.getX(v+1),I=a.getX(v+2);s=Hl(this,m,t,n,c,u,h,T,A,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let y=a.getX(p),_=a.getX(p+1),v=a.getX(p+2);s=Hl(this,o,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let p=f[g],m=o[p.materialIndex],y=Math.max(p.start,d.start),_=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=y,S=_;v<S;v+=3){let T=v,A=v+1,I=v+2;s=Hl(this,m,t,n,c,u,h,T,A,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let p=g,m=x;p<m;p+=3){let y=p,_=p+1,v=p+2;s=Hl(this,o,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function l1(i,t,e,n,s,r,o,a){let l;if(t.side===_i?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ri,a),l===null)return null;zl.copy(a),zl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(zl);return c<e.near||c>e.far?null:{distance:c,point:zl.clone(),object:i}}function Hl(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Nl),i.getVertexPosition(l,Fl),i.getVertexPosition(c,Bl);let u=l1(i,t,e,n,Nl,Fl,Bl,Lp);if(u){let h=new U;vs.getBarycoord(Lp,Nl,Fl,Bl,h),s&&(u.uv=vs.getInterpolatedAttribute(s,a,l,c,h,new ae)),r&&(u.uv1=vs.getInterpolatedAttribute(r,a,l,c,h,new ae)),o&&(u.normal=vs.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};vs.getNormal(Nl,Fl,Bl,f.normal),u.face=f,u.barycoord=h}return u}var ws=class i extends Pi{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ui(c,3)),this.setAttribute("normal",new ui(u,3)),this.setAttribute("uv",new ui(h,2));function g(x,p,m,y,_,v,S,T,A,I,M){let b=v/A,R=S/I,C=v/2,L=S/2,N=T/2,G=A+1,H=I+1,Z=0,V=0,et=new U;for(let nt=0;nt<H;nt++){let yt=nt*R-L;for(let Ut=0;Ut<G;Ut++){let Yt=Ut*b-C;et[x]=Yt*y,et[p]=yt*_,et[m]=N,c.push(et.x,et.y,et.z),et[x]=0,et[p]=0,et[m]=T>0?1:-1,u.push(et.x,et.y,et.z),h.push(Ut/A),h.push(1-nt/I),Z+=1}}for(let nt=0;nt<I;nt++)for(let yt=0;yt<A;yt++){let Ut=f+yt+G*nt,Yt=f+yt+G*(nt+1),$t=f+(yt+1)+G*(nt+1),Rt=f+(yt+1)+G*nt;l.push(Ut,Yt,Rt),l.push(Yt,$t,Rt),V+=6}a.addGroup(d,V,M),d+=V,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function dr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function xi(i){let t={};for(let e=0;e<i.length;e++){let n=dr(i[e]);for(let s in n)t[s]=n[s]}return t}function c1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Cm={clone:dr,merge:xi},h1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h1,this.fragmentShader=u1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=dr(t.uniforms),this.uniformsGroups=c1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},la=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ys=new U,Dp=new ae,kp=new ae,ri=class extends la{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_u*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jl*2*Math.atan(Math.tan(_u*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,Dp,kp),e.subVectors(kp,Dp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_u*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Jr=-90,jr=1,ic=class extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ri(Jr,jr,t,e);s.layers=this.layers,this.add(s);let r=new ri(Jr,jr,t,e);r.layers=this.layers,this.add(r);let o=new ri(Jr,jr,t,e);o.layers=this.layers,this.add(o);let a=new ri(Jr,jr,t,e);a.layers=this.layers,this.add(a);let l=new ri(Jr,jr,t,e);l.layers=this.layers,this.add(l);let c=new ri(Jr,jr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ca=class extends Ie{constructor(t=[],e=hr,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nc=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ca(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ws(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_i,blending:Jn});r.uniforms.tEquirect.value=e;let o=new Ee(s,r),a=e.minFilter;return e.minFilter===Cs&&(e.minFilter=Oi),new ic(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},oi=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},f1={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(f1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var rr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},or=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ao=class extends Ie{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ci,u=Ci,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class extends ai{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qr=new pe,Up=new pe,Vl=[],Np=new Ki,d1=new pe,Qo=new Ee,ta=new En,An=class extends Ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,d1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ki),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qr),Np.copy(t.boundingBox).applyMatrix4(Qr),this.boundingBox.union(Np)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qr),ta.copy(t.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(ta)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Qo.geometry=this.geometry,Qo.material=this.material,Qo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ta.copy(this.boundingSphere),ta.applyMatrix4(n),t.ray.intersectsSphere(ta)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qr),Up.multiplyMatrices(n,Qr),Qo.matrixWorld=Up,Qo.raycast(t,Vl);for(let o=0,a=Vl.length;o<a;o++){let l=Vl[o];l.instanceId=r,l.object=this,e.push(l)}Vl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ao(new Float32Array(s*this.count),s,this.count,Pc,fn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vu=new U,p1=new U,m1=new qt,wn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Vu.subVectors(n,e).cross(p1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Vu),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||m1.getNormalMatrix(t),s=this.coplanarPoint(Vu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},tr=new En,g1=new ae(.5,.5),Gl=new U,Ts=class{constructor(t=new wn,e=new wn,n=new wn,s=new wn,r=new wn,o=new wn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ln,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],p=r[10],m=r[11],y=r[12],_=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-o,d-u,m-g,S-y).normalize(),s[1].setComponents(c+o,d+u,m+g,S+y).normalize(),s[2].setComponents(c+a,d+h,m+x,S+_).normalize(),s[3].setComponents(c-a,d-h,m-x,S-_).normalize(),n)s[4].setComponents(l,f,p,v).normalize(),s[5].setComponents(c-l,d-f,m-p,S-v).normalize();else if(s[4].setComponents(c-l,d-f,m-p,S-v).normalize(),e===ln)s[5].setComponents(c+l,d+f,m+p,S+v).normalize();else if(e===na)s[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(t){tr.center.set(0,0,0);let e=g1.distanceTo(t.center);return tr.radius=.7071067811865476+e,tr.applyMatrix4(t.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Gl.x=s.normal.x>0?t.max.x:t.min.x,Gl.y=s.normal.y>0?t.max.y:t.min.y,Gl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ha=class extends Ie{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ua=class extends Ie{constructor(t,e,n=Ps,s,r,o,a=Ci,l=Ci,c,u=io,h=1){if(u!==io&&u!==po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ro(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},fa=class extends Ie{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var da=class i extends Pi{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,u=new ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ui(o,3)),this.setAttribute("normal",new ui(a,3)),this.setAttribute("uv",new ui(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Ii=class i extends Pi{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],g=[],x=[],p=[];for(let m=0;m<u;m++){let y=m*f-o;for(let _=0;_<c;_++){let v=_*h-r;g.push(v,-y,0),x.push(0,0,1),p.push(_/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let _=y+c*m,v=y+c*(m+1),S=y+1+c*(m+1),T=y+1+c*m;d.push(_,v,T),d.push(v,S,T)}this.setIndex(d),this.setAttribute("position",new ui(g,3)),this.setAttribute("normal",new ui(x,3)),this.setAttribute("uv",new ui(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var lo=class extends Ss{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uf,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sc=class extends Ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rc=class extends Ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Wl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function x1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var lr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break i}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oc=class extends lr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wu,endingEnd:Wu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case qu:r=t,a=2*e-n;break;case Xu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case qu:o=t,l=2*n-e;break;case Xu:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,p=x*g,m=-f*p+2*f*x-f*g,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*p+(1.5+d)*x+.5*g,v=d*p-d*x;for(let S=0;S!==a;++S)r[S]=m*o[u+S]+y*o[c+S]+_*o[l+S]+v*o[h+S];return r}},ac=class extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},lc=class extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wl(e,this.TimeBufferType),this.values=Wl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Wl(t.times,Array),values:Wl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ea:e=this.InterpolantFactoryMethodDiscrete;break;case Zl:e=this.InterpolantFactoryMethodLinear;break;case ql:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ea;case this.InterpolantFactoryMethodLinear:return Zl;case this.InterpolantFactoryMethodSmooth:return ql}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&x1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ql,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hi.prototype.ValueTypeName="";Hi.prototype.TimeBufferType=Float32Array;Hi.prototype.ValueBufferType=Float32Array;Hi.prototype.DefaultInterpolation=Zl;var Es=class extends Hi{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=ea;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}};cc.prototype.ValueTypeName="color";var hc=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}};hc.prototype.ValueTypeName="number";var uc=class extends lr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Pe.slerpFlat(r,0,o,c-a,o,c,l);return r}},pa=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new uc(this.times,this.values,this.getValueSize(),t)}};pa.prototype.ValueTypeName="quaternion";pa.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends Hi{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=ea;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var fc=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}};fc.prototype.ValueTypeName="vector";var Xl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},dc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Pm=new dc,co=class{constructor(t){this.manager=t!==void 0?t:Pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};co.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=new WeakMap,pc=class extends co{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Xl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=to.get(o);h===void 0&&(h=[],to.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=no("img");function l(){u(),e&&e(this);let h=to.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}to.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),Xl.remove(`image:${t}`);let f=to.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}to.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Xl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var cr=class extends co{constructor(t){super(t)}load(t,e,n,s){let r=new Ie,o=new pc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ma=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ga=class extends ma{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Gu=new pe,Fp=new U,Bp=new U,Ku=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Fp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fp),Bp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bp),e.updateMatrixWorld(),Gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var xa=class extends la{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zu=class extends Ku{constructor(){super(new xa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Rs=class extends ma{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new Zu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var mc=class extends ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var gf="\\[\\]\\.:\\/",y1=new RegExp("["+gf+"]","g"),xf="[^"+gf+"]",v1="[^"+gf.replace("\\.","")+"]",_1=/((?:WC+[\/:])*)/.source.replace("WC",xf),b1=/(WCOD+)?/.source.replace("WCOD",v1),M1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xf),S1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xf),w1=new RegExp("^"+_1+b1+M1+S1+"$"),T1=["material","materials","bones","map"],Ju=class{constructor(t,e,n){let s=n||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(y1,"")}static parseTrackName(t){let e=w1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);T1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=Ju;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rS=new Float32Array(1);function yf(i,t,e,n){let s=E1(n);switch(e){case lf:return i*t;case Pc:return i*t/s.components*s.byteLength;case Ic:return i*t/s.components*s.byteLength;case hf:return i*t*2/s.components*s.byteLength;case Lc:return i*t*2/s.components*s.byteLength;case cf:return i*t*3/s.components*s.byteLength;case Zi:return i*t*4/s.components*s.byteLength;case Dc:return i*t*4/s.components*s.byteLength;case _a:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Uc:case Fc:return Math.max(i,16)*Math.max(t,8)/4;case kc:case Nc:return Math.max(i,8)*Math.max(t,8)/2;case Bc:case Oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Gc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case qc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case th:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case eh:case ih:case nh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sh:case rh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case oh:case ah:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function E1(i){switch(i){case un:case sf:return{byteLength:1,components:1};case ho:case rf:case uo:return{byteLength:2,components:1};case Rc:case Cc:return{byteLength:2,components:4};case Ps:case Ac:case fn:return{byteLength:4,components:1};case of:case af:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function tg(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function R1(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var C1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P1=`#ifdef USE_ALPHAHASH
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
#endif`,I1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U1=`#ifdef USE_AOMAP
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
#endif`,N1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F1=`#ifdef USE_BATCHING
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
#endif`,B1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V1=`#ifdef USE_IRIDESCENCE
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
#endif`,G1=`#ifdef USE_BUMPMAP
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
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,K1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Z1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,J1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,j1=`#define PI 3.141592653589793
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
} // validated`,Q1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tx=`vec3 transformedNormal = objectNormal;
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
#endif`,ex=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ax=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cx=`#ifdef USE_ENVMAP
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
#endif`,hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ux=`#ifdef USE_ENVMAP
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
#endif`,fx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,px=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gx=`#ifdef USE_GRADIENTMAP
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
}`,xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_x=`uniform bool receiveShadow;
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
#endif`,bx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ex=`PhysicalMaterial material;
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
#endif`,Ax=`struct PhysicalMaterial {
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
}`,Rx=`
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
#endif`,Cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ux=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bx=`#if defined( USE_POINTS_UV )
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
#endif`,Ox=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wx=`#ifdef USE_MORPHTARGETS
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
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jx=`#ifdef USE_NORMALMAP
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
#endif`,jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ty=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ny=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ay=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dy=`float getShadowMask() {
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
}`,py=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,my=`#ifdef USE_SKINNING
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
#endif`,gy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xy=`#ifdef USE_SKINNING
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
#endif`,yy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_y=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,by=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,My=`#ifdef USE_TRANSMISSION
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
#endif`,Sy=`#ifdef USE_TRANSMISSION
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ry=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cy=`uniform sampler2D t2D;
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`#include <common>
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
}`,Uy=`#if DEPTH_PACKING == 3200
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
}`,Ny=`#define DISTANCE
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
}`,Fy=`#define DISTANCE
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zy=`uniform float scale;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Wy=`#define LAMBERT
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
}`,qy=`#define LAMBERT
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
}`,Xy=`#define MATCAP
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
}`,Yy=`#define MATCAP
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
}`,$y=`#define NORMAL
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
}`,Ky=`#define NORMAL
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
}`,Zy=`#define PHONG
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
}`,Jy=`#define PHONG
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
}`,jy=`#define STANDARD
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
}`,Qy=`#define STANDARD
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
}`,tv=`#define TOON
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
}`,ev=`#define TOON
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
}`,iv=`uniform float size;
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
}`,nv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 color;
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
}`,ov=`uniform float rotation;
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
}`,av=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:C1,alphahash_pars_fragment:P1,alphamap_fragment:I1,alphamap_pars_fragment:L1,alphatest_fragment:D1,alphatest_pars_fragment:k1,aomap_fragment:U1,aomap_pars_fragment:N1,batching_pars_vertex:F1,batching_vertex:B1,begin_vertex:O1,beginnormal_vertex:z1,bsdfs:H1,iridescence_fragment:V1,bumpmap_pars_fragment:G1,clipping_planes_fragment:W1,clipping_planes_pars_fragment:q1,clipping_planes_pars_vertex:X1,clipping_planes_vertex:Y1,color_fragment:$1,color_pars_fragment:K1,color_pars_vertex:Z1,color_vertex:J1,common:j1,cube_uv_reflection_fragment:Q1,defaultnormal_vertex:tx,displacementmap_pars_vertex:ex,displacementmap_vertex:ix,emissivemap_fragment:nx,emissivemap_pars_fragment:sx,colorspace_fragment:rx,colorspace_pars_fragment:ox,envmap_fragment:ax,envmap_common_pars_fragment:lx,envmap_pars_fragment:cx,envmap_pars_vertex:hx,envmap_physical_pars_fragment:bx,envmap_vertex:ux,fog_vertex:fx,fog_pars_vertex:dx,fog_fragment:px,fog_pars_fragment:mx,gradientmap_pars_fragment:gx,lightmap_pars_fragment:xx,lights_lambert_fragment:yx,lights_lambert_pars_fragment:vx,lights_pars_begin:_x,lights_toon_fragment:Mx,lights_toon_pars_fragment:Sx,lights_phong_fragment:wx,lights_phong_pars_fragment:Tx,lights_physical_fragment:Ex,lights_physical_pars_fragment:Ax,lights_fragment_begin:Rx,lights_fragment_maps:Cx,lights_fragment_end:Px,logdepthbuf_fragment:Ix,logdepthbuf_pars_fragment:Lx,logdepthbuf_pars_vertex:Dx,logdepthbuf_vertex:kx,map_fragment:Ux,map_pars_fragment:Nx,map_particle_fragment:Fx,map_particle_pars_fragment:Bx,metalnessmap_fragment:Ox,metalnessmap_pars_fragment:zx,morphinstance_vertex:Hx,morphcolor_vertex:Vx,morphnormal_vertex:Gx,morphtarget_pars_vertex:Wx,morphtarget_vertex:qx,normal_fragment_begin:Xx,normal_fragment_maps:Yx,normal_pars_fragment:$x,normal_pars_vertex:Kx,normal_vertex:Zx,normalmap_pars_fragment:Jx,clearcoat_normal_fragment_begin:jx,clearcoat_normal_fragment_maps:Qx,clearcoat_pars_fragment:ty,iridescence_pars_fragment:ey,opaque_fragment:iy,packing:ny,premultiplied_alpha_fragment:sy,project_vertex:ry,dithering_fragment:oy,dithering_pars_fragment:ay,roughnessmap_fragment:ly,roughnessmap_pars_fragment:cy,shadowmap_pars_fragment:hy,shadowmap_pars_vertex:uy,shadowmap_vertex:fy,shadowmask_pars_fragment:dy,skinbase_vertex:py,skinning_pars_vertex:my,skinning_vertex:gy,skinnormal_vertex:xy,specularmap_fragment:yy,specularmap_pars_fragment:vy,tonemapping_fragment:_y,tonemapping_pars_fragment:by,transmission_fragment:My,transmission_pars_fragment:Sy,uv_pars_fragment:wy,uv_pars_vertex:Ty,uv_vertex:Ey,worldpos_vertex:Ay,background_vert:Ry,background_frag:Cy,backgroundCube_vert:Py,backgroundCube_frag:Iy,cube_vert:Ly,cube_frag:Dy,depth_vert:ky,depth_frag:Uy,distanceRGBA_vert:Ny,distanceRGBA_frag:Fy,equirect_vert:By,equirect_frag:Oy,linedashed_vert:zy,linedashed_frag:Hy,meshbasic_vert:Vy,meshbasic_frag:Gy,meshlambert_vert:Wy,meshlambert_frag:qy,meshmatcap_vert:Xy,meshmatcap_frag:Yy,meshnormal_vert:$y,meshnormal_frag:Ky,meshphong_vert:Zy,meshphong_frag:Jy,meshphysical_vert:jy,meshphysical_frag:Qy,meshtoon_vert:tv,meshtoon_frag:ev,points_vert:iv,points_frag:nv,shadow_vert:sv,shadow_frag:rv,sprite_vert:ov,sprite_frag:av},ft={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Cn={basic:{uniforms:xi([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:xi([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:xi([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:xi([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:xi([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:xi([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:xi([ft.points,ft.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:xi([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:xi([ft.common,ft.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:xi([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:xi([ft.sprite,ft.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:xi([ft.common,ft.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:xi([ft.lights,ft.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Cn.physical={uniforms:xi([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var lh={r:0,b:0,g:0},pr=new zi,lv=new pe;function cv(i,t,e,n,s,r,o){let a=new Jt(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function x(_){let v=!1,S=g(_);S===null?m(a,l):S&&S.isColor&&(m(S,1),v=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(_,v){let S=g(v);S&&(S.isCubeTexture||S.mapping===ya)?(u===void 0&&(u=new Ee(new ws(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:dr(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),pr.copy(v.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(lv.makeRotationFromEuler(pr)),u.material.toneMapped=ue.getTransfer(S.colorSpace)!==Me,(h!==S||f!==S.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Ee(new Ii(2,2),new cn({name:"BackgroundMaterial",uniforms:dr(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ue.getTransfer(S.colorSpace)!==Me,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,v){_.getRGB(lh,mf(i)),n.buffers.color.setClear(lh.r,lh.g,lh.b,v,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:x,addToRenderList:p,dispose:y}}function hv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,R,C,L,N){let G=!1,H=h(L,C,R);r!==H&&(r=H,c(r.object)),G=d(b,L,C,N),G&&g(b,L,C,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(b,R,C,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,R,C){let L=C.wireframe===!0,N=n[b.id];N===void 0&&(N={},n[b.id]=N);let G=N[R.id];G===void 0&&(G={},N[R.id]=G);let H=G[L];return H===void 0&&(H=f(l()),G[L]=H),H}function f(b){let R=[],C=[],L=[];for(let N=0;N<e;N++)R[N]=0,C[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:L,object:b,attributes:{},index:null}}function d(b,R,C,L){let N=r.attributes,G=R.attributes,H=0,Z=C.getAttributes();for(let V in Z)if(Z[V].location>=0){let nt=N[V],yt=G[V];if(yt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor)),nt===void 0||nt.attribute!==yt||yt&&nt.data!==yt.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function g(b,R,C,L){let N={},G=R.attributes,H=0,Z=C.getAttributes();for(let V in Z)if(Z[V].location>=0){let nt=G[V];nt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor));let yt={};yt.attribute=nt,nt&&nt.data&&(yt.data=nt.data),N[V]=yt,H++}r.attributes=N,r.attributesNum=H,r.index=L}function x(){let b=r.newAttributes;for(let R=0,C=b.length;R<C;R++)b[R]=0}function p(b){m(b,0)}function m(b,R){let C=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;C[b]=1,L[b]===0&&(i.enableVertexAttribArray(b),L[b]=1),N[b]!==R&&(i.vertexAttribDivisor(b,R),N[b]=R)}function y(){let b=r.newAttributes,R=r.enabledAttributes;for(let C=0,L=R.length;C<L;C++)R[C]!==b[C]&&(i.disableVertexAttribArray(C),R[C]=0)}function _(b,R,C,L,N,G,H){H===!0?i.vertexAttribIPointer(b,R,C,N,G):i.vertexAttribPointer(b,R,C,L,N,G)}function v(b,R,C,L){x();let N=L.attributes,G=C.getAttributes(),H=R.defaultAttributeValues;for(let Z in G){let V=G[Z];if(V.location>=0){let et=N[Z];if(et===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(et=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(et=b.instanceColor)),et!==void 0){let nt=et.normalized,yt=et.itemSize,Ut=t.get(et);if(Ut===void 0)continue;let Yt=Ut.buffer,$t=Ut.type,Rt=Ut.bytesPerElement,X=$t===i.INT||$t===i.UNSIGNED_INT||et.gpuType===Ac;if(et.isInterleavedBufferAttribute){let J=et.data,dt=J.stride,Ft=et.offset;if(J.isInstancedInterleavedBuffer){for(let St=0;St<V.locationSize;St++)m(V.location+St,J.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let St=0;St<V.locationSize;St++)p(V.location+St);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let St=0;St<V.locationSize;St++)_(V.location+St,yt/V.locationSize,$t,nt,dt*Rt,(Ft+yt/V.locationSize*St)*Rt,X)}else{if(et.isInstancedBufferAttribute){for(let J=0;J<V.locationSize;J++)m(V.location+J,et.meshPerAttribute);b.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let J=0;J<V.locationSize;J++)p(V.location+J);i.bindBuffer(i.ARRAY_BUFFER,Yt);for(let J=0;J<V.locationSize;J++)_(V.location+J,yt/V.locationSize,$t,nt,yt*Rt,yt/V.locationSize*J*Rt,X)}}else if(H!==void 0){let nt=H[Z];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(V.location,nt);break;case 3:i.vertexAttrib3fv(V.location,nt);break;case 4:i.vertexAttrib4fv(V.location,nt);break;default:i.vertexAttrib1fv(V.location,nt)}}}}y()}function S(){I();for(let b in n){let R=n[b];for(let C in R){let L=R[C];for(let N in L)u(L[N].object),delete L[N];delete R[C]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let C in R){let L=R[C];for(let N in L)u(L[N].object),delete L[N];delete R[C]}delete n[b.id]}function A(b){for(let R in n){let C=n[R];if(C[b.id]===void 0)continue;let L=C[b.id];for(let N in L)u(L[N].object),delete L[N];delete C[b.id]}}function I(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function uv(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Zi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===uo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==un&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==fn&&!I)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:S,maxSamples:T}}function dv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new wn,a=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let y=r?0:n,_=y*4,v=m.clippingState||null;l.value=v,v=u(g,f,_,d);for(let S=0;S!==_;++S)v[S]=e[S];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let m=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function pv(i){let t=new WeakMap;function e(o,a){return a===wc?o.mapping=hr:a===Tc&&(o.mapping=ur),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===wc||a===Tc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new nc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var go=4,Im=[.125,.215,.35,.446,.526,.582],xr=20,vf=new xa,Lm=new Jt,_f=null,bf=0,Mf=0,Sf=!1,gr=(1+Math.sqrt(5))/2,mo=1/gr,Dm=[new U(-gr,mo,0),new U(gr,mo,0),new U(-mo,0,gr),new U(mo,0,gr),new U(0,gr,-mo),new U(0,gr,mo),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],mv=new U,uh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=mv}=r;_f=this._renderer.getRenderTarget(),bf=this._renderer.getActiveCubeFace(),Mf=this._renderer.getActiveMipmapLevel(),Sf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Um(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_f,bf,Mf),this._renderer.xr.enabled=Sf,t.scissorTest=!1,ch(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hr||t.mapping===ur?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_f=this._renderer.getRenderTarget(),bf=this._renderer.getActiveCubeFace(),Mf=this._renderer.getActiveMipmapLevel(),Sf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Oi,minFilter:Oi,generateMipmaps:!1,type:uo,format:Zi,colorSpace:sr,depthBuffer:!1},s=km(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=km(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gv(r)),this._blurMaterial=xv(r,t,e)}return s}_compileMaterial(t){let e=new Ee(this._lodPlanes[0],t);this._renderer.compile(e,vf)}_sceneToCubeUV(t,e,n,s,r){let l=new ri(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Lm),h.toneMapping=jn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new me({name:"PMREM.Background",side:_i,depthWrite:!1,depthTest:!1}),p=new Ee(new ws,x),m=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,m=!0):(x.color.copy(Lm),m=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));let S=this._cubeSize;ch(s,v*S,_>2?S:0,S,S),h.setRenderTarget(s),m&&h.render(p,l),h.render(t,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===hr||t.mapping===ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Um());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ch(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,vf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Dm[(s-r-1)%Dm.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ee(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*xr-1),x=r/g,p=isFinite(r)?1+Math.floor(u*x):xr;p>xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${xr}`);let m=[],y=0;for(let A=0;A<xr;++A){let I=A/x,M=Math.exp(-I*I/2);m.push(M),A===0?y+=M:A<p&&(y+=2*M)}for(let A=0;A<m.length;A++)m[A]=m[A]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let v=this._sizeLods[s],S=3*v*(s>_-go?s-_+go:0),T=4*(this._cubeSize-v);ch(e,S,T,3*v,2*v),l.setRenderTarget(e),l.render(h,vf)}};function gv(i){let t=[],e=[],n=[],s=i,r=i-go+1+Im.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-go?l=Im[o-i+go-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,p=2,m=1,y=new Float32Array(x*g*d),_=new Float32Array(p*g*d),v=new Float32Array(m*g*d);for(let T=0;T<d;T++){let A=T%3*2/3-1,I=T>2?0:-1,M=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];y.set(M,x*g*T),_.set(f,p*g*T);let b=[T,T,T,T,T,T];v.set(b,m*g*T)}let S=new Pi;S.setAttribute("position",new ai(y,x)),S.setAttribute("uv",new ai(_,p)),S.setAttribute("faceIndex",new ai(v,m)),t.push(S),s>go&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function km(i,t,e){let n=new Tn(i,t,e);return n.texture.mapping=ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ch(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function xv(i,t,e){let n=new Float32Array(xr),s=new U(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Df(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Um(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Df(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Nm(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Df(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Df(){return`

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
	`}function yv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===wc||l===Tc,u=l===hr||l===ur;if(c||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new uh(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new uh(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function vv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&so("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function _v(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let _=0,v=y.length;_<v;_+=3){let S=y[_+0],T=y[_+1],A=y[_+2];f.push(S,T,T,A,A,S)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let S=_+0,T=_+1,A=_+2;f.push(S,T,T,A,A,S)}}else return;let p=new(pf(f)?aa:oa)(f,1);p.version=x;let m=r.get(h);m&&t.remove(m),r.set(h,p)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function bv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function h(f,d,g,x){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let m=0;for(let y=0;y<g;y++)m+=d[y]*x[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Mv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sv(i,t,e){let n=new WeakMap,s=new Ne;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*S*4*h),A=new sa(T,v,S,h);A.type=fn,A.needsUpdate=!0;let I=_*4;for(let b=0;b<h;b++){let R=p[b],C=m[b],L=y[b],N=v*S*4*b;for(let G=0;G<R.count;G++){let H=G*I;d===!0&&(s.fromBufferAttribute(R,G),T[N+H+0]=s.x,T[N+H+1]=s.y,T[N+H+2]=s.z,T[N+H+3]=0),g===!0&&(s.fromBufferAttribute(C,G),T[N+H+4]=s.x,T[N+H+5]=s.y,T[N+H+6]=s.z,T[N+H+7]=0),x===!0&&(s.fromBufferAttribute(L,G),T[N+H+8]=s.x,T[N+H+9]=s.y,T[N+H+10]=s.z,T[N+H+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new ae(v,S)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function wv(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var eg=new Ie,Fm=new ua(1,1),ig=new sa,ng=new tc,sg=new ca,Bm=[],Om=[],zm=new Float32Array(16),Hm=new Float32Array(9),Vm=new Float32Array(4);function yo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Bm[s];if(r===void 0&&(r=new Float32Array(s),Bm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function dh(i,t){let e=Om[t];e===void 0&&(e=new Int32Array(t),Om[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ev(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function Cv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Je(e,n))return;Vm.set(n),i.uniformMatrix2fv(this.addr,!1,Vm),je(e,n)}}function Pv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Je(e,n))return;Hm.set(n),i.uniformMatrix3fv(this.addr,!1,Hm),je(e,n)}}function Iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Je(e,n))return;zm.set(n),i.uniformMatrix4fv(this.addr,!1,zm),je(e,n)}}function Lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function Nv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function Bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function zv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Fm.compareFunction=ff,r=Fm):r=eg,e.setTexture2D(t||r,s)}function Hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ng,s)}function Vv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sg,s)}function Gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ig,s)}function Wv(i){switch(i){case 5126:return Tv;case 35664:return Ev;case 35665:return Av;case 35666:return Rv;case 35674:return Cv;case 35675:return Pv;case 35676:return Iv;case 5124:case 35670:return Lv;case 35667:case 35671:return Dv;case 35668:case 35672:return kv;case 35669:case 35673:return Uv;case 5125:return Nv;case 36294:return Fv;case 36295:return Bv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return zv;case 35679:case 36299:case 36307:return Hv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Gv}}function qv(i,t){i.uniform1fv(this.addr,t)}function Xv(i,t){let e=yo(t,this.size,2);i.uniform2fv(this.addr,e)}function Yv(i,t){let e=yo(t,this.size,3);i.uniform3fv(this.addr,e)}function $v(i,t){let e=yo(t,this.size,4);i.uniform4fv(this.addr,e)}function Kv(i,t){let e=yo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zv(i,t){let e=yo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jv(i,t){let e=yo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jv(i,t){i.uniform1iv(this.addr,t)}function Qv(i,t){i.uniform2iv(this.addr,t)}function t_(i,t){i.uniform3iv(this.addr,t)}function e_(i,t){i.uniform4iv(this.addr,t)}function i_(i,t){i.uniform1uiv(this.addr,t)}function n_(i,t){i.uniform2uiv(this.addr,t)}function s_(i,t){i.uniform3uiv(this.addr,t)}function r_(i,t){i.uniform4uiv(this.addr,t)}function o_(i,t,e){let n=this.cache,s=t.length,r=dh(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||eg,r[o])}function a_(i,t,e){let n=this.cache,s=t.length,r=dh(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ng,r[o])}function l_(i,t,e){let n=this.cache,s=t.length,r=dh(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||sg,r[o])}function c_(i,t,e){let n=this.cache,s=t.length,r=dh(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ig,r[o])}function h_(i){switch(i){case 5126:return qv;case 35664:return Xv;case 35665:return Yv;case 35666:return $v;case 35674:return Kv;case 35675:return Zv;case 35676:return Jv;case 5124:case 35670:return jv;case 35667:case 35671:return Qv;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return i_;case 36294:return n_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}var Tf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wv(e.type)}},Ef=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h_(e.type)}},Af=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},wf=/(\w+)(\])?(\[|\.)?/g;function Gm(i,t){i.seq.push(t),i.map[t.id]=t}function u_(i,t,e){let n=i.name,s=n.length;for(wf.lastIndex=0;;){let r=wf.exec(n),o=wf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Gm(e,c===void 0?new Tf(a,i,t):new Ef(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Af(a),Gm(e,h)),e=h}}}var xo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);u_(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Wm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var f_=37297,d_=0;function p_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var qm=new qt;function m_(i){ue._getMatrix(qm,ue.workingColorSpace,i);let t=`mat3( ${qm.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case ia:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Xm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+p_(i.getShaderSource(t),a)}else return r}function g_(i,t){let e=m_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function x_(i,t){let e;switch(t){case lm:e="Linear";break;case cm:e="Reinhard";break;case hm:e="Cineon";break;case um:e="ACESFilmic";break;case dm:e="AgX";break;case pm:e="Neutral";break;case fm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hh=new U;function y_(){ue.getLuminanceCoefficients(hh);let i=hh.x.toFixed(4),t=hh.y.toFixed(4),e=hh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function __(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function b_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ta(i){return i!==""}function Ym(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $m(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rf(i){return i.replace(M_,w_)}var S_=new Map;function w_(i,t){let e=ee[t];if(e===void 0){let n=S_.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rf(e)}var T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Km(i){return i.replace(T_,E_)}function E_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function A_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Hp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(t="SHADOWMAP_TYPE_VSM"),t}function R_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hr:case ur:t="ENVMAP_TYPE_CUBE";break;case ya:t="ENVMAP_TYPE_CUBE_UV";break}return t}function C_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ur&&(t="ENVMAP_MODE_REFRACTION"),t}function P_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sc:t="ENVMAP_BLENDING_MULTIPLY";break;case om:t="ENVMAP_BLENDING_MIX";break;case am:t="ENVMAP_BLENDING_ADD";break}return t}function I_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function L_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=A_(e),c=R_(e),u=C_(e),h=P_(e),f=I_(e),d=v_(e),g=__(r),x=s.createProgram(),p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ta).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ta).join(`
`),m.length>0&&(m+=`
`)):(p=[Zm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),m=[Zm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?ee.tonemapping_pars_fragment:"",e.toneMapping!==jn?x_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,g_("linearToOutputTexel",e.outputColorSpace),y_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),o=Rf(o),o=Ym(o,e),o=$m(o,e),a=Rf(a),a=Ym(a,e),a=$m(a,e),o=Km(o),a=Km(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===df?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=y+p+o,v=y+m+a,S=Wm(s,s.VERTEX_SHADER,_),T=Wm(s,s.FRAGMENT_SHADER,v);s.attachShader(x,S),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(R){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(T)||"",G=C.trim(),H=L.trim(),Z=N.trim(),V=!0,et=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,T);else{let nt=Xm(s,S,"vertex"),yt=Xm(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+nt+`
`+yt)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||Z==="")&&(et=!1);et&&(R.diagnostics={runnable:V,programLog:G,vertexShader:{log:H,prefix:p},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(S),s.deleteShader(T),I=new xo(s,x),M=b_(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,f_)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=T,this}var D_=0,Cf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Pf(t),e.set(t,n)),n}},Pf=class{constructor(t){this.id=D_++,this.code=t,this.usedTimes=0}};function k_(i,t,e,n,s,r,o){let a=new ra,l=new Cf,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,b,R,C,L){let N=C.fog,G=L.geometry,H=M.isMeshStandardMaterial?C.environment:null,Z=(M.isMeshStandardMaterial?e:t).get(M.envMap||H),V=Z&&Z.mapping===ya?Z.image.height:null,et=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let nt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,yt=nt!==void 0?nt.length:0,Ut=0;G.morphAttributes.position!==void 0&&(Ut=1),G.morphAttributes.normal!==void 0&&(Ut=2),G.morphAttributes.color!==void 0&&(Ut=3);let Yt,$t,Rt,X;if(et){let he=Cn[et];Yt=he.vertexShader,$t=he.fragmentShader}else Yt=M.vertexShader,$t=M.fragmentShader,l.update(M),Rt=l.getVertexShaderID(M),X=l.getFragmentShaderID(M);let J=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Ft=L.isInstancedMesh===!0,St=L.isBatchedMesh===!0,Dt=!!M.map,ne=!!M.matcap,D=!!Z,jt=!!M.aoMap,Nt=!!M.lightMap,Pt=!!M.bumpMap,at=!!M.normalMap,Lt=!!M.displacementMap,mt=!!M.emissiveMap,Gt=!!M.metalnessMap,ve=!!M.roughnessMap,_e=M.anisotropy>0,P=M.clearcoat>0,w=M.dispersion>0,z=M.iridescence>0,Y=M.sheen>0,tt=M.transmission>0,$=_e&&!!M.anisotropyMap,bt=P&&!!M.clearcoatMap,st=P&&!!M.clearcoatNormalMap,pt=P&&!!M.clearcoatRoughnessMap,vt=z&&!!M.iridescenceMap,K=z&&!!M.iridescenceThicknessMap,Q=Y&&!!M.sheenColorMap,Mt=Y&&!!M.sheenRoughnessMap,gt=!!M.specularMap,lt=!!M.specularColorMap,wt=!!M.specularIntensityMap,k=tt&&!!M.transmissionMap,it=tt&&!!M.thicknessMap,ht=!!M.gradientMap,_t=!!M.alphaMap,ot=M.alphaTest>0,j=!!M.alphaHash,Et=!!M.extensions,Xt=jn;M.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Xt=i.toneMapping);let be={shaderID:et,shaderType:M.type,shaderName:M.name,vertexShader:Yt,fragmentShader:$t,defines:M.defines,customVertexShaderID:Rt,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:St,batchingColor:St&&L._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&L.instanceColor!==null,instancingMorph:Ft&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:sr,alphaToCoverage:!!M.alphaToCoverage,map:Dt,matcap:ne,envMap:D,envMapMode:D&&Z.mapping,envMapCubeUVHeight:V,aoMap:jt,lightMap:Nt,bumpMap:Pt,normalMap:at,displacementMap:f&&Lt,emissiveMap:mt,normalMapObjectSpace:at&&M.normalMapType===ym,normalMapTangentSpace:at&&M.normalMapType===uf,metalnessMap:Gt,roughnessMap:ve,anisotropy:_e,anisotropyMap:$,clearcoat:P,clearcoatMap:bt,clearcoatNormalMap:st,clearcoatRoughnessMap:pt,dispersion:w,iridescence:z,iridescenceMap:vt,iridescenceThicknessMap:K,sheen:Y,sheenColorMap:Q,sheenRoughnessMap:Mt,specularMap:gt,specularColorMap:lt,specularIntensityMap:wt,transmission:tt,transmissionMap:k,thicknessMap:it,gradientMap:ht,opaque:M.transparent===!1&&M.blending===ir&&M.alphaToCoverage===!1,alphaMap:_t,alphaTest:ot,alphaHash:j,combine:M.combine,mapUv:Dt&&x(M.map.channel),aoMapUv:jt&&x(M.aoMap.channel),lightMapUv:Nt&&x(M.lightMap.channel),bumpMapUv:Pt&&x(M.bumpMap.channel),normalMapUv:at&&x(M.normalMap.channel),displacementMapUv:Lt&&x(M.displacementMap.channel),emissiveMapUv:mt&&x(M.emissiveMap.channel),metalnessMapUv:Gt&&x(M.metalnessMap.channel),roughnessMapUv:ve&&x(M.roughnessMap.channel),anisotropyMapUv:$&&x(M.anisotropyMap.channel),clearcoatMapUv:bt&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:st&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:K&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&x(M.sheenRoughnessMap.channel),specularMapUv:gt&&x(M.specularMap.channel),specularColorMapUv:lt&&x(M.specularColorMap.channel),specularIntensityMapUv:wt&&x(M.specularIntensityMap.channel),transmissionMapUv:k&&x(M.transmissionMap.channel),thicknessMapUv:it&&x(M.thicknessMap.channel),alphaMapUv:_t&&x(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(at||_e),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(Dt||_t),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:dt,skinning:L.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ut,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Dt&&M.map.isVideoTexture===!0&&ue.getTransfer(M.map.colorSpace)===Me,decodeVideoTextureEmissive:mt&&M.emissiveMap.isVideoTexture===!0&&ue.getTransfer(M.emissiveMap.colorSpace)===Me,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===fe,flipSided:M.side===_i,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Et&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&M.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function m(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(y(b,M),_(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let b=g[M.type],R;if(b){let C=Cn[b];R=Cm.clone(C.uniforms)}else R=M.uniforms;return R}function S(M,b){let R;for(let C=0,L=u.length;C<L;C++){let N=u[C];if(N.cacheKey===b){R=N,++R.usedTimes;break}}return R===void 0&&(R=new L_(i,b,M,r),u.push(R)),R}function T(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function A(M){l.remove(M)}function I(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:S,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:I}}function U_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function N_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Jm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,g,x,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=x,m.group=p),t++,m}function a(h,f,d,g,x,p){let m=o(h,f,d,g,x,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(h,f,d,g,x,p){let m=o(h,f,d,g,x,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(h,f){e.length>1&&e.sort(h||N_),n.length>1&&n.sort(f||Jm),s.length>1&&s.sort(f||Jm)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function F_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new jm,i.set(n,[o])):s>=r.length?(o=new jm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function B_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Jt};break;case"SpotLight":e={position:new U,direction:new U,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function O_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var z_=0;function H_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function V_(i){let t=new B_,e=O_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new pe,o=new pe;function a(c){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,p=0,m=0,y=0,_=0,v=0,S=0,T=0,A=0;c.sort(H_);for(let M=0,b=c.length;M<b;M++){let R=c[M],C=R.color,L=R.intensity,N=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=C.r*L,h+=C.g*L,f+=C.b*L;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],L);A++}else if(R.isDirectionalLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Z=R.shadow,V=e.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=R.shadow.matrix,y++}n.directional[d]=H,d++}else if(R.isSpotLight){let H=t.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(C).multiplyScalar(L),H.distance=N,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[x]=H;let Z=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,Z.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[x]=Z.matrix,R.castShadow){let V=e.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.spotShadow[x]=V,n.spotShadowMap[x]=G,v++}x++}else if(R.isRectAreaLight){let H=t.get(R);H.color.copy(C).multiplyScalar(L),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=H,p++}else if(R.isPointLight){let H=t.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let Z=R.shadow,V=e.get(R);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=H,g++}else if(R.isHemisphereLight){let H=t.get(R);H.skyColor.copy(R.color).multiplyScalar(L),H.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[m]=H,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==p||I.hemiLength!==m||I.numDirectionalShadows!==y||I.numPointShadows!==_||I.numSpotShadows!==v||I.numSpotMaps!==S||I.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+S-T,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=p,I.hemiLength=m,I.numDirectionalShadows=y,I.numPointShadows=_,I.numSpotShadows=v,I.numSpotMaps=S,I.numLightProbes=A,n.version=z_++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,p=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let _=c[m];if(_.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),h++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(_.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(p),x++}}}return{setup:a,setupView:l,state:n}}function Qm(i){let t=new V_(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function G_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Qm(i),t.set(s,[a])):r>=o.length?(a=new Qm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q_=`uniform sampler2D shadow_pass;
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
}`;function X_(i,t,e){let n=new Ts,s=new ae,r=new ae,o=new Ne,a=new sc({depthPacking:xm}),l=new rc,c={},u=e.maxTextureSize,h={[Ri]:_i,[_i]:Ri,[fe]:fe},f=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:W_,fragmentShader:q_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Pi;g.setAttribute("position",new ai(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ee(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qu;let m=this.type;this.render=function(T,A,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Jn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let L=m!==Rn&&this.type===Rn,N=m===Rn&&this.type!==Rn;for(let G=0,H=T.length;G<H;G++){let Z=T[G],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let et=V.getFrameExtents();if(s.multiply(et),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/et.x),s.x=r.x*et.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/et.y),s.y=r.y*et.y,V.mapSize.y=r.y)),V.map===null||L===!0||N===!0){let yt=this.type!==Rn?{minFilter:Ci,magFilter:Ci}:{};V.map!==null&&V.map.dispose(),V.map=new Tn(s.x,s.y,yt),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let nt=V.getViewportCount();for(let yt=0;yt<nt;yt++){let Ut=V.getViewport(yt);o.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),C.viewport(o),V.updateMatrices(Z,yt),n=V.getFrustum(),v(A,I,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===Rn&&y(V,I),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(M,b,R)};function y(T,A){let I=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Tn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,I,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,I,d,x,null)}function _(T,A,I,M){let b=null,R=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)b=R;else if(b=I.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let C=b.uuid,L=A.uuid,N=c[C];N===void 0&&(N={},c[C]=N);let G=N[L];G===void 0&&(G=b.clone(),N[L]=G,A.addEventListener("dispose",S)),b=G}if(b.visible=A.visible,b.wireframe=A.wireframe,M===Rn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let C=i.properties.get(b);C.light=I}return b}function v(T,A,I,M,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Rn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let L=t.update(T),N=T.material;if(Array.isArray(N)){let G=L.groups;for(let H=0,Z=G.length;H<Z;H++){let V=G[H],et=N[V.materialIndex];if(et&&et.visible){let nt=_(T,et,M,b);T.onBeforeShadow(i,T,A,I,L,nt,V),i.renderBufferDirect(I,null,L,nt,T,V),T.onAfterShadow(i,T,A,I,L,nt,V)}}}else if(N.visible){let G=_(T,N,M,b);T.onBeforeShadow(i,T,A,I,L,G,null),i.renderBufferDirect(I,null,L,G,T,null),T.onAfterShadow(i,T,A,I,L,G,null)}}let C=T.children;for(let L=0,N=C.length;L<N;L++)v(C[L],A,I,M,b)}function S(T){T.target.removeEventListener("dispose",S);for(let I in c){let M=c[I],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var Y_={[gc]:xc,[yc]:bc,[vc]:Mc,[nr]:_c,[xc]:gc,[bc]:yc,[Mc]:vc,[_c]:nr};function $_(i,t){function e(){let k=!1,it=new Ne,ht=null,_t=new Ne(0,0,0,0);return{setMask:function(ot){ht!==ot&&!k&&(i.colorMask(ot,ot,ot,ot),ht=ot)},setLocked:function(ot){k=ot},setClear:function(ot,j,Et,Xt,be){be===!0&&(ot*=Xt,j*=Xt,Et*=Xt),it.set(ot,j,Et,Xt),_t.equals(it)===!1&&(i.clearColor(ot,j,Et,Xt),_t.copy(it))},reset:function(){k=!1,ht=null,_t.set(-1,0,0,0)}}}function n(){let k=!1,it=!1,ht=null,_t=null,ot=null;return{setReversed:function(j){if(it!==j){let Et=t.get("EXT_clip_control");j?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),it=j;let Xt=ot;ot=null,this.setClear(Xt)}},getReversed:function(){return it},setTest:function(j){j?J(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(j){ht!==j&&!k&&(i.depthMask(j),ht=j)},setFunc:function(j){if(it&&(j=Y_[j]),_t!==j){switch(j){case gc:i.depthFunc(i.NEVER);break;case xc:i.depthFunc(i.ALWAYS);break;case yc:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case vc:i.depthFunc(i.EQUAL);break;case _c:i.depthFunc(i.GEQUAL);break;case bc:i.depthFunc(i.GREATER);break;case Mc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=j}},setLocked:function(j){k=j},setClear:function(j){ot!==j&&(it&&(j=1-j),i.clearDepth(j),ot=j)},reset:function(){k=!1,ht=null,_t=null,ot=null,it=!1}}}function s(){let k=!1,it=null,ht=null,_t=null,ot=null,j=null,Et=null,Xt=null,be=null;return{setTest:function(he){k||(he?J(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(he){it!==he&&!k&&(i.stencilMask(he),it=he)},setFunc:function(he,nn,Si){(ht!==he||_t!==nn||ot!==Si)&&(i.stencilFunc(he,nn,Si),ht=he,_t=nn,ot=Si)},setOp:function(he,nn,Si){(j!==he||Et!==nn||Xt!==Si)&&(i.stencilOp(he,nn,Si),j=he,Et=nn,Xt=Si)},setLocked:function(he){k=he},setClear:function(he){be!==he&&(i.clearStencil(he),be=he)},reset:function(){k=!1,it=null,ht=null,_t=null,ot=null,j=null,Et=null,Xt=null,be=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,y=null,_=null,v=null,S=null,T=null,A=new Jt(0,0,0),I=0,M=!1,b=null,R=null,C=null,L=null,N=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=Z>=2);let et=null,nt={},yt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),Yt=new Ne().fromArray(yt),$t=new Ne().fromArray(Ut);function Rt(k,it,ht,_t){let ot=new Uint8Array(4),j=i.createTexture();i.bindTexture(k,j),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<ht;Et++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(it+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return j}let X={};X[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(nr),Pt(!1),at(ju),J(i.CULL_FACE),jt(Jn);function J(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function dt(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Ft(k,it){return h[k]!==it?(i.bindFramebuffer(k,it),h[k]=it,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=it),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=it),!0):!1}function St(k,it){let ht=d,_t=!1;if(k){ht=f.get(it),ht===void 0&&(ht=[],f.set(it,ht));let ot=k.textures;if(ht.length!==ot.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Et=ot.length;j<Et;j++)ht[j]=i.COLOR_ATTACHMENT0+j;ht.length=ot.length,_t=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ht)}function Dt(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let ne={[bs]:i.FUNC_ADD,[Gp]:i.FUNC_SUBTRACT,[Wp]:i.FUNC_REVERSE_SUBTRACT};ne[qp]=i.MIN,ne[Xp]=i.MAX;let D={[Yp]:i.ZERO,[$p]:i.ONE,[Kp]:i.SRC_COLOR,[Yl]:i.SRC_ALPHA,[em]:i.SRC_ALPHA_SATURATE,[Qp]:i.DST_COLOR,[Jp]:i.DST_ALPHA,[Zp]:i.ONE_MINUS_SRC_COLOR,[$l]:i.ONE_MINUS_SRC_ALPHA,[tm]:i.ONE_MINUS_DST_COLOR,[jp]:i.ONE_MINUS_DST_ALPHA,[im]:i.CONSTANT_COLOR,[nm]:i.ONE_MINUS_CONSTANT_COLOR,[sm]:i.CONSTANT_ALPHA,[rm]:i.ONE_MINUS_CONSTANT_ALPHA};function jt(k,it,ht,_t,ot,j,Et,Xt,be,he){if(k===Jn){x===!0&&(dt(i.BLEND),x=!1);return}if(x===!1&&(J(i.BLEND),x=!0),k!==Vp){if(k!==p||he!==M){if((m!==bs||v!==bs)&&(i.blendEquation(i.FUNC_ADD),m=bs,v=bs),he)switch(k){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFunc(i.ONE,i.ONE);break;case tf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ef:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ef:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,_=null,S=null,T=null,A.set(0,0,0),I=0,p=k,M=he}return}ot=ot||it,j=j||ht,Et=Et||_t,(it!==m||ot!==v)&&(i.blendEquationSeparate(ne[it],ne[ot]),m=it,v=ot),(ht!==y||_t!==_||j!==S||Et!==T)&&(i.blendFuncSeparate(D[ht],D[_t],D[j],D[Et]),y=ht,_=_t,S=j,T=Et),(Xt.equals(A)===!1||be!==I)&&(i.blendColor(Xt.r,Xt.g,Xt.b,be),A.copy(Xt),I=be),p=k,M=!1}function Nt(k,it){k.side===fe?dt(i.CULL_FACE):J(i.CULL_FACE);let ht=k.side===_i;it&&(ht=!ht),Pt(ht),k.blending===ir&&k.transparent===!1?jt(Jn):jt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let _t=k.stencilWrite;a.setTest(_t),_t&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),mt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function at(k){k!==Op?(J(i.CULL_FACE),k!==R&&(k===ju?i.cullFace(i.BACK):k===zp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),R=k}function Lt(k){k!==C&&(H&&i.lineWidth(k),C=k)}function mt(k,it,ht){k?(J(i.POLYGON_OFFSET_FILL),(L!==it||N!==ht)&&(i.polygonOffset(it,ht),L=it,N=ht)):dt(i.POLYGON_OFFSET_FILL)}function Gt(k){k?J(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function ve(k){k===void 0&&(k=i.TEXTURE0+G-1),et!==k&&(i.activeTexture(k),et=k)}function _e(k,it,ht){ht===void 0&&(et===null?ht=i.TEXTURE0+G-1:ht=et);let _t=nt[ht];_t===void 0&&(_t={type:void 0,texture:void 0},nt[ht]=_t),(_t.type!==k||_t.texture!==it)&&(et!==ht&&(i.activeTexture(ht),et=ht),i.bindTexture(k,it||X[k]),_t.type=k,_t.texture=it)}function P(){let k=nt[et];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(k){Yt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Yt.copy(k))}function Mt(k){$t.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),$t.copy(k))}function gt(k,it){let ht=c.get(it);ht===void 0&&(ht=new WeakMap,c.set(it,ht));let _t=ht.get(k);_t===void 0&&(_t=i.getUniformBlockIndex(it,k.name),ht.set(k,_t))}function lt(k,it){let _t=c.get(it).get(k);l.get(it)!==_t&&(i.uniformBlockBinding(it,_t,k.__bindingPointIndex),l.set(it,_t))}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},et=null,nt={},h={},f=new WeakMap,d=[],g=null,x=!1,p=null,m=null,y=null,_=null,v=null,S=null,T=null,A=new Jt(0,0,0),I=0,M=!1,b=null,R=null,C=null,L=null,N=null,Yt.set(0,0,i.canvas.width,i.canvas.height),$t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:dt,bindFramebuffer:Ft,drawBuffers:St,useProgram:Dt,setBlending:jt,setMaterial:Nt,setFlipSided:Pt,setCullFace:at,setLineWidth:Lt,setPolygonOffset:mt,setScissorTest:Gt,activeTexture:ve,bindTexture:_e,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:z,texImage2D:vt,texImage3D:K,updateUBOMapping:gt,uniformBlockBinding:lt,texStorage2D:st,texStorage3D:pt,texSubImage2D:Y,texSubImage3D:tt,compressedTexSubImage2D:$,compressedTexSubImage3D:bt,scissor:Q,viewport:Mt,reset:wt}}function K_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,w){return d?new OffscreenCanvas(P,w):no("canvas")}function x(P,w,z){let Y=1,tt=_e(P);if((tt.width>z||tt.height>z)&&(Y=z/Math.max(tt.width,tt.height)),Y<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let $=Math.floor(Y*tt.width),bt=Math.floor(Y*tt.height);h===void 0&&(h=g($,bt));let st=w?g($,bt):h;return st.width=$,st.height=bt,st.getContext("2d").drawImage(P,0,0,$,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+bt+")."),st}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(P,w,z,Y,tt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=w;if(w===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8)),w===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),w===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8)),w===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),w===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),w===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),w===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),w===i.RGBA){let bt=tt?ia:ue.getTransfer(Y);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=bt===Me?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(P,w){let z;return P?w===null||w===Ps||w===fo?z=i.DEPTH24_STENCIL8:w===fn?z=i.DEPTH32F_STENCIL8:w===ho&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ps||w===fo?z=i.DEPTH_COMPONENT24:w===fn?z=i.DEPTH_COMPONENT32F:w===ho&&(z=i.DEPTH_COMPONENT16),z}function S(P,w){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ci&&P.minFilter!==Oi?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function T(P){let w=P.target;w.removeEventListener("dispose",T),I(w),w.isVideoTexture&&u.delete(w)}function A(P){let w=P.target;w.removeEventListener("dispose",A),b(w)}function I(P){let w=n.get(P);if(w.__webglInit===void 0)return;let z=P.source,Y=f.get(z);if(Y){let tt=Y[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&M(P),Object.keys(Y).length===0&&f.delete(z)}n.remove(P)}function M(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let z=P.source,Y=f.get(z);delete Y[w.__cacheKey],o.memory.textures--}function b(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let tt=0;tt<w.__webglFramebuffer[Y].length;tt++)i.deleteFramebuffer(w.__webglFramebuffer[Y][tt]);else i.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)i.deleteFramebuffer(w.__webglFramebuffer[Y]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let z=P.textures;for(let Y=0,tt=z.length;Y<tt;Y++){let $=n.get(z[Y]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(z[Y])}n.remove(P)}let R=0;function C(){R=0}function L(){let P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function N(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function G(P,w){let z=n.get(P);if(P.isVideoTexture&&Gt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){let Y=P.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,P,w);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+w)}function H(P,w){let z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){X(z,P,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+w)}function Z(P,w){let z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){X(z,P,w);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+w)}function V(P,w){let z=n.get(P);if(P.version>0&&z.__version!==P.version){J(z,P,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+w)}let et={[Ms]:i.REPEAT,[_s]:i.CLAMP_TO_EDGE,[Kl]:i.MIRRORED_REPEAT},nt={[Ci]:i.NEAREST,[mm]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[Oi]:i.LINEAR,[Ec]:i.LINEAR_MIPMAP_NEAREST,[Cs]:i.LINEAR_MIPMAP_LINEAR},yt={[vm]:i.NEVER,[Tm]:i.ALWAYS,[_m]:i.LESS,[ff]:i.LEQUAL,[bm]:i.EQUAL,[wm]:i.GEQUAL,[Mm]:i.GREATER,[Sm]:i.NOTEQUAL};function Ut(P,w){if(w.type===fn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Oi||w.magFilter===Ec||w.magFilter===va||w.magFilter===Cs||w.minFilter===Oi||w.minFilter===Ec||w.minFilter===va||w.minFilter===Cs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,et[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,et[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,et[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,nt[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,nt[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,yt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ci||w.minFilter!==va&&w.minFilter!==Cs||w.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Yt(P,w){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",T));let Y=w.source,tt=f.get(Y);tt===void 0&&(tt={},f.set(Y,tt));let $=N(w);if($!==P.__cacheKey){tt[$]===void 0&&(tt[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),tt[$].usedTimes++;let bt=tt[P.__cacheKey];bt!==void 0&&(tt[P.__cacheKey].usedTimes--,bt.usedTimes===0&&M(w)),P.__cacheKey=$,P.__webglTexture=tt[$].texture}return z}function $t(P,w,z){return Math.floor(Math.floor(P/z)/w)}function Rt(P,w,z,Y){let $=P.updateRanges;if($.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,z,Y,w.data);else{$.sort((K,Q)=>K.start-Q.start);let bt=0;for(let K=1;K<$.length;K++){let Q=$[bt],Mt=$[K],gt=Q.start+Q.count,lt=$t(Mt.start,w.width,4),wt=$t(Q.start,w.width,4);Mt.start<=gt+1&&lt===wt&&$t(Mt.start+Mt.count-1,w.width,4)===lt?Q.count=Math.max(Q.count,Mt.start+Mt.count-Q.start):(++bt,$[bt]=Mt)}$.length=bt+1;let st=i.getParameter(i.UNPACK_ROW_LENGTH),pt=i.getParameter(i.UNPACK_SKIP_PIXELS),vt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let K=0,Q=$.length;K<Q;K++){let Mt=$[K],gt=Math.floor(Mt.start/4),lt=Math.ceil(Mt.count/4),wt=gt%w.width,k=Math.floor(gt/w.width),it=lt,ht=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,wt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,wt,k,it,ht,z,Y,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,st),i.pixelStorei(i.UNPACK_SKIP_PIXELS,pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function X(P,w,z){let Y=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=i.TEXTURE_3D);let tt=Yt(P,w),$=w.source;e.bindTexture(Y,P.__webglTexture,i.TEXTURE0+z);let bt=n.get($);if($.version!==bt.__version||tt===!0){e.activeTexture(i.TEXTURE0+z);let st=ue.getPrimaries(ue.workingColorSpace),pt=w.colorSpace===dn?null:ue.getPrimaries(w.colorSpace),vt=w.colorSpace===dn||st===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let K=x(w.image,!1,s.maxTextureSize);K=ve(w,K);let Q=r.convert(w.format,w.colorSpace),Mt=r.convert(w.type),gt=_(w.internalFormat,Q,Mt,w.colorSpace,w.isVideoTexture);Ut(Y,w);let lt,wt=w.mipmaps,k=w.isVideoTexture!==!0,it=bt.__version===void 0||tt===!0,ht=$.dataReady,_t=S(w,K);if(w.isDepthTexture)gt=v(w.format===po,w.type),it&&(k?e.texStorage2D(i.TEXTURE_2D,1,gt,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,gt,K.width,K.height,0,Q,Mt,null));else if(w.isDataTexture)if(wt.length>0){k&&it&&e.texStorage2D(i.TEXTURE_2D,_t,gt,wt[0].width,wt[0].height);for(let ot=0,j=wt.length;ot<j;ot++)lt=wt[ot],k?ht&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,lt.width,lt.height,Q,Mt,lt.data):e.texImage2D(i.TEXTURE_2D,ot,gt,lt.width,lt.height,0,Q,Mt,lt.data);w.generateMipmaps=!1}else k?(it&&e.texStorage2D(i.TEXTURE_2D,_t,gt,K.width,K.height),ht&&Rt(w,K,Q,Mt)):e.texImage2D(i.TEXTURE_2D,0,gt,K.width,K.height,0,Q,Mt,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){k&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,gt,wt[0].width,wt[0].height,K.depth);for(let ot=0,j=wt.length;ot<j;ot++)if(lt=wt[ot],w.format!==Zi)if(Q!==null)if(k){if(ht)if(w.layerUpdates.size>0){let Et=yf(lt.width,lt.height,w.format,w.type);for(let Xt of w.layerUpdates){let be=lt.data.subarray(Xt*Et/lt.data.BYTES_PER_ELEMENT,(Xt+1)*Et/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Xt,lt.width,lt.height,1,Q,be)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,lt.width,lt.height,K.depth,Q,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,gt,lt.width,lt.height,K.depth,0,lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,lt.width,lt.height,K.depth,Q,Mt,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,gt,lt.width,lt.height,K.depth,0,Q,Mt,lt.data)}else{k&&it&&e.texStorage2D(i.TEXTURE_2D,_t,gt,wt[0].width,wt[0].height);for(let ot=0,j=wt.length;ot<j;ot++)lt=wt[ot],w.format!==Zi?Q!==null?k?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,lt.width,lt.height,Q,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,gt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ht&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,lt.width,lt.height,Q,Mt,lt.data):e.texImage2D(i.TEXTURE_2D,ot,gt,lt.width,lt.height,0,Q,Mt,lt.data)}else if(w.isDataArrayTexture)if(k){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,gt,K.width,K.height,K.depth),ht)if(w.layerUpdates.size>0){let ot=yf(K.width,K.height,w.format,w.type);for(let j of w.layerUpdates){let Et=K.data.subarray(j*ot/K.data.BYTES_PER_ELEMENT,(j+1)*ot/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,K.width,K.height,1,Q,Mt,Et)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,Q,Mt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,K.width,K.height,K.depth,0,Q,Mt,K.data);else if(w.isData3DTexture)k?(it&&e.texStorage3D(i.TEXTURE_3D,_t,gt,K.width,K.height,K.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,Q,Mt,K.data)):e.texImage3D(i.TEXTURE_3D,0,gt,K.width,K.height,K.depth,0,Q,Mt,K.data);else if(w.isFramebufferTexture){if(it)if(k)e.texStorage2D(i.TEXTURE_2D,_t,gt,K.width,K.height);else{let ot=K.width,j=K.height;for(let Et=0;Et<_t;Et++)e.texImage2D(i.TEXTURE_2D,Et,gt,ot,j,0,Q,Mt,null),ot>>=1,j>>=1}}else if(wt.length>0){if(k&&it){let ot=_e(wt[0]);e.texStorage2D(i.TEXTURE_2D,_t,gt,ot.width,ot.height)}for(let ot=0,j=wt.length;ot<j;ot++)lt=wt[ot],k?ht&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Q,Mt,lt):e.texImage2D(i.TEXTURE_2D,ot,gt,Q,Mt,lt);w.generateMipmaps=!1}else if(k){if(it){let ot=_e(K);e.texStorage2D(i.TEXTURE_2D,_t,gt,ot.width,ot.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,Mt,K)}else e.texImage2D(i.TEXTURE_2D,0,gt,Q,Mt,K);p(w)&&m(Y),bt.__version=$.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function J(P,w,z){if(w.image.length!==6)return;let Y=Yt(P,w),tt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+z);let $=n.get(tt);if(tt.version!==$.__version||Y===!0){e.activeTexture(i.TEXTURE0+z);let bt=ue.getPrimaries(ue.workingColorSpace),st=w.colorSpace===dn?null:ue.getPrimaries(w.colorSpace),pt=w.colorSpace===dn||bt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let vt=w.isCompressedTexture||w.image[0].isCompressedTexture,K=w.image[0]&&w.image[0].isDataTexture,Q=[];for(let j=0;j<6;j++)!vt&&!K?Q[j]=x(w.image[j],!0,s.maxCubemapSize):Q[j]=K?w.image[j].image:w.image[j],Q[j]=ve(w,Q[j]);let Mt=Q[0],gt=r.convert(w.format,w.colorSpace),lt=r.convert(w.type),wt=_(w.internalFormat,gt,lt,w.colorSpace),k=w.isVideoTexture!==!0,it=$.__version===void 0||Y===!0,ht=tt.dataReady,_t=S(w,Mt);Ut(i.TEXTURE_CUBE_MAP,w);let ot;if(vt){k&&it&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,wt,Mt.width,Mt.height);for(let j=0;j<6;j++){ot=Q[j].mipmaps;for(let Et=0;Et<ot.length;Et++){let Xt=ot[Et];w.format!==Zi?gt!==null?k?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et,0,0,Xt.width,Xt.height,gt,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et,wt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et,0,0,Xt.width,Xt.height,gt,lt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et,wt,Xt.width,Xt.height,0,gt,lt,Xt.data)}}}else{if(ot=w.mipmaps,k&&it){ot.length>0&&_t++;let j=_e(Q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,wt,j.width,j.height)}for(let j=0;j<6;j++)if(K){k?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Q[j].width,Q[j].height,gt,lt,Q[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,wt,Q[j].width,Q[j].height,0,gt,lt,Q[j].data);for(let Et=0;Et<ot.length;Et++){let be=ot[Et].image[j].image;k?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et+1,0,0,be.width,be.height,gt,lt,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et+1,wt,be.width,be.height,0,gt,lt,be.data)}}else{k?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,gt,lt,Q[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,wt,gt,lt,Q[j]);for(let Et=0;Et<ot.length;Et++){let Xt=ot[Et];k?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et+1,0,0,gt,lt,Xt.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et+1,wt,gt,lt,Xt.image[j])}}}p(w)&&m(i.TEXTURE_CUBE_MAP),$.__version=tt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function dt(P,w,z,Y,tt,$){let bt=r.convert(z.format,z.colorSpace),st=r.convert(z.type),pt=_(z.internalFormat,bt,st,z.colorSpace),vt=n.get(w),K=n.get(z);if(K.__renderTarget=w,!vt.__hasExternalTextures){let Q=Math.max(1,w.width>>$),Mt=Math.max(1,w.height>>$);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,pt,Q,Mt,w.depth,0,bt,st,null):e.texImage2D(tt,$,pt,Q,Mt,0,bt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),mt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,tt,K.__webglTexture,0,Lt(w)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,tt,K.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(P,w,z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let Y=w.depthTexture,tt=Y&&Y.isDepthTexture?Y.type:null,$=v(w.stencilBuffer,tt),bt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=Lt(w);mt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,$,w.width,w.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,$,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,$,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,P)}else{let Y=w.textures;for(let tt=0;tt<Y.length;tt++){let $=Y[tt],bt=r.convert($.format,$.colorSpace),st=r.convert($.type),pt=_($.internalFormat,bt,st,$.colorSpace),vt=Lt(w);z&&mt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,pt,w.width,w.height):mt(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,pt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,pt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(w.depthTexture);Y.__renderTarget=w,(!Y.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),G(w.depthTexture,0);let tt=Y.__webglTexture,$=Lt(w);if(w.depthTexture.format===io)mt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(w.depthTexture.format===po)mt(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Dt(P){let w=n.get(P),z=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let Y=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){let tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",tt)};Y.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=Y}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let Y=P.texture.mipmaps;Y&&Y.length>0?St(w.__webglFramebuffer[0],P):St(w.__webglFramebuffer,P)}else if(z){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ft(w.__webglDepthbuffer[Y],P,!1);else{let tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}else{let Y=P.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),Ft(w.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,$)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(P,w,z){let Y=n.get(P);w!==void 0&&dt(Y.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Dt(P)}function D(P){let w=P.texture,z=n.get(P),Y=n.get(w);P.addEventListener("dispose",A);let tt=P.textures,$=P.isWebGLCubeRenderTarget===!0,bt=tt.length>1;if(bt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=w.version,o.memory.textures++),$){z.__webglFramebuffer=[];for(let st=0;st<6;st++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[st]=[];for(let pt=0;pt<w.mipmaps.length;pt++)z.__webglFramebuffer[st][pt]=i.createFramebuffer()}else z.__webglFramebuffer[st]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let st=0;st<w.mipmaps.length;st++)z.__webglFramebuffer[st]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(bt)for(let st=0,pt=tt.length;st<pt;st++){let vt=n.get(tt[st]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&mt(P)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let st=0;st<tt.length;st++){let pt=tt[st];z.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[st]);let vt=r.convert(pt.format,pt.colorSpace),K=r.convert(pt.type),Q=_(pt.internalFormat,vt,K,pt.colorSpace,P.isXRRenderTarget===!0),Mt=Lt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,Q,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,z.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,w);for(let st=0;st<6;st++)if(w.mipmaps&&w.mipmaps.length>0)for(let pt=0;pt<w.mipmaps.length;pt++)dt(z.__webglFramebuffer[st][pt],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,pt);else dt(z.__webglFramebuffer[st],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);p(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let st=0,pt=tt.length;st<pt;st++){let vt=tt[st],K=n.get(vt),Q=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Q,K.__webglTexture),Ut(Q,vt),dt(z.__webglFramebuffer,P,vt,i.COLOR_ATTACHMENT0+st,Q,0),p(vt)&&m(Q)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(st=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,Y.__webglTexture),Ut(st,w),w.mipmaps&&w.mipmaps.length>0)for(let pt=0;pt<w.mipmaps.length;pt++)dt(z.__webglFramebuffer[pt],P,w,i.COLOR_ATTACHMENT0,st,pt);else dt(z.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,st,0);p(w)&&m(st),e.unbindTexture()}P.depthBuffer&&Dt(P)}function jt(P){let w=P.textures;for(let z=0,Y=w.length;z<Y;z++){let tt=w[z];if(p(tt)){let $=y(P),bt=n.get(tt).__webglTexture;e.bindTexture($,bt),m($),e.unbindTexture()}}}let Nt=[],Pt=[];function at(P){if(P.samples>0){if(mt(P)===!1){let w=P.textures,z=P.width,Y=P.height,tt=i.COLOR_BUFFER_BIT,$=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(P),st=w.length>1;if(st)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);let pt=P.texture.mipmaps;pt&&pt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);let K=n.get(w[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,z,Y,0,0,z,Y,tt,i.NEAREST),l===!0&&(Nt.length=0,Pt.length=0,Nt.push(i.COLOR_ATTACHMENT0+vt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Nt.push($),Pt.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[vt]);let K=n.get(w[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Lt(P){return Math.min(s.maxSamples,P.samples)}function mt(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Gt(P){let w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function ve(P,w){let z=P.colorSpace,Y=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==sr&&z!==dn&&(ue.getTransfer(z)===Me?(Y!==Zi||tt!==un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function _e(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=C,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=ne,this.setupRenderTarget=D,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=mt}function Z_(i,t){function e(n,s=dn){let r,o=ue.getTransfer(s);if(n===un)return i.UNSIGNED_BYTE;if(n===Rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===of)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===af)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sf)return i.BYTE;if(n===rf)return i.SHORT;if(n===ho)return i.UNSIGNED_SHORT;if(n===Ac)return i.INT;if(n===Ps)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===uo)return i.HALF_FLOAT;if(n===lf)return i.ALPHA;if(n===cf)return i.RGB;if(n===Zi)return i.RGBA;if(n===io)return i.DEPTH_COMPONENT;if(n===po)return i.DEPTH_STENCIL;if(n===Pc)return i.RED;if(n===Ic)return i.RED_INTEGER;if(n===hf)return i.RG;if(n===Lc)return i.RG_INTEGER;if(n===Dc)return i.RGBA_INTEGER;if(n===_a||n===ba||n===Ma||n===Sa)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===_a)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===_a)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===Uc||n===Nc||n===Fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Bc||n===Oc||n===zc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Bc||n===Oc)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Hc||n===Vc||n===Gc||n===Wc||n===qc||n===Xc||n===Yc||n===$c||n===Kc||n===Zc||n===Jc||n===jc||n===Qc||n===th)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Hc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Vc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===qc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$c)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===th)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eh||n===ih||n===nh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===eh)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sh||n===rh||n===oh||n===ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var J_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j_=`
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

}`,If=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new cn({vertexShader:J_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ee(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lf=class extends Zn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",p=new If,m={},y=e.getContextAttributes(),_=null,v=null,S=[],T=[],A=new ae,I=null,M=new ri;M.viewport=new Ne;let b=new ri;b.viewport=new Ne;let R=[M,b],C=new mc,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let J=S[X];return J===void 0&&(J=new oo,S[X]=J),J.getTargetRaySpace()},this.getControllerGrip=function(X){let J=S[X];return J===void 0&&(J=new oo,S[X]=J),J.getGripSpace()},this.getHand=function(X){let J=S[X];return J===void 0&&(J=new oo,S[X]=J),J.getHandSpace()};function G(X){let J=T.indexOf(X.inputSource);if(J===-1)return;let dt=S[J];dt!==void 0&&(dt.update(X.inputSource,X.frame,c||o),dt.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Z);for(let X=0;X<S.length;X++){let J=T[X];J!==null&&(T[X]=null,S[X].disconnect(J))}L=null,N=null,p.reset();for(let X in m)delete m[X];t.setRenderTarget(_),d=null,f=null,h=null,s=null,v=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Ft=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=y.stencil?po:io,Ft=y.stencil?fo:Ps);let Dt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Tn(f.textureWidth,f.textureHeight,{format:Zi,type:un,depthTexture:new ua(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let dt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Tn(d.framebufferWidth,d.framebufferHeight,{format:Zi,type:un,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(X){for(let J=0;J<X.removed.length;J++){let dt=X.removed[J],Ft=T.indexOf(dt);Ft>=0&&(T[Ft]=null,S[Ft].disconnect(dt))}for(let J=0;J<X.added.length;J++){let dt=X.added[J],Ft=T.indexOf(dt);if(Ft===-1){for(let Dt=0;Dt<S.length;Dt++)if(Dt>=T.length){T.push(dt),Ft=Dt;break}else if(T[Dt]===null){T[Dt]=dt,Ft=Dt;break}if(Ft===-1)break}let St=S[Ft];St&&St.connect(dt)}}let V=new U,et=new U;function nt(X,J,dt){V.setFromMatrixPosition(J.matrixWorld),et.setFromMatrixPosition(dt.matrixWorld);let Ft=V.distanceTo(et),St=J.projectionMatrix.elements,Dt=dt.projectionMatrix.elements,ne=St[14]/(St[10]-1),D=St[14]/(St[10]+1),jt=(St[9]+1)/St[5],Nt=(St[9]-1)/St[5],Pt=(St[8]-1)/St[0],at=(Dt[8]+1)/Dt[0],Lt=ne*Pt,mt=ne*at,Gt=Ft/(-Pt+at),ve=Gt*-Pt;if(J.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ve),X.translateZ(Gt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),St[10]===-1)X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let _e=ne+Gt,P=D+Gt,w=Lt-ve,z=mt+(Ft-ve),Y=jt*D/P*_e,tt=Nt*D/P*_e;X.projectionMatrix.makePerspective(w,z,Y,tt,_e,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function yt(X,J){J===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(J.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let J=X.near,dt=X.far;p.texture!==null&&(p.depthNear>0&&(J=p.depthNear),p.depthFar>0&&(dt=p.depthFar)),C.near=b.near=M.near=J,C.far=b.far=M.far=dt,(L!==C.near||N!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,N=C.far),C.layers.mask=X.layers.mask|6,M.layers.mask=C.layers.mask&3,b.layers.mask=C.layers.mask&5;let Ft=X.parent,St=C.cameras;yt(C,Ft);for(let Dt=0;Dt<St.length;Dt++)yt(St[Dt],Ft);St.length===2?nt(C,M,b):C.projectionMatrix.copy(M.projectionMatrix),Ut(X,C,Ft)};function Ut(X,J,dt){dt===null?X.matrix.copy(J.matrixWorld):(X.matrix.copy(dt.matrixWorld),X.matrix.invert(),X.matrix.multiply(J.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(J.projectionMatrix),X.projectionMatrixInverse.copy(J.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Jl*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(C)},this.getCameraTexture=function(X){return m[X]};let Yt=null;function $t(X,J){if(u=J.getViewerPose(c||o),g=J,u!==null){let dt=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Ft=!1;dt.length!==C.cameras.length&&(C.cameras.length=0,Ft=!0);for(let D=0;D<dt.length;D++){let jt=dt[D],Nt=null;if(d!==null)Nt=d.getViewport(jt);else{let at=h.getViewSubImage(f,jt);Nt=at.viewport,D===0&&(t.setRenderTargetTextures(v,at.colorTexture,at.depthStencilTexture),t.setRenderTarget(v))}let Pt=R[D];Pt===void 0&&(Pt=new ri,Pt.layers.enable(D),Pt.viewport=new Ne,R[D]=Pt),Pt.matrix.fromArray(jt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(jt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),D===0&&(C.matrix.copy(Pt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Ft===!0&&C.cameras.push(Pt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let D=h.getDepthInformation(dt[0]);D&&D.isValid&&D.texture&&p.init(D,s.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let D=0;D<dt.length;D++){let jt=dt[D].camera;if(jt){let Nt=m[jt];Nt||(Nt=new fa,m[jt]=Nt);let Pt=h.getCameraImage(jt);Nt.sourceTexture=Pt}}}}for(let dt=0;dt<S.length;dt++){let Ft=T[dt],St=S[dt];Ft!==null&&St!==void 0&&St.update(Ft,J,c||o)}Yt&&Yt(X,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let Rt=new tg;Rt.setAnimationLoop($t),this.setAnimationLoop=function(X){Yt=X},this.dispose=function(){}}},mr=new zi,Q_=new pe;function tb(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,mf(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,_,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,y,_):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===_i&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===_i&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),_=y.envMap,v=y.envMapRotation;_&&(p.envMap.value=_,mr.copy(v),mr.x*=-1,mr.y*=-1,mr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),p.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(mr)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,_){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=_*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_i&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eb(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(g(y),v=u(y),s[y.id]=v,y.addEventListener("dispose",p));let S=_.program;n.updateUBOMapping(y,S);let T=t.render.frame;r[y.id]!==T&&(f(y),r[y.id]=T)}function u(y){let _=h();y.__bindingPointIndex=_;let v=i.createBuffer(),S=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,A=v.length;T<A;T++){let I=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,b=I.length;M<b;M++){let R=I[M];if(d(R,T,M,S)===!0){let C=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],N=0;for(let G=0;G<L.length;G++){let H=L[G],Z=x(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,C+N,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,N),N+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,S){let T=y.value,A=_+"_"+v;if(S[A]===void 0)return typeof T=="number"||typeof T=="boolean"?S[A]=T:S[A]=T.clone(),!0;{let I=S[A];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return S[A]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(y){let _=y.uniforms,v=0,S=16;for(let A=0,I=_.length;A<I;A++){let M=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,R=M.length;b<R;b++){let C=M[b],L=Array.isArray(C.value)?C.value:[C.value];for(let N=0,G=L.length;N<G;N++){let H=L[N],Z=x(H),V=v%S,et=V%Z.boundary,nt=V+et;v+=et,nt!==0&&S-nt<Z.storage&&(v+=S-nt),C.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=Z.storage}}}let T=v%S;return T>0&&(v+=S-T),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function p(y){let _=y.target;_.removeEventListener("dispose",p);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var fh=class{constructor(t={}){let{canvas:e=Em(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),p=null,m=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,S=!1;this._outputColorSpace=We;let T=0,A=0,I=null,M=-1,b=null,R=new Ne,C=new Ne,L=null,N=new Jt(0),G=0,H=e.width,Z=e.height,V=1,et=null,nt=null,yt=new Ne(0,0,H,Z),Ut=new Ne(0,0,H,Z),Yt=!1,$t=new Ts,Rt=!1,X=!1,J=new pe,dt=new U,Ft=new Ne,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dt=!1;function ne(){return I===null?V:1}let D=n;function jt(E,F){return e.getContext(E,F)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",ot,!1),D===null){let F="webgl2";if(D=jt(F,E),D===null)throw jt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Nt,Pt,at,Lt,mt,Gt,ve,_e,P,w,z,Y,tt,$,bt,st,pt,vt,K,Q,Mt,gt,lt,wt;function k(){Nt=new vv(D),Nt.init(),gt=new Z_(D,Nt),Pt=new fv(D,Nt,t,gt),at=new $_(D,Nt),Pt.reversedDepthBuffer&&f&&at.buffers.depth.setReversed(!0),Lt=new Mv(D),mt=new U_,Gt=new K_(D,Nt,at,mt,Pt,gt,Lt),ve=new pv(v),_e=new yv(v),P=new R1(D),lt=new hv(D,P),w=new _v(D,P,Lt,lt),z=new wv(D,w,P,Lt),K=new Sv(D,Pt,Gt),st=new dv(mt),Y=new k_(v,ve,_e,Nt,Pt,lt,st),tt=new tb(v,mt),$=new F_,bt=new G_(Nt),vt=new cv(v,ve,_e,at,z,d,l),pt=new X_(v,z,Pt),wt=new eb(D,Lt,Pt,at),Q=new uv(D,Nt,Lt),Mt=new bv(D,Nt,Lt),Lt.programs=Y.programs,v.capabilities=Pt,v.extensions=Nt,v.properties=mt,v.renderLists=$,v.shadowMap=pt,v.state=at,v.info=Lt}k();let it=new Lf(v,D);this.xr=it,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=Nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(H,Z,!1))},this.getSize=function(E){return E.set(H,Z)},this.setSize=function(E,F,W=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,Z=F,e.width=Math.floor(E*V),e.height=Math.floor(F*V),W===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(H*V,Z*V).floor()},this.setDrawingBufferSize=function(E,F,W){H=E,Z=F,V=W,e.width=Math.floor(E*W),e.height=Math.floor(F*W),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(yt)},this.setViewport=function(E,F,W,q){E.isVector4?yt.set(E.x,E.y,E.z,E.w):yt.set(E,F,W,q),at.viewport(R.copy(yt).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(Ut)},this.setScissor=function(E,F,W,q){E.isVector4?Ut.set(E.x,E.y,E.z,E.w):Ut.set(E,F,W,q),at.scissor(C.copy(Ut).multiplyScalar(V).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(E){at.setScissorTest(Yt=E)},this.setOpaqueSort=function(E){et=E},this.setTransparentSort=function(E){nt=E},this.getClearColor=function(E){return E.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,W=!0){let q=0;if(E){let B=!1;if(I!==null){let ct=I.texture.format;B=ct===Dc||ct===Lc||ct===Ic}if(B){let ct=I.texture.type,xt=ct===un||ct===Ps||ct===ho||ct===fo||ct===Rc||ct===Cc,It=vt.getClearColor(),Tt=vt.getClearAlpha(),Ht=It.r,Wt=It.g,Ot=It.b;xt?(g[0]=Ht,g[1]=Wt,g[2]=Ot,g[3]=Tt,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=Ht,x[1]=Wt,x[2]=Ot,x[3]=Tt,D.clearBufferiv(D.COLOR,0,x))}else q|=D.COLOR_BUFFER_BIT}F&&(q|=D.DEPTH_BUFFER_BIT),W&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),vt.dispose(),$.dispose(),bt.dispose(),mt.dispose(),ve.dispose(),_e.dispose(),z.dispose(),lt.dispose(),wt.dispose(),Y.dispose(),it.dispose(),it.removeEventListener("sessionstart",Si),it.removeEventListener("sessionend",Dr),Ws.stop()};function ht(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=Lt.autoReset,F=pt.enabled,W=pt.autoUpdate,q=pt.needsUpdate,B=pt.type;k(),Lt.autoReset=E,pt.enabled=F,pt.autoUpdate=W,pt.needsUpdate=q,pt.type=B}function ot(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function j(E){let F=E.target;F.removeEventListener("dispose",j),Et(F)}function Et(E){Xt(E),mt.remove(E)}function Xt(E){let F=mt.get(E).programs;F!==void 0&&(F.forEach(function(W){Y.releaseProgram(W)}),E.isShaderMaterial&&Y.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,W,q,B,ct){F===null&&(F=St);let xt=B.isMesh&&B.matrixWorld.determinant()<0,It=I0(E,F,W,q,B);at.setMaterial(q,xt);let Tt=W.index,Ht=1;if(q.wireframe===!0){if(Tt=w.getWireframeAttribute(W),Tt===void 0)return;Ht=2}let Wt=W.drawRange,Ot=W.attributes.position,oe=Wt.start*Ht,we=(Wt.start+Wt.count)*Ht;ct!==null&&(oe=Math.max(oe,ct.start*Ht),we=Math.min(we,(ct.start+ct.count)*Ht)),Tt!==null?(oe=Math.max(oe,0),we=Math.min(we,Tt.count)):Ot!=null&&(oe=Math.max(oe,0),we=Math.min(we,Ot.count));let Fe=we-oe;if(Fe<0||Fe===1/0)return;lt.setup(B,q,It,W,Tt);let Re,Te=Q;if(Tt!==null&&(Re=P.get(Tt),Te=Mt,Te.setIndex(Re)),B.isMesh)q.wireframe===!0?(at.setLineWidth(q.wireframeLinewidth*ne()),Te.setMode(D.LINES)):Te.setMode(D.TRIANGLES);else if(B.isLine){let zt=q.linewidth;zt===void 0&&(zt=1),at.setLineWidth(zt*ne()),B.isLineSegments?Te.setMode(D.LINES):B.isLineLoop?Te.setMode(D.LINE_LOOP):Te.setMode(D.LINE_STRIP)}else B.isPoints?Te.setMode(D.POINTS):B.isSprite&&Te.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)so("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))Te.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let zt=B._multiDrawStarts,De=B._multiDrawCounts,de=B._multiDrawCount,Di=Tt?P.get(Tt).bytesPerElement:1,kr=mt.get(q).currentProgram.getUniforms();for(let ki=0;ki<de;ki++)kr.setValue(D,"_gl_DrawID",ki),Te.render(zt[ki]/Di,De[ki])}else if(B.isInstancedMesh)Te.renderInstances(oe,Fe,B.count);else if(W.isInstancedBufferGeometry){let zt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,De=Math.min(W.instanceCount,zt);Te.renderInstances(oe,Fe,De)}else Te.render(oe,Fe)};function be(E,F,W){E.transparent===!0&&E.side===fe&&E.forceSinglePass===!1?(E.side=_i,E.needsUpdate=!0,ol(E,F,W),E.side=Ri,E.needsUpdate=!0,ol(E,F,W),E.side=fe):ol(E,F,W)}this.compile=function(E,F,W=null){W===null&&(W=E),m=bt.get(W),m.init(F),_.push(m),W.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),E!==W&&E.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(m.pushLight(B),B.castShadow&&m.pushShadow(B))}),m.setupLights();let q=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ct=B.material;if(ct)if(Array.isArray(ct))for(let xt=0;xt<ct.length;xt++){let It=ct[xt];be(It,W,B),q.add(It)}else be(ct,W,B),q.add(ct)}),m=_.pop(),q},this.compileAsync=function(E,F,W=null){let q=this.compile(E,F,W);return new Promise(B=>{function ct(){if(q.forEach(function(xt){mt.get(xt).currentProgram.isReady()&&q.delete(xt)}),q.size===0){B(E);return}setTimeout(ct,10)}Nt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let he=null;function nn(E){he&&he(E)}function Si(){Ws.stop()}function Dr(){Ws.start()}let Ws=new tg;Ws.setAnimationLoop(nn),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(E){he=E,it.setAnimationLoop(E),E===null?Ws.stop():Ws.start()},it.addEventListener("sessionstart",Si),it.addEventListener("sessionend",Dr),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,F,I),m=bt.get(E,_.length),m.init(F),_.push(m),J.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),$t.setFromProjectionMatrix(J,ln,F.reversedDepth),X=this.localClippingEnabled,Rt=st.init(this.clippingPlanes,X),p=$.get(E,y.length),p.init(),y.push(p),it.enabled===!0&&it.isPresenting===!0){let ct=v.xr.getDepthSensingMesh();ct!==null&&ru(ct,F,-1/0,v.sortObjects)}ru(E,F,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(et,nt),Dt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Dt&&vt.addToRenderList(p,E),this.info.render.frame++,Rt===!0&&st.beginShadows();let W=m.state.shadowsArray;pt.render(W,E,F),Rt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=p.opaque,B=p.transmissive;if(m.setupLights(),F.isArrayCamera){let ct=F.cameras;if(B.length>0)for(let xt=0,It=ct.length;xt<It;xt++){let Tt=ct[xt];wd(q,B,E,Tt)}Dt&&vt.render(E);for(let xt=0,It=ct.length;xt<It;xt++){let Tt=ct[xt];Sd(p,E,Tt,Tt.viewport)}}else B.length>0&&wd(q,B,E,F),Dt&&vt.render(E),Sd(p,E,F);I!==null&&A===0&&(Gt.updateMultisampleRenderTarget(I),Gt.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(v,E,F),lt.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(m=_[_.length-1],Rt===!0&&st.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function ru(E,F,W,q){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$t.intersectsSprite(E)){q&&Ft.setFromMatrixPosition(E.matrixWorld).applyMatrix4(J);let xt=z.update(E),It=E.material;It.visible&&p.push(E,xt,It,W,Ft.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$t.intersectsObject(E))){let xt=z.update(E),It=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ft.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ft.copy(xt.boundingSphere.center)),Ft.applyMatrix4(E.matrixWorld).applyMatrix4(J)),Array.isArray(It)){let Tt=xt.groups;for(let Ht=0,Wt=Tt.length;Ht<Wt;Ht++){let Ot=Tt[Ht],oe=It[Ot.materialIndex];oe&&oe.visible&&p.push(E,xt,oe,W,Ft.z,Ot)}}else It.visible&&p.push(E,xt,It,W,Ft.z,null)}}let ct=E.children;for(let xt=0,It=ct.length;xt<It;xt++)ru(ct[xt],F,W,q)}function Sd(E,F,W,q){let B=E.opaque,ct=E.transmissive,xt=E.transparent;m.setupLightsView(W),Rt===!0&&st.setGlobalState(v.clippingPlanes,W),q&&at.viewport(R.copy(q)),B.length>0&&rl(B,F,W),ct.length>0&&rl(ct,F,W),xt.length>0&&rl(xt,F,W),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function wd(E,F,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new Tn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?uo:un,minFilter:Cs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));let ct=m.state.transmissionRenderTarget[q.id],xt=q.viewport||R;ct.setSize(xt.z*v.transmissionResolutionScale,xt.w*v.transmissionResolutionScale);let It=v.getRenderTarget(),Tt=v.getActiveCubeFace(),Ht=v.getActiveMipmapLevel();v.setRenderTarget(ct),v.getClearColor(N),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),Dt&&vt.render(W);let Wt=v.toneMapping;v.toneMapping=jn;let Ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),Rt===!0&&st.setGlobalState(v.clippingPlanes,q),rl(E,W,q),Gt.updateMultisampleRenderTarget(ct),Gt.updateRenderTargetMipmap(ct),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let we=0,Fe=F.length;we<Fe;we++){let Re=F[we],Te=Re.object,zt=Re.geometry,De=Re.material,de=Re.group;if(De.side===fe&&Te.layers.test(q.layers)){let Di=De.side;De.side=_i,De.needsUpdate=!0,Td(Te,W,q,zt,De,de),De.side=Di,De.needsUpdate=!0,oe=!0}}oe===!0&&(Gt.updateMultisampleRenderTarget(ct),Gt.updateRenderTargetMipmap(ct))}v.setRenderTarget(It,Tt,Ht),v.setClearColor(N,G),Ot!==void 0&&(q.viewport=Ot),v.toneMapping=Wt}function rl(E,F,W){let q=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ct=E.length;B<ct;B++){let xt=E[B],It=xt.object,Tt=xt.geometry,Ht=xt.group,Wt=xt.material;Wt.allowOverride===!0&&q!==null&&(Wt=q),It.layers.test(W.layers)&&Td(It,F,W,Tt,Wt,Ht)}}function Td(E,F,W,q,B,ct){E.onBeforeRender(v,F,W,q,B,ct),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(v,F,W,q,E,ct),B.transparent===!0&&B.side===fe&&B.forceSinglePass===!1?(B.side=_i,B.needsUpdate=!0,v.renderBufferDirect(W,F,q,B,E,ct),B.side=Ri,B.needsUpdate=!0,v.renderBufferDirect(W,F,q,B,E,ct),B.side=fe):v.renderBufferDirect(W,F,q,B,E,ct),E.onAfterRender(v,F,W,q,B,ct)}function ol(E,F,W){F.isScene!==!0&&(F=St);let q=mt.get(E),B=m.state.lights,ct=m.state.shadowsArray,xt=B.state.version,It=Y.getParameters(E,B.state,ct,F,W),Tt=Y.getProgramCacheKey(It),Ht=q.programs;q.environment=E.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(E.isMeshStandardMaterial?_e:ve).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",j),Ht=new Map,q.programs=Ht);let Wt=Ht.get(Tt);if(Wt!==void 0){if(q.currentProgram===Wt&&q.lightsStateVersion===xt)return Ad(E,It),Wt}else It.uniforms=Y.getUniforms(E),E.onBeforeCompile(It,v),Wt=Y.acquireProgram(It,Tt),Ht.set(Tt,Wt),q.uniforms=It.uniforms;let Ot=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ot.clippingPlanes=st.uniform),Ad(E,It),q.needsLights=D0(E),q.lightsStateVersion=xt,q.needsLights&&(Ot.ambientLightColor.value=B.state.ambient,Ot.lightProbe.value=B.state.probe,Ot.directionalLights.value=B.state.directional,Ot.directionalLightShadows.value=B.state.directionalShadow,Ot.spotLights.value=B.state.spot,Ot.spotLightShadows.value=B.state.spotShadow,Ot.rectAreaLights.value=B.state.rectArea,Ot.ltc_1.value=B.state.rectAreaLTC1,Ot.ltc_2.value=B.state.rectAreaLTC2,Ot.pointLights.value=B.state.point,Ot.pointLightShadows.value=B.state.pointShadow,Ot.hemisphereLights.value=B.state.hemi,Ot.directionalShadowMap.value=B.state.directionalShadowMap,Ot.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ot.spotShadowMap.value=B.state.spotShadowMap,Ot.spotLightMatrix.value=B.state.spotLightMatrix,Ot.spotLightMap.value=B.state.spotLightMap,Ot.pointShadowMap.value=B.state.pointShadowMap,Ot.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Wt,q.uniformsList=null,Wt}function Ed(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=xo.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Ad(E,F){let W=mt.get(E);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function I0(E,F,W,q,B){F.isScene!==!0&&(F=St),Gt.resetTextureUnits();let ct=F.fog,xt=q.isMeshStandardMaterial?F.environment:null,It=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:sr,Tt=(q.isMeshStandardMaterial?_e:ve).get(q.envMap||xt),Ht=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Wt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ot=!!W.morphAttributes.position,oe=!!W.morphAttributes.normal,we=!!W.morphAttributes.color,Fe=jn;q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Fe=v.toneMapping);let Re=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Te=Re!==void 0?Re.length:0,zt=mt.get(q),De=m.state.lights;if(Rt===!0&&(X===!0||E!==b)){let vi=E===b&&q.id===M;st.setState(q,E,vi)}let de=!1;q.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==De.state.version||zt.outputColorSpace!==It||B.isBatchedMesh&&zt.batching===!1||!B.isBatchedMesh&&zt.batching===!0||B.isBatchedMesh&&zt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&zt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&zt.instancing===!1||!B.isInstancedMesh&&zt.instancing===!0||B.isSkinnedMesh&&zt.skinning===!1||!B.isSkinnedMesh&&zt.skinning===!0||B.isInstancedMesh&&zt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&zt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&zt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&zt.instancingMorph===!1&&B.morphTexture!==null||zt.envMap!==Tt||q.fog===!0&&zt.fog!==ct||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==st.numPlanes||zt.numIntersection!==st.numIntersection)||zt.vertexAlphas!==Ht||zt.vertexTangents!==Wt||zt.morphTargets!==Ot||zt.morphNormals!==oe||zt.morphColors!==we||zt.toneMapping!==Fe||zt.morphTargetsCount!==Te)&&(de=!0):(de=!0,zt.__version=q.version);let Di=zt.currentProgram;de===!0&&(Di=ol(q,F,B));let kr=!1,ki=!1,No=!1,ke=Di.getUniforms(),qi=zt.uniforms;if(at.useProgram(Di.program)&&(kr=!0,ki=!0,No=!0),q.id!==M&&(M=q.id,ki=!0),kr||b!==E){at.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ke.setValue(D,"projectionMatrix",E.projectionMatrix),ke.setValue(D,"viewMatrix",E.matrixWorldInverse);let wi=ke.map.cameraPosition;wi!==void 0&&wi.setValue(D,dt.setFromMatrixPosition(E.matrixWorld)),Pt.logarithmicDepthBuffer&&ke.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ke.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,ki=!0,No=!0)}if(B.isSkinnedMesh){ke.setOptional(D,B,"bindMatrix"),ke.setOptional(D,B,"bindMatrixInverse");let vi=B.skeleton;vi&&(vi.boneTexture===null&&vi.computeBoneTexture(),ke.setValue(D,"boneTexture",vi.boneTexture,Gt))}B.isBatchedMesh&&(ke.setOptional(D,B,"batchingTexture"),ke.setValue(D,"batchingTexture",B._matricesTexture,Gt),ke.setOptional(D,B,"batchingIdTexture"),ke.setValue(D,"batchingIdTexture",B._indirectTexture,Gt),ke.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&ke.setValue(D,"batchingColorTexture",B._colorsTexture,Gt));let Xi=W.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&K.update(B,W,Di),(ki||zt.receiveShadow!==B.receiveShadow)&&(zt.receiveShadow=B.receiveShadow,ke.setValue(D,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(qi.envMap.value=Tt,qi.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(qi.envMapIntensity.value=F.environmentIntensity),ki&&(ke.setValue(D,"toneMappingExposure",v.toneMappingExposure),zt.needsLights&&L0(qi,No),ct&&q.fog===!0&&tt.refreshFogUniforms(qi,ct),tt.refreshMaterialUniforms(qi,q,V,Z,m.state.transmissionRenderTarget[E.id]),xo.upload(D,Ed(zt),qi,Gt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(xo.upload(D,Ed(zt),qi,Gt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ke.setValue(D,"center",B.center),ke.setValue(D,"modelViewMatrix",B.modelViewMatrix),ke.setValue(D,"normalMatrix",B.normalMatrix),ke.setValue(D,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let vi=q.uniformsGroups;for(let wi=0,ou=vi.length;wi<ou;wi++){let qs=vi[wi];wt.update(qs,Di),wt.bind(qs,Di)}}return Di}function L0(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function D0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,F,W){let q=mt.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),mt.get(E.texture).__webglTexture=F,mt.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let W=mt.get(E);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};let k0=D.createFramebuffer();this.setRenderTarget=function(E,F=0,W=0){I=E,T=F,A=W;let q=!0,B=null,ct=!1,xt=!1;if(E){let Tt=mt.get(E);if(Tt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(Tt.__webglFramebuffer===void 0)Gt.setupRenderTarget(E);else if(Tt.__hasExternalTextures)Gt.rebindTextures(E,mt.get(E.texture).__webglTexture,mt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ot=E.depthTexture;if(Tt.__boundDepthTexture!==Ot){if(Ot!==null&&mt.has(Ot)&&(E.width!==Ot.image.width||E.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(E)}}let Ht=E.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(xt=!0);let Wt=mt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[F])?B=Wt[F][W]:B=Wt[F],ct=!0):E.samples>0&&Gt.useMultisampledRTT(E)===!1?B=mt.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?B=Wt[W]:B=Wt,R.copy(E.viewport),C.copy(E.scissor),L=E.scissorTest}else R.copy(yt).multiplyScalar(V).floor(),C.copy(Ut).multiplyScalar(V).floor(),L=Yt;if(W!==0&&(B=k0),at.bindFramebuffer(D.FRAMEBUFFER,B)&&q&&at.drawBuffers(E,B),at.viewport(R),at.scissor(C),at.setScissorTest(L),ct){let Tt=mt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Tt.__webglTexture,W)}else if(xt){let Tt=F;for(let Ht=0;Ht<E.textures.length;Ht++){let Wt=mt.get(E.textures[Ht]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ht,Wt.__webglTexture,W,Tt)}}else if(E!==null&&W!==0){let Tt=mt.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Tt.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(E,F,W,q,B,ct,xt,It=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(Tt=Tt[xt]),Tt){at.bindFramebuffer(D.FRAMEBUFFER,Tt);try{let Ht=E.textures[It],Wt=Ht.format,Ot=Ht.type;if(!Pt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-q&&W>=0&&W<=E.height-B&&(E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It),D.readPixels(F,W,q,B,gt.convert(Wt),gt.convert(Ot),ct))}finally{let Ht=I!==null?mt.get(I).__webglFramebuffer:null;at.bindFramebuffer(D.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(E,F,W,q,B,ct,xt,It=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=mt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(Tt=Tt[xt]),Tt)if(F>=0&&F<=E.width-q&&W>=0&&W<=E.height-B){at.bindFramebuffer(D.FRAMEBUFFER,Tt);let Ht=E.textures[It],Wt=Ht.format,Ot=Ht.type;if(!Pt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,oe),D.bufferData(D.PIXEL_PACK_BUFFER,ct.byteLength,D.STREAM_READ),E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It),D.readPixels(F,W,q,B,gt.convert(Wt),gt.convert(Ot),0);let we=I!==null?mt.get(I).__webglFramebuffer:null;at.bindFramebuffer(D.FRAMEBUFFER,we);let Fe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Am(D,Fe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,oe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ct),D.deleteBuffer(oe),D.deleteSync(Fe),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,W=0){let q=Math.pow(2,-W),B=Math.floor(E.image.width*q),ct=Math.floor(E.image.height*q),xt=F!==null?F.x:0,It=F!==null?F.y:0;Gt.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,xt,It,B,ct),at.unbindTexture()};let U0=D.createFramebuffer(),N0=D.createFramebuffer();this.copyTextureToTexture=function(E,F,W=null,q=null,B=0,ct=null){ct===null&&(B!==0?(so("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=B,B=0):ct=0);let xt,It,Tt,Ht,Wt,Ot,oe,we,Fe,Re=E.isCompressedTexture?E.mipmaps[ct]:E.image;if(W!==null)xt=W.max.x-W.min.x,It=W.max.y-W.min.y,Tt=W.isBox3?W.max.z-W.min.z:1,Ht=W.min.x,Wt=W.min.y,Ot=W.isBox3?W.min.z:0;else{let Xi=Math.pow(2,-B);xt=Math.floor(Re.width*Xi),It=Math.floor(Re.height*Xi),E.isDataArrayTexture?Tt=Re.depth:E.isData3DTexture?Tt=Math.floor(Re.depth*Xi):Tt=1,Ht=0,Wt=0,Ot=0}q!==null?(oe=q.x,we=q.y,Fe=q.z):(oe=0,we=0,Fe=0);let Te=gt.convert(F.format),zt=gt.convert(F.type),De;F.isData3DTexture?(Gt.setTexture3D(F,0),De=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Gt.setTexture2DArray(F,0),De=D.TEXTURE_2D_ARRAY):(Gt.setTexture2D(F,0),De=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let de=D.getParameter(D.UNPACK_ROW_LENGTH),Di=D.getParameter(D.UNPACK_IMAGE_HEIGHT),kr=D.getParameter(D.UNPACK_SKIP_PIXELS),ki=D.getParameter(D.UNPACK_SKIP_ROWS),No=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Re.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Re.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ht),D.pixelStorei(D.UNPACK_SKIP_ROWS,Wt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ot);let ke=E.isDataArrayTexture||E.isData3DTexture,qi=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let Xi=mt.get(E),vi=mt.get(F),wi=mt.get(Xi.__renderTarget),ou=mt.get(vi.__renderTarget);at.bindFramebuffer(D.READ_FRAMEBUFFER,wi.__webglFramebuffer),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,ou.__webglFramebuffer);for(let qs=0;qs<Tt;qs++)ke&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,mt.get(E).__webglTexture,B,Ot+qs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,mt.get(F).__webglTexture,ct,Fe+qs)),D.blitFramebuffer(Ht,Wt,xt,It,oe,we,xt,It,D.DEPTH_BUFFER_BIT,D.NEAREST);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(B!==0||E.isRenderTargetTexture||mt.has(E)){let Xi=mt.get(E),vi=mt.get(F);at.bindFramebuffer(D.READ_FRAMEBUFFER,U0),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,N0);for(let wi=0;wi<Tt;wi++)ke?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Xi.__webglTexture,B,Ot+wi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xi.__webglTexture,B),qi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vi.__webglTexture,ct,Fe+wi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,vi.__webglTexture,ct),B!==0?D.blitFramebuffer(Ht,Wt,xt,It,oe,we,xt,It,D.COLOR_BUFFER_BIT,D.NEAREST):qi?D.copyTexSubImage3D(De,ct,oe,we,Fe+wi,Ht,Wt,xt,It):D.copyTexSubImage2D(De,ct,oe,we,Ht,Wt,xt,It);at.bindFramebuffer(D.READ_FRAMEBUFFER,null),at.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else qi?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(De,ct,oe,we,Fe,xt,It,Tt,Te,zt,Re.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(De,ct,oe,we,Fe,xt,It,Tt,Te,Re.data):D.texSubImage3D(De,ct,oe,we,Fe,xt,It,Tt,Te,zt,Re):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ct,oe,we,xt,It,Te,zt,Re.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ct,oe,we,Re.width,Re.height,Te,Re.data):D.texSubImage2D(D.TEXTURE_2D,ct,oe,we,xt,It,Te,zt,Re);D.pixelStorei(D.UNPACK_ROW_LENGTH,de),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Di),D.pixelStorei(D.UNPACK_SKIP_PIXELS,kr),D.pixelStorei(D.UNPACK_SKIP_ROWS,ki),D.pixelStorei(D.UNPACK_SKIP_IMAGES,No),ct===0&&F.generateMipmaps&&D.generateMipmap(De),at.unbindTexture()},this.initRenderTarget=function(E){mt.get(E).__webglFramebuffer===void 0&&Gt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Gt.setTextureCube(E,0):E.isData3DTexture?Gt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Gt.setTexture2DArray(E,0):Gt.setTexture2D(E,0),at.unbindTexture()},this.resetState=function(){T=0,A=0,I=null,at.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var kf=new Map;function ph(i){return Array.isArray(i)?i:(kf.has(i)||kf.set(i,new Jt(i).toArray()),kf.get(i))}function se(i,t,e){return i=ph(i),t=ph(t),[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e]}var Uf=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],ib=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Ea=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],rg=i=>Ea(i,1/(Math.hypot(...i)||1)),og=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],nb=[0,0],sb=[1,0],rb=[1,1],ob=[0,1],Vi=i=>Math.abs(1-i%8*.25),te=class{constructor(){this.p=[],this.c=[],this.tex=null}vertex(t,e,n){if(n){for(this.tex||(this.tex=[]);this.tex.length<this.p.length/3*2;)this.tex.push(0,0);this.tex.push(...n)}this.p.push(...t),this.c.push(...ph(e))}tri(t,e,n,s){let r=ph(s);this.p.push(...t,...e,...n),this.c.push(...r,...r,...r)}quad(t,e,n,s,r){this.tri(t,e,n,r),this.tri(n,s,t,r)}panel(t,e,n,s,r="#ffffff",o=nb,a=sb,l=rb,c=ob){this.vertex(t,r,o),this.vertex(e,r,a),this.vertex(n,r,l),this.vertex(n,r,l),this.vertex(s,r,c),this.vertex(t,r,o)}finish(t,e,n,s,r,o,a=0,l=1){let c=t==="paint"||t==="timber"?.51:.01,u=t==="timber"||t==="concrete"?.01:.51,h=u+.48*a,f=u+.48*l;this.panel(e,n,s,r,o,[c,h],[c+.48,h],[c+.48,f],[c,f])}band(t,e,n,s,r){this.panel(t,e,n,s,r,[.304,.04],[.99,.04],[.99,.19],[.304,.19])}box(t,e,n,s,r,o,a,l=0){let c=Math.cos(l),u=Math.sin(l),h=(A,I,M)=>[t+(c*A*s+u*M*o)*.5,e+I*r*.5,n+(c*M*o-u*A*s)*.5],f=h(-1,-1,1),d=h(1,-1,1),g=h(1,1,1),x=h(-1,1,1),p=h(-1,-1,-1),m=h(1,-1,-1),y=h(1,1,-1),_=h(-1,1,-1),v=typeof a=="object"&&a.top,S=v?a.front:a,T=v?a.side:a;this.quad(f,d,g,x,S),this.quad(m,p,_,y,S),this.quad(d,m,y,g,T),this.quad(p,f,x,_,T),this.quad(x,g,y,_,v?a.top:a),this.quad(p,m,d,f,T)}rings(t,e,n=12,s=Math.PI/n){let r;for(let o=0;o<t.length;o++){let[a,l,c=l,u=0,h=0]=t[o],f=[];for(let d=0;d<n;d++){let g=d*2*Math.PI/n+s;f.push([u+l*Math.sin(g),a,h+c*Math.cos(g)])}if(r)for(let d=0;d<n;d++){let g=(d+1)%n,x=typeof e=="function"?e(o-1,d):e;x&&this.quad(r[d],r[g],f[g],f[d],x)}if(o===0||o===t.length-1)for(let d=2;d<n;d++){let g=typeof e=="function"?e(o===0?0:o-1,d):e;g&&this.tri(f[0],f[o?d-1:d],f[o?d:d-1],g)}r=f}}ball(t,e,n,s,r,o,a,l=10,c=6){let u=[];for(let h=0;h<=c;h++){let f=(h/c-.5)*Math.PI;u.push([e+r*Math.sin(f),s*Math.cos(f),o*Math.cos(f),t,n])}this.rings(u,a,l)}pipe(t,e,n,s,r=6,o=n){let a=rg(ib(e,t)),l=rg(og(a,Math.abs(a[2])>.92?[1,0,0]:[0,0,1])),c=og(l,a),u,h;for(let f=0;f<=r;f++){let d=f*Math.PI*2/r,g=Uf(Ea(l,Math.cos(d)),Ea(c,Math.sin(d))),x=Uf(t,Ea(g,n)),p=Uf(e,Ea(g,o)),m=typeof s=="function"?s(f,g):s;f&&(this.quad(u,x,p,h,m),this.tri(t,x,u,m),this.tri(e,h,p,m)),u=x,h=p}}geometry(t=!1){let e=new Pi;if(e.setAttribute("position",new ui(this.p,3)),e.setAttribute("color",new ui(this.c,3)),this.tex){for(;this.tex.length<this.p.length/3*2;)this.tex.push(0,0);e.setAttribute("uv",new ui(this.tex,2))}if(t){e.computeVertexNormals();let n=new Map,s=e.attributes.normal,r=s.array.slice();for(let o=0;o<this.p.length;o+=3){let a=this.p.slice(o,o+3).map(l=>Math.round(l*1e5)).join(",");n.has(a)||n.set(a,[]),n.get(a).push(o)}for(let o of n.values())for(let a of o){let l=0,c=0,u=0;for(let f of o)r[a]*r[f]+r[a+1]*r[f+1]+r[a+2]*r[f+2]<.48||(l+=r[f],c+=r[f+1],u+=r[f+2]);let h=Math.sqrt(l*l+c*c+u*u)||1;s.setXYZ(a/3,l/h,c/h,u/h)}}return e.computeBoundingSphere(),e}mesh(t,e){let n=new Ee(this.geometry(!t.isMeshBasicMaterial),t);return e&&e.add(n),n}};function bi(i,t=0,e=0,n=0){let s=new oi;return i.add(s),s.position.set(t,e,n),s}function Ke(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new ha(n);return s.colorSpace=We,s}function Qe(i,t,e){i.beginPath();for(let n=0;n<e.length;n+=2)i.lineTo(e[n],e[n+1]);i.closePath(),i.fillStyle=t,i.fill()}var Is=new U,ab=(i,t)=>t,vo=class{constructor(t){this.root=t?bi(t):new oi,this.mount={side:new U,up:new U,back:new U,work:new U,axes:new pe},this.slope=bi(this.root),this.roll=bi(this.slope),this.center=bi(this.roll,0,.84),this.spin=bi(this.center),this.frame=bi(this.spin,0,-.84),this.deck=bi(this.frame),this.rig=bi(this.frame),this.body=bi(this.rig),this.head=bi(this.body,0,.556,.02),this.head.scale.set(.82,.86,.84),this.limbs=[-1,1].map(e=>({s:e,hip:new U,knee:new U,ankle:new U,boot:bi(this.rig),shoulder:new U,elbow:new U,wrist:new U})),this.slide=this.tilt=this.lean=this.rise=0}onTrack(t){let{side:e,up:n,back:s,work:r,axes:o}=this.mount,{lo:a,t:l}=Ur(t.rail,t.grind.distance),c=t.rail.path[a],u=t.rail.path[a+1];e.fromArray(c.side).lerp(r.fromArray(u.side),l).normalize(),n.fromArray(c.up).lerp(r.fromArray(u.up),l),s.crossVectors(e,n).normalize(),n.crossVectors(s,e),this.root.quaternion.setFromRotationMatrix(o.makeBasis(e,n,s)),this.root.position.set(t.x,t.course.slope(t.s)+t.h,-t.s).addScaledVector(n,.056)}update(t,e){let n=e>=2?ab:Vt,s=t.course,r=t.air,o=t.grind,a=t.pipe,l=Math.atan((s.center(t.s+1)-s.center(t.s-1))/2),c=(s.slope(t.s+1)-s.slope(t.s-1))*.5,u=t.rail&&!a&&!t.rail.stunt?(Ei(t.rail,t.s+.16)-Ei(t.rail,t.s-.16))/.32:t.along||0,h=r?.landingCross??t.across??0,f=r?.landingGrade??c+u,d=f*Math.cos(l),g=(h/Math.cos(l)-f*Math.sin(l))/Math.hypot(1,d),x=r&&!a?kt(O((r.remaining??1)/.28,0,1)):0,p=t.rail?.bridge?o.pitch:a?Math.atan(c)+(r?Math.cos(a.angle)*O(t.vh*.013,-.1,.39):0):Qt(Math.atan(d),O(t.vh*.023,-.24,.32),x);this.slide=n(this.slide,t.rail?1:0,19,e),this.rise=n(this.rise,r?a?1:x:0,14,e),this.tilt=n(this.tilt,p,22,e),this.lean=a?a.angle-.045*t.turn*Math.cos(a.angle):n(this.lean,Qt(O(Math.atan(g),-.98,.98),t.turn*.09,x),22,e);let m=Math.sin(t.time*5.3),y=a?t.turn:t.edge??t.turn,_=Math.abs(y),v=(1-this.rise)*(1-this.slide),S=y*v,T=t.balance?.angle||0,A=Math.min(1,Math.abs(T)*1.7),I=o?.yaw?O(o.yaw,-.68,.68):T,M=Hd(r||o),b=M?.id,R=M?.weight||0,C=M?.theta||0,L=b&&b!=="barrel"?R:0,N=(r?.gripPose||o?.gripPose||0)*(1-L),G=o?.press||(r?.entryPress||0)*Math.exp(-13*(r?.t||0)),H=a?a.crouch:t.ramp?(t.ramp.pop?.38:.14)*(t.ramp.ready?.64:1):0,Z=r?Math.max(0,1-(r.t-r.kickTime)*2.8):0,V=b==="hand"||b==="super"||b==="rocket",et=Number.isFinite(t.squat)?t.squat:0,nt=O(.13+t.tuck*.41+_*.21+.42*this.rise+.37*N+.85*et+.3*A+H+Math.abs(G)*.22+Z*.18-(V?.49:.11)*R,0,1),yt=r?.edge||0,Ut=this.slide,Yt=t.yaw??t.turn*.72,$t=.22*(1-Math.min(1,Math.abs(Yt)*1.65))*(1-A),Rt=2.01-t.turn*.97+.085*Math.sin(t.time*1.6),X=(a?1.78-t.turn*1.29-(t.yaw||0):Qt(Math.PI/2+$t-Yt,Rt,this.rise))+t.brake*.78,J=a?.angle||0;if(this.root.position.set(s.center(t.s)+t.x-.066*Math.sin(J),s.slope(t.s)+t.h+.056*Math.cos(J),-t.s),t.rail?.stunt)this.onTrack(t),this.slope.rotation.x=this.roll.rotation.z=0;else{let Lt=-(r?.line===void 0?l:Qt(l,Math.atan(r.line),x))+(o?.yaw||(r?.railYaw?r.railYaw*Math.exp(-10*r.t):0));this.root.rotation.set(0,Lt,0),this.slope.rotation.x=this.tilt,this.roll.rotation.z=this.lean}let dt=b==="barrel"?C:b==="vortex"?C*2:0,Ft=r?.spin.duration&&r?.flip.duration?Math.sin(r.flip.angle*.5)*.53:0;this.center.rotation.set((r?.flip.angle||0)+yt*.38+(b==="vortex"?.82*R:0),0,N*.34*(1-Ut)+this.rise*.13*Math.sin((r?.t||0)*4)+dt+Ft,"ZXY");let St=a?0:S*.49*(1-.42*(t.skid||0));this.frame.rotation.set(St,0,G*.45),this.frame.position.set(G*.26,-.84+Math.abs(Math.sin(G*.45))*.65+.14*Math.abs(Math.sin(St)),0),this.spin.rotation.y=Qt(X,Math.PI-.08,t.rail?.loop?Ut*.21:Ut)+(r?.spin.angle||o?.spin.angle||0)+this.rise*(.35+N*.31)+yt*.84+(b==="vortex"?C:0);let{rig:Dt,deck:ne}=this;ne.position.set(0,0,0),ne.rotation.set(0,0,0,"YXZ"),Dt.position.set(0,0,0),Dt.rotation.set(0,0,0,"ZXY");let D=0;if(b==="barrel")this.spin.rotation.y+=.42*R;else if(b==="kick")ne.position.y=-.32*R,ne.rotation.x=C*2,ne.rotation.z=.19*R,Dt.position.y=.19*R;else if(b==="heli")ne.position.y=-.31*R,ne.rotation.y=C*3,Dt.position.y=.21*R;else if(b==="orbit")ne.position.set(Math.sin(C)*1.17*R,(.63+.23*Math.sin(C*2))*R,Math.cos(C)*1.19*R),ne.rotation.set(C*2,C,.59*Math.sin(C),"YXZ"),Dt.position.y=.17*R;else if(b==="super")Dt.rotation.z=-1.49*R,Dt.position.set(-1.08*R,1.11*R,0),ne.position.set(.99*R,.54*R,.1*R),ne.rotation.z=.1*R;else if(b==="hand"){let at=M.t,Lt=kt(O(Math.min(at,1-at)*3.13,0,1)),mt=at<.5?Lt*Math.PI:Ue-Lt*Math.PI;Dt.rotation.z=mt,Dt.position.set(.924*Math.sin(mt),.924*(1-Math.cos(mt))+.25*Math.sin(mt)**2,0),D=Lt}else b==="rocket"?(Dt.position.set(-.26*R,.21*R,0),Dt.rotation.z=.15*R,ne.position.set(.59*R,.76*R,.15*R),ne.rotation.z=1.51*R):b==="vortex"&&(ne.position.y=-.26*R,ne.rotation.y=-C*2,ne.rotation.x=C*2,Dt.position.y=.18*R);let jt=.88-.31*nt+.009*m,Nt=-.075-.115*nt+t.turn*.046,Pt=-.012-S*.079-t.brake*.09;this.body.position.set(Pt,jt,Nt),this.body.rotation.set(.24+.46*nt+t.turn*.073-.28*D,.53-.22*N-.46*D+S*.13,-.09-S*.16+I*.18,"YXZ"),this.head.rotation.set(-.19-.34*nt,.74-t.turn*.29+I*.34,.04-t.turn*.075,"YXZ"),this.body.updateMatrix();for(let at of this.limbs){let Lt=at.s;at.ankle.set(Lt*.324,.203,-.023),at.boot.position.copy(at.ankle),at.boot.quaternion.identity(),at.hip.set(Pt+.138*Lt,jt-.015,Nt-.061*Lt),at.knee.set(.292*Lt+Pt*.44,jt*.45+.164,.114+.168*nt-.09*Lt);let mt=r?.grip==="Melon"||r?.grip==="Stalefish",Gt=r?.grip==="Tail grab"||r?.grip==="Nose grab",ve=(r?.grip==="Tail grab"||r?.grip==="Melon"?-1:1)===Lt?N:0,_e=.154*Ut+.14*this.rise+.13*A;at.shoulder.set(.216*Lt,.377,0).applyMatrix4(this.body.matrix),at.wrist.set(Qt(Lt*(.59+_e-t.tuck*.28)-.15*t.tuck-.105*_,(Gt?.8:.06)*Lt,ve),Qt(jt+.017+.069*m*Lt+.14*t.turn*Lt+_e*1.93+I*Lt*.21+(Lt<0?.21*N:0)-.09*t.tuck,.08,ve),Qt(Lt<0?.087:.25,mt?-.174:.185,ve)),D&&at.wrist.lerp(Is.set(.31*Lt,1.672,0),D),b==="super"&&Lt===1&&at.wrist.lerp(Is.set(.6,1.78,.16),R),b==="rocket"&&Lt===1&&at.wrist.lerp(Is.set(.723,1.19,.16),R),Is.subVectors(at.wrist,at.shoulder);let P=Is.length();Is.normalize(),at.elbow.set(Lt*(.47+.27*ve),-.61+t.tuck*.34+D,.42*ve-.72),at.elbow.addScaledVector(Is,-Is.dot(at.elbow)).normalize();let w=Math.sqrt(Math.max(4e-4,.342**2-(P*.5)**2));at.elbow.multiplyScalar(w).addScaledVector(at.shoulder,.49).addScaledVector(at.wrist,.51)}}};var Aa=.073,Mi=U,lb=new Mi(0,1,0),mh=new Mi,vr=new Mi,_r=new Mi,yr=new Mi,Pn=new Mi,cb=new Pe,hb=new Pe,Nf=[];for(let i of[-1,1])for(let t of[-1,1])Nf.push(new Mi(.9*i,.05,.108*t),new Mi(.735*i,-.052,.15*t),new Mi(.33*i,.076,.122*t));for(let i of[-1,1])Nf.push(new Mi(i*.29,.26,-.14));function ag(i,t,e,n,s,r){let{course:o,s:a}=i,l=e.add(Pn.set(0,Aa,0).applyQuaternion(t.deck)).applyQuaternion(t.surface);l.add(Pn.set(o.center(a)+i.x,o.slope(a)+i.h,-a));let c=t.surface.clone().multiply(t.deck);i.air?.special&&(r.deck.localToWorld(l.set(0,Aa,0)),r.deck.getWorldQuaternion(c));let u=i.pipe&&t.bank?-Math.sign(t.bank):t.side,h=i.air?.approach?.rail,f=u*((h?5.8:3.05)+1.25*t.severity)+O(s*.63,-5,5),d=(h?3.65:7.6)+2*t.severity,g=new Mi(f,d,-(n*.94+(h?4:1.5))).applyQuaternion(t.surface);g.y+=4*Math.abs(Math.sin(t.bank));let x=new Mi(-7.6,u*5.4,u*8.8).multiplyScalar(.72+.45*t.severity).applyQuaternion(t.surface);return{position:l,orientation:c,velocity:g,omega:x,contacts:[]}}function Qn(i,t,e,n){let s=-n;if(i.inGap?.(s))return-1/0;let r=e-i.center(s),o=i.bank(r,s);for(let a=t;a<i.objects.length;a++){let l=i.objects[a];if(l.s-s>33)break;l.type==="ramp"&&s<=l.s&&s>=l.s-l.len&&Math.abs(r-l.x)<=l.w*.5+bn&&(o=Math.max(o,ni(l,s,r)))}return o+i.slope(s)}function ub(i,t){let{position:e,orientation:n,omega:s,velocity:r}=t,{course:o,first:a}=i,l=0;for(let x of Nf){Pn.copy(x).applyQuaternion(n),vr.addVectors(e,Pn);let p=Qn(o,a,vr.x,vr.z)-vr.y;p>l&&(l=p,mh.copy(Pn))}if(!l)return 0;vr.addVectors(e,mh);let{x:c,z:u}=vr,h=Qn(o,a,c-.1,u)-Qn(o,a,c+.1,u),f=Qn(o,a,c,u-.1)-Qn(o,a,c,u+.1);_r.set(Number.isFinite(h)?h:0,.2,Number.isFinite(f)?f:0).normalize(),e.addScaledVector(_r,l*_r.y);let d=-Pn.crossVectors(s,mh).add(r).dot(_r);if(d<=0)return 0;Pn.crossVectors(mh,_r),yr.copy(Pn).applyQuaternion(hb.copy(n).invert()),yr.set(yr.x*72,yr.y*3.42,yr.z*3.34).applyQuaternion(n);let g=d*(d>1.8?1.46:1)/(1+Pn.dot(yr));return r.addScaledVector(_r,g),s.addScaledVector(yr,g),d}function lg(i,t,e,n){let s={...t,position:t.position.clone(),orientation:t.orientation.clone(),velocity:t.velocity.clone(),omega:t.omega.clone()},{position:r,orientation:o,velocity:a,omega:l}=s;a.multiplyScalar(Math.exp(-n*.35)),a.y-=ie*n,r.addScaledVector(a,n),l.multiplyScalar(Math.exp(-n*.26));let c=l.length();c&&o.premultiply(cb.setFromAxisAngle(Pn.copy(l).divideScalar(c),c*n)).normalize();let u=ub(i,s);return u>0&&(u>3&&e-(t.contacts.at(-1)?.time||0)>.17&&(s.contacts=[...t.contacts,{time:e,position:vr.clone(),power:O(u/15,.24,.88),surface:new Pe().setFromUnitVectors(lb,_r),board:!0}]),a.multiplyScalar(Math.exp(-n*1.2-Math.min(.26,u*.022))),l.multiplyScalar(Math.exp(-n*4-Math.min(.31,u*.033)))),s}function cg(i,t,e,n,s){let r=e.localToWorld(new Mi(0,Aa,0)),o=e.getWorldQuaternion(new Pe),a=O(r.distanceTo(i.position)*.11,.46,1.3);return r.lerp(i.position,n),r.y+=a*4*n*(1-n),o.slerp(t.orientation,s*s),{position:r,orientation:o,velocity:new Mi,omega:new Mi,contacts:i.contacts}}var ti=U,ze=[],Ia=[];function li(i,t){return ze.push(i),Ia.push(t),ze.length-1}var Tr=[li(9,.15),li(9,.15)],xh=[li(7,.145),li(7,.145)],bo=li(6,.211),mn=li(5,.19),yh=[li(1.9,.101),li(1.9,.101)],La=[li(1.1,.107),li(1.1,.107)],ts=[li(5.7,.136),li(5.7,.136)],Gi=[li(3.2,.102),li(3.2,.102)],vh=[li(1,.085),li(1,.085)],br=[li(.8,.056),li(.8,.056)],fg=ze.reduce((i,t)=>i+t,0),_h=vh[0],gh=ze.slice(0,_h).reduce((i,t)=>i+t,0),Hf=Ia.slice(0,_h);for(let i of Gi)Hf[i]=.158;var hg=()=>ze.map(()=>new ti),Er=new ti,Mo=new ti,In=new ti,_o=new ti,zf=new Pe,Ff=new Pe,fb=new zi;function dg(i,t){let e=t.map(c=>new ti(...c)),n=i.reduce((c,u)=>c+ze[u],0),s=new ti;i.forEach((c,u)=>s.addScaledVector(e[u],ze[c]/n));let r=new qt().set(0,0,0,0,0,0,0,0,0),o=e.map(c=>c.sub(s)),a=o.map(()=>new ti);o.forEach(({x:c,y:u,z:h},f)=>{let d=ze[i[f]],g=new qt().set(u*u+h*h,-c*u,-c*h,-c*u,c*c+h*h,-u*h,-c*h,-u*h,c*c+u*u);for(let x=0;x<9;x++)r.elements[x]+=d*g.elements[x]}),r.invert();function l(c,u){u.set(0,0,0);for(let h=0;h<i.length;h++)u.addScaledVector(c[i[h]],ze[i[h]]/n);return u}return{put(c,u,h){for(let f=0;f<i.length;f++)c[i[f]].copy(o[f]).add(s).applyQuaternion(u).add(h)},position(c,u,h){return l(c,h).sub(Er.copy(s).applyQuaternion(u))},project(c,u){l(c,In),_o.set(0,0,0);for(let h=0;h<i.length;h++){let f=i[h],d=a[h].copy(o[h]).applyQuaternion(u);Mo.subVectors(c[f],In),_o.addScaledVector(Er.crossVectors(d,Mo),ze[f])}zf.copy(u).conjugate(),_o.applyQuaternion(zf).applyMatrix3(r).applyQuaternion(u),Ff.set(_o.x*.5,_o.y*.5,_o.z*.5,1).normalize(),u.premultiply(Ff).normalize();for(let h=0;h<i.length;h++)c[i[h]].copy(a[h]).applyQuaternion(Ff).add(In)}}}var bh=dg([...Tr,...xh,bo],[[-.149,-.015,0],[.149,-.015,0],[-.216,.377,0],[.216,.377,0],[0,.197,0]]),Da=dg([...Gi,...vh,...br],[[-.324,.203,-.023],[.324,.203,-.023],[-.842,.123,0],[.842,.123,0],[0,.064,-.14],[0,.064,.14]]),Vf=[],Ln=[],Mr=[];function xe(i,t,e,n=e,s=Vf){s.push({a:i,b:t,lo:e,hi:n,share:ze[t]/(ze[i]+ze[t])})}for(let i=0;i<2;i++){let t=Tr[i],e=xh[i],n=ts[i],s=Gi[i],r=yh[i],o=La[i];xe(t,s,.345,.776),xe(e,o,.205,.681),xe(t,mn,.656,.739),xe(e,mn,.341,.428),xe(n,vh[i],.542,.786,Ln),xe(n,br[0],.536,.808,Ln),xe(n,br[1],.406,.666,Ln),xe(t,br[0],.4,1.04,Ln),xe(t,br[1],.4,1.04,Ln),xe(n,Gi[1-i],.61,.93,Ln),xe(n,Gi[1-i],.275,1.13,Mr),xe(s,bo,.37,1.08,Mr),xe(s,mn,.39,1.55,Mr),xe(s,Tr[1-i],.35,1,Mr),xe(n,bo,.352,.635),xe(n,mn,.39,1.17),xe(r,bo,.29,.64),xe(r,t,.245,.75),xe(o,bo,.302,1),xe(o,mn,.296,1.14),xe(o,t,.245,1.08),xe(o,n,.235,1.47),xe(t,n,.404),xe(n,s,.388),xe(e,r,.342),xe(r,o,.342)}xe(ts[0],ts[1],.326,.776);xe(bo,mn,.445,.54);xe(mn,br[1],.48,1.68,Ln);xe(mn,br[0],.48,1.68,Ln);xe(Gi[0],Gi[1],.32,1.24,Mr);Ln.push(...Vf);Mr.push(...Vf);var Ra=new ti;function pg(i){let t=i.p,e=i.loose?Mr:Ln;if(i.loose){Ra.set(0,0,1).applyQuaternion(i.body);for(let n=0;n<2;n++){let s=t[ts[n]],r=t[Gi[n]],o=t[Tr[n]],a=Er.addVectors(o,r).multiplyScalar(.5).sub(s).dot(Ra),l=Math.max(0,a+.015)*.21;s.addScaledVector(Ra,l),o.addScaledVector(Ra,-l*.5*ze[ts[n]]/ze[Tr[n]]),r.addScaledVector(Ra,-l*.5*ze[ts[n]]/ze[Gi[n]])}}for(let n=0;n<e.length;n++){let{a:s,b:r,lo:o,hi:a,share:l}=e[n],c=Mo.subVectors(t[r],t[s]),u=c.length();if(!u||u>=o&&u<=a)continue;let h=1-(u<o?o:a)/u;t[s].addScaledVector(c,h*l),t[r].addScaledVector(c,h*(l-1))}bh.project(t,i.body),i.loose?i.deck.multiplyQuaternions(i.body,i.rigOffset):Da.project(t,i.deck)}function mg(i,t,e=0){let{course:n,x:s,s:r,pipe:o}=i,a=o?0:Math.atan((n.center(r+1)-n.center(r-1))*.5),l=o?i.h:n.bank(s,r),c=i.gradeAt(r),u=o?o.angle:Math.atan((n.bank(s+.13,r)-n.bank(s-.13,r))/.26);if(!o)for(let d=i.first;d<n.objects.length;d++){let g=n.objects[d];if(g.s-r>36)break;if(g.type!=="ramp"||r>g.s||g.s-r>g.len||Math.abs(s-g.x)>g.w*.5+bn)continue;let x=ni(g,r,s);x<=l||(c+=(x-ni(g,r-.12,s))/.12,u=Math.atan((ni(g,r,s+.12)-ni(g,r,s-.12))/.24),l=x)}let h=Math.atan(c),f=e&&!o?4*e:1/0;return t.bank=O(u,(t.bank||0)-f,(t.bank||0)+f),t.pitch=O(h,(t.pitch||0)-f,(t.pitch||0)+f),t.surface.setFromEuler(fb.set(t.pitch,-a,t.bank,"YXZ")),l}var Sr;function db(i,t){let e=Sr??(Sr=new vo);e.update(i,2),e.root.updateMatrixWorld(!0);let n=new ti(i.course.center(i.s)+i.x,i.course.slope(i.s)+i.h,-i.s),s=t.surface.clone().conjugate(),r=(l,c)=>l.applyMatrix4(c.matrixWorld).sub(n).applyQuaternion(s);e.rig.getWorldQuaternion(t.deck).premultiply(s),e.body.getWorldQuaternion(t.body).premultiply(s),Da.put(t.p,t.deck,r(new ti,e.rig)),bh.put(t.p,t.body,r(new ti,e.body)),r(t.p[mn].set(0,.155,.024),e.head),e.limbs.forEach((l,c)=>{r(t.p[yh[c]].copy(l.elbow),e.rig),r(t.p[La[c]].copy(l.wrist),e.rig),r(t.p[ts[c]].copy(l.knee),e.rig)});for(let l=0;l<12;l++)pg(t);let o=-1/0,a=0;for(let l=0;l<ze.length;l++){let c=Ia[l]-t.p[l].y;c>o&&(o=c,a=l)}for(let l of t.p)l.y+=o;return a}function wr(i,t){t.set(0,0,0);let e=i.length===_h?gh:fg;for(let n=0;n<i.length;n++)t.addScaledVector(i[n],ze[n]/e);return t}function ug(i){let t=0;for(let e=0;e<i.length;e++)t+=ze[e]*i[e].lengthSq();return t}function gg(i,t,e,n,s=!1){let r=t.p[e].clone();return r.y=-t.clearance,r.applyQuaternion(t.surface),r.add(Er.set(i.course.center(i.s)+i.x,i.course.slope(i.s)+i.h,-i.s)),{time:t.age,position:r,surface:t.surface,power:n,board:!t.loose&&e>=Gi[0],rail:s}}function xg(i,t,e=0){let n=i.air,s=i.pipe,r=n?.approach?.rail,o=n?.normal??Math.max(0,-i.vh),a=i.speed,l=n?.flip.duration?n.flip.sign:0,c=n?.spin.duration?n.spin.sign:0,u=Math.sign(t?i.x-t.x:r?-r.dir:e||i.vx||i.turn||n?.spin.sign||1)||1,h=l?.12+.13*(1-Math.cos(n.flip.angle)):c?.06+.12*Math.sin(n.spin.angle)**2:n?.special?.17:0,f=O(.016*(a-8)+.023*(o-4)+.098*(n?.edge||0)+h+(t?.31:r?.15:.39*Math.abs(Math.sin(e))),.08,1),d=Ud+f*2.04,g=Math.abs(i.x)>10?-Math.sign(i.x):u,x={p:hg(),v:hg(),body:new Pe,deck:new Pe,surface:new Pe,cameraSide:g,severity:f,side:u,duration:d,age:0,distance:0,bounces:0,clearance:0},p=mg(i,x);s||(i.h=Math.max(p,i.h),x.clearance=i.h-p);let m=db(i,x);x.contacts=[gg(i,x,m,.55+.45*f,!!r)];let y=s&&!r,_=t?O((i.x-t.x)*3,-4,4)+u*.74:i.vx*.72+u*.72,v=y?-Math.sign(s.angle)*O(o*.63,6,18):r?-r.dir*5.5:O(_,-7,7),S=Math.max(6,a*(t?.38:.79));if(f+.018*Math.max(0,a-25)>=.67){let R=Da.position(x.p,x.deck,new ti);x.loose=ag(i,x,R,S,v,Sr),x.contacts[0].detached=!0,x.rigOffset=x.body.clone().invert().multiply(x.deck),x.p.length=x.v.length=_h}x.impacts=x.contacts,x.entrySpeed=Math.hypot(S,v);let T=1.12+4.68*f,A=n?.flip.count&&n.edge?n.flip.sign:0,I=(l||A||(e?-u:-1))*(5.35+f*7.3),M=(y?Math.sign(s.angle):u)*(2.15+f*4.3),b=new ti(I,(c||u)*(c?5.4:1.6+f*2.2),M);x.centroid=wr(x.p,new ti),x.loose&&b.multiplyScalar(1.16);for(let R=0;R<x.p.length;R++){let C=x.v[R].crossVectors(b,Mo.subVectors(x.p[R],x.centroid));C.x+=v,C.y+=T,C.z-=S}for(let R=0;R<2;R++){let C=R?1:-1;x.v[La[R]].addScaledVector(Er.set(C*2.8,1.65-C*u,u*2.5),.55+f),x.loose&&x.v[Gi[R]].add(Er.set(C*3.3,1.2+C*u*2.1,C*u*3.4).applyQuaternion(x.deck))}return i.fall=x,i.crash=d,i.speed=S,i.vx=y?0:v,i.vh=0,x}function pb(i,t,e,n){let{p:s,v:r}=t,o=t.loose?Hf:Ia,a=ug(r),l=-1,c=0;for(let x=0;x<8;x++){for(let p=0;p<s.length;p++){let m=s[p],y=o[p]-m.y-t.clearance;if(y<=0)continue;let _=-r[p].y;_>c&&(c=_,l=p),m.y+=y;let v=e.p[p].x-m.x,S=e.p[p].z-m.z,T=Math.min(1,y*(p>=vh[0]?.68:.29)/Math.max(1e-5,Math.sqrt(v*v+S*S)));m.x+=v*T,m.z+=S*T}pg(t)}let u=-wr(r,In).y,h=0;for(let x=0;x<s.length;x++)h=Math.max(h,o[x]-s[x].y-t.clearance),r[x].subVectors(s[x],e.p[x]).multiplyScalar(1/n);if(h>0)for(let x of s)x.y+=h;let f=t.contacts.at(-1).time,d=l>=0&&c>2.55&&t.age-f>=.125;if(t.grounded=l>=0&&!t.clearance,l>=0){let x=O((c-1)*.086,.18,1),p=wr(r,In).y,m=d&&u>1?u*(.26+.23*t.severity)+.47*x:p,y=Math.max(-u,Math.min(4.3,1.22+.58*Math.max(0,u))),_=Math.min(y,Math.max(m,p))-p;for(let v of r)v.y+=_;d&&(t.contacts=[...e.contacts,gg(i,t,l,x)],t.bounces++)}let g=ug(r);if(g>a){wr(r,In);let x=(t.loose?gh:fg)*In.lengthSq(),p=Math.sqrt(Math.max(0,a-x)/Math.max(1e-6,g-x));for(let m of r)m.sub(In).multiplyScalar(p).add(In)}}function mb(i,t,e){let n=i.pipe;if(n.skidFrom!=null){n.slideToWall(i);return}let s=n.direction,r=t*s;n.q+=t*e,n.speed=r;let{x:o,h:a,angle:l}=Ti(n.q);n.angle=l,n.energy=r*r/(2*ie)+a-Bt.radius,i.x=o+n.offset,i.h=a,i.vx=s*r*Math.cos(l),i.vh=s*r*Math.sin(l)}var Bf=new ti,Ca=new ti,Of=new ti;function gb(i,t,e,n){if(!i.loose||!n||e<1)return;Bf.set(t.z/e,0,-t.x/e),wr(i.p,Of);let s=0,r=0;for(let u=0;u<i.p.length;u++)Ca.crossVectors(Bf,Mo.subVectors(i.p[u],Of)),s+=ze[u]*Ca.lengthSq(),r+=ze[u]*Ca.dot(i.v[u]);let o=r/s,a=(.4+.32*i.severity)*gh*n/s,l=Math.sqrt(o*o+gh*n*(2*e-n)/s),c=Math.min(a,Math.min(l,12,e*1.36)-o);if(!(c<=0))for(let u=0;u<i.p.length;u++)Ca.crossVectors(Bf,Mo.subVectors(i.p[u],Of)),i.v[u].addScaledVector(Ca,c)}function xb(i,t,e){let n=i.fall,s=wr(t.v,In),r=Math.hypot(s.x,s.z),o=t.grounded?Math.max(0,Math.cos(t.bank)):0,a=o*(5.4+.11*r),l=r?Math.max(0,1-a*e/r):0;gb(t,s,r,r*(1-l));let c=s.x*l,u=O(-s.z*l,0,32);if(i.pipe&&i.pipe.skidFrom==null){let y=i.pipe.direction,_=(i.pipe.ending?-1.1:Bt.flat)-i.pipe.q*y;c=y*O(c*y,0,Math.max(0,_/e))}if(!i.pipe&&i.course.megaPark)for(let y of i.course.gaps)y.s>=i.s&&(u=Math.min(u,Math.sqrt(18*Math.max(0,y.s-i.s-.55))));let h=o*(1+12/(1+r*r*.12)),f=Math.exp(-e*(.23+h)),d=u*e,g=c*e;for(let y=0;y<t.p.length;y++){let _=t.p[y],v=t.v[y];_.x-=s.x*e,_.z-=s.z*e,v.x=(v.x-s.x)*f+c,v.y=(v.y-s.y)*f+s.y,v.z=(v.z-s.z)*f-u,v.clampLength(0,46)}let x=i.x,p=i.h;if(i.speed=u,i.s+=d,i.pipe)mb(i,c,e);else{let y=i.x+g*Math.cos(t.bank);if(i.x=O(y,-i.course.half+.05,i.course.half-.05),Math.abs(y)>i.course.half-.05)for(let _ of t.v)_.x-=c*1.25;i.vx=(i.x-x)/e}let m=mg(i,t,e);if(!i.pipe){if(n.clearance>0){let y=0,_=t.loose?Hf:Ia;for(let v=0;v<t.p.length;v++)y=Math.max(y,_[v]-t.p[v].y);i.h-=y;for(let v of t.p)v.y+=y}t.clearance=i.h-m>(n.clearance?.08:.18)?i.h-m:0,i.h=m+t.clearance}t.distance=n.distance+Math.hypot(i.x-x,i.h-p,d),t.centroid=wr(t.p,new ti)}var Pa=.55;function yb(i,t,e){let n=(.55*e)**2,s=t.grounded&&!t.clearance&&i.pipe?.skidFrom==null&&i.speed<.18&&Math.hypot(i.vx,i.vh)<.18&&t.p.every((r,o)=>r.distanceToSquared(i.fall.p[o])<n);if(t.quiet=s?(t.quiet||0)+e:0,t.quiet>=.1){t.stoppedAt=t.age,t.duration=t.age+Pa+.24+.17*t.severity;for(let r of t.v)r.set(0,0,0);i.speed=i.vx=i.vh=0,i.pipe&&(i.pipe.speed=0)}else t.duration=Math.max(t.duration,t.age+Pa+.42)}function vb(i,t){let e=i.fall;if(!e.stoppedAt||i.crash>=Pa||!i.crash)return;let n=kt(i.crash/Pa),s=n/(t.recovery?.weight??1);Sr.update(i,2);let r=Sr.rig.getWorldQuaternion(new Pe).premultiply(zf.copy(e.surface).invert()),o=(t.recovery?.deck||e.deck).clone().slerp(r,1-s),a=t.recovery?.body.clone()||e.deck.clone().invert().multiply(e.body);if(a.slerp(Sr.body.quaternion,1-s),e.recovery={weight:n,deck:o,body:a},e.loose){let l=t.recovery?.from||t.loose;e.recovery.from=l,e.loose=cg(l,t.loose,Sr.deck,n,s)}}function _b(i,t,e){let n={...t,age:t.age+e,p:t.p.map(l=>l.clone()),v:t.v.map(l=>l.clone()),deck:t.deck.clone(),body:t.body.clone(),surface:t.surface.clone()},s=ie*Math.cos(n.pitch),r=i.pipe&&Math.abs(n.bank)>.001&&i.pipe.skidFrom==null?i.pipe.speed**2/Bt.radius:0,o=Er.set(-s*Math.sin(n.bank),-s*Math.cos(n.bank)-r,ie*Math.sin(n.pitch)),a=Math.exp(-.36*e);for(let l=0;l<n.p.length;l++)n.v[l].multiplyScalar(a).addScaledVector(o,e),n.p[l].addScaledVector(n.v[l],e);return pb(i,n,t,e),xb(i,n,e),yb(i,n,e),n}function yg(i,t){let e=i.fall,n=e.stoppedAt?{...e,age:e.age+t}:_b(i,e,t);i.fall=n,i.crash=Math.max(0,n.duration-n.age),e.loose&&i.crash>=Pa&&(n.loose=lg(i,e.loose,n.age,t)),i.shield=Math.max(i.shield,i.crash+.75),i.turn=Vt(i.turn,0,6,t),i.squat=.78*kt(O((.62-i.crash)/.32,0,1)),i.rebound=0,vb(i,e),n.bounces>e.bounces&&(n.impacts=n.loose?[...n.impacts,n.contacts.at(-1)]:n.contacts),n.loose&&n.loose.contacts!==e.loose.contacts&&(n.impacts=[...n.impacts,n.loose.contacts.at(-1)]);for(let s=e.impacts.length;s<n.impacts.length;s++)i.emit("tumble",n.impacts[s]);i.crash||(i.fall=null,i.vh=i.pipe?i.vh:0,i.impact=.19)}var vg=5.8,Gf=6,_g=8,So=class{constructor(t,e=()=>{},n="chill"){this.course=t,this.difficulty=Vn.includes(n)?n:"chill",this.pipe=t.pipe?new zr(t):null,this.flow=t.city?pp():null,this.emit=e,this.time=0,this.x=this.s=this.h=this.vx=this.vh=0,this.speed=this.boardSpeed=11,this.steer=this.tuck=this.brake=this.turn=this.pump=0,this.tour=0,fs(this),this.squat=0,this.rebound=0,this.air=this.grind=this.rail=this.ramp=null,this.crash=this.shield=this.impact=this.boost=0,this.fall=null,this.balance=null,this.fallReason="",this.energy=this.rush=this.combo=this.chain=this.score=0,this.stats={best:0,jumps:0,tricks:0,spins:0,flips:0,grabs:0,airTime:0,rails:0,railTricks:0,rings:0,bolts:0,crashes:0,saves:0,perfectLandings:0,specials:0,rushes:0,bestName:"",bestMove:0,bestList:[],combo:0,boosts:0,topSpeed:0},this.parkStats=t.megaPark?{loops:0,spirals:0,gold:0,gaps:0,perfect:0}:null,this.finished=!1,this.tail=0,this.taps=Object.fromEntries(["jump",...Zs].map(s=>[s,0])),this.collected=new Set,this.first=0,this.bankLock=0,this.bank={pool:0,links:0,queued:!1,best:0,total:0,count:0},this.lastName="",this.stale=0,this.spent=Object.fromEntries(Zs.map(s=>[s,!1])),this.lastBolt=-50,this.boltStreak=0}get endless(){return!!this.flow||!!this.pipe?.endless}get bankMultiplier(){return Math.min(_g,this.bank.links)}get atStake(){return this.bank.pool*this.bankMultiplier}settleBank(t="manual"){let e=this.bank,n=this.atStake,s=e.links;e.pool=e.links=0,e.queued=!1,n&&(t==="miss"?this.emit("bankLost",{pts:n,links:s}):(this.score+=n,e.total+=n,e.best=Math.max(e.best,n),e.count++,this.emit("banked",{pts:n,links:s,reason:t})))}press(t,e){if(!(this.finished||this.crash)){if(this.balance&&(t==="left"||t==="right")){gu(this.balance,t==="left"?-1:1);return}if(this.air&&Ks(this)&&(t==="down"&&Nd(this,Zs.some(n=>e?.[n])),Zs.includes(t)&&lu(this.air,this.remainingAir)),t==="bank"){this.air||this.rail||this.balance?this.bank.queued=!this.bank.queued:this.settleBank();return}if(t==="grind"){this.pipe?.multi?this.pipe.requestRail(this):this.flow&&(this.flow.armed=!this.flow.armed);return}if(t==="jump"&&this.rail?.bridge&&(this.grind.hopOnJump=e&&!!e.grind),t==="jump"&&this.air?.approach){this.air.charged||this.emit("railCharge"),this.air.charged=!0;return}if(this.pipe&&(t==="left"||t==="right")&&this.pipe.steer(this,t==="left"?-1:1),t in this.spent&&(this.spent[t]=!1),!(t==="jump"&&this.air&&(this.air.boosted||this.remainingAir<.065))){if(this.air&&(hs[t]||t==="wild")){if(this.difficulty==="pro"&&this.air.special)return;this.air.queue.length<(Ks(this)?1:4)&&this.air.queue.push(t)}else if(t in this.taps){let n=this.air&&["front","flip","spin"].includes(t),s=this.pipe&&!this.air&&!this.rail&&this.pipe.sweetSpot;this.taps[t]=t==="jump"?.16:s?1.45:n?this.difficulty==="pro"?.12:.83:.37}}}}gradeAt(t){let e=this.course;return .5*(e.slope(t+1)-e.slope(t-1))}get velocity(){return Math.round(this.boardSpeed*3.6)}get timer(){return this.chain/vg}get multiplier(){return Math.max(1,this.combo)*(this.rush?2:1)}get remainingAir(){if(!this.pipe)return this.h<=0&&this.vh<=0?0:this.air?.remaining??0;let t=this.h-Bt.radius;return(this.vh+Math.sqrt(Math.max(0,this.vh*this.vh+2*ie*t)))/ie}gain(t){this.rush>0||this.finished||(this.energy=Math.min(1,this.energy+t),this.energy>=1&&(this.rush=Gf,this.stats.rushes++,this.energy=0,this.emit("rush")))}award(t,e,n={}){n.plain||(this.combo=Math.min(this.pipe||this.flow?10:5,this.combo+1),this.chain=vg),this.stats.best=Math.max(this.stats.best,this.combo);let s=Math.round(e*this.multiplier);if(this.score+=s,n.wall&&n.moves&&(this.pipe.points+=s,this.pipe.bestPoints=Math.max(this.pipe.bestPoints,this.pipe.points)),s>this.stats.bestMove&&(this.stats.bestMove=s,this.stats.bestName=t,this.stats.bestList=n.parts||[t]),this.emit("score",{name:t,pts:s,multiplier:this.multiplier,...n}),n.wall&&n.moves){let r=n.wall.count;(r===3||r%5===0||r===this.pipe.walls)&&this.emit("linked",n.wall)}}launch(t,e,n=!1,s=null){this.balance&&this.saveSlide(),this.rail=this.grind=this.ramp=null,this.air=ml(t,n),cu(this.air),this.air.velocity=e,this.vh=e,this.pipe||(this.across=this.along=0,yu(this)),this.taps.jump=0,this.impact=0,s?this.emit("railPop",s):(this.stats.jumps++,this.emit("jump",{kind:t,pop:n}))}airBoost(){let t=this.air;if(!t||t.approach||t.boosted||t.t<.1||this.remainingAir<.065)return;t.boosted=!0,t.kickTime=t.t,this.pipe&&this.vh<0&&(t.recoveryAngle=this.pipe.angle),this.taps.jump=0;let e=this.pipe?Bt.radius+Bt.boostedMax:t.gap?47:t.kind==="xl"?21:14.8,n=Math.sqrt(Math.max(0,2*ie*(e-this.h))),s=this.vh;this.vh=Math.max(this.vh,Math.min(n,Math.max(7.35,this.vh+4.25))),this.vh>s&&(cu(t),this.pipe||yu(this)),this.stats.boosts++,this.emit("airBoost")}countTricks(t){this.stats.spins+=t.spin.count,this.stats.flips+=t.flip.count,this.stats.grabs+=t.grabs.length,this.stats.specials+=t.tricks.length}land(t=null){let e=this.air,n=e.combo;if(this.flow&&!n&&!e.pop&&e.t<.48&&!this.pipe&&!e.gap){this.air=null,this.vh=0;return}let s=Kd(this,t);this.pipe||(e.normal=s.normal);let r=Gd(this,s,t);if(Mn(r)){this.wipeout(r);return}let o=r!=="skid"&&Math.abs(s.angle)<yl&&!e.flip.duration&&!e.spin.duration&&!e.special,a=r==="perfect";if(Zd(this,s,o,a),this.vh=0,this.air=null,this.emit("land",{clean:o,perfect:a,sliding:!!this.balance,impact:this.impact,normal:s.normal}),this.balance){this.yaw=(this.pipe?0:Math.atan2(this.vx,this.speed))+this.balance.angle,this.emit("skid");return}this.scoreLanding(e,o,a)}saveSlide(){let t=this.balance;this.balance=null,this.yaw=this.pipe?0:Math.atan2(this.vx,this.speed),this.stats.saves++;let e=Math.round(t.start*180/Math.PI);this.scoreLanding(qd(t),!1,!1,e),this.emit("save",{angle:e,corrected:t.corrected})}scoreLanding(t,e,n,s=0){let r=t.spin.count,o=t.flip.count,a=t.combo;n&&this.stats.perfectLandings++;let l=Vo(t),c=l.join(" + "),u=mu(t);this.countTricks(t),this.stats.railTricks+=t.entry?.railMoves??t.entry?.count??0,this.stats.tricks+=a,this.stats.combo=Math.max(this.stats.combo,a);let h=a>0&&c!==this.lastName;t.entry?.stunt&&(this.stats.rails++,this.parkStats[t.entry.stunt.loop?"loops":"spirals"]++,t.entry.sweet&&this.parkStats.gold++),t.gap&&(this.parkStats.gaps++,t.rings===3&&this.parkStats.perfect++);let f=!!s&&!a,d=this.pipe?.link(this,t,e,h,f);if(this.flow&&mp(this,t,f),!d&&!this.parkStats&&(r&&(this.spent.spin=!0),o&&(this.spent.flip=this.spent.front=!0),t.grip&&(this.spent.grab=!0),t.tricks.length)){this.spent.wild=!0;for(let m of t.tricks)this.spent[m.id]=!0}this.stale=a&&!h?Math.min(3,this.stale+1):0;let g=d?d.scale:t.kind==="ollie"?.36:t.kind==="bank"?.78:1,x=t.gap?t.rings*350+(t.rings===3?1250:0):t.hoop?350:0,p=Math.round(g*(t.t*62+(d?d.bonus:t.pop?140:0)+x+gl(t))*(h?1.28:1-this.stale*.17)*(e?1.13:1)*(n?1+$s:1));e&&a>0&&(this.pump=Math.min(3.1,1.2+a*.31)),(d||a||t.pop||t.kind==="ramp"||t.kind==="mega"||t.kind==="xl"||t.hoop)&&(this.award(u,p,{parts:l,moves:a,style:h,clean:e,perfect:n,saved:s,wall:d,plain:f||!a&&(!!this.flow||!!d||!t.hoop&&!t.pop),ring:t.hoop,gap:t.gap,rings:t.rings,stunt:t.entry?.stunt,gold:t.entry?.sweet,time:t.t+(t.entry?.airTime||0),pop:t.pop}),this.gain(g*(.035+Math.min(4,a)*.043+(h?.04:0)+(t.hoop?.05:0))),this.lastName=c),a>0?(this.bank.pool+=Math.round(p/_g),this.bank.links++,this.bank.queued&&this.settleBank("landing")):f?this.bank.queued&&this.settleBank("landing"):this.settleBank("miss")}exitRail(t){let e=this.rail,n=this.grind;this.award(e.curve?"Rainbow slide":"Boardslide",155+24*(this.s-e.s)),this.gain(.2),this.stats.rails++;let s=(Ei(e,this.s+.15)-Ei(e,this.s-.15))/.3,r=t?O(this.speed*s*.42,-1.2,1.45):0;this.launch("rail",(t?7.9:4.5)+r,t),Or(this.air,n)}slam(t){this.wipeout("obstacle",t)}wipeout(t,e=null){let n=this.pipe,s=this.flow?.moves||n?.moves||this.combo,r=!!this.air?.approach,o=this.atStake,a=t==="edge"?this.balance:null,l=t==="edge"?a?.angle??this.air?.catchAngle??0:0,c=xg(this,e,l);this.balance=null,fs(this),this.settleBank("miss"),this.flow&&(this.flow.moves=0,this.flow.armed=!1,this.flow.next=null,n&&this.flow.walls++),n&&(n.moves=n.points=n.streak=n.buffered=n.pop=0,n.pumped=n.armed=n.autoRail=!1,n.target=3.5),this.fallReason=t,this.shield=c.duration+.75,this.grind=this.rail=this.ramp=this.air=null,this.pump=this.rush=this.combo=this.chain=this.boost=0,this.bankLock=0;for(let u in this.taps)this.taps[u]=0;this.energy*=.6,this.stats.crashes++,c.info={reason:t,lost:s,rail:r,bonus:o,angle:Math.round((a?.start??Math.abs(l))*180/Math.PI),recover:a?a.needsTap?-a.side:0:null,severity:c.severity,duration:c.duration,detached:!!c.loose},this.emit("crash",c.info)}pickup(t){this.collected.add(t.key),t.type==="bolt"?(this.boltStreak=this.time-this.lastBolt<.62?this.boltStreak+1:0,this.lastBolt=this.time,this.stats.bolts++,this.score+=65*this.multiplier,this.emit("bolt",{seq:this.boltStreak%6,object:t,pts:65*this.multiplier}),this.gain(.047)):t.type==="hoop"?(this.air&&(this.air.hoop=!0,this.air.gap&&this.air.rings++),this.stats.rings++,this.emit("hoop",{object:t}),this.gain(.1)):t.type==="boost"&&(this.boost=2.8,this.score+=120*this.multiplier,this.emit("boost"),this.gain(.13))}step(t,e={}){if(this.finished){if(this.tail>2)return;this.tail+=t,this.s+=this.speed*t,this.speed=Vt(this.speed,0,1.7,t),this.vx=Vt(this.vx,0,7,t),this.pipe&&(this.pipe.speed=Math.abs(this.vx),this.turn=Vt(this.turn,0,7,t),this.pipe.angle=Vt(this.pipe.angle,0,7,t),this.pipe.crouch=Vt(this.pipe.crouch,0,7,t),this.x+=this.vx*t),this.h=Vt(this.h,this.course.bank(this.x,this.s),7,t),this.brake=Vt(this.brake,1,7,t);return}let n=this.course;this.time+=t;for(let d of Zs)e[d]||(this.spent[d]=!1);this.air&&this.taps.jump&&this.airBoost(),this.pump*=Math.exp(-t*1.42),Jd(this,t);let s=(this.balance||(this.pipe||this.parkStats)&&(this.air||this.rail))&&this.rush>0;this.rush=Math.max(s?.01:0,this.rush-t);for(let d of["boost","impact","bankLock","shield"])this[d]=Math.max(0,this[d]-t);!this.flow&&!this.pipe&&!this.air&&!this.rail&&!this.balance&&(this.chain=Math.max(0,this.chain-t),this.chain||(this.combo=0,this.bank.links&&this.settleBank("coast")));let r=this.crash?0:+!!e.right-+!!e.left,o=this.crash?0:e.axis??r;if(this.balance){let d=Wd(this.balance,r,t);d==="saved"?this.saveSlide():d==="edge"&&this.wipeout("edge")}let a=this.bankLock>0?-Math.sign(this.x):o;this.steer=Vt(this.steer,a,16,t),this.tuck=Vt(this.tuck,e.up&&!this.crash?1:0,10,t),this.brake=Vt(this.brake,e.down&&!this.crash?1:0,10,t),this.fall||this.advanceSpeed(e,t,a);let l=this.flow?Bo(this):0,c=this.s,u=n.center(this.s)+this.x,h=n.slope(this.s)+this.h;this.fall?yg(this,t):this.rail?.stunt?tp(this,e,t):(this.air?.approach?up(this,this.air.approach,t):this.rail?.bridge?this.s=Math.min(this.rail.s+this.rail.len,this.s+this.speed*t):this.air&&!this.pipe?rp(this,a,t):this.s+=this.speed*t,this.score+=(this.s-c)*1.5,this.pipe?this.pipe.step(this,e,t):this.park(e,t,c));let f=Math.hypot(n.center(this.s)+this.x-u,n.slope(this.s)+this.h-h,this.s-c);this.boardSpeed=this.fall?.stoppedAt?0:Vt(this.boardSpeed,f/t,16,t),this.stats.topSpeed=Math.max(this.velocity,this.stats.topSpeed);for(let d in this.taps)this.taps[d]=Math.max(0,this.taps[d]-t);this.flow?(this.flow.distance+=Bo(this)-l,!this.fall&&!this.balance&&xp(this,e,t)):!this.fall&&!this.balance&&(this.pipe?this.pipe.done:this.s>=n.length&&!this.air)&&(this.settleBank("finish"),this.finished=!0,this.score=Math.round(this.score),this.emit("finish"))}advanceSpeed(t,e,n){if(this.rail?.bridge||this.rail?.stunt||this.air?.approach)return;let s=this.course;if(this.pipe&&!(this.flow&&this.pipe.ending)){let r=(s.city?.speed??s.speed)+this.tuck*2.5-this.brake*4+(this.rush?2:0);this.speed=Vt(this.speed,r,this.air?.24:1.3,e)}else{if(this.air)return;if(this.rail||this.pipe){let r=s.speed+this.tuck*4-this.brake*10+(this.rush?6:this.boost?5:0)+this.pump;this.speed+=O((r-this.speed)*(this.rush||this.boost||t.down?3.3:1.18),-18,12)*e}else Xd(this,n,e)}}park(t,e,n){let s=this.course;this.rail?(this.x=Vt(this.x,this.rail.x,23,e),this.vx=0,this.h=Math.min(this.h+17*e,Ei(this.rail,this.s)),Br(this,t,e),(this.taps.jump||this.s>this.rail.s+this.rail.len)&&this.exitRail(!!this.taps.jump)):this.air||(this.x=O(this.x+this.vx*e,-s.half,s.half));let r=O(this.vx/13,-1,1);this.turn=Vt(this.turn,this.air?r:.73*r+.27*this.edge,12,e);let o=s.objects;for(;o[this.first]?.s<this.s-32;)this.first++;let a=s.bank(this.x,this.s),l=null,c=a;for(let u=this.first;u<o.length;u++){let h=o[u],f=h.s-this.s,d=Math.abs(h.x-this.x);if(f>(s.megaPark?34:25))break;if(!this.collected.has(h.key)){if(h.type==="stunt"&&!this.rail&&f<=19&&n<=h.s){if(f<=0&&Math.abs(this.x)<4.5&&this.h<=.25){Qd(this,h);return}}else if(h.gap&&h.type==="ramp"&&f<=0&&n<=h.s&&this.air?.gap!==h.gap){if(ep(this,h,this.ramp?.pop||this.taps.jump>0),this.fall)return;l=null}else if(h.type==="ramp"&&!this.rail&&n<=h.s){let g=hl(h,this.s,this.x,a);g>c&&(c=g,l=h)}else if(h.type==="rail"&&!this.rail){let g=ul(h,this.s,this.x,this.h,this.vh);if(g===null)continue;if(this.balance&&this.saveSlide(),this.air&&this.land(h),this.crash)return;fs(this),this.rail=h,this.grind=us(),this.ramp=null,this.h=Math.min(this.h+17*e,g),this.collected.add(h.key),this.emit("rail")}else if(h.type==="bolt"&&d<1.52&&Math.abs(f)<1.05&&Math.abs(this.h+.95-h.h)<1.85)this.pickup(h);else if(h.type==="hoop"&&this.air&&Math.abs(f)<.72&&Math.hypot(d,this.h+.9-h.h)<h.radius+.55)this.pickup(h);else if(h.type==="boost"&&f<=0&&f>-h.len&&d<=h.w/2&&this.h<.5)this.pickup(h);else if((h.type==="pine"||h.type==="log")&&!this.shield&&!this.rush&&Math.abs(f)<1&&d<h.radius&&this.h<h.height){this.slam(h),this.collected.add(h.key);return}}}if(l&&l.s<=this.s&&!this.rail){if(!this.air||this.h<=c){if(this.air&&this.land(l),this.crash)return;Yd(this,l,c)}c=a,l=null}if(!(this.air&&(xl(this,t,e),this.h<=c&&(this.h=c,this.land(l),this.fall)))&&!this.air&&!this.rail){if(this.s>=s.length&&!this.flow)return;if(s.city&&this.s>=s.pipeStart){this.h=c,this.ramp=null;return}this.h>c+.28?this.launch("bank",3.7):(qo(this,c,l),l?xu(this,l):(this.ramp=null,!this.bankLock&&this.x*this.vx>0&&Math.abs(this.x)>=s.half-.012?$d(this):!this.balance&&this.taps.jump&&jd(this)))}}};var Mh=new Uint8Array(4096);for(let i=0;i<Mh.length;i++){let t=i/(Mh.length-1);Mh[i]=Math.round(255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055))}var wo=i=>Mh[Math.min(4095,i*4095|0)],Dn=(i,t,e)=>4278190080|e<<16|t<<8|i,Ji=(i,t,e)=>i+((t-i)*e>>8)&255,Wf=(i,t,e)=>{let n=document.createElement("canvas");n.width=t,n.height=e;let s=n.getContext("2d",{willReadFrequently:!0});return s.imageSmoothingQuality="high",s.drawImage(i,0,0,t,e),new Uint32Array(s.getImageData(0,0,t,e).data.buffer)},qf=new pe,bg=new pe,Mg=new pe,bb=new qt,Sg=new U,ka=new U,wg=new Jt,To=class{constructor(t){this.ctx=t.getContext("2d",{alpha:!1}),this.canvas=t,this.cache=new WeakMap,this.indexed=new WeakMap,this.info={render:{calls:0,triangles:0,frame:0}},this.translucent=[],this.opaque=[],this.frustum=new Ts,this.bounds=new Ki,this.draw=e=>{if(e.isMesh)if(Object.hasOwn(e,"onBeforeRender")&&e.onBeforeRender(this,null,this.camera),e.isInstancedMesh)for(let n=0;n<e.count;n++)e.getMatrixAt(n,qf),bg.multiplyMatrices(e.matrixWorld,qf),e.instanceColor&&e.getColorAt(n,wg),this.mesh(e,bg,e.instanceColor?wg:e.material.color,e.geometry.attributes.fade?.array[n]);else this.mesh(e,e.matrixWorld,e.material.color)}}setSize(t,e){this.width===t&&this.height===e||(this.canvas.width=this.width=t,this.canvas.height=this.height=e,this.image=this.ctx.createImageData(t,e),this.buffer=new Uint32Array(this.image.data.buffer),this.depth=new Float32Array(t*e),this.radial=new Float32Array(t),this.edgeLo=new Uint16Array(e),this.edgeHi=new Uint16Array(e),this.sky=null)}backdrop(t){let e=this.width,n=this.height,s=Math.ceil(e/t.repeat.x),r=Math.ceil(n/t.repeat.y);(this.sky!==t.image||this.sw!==s||this.sh!==r)&&(this.sky=t.image,this.skyData=Wf(this.sky,s,r),this.sw=s,this.sh=r);let o=O(Math.round(s*t.offset.x),0,s-e),a=Math.round(r*(1-t.offset.y-t.repeat.y));this.skyStart=o+a*s;let l=Math.min(n,r-a);for(let c=0;c<l;c++){let u=o+Math.max(0,c+a)*s;this.buffer.set(this.skyData.subarray(u,u+e),c*e)}this.buffer.fill(Dn(this.fr,this.fg,this.fb),l*e)}horizon(t,e){let{width:n,height:s,buffer:r,depth:o,focal:a,sw:l,sh:c,skyData:u,skyStart:h}=this,f=this.horizonZ,d=this.radial,g=t*t,x=e*e;for(let p=0;p<n;p++)d[p]=((p-n*.5)/a)**2;for(let p=0;p<s;p++){let m=this.edgeLo[p],y=this.edgeHi[p];if(m>=y)continue;let _=h+p*l;if(_<0||_+n>l*c)continue;let v=1+((p-s*.5)/a)**2;for(let S=m,T=n*p+m;S<y;S++,T++){let A=o[T];if(!A||A>=f)continue;let I=v+d[S],M=A*A;if(I<=g*M)continue;let b=u[_+S];if(I>=x*M){r[T]=b;continue}let R=(Math.sqrt(I)/A-t)/(e-t),C=Math.round(256*R*R*(3-2*R)),L=r[T];r[T]=Dn(Ji(L&255,b&255,C),Ji(L>>8&255,b>>8&255,C),Ji(L>>16&255,b>>16&255,C))}}}render(t,e){t.updateMatrixWorld(),e.updateMatrixWorld(),this.info.render.frame++,this.info.render.calls=0,this.info.render.triangles=0,this.camera=e,this.frustum.setFromProjectionMatrix(qf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.focal=e.projectionMatrix.elements[5]*.5*this.height,this.fr=wo(t.fog.color.r),this.fg=wo(t.fog.color.g),this.fb=wo(t.fog.color.b),this.near=t.fog.near,this.span=t.fog.far-t.fog.near,this.backdrop(t.background),this.depth.fill(0);let n=t.children.find(r=>r.isDirectionalLight);Sg.copy(n.position).normalize().transformDirection(e.matrixWorldInverse);let s=t.userData.horizon;this.opaque.length=this.translucent.length=0,this.horizonZ=s?Math.hypot(1,.5*this.width/this.focal,.5*this.height/this.focal)/s.x:0,this.edgeLo.fill(this.width),this.edgeHi.fill(0),t.traverseVisible(r=>{if(!r.isMesh||r.frustumCulled&&!this.frustum.intersectsObject(r))return;let o=0;if(s&&r.frustumCulled&&!r.isInstancedMesh&&r.geometry.attributes.position.count>480){r.geometry.boundingBox||r.geometry.computeBoundingBox();let a=this.bounds.copy(r.geometry.boundingBox).applyMatrix4(r.matrixWorld);if(o=a.distanceToPoint(e.position),o>s.y||!this.frustum.intersectsBox(a))return}r.material.transparent?this.translucent.push(r):(r.userData.softwareDistance=o,this.opaque.push(r))}),this.opaque.sort((r,o)=>r.userData.softwareDistance-o.userData.softwareDistance);for(let r of this.opaque)this.draw(r);s&&this.horizon(s.x,s.y),this.horizonZ=0;for(let r of this.translucent)this.draw(r);this.ctx.putImageData(this.image,0,0)}mesh(t,e,n,s=1){let r=t.geometry,o=t.material;this.additive=o.blending===hn,r.index&&(this.indexed.has(r)||this.indexed.set(r,r.toNonIndexed()),r=this.indexed.get(r));let a=r.attributes.position.array,l=r.attributes.color?.array,c=r.attributes.uv?.array,u=r.attributes.normal?.array,h=Mg.multiplyMatrices(this.camera.matrixWorldInverse,e).elements,f=!!(u&&o.isMeshLambertMaterial),d=o.side===Ri,g=o.userData.finishes,x=o.userData.lamp,p=f?bb.getNormalMatrix(Mg).elements:null;if(this.info.render.calls++,this.info.render.triangles+=a.length/9,this.texture=null,this.raw=!!o.map?.isDataTexture,this.mask=!!o.userData.mask,this.opacity=o.opacity*s,this.depthWrite=o.depthWrite,this.alphaTest=o.alphaTest*255,this.snow=!1,this.mipScale=0,o.map?.isDataTexture&&c){let{width:C,height:L,data:N}=o.map.image;this.tw=C,this.th=L,this.cache.has(N)||this.cache.set(N,new Uint32Array(N.buffer)),this.texture=this.cache.get(N)}else if(o.map&&c){let C=o.map.image;this.snow=o.map.wrapS===Ms,this.mipScale=o.userData.mipScale||0;let L=this.snow?512:C.width,N=this.snow?512:C.height;if(!this.cache.has(C)){let G=this.snow||this.mipScale?[512,256,128].map(H=>Wf(C,H,H)):Wf(C,L,N);if(this.snow)for(let H of G)for(let Z=0;Z<H.length;Z++){let V=H[Z],et=O(((V&255)-170)*.54+((V>>8&255)-170)*.19+((V>>16&255)-170)*.41|0,-47,14);H[Z]=et+(et*.81|0)*256+(et*.6|0)*65536}this.cache.set(C,G)}(this.snow||this.mipScale)&&(this.mips=this.cache.get(C)),this.texture=this.snow||this.mipScale?this.mips[0]:this.cache.get(C),this.tw=L,this.th=N}let m=this.snow?.002:f?.78:g?1.3:.52,y=n.r,_=n.g,v=n.b,S=this.width,T=this.height,A=S*.5,I=T*.5,M=this.focal,b=A/M,R=I/M;for(let C=0,L=0;C<a.length;C+=9,L+=6){let N=a[C],G=a[C+1],H=a[C+2],Z=a[C+3],V=a[C+4],et=a[C+5],nt=a[C+6],yt=a[C+7],Ut=a[C+8],Yt=-h[2]*N-h[6]*G-h[10]*H-h[14],$t=-h[2]*Z-h[6]*V-h[10]*et-h[14],Rt=-h[2]*nt-h[6]*yt-h[10]*Ut-h[14];if(Yt<=.08&&$t<=.08&&Rt<=.08||Yt>238&&$t>238&&Rt>238)continue;let X=h[0]*N+h[4]*G+h[8]*H+h[12],J=h[0]*Z+h[4]*V+h[8]*et+h[12],dt=h[0]*nt+h[4]*yt+h[8]*Ut+h[12];if(X<-b*Yt&&J<-b*$t&&dt<-b*Rt||X>b*Yt&&J>b*$t&&dt>b*Rt)continue;let Ft=h[1]*N+h[5]*G+h[9]*H+h[13],St=h[1]*Z+h[5]*V+h[9]*et+h[13],Dt=h[1]*nt+h[5]*yt+h[9]*Ut+h[13];if(Ft<-R*Yt&&St<-R*$t&&Dt<-R*Rt||Ft>R*Yt&&St>R*$t&&Dt>R*Rt)continue;let ne=Yt<=.08||$t<=.08||Rt<=.08,D=1/Yt,jt=1/$t,Nt=1/Rt,Pt=A+X*M*D,at=I-Ft*M*D,Lt=A+J*M*jt,mt=I-St*M*jt,Gt=A+dt*M*Nt,ve=I-Dt*M*Nt,_e=(Lt-Pt)*(ve-at)-(Gt-Pt)*(mt-at);if(!ne&&(d?_e>-m:Math.abs(_e)<m))continue;let P=1;if(f){let K=u[C]+u[C+3]+u[C+6],Q=u[C+1]+u[C+4]+u[C+7],Mt=u[C+2]+u[C+5]+u[C+8];ka.set(p[0]*K+p[3]*Q+p[6]*Mt,p[1]*K+p[4]*Q+p[7]*Mt,p[2]*K+p[5]*Q+p[8]*Mt).normalize(),_e>0&&ka.negate(),P=.48+.22*ka.y+.82*Math.max(0,ka.dot(Sg))+.2*Math.max(0,-ka.z)}let w=y*P,z=_*P,Y=v*P;l&&(this.snow||this.mipScale&&!g?(w*=(l[C]+l[C+3]+l[C+6])/3,z*=(l[C+1]+l[C+4]+l[C+7])/3,Y*=(l[C+2]+l[C+5]+l[C+8])/3):(w*=l[C],z*=l[C+1],Y*=l[C+2]));let tt=(Yt+$t+Rt)/3;if(x){let K=Math.hypot((X+J+dt)/3,(Ft+St+Dt)/3,tt);if(K>=100)continue;this.opacity=O((100-K)/48,0,1)}let $=O((tt-this.near)/this.span,0,1),bt=$*$*(3-2*$),st=Math.round(wo(w)*(1-bt)+this.fr*bt),pt=Math.round(wo(z)*(1-bt)+this.fg*bt),vt=Math.round(wo(Y)*(1-bt)+this.fb*bt);if(this.red=st,this.green=pt,this.blue=vt,this.fill=this.snow?Dn(Math.min(st,241),Math.min(pt,244),Math.min(vt,247)):Dn(st,pt,vt),this.useTex=!!this.texture&&(!this.snow||tt<53)&&(!g||c[L]>0&&tt<55),this.useTex&&this.snow){let K=tt>28?2:tt>14?1:0;this.tw=512>>K,this.texture=this.mips[K]}if(this.useTex&&this.mipScale){let K=tt/this.mipScale,Q=K>47?2:K>24?1:0;this.tw=512>>Q,this.texture=this.mips[Q]}if(this.texFog=this.useTex&&!this.snow?bt:0,ne){let K=[[X,Ft,Yt,c?.[L]||0,c?.[L+1]||0],[J,St,$t,c?.[L+2]||0,c?.[L+3]||0],[dt,Dt,Rt,c?.[L+4]||0,c?.[L+5]||0]];this.clip(K);continue}this.useTex?this.tri(Pt,at,D,Lt,mt,jt,Gt,ve,Nt,c[L]*D,c[L+1]*D,c[L+2]*jt,c[L+3]*jt,c[L+4]*Nt,c[L+5]*Nt):this.tri(Pt,at,D,Lt,mt,jt,Gt,ve,Nt,0,0,0,0,0,0)}}clip(t){let e=[],n=t[2];for(let o of t){if(o[2]>.08!=n[2]>.08){let a=(.08-n[2])/(o[2]-n[2]);e.push(o.map((l,c)=>n[c]+a*(l-n[c])))}o[2]>.08&&e.push(o),n=o}let s=[],r=e.map(([o,a,l,c,u])=>(s.push(c/l,u/l),[this.width*.5+this.focal*o/l,this.height*.5-this.focal*a/l,1/l]));for(let o=2;o<r.length;o++)this.tri(...r[0],...r[o-1],...r[o],s[0],s[1],...s.slice(2*o-2,2*o+2))}tri(t,e,n,s,r,o,a,l,c,u,h,f,d,g,x){let p=s-t,m=r-e,y=a-t,_=l-e,v=p*_-y*m;if(Math.abs(v)<(this.snow?.002:.23))return;let S=Math.max(0,Math.ceil(Math.min(e,r,l)-.5)),T=Math.min(this.height,Math.ceil(Math.max(e,r,l)-.5));if(S>=T)return;if(Math.min(n,o,c)<this.horizonZ){let w=Math.max(0,Math.min(t,s,a)|0),z=Math.min(this.width,Math.ceil(Math.max(t,s,a)));for(let Y=S;Y<T;Y++)w<this.edgeLo[Y]&&(this.edgeLo[Y]=w),z>this.edgeHi[Y]&&(this.edgeHi[Y]=z)}let A=((o-n)*_-(c-n)*m)/v,I=(p*(c-n)-y*(o-n))/v,M=t,b=e,R=this.width,C=0,L=0,N=0,G=0,H=this.useTex?this.texture:null,Z=this.fr*this.texFog,V=this.fg*this.texFog,et=this.fb*this.texFog;H&&(C=((f-u)*_-(g-u)*m)/v,L=((d-h)*_-(x-h)*m)/v,N=(p*(g-u)-y*(f-u))/v,G=(p*(x-h)-y*(d-h))/v);let nt;e>r&&(nt=t,t=s,s=nt,nt=e,e=r,r=nt),r>l&&(nt=s,s=a,a=nt,nt=r,r=l,l=nt),e>r&&(nt=t,t=s,s=nt,nt=e,e=r,r=nt);let yt=(a-t)/(l-e),Ut=(s-t)/(r-e||1),Yt=(a-s)/(l-r||1),$t=this.fill,Rt=this.depth,X=this.buffer,J=this.tw,dt=this.th,Ft=this.snow,St=this.raw,Dt=this.opacity,ne=this.alphaTest,D=this.depthWrite,jt=this.red,Nt=this.green,Pt=this.blue,at=this.mipScale,Lt=J-1,mt=this.mask,Gt=jt-Z|0,ve=Nt-V|0,_e=Pt-et|0,P=Dn(Z|0,V|0,et|0);for(let w=S;w<T;w++){let z=w+.5,Y=t+(z-e)*yt,tt=z<r?t+(z-e)*Ut:s+(z-r)*Yt,$=Math.max(0,Math.ceil(Math.min(Y,tt)-.5)),bt=Math.min(R,Math.ceil(Math.max(Y,tt)-.5));if(bt<=$)continue;let st=$+.5-M,pt=z-b,vt=w*R+bt,K=n+st*A+pt*I,Q=w*R+$;if(!H&&Dt===1)for(;Q<vt;Q++,K+=A)Rt[Q]<K&&(X[Q]=$t,Rt[Q]=K);else if(H&&at){let Mt=u+st*C+pt*N,gt=h+st*L+pt*G;for(;Q<vt;Q++,K+=A,Mt+=C,gt+=L){if(Rt[Q]>=K)continue;let lt=J/K,wt=H[(Mt*lt&Lt)+(~(gt*lt)&Lt)*J];wt>>>24<100||(X[Q]=P+((wt&255)*Gt>>8)+((wt>>>8&255)*ve&65280)+(((wt>>>16&255)*_e&65280)<<8),Rt[Q]=K)}}else if(H&&St){let Mt=u+st*C+pt*N,gt=h+st*L+pt*G;for(;Q<vt;Q++,K+=A,Mt+=C,gt+=L){if(Rt[Q]>=K)continue;let lt=1/K,wt=J*Mt*lt-.5,k=dt*gt*lt-.5,it=wt|0,ht=k|0,_t=ht*J+it;if(wt<0||k<0||it>=J-1||ht>=dt-1)continue;let ot=H[_t]>>>24,j=H[_t+1]>>>24,Et=H[_t+J]>>>24,Xt=H[_t+J+1]>>>24;if(!(ot|j|Et|Xt))continue;let be=wt-it,he=ot+(j-ot)*be,nn=Et+(Xt-Et)*be,Si=(he+(nn-he)*(k-ht))*Dt|0,Dr=X[Q];X[Q]=Dn(Ji(Dr&255,jt,Si),Ji(Dr>>8&255,Nt,Si),Ji(Dr>>16&255,Pt,Si))}}else if(H&&mt){let Mt=u+st*C+pt*N,gt=h+st*L+pt*G;for(;Q<vt;Q++,K+=A,Mt+=C,gt+=L){if(Rt[Q]>=K)continue;let lt=J/K,wt=(H[(Mt*lt&Lt)+(~(gt*lt)&Lt)*J]>>>24)*Dt|0;if(wt<3)continue;let k=X[Q];X[Q]=Dn(Ji(k&255,jt,wt),Ji(k>>8&255,Nt,wt),Ji(k>>16&255,Pt,wt))}}else if(H&&Ft){let Mt=u+st*C+pt*N,gt=h+st*L+pt*G;for(;Q<vt;Q++,K+=A,Mt+=C,gt+=L){if(Rt[Q]>=K)continue;let lt=J/K;X[Q]=$t+H[(Mt*lt&Lt)+(-gt*lt&Lt)*J],Rt[Q]=K}}else{let Mt=u+st*C+pt*N,gt=h+st*L+pt*G;for(;Q<vt;Q++,K+=A,Mt+=C,gt+=L){if(Rt[Q]>=K)continue;let lt=255,wt=$t;if(H){let k=O(J*Mt/K|0,0,J-1),it=O(dt*(1-gt/K)|0,0,dt-1),ht=H[it*J+k];if(lt=ht>>>24,!lt||lt<ne)continue;wt=Dn((ht&255)*(jt-Z)/255+Z|0,(ht>>8&255)*(Nt-V)/255+V|0,(ht>>16&255)*(Pt-et)/255+et|0)}if(Dt!==1||lt!==255){let k=X[Q],it=lt*Dt|0;this.additive?wt=Dn(Math.min(255,(k&255)+((wt&255)*it>>8)),Math.min(255,(k>>8&255)+((wt>>8&255)*it>>8)),Math.min(255,(k>>16&255)+((wt>>16&255)*it>>8))):wt=Dn(Ji(k&255,wt&255,it),Ji(k>>8&255,wt>>8&255,it),Ji(k>>16&255,wt>>16&255,it))}X[Q]=wt,D&&(Rt[Q]=K)}}}}};function Xf(i,t,e,n,s=1){let r=n==="body",o=n==="hood",a=n==="pants",l;for(let c=0;c<t.length;c++){let[u,h,f,d,g,x=0]=t[c],p=[];for(let y=0;y<=e;y++){let _=(y/e-.25)*Ue,S=1+(Math.cos(5*_+c*2.2)*.024+Math.sin(3*_-c*1.72)*.047)*(r?.6:1),T=o?-.059*Math.cos(_):Math.sin(_*3+c*1.3)*.009*(r?1:3),A=[h*S*Math.sin(_),u+T,x+f*S*Math.cos(_)],I=1-(r?.21:.06)*Math.sin(_)**6,M=d*I;p.push({pos:A,value:M,u:y/e,v:g})}let m=(y,_)=>{if(r)return[_?.515+(y.u-.5)*.94:.012+y.u*.976,.985-y.v*.47];let v=s<0?1-y.u:y.u;return o?[.69+v*.29,.96-y.v*.38]:[(a?.51:.012)+v*.477,.488-y.v*.474]};if(l)for(let y=0;y<e;y++)for(let _ of[l[y],l[y+1],p[y+1],p[y+1],p[y],l[y]]){let v=_.value;i.vertex(_.pos,[v,v,v],m(_,y>=e/2))}if((r||o)&&(!c||c===t.length-1))for(let y=2;y<e;y++){let _=d*.71;for(let v of[p[0],p[c?y-1:y],p[c?y:y-1]])i.vertex(v.pos,[_,_,_],m(v,!1))}l=p}}function Tg(i,t,e){let n=new te;Xf(n,[[-.097,.217,.153,.32,1],[-.083,.259,.18,.69,.977],[-.062,.269,.183,1,.94],[.002,.26,.171,.72,.84],[.054,.271,.183,.99,.75],[.083,.258,.172,.84,.704],[.177,.252,.178,.99,.54],[.29,.259,.18,.96,.369],[.367,.265,.178,.83,.24],[.421,.253,.158,1,.15],[.48,.178,.136,.8,.078],[.527,.131,.126,.53,.01]],20,"body"),Xf(n,[[.325,.077,.047,.36,.92,-.155],[.377,.183,.08,.71,.8,-.148],[.434,.221,.112,1,.59,-.143],[.467,.204,.113,.83,.4,-.144],[.515,.214,.121,1.06,.27,-.118],[.539,.189,.109,.86,.19,-.104],[.517,.17,.106,.34,.08,-.09]],16,"hood"),n.mesh(t,i);let s=new te;s.rings([[.464,.135,.118],[.542,.149,.135],[.59,.133,.128]],"#131a27",14);let r=(a,l)=>[a,l,-.189+a*a*1.22],o="#fffcf0";s.tri(r(.085,.156),r(.011,.24),r(-.054,.156),o),s.tri(r(-.017,.156),r(-.051,.21),r(-.094,.156),o),s.tri([.044,.154,-.191],[.011,.197,-.193],[-.021,.154,-.191],"#d74709");for(let a of[-1,1])s.pipe([a*.067,.48,.135],[a*.074,.398,.181],.004,"#142136",4),s.pipe([a*.074,.398,.181],[a*.074,.385,.185],.006,"#bcc5c9",4),s.pipe([a*.166,.133,.15],[a*.117,.017,.164],.005,"#321b18",4);s.mesh(e,i)}function Sh(i,t,e,n,s){let r=new te;return Xf(r,s,12,n,e),r.mesh(t,i)}function Eg(i,t,e,n){let s=Sh(i,e,n,"pants",[[-.22,.083,.092,.36,0],[.014,.141,.145,.55,.03],[.2,.146,.154,.79,.15],[.36,.143,.14,.96,.235],[.45,.141,.139,.93,.28],[.63,.143,.15,1,.36],[.82,.128,.128,.74,.44],[.94,.139,.139,1,.5],[1.14,.107,.107,.74,.54],[1.22,.069,.07,.55,.57]]),r=Sh(i,e,n,"pants",[[-.2,.083,.084,.46,.46],[-.047,.138,.134,.86,.52],[.125,.135,.133,1,.6],[.28,.119,.114,.76,.66],[.37,.133,.136,.95,.7],[.51,.13,.123,.88,.75],[.668,.136,.14,1,.84],[.76,.121,.13,.76,.89],[.87,.13,.14,.91,.95],[.91,.116,.128,.6,1]]),o=Sh(i,t,n,"sleeve",[[-.28,.036,.04,.86,0],[-.18,.091,.09,1,.04],[-.049,.116,.119,1,.097],[.15,.122,.118,.93,.18],[.26,.114,.114,1,.26],[.45,.111,.119,.91,.31],[.66,.104,.1,.98,.39],[.8,.109,.11,.89,.42],[.92,.1,.095,.83,.46],[1.1,.09,.09,.71,.51],[1.19,.06,.056,.55,.54]]),a=Sh(i,t,n,"sleeve",[[-.19,.051,.052,.45,.43],[-.06,.094,.085,.77,.48],[.08,.101,.097,.93,.51],[.22,.092,.095,.79,.58],[.37,.106,.11,1,.66],[.58,.095,.093,.96,.72],[.69,.093,.09,.77,.82],[.79,.098,.1,1,.89],[.95,.084,.08,.89,.96],[.985,.081,.076,.48,1]]);return{upper:o,lower:a,top:s,calf:r}}var fi="#101722",gn="#171f34",Kf="#25344a",Yf="#374762",es="#070e1a",$f="#ff6314",Ah="#fbfcff",Rh="#c2d7e5",Mb="#16f4ff";function Sb(){return Ke(1024,192,(i,t,e)=>{i.fillStyle="#0bd3cf",i.fillRect(0,0,t,e),Qe(i,"#018abb",[0,128,500,65,368,120,1024,4,1024,192,0,192]),Qe(i,"#063464",[0,190,192,48,225,77,310,20,376,67,437,43,534,112,678,51,708,74,819,15,930,116,1024,90,1024,192]),Qe(i,Ah,[0,190,192,48,225,77,310,20,376,67,437,43,534,112,432,64,455,91,393,74,307,32,276,95,284,55,190,108,201,87]),Qe(i,Ah,[427,170,678,51,708,74,819,15,930,116,812,49,818,67,770,56,733,99,693,87,644,88]),Qe(i,$f,[0,146,533,12,213,128,355,92,94,192,0,192]),Qe(i,$f,[552,192,939,37,883,80,1024,15,1024,114,779,192]),Qe(i,Ah,[379,176,612,77,535,142,835,71,614,162,632,145,509,172,548,127]);let n=pi(21550);for(let s=0;s<1440;s++){let r=t*n(),o=e*n();i.fillStyle=s%3?"#ffffff1f":"#06273025",i.fillRect(r,o,n()**4*156,.8+n())}for(let s=0;s<2850;s++){let r=t*n(),o=e*n(),a=n()**4*3+.5;i.fillStyle="rgba(248,253,255,"+n()*.75+")",i.fillRect(r,o,a,a)}for(let s of[-1,1]){let r=512+s*179,o=i.createRadialGradient(r,96,46,r,96,114);o.addColorStop(0,"#06213980"),o.addColorStop(1,"#09264000"),i.fillStyle=o,i.fillRect(r-114,0,228,192)}})}function wb(i,t,e,n){let s=new te,r=new te,o=(c,u,h)=>{let f=O((Math.abs(c)-.755)/.245,0,1),d=Math.sqrt(Math.max(0,1-Math.max(0,(f-.35)/.65)**2));return[c*.932,.045+f*f*.119+h,u*(.152+c*c*.036)*d]};for(let c=0;c<48;c++){let u=c/24-1,h=(c+1)/24-1,f=d=>[o(u,1,d),o(h,1,d),o(h,-1,d),o(u,-1,d)];for(let d of[.01,-.016]){let g=f(d),x=g.map(([p,,m])=>[.5+p/1.87,.5-m/.38]);r.panel(...g,"#ffffff",...x)}for(let d of[-1,1])s.quad(o(u,d,-.016),o(h,d,-.016),o(h,d,.012),o(u,d,.012),Math.abs(u)<.78?es:Rh),s.quad(o(u,d,.014),o(h,d,.014),o(h,d*.94,.014),o(u,d*.94,.014),Ah)}let a=Sb(),l=new lo({map:a,side:fe});r.mesh(l,i);for(let{s:c,boot:u}of e){let h=c*.235,f=(x,p,m)=>[c*.324+x*Math.cos(h)+m*Math.sin(h),p,m*Math.cos(h)-x*Math.sin(h)];s.box(c*.324,.068,0,.208,.029,.294,es,h);for(let x=-3;x<3;x++){let p=(m,y,_)=>f(Math.sin(m*.37)*.112,_,y-Math.cos(m*.37)*.11);for(let[m,y,_]of[[.069,.25,fi],[.25,.308,gn],[.308,.322,Mb],[.322,.334,fi]]){let v=(S,T)=>p(S,-.057-T*.088,T-.022*(S/3)**2);s.quad(v(x,m),v(x+1,m),v(x+1,y),v(x,y),_)}}let d=bi(u,0,-.135,.019);d.rotation.y=h;let g=new te;g.rings([[.002,.087,.162,0,.015],[.012,.099,.173,0,.022],[.022,.1,.175,0,.023],[.04,.104,.178,0,.027],[.078,.096,.172,0,.024],[.101,.093,.149,0,.01],[.152,.087,.118,0,-.013],[.209,.099,.105,0,-.02],[.282,.099,.1,0,-.022]],x=>[es,"#349fab","#52637a",fi,gn,fi,Kf,gn][x],12);for(let x=0;x<4;x++){let p=.104+x*.024,m=.176-x*.022;g.pipe([-.054,p,m],[.054,p+.02,m-.022],.006,"#8193a9",4)}for(let x of[-1,1]){g.box(x*.098,.13,-.035,.019,.058,.1,fi),g.box(x*.107,.136,-.022,.014,.03,.057,Rh),g.box(x*.094,.09,-.097,.019,.145,.056,gn,-x*.48);for(let[p,m,y]of[[.109,.132,.054],[.171,.067,.059]])g.pipe([x*.11,p*.55,m-y*1.34],[x*.066,p,m],y*.44,es,6),g.box(0,p+.003,m,.143,.019,y,fi)}g.mesh(n,d)}return s.mesh(t,i)}function Tb(i,t){let e=new te,n=bi(i);n.scale.set(.92,.96,.94),e.rings([[-.063,.118,.13,0,.02],[-.006,.14,.149,0,.036],[.082,.163,.186,0,.026],[.12,.174,.176,0,.016],[.172,.159,.17]],(f,d)=>d===0||d===15?gn:fi,16),e.rings([[.059,.175,.18,0,-.02],[.077,.198,.207,0,-.015],[.142,.215,.227,0,-.005],[.173,.218,.234],[.218,.215,.23],[.27,.193,.21],[.314,.146,.159],[.34,.088,.09],[.35,.026,.028]],f=>f===0?es:f===1?"#8ea3b7":f===2?"#d8e4ed":"#edf3f9",22),e.rings([[.091,.211,.219,0,-.012],[.102,.219,.224,0,-.011],[.166,.221,.237,0,-.004],[.178,.222,.237,0,-.004]],f=>f===1?fi:gn,24),e.box(0,.132,-.238,.041,.105,.023,es),e.box(0,.132,-.251,.027,.054,.008,Yf);for(let f of[-1,1]){e.ball(f*.163,.054,-.005,.038,.083,.085,fi,10,5),e.pipe([f*.177,.088,.097],[f*.112,-.022,.128],.013,gn,5),e.pipe([f*.163,.106,.112],[f*.132,.075,.162],.007,Rh,4),e.pipe([f*.066,.336,.078],[f*.064,.348,-.043],.011,fi,6),e.pipe([f*.067,.348,-.044],[f*.075,.314,-.135],.011,fi,6),e.pipe([f*.119,.307,.072],[f*.125,.312,-.058],.009,gn,5),e.pipe([f*.041,.249,-.216],[f*.11,.241,-.19],.009,gn,5),e.pipe([f*.136,.215,-.181],[f*.189,.216,-.106],.007,fi,5),e.box(f*.216,.135,.024,.024,.052,.067,"#9cbacf",-f*.17),e.box(f*.226,.135,.024,.013,.026,.035,es,-f*.17);for(let d=0;d<3;d++){let g=.075+.021*d;e.pipe([f*g,.113,-.232+g*g*2.22],[f*(g-.018),.153,-.241+g*g*2.14],.005,Rh,4)}}let s=new te,r=(f,d,g)=>{let x=f/10,p=1.32*x,m=g+.012*(1-d*d),y=.044*Math.max(0,1-Math.abs(x)*4.3)*(1-d)**2*.25;return[(.21+m)*Math.sin(p),.149+d*(.061-.013*x**6)+y,.04+(.216+m)*Math.cos(p)]},o=[[-1,"#043249"],[-.75,"#066996"],[-.17,"#30cee2"],[.25,"#61ffff"],[.84,"#12bfe2"],[1,"#073c5d"]];for(let f=-10;f<10;f++){for(let[d,g,x]of[[.006,1.32,es],[.015,1.14,"#829fae"]])e.quad(r(f,-g,d),r(f+1,-g,d),r(f+1,g,d),r(f,g,d),x);for(let d=1;d<o.length;d++)for(let[g,x]of[[f,d-1],[f+1,d-1],[f+1,d],[f+1,d],[f,d],[f,d-1]]){let[p,m]=o[x];s.vertex(r(g,p,.021),m,[.5+.033*g,.46+.29*p])}}e.mesh(t,n);let a=s.mesh(new me({vertexColors:!0,side:fe}),n),l=a.geometry.attributes.uv,c=l.array.slice(),u=new U,h=new U;return a.onBeforeRender=(f,d,g)=>{if(!a.material.map)return;let x=a.matrixWorld;u.setFromMatrixPosition(x).sub(g.position).normalize();let p=.146*u.dot(h.setFromMatrixColumn(x,0).normalize()),m=.132*u.dot(h.setFromMatrixColumn(x,1).normalize());for(let y=0;y<l.count;y++)l.setXY(y,c[y*2]+p,c[y*2+1]+m);l.needsUpdate=!0},a.material}var Na=new U(0,1,0),ji=new U;function wh(i,t,e){i.position.copy(t),ji.subVectors(e,t),i.scale.y=ji.length(),i.quaternion.setFromUnitVectors(Na,ji.normalize())}function Eb(i,t,e){let n=new te;n.rings([[-.066,.081,.077],[-.038,.083,.082],[-.023,.072,.069],[.001,.073,.068],[.018,.071,.069],[.078,.077,.061],[.121,.071,.058],[.16,.063,.049,0,.008],[.18,.04,.038,0,.016]],s=>[fi,Yf,es,Kf,fi,gn,fi,fi][s],10),n.pipe([-.042*e,.036,.025],[-.072*e,.107,.048],.037,gn,7,.029),n.ball(-.07*e,.108,.046,.03,.027,.03,fi,7,3);for(let s of[-1,1])n.pipe([s*.04,.05,-.056],[s*.039,.104,-.055],.004,Yf,4);return n.mesh(t,i)}var Ua=new U,Th=new U,Ar=new U,Eh=new U,Eo=new Pe,Ao=new Pe,Ls=new Pe;function Ab(i,t){let{frame:e,spin:n,body:s,head:r,limbs:o}=i,a=t.fall,l=a.p,c=a.recovery?.weight??1;a.loose?Ua.copy(a.centroid):Da.position(l,a.deck,Ua),bh.position(l,a.body,Th),n.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(n.matrixWorld),Ar.x-=t.course.center(t.s)+t.x,Ar.y-=t.course.slope(t.s)+t.h,Ar.z+=t.s,Ao.setFromRotationMatrix(n.matrixWorld).invert(),Ar.applyQuaternion(Ao),Ao.multiply(a.surface),e.quaternion.multiplyQuaternions(Ao,a.recovery?.deck||a.deck),e.position.lerp(ji.copy(Ua).applyQuaternion(Ao).sub(Ar),c),Eo.copy(a.deck).invert(),s.position.lerp(ji.subVectors(Th,Ua).applyQuaternion(Eo),c),a.recovery?s.quaternion.copy(a.recovery.body):s.quaternion.multiplyQuaternions(Eo,a.body),ji.subVectors(l[mn],Th).applyQuaternion(Ls.copy(a.body).invert()),ji.sub(r.position).normalize(),Ls.setFromUnitVectors(Na,ji),Ls.multiply(Eo.setFromAxisAngle(Na,.48)),r.quaternion.slerp(Ls,c),Eo.copy(a.deck).invert();function u(h,f){h.lerp(ji.subVectors(l[f],Ua).applyQuaternion(Eo),c)}for(let h=0;h<2;h++){let f=o[h];u(f.hip,Tr[h]),u(f.knee,ts[h]),a.loose&&(u(f.ankle,Gi[h]),f.boot.position.copy(f.ankle),Ls.setFromUnitVectors(Na,ji.subVectors(f.knee,f.ankle).normalize()),f.boot.quaternion.slerp(Ls,c)),u(f.shoulder,xh[h]),u(f.elbow,yh[h]),u(f.wrist,La[h])}if(c<1){Eh.copy(Na).applyQuaternion(Ao);let h=Ar.add(e.position).dot(Eh),f=ji.copy(Eh).applyQuaternion(Ls.copy(e.quaternion).invert()),d=Th.set(0,.133,.02).applyQuaternion(r.quaternion).add(r.position).applyQuaternion(s.quaternion).add(s.position),g=Math.min(s.position.dot(f)-.14,d.dot(f)-.18);a.loose||(g=Math.min(g,.104*f.y-.916*Math.abs(f.x)-.15*Math.abs(f.z)-.029,.048*f.y-.73*Math.abs(f.x)-.15*Math.abs(f.z)-.03));for(let x of o)g=Math.min(g,x.ankle.dot(f)-.15,x.knee.dot(f)-.13,x.wrist.dot(f)-.1,x.elbow.dot(f)-.1,x.shoulder.dot(f)-.15);h+g<0&&e.position.addScaledVector(Eh,-h-g)}if(a.loose){let{position:h,orientation:f}=a.loose,{deck:d}=i;d.position.copy(h).sub(ji.set(0,Aa,0).applyQuaternion(f)),e.worldToLocal(d.position),d.quaternion.copy(e.getWorldQuaternion(Ls).invert()).multiply(f)}}var Ro=class extends vo{constructor(t){super(t);let e=new lo({side:fe,vertexColors:!0,flatShading:!1}),n=e.clone();n.side=Ri,wb(this.deck,e,this.limbs,n),this.shell=e.clone(),this.pants=e.clone(),this.shell.side=this.pants.side=Ri,this.shell.userData.mipScale=this.pants.userData.mipScale=.34,this.shell.color.set($f),this.pants.color.set(Kf),Tg(this.body,this.shell,e),this.lens=Tb(this.head,n);for(let s of this.limbs)Object.assign(s,Eg(this.rig,this.shell,this.pants,s.s)),s.glove=Eb(this.rig,n,s.s)}reflect(t){this.lens.map?.image!==t.image&&(this.lens.map?.dispose(),this.lens.map=new Ie(t.image),this.lens.map.colorSpace=We,this.lens.map.needsUpdate=!0,this.lens.color.setRGB(2.65,1.8,1.38),this.lens.needsUpdate=!0)}dress(t){for(let e of[this.shell,this.pants])e.map=t,e.color.setRGB(1.22,1.17,1.12),e.needsUpdate=!0}update(t,e){super.update(t,e),t.fall&&Ab(this,t);for(let n of this.limbs)wh(n.top,n.hip,n.knee),wh(n.calf,n.knee,n.ankle),wh(n.upper,n.shoulder,n.elbow),wh(n.lower,n.elbow,n.wrist),n.glove.position.copy(n.wrist),n.glove.quaternion.copy(n.lower.quaternion)}};var Rb={Spin:"Tap Z for one full turn. Steer left to spin the other way.",Backflip:"Tap X to flip backwards. Tap again after one turn for a double.",Frontflip:"Tap V for each frontflip. Leave enough airtime to finish.",Cork:"Tap both together. Wait for the rotation to finish before repeating.","Orbit spin":"Spin while the board circles you. Finish before starting another special.","Rail 360":"Tap Z for one rotation on the rail. You can finish it on the way out."},Cb=[["Spin","Z","Hold for more rotations. Steer left to spin the other way.",{spin:1}],["Backflip","X","Tuck and flip backwards. Hold X for doubles and triples.",{flip:1}],["Frontflip","V","Tip over the nose. Hold V to keep flipping forward.",{flip:-1}],["Indy","C","Reach between your boots. Hold the grab for more points.",{grab:"Indy"}],["Tail grab","\u2190 C","Steer left and reach back for the tail.",{grab:"Tail grab"}],["Nose grab","\u2192 C","Steer right and reach for the nose of the board.",{grab:"Nose grab"}],["Melon","\u2191 C","Tuck and use your front hand to grab the heel edge.",{grab:"Melon"}],["Stalefish","\u2193 C","Brake and grab the heel edge with your back hand.",{grab:"Stalefish"}]],Pb=cs.map((i,t)=>[i.name,String(t+1),i.hint,{special:i.id}]),Ib=[["Cork","Z X","Spin and backflip together. Hold both to add more turns.",{spin:1,flip:1}],["Misty","Z V","Combine a spin and a frontflip to pitch forward off axis.",{spin:1,flip:-1}],["Rodeo","\u2190 Z X","Steer left, spin and backflip together for a reverse cork.",{spin:-1,flip:1}],["McTwist","\u2190 Z V","Steer left and mix a reverse spin with a frontflip.",{spin:-1,flip:-1}],["Rewind flip","X \u2192 V","Tap X, then tap V in the same jump to reverse your rotation.",{rewind:!0}],["Grabbed cork","Z X C","Hold a grab during a cork. Change direction to switch grabs.",{spin:1,flip:1,grab:"Indy"}],["Orbit spin","Z 4","Spin while your board circles you. Tap another number to queue a move.",{spin:1,special:"orbit"}],["Vortex misty","Z V 8","Stack a forward flip, a spin and a vortex. Tap Space in the air to go higher.",{spin:1,flip:-1,special:"vortex"}]],Jf=[["Boardslide","Auto","Ride straight onto the rail. The board turns sideways and lines up for you.",{}],["Rail 360","Z","Spin a full turn without leaving the rail. Hold for a second rotation.",{spin:1}],["Tail press","X","Balance on the tail and lift the nose. Hold X to flip as you leave.",{press:1}],["Nose press","V","Shift your weight forward to press the nose. Try switching to X halfway.",{press:-1}],["Grab slide","C","Crouch low to grab the edge of your board while sliding.",{grab:"Indy"}],["Handplant","B","Kick up onto your hands. Pop off early to finish the move in the air.",{special:"hand"}],["Inverted 360","Z B","Spin while upside down on a rail. The rotation carries into your jump.",{special:"hand",spin:1}],["Press to flip","X Space","Hold a tail press and tap Space to pop into a backflip.",{press:1,pop:!0}]],Ag=[["Basics",Cb,"Tap once or hold to repeat. Your board levels out to land."],["Wild",Pb,"Hold B to chain wild tricks or tap the numbers in any order."],["Combos",Ib,"Mix moves on one jump. Tap Space in the air for a second boost."],["Rails",Jf,"Steer onto a rail to slide. Use Space to launch and finish your combo in the air."]],Lb=[...Ag.slice(0,3),["Rails",[["Gap grind","G","Tap G on the wall to catch the lit rail. Ride off for a backflip into the next pipe.",{gap:!0,pop:!0}],["Rail hop","G","Tap G on a rail to flip onto the pink line. Aim with \u2190 or \u2192. A gold hop clears an extra crossing.",{gap:!0,hop:!0,pop:!0}],...Jf.slice(1,3),...Jf.slice(4,-1),["Nose to flip","V Space","Press V on the rail, then hit Space on gold to launch a frontflip.",{gap:!0,press:-1,pop:!0,flip:-1}]],"Holding G? Tap Space to hop. Release G and tap Space to drop into the next pipe."]],Db={center:()=>0,slope:()=>0,bank:()=>0},kb={s:-5,len:10,curve:!1};function Zf(i=!1,t=!1){let e=new oi;function n(s,r,o,a,l=0,c=6.5,u=0){let h=new Ee(new ws(r,o,c),new me({color:s}));h.position.set(l,a,u),e.add(h)}n(t?"#bb1b81":i?"#15617d":"#6639d8",1.26,.35,-.24),n("#091832",1.28,.1,-.05);for(let s of[-1,1])n(t?"#ff69cb":i?"#47ffdb":"#ffe31e",.14,.021,.004,s*.57);return i&&!t&&n("#ffd610",1.29,.18,-.07,0,1.82,-2.34),e}var Fa=i=>Ue*(i*.55+kt(i)*.45),jf=class{constructor(t){this.canvas=document.createElement("canvas"),this.canvas.setAttribute("aria-hidden","true"),this.draw=new To(this.canvas),this.draw.setSize(560,346),this.scene=new or,this.scene.fog=new rr("#b5ddf8",32,120);let e=new Rs(16777215,1);e.position.set(5,8,-4),this.scene.add(e),this.sky=new Image,this.sky.src=t("clouds.webp");let n=new Ie(this.sky);n.repeat.set(.69,.93),n.offset.set(.14,.055),this.scene.background=n,this.camera=new ri(36,560/346,.05,28),this.camera.position.set(.5,1.22,-4.91),this.camera.lookAt(0,.81,0),this.rider=new Ro(this.scene),new cr().load(t("shell.webp"),s=>{s.colorSpace=We,this.rider.dress(s),this.refresh?.()}),this.ride=new So(Db),this.flight=ml("xl",!1),this.grind=us(),this.rail=Zf(),this.gap=Zf(!0),this.target=Zf(!0,!0),this.scene.add(this.rail,this.gap,this.target)}render(t,e,n){if(!this.sky.naturalWidth)return;let s=O((e-.105)/.79,0,1),r=t.hop?0:t.gap?.21:0,o=t.hop?.23:t.gap?.55:.29,a=t.hop?.77:1,l=s<r,c=!!t.pop&&s>o&&(s<a||!t.hop),u=n&&!c&&!l,h=this.ride;if(h.rail=u?kb:null,h.grind=u?this.grind:null,h.air=u?null:this.flight,this.rider.slide=u?1:0,this.rider.rise=u?0:1,this.rail.visible=n&&!t.gap,this.gap.visible=!!t.gap,this.target.visible=!!t.hop,this.gap.position.set(0,0,0),this.gap.rotation.y=0,t.hop){let g=kt(O((s-o)/(a-o),0,1)),x=(s-.5)*7.4;this.gap.rotation.y=.42,this.target.rotation.y=-.42,this.gap.position.set(Math.tan(.42)*(x+3.8)-g*3.4,0,x+3.8),this.target.position.set(-Math.tan(.42)*(x-3.8)+(1-g)*3.4,0,x-3.8)}else t.gap&&(this.gap.position.z=6.5*((s-r)/(o-r)-.5));l?s/=r:c?s=(s-o)/(a-o):t.gap&&(s=O((s-r)/(o-r),0,1)),this.rail.position.z=c?6.9*s:0,h.h=l||c?Math.sin(s*Math.PI)*(t.gap?1:.7):0,this.camera.position.set(t.gap?3.65:n?1.92:.5,(n?1.72:1.22)+h.h,t.gap?-3.86:-4.91),this.camera.lookAt(0,(n?.75:.81)+h.h,0);let f=u?h.grind:h.air;u?f.press=(t.press||0)*kt(Math.min(1,s*(t.pop?6:4),t.pop?1:(1-s)*4)):f.entryPress=c&&t.press||0;let d=t.rewind?s<.5?Fa(s*2):-Fa(s*2-1):(t.flip||0)*Fa(s);f.spin.angle=(t.spin||0)*Fa(s),f.spin.duration=t.spin?1:0,u||(f.flip.angle=l?0:c?(t.flip||1)*Fa(s):d,f.flip.duration=f.flip.angle?1:0),f.grip=t.grab,f.gripPose=t.grab?kt(Math.min(1,s*4,(1-s)*4)):0,f.special=hs[t.special],f.specialTime=s,f.specialLength=1,f.t=c?s:e*Ue/4,h.time=e*Ue/4,this.rider.update(this.ride,1/30),this.rider.reflect(this.scene.background),this.draw.render(this.scene,this.camera)}},Ds;function Rg(i,t,e=!1){let n=e?Lb:Ag;Ds??(Ds=new jf(i));let s=S=>document.getElementById(S),r=s("bookTabs"),o=s("bookList"),a=s("screen"),l=s("bookMotion"),c=s("previewTime");a.prepend(Ds.canvas);let u=1,h=0,f,d,g,x=!t.lowMotion;function p(){Ds.render(n[u][1][h][3],f,u===3),c.style.transform="scaleX("+f+")"}function m(S){x&&S-d>=1e3/40&&(f=(f+Math.min(S-d,100)/(u===2||u===3?2640:2150))%1,d=S,p()),x&&(g=requestAnimationFrame(m))}function y(S){h=S;let[T,A,I]=n[u][1][h];s("previewName").textContent=T,s("previewKeys").textContent=A,s("previewDesc").textContent=t.difficulty==="pro"&&Rb[T]||I,[...o.children].forEach((M,b)=>M.setAttribute("aria-pressed",b===h)),f=x?0:.45,d=performance.now(),p()}function _(S,T=0){u=S;let[,A,I]=n[u];[...r.children].forEach((M,b)=>M.setAttribute("aria-pressed",S===b)),s("bookHint").textContent=t.difficulty==="pro"?"Tap once per move. Finish, release, then land on green. A boost can save a late trick.":t.difficulty==="sport"&&S===0?"Hold to repeat. Release before landing. Gold earns 25% extra.":I,o.innerHTML=A.map(([M,b])=>`<button><span>${M}</span><kbd>${b}</kbd></button>`).join(""),[...o.children].forEach((M,b)=>M.onclick=()=>y(b)),y(T)}function v(){l.setAttribute("aria-label",x?"Pause demo":"Play demo"),l.innerHTML=`<svg><use href="#i-${x?"pause":"play"}"/></svg>`,cancelAnimationFrame(g),d=performance.now(),x&&(g=requestAnimationFrame(m))}return l.onclick=()=>{x=!x,v()},r.innerHTML=n.map(([S])=>"<button>"+S+"</button>").join(""),[...r.children].forEach((S,T)=>S.onclick=()=>_(T)),Ds.refresh=Ds.sky.onload=p,e?_(3):_(1,3),v(),{stop(){cancelAnimationFrame(g),Ds.refresh=Ds.sky.onload=null},key(S){let T=Number(S.match(/^(?:Digit|Numpad)([1-8])$/)?.[1]),A=["KeyZ","KeyX","KeyV","KeyC"].indexOf(S);if(e&&S==="KeyG")_(3);else if(T)_(1,T-1);else if(A!==-1)_(0,A);else if(S==="KeyB")_(1,u===1?(h+1)%8:3);else if(S==="ArrowDown"||S==="ArrowUp")y((h+(S==="ArrowDown"?1:7))%8);else if(S==="ArrowLeft"||S==="ArrowRight")_((u+(S==="ArrowRight"?1:n.length-1))%n.length);else return!1;return!0}}}var Ig=Math.round(5/ii),Rr=3*Ig+1,Cg=(i,t)=>Object.assign(Object.create(Object.getPrototypeOf(i)),i,t),Pg=(i,t)=>t?.size===i.size?t:new Set(i);function Ch(i,t){let{air:e,grind:n,pipe:s}=i;return Cg(i,{collected:Pg(i.collected,t?.course===i.course?t.collected:null),flow:i.flow&&{...i.flow},taps:{...i.taps},spent:{...i.spent},stats:{...i.stats},bank:{...i.bank},parkStats:i.parkStats&&{...i.parkStats},ramp:i.ramp&&{...i.ramp},balance:i.balance&&{...i.balance},air:e&&{...e,spin:{...e.spin},flip:{...e.flip},grabs:e.grabs.slice(),tricks:e.tricks.slice(),queue:e.queue.slice(),...e.approach&&{approach:{...e.approach}}},grind:n&&{...n,spin:{...n.spin},moves:n.moves.slice(),...n.incoming&&{incoming:{...n.incoming,queue:n.incoming.queue.slice()}}},pipe:s&&Cg(s,{visited:Pg(s.visited,t?.pipe?.visited)})})}var Ph=class{constructor(t,e){this.buffer=new Array(Rr),this.head=-1,this.size=0,this.record(t,e)}get steps(){return Math.min(Ig,this.size-1)}at(t){return this.buffer[(this.head-Math.min(this.size-1,Math.max(0,t))+Rr)%Rr]}record(t,e){if(t.finished)return;let n=Ch(t,this.buffer[this.head]?.ride);this.head=(this.head+1)%Rr,this.size=Math.min(Rr,this.size+1),this.buffer[this.head]={ride:n,start:e.start.slice(),flight:e.flight,flightEnd:e.flight?.length,last:e.last,lastEnd:e.last?.frames.length,best:e.best,bestEnd:e.best?.frames.length,longest:e.longest,remaining:e.remaining}}restore(t,e){let n=this.steps;if(!n)return 0;let s=this.at(n);Object.assign(t,Ch(s.ride)),e.start=s.start.slice(),e.flight=s.flight,e.last=s.last,e.best=s.best,e.longest=s.longest,e.remaining=s.remaining,e.flight&&(e.flight.length=s.flightEnd),e.last&&(e.last.frames.length=s.lastEnd),e.best&&(e.best.frames.length=s.bestEnd);for(let r=0;r<n;r++)this.buffer[this.head]=void 0,this.head=(this.head+Rr-1)%Rr;return this.size-=n,n*ii}};function Qf(i){let{course:t,s:e,x:n,h:s,vh:r,time:o,turn:a,squat:l,brake:c,tuck:u,edge:h,yaw:f,skid:d,along:g,across:x,rail:p,air:m}=i,y=i.ramp?{...i.ramp}:null,_=m&&{t:m.t,remaining:m.remaining,line:m.line,landingGrade:m.landingGrade,landingCross:m.landingCross,hop:m.approach?.hop,railYaw:m.railYaw,kickTime:m.kickTime,grip:m.grip,gripPose:m.gripPose,spin:{...m.spin},flip:{...m.flip},special:m.special,specialTime:m.specialTime,specialLength:m.specialLength,boosted:m.boosted,transfer:m.transfer,alley:m.alley,combo:m.combo,move:m.move,entryPress:m.entryPress,edge:m.edge},v=i.grind&&{...i.grind,moves:[...i.grind.moves],spin:{...i.grind.spin}},S=i.pipe&&{angle:i.pipe.angle,crouch:i.pipe.crouch,height:i.pipe.height,direction:i.pipe.direction,lane:i.pipe.lane};return{course:t,first:i.first,s:e,x:n,h:s,vh:r,time:o,turn:a,squat:l,brake:c,tuck:u,edge:h,yaw:f,skid:d,along:g,across:x,rail:p,air:_,grind:v,ramp:y,pipe:S,balance:i.balance&&{angle:i.balance.angle,corrected:i.balance.corrected},preview:i.flow?.next,crash:i.crash,fall:i.fall}}var Lh=class{constructor(){this.start=[],this.flight=null,this.last=this.best=this.longest=null,this.remaining=0}event(t,e){if(t==="jump"||t==="stunt")this.flight=this.start,this.start=[],this.remaining=0;else if(t==="crash"){let n=(this.flight||this.start).slice(-Math.round(1.85/ii)),s=n.at(-1);s&&(this.last={frames:n,fall:e,wall:s.pipe?{side:s.pipe.direction,transfer:s.air?.transfer}:null}),this.start=[],this.flight=null,this.remaining=0}else t==="score"&&e.moves&&this.flight?.length&&(this.last={frames:this.flight,...e},(!this.best||this.last.pts>this.best.pts)&&(this.best=this.last),this.flight=null,this.remaining=e.wall?85:34)}playable(t){if(!t.fall||!this.last?.fall)return this.last;let e=Ch(t);e.emit=()=>{};let n=this.last.frames.slice();for(;e.fall;)e.step(ii),e.fall&&n.push(Qf(e));return{...this.last,frames:n}}rememberFall(t){(!this.longest||t.frames.at(-1).fall.distance>this.longest.frames.at(-1).fall.distance||t.fall===this.longest.fall&&t.frames.length>this.longest.frames.length)&&(this.longest=t)}record(t){if(t.crash){this.last?.fall&&(this.last.frames.push(Qf(t)),this.longest!==this.last&&this.rememberFall(this.last));return}if(t.finished&&!this.remaining)return;let e=Qf(t);(t.air||t.balance||t.rail?.bridge||t.rail?.stunt)&&this.flight?this.flight.push(e):(this.flight=null,this.start.push(e),!t.rail&&this.start.length>(t.pipe?100:28)&&this.start.shift(),this.remaining>0&&(this.last.frames.push(e),this.remaining--))}},Xe=i=>document.getElementById(i),Lg=["Orbit","Side","Chase"],Ih=[.25,.5,1],Ub=["\xBC\xD7","\xBD\xD7","1\xD7"],Dg=(i,t)=>{i.textContent!==t&&(i.textContent=t)},Dh=class{constructor(t,e,n,s,r){this.mountain=t,this.clip=e,this.side=e.stunt?.hand||(e.wall?-e.wall.side:e.frames[0].x>0?-1:1),this.fallSide=e.fall&&e.frames.at(-1).pipe?.direction,this.exit=s,this.onImpact=r,this.camera=t.settings.lowMotion?1:0,this.speed=1,this.time=0,this.duration=(e.frames.length-1)*ii,this.scrub=Xe("timeline"),this.scrub.max=e.frames.length-1,this.scrub.oninput=()=>{this.pause(),this.seek(this.scrub.valueAsNumber*ii)};let o=Xe("filmParts");if(e.fall){let{reason:a,rail:l,bonus:c}=e.fall;Xe("filmName").textContent=l?"Rail wipeout":"Wipeout",Xe("filmStats").textContent=zo[a]+(e.fall.angle?"  \xB7  "+e.fall.angle+"\xB0":""),Xe("filmPoints").textContent=c?"\u2212"+c.toLocaleString("en-US")+" bonus":"Combo broken";let u=e.frames.at(-1).fall,h=u?.stoppedAt?"  \xB7  "+u.stoppedAt.toFixed(2)+" s to stop":"";o.textContent=u?Math.round(u.distance)+" m tumble  \xB7  "+u.contacts.length+(u.contacts.length===1?" impact":" impacts")+h:"Rewind five seconds to try again"}else{let a=e.wall?.transfer,l=e.wall?.rail?.rails;Xe("filmName").textContent=e.stunt?e.stunt.name:e.gap?e.gap.name+" \xB7 "+e.gap.width+" m":a?"Pipe "+(a.from+1)+" \u2192 "+(a.to+1)+" \xB7 "+(l>1?l+" rails":a.rail?a.rail.name:a.distance+" m"):n?"Best trick":"Last trick",Xe("filmPoints").textContent="+"+e.pts.toLocaleString("en-US"),o.textContent=Go(e.parts).join(" + "),Xe("filmStats").textContent=(e.saved?"Saved "+e.saved+"\xB0  \xB7  ":"")+e.moves+(e.moves===1?" move":" moves")+"  \xB7  "+e.time.toFixed(2)+" s air"+(e.wall?"  \xB7  "+e.wall.above.toFixed(1)+" m":"")}o.classList.toggle("long",o.textContent.length>130),o.scrollTop=0,Xe("exitReplay").onclick=s,Xe("replayPlay").onclick=()=>this.toggle(),Xe("angle").onclick=()=>this.view(),Xe("rate").onclick=()=>this.rate(),this.mountain.beginReplay(),this.buttons(),this.seek(0),this.play(),Xe("replayPlay").focus({preventScroll:!0})}buttons(){let t=this.playing?"Pause replay":"Play replay";Xe("replayPlay").setAttribute("aria-label",t),Xe("replayPlay").innerHTML=`<svg><use href="#i-${this.playing?"pause":"play"}"/></svg>`,Xe("angleName").textContent=Lg[this.camera],Xe("rate").textContent=Ub[this.speed],Xe("rate").setAttribute("aria-label","Playback speed, "+Ih[this.speed]+" times")}seek(t){this.time=O(t,0,this.duration);let e=Math.round(this.time/ii);this.scrub.value=e,this.scrub.style.setProperty("--progress",this.time/this.duration*100+"%"),this.scrub.setAttribute("aria-valuetext",this.time.toFixed(2)+" seconds");let n=this.clip.frames[e],s=n.air,r=n.grind?Wo(n.grind,!0).join(" + ")||"Boardslide":"";n.rail?.stunt&&(r=n.rail.name+" \xB7 "+Math.floor(n.grind.distance)+" m"+(r==="Boardslide"?"":" \xB7 "+r)),n.rail?.bridge&&(r=n.rail.name+" \xB7 "+Math.floor(n.grind.distance)+" m \xB7 "+r),s&&(r=[Fr(s,!0),s.gripPose>.26?s.grip:"",s.special?.name].filter(Boolean).join(" + "),s.hop&&(r=(r?r+" \u2192 ":"Hop to ")+s.transfer.rail.name),!r&&s.transfer&&(r=s.transfer.steps===2?"Double transfer":"Transfer"),r||(r=s.combo?"Landing":"Takeoff")),n.balance?r=n.balance.corrected?"Countersteer":"Skid":this.clip.saved&&!s&&!n.rail&&this.time>this.clip.time&&(r="Saved!"),n.crash&&(r=n.fall.loose&&!n.fall.stoppedAt?"Board off!":"Wipeout!"),Dg(Xe("filmMove"),r),Dg(Xe("filmClock"),this.time.toFixed(2)+" s"),this.mountain.renderReplay(n,this.time/this.duration,this.camera,this.side,this.clip.wall?.transfer,this.clip.stunt,this.fallSide)}view(){this.camera=(this.camera+1)%Lg.length,this.buttons(),this.seek(this.time)}rate(){this.speed=(this.speed+1)%Ih.length,this.buttons()}play(){if(this.playing)return;this.time>=this.duration&&(this.time=0),this.playing=!0,this.buttons();let t=performance.now(),e=n=>{if(!this.playing)return;let s=this.time+O(n-t,0,100)*.001*Ih[this.speed];if(t=n,this.clip.fall){let r=this.clip.frames.at(-1).fall;for(let o of r.impacts){let a=this.duration-r.age+o.time;this.time<a&&s>=a&&this.onImpact?.(o,Ih[this.speed])}}this.seek(s),s>=this.duration?this.pause():this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}pause(){this.playing=!1,cancelAnimationFrame(this.raf),this.buttons()}toggle(){this.playing?this.pause():this.play()}key(t){let e=t.code;if(!(e==="Tab"||e==="Enter"||e==="NumpadEnter")){if(t.preventDefault(),e==="ArrowLeft"||e==="ArrowRight"){this.pause(),this.seek(this.time+(e==="ArrowLeft"?-.075:.075));return}t.repeat||((e==="Escape"||e==="KeyY")&&this.exit(),(e==="Space"||e==="KeyP")&&this.toggle(),e==="KeyC"&&this.view(),e==="KeyS"&&this.rate(),(e==="Home"||e==="End")&&(this.pause(),this.seek(e==="Home"?0:this.duration)))}}close(){this.pause();for(let t of["exitReplay","replayPlay","angle","rate"])Xe(t).onclick=null;this.scrub.oninput=null,this.mountain.endReplay()}};var Ba=Math.PI/180,Nb=i=>Math.max(-1,Math.min(1,i));function td(i,t,e){let n=e===90?t:e===270?-t:e===180?-i:i;return Math.asin(Nb(n))/Ba}function Fb({beta:i,gamma:t},e){return Number.isFinite(i)?e===90||e===270?td(0,Math.sin(i*Ba),e):Number.isFinite(t)?td(Math.cos(i*Ba)*Math.sin(t*Ba),Math.sin(i*Ba),e):null:null}function kg(i,t,e=1){if(!i||![i.x,i.y,i.z].every(Number.isFinite))return null;let n=Math.hypot(i.x,i.y,i.z);return n<6||n>14?null:td(-e*i.x/n,e*i.y/n,t)}var Co={relaxed:28,normal:20,quick:14};function Bb(i,t){let e=2+t*.06,n=Math.min(1,Math.max(0,(Math.abs(i)-e)/(t-e)));return n?Math.sign(i)*n*(.68+.32*n):0}var kh=class{constructor(t,e,n,s=window){this.host=s,this.change=t,this.preview=e,this.range=Number(Co[n])||Co.normal,this.state="off",this.session=0,this.center=null,this.keys={},this.reset(),this.orient=r=>this.read(Fb(r,this.angle()),"deviceorientation"),this.motion=r=>{let o=r.accelerationIncludingGravity;if(!this.polarity&&kg(o,0)!==null){let a=this.angle(),l=a===90?o.x:a===270?-o.x:a===180?-o.y:o.y;this.polarity=Math.sign(Math.abs(o.z)>5?o.z:l)}this.read(kg(o,this.angle(),this.polarity||1),"devicemotion")},this.rotate=()=>{this.reset(),this.center=null,this.rotation=this.angle(),this.preview(0),clearTimeout(this.turnTimer),this.timeout??(this.timeout=setTimeout(()=>this.stop("silent"),3e3)),this.turnTimer=setTimeout(()=>{this.turnTimer=null,this.value!==null&&this.read(this.value,this.source)},300)}}angle(){let t=this.host.screen.orientation?.angle??this.host.orientation;return t==null?this.host.innerWidth>this.host.innerHeight?90:0:(t+360)%360}get active(){return this.state==="on"}setState(t){this.state=t,this.change(t)}reset(){this.value=null,this.filtered=this.axis=this.side=0}async enable({prompt:t=!0}={}){let e=this.host;if(!e.isSecureContext||!(e.DeviceOrientationEvent||e.DeviceMotionEvent)){this.stop("unavailable");return}if(this.active||this.state==="waiting"){this.listen();return}if(this.state==="asking")return;let n=++this.session,s=e.DeviceOrientationEvent?.requestPermission?e.DeviceOrientationEvent:e.DeviceMotionEvent;if(typeof s?.requestPermission=="function"){if(!t){this.setState("auto");return}this.setState("asking");let r;try{r=await s.requestPermission()}catch{}if(this.session!==n)return;if(r!=="granted"){this.stop("denied");return}}this.setState("waiting"),this.listen()}listen({dropIn:t=!1}={}){if(t&&this.state==="silent"&&this.setState("waiting"),this.host.document?.hidden||!(this.active||this.state==="waiting")||((!this.listening||t&&this.timeout)&&(clearTimeout(this.timeout),this.timeout=setTimeout(()=>this.stop("silent"),3e3)),this.listening))return;let e=this.host;if(this.listening=!0,this.rotation!==this.angle()&&(this.center=null),this.rotation=this.angle(),e.screen.orientation?.addEventListener?.("change",this.rotate),e.addEventListener("orientationchange",this.rotate),e.DeviceOrientationEvent&&e.addEventListener("deviceorientation",this.orient),e.DeviceMotionEvent){let n=()=>e.addEventListener("devicemotion",this.motion);!e.DeviceOrientationEvent||this.source==="devicemotion"?n():this.fallback=setTimeout(n,1100)}}suspend(){let t=this.host;clearTimeout(this.timeout),clearTimeout(this.fallback),clearTimeout(this.turnTimer),this.timeout=this.turnTimer=null,this.listening=!1,this.reset(),t.removeEventListener("deviceorientation",this.orient),t.removeEventListener("devicemotion",this.motion),t.removeEventListener("orientationchange",this.rotate),t.screen.orientation?.removeEventListener?.("change",this.rotate)}stop(t="off"){this.session++,this.suspend(),this.center=this.polarity=this.source=null,this.setState(t)}read(t,e){if(this.listening){if(t===null){this.reset(),this.preview(0),this.timeout??(this.timeout=setTimeout(()=>this.stop("silent"),3e3));return}this.timeout&&(e==="deviceorientation"?this.host.removeEventListener("devicemotion",this.motion):this.host.removeEventListener("deviceorientation",this.orient),this.source=e),clearTimeout(this.timeout),clearTimeout(this.fallback),this.timeout=null,this.angle()!==this.rotation&&this.rotate(),this.value=t,!this.turnTimer&&(this.center===null&&(this.center=Math.abs(t)<(this.active?5:25)?t:0),this.active||this.setState("on"),this.preview(this.target))}}get target(){return this.center===null||this.value===null?0:Bb(this.value-this.center,this.range)}recenter(){return this.value===null||this.turnTimer?!1:(this.center=this.value,this.filtered=this.axis=this.side=0,this.preview(0),!0)}sample(t,e,n){let s=this.target;this.filtered+=(s-this.filtered)*(1-Math.exp(-t*24));let r=this.filtered;Math.abs(r-this.axis)>.04&&(this.axis=Math.round(r*16)/16);let o=this.side;if(this.side=Math.abs(r)>.19?Math.sign(r):r*o>.09?o:0,e.left||e.right)return e;let a=Object.assign(this.keys,e);return a.axis=this.axis,a.left=this.side<0,a.right=this.side>0,this.side&&this.side!==o&&n.press(a.left?"left":"right",a),a}};var Ob=[[5.6,4.7,-4.3],[-6,3.55,-3.3],[4.5,6,-3],[5.2,6,-3.7],[5.6,6,-3],[-5.8,4.6,-3.5],[-6,4.35,-3.6]],ks=i=>Ob[i.index];function Ug(i,t){let e=t.index===1||t.index>=5,n=t.index===2||t.index===4,{key:s,back:r,ambient:o}=i;s.position.set(...ks(t)),s.color.set(t.sun),s.intensity=n?2.36:e?3.67:3.12,o.color.set(n?"#bcdafe":e?"#ffedfc":"#eaf4ff"),o.groundColor.set(n?"#7c9adc":e?"#a6b6de":"#b6cefc"),o.intensity=n?1.63:1.94,r.position.set(-s.position.x,1.7,2.6),r.color.set(n?"#88eaff":e?"#c3d9ff":"#e2f3ff"),r.intensity=n?1.35:1.1}var zb=[[.8596,.7633,.54,"#ffecd2",.28],[.0752,.3644,.72,"#ffa056",.48],null,null,[.8492,.7179,.39,"#bed8ff",.25],[.1903,.4518,.61,"#ffad62",.45],[.0777,.7852,.6,"#ffb673",.37]],Uh=class{constructor(t){let e=Ke(128,128,s=>{let r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#fff"),r.addColorStop(.068,"#ffffffcb"),r.addColorStop(.18,"#ffffff6a"),r.addColorStop(.49,"#ffffff25"),r.addColorStop(1,"#ffffff00"),s.fillStyle=r,s.fillRect(0,0,128,128)}),n=new me({map:e,blending:hn,transparent:!0,depthWrite:!1,fog:!1});this.mist=new Ee(new Ii(1,1),n),this.mist.renderOrder=-2,t.add(this.mist)}update(t,e,n){let{mist:s}=this;s.visible=!1;let r=zb[t.index];if(!r)return;let[o,a,l,c,u]=r,h=(o-n.offset.x)/n.repeat.x-.5,f=(a-n.offset.y)/n.repeat.y-.5;if(Math.abs(h)>.5+l*.5/e.aspect||Math.abs(f)>.5+l*.5)return;let d=68,g=2*d/e.projectionMatrix.elements[5];s.visible=!0,s.position.set(h*e.aspect*g,f*g,-d).applyQuaternion(e.quaternion).add(e.position),s.quaternion.copy(e.quaternion),s.scale.setScalar(g*l),s.material.color.set(c),s.material.opacity=u}};function Ng(i,t,e){let n=Math.abs(t),s=O((n-12.7)*.165,0,1),r=Math.sign(t*ks(i)[0]),o=.036*Math.sin(.31*t-.097*e)+.034*Math.sin(.17*t+.268*e),a=.5+.28*Math.cos(.181*t+.076*e)+.22*Math.sin(.114*t-.126*e),l=kt(O((n-5)/14,0,1)),u=(i.index===2?.55:i.index===1?.22:.23)+o+a*(.11+.13*l);return u+=l*(.23+.077*Math.sin(e*.31))+(r>0?.44:-.35)*s,(i.index===1||i.megaPark)&&(u+=.26*kt(O((a-.56)*2.6,0,1))),i.index===2&&(u-=.38*Math.exp(-((e%80-39)**2/250+t*t/110))),se(i.snow,i.shade,O(u,0,1))}function Fg(i,t,e,n,s){let[r,o]=ks(i),a=e+(26-t*Math.sign(r))*o/Math.abs(r)-18,l=kt(O((a+4)/8,0,1)),c=Math.cos(n)*o-Math.sin(n)*r,u=O(c/Math.hypot(r,o),0,1),h=i.index===4?.18*Math.cos(s*.157-t*.058):0,f=.92-(.2+.69*u)*l+h+.035*Math.sin(s*.32+t*.25);return se(i.snow,i.shade,O(f,0,1))}function Bg(i,t){i.uniforms.sunVector={value:t.position},i.vertexShader=`varying vec3 toCamera;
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
    `)}function Og(i,t){i.uniforms.sunVector={value:t.position},i.vertexShader=`varying vec3 parkPosition;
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
    `)}var Cr="#1d2c40",Hb="#99aac2",Oa="#ffb11b",Vb="#55ffe0",zg={front:"#8492a7",side:"#374963",top:"#e3ecf7"},Us=25;function za(i,t,e){let{x:n,s,h:r}=Ui(t,e),{dx:o}=Sl(t,e),a=1/Math.hypot(1,o);return(l,c=0)=>[n+l*a,i.slope(s)+r+c,-s+l*o*a]}function Gb(i,t,e,n){let s=za(e,n,0),r=se(n.color,Cr,.34),o=e.bank(n.mid),a=Bt.gap/2-(Bt.radius-o)/1.75-.04,[l,c,u]=ks(e),h=(g,x)=>[n.mid+O(g-n.mid,-a,a),o+e.slope(x)+.055,-x],f=(g,x)=>{let{x:p,h:m,s:y}=Ui(n,g),_=(m-o)/(c+e.slope(u));return h(p-l*_+x*.64,y+u*_)},d="#2f3966";for(let g=1;g<=Us;g++){let x=g/Us,p=(g-1)/Us,m=za(e,n,x),y=p>=Ni,_=.43+.29*Math.cos((x-.5)*8+n.dir);i.finish("steel",s(-.34),s(.34),m(.34),m(-.34),y?Oa:se(Cr,"#abbaca",_),Vi(g-1),Vi(g));for(let v of[-1,1]){let S=v*.34,T=v*.44,A=v===1?Hb:"#f4f7ff";i.quad(s(S),s(T,-.075),m(T,-.075),m(S),y?"#ffec8b":A),i.finish("paint",s(T,-.075),s(S,-.42),m(S,-.42),m(T,-.075),y?Oa:r,Vi(g-1),Vi(g))}if(g===1||g===Us){let v=g===1?s:m;i.quad(v(-.44),v(.44),v(.34,-.42),v(-.34,-.42),y?Oa:Cr)}t.band(f(p,-1),f(p,1),f(x,1),f(x,-1),d),s=m}for(let g of[.04,.28,.5,.72,.96]){if(n.dir<0&&g===.5)continue;let{x,s:p,h:m}=Ui(n,g),y=e.slope(p)+e.bank(x),_=e.slope(p)+m-.31;i.box(x,(_+y)*.5,-p,.28,_-y,.3,zg),i.box(x,y+.08,-p,.83,.34,.82,Cr);let v=(A,I)=>h(x-l*A,p+u*A+I*.28),S=(m-o)/(c+e.slope(u));t.band(v(0,-1),v(0,1),v(S,1),v(S,-1),d);let T=_-.24;i.quad([x-.3,T,-p+.18],[x+.3,T,-p+.18],[x+.39,_,-p+.18],[x-.39,_,-p+.18],zg.side)}}function Hg(i,t,e,n,s){for(let r=0;r<i.pipes-1;r++){let o=new te,a=new te;for(let l=t/Yi;l<(t+e)/Yi;l++)for(let c of[-1,1])Gb(o,a,i,Ml(i,r,l,c));o.mesh(n.static,s),a.mesh(n.shade||n.static,s)}}function Vg(i,t,e,n=!1){let s=n?"#ff52c6":Vb,r=new te,o=za(i,t,0);for(let a=1;a<=Us;a++){let l=za(i,t,a/Us),c=!n&&(a-1)/Us>=Ni,u=c?Oa:s;r.finish("steel",o(-.33,.018),o(.33,.018),l(.33,.018),l(-.33,.018),c?"#ffb21b":n?"#cb1c98":"#1975a6",Vi(a-1),Vi(a));for(let h of[-1,1]){let f=h*.34,d=h*.47;r.quad(o(f,.028),o(d,.01),l(d,.01),l(f,.028),u),r.quad(o(d,.01),o(d,-.16),l(d,-.16),l(d,.01),c?"#fffdbc":s),r.quad(o(d,-.16),o(d,-.27),l(d,-.27),l(d,-.16),Cr)}if(a%2===0){let h=za(i,t,(a-.5)/Us),f=c?Cr:"#f7ffff";r.tri(o(-.31,.051),o(.31,.051),h(0,.051),f)}o=l}if(n){let a=i.slope(t.s)+Ui(t,0).h;for(let l=0;l<2;l++){let c=(u,h)=>[t.x+u,a+2.42+l*.89+h,-t.s];for(let u of[-1,1])r.quad(c(0,0),c(u*1.18,.55),c(u*1.18,.96),c(0,.42),l?"#fff1fb":s)}}for(let[a,l]of n?[[0,s]]:[[0,s],[Ni,Oa]]){let{x:c,h:u,s:h}=Ui(t,a);for(let f of[-1,1]){let d=i.slope(h)+u,g=c+f*1.49;r.box(g,d+.35,-h,.18,1.65,.18,Cr),r.box(g,d+1.06,-h,.23,.99,.22,l),r.box(g,d+1.57,-h,.23,.12,.23,"#ffffff")}}return r.mesh(e)}var{radius:yn,flat:xn,rim:vn,arc:Qi}=Bt,Li="#0c1b49",Ha="#3065db",Wb="#c9edff",ed="#ffdd09",id=(i,t)=>t>0?i.flags:i.second;function Wg(){return Ke(1024,128,(i,t,e)=>{i.fillStyle="#0e1947",i.fillRect(0,0,t,e),i.font="italic 900 112px Race,sans-serif",i.textAlign="right",i.fillStyle="white",i.fillText("POWDER",535,103),i.textAlign="left",i.fillStyle=ed,i.fillText("RUSH",545,103);for(let n of[-1,1])for(let s=0;s<3;s++){let r=t*.5+n*(321+s*49);Qe(i,s===0?ed:"#7eb8ff",[r-16,0,r+14,0,r-11,128,r-41,128])}})}function qb(i,t,e,n,s){let r=[0,4,xn],o=t.colors?24:32;for(let l=1;l<=o;l++)r.push(xn+(Qi-xn)*l/o);let a=r.map(l=>({...Ti(l),q:l}));for(let l of[-1,1]){let c=[...a];if(s.includes(l))for(let h of[2,6,12,25,45,72,130,240])c.push({x:vn+h,h:t.bank(vn+h),q:Qi+h,angle:0});let u;for(let h=e;h<=e+n;h+=t.colors?10:5){let f=c.map(({x:d,h:g,q:x,angle:p})=>{let m=O((d-vn-5)/20,0,1),y=m*(Math.cos(h*.14+x)*.57-.15),_=d>vn?se(t.snow,t.shade,.17+.38*m):Fg(t,l*d,g,l*p,h);return[[l*d,t.slope(h)+g+y,-h],_,[x*l/16,h/16]]});if(u)for(let d=1;d<f.length;d++)for(let g of[u[d-1],u[d],f[d],f[d],f[d-1],u[d-1]])i.vertex(...g);u=f}}}function Xb(i,t,e,n,s){let r=id(t,s),o=(l,c,u=.038)=>{let{x:h,h:f,angle:d}=Ti(l);return[s*(h-u*Math.sin(d)),t.slope(c)+f+u*Math.cos(d),-c]};function a(l,c,u,h=e,f=e+n){i.quad(o(l,h),o(l+c,h),o(l+c,f),o(l,f),u)}a(xn-.14,.19,"#7ab5f3"),a(xn+.22,.07,"#a6d0ff"),a(Qi-1.05,.15,Ha),a(Qi-.64,.63,r),a(Qi-.68,.06,Li),t.colors&&(a(Qi-2.45,1.24,se(r,t.shade,.14)),a(Qi-2.65,.21,Li),a(xn+.39,.14,r)),a(Bt.popLine-.28,.45,"#368fff"),a(Bt.popLine+.21,.13,"#f0fcff");for(let l=e;l<e+n;l+=20){let c=t.colors?2:1;for(let u=xn;u<Qi-.9;u+=c){let h=Math.min(Qi-.9,u+c),d=u<=xn+1||u>=Qi-4?"#498af8":"#91c1ff";i.quad(o(u,l),o(u,l+.32),o(h,l+.32),o(h,l),se(d,t.shade,.36))}for(let u=0;u<5;u++){let h=l+u*4;a(Qi-1.52,.46,Li,h,h+.17),a(xn-(u?.47:1.12),u?.3:.94,Ha,h,h+.16)}for(let u=0;u<3;u++){let h=xn+13.3+u*2.32,f=se(u===2?r:Ha,t.shade,u===2?.12:.38),d=t.colors?3:8;for(let g=0;g<d;g++){let x=g/d,p=(g+1)/d,m=h-2.5*x,y=h-2.5*p;for(let _ of[-1,1]){let v=l+10+_*x*3.54,S=l+10+_*p*3.54;i.finish("paint",o(m,v,.062),o(y,S,.062),o(y+1.02,S,.062),o(m+1.02,v,.062),f)}}}if(!t.colors)for(let u=0;u<4;u++)a(.03,.15,"#87baf9",l+u*5,l+u*5+1.75)}}function Yb(i,t,e,n,s,r){let o=id(e,r),a=(l,c,u)=>[r*(vn+l),e.slope(u)+yn+c,-u];i.quad(a(0,.02,n),a(.7,.02,n),a(.7,.02,n+s),a(0,.02,n+s),o);for(let l=n;l<n+s;l+=10){let u=r>0?l+10:l,h=r>0?l:l+10;if(i.quad(a(4.45,-.09,u),a(4.45,-.09,h),a(4.45,1.29,h),a(4.45,1.29,u),Li),i.quad(a(4.4,1.29,u),a(4.4,1.29,h),a(4.4,1.29+.12,h),a(4.4,1.29+.12,u),o),l/10%2===0)t.panel(a(4.4,.09,u),a(4.4,.09,h),a(4.4,1.24,h),a(4.4,1.24,u));else for(let f=0;f<7;f++){let d=l+f*1.36+.24;i.quad(a(4.39,.12,d),a(4.39,.12,d+.6),a(4.39,1.18,d+1.2),a(4.39,1.18,d+.6),f===3?ed:o)}if(i.pipe(a(4.36,0,l),a(4.36,1.41,l),.081,Li,4),l/10%4===0){i.pipe(a(4.95,-.1,l),a(4.95,7.42,l),.062,Li,4);let d=(g,x)=>a(4.95+g*.67,x,l+g*.81);i.quad(d(0,1.7),d(1.48,2.3),d(1.48,7.4),d(0,7.4),o);for(let g=0;g<3;g++){let x=g*.68+2.42;i.quad(d(.038,x),d(1.45,x+.69),d(1.45,x+.97),d(.038,x+.28),Wb)}}}}function qg(){let i=Ke(256,160,e=>{let n=(s,r,o,a)=>{let l=e.createRadialGradient(s,r,0,s,r,o);l.addColorStop(0,a),l.addColorStop(.32,"#a2ceff84"),l.addColorStop(1,"#6294ff00"),e.fillStyle=l,e.fillRect(s-o,r-o,o*2,o*2)};e.globalCompositeOperation="lighter",n(104,80,78,"#c1e8ffa0"),n(152,80,78,"#c1e8ffa0");for(let s=-2;s<=2;s++)for(let r=-1;r<=1;r++){let o=128+s*20,a=80+r*18;n(o,a,15,"#fff"),e.fillStyle="#fffce8",e.beginPath(),e.arc(o,a,6.8,0,Math.PI*2),e.fill()}}),t=new me({map:i,transparent:!0,depthWrite:!1,fog:!1,side:fe,blending:hn});return t.forceSinglePass=!0,t.userData.lamp=!0,t}function $b(i,t,e,n){let s=n*(vn+10.7),r=t.slope(e)+yn,o=13.8,a=(u,h,f=0)=>[s+u,r+h,-e+f];i.pipe(a(0,-.9),a(0,o),.145,Li,6),i.pipe(a(0,-.1),a(0,2.15),.43,id(t,n),6);for(let u of[-1,1])i.pipe(a(0,o-2.5),a(-.29*n,o,u*1.65),.072,Li,5);let l=(u,h,f=0)=>a(u*.48-n*(f*.88+h*.22),o+.97*h-f*.25,n*u*.88+h*.12+f*.48);i.quad(l(-2.29,-1.32),l(2.29,-1.32),l(2.29,1.32),l(-2.29,1.32),Li);let c=(u,h)=>l(u*5.57,h*3.48,.11);(i.lamps??(i.lamps=new te)).panel(c(-1,-1),c(1,-1),c(1,1),c(-1,1))}function Kb(i,t,e,n,s){let r=(a,l,c)=>[n*(vn+a),t.slope(e+c)+yn+l,-e-c],o=i.crowd??(i.crowd=new te);for(let a=0;a<4;a++){let l=5.4+a*1.42,c=.75*a;i.finish("concrete",r(l,-.34,0),r(l,-.34,25),r(l,c+.54,25),r(l,c+.54,0),"#637496"),i.quad(r(l,c+.54,0),r(l+1.43,c+.54,0),r(l+1.43,c+.54,25),r(l,c+.54,25),"#90a2b6");let u=s()*.65;for(let h=0;h<4;h++){let f=h*6.06+u,d=f+5.78,g=(a+h)%2?.08:.546,x=g+.381,p=s()<.5?.003:.997,m=1-p,y=l+.26+s()*.25,_=c+1.97+s()*.097,v=se("#93aaf2","#fff1eb",.25+s()*.61);o.panel(r(y,c+.51,f),r(y,c+.51,d),r(y,_,d),r(y,_,f),v,[p,g],[m,g],[m,x],[p,x])}}}function Zb(i,t,e,n,s,r){let o=(l,c,u)=>[s*l,t.slope(c)+yn+u,-c];for(let l of[0,1]){let c=86+l*46,u=h=>{let f=h*.066+l*4+s,d=-6+l*6+Math.sin(f*.58)*3+Math.sin(f*1.31)*4.3+Math.sin(f*3.4)*1.76;return o(c+6*Math.sin(f),h,d)};for(let h=e;h<e+n;h+=5){let f=u(h),d=u(h+5),g=f[1]<d[1],x=o(c-24,h,-12-l*10),p=o(c-24,h+5,-12-l*10),m=g?.23:.09,y=.11+r()*.3,_=(T,A,I)=>T.map((M,b)=>M+(A[b]-M)*I),v=_(f,x,y),S=_(d,p,m);i.quad(x,v,S,p,g?"#6080b1":"#36548b"),i.quad(f,d,S,v,g?"#cfdefb":"#83a4db")}}let a=i.forest??(i.forest=new te);for(let l=0;l<n*45/80;l++){let c=65+r()*15,u=e+n*r(),h=t.bank(c)-yn-1.62,f=6+r()*9+Math.cos(u*.19)*2,d=f*(.21+r()*.08),g=r()>.5?.002:.502,x=g+.496,p=se("#455384","#bbd2ff",r()*.8),m=(y,_)=>o(c+y*d*.54,u+y*d,h+f*_);a.panel(m(-1,0),m(1,0),m(1,1),m(-1,1),p,[g,0],[x,0],[x,1],[g,1])}}function Jb(i,t,e,n,s,r){let o=(h,f,d=0)=>[r*(vn+h),e.slope(f)+e.bank(r*(vn+h))+d,-f],a=se(e.flags,Li,.08),l=5.5/1.75,c=(h,f,d,g=0)=>i.quad(o(h,n,g),o(f,n,g),o(f,n+s,g),o(h,n+s,g),d);c(0,.26,a),c(.32,.56,"#d5e4f4",.045),c(l,l+.38,Li);let u=se(e.shade,"#9daec4",.63);for(let h=n;h<n+s;h+=10){let f=l+.38,d=10,g=r===1?"#9fa8bb":"#8995ae";i.finish("concrete",o(l,h),o(l,h+10),o(.26,h+10),o(.26,h),g),t.panel(o(f,h),o(d,h),o(d,h+10),o(f,h+10),u,[f*r/16,h/16],[d*r/16,h/16],[d*r/16,(h+10)/16],[f*r/16,(h+10)/16]),i.quad(o(.56,h,.055),o(.56,h+.14,.055),o(l,h+.14,.055),o(l,h,.055),"#34455d"),i.quad(o(.59,h,.06),o(.59,h+2.7,.06),o(.79,h+2.7,.06),o(.79,h,.06),a)}c(9.86,10,"#849ab5",.024)}var nd=i=>i.colors.map((t,e)=>jb(e+1,t));function jb(i,t){let e=Ke(512,384,(n,s,r)=>{n.fillStyle=Li,Qe(n,Li,[52,0,510,0,460,384,2,384]),Qe(n,t,[64,13,495,13,448,370,17,370]);for(let o=0;o<4;o++){let a=44+o*40;Qe(n,Li,[a,370,a+13,370,a+63,309,a+50,309])}n.fillStyle="#fff",n.font="italic 900 363px Race,sans-serif",n.textAlign="center",n.fillText(String(i).padStart(2,"0"),261,285);for(let o=0;o<3;o++){let a=248+o*52;Qe(n,"#ffec6b",[a,349,a+24,349,a+56,303,a+32,303])}});return new me({map:e,side:fe,alphaTest:.42})}function Qb(i,t,e,n,s,r,o){let a=new te,l=(u,h,f=.042)=>[u,i.slope(h)+f,-h],c=(u,h,f,d,g)=>r.quad(l(u,f),l(u+h,f),l(u+h,d),l(u,d),g);for(let u=t;u<t+e;u+=40){a.panel(l(-3.32,u+12),l(3.32,u+12),l(3.32,u+20),l(-3.32,u+20));for(let h of[-1,1]){c(h*4.67,.17,u+4,u+28,i.flags),c(h*4.99,.07,u+8,u+24,Ha),c(h*1.4,.19,u+26,u+36,i.flags);for(let m=0;m<3;m++)c(h*5.48,.33,u+10+m*4,u+11+m*4,Ha);let f=(m,y)=>{let{x:_,h:v,angle:S}=Ti(m);return[h*(_-.068*Math.sin(S)),i.slope(y)+v+.068*Math.cos(S),-y]},d=u+15,g=h>0?d+4:d,x=g-h*4,p=Qi-8.17;for(let m=0;m<5;m++){let y=m/5,_=(m+1)/5,v=p+4*y,S=p+4*_;a.panel(f(v,g),f(v,x),f(S,x),f(S,g),"#fff",[0,y],[1,y],[1,_],[0,_])}}}o.lanes??(o.lanes=nd(i)),a.mesh(o.lanes[n],s)}function Gg(i,t,e,n,s,r,o,a,l){let c=new te,u=new te,h=new te,f=t*n,d=pi(i.seed+t*6793);qb(u,i,f,n,a),i.colors&&Qb(i,f,n,o,l,c,e);for(let g of[-1,1]){if(Xb(c,i,f,n,g),!a.includes(g)){Jb(c,u,i,f,n,g);continue}Yb(c,h,i,f,n,g),Zb(c,i,f,n,g,pi(i.seed+t*413+g*13));let x=g===1?0:13;for(let m=7;m<n;m+=40)$b(c,i,f+m+x,g);let p=n<80;(t+g)%3!==0?Kb(c,i,f+(p?6:14+x),g,d):r(c,i,g*45,f+(p?21:29+x),g);for(let m=0;m<n*18/80;m++){let y=f+n*d(),_=g*(43+d()*24);s(c,i,d,_,y,6+d()*13,!1)}}u.mesh(e.piste,l),c.mesh(e.static,l),c.forest?.mesh(e.pines,l),c.crowd?.mesh(e.crowd||e.pines,l),c.lamps?.mesh(e.lamps||e.static,l),h.p.length&&h.mesh(e.banner,l)}function Xg(i,t,e,n,s,r){let o=new oi;if(i.pipes===1)return Gg(i,t,e,n,s,r,0,[-1,1],o),o;i.centers.forEach((l,c)=>{let u=new oi;u.position.x=l,o.add(u);let h=c===0?[-1]:c===i.pipes-1?[1]:[],f=g=>i.bank(l+g),d={...i,bank:f,floor:(g,x)=>i.slope(x)+f(g),flags:i.colors[c],second:i.colors[c]};Gg(d,t,e,n,s,r,c,h,u)}),Hg(i,t*n,n,e,o);let a=[];for(let l of o.children)for(let c of l.isGroup?l.children:[l]){let u=c.geometry.attributes.position.array,h=1/0,f=-1/0,d=-1/0;for(let x=0;x<u.length;x+=3)h=Math.min(h,u[x]),f=Math.max(f,u[x]),d=Math.max(d,u[x+1]-i.slope(-u[x+2]));let g=l.position.x;a.push({node:c,left:h+g,right:f+g,top:d})}return o.userData.pipeBatches={batches:a,from:t*n,to:(t+1)*n,slope:i.slope,spacing:i.spacing,half:i.half},o}function Yg(i,t){let e;for(let n of i.values()){let s=n.userData.pipeBatches;if(!s)continue;let r=n.position.z-t.z;if(r>=s.from&&r<s.to){e=n.userData.source;break}}for(let n of i.values()){let s=n.userData.pipeBatches;if(!s)continue;let{batches:r,slope:o,spacing:a,half:l}=s,c=t.x-n.position.x,u=t.y-n.position.y-o(n.position.z-t.z),h=a*Math.round(c/a),f=h-vn,d=h+vn,g=Math.max(0,Math.abs(c-h)-xn),x=e!==void 0&&n.userData.source===e&&Math.abs(c)<l&&u<yn-.2&&g*g+(yn-u)**2<yn*yn;for(let{node:p,left:m,right:y,top:_}of r)p.visible=!x||(m<d||(_-u)*(d-c)>=(yn-u-.12)*(m-c))&&(y>f||(_-u)*(c-f)>=(yn-u-.12)*(c-y))}}var Va="#12224b",sd="#faffff",$g="#16e6fb",Kg="#ffdf11";function Zg(){return Ke(1024,384,(i,t)=>{for(let[e,n]of["PIPE CITY","MEGA PARK"].entries()){i.save(),i.translate(0,192*e),i.fillStyle=Va,i.fillRect(0,0,t,192),i.font="italic 900 152px Race,sans-serif",i.textAlign="center",i.fillStyle=sd,i.fillText(n,t/2,148,631);for(let s of[-1,1]){i.save(),i.translate(s<0?0:t,0),i.scale(-s,1);for(let r=0;r<3;r++){let o=r*48;Qe(i,r===2?Kg:e?"#ff4081":$g,[o,0,o+32,0,o+70,96,o+32,192,o,192,o+38,96])}i.restore()}i.restore()}})}function Jg(i,t,e,n,s,r){let o=s>0,a=o?0:n.tail.x,l=o?2:n.tail.lane,c=n.colors[l],{arc:u,flat:h,rim:f}=Bt,d=(v,S,T=0)=>[v,n.floor(v,S)+T,-S],g=[0,4,h];for(let v=1;v<=24;v++)g.push(Ti(h+(u-h)*v/24).x);let x=[];for(let v of n.centers)for(let S of[-1,1]){let A=v*S===n.centers.at(-1)?[2,6,12,25,45,72,130]:[.26,5.5/1.75,6,10];for(let I of[...g,...A.map(M=>M+f)]){let M=v-a+S*I,b=I>f?.41:.32+O((I-h)/Bt.radius,0,1)*(S<0?.5:-.16);x.push({x:M,face:b})}}x.sort((v,S)=>v.x-S.x);let p;for(let v=s;v<=s+r;v+=4){let S=n.blend(v),T=[];for(let{x:A,face:I}of x){let M=O(A,-32,32),b=Qt(M,A,S),R=M===A?n.bank(A,v):Qt(n.bank(M,o?s:s+r),n.city.bank(A+a),S),C=.045*Math.cos(v*.24+b*.34)+.04*Math.sin(v*.11-b*.16),L=Qt(.19+O((Math.abs(A)-12)/6,0,1)*(A>0?.55:.09),I,S);T.push([[b,n.slope(v)+R,-v],se(n.snow,n.shade,O(L+C,0,1)),[A/16,v/16]])}if(p)for(let A=1;A<T.length;A++)for(let I of[p[A-1],p[A],T[A],T[A],T[A-1],p[A-1]])t.vertex(...I);p=T}for(let v of[-1,1]){for(let S=0;S<r;S+=4){let T=s+S,A=(M,b,R=.095)=>d(v*(Qt(15.6,7.86,n.blend(T+M))+b),T+M,R);i.quad(A(0,0),A(0,.33),A(4,.33),A(4,0),c),i.quad(A(0,.51),A(0,.63),A(4,.63),A(4,.51),Va),S%12===0&&i.quad(A(0,-.45),A(0,-1),A(3,-1),A(3,-.45),$g);let I=(M,b)=>{let{x:R,angle:C}=Ti(b);return d(v*(R-.09*Math.sin(C)),T+M,.1)};for(let[M,b,R]of[[u-2.7,1.42,c],[u-.64,.63,Va],[Bt.popLine-.25,.39,"#428aff"]])i.quad(I(0,M),I(0,M+b),I(4,M+b),I(4,M),R)}for(let S=0;S<4;S++){let T=s+11+18*S,A=v*20.8,I=n.floor(A,T),M=(C,L,N=0)=>[A+v*C,I+L,-T+N],b=C=>C*.115,R=1.64;i.pipe(M(0,-1),M(b(9),9),.117,Va,5),i.quad(M(b(1),1),M(b(1)+R,1.4),M(b(9)+R,9.4),M(b(9),9),Va);for(let C=0;C<5;C++){let L=2.05+1.26*C;i.quad(M(b(L),L,.034),M(b(L)+R,L+.4,.034),M(b(L)+R,L+1.08,.034),M(b(L),L+.68,.034),C===4?Kg:C%2?sd:c)}}for(let S=0;S<3;S++){let T=s+54+S*6,A=(I,M)=>d(v*I,T+M,.065);i.quad(A(.12,1.62),A(3.4,0),A(3.4,1.04),A(.12,2.68),S===2?c:"#2680ed")}}let m=s+31,y=m+12,_=o?.5:0;e.panel(d(-6.1,m,.072),d(6.1,m,.072),d(6.1,y,.072),d(-6.1,y,.072),sd,[0,_],[1,_],[1,_+.5],[0,_+.5])}var Po=112,Ga=64,is=new U,Ns=new U,Nh=new U,Wa=new U,Fh=new U,rd=new U,tM=new pe,Bh=class{constructor(t){this.bytes=new Uint8Array(Po*Ga*4).fill(255);let e=new ao(this.bytes,Po,Ga);e.minFilter=e.magFilter=Oi,e.needsUpdate=!0;let n=new Ii(1,1,7,4);this.indices=n.index.array,this.grid=n.attributes;let s=n.toNonIndexed();s.attributes.position.setUsage(fr),this.mesh=new Ee(s,new me({map:e,transparent:!0,depthWrite:!1,color:"#24447b",side:fe})),this.mesh.material.forceSinglePass=!0,this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.joints=Array.from({length:19},()=>new U),t.add(this.mesh)}stroke(t,e,n,s=1){let r=this.bytes,o=(e.x-t.x)/s,a=e.y-t.y,l=1/(o*o+a*a||1),c=.94+Math.min(3.4,.46*(t.z+e.z)),u=n+c,h=Math.max(0,Math.floor(Math.min(t.x,e.x)-u*s)),f=Math.min(Po,Math.ceil(Math.max(t.x,e.x)+u*s)),d=Math.max(0,Math.floor(Math.min(t.y,e.y)-u)),g=Math.min(Ga,Math.ceil(Math.max(t.y,e.y)+u));for(let x=d;x<g;x++)for(let p=h,m=(x*Po+h)*4+3;p<f;p++,m+=4){let y=(p-t.x)/s,_=x-t.y,v=O((y*o+_*a)*l,0,1),S=(y-v*o)**2+(_-v*a)**2;if(S>=u*u)continue;let T=Math.min(1,(u-Math.sqrt(S))/(2*c));r[m]=Math.max(r[m],255*T*T*(3-2*T))}}update(t,e,n,s){let{mesh:r,joints:o}=this;if(r.visible=!1,!n.visible)return;is.set(0,0,1).applyQuaternion(n.quaternion);let a=Fh.copy(s.position).normalize(),l=is.dot(a);if(l<.25)return;let c=t.course;Wa.set(c.center(t.s)+t.x,n.position.y,-t.s),(t.pipe||t.fall)&&Wa.copy(n.position);let u=Math.max(0,Fh.subVectors(e.root.position,Wa).dot(is));if(u>=4.8)return;Ns.copy(s.position).normalize().negate().addScaledVector(is,l);let h=Ns.length()/l;if(h<.001)return;Ns.normalize(),Nh.crossVectors(is,Ns);let f=3.5+1.92*h,d=(u+.84)*h,g=Po/f,x=Ga/3.42;rd.copy(Wa).addScaledVector(Ns,d),r.position.copy(rd),r.quaternion.setFromRotationMatrix(tM.makeBasis(Ns,Nh,is));let{position:p,uv:m}=this.grid;for(let M=0;M<p.count;M++){let b=(m.getX(M)-.5)*f,R=(m.getY(M)-.5)*3.42,C=Fh.copy(rd).addScaledVector(Ns,b).addScaledVector(Nh,R),L=0;if(t.pipe){let N=Math.max(0,Math.abs(C.x-c.centers[t.pipe.lane])-Bt.flat);L=Math.hypot(N,Bt.radius+c.slope(-C.z)-C.y)-Bt.radius+.068}else if(is.y>.55){let N=Qn(c,t.first,C.x,C.z);if(!Number.isFinite(N))return;L=(N+.069-C.y)*is.y}p.setXYZ(M,b,R,O(L,-.29,.55))}let y=r.geometry.attributes.position;for(let M=0;M<this.indices.length;M++)y.copyAt(M,p,this.indices[M]);y.needsUpdate=!0;for(let M=3;M<this.bytes.length;M+=4)this.bytes[M]=0;e.root.updateWorldMatrix(!0,!0);let _=0,v=(M,b=0,R=0,C=0)=>{let L=Fh.set(b,R,C).applyMatrix4(M.matrixWorld).sub(Wa),N=Math.max(0,L.dot(is));return o[_++].set((L.dot(Ns)+N*h-d)*g+Po/2-.5,L.dot(Nh)*x+Ga/2-.5,N)},S=(M,b,R)=>this.stroke(M,b,R*x,g/x),T=v(e.head,0,.16,.02),A=v(e.body),I=v(e.body,0,.32);this.stroke(T,T,.168*x,g/x/l),S(I,T,.115),S(I,A,.213);for(let M of e.limbs){let b=v(M.upper),R=v(M.lower),C=v(M.calf),L=v(M.boot);S(I,b,.131),S(b,R,.111),S(R,v(M.glove,0,.11),.094);let N=v(M.top);S(A,N,.126),S(N,C,.139),S(C,L,.122),S(L,v(M.boot,0,-.079,.14),.106)}t.fall?.loose||S(v(e.deck,-.8,.064),v(e.deck,.8,.064),.147),r.material.map.needsUpdate=!0,r.material.opacity=(c.index===2?.34:.52)*Math.min(1,(l-.25)*5)*O(1-u/4.8,0,1),r.material.color.set(c.index===1||c.megaPark?"#362f66":c.pipe?"#142e6f":"#234875"),r.visible=!0}};var Fs="#132450",jg="#425f8c",zh="#f8fcff",eM="#ffbc08",Qg="#fff25a",iM=i=>i.loop?["#f92c62","#940863","#ff7c3e"]:["#15ffe3","#1851e8","#91fcff"],Ir=(i,t,e=0)=>[i,t*hi+e,-t],Oh=(i,t,e)=>[i.x+t*i.side[0]+e*i.up[0],hi*i.s+i.h+t*i.side[1]+e*i.up[1],-i.s+t*i.side[2]+e*i.up[2]];function e0(i,t,e){let{path:n,loop:s}=e,[r,o,a]=iM(e),l=s?2.54:.69,c=s?.63:.43,u=n.length-1,h=p=>(4.5-l)*Ys(p.at),f=i.shadows??(i.shadows=new te),d=(p,m)=>{let y=m*(l+h(p)+.32),_=Math.max(0,p.h+y*(p.side[1]+hi*p.side[2])),v=p.x+y*p.side[0]+_*1.19;return Ir(Math.min(13.5,v),p.s-y*p.side[2]-_*.715,.068)},g=(p,m,y)=>Oh(p,m+Math.sign(m)*Math.min(Math.abs(m)/l,1)*h(p),y);for(let p=0;p<u;p++){let m=n[p],y=n[p+1],_=(b,R=0)=>g(m,b,R),v=(b,R=0)=>g(y,b,R),S=(b,R,C,L,N,G)=>G?i.finish(G,_(b,R),_(C,L),v(C,L),v(b,R),N,Vi(p),Vi(p+1)):i.quad(_(b,R),_(C,L),v(C,L),v(b,R),N),T=m.at/e.length>=as,A=T?eM:r,I=Math.min(1,Math.max(0,.39+.48*m.up[1]-.38*m.up[0]-.26*m.up[2])),M=T?"#ffc417":s?se("#647faf","#fff2df",I):se("#122058","#3b78af",I);if(s&&!T){let b=m.at/12,R=y.at/12;t.panel(_(-l),_(l),v(l),v(-l),M,[0,b],[.44,b],[.44,R],[0,R])}else S(-l,0,l,0,M,"steel");S(l,-c,-l,-c,p%9===0?"#4a5872":"#293958","steel");for(let b of[-1,1]){let R=b*l,C=R+b*(s?.38:.165);if(S(R,0,C,.045,A,"paint"),S(C,.045,C,-.095,p%7===0?zh:T?Qg:a),S(C,-.095,C,-c,T?"#ff8209":p%9===0?A:o,"paint"),S(C,-c,R,-c,Fs),s&&S(R,-.64,b*(l-.47),-.99,p%9===0?r:"#213970"),p%8<3&&S(R-b*.15,.014,R-b*.28,.014,T?Fs:r),s&&p%4===0){let L=Math.min(p+4,u);i.quad(_(b*1.65,-.65),_(b*1.78,-.65),Oh(n[L],b*.12,-1.19),Oh(n[L],0,-1.19),jg)}}if(p%6===0||p===u-1){let b=s?l+.38:l+.165;i.quad(_(-b,-.12),_(b,-.12),_(b,-c),_(-b,-c),Fs)}if(p%7===1&&p+2<=u){let b=T?Fs:s?"#3263ce":zh,R=(C,L)=>g(n[p+2],C,L);for(let C of[-1,1]){let L=C*l*.51;i.finish("paint",_(L,.041),v(L,.041),R(0,.041),v(0,.041),b)}}(m.h<17||y.h<17)&&f.band(d(m,-1),d(m,1),d(y,1),d(y,-1),"#384478")}let x=s?[.082,.123,.88,.92]:e.turns===2?[.115,.5,.885]:[.154,.846];for(let p of x){let m=n[Math.round(u*p)];if(!(m.h<.35))for(let y of[-1,1]){let _=m.x+y*(s?2:1.4);i.pipe(Ir(_,m.s,-.06),Oh(m,y*l*.77,-c*.68),.17,jg,5),i.box(_,hi*m.s+.13,-m.s,.69,.27,.95,Fs)}}for(let p of[-1,1]){let m=p*4.9,y=(_,v,S=0)=>Ir(m+p*_,e.s+S,v);i.pipe(y(0,0),y(.58,6.5),.17,Fs,5),i.pipe(y(.08,.3),y(.58,6.1),.117,r,5),i.finish("paint",y(.12,1.1),y(1.35,1.76),y(1.76,6.4),y(.53,5.9),o);for(let _=0;_<4;_++){let v=1.68+_*.95,S=.2+_*.077;i.quad(y(S,v,-.05),y(S+1,.5+v,-.05),y(S+1,.85+v,-.05),y(S,.35+v,-.05),_===3?Qg:zh)}i.quad(y(0,.12,-18),y(-.28,.12,-18),y(-1.8,.12),y(-1.4,.12),r)}}var qa=[0,3.5,11,26,50,85,152],Bs=[1,.956,.86,.715,.51,.27,0];function Pr(i,t,e){let n=qa[e],s=i+t*351,r=Math.sin(s*.177)+.7*Math.sin(s*.097)+.45*Math.sin(s*.438),o=.88*Math.sin(s*.82)+.53*Math.sin(s*2.33)+.94*Math.cos(s*.29),l=(3.1+Math.max(0,r+.74)**1.56*1.5+o)*(1-e/qa.length)**2-n,c=43+r*3.1+o+n*(.53+.071*r);return Ir(t*c,i,l)}function t0(i,t,e,n){let s=n?e.end:e.s,r=n?-1:1,o=n?"#3edcfc":"#fa4070",a=(u,h,f)=>Ir(u,s+f*r,h);function l(u,h){if(u<0||u>20)return Pr(s,Math.sign(u),h);let f=(u-10)/10,d=Math.cos(u*.78)*.67+Math.sin(u*1.7+.6+s*.37),g=Math.sin(s*.12+u*2+h)*.6+d,x=qa[h],p=Math.sqrt(x),m=f*(32+.33*x)+.39*p*g,y=f**6,_=p*(1+.82*g)+x*.12+y*(1.44+d)*Math.min(1,x);return a(m,-x+p*d*.43,_)}for(let u=-1;u<=20;u++)for(let h=0;h<qa.length-1;h++){let f=l(u,h),d=l(u+1,h),g=l(u+1,h+1),x=l(u,h+1),p=(u+1)/22,m=p+1/22,y=Math.sin(u*.7)>.36,_=h===0?"#fbf6ff":h>=4?"#b1a8cc":y?"#dcedff":"#b1cbf9";t.panel(f,d,g,x,_,[p,Bs[h]],[m,Bs[h]],[m,Bs[h+1]],[p,Bs[h+1]])}if(i.quad(a(-18,-.04,.035),a(18,-.04,.035),a(18,-.82,.89),a(-18,-.82,.89),o),!n)return;let c=(u,h,f)=>Ir(u,s+h,f);for(let u=-8;u<8;u++){let h=u*2;i.quad(c(h,0,.09),c(h+2,0,.09),c(h+2,1.3,.09),c(h,1.3,.09),u%2?Fs:o)}for(let u of[-1,1]){let h=u*14;i.pipe(c(h,1,-.2),c(h,1,7),.22,Fs,6);for(let f=0;f<3;f++)i.box(h,s*hi+3+f*1.23,-s-1,.69,.84,.68,f===1?zh:o);for(let f=0;f<5;f++){let d=8+f*5;i.quad(c(u*11,d,.1),c(u*8,d+2,.1),c(u*8,d+3,.1),c(u*11,d+1,.1),"#258dd9")}}}function i0(i,t,e,n,s,r,o,a,l,c){let u=n+s;for(let f of e.gaps)f.s>=n&&f.s<u&&t0(i,t,f,!1),f.end>=n&&f.end<u&&t0(i,t,f,!0);let h=(f,d)=>e.gaps.every(g=>f+d<g.s||f-d>g.end);for(let f of[-1,1]){let d=g=>Ir(f*32,g,e.bank(f*32,g));for(let g=n;g<u;g+=2){if(e.inGap(g+1))continue;let x=(g-n)/s,p=x+2/s;t.panel(d(g),d(g+2),Pr(g+2,f,0),Pr(g,f,0),"#f8faff",[x,1],[p,1],[p,.88],[x,.88]);for(let m=0;m<qa.length-1;m++)t.panel(Pr(g,f,m),Pr(g+2,f,m),Pr(g+2,f,m+1),Pr(g,f,m+1),f>0?"#dbe4ff":"#a9bce8",[x,Bs[m]],[p,Bs[m]],[p,Bs[m+1]],[x,Bs[m+1]])}for(let g=0;g<6;g++){let x=n+7+g*13.1+3.6*Math.sin(g*13+f*3+n);h(x,5)&&a(i,e,()=>.5+.5*Math.cos(x*.9),f*(31+3.2*Math.cos(x)),x,3.1+1.5*Math.sin(x*.38),6.4+3.1*Math.cos(x*.47))}for(let g=0;g<17;g++){let x=n+(g+r())*s/17,p=f*(20.5+r()*9);h(x,6)&&(g%4===0?a(i,e,r,p,x,1.7+r()*1.7,3+r()*4.7):o(i,e,r,p,x,4+r()*9.5))}for(let g=0;g<4;g++){let x=n+g*20;!h(x,4)||e.gaps.some(p=>p.s>x&&p.s-x<32)||(l(i,e,f*17.65,x,-f,g%2?e.flags:e.second,g%2===1),h(x+8,9)&&c(i,e,f*16.5,f*16.69,x+1,14,e.second,.13))}}}var ns="#fffef6",yi="#0b2343",nM="#ff4e16",Io="#ffdf00";var ge=(i,t,e,n=0)=>[i.center(e)+t,i.slope(e)+n,-e],di=(i,t,e,n=0)=>[i.center(e)+t,i.floor(t,e)+n,-e];function r0(){let i=new Ie;return i.colorSpace=dn,i.wrapS=i.wrapT=Ms,i.anisotropy=4,i}function o0(){return Ke(1024,128,(i,t,e)=>{i.fillStyle=yi,i.fillRect(0,0,t,e);for(let n=0;n<32;n++)for(let s=0;s<4;s++)(n<9||n>22)&&(n+s)%2&&(i.fillStyle=ns,i.fillRect(n*32,s*32,32,32));i.fillStyle=Io,i.textAlign="center",i.textBaseline="middle",i.font="italic 900 124px Race, sans-serif",i.fillText("FINISH",t/2,e/2-5,420)})}function sM(i,t,e){let n=t.megaPark?[-32,-27,-22,-20,-18,-17.9,-17.6,-17,-16,-15,-14,-13,-10,-5,0,5,10,13,14,15,16,17,17.6,17.9,18,20,22,27,32]:[-100,-60,-44,-32,-27,-22,-20,-19,-18,-17.9,-17.6,-17,-16,-15,-14,-13,-11,-8,-5,-2,1,4,7,10,12,13,14,15,16,17,17.6,17.9,18,19,20,22,27,32,44,60,100],s;for(let r=e;r<=e+Be;r+=2){let o=n.map(a=>{let l=Math.abs(a),c=O((l-19)/8,0,1),u=t.megaPark?0:c*(Math.sin(a*.33+r*.071)*.86+.54*Math.cos(a*.36-r*.193));return[di(t,a,r,u),Ng(t,a,r),[a/16,r/16]]});t.megaPark&&t.inGap(r-1)&&(s=null);for(let a=1;s&&a<n.length;a++)for(let l of[s[a-1],s[a],o[a],o[a],o[a-1],s[a-1]])i.vertex(...l);s=o}}function Hh(i,t,e,n,s,r,o,a=.065){let l=Math.ceil(r/2);for(let c=0;c<l;c++){let u=s+c*r/l,h=s+(c+1)*r/l;i.quad(di(t,e,u,a),di(t,n,u,a),di(t,n,h,a),di(t,e,h,a),o)}}var ad=i=>i.index===2?"#152955":i.index===0||i.index===3?"#2a5289":"#393266";function a0(i,t,e,n,s,r=s){let o=(a,l)=>di(t,e+s*a,n+r*l,.059);(i.shadows??(i.shadows=new te)).panel(o(-1,-1),o(1,-1),o(1,1),o(-1,1),ad(t),[.015,.004],[.265,.004],[.265,.254],[.015,.254])}function Xa(i,t,e,n,s,r,o=!0){let[a,l,c]=di(t,n,s,o?-.55:-1.35),u=r*(.188+e()*.068),h=e()<.5?.002:.502,f=h+.496,d=Math.sign(n)*(.37+e()*.51),[g,x,p]=ks(t),m=t.index===1||t.megaPark,y=se(t.snow,t.shade,o?.21:e()*.49+.22),_=se(t.shade,t.shadeDeep,.39),v=m?"#ffd5ae":t.snow,S=i.forest??(i.forest=new te),T=(L,N,G)=>{let H=(Rt,X)=>[a+Rt*L,l+X*r,c+Rt*N],Z=se(G,_,.69),V=(Rt,X)=>{let J=Rt*L*g>0?v:G;return[H(Rt,X),se(Z,J,X),[h+(f-h)*(.5+.5*Rt),X]]},et=V(-1,0),nt=V(1,0),yt=V(1,.31),Ut=V(-1,.31),Yt=V(h>.5?.25:.5,1),$t=V(h>.5?-.47:-.31,1);for(let Rt of[et,nt,yt,yt,Ut,et,Ut,yt,Yt,Yt,$t,Ut])S.vertex(...Rt)};if(T(u,u*d,y),o&&(Math.abs(n)<t.half||r>7)&&T(-u*d,u,se(y,_,.18)),!o||Math.abs(n)>28||(a0(i,t,n,s,u*1.43),g*n<0&&Math.abs(n)>t.half))return;let A=(r+(Math.abs(n)>17?2:0))/(x-p*.145),I=-g*A,M=p*A,b=(L,N)=>di(t,n+I*N+u*L*p/g,s+M*N+u*L,.087),R=Math.ceil(Math.abs(I)/1.44),C=i.shadows??(i.shadows=new te);for(let L=0;L<R;L++){let N=L/R,G=(L+1)/R;if(t.inGap?.(s+M*G-u))break;let H=.27+N*.723,Z=.27+G*.723;C.panel(b(-1,N),b(1,N),b(1,G),b(-1,G),ad(t),[h,H],[f,H],[f,Z],[h,Z])}}function od(i,t,e,n,s,r,o){let[a,l,c]=di(t,n,s,-1.42),u=e()>.46,h=u?.522:.002,f=u?.999:.517,d=i.details??(i.details=new te),g=se(t.snow,t.shade,.27);a0(i,t,n,s,r*1.41,r*.94);let x=(p,m)=>[a+p*r,l+m*o,c+Math.sign(n)*p*r*.48];d.panel(x(-1,0),x(1,0),x(1,1),x(-1,1),g,[h,.003],[f,.003],[f,.997],[h,.997])}function Vh(i,t,e,n,s,r,o=!1){let[a,l,c]=di(t,e,n),u=o?4.8:2.17;i.pipe([a,l-.12,c],[a,l+u,c],o?.055:.035,yi,4);let h=a+s*(o?.9:.88);if(o){let f=(d,g,x=.04)=>[a+s*d,l+g,c+x];i.finish("paint",f(0,1.01),f(.82,1.36),f(.82,u-.03),f(0,u),r);for(let d=0;d<3;d++){let g=1.4+.61*d;i.quad(f(.02,g,.062),f(.82,g+.44,.062),f(.82,g+.64,.062),f(.02,g+.2,.062),ns)}}else i.tri([a,l+u,c],[h,l+u-.32,c-.16],[a,l+u-.63,c],r)}function n0(i,t,e,n,s){let[r,o,a]=di(t,e,n,-1),l=(u,h,f)=>[r+u,o+h,a+f],c={front:"#87432a",side:"#602e29",top:"#af6a35"};for(let u of[-1,1]){i.finish("timber",l(-4,-1,3*u),l(4,-1,3*u),l(4,4.75,3*u),l(-4,4.75,3*u),"#e2dfeb"),i.finish("timber",l(4*u,-1,-3),l(4*u,-1,3),l(4*u,4.75,3),l(4*u,4.75,-3),"#c7c4de"),i.box(...l(u*4,4.54,0),.19,.3,6.31,"#4c2819");for(let h of[-1,1])i.box(...l(u*4,2,h*3),.27,5.86,.21,"#48292a")}i.box(...l(0,4.75,0),8.65,.25,6.42,yi);for(let u of[1,-1])i.tri(l(0,7.23,3*u),l(-4,4.75,3*u),l(4,4.75,3*u),c.side),i.quad(l(0,7.45,4),l(0,7.45,-4),l(4.83*u,4.92,-4),l(4.83*u,4.92,4),u>0?t.snow:t.shade),i.quad(l(4.83*u,4.92,4),l(4.83*u,4.92,-4),l(4.83*u,4.51,-4),l(4.83*u,4.51,4),t.shade),i.quad(l(4.83*u,4.92,4),l(0,7.45,4),l(0,7.11,4),l(4.83*u,4.51,4),t.snow);i.box(...l(-2.2,6.8,-1),.82,2.6,.87,c),i.box(...l(-2.2,8.1,-1),1.04,.18,1.04,ns);for(let u=-1;u<2;u++){let h=t.index===0?"#ffed98":"#ffc733";i.box(...l(u*2.6,3.35,3.1),1.36,1.36,.15,yi),i.box(...l(u*2.6,3.35,3.19),1.15,1.14,.14,h),i.box(...l(u*2.6,3.35,3.28),.074,1.23,.096,yi),i.box(...l(-4.12*s,2.9,u*1.7),.21,1.67,.97,h)}}function l0(i,t,e,n,s,r,o){let a=(l,c)=>t(e+l*s,n+c*r);for(let l of[-1,1])i.finish("paint",a(0,.95),a(.5*l,.5),a(.5*l,.12),a(0,.57),o)}function rM(i,t,e,n){let{x:s,s:r,w:o,len:a,mega:l}=e,c=r-a,u=e.gap?"#ff2861":e.xl?"#6521d1":l?t.flags:t.second,h=(x,p,m=0)=>ge(t,x,p,ni(e,p)+m),f=(x,p)=>ge(t,x,p,ni(e,p,x)+.043),d=[0,.23,.77,1];for(let x=0;x<12;x++){let p=c+a*x/12,m=c+a*(x+1)/12,y=s-o*.5,_=s+o*.5,v=se(t.snow,t.shade,.16+.2*x/12);n.panel(h(y,p,.04),h(_,p,.04),h(_,m,.04),h(y,m,.04),v,[y/16,p/16],[_/16,p/16],[_/16,m/16],[y/16,m/16]),x===11&&i.quad(h(y,m-.32,.058),h(_,m-.32,.058),h(_,m,.058),h(y,m,.058),u);for(let S of[-1,1]){let T=s+S*o*.5;for(let A=1;A<d.length;A++){let I=T+S*bn*d[A-1],M=T+S*bn*d[A];i.quad(f(I,p),f(I,m),f(M,m),f(M,p),x===11?u:A===2?t.shadeDeep:t.shade),x===11&&i.quad(ge(t,I,r),f(I,r),f(M,r),ge(t,M,r),t.shadeDeep)}i.quad(h(T,p,.064),h(T-S*.27,p,.064),h(T-S*.27,m,.064),h(T,m,.064),u),i.quad(h(T-S*.31,p,.065),h(T-S*.43,p,.065),h(T-S*.43,m,.065),h(T-S*.31,m,.065),ns),(x===2||x===6||x===9)&&i.quad(h(T-S*.02,p,.077),h(T-S*.27,p,.077),h(T-S*.27,p+.36,.077),h(T-S*.02,p+.36,.077),ns)}}let g=(x,p)=>h(x,p,.093);for(let x=0;x<(e.xl?4:l?3:2);x++)l0(i,g,s,r-5.56-2.52*x,o*.4,2.63,se(u,t.shade,.15));for(let x of[-1,1])Vh(i,t,s+x*(o/2+.28),r-.35,x,u,!0);i.quad(h(s-o/2,r,.04),h(s+o/2,r,.04),ge(t,s+o/2,r),ge(t,s-o/2,r),t.shadeDeep)}function oM(i,t,e){let{x:n,s,len:r}=e,o=(f,d,g)=>ge(t,n+f,d,Ei(e,d)+g);for(let f=0;f<16;f++){let d=s+r*f/16,g=s+r*(f+1)/16,x=f===0||f===15?Io:t.rail;(f%4===0||f===15)&&(i.pipe(ge(t,n,d,-.22),o(0,d,-.1),.115,yi,5),i.pipe(ge(t,n-.58,d,.04),ge(t,n+.58,d,.04),.103,yi,5));for(let p of[-1,1])i.quad(o(.64*p,d,-.025),o(.64*p,g,-.025),o(.64*p,g,-.42),o(.64*p,d,-.42),x),i.quad(o(.64*p,d,0),o(.64*p,g,0),o(.64*p,g,-.08),o(.64*p,d,-.08),ns),i.quad(o(.44*p,d,.029),o(.44*p,g,.029),o(.64*p,g,.029),o(.64*p,d,.029),Io);i.finish("steel",o(-.64,d,0),o(.64,d,0),o(.64,g,0),o(-.64,g,0),f===0?Io:"#485875",Vi(f),Vi(f+1))}i.quad(o(-.64,s,0),o(.64,s,0),o(.64,s,-.42),o(-.64,s,-.42),t.rail);let a=i.shadows??(i.shadows=new te),[l,c,u]=ks(t),h=(f,d)=>{let g=Ei(e,d)/c;return di(t,n+.97*f-l*g,d+u*g,.055)};for(let f=0;f<8;f++){let d=s+r*f/8,g=d+r/8;a.band(h(-1,d),h(1,d),h(1,g),h(-1,g),ad(t))}for(let f of[-1,1])i.quad(ge(t,n+f*1.73,s-3.6,.08),ge(t,n+f*1.73,s,.08),ge(t,n+f*1.13,s,1.06),ge(t,n+f*1.13,s-3.6,.07),t.shade);i.quad(ge(t,n-1.16,s-3.6,.08),ge(t,n+1.16,s-3.6,.08),ge(t,n+1.16,s,1.06),ge(t,n-1.16,s,1.06),t.rail)}function aM(i,t,e){let{x:n,s,len:r,w:o}=e,a=(l,c)=>ge(t,l,c,.124);Hh(i,t,n-o/2,n+o/2,s,r,"#0070db");for(let l=0;l<3;l++)l0(i,a,n,s+r*l/3,o*.73,3.7,Io);for(let l of[-1,1])Hh(i,t,n+o*l/2,n+o*l*.43,s,r,"#2df7ff",.13)}function s0(i,t,e,n){let{x:s,s:r,type:o}=n;o==="pine"?(Xa(i,t,e,s,r,n.height),i.pipe(ge(t,s,r,.04),ge(t,s,r,1.35),.44,nM,8)):(i.pipe(ge(t,s-3.5,r,.49),ge(t,s+3.5,r,.49),.54,"#783b28",8),i.pipe(ge(t,s-3.42,r,.89),ge(t,s+3.42,r,.89),.27,t.snow,8));let a=s,l=o==="pine"?1.15:.64,c=(u,h)=>ge(t,a+u,r-(o==="pine"?1.72:.59),h+l);i.quad(c(-1,-.52),c(1,-.52),c(1,.52),c(-1,.52),"#ff4e24");for(let u=-1;u<=1;u++)i.quad(c(u*.6-.25,-.37),c(u*.6,-.37),c(u*.6+.27,.37),c(u*.6+.02,.37),yi)}function lM(i,t,e){let n=t.length,s=(r,o,a=0)=>ge(t,r,n+a,o);for(let r of[-1,1]){i.box(...s(19*r,8.1),1.12,14,1.3,yi),i.box(...s(19*r,5.1),1.44,8.25,1.46,t.flags);for(let o=0;o<4;o++)i.box(...s(19*r,4.2+o*1.28),1.5,.46,1.55,ns);for(let o=0;o<7;o++)Vh(i,t,(16+o*.55)*r,n+12-o*5,r,o%2?t.flags:t.second,!0)}for(let r=0;r<38;r++)for(let o=0;o<3;o++){let a=r-19,l=n+o;i.quad(di(t,a,l,.19),di(t,a+1,l,.19),di(t,a+1,l+1,.19),di(t,a,l+1,.19),(r+o)%2?yi:ns)}e.panel(s(-19,11,-.8),s(19,11,-.8),s(19,15,-.8),s(-19,15,-.8)),i.box(...s(0,13),39.3,4.24,1.16,Io)}function cM(i,t,e,n,s){let r=t.center(e),o=(h,f=0,d=0)=>[r+h,t.slope(e)+16+2*(h/47)**2+f,-e-h*.26+d],a=h=>{let f=(p,m,y)=>[p,m,y];h.pipe(f(-.31,0,0),f(0,-1.27,0),.081,"#495761",5),h.pipe(f(-.32,-.06,0),f(-.11,-.86,0),.063,"#a4adc0",4),h.box(...f(-.31,0,0),.54,.24,.39,"#2c3c52");let d=[[-1.34,1],[1.34,1],[1.65,.65],[1.65,-.65],[1.34,-1],[-1.34,-1],[-1.65,-.65],[-1.65,.65]],g=[[-3.98,.74,"#102338"],[-3.86,.87,"#8b2028"],[-3.55,.986,"#c4322c"],[-3.02,1,"#131d2c"],[-2.94,1,"#182d45"],[-2.37,1,"#426680"],[-2.23,1,"#88adc2"],[-1.69,.946,"#13273b"],[-1.53,.94,"#d13d2f"],[-1.36,.97,"#22304a"],[-1.24,.92,"#e8f1fa"],[-1.16,.8]],x=(p,m)=>{let[y,_]=d[p%8],[v,S]=g[m];return f(y*S,v+(m===5?.147*Math.sin(p%8*1.3):0),_*S*1.19)};for(let p=0;p<8;p++){let m=p===0?.02:p===4?.34:p<4?.23:.52;for(let y=0;y<g.length-1;y++){let _=se(g[y][2],yi,m);h.quad(x(p,y),x(p+1,y),x(p+1,y+1),x(p,y+1),_)}h.tri(x(p,0),x(p+1,0),f(0,-3.98,0),yi),h.tri(x(p,11),x(p+1,11),f(0,-1.16,0),ns)}for(let p of[-1,1]){for(let m of[-1,-.33,.33,1]){let y=m*1.34;h.quad(f(y-.056,-2.97,1.2*p),f(y+.056,-2.97,1.2*p),f(y*.94+.056,-1.55,1.14*p),f(y*.94-.056,-1.55,1.14*p),"#102032")}h.quad(f(-1.21,-3.28,p*1.2),f(1.21,-3.28,p*1.2),f(1.21,-3.23,p*1.2),f(-1.21,-3.23,p*1.2),"#ffd19f")}};for(let h of[-42,42])i.pipe(o(h,-26),o(h,.64),.38,yi),i.box(...o(h,.29),1.45,.43,4.7,yi);for(let h=-90;h<90;h+=9)i.pipe(o(h,0,0),o(h+9,0,0),.087,yi,3),i.pipe(o(h,.34,0),o(h+9,.34,0),.063,yi,3);let l=new te;a(l);let c=new An(l.geometry(),n.static,8),u=new qe;c.boundingSphere=new En(new U(...o(0)),95),s.add(c),s.userData.lift=h=>{for(let f=0;f<c.count;f++){let d=(f*22+h*4.2)%176-88;u.position.set(...o(d)),u.rotation.z=.016*Math.sin(h*1.88+f*4.3),u.updateMatrix(),c.setMatrixAt(f,u.matrix)}c.instanceMatrix.needsUpdate=!0},s.userData.lift(0)}function c0(i,t,e,n=Be){var f;if(i.pipe)return Xg(i,t,e,n,Xa,n0);let s=t*Be,r=i.city&&(s===i.pipeStart-Be||i.tail&&t===0),o=pi(i.seed+6394349*(t+5)),a=new oi,l=new te,c=new te,u=new te,h=i.megaPark?new te:null;if(r||sM(c,i,s),r)Jg(l,c,u,i,s,Be);else if(h)i0(l,h,i,s,Be,o,Xa,od,Vh,Hh);else for(let d of[-1,1]){for(let g=0;g<(i.index===3?5:13);g++){let x=s+(g+o())*Be/13,p=d*(19.8+o()*9.8),m=3.75+o()*8;g%5===2?od(l,i,o,p,x,1.3+o()*2,2.6+o()*3):Xa(l,i,o,p,x,m)}for(let g=0;g<(i.index===3?11:36);g++){let x=s+o()*Be,p=d*(30+o()*34);Xa(l,i,o,p,x,4+o()*11,!1)}i.index!==3&&(t+d)%4===0&&n0(l,i,d*24,s+36,d),(t+d)%3===0&&od(l,i,o,d*31,s+64,8.3,11.3);for(let g=0;g<4;g++){let x=s+20*g;Vh(l,i,d*17.65,x,-d,g%2?i.flags:i.second,g===0),Hh(l,i,d*16.5,d*16.64,x+1,15,se(i.second,i.shade,.42),.13)}if((t+d)%3===0)for(let g=0;g<7;g++){let x=s+6*g,p=d*18.15,m=(y,_)=>di(i,p,x+y,_);l.pipe(m(0,-.2),m(0,1.52),.069,i.flags,5);for(let y=0;y<4;y++)l.quad(m(0,.18+y*.34),m(6,.18+y*.34),m(6,.27+y*.34),m(0,.27+y*.34),i.flags)}}!i.megaPark&&i.index!==3&&t>=0&&(t===0||t%5===0)&&s<i.length-130&&cM(l,i,s+73,e,a);for(let d of i.objects)if(!(d.s<s||d.s>=s+Be)){if(d.type==="stunt"&&e0(l,c,d),d.type==="ramp"&&rM(l,i,d,c),d.type==="rail"&&oM(l,i,d),d.type==="boost"&&aM(l,i,d),d.type==="log"&&s0(l,i,o,d),d.type==="pine"){let g=new te;s0(g,i,o,d);let x=g.forest.mesh(e.pines,a);((f=a.userData).canopies??(f.canopies=[])).push({tree:x,s:d.s}),g.mesh(e.static,a),g.shadows?.mesh(e.shade||e.static,a)}d.type==="finish"&&lM(l,i,u)}return c.mesh(e.piste,a),l.mesh(e.static,a),l.forest?.mesh(e.pines,a),l.details?.mesh(e.details,a),l.shadows?.mesh(e.shade||e.static,a),u.p.length&&u.mesh(r?e.junction:e.sign,a),h?.p.length&&h.mesh(e.cliff,a),a}function hM(){return Ke(160,160,i=>{let t=(s,...r)=>{let o=i.createLinearGradient(24,16,136,144);r.forEach((a,l)=>o.addColorStop(l/(r.length-1),a)),i.beginPath(),i.arc(80,80,s,0,Ue),i.fillStyle=o,i.fill()};t(79,"#fff5ae","#b46808","#66330e"),t(77,"#ffbc11","#fffde7","#ffca36","#bd5904","#fffdb0","#fdb626"),t(69,"#ac4302","#ff9400","#fffebc"),t(64,"#f79404","#ffb400","#ffe160","#ffaf00","#ed7000","#ffdf2c");let e=pi(724);for(let s=0;s<300;s++){let r=Ue*e(),o=62*e();i.fillStyle=s%2?"#ffffff26":"#803e051c",i.fillRect(80+Math.cos(r)*o,80+Math.sin(r)*o,2,.75)}for(let s=0;s<40;s++)i.save(),i.translate(80,80),i.rotate(s*Ue/40),i.fillStyle=s%5?"#b46c0b83":"#fff9c8",i.fillRect(-.8,69,1.6,5),i.restore();let n=[84,24,37,88,69,88,48,138,126,65,94,65,117,24];i.save(),i.translate(1,4),Qe(i,"#913c08",n),i.restore(),i.shadowColor="#d47409",i.shadowBlur=4,Qe(i,"#fffef0",n)})}function uM(){let i=new te,t=(e,n,s)=>[Math.sin(e)*n,Math.cos(e)*n,s];for(let e=0;e<48;e++){let n=e*Ue/48,s=(e+1)*Ue/48,r=(l,c,u,h,f)=>i.quad(t(n,l,c),t(s,l,c),t(s,u,h),t(n,u,h),f),o=.5+.5*Math.sin(3*n+1.15),a=se("#be5b0a","#fff08a",o*o);r(2.56,-.23,2.56,-.036,se("#8c3605","#ffb015",.5+.5*Math.cos(n))),r(2.56,-.036,2.64,.035,"#fff8da"),r(2.64,.035,2.91,.035,e%12<2?"#fff8ce":e%12===2?"#cf5300":se("#ff8a00","#ffe324",o)),r(2.91,.035,2.98,-.038,a),r(2.98,-.038,2.98,-.23,se("#572d0f","#b46600",o)),e%12===0&&i.tri(t(n-.081,2.61,.081),t(n+.081,2.61,.081),t(n,2.24,.081),"#fffeda")}return i}var Gh=class{constructor(t,e){this.count=48;let n=new da(.53,20),s=new me({map:hM(),side:fe,alphaTest:.4});this.tokens=new An(n,s,this.count),this.tokens.frustumCulled=!1,this.tmp=new qe,t.add(this.tokens);let r=uM().geometry();this.hoops=Array.from({length:7},()=>{let a=new Ee(r,e);return t.add(a),a});let o=Ke(64,64,a=>{let l=a.createRadialGradient(32,32,0,32,32,31);l.addColorStop(0,"#fffcd3"),l.addColorStop(.24,"#ffed6999"),l.addColorStop(1,"#ffed5900"),a.fillStyle=l,a.fillRect(0,0,64,64)});this.glow=new An(new Ii(2.15,2.15),new me({map:o,depthWrite:!1,opacity:.196,transparent:!0,blending:hn}),this.count),this.glow.frustumCulled=!1,t.add(this.glow)}update(t){let e=0,n=0,s=t.course,r=t.fall?Math.min(6,t.crash*14,t.fall.age*14)-1.2:-1.2;for(let o=t.first;o<s.objects.length;o++){let a=s.objects[o];if(a.s-t.s>145)break;if(!(a.s-t.s<r||a.type!=="bolt"&&a.type!=="hoop"||t.collected.has(a.key))){if(a.type==="bolt"&&e<this.count){let l=t.time*4.5+a.key*.47,c=this.tmp;c.position.set(...ge(s,a.x,a.s,a.h+Math.sin(l)*.104)),c.rotation.set(-.3,.51*Math.sin(l),.03*Math.cos(l)),c.updateMatrix(),this.tokens.setMatrixAt(e,c.matrix),c.position.z-=.12,c.updateMatrix(),this.glow.setMatrixAt(e,c.matrix),e++}if(a.type==="hoop"&&n<this.hoops.length){let l=this.hoops[n++];l.position.set(...ge(s,a.x,a.s,a.h)),l.visible=!0,l.scale.setScalar(a.radius/2.85),l.rotation.set(-.18,-Math.atan((s.center(a.s+2)-s.center(a.s-2))*.25),t.time*.83,"YXZ")}}}for(;n<this.hoops.length;n++)this.hoops[n].visible=!1;this.tokens.count=this.glow.count=e,this.tokens.instanceMatrix.needsUpdate=this.glow.instanceMatrix.needsUpdate=!0}};function fM(){return Ke(96,96,(i,t,e)=>{let n=pi(428),s=i.createLinearGradient(0,0,t,0);for(let[r,o]of[[0,"#fff0"],[.08,"#f6faffaa"],[.19,"#fff9"],[.24,"#56729b8a"],[.28,"#365079cd"],[.33,"#5975a17a"],[.66,"#58719855"],[.75,"#7a99b7aa"],[.79,"#fcfdffde"],[.84,"#e7f4ff6e"],[1,"#fff0"]])s.addColorStop(r,o);i.fillStyle=s,i.fillRect(0,0,t,e);for(let r=0;r<480;r++){let o=n()*3;i.fillStyle=r%3?"#ffffffe0":"#7396c386",i.fillRect((r%2?.19:.8)*t+(n()-.5)*23,e*n(),o,1+o)}})}var Wh=class{constructor(t){this.max=350,this.seed=pi(97),this.at=0,this.dust=[],this.tmp=new qe;let e=Ke(64,64,r=>{let o=pi(721),a=r.createRadialGradient(32,32,1,32,32,31);a.addColorStop(0,"#ffffff97"),a.addColorStop(.31,"#ffffff82"),a.addColorStop(.7,"#ffffff21"),a.addColorStop(1,"#ffffff00"),r.fillStyle=a,r.fillRect(0,0,64,64);for(let l=0;l<23;l++){let c=o()*Ue,u=5+o()*15,h=32+Math.sin(c)*u,f=32+Math.cos(c)*u,d=r.createRadialGradient(h,f,1,h,f,3+o()*9);d.addColorStop(0,"#ffffffd0"),d.addColorStop(1,"#fff0"),r.fillStyle=d,r.fillRect(h-12,f-12,24,24)}for(let l=0;l<315;l++){let c=o()*Ue,u=o()*29,h=.37+o()**2*1.52;r.fillStyle="rgba(255,255,255,"+(.12+o()*.7)+")",r.fillRect(32+Math.sin(c)*u,32+Math.cos(c)*u,h,h)}});this.puffs=new An(new Ii(2,2),new me({map:e,transparent:!0,depthWrite:!1}),this.max),this.puffs.frustumCulled=!1,this.puffs.renderOrder=2,t.add(this.puffs),this.fade=new ar(new Float32Array(this.max),1).setUsage(fr),this.puffs.geometry.setAttribute("fade",this.fade),this.impacts=new An(new Ii(2,2),this.puffs.material.clone(),240),this.puffs.material.onBeforeCompile=r=>{r.vertexShader=`attribute float fade; varying float density;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 density=fade;`),r.fragmentShader=`varying float density;
`+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.a*=density;`)},this.impacts.frustumCulled=this.impacts.visible=!1,this.impacts.renderOrder=2,t.add(this.impacts);let n=new Pi;this.trails=new Float32Array(1944),n.setAttribute("position",new ai(this.trails,3).setUsage(fr));let s=new Float32Array(1296);for(let r=0;r<s.length;r+=12)s.set([0,0,1,0,0,1,0,1,1,0,1,1],r);n.setAttribute("uv",new ai(s,2)),this.track=new Ee(n,new me({map:fM(),transparent:!0,opacity:.56,side:fe,depthWrite:!1})),this.track.material.forceSinglePass=!0,this.track.frustumCulled=!1,t.add(this.track),this.last=null,this.pos=0,this.freq=0}reset(){this.dust.length=0,this.at=0,this.freq=0,this.last=null,this.impacts.visible=!1,this.trails.fill(0),this.track.geometry.attributes.position.needsUpdate=!0}rebase({city:t,x:e,s:n}){let s=t.slope(n);for(let o of this.dust)o.x-=e,o.y-=s,o.z+=n;this.last=null;let r=this.trails;for(let o=0;o<r.length;o+=3)r[o]-=e,r[o+1]-=s,r[o+2]+=n;this.track.geometry.attributes.position.needsUpdate=!0}spray(t,e,n,s="snow"){let r=this.seed,o=t.pipe?t.turn:t.edge??t.turn,a=-Math.sign(Math.abs(o)>.12?o:t.vx||1),l=t.course,c=l.center(t.s)+t.x,u=l.slope(t.s)+t.h,h=-t.s,f=t.pipe?.angle??Math.atan(t.across||0),d=-Math.sin(f),g=Math.cos(f);for(let x=0;x<e;x++){let p=s==="edge",m=s==="snow"||p,y=m&&r()<.52,_=m?(y?.012+r()*.048:.084+r()*.13)*n:.04+r()*.051,v=(p?.15:m?.31:.48)+r()*(p?.18:.29),S=r()-.5,T=this.dust[this.at];T||(this.dust[this.at]=T={});let A=s==="rail",I=m?0:A?.06:1.1;if(Object.assign(T,{x:c+S*.5-t.turn*.48-.1,y:u+I+.09+r()*.16,z:h+.32+r()*.43,dx:(S*7+(m?a*Math.abs(o)*3.1:0))*n,dy:(.62+r()*(A?2.62:4.1))*n,dz:-r()*2.6-(m?t.speed*.12:0),rot:r()*6.2,life:v,left:v,initial:_,color:m?se(l.snow,l.shade,r()*.75):r()>.6?"#fffad0":s==="rush"?"#08edff":"#ffcb00",rail:A,edge:p,drift:m&&!y}),p){let M=Math.abs(o)>.08?a:Math.sign(S);T.dx+=M*(.9+r()*3.78)*n,T.dz=-t.speed*(.42+r()*.33),T.dx+=t.vx*.57,T.dy=(.72+r()*(y?4.9:2.9))*n,T.color=se("#fbfdff",l.shade,r()*(y?.4:.36))}if(f){let M=T.y-u,b=S*.44;T.x=c+d*M+g*b,T.y=u+g*M-d*b;let R=T.dy,C=T.dx;T.dx=g*C+d*R,T.dy=g*R-d*C}this.at=(this.at+1)%this.max}}drawImpacts(t,e,n){let{impacts:s,tmp:r}=this,o=t.fall;if(s.visible=!1,!o)return;let a=0,l=o.impacts;for(let c=l.length-1;c>=0;c--){let u=l[c],h=o.age-u.time;if(h>.65)break;let f=pi(273+c*73),d=u.power,g=(36+68*d)*(n?.36:1);for(let x=0;x<g&&a<s.instanceMatrix.count;x++){let p=u.rail&&x%3!==0,m=p||x%4===0,y=.24+f()*.4,_=f()-.5,v=f(),S=f(),T=f(),A=f()*Ue;if(h>y)continue;let I=.57+d*.82;r.position.set(_*(.45+h*I*11),.09+h*(.8+v*I*(m?7:4)),-h*(1+S*10)),r.position.applyQuaternion(u.surface).add(u.position),r.position.y-=ie*.5*h*h,r.quaternion.copy(e.quaternion),r.rotateZ(A+h*3);let M=(1-h/y)*I*(m?.038+T*.06:.1+T**2*.25+h*.45);r.scale.set(M,p?M*4:M,1),r.updateMatrix(),s.setMatrixAt(a,r.matrix),p?Ya.set(x%2?"#ffae21":"#fff7b3"):Ya.setRGB(.49+.51*T,.65+.35*T,1),s.setColorAt(a++,Ya)}}s.visible=a>0,s.count=a,s.instanceMatrix.needsUpdate=!0,a&&(s.instanceColor.needsUpdate=!0)}update(t,e,n,s){let r=t.course;this.drawImpacts(t,s,n);let o=!t.air&&!t.rail&&!t.ramp&&(!t.fall||!t.fall.stoppedAt&&t.fall.centroid.y+t.fall.clearance<.5),a=t.skid||0,l=t.pipe?O(Math.abs(t.turn)+t.brake*.9+Math.abs(Math.sin(t.pipe.angle))*.35,0,1):O(Math.abs(t.edge)*.7+a,0,1),c=t.fall?Math.min(120,15*t.boardSpeed):(66+l*156)*O(t.speed/11,0,1);this.freq+=e*(t.rail?67:o?c:t.rush?22:0)*(n?.48:1),this.freq>1&&(this.spray(t,Math.floor(this.freq),t.rail?.65:.79+l*.79,t.rail?"rail":t.rush?"rush":"edge"),this.freq%=1);let u=t.fall?.44:t.pipe?.206+.18*l:.154+.05*l+.34*a;if(!o)this.last=null;else if(!this.last||this.last.s<t.s-.24){let f={s:t.s};if(t.pipe){let d=t.pipe.speed*t.pipe.direction,g=Math.hypot(d,t.speed)||1,x=p=>{let{x:m,h:y,angle:_}=Ti(t.pipe.q+p*t.speed/g);return ge(r,t.pipe.offset+m-.048*Math.sin(_),t.s-p*d/g,y+.048*Math.cos(_))};f.a=x(-u),f.b=x(u)}else{let d=(r.center(t.s+1)-r.center(t.s-1))*.5,g=t.vx+d*t.speed,x=1/(Math.hypot(t.speed,g)||1),p=m=>{let y=t.s-m*g*x,_=t.x+m*t.speed*x+r.center(t.s)-r.center(y);return ge(r,_,y,r.bank(_,y)+.045)};f.a=p(-u),f.b=p(u)}this.last&&(this.trails.set([...this.last.a,...this.last.b,...f.a,...f.a,...this.last.b,...f.b],this.pos),this.pos=(this.pos+18)%this.trails.length,this.track.geometry.attributes.position.needsUpdate=!0),this.last=f}let h=0;for(let f of this.dust){if(f.left<=0)continue;if(f.left-=e,f.x+=e*f.dx,f.y+=e*f.dy,f.z+=e*f.dz,f.dy-=ie*e,f.y<r.slope(-f.z)-.12){f.left=0;continue}let d=1-O(f.left/f.life,0,1),g=f.drift?(1-d)**2*(f.edge?.54:.63):1-d*.66;if(g<.025)continue;this.fade.setX(h,g);let x=f.initial*(f.drift?1+d*1.87:1-d),p=this.tmp;p.position.set(f.x,f.y,f.z),s?p.quaternion.copy(s.quaternion):p.quaternion.identity(),p.rotateZ(f.rot+f.left*(f.rail?.6:2.2)),f.rail?p.scale.set(x*.62,x*3.45,1):p.scale.set(x,x,1),p.updateMatrix(),this.puffs.setMatrixAt(h,p.matrix),this.puffs.setColorAt(h,Array.isArray(f.color)?Ya.fromArray(f.color):Ya.set(f.color)),h++}this.fade.needsUpdate=!0,this.puffs.count=h,this.puffs.instanceMatrix.needsUpdate=!0,h&&(this.puffs.instanceColor.needsUpdate=!0)}},Ya=new Jt;function h0(i){let t=Ke(128,128,n=>{let s=n.createRadialGradient(64,64,0,64,64,62);s.addColorStop(0,"#fff"),s.addColorStop(.33,"#ffffffb5"),s.addColorStop(.76,"#ffffff2a"),s.addColorStop(1,"#fff0"),n.fillStyle=s,n.fillRect(0,0,128,128),n.filter="blur(5px)",n.fillStyle="#ffffffd8",n.beginPath(),n.ellipse(64,64,11,45,0,0,Ue),n.fill()}),e=new Ee(new Ii(1.65,2.68),new me({map:t,transparent:!0,opacity:.52,color:"#142c58",depthWrite:!1,side:fe}));return e.material.forceSinglePass=!0,i.add(e),e}var qh=class{constructor(t){this.verts=14,this.sides=[-1,1].map((e,n)=>{let s=new Pi,r=new Float32Array((this.verts-1)*18),o=new ai(r,3).setUsage(fr);s.setAttribute("position",o);let a=new me({color:n?"#ffde29":"#27f9fb",opacity:.83,transparent:!0,side:fe,depthWrite:!1}),l=new Ee(s,a);return l.frustumCulled=!1,t.add(l),{side:e,pos:o,array:r,mesh:l,mat:a,dots:[]}}),this.clock=0}reset(){for(let t of this.sides)t.mesh.visible=!1,t.dots.length=0}update(t,e,n,s){let r=e.air,o=e.fall?.loose&&e.fall.age<.85,a=o||e.rail?.stunt||r&&(r.special||r.spin.duration||r.flip.duration||r.boosted);if(s||!a&&!e.rush){this.reset();return}this.clock+=n,t.deck.updateWorldMatrix(!0,!1);for(let{pos:l,array:c,mesh:u,mat:h,dots:f,side:d}of this.sides){let g=new U(d*.949,.12,0).applyMatrix4(t.deck.matrixWorld),x=f.at(-1);for((!x||this.clock-x.t>.009)&&f.push({p:g,t:this.clock});f.length>this.verts||this.clock-f[0].t>.163;)f.shift();if(u.visible=f.length>=2,!u.visible)continue;h.color.set(d<0?"#00eaff":r?.special?.color||"#ffbd0c"),h.opacity=.83*(o?O((.85-e.fall.age)/.36,0,1):1);let p=0;for(let m=1;m<f.length;m++){let y=f[m].p,_=f[m-1].p,v=.065*(m-1)/f.length,S=.065*m/f.length;c.set([_.x,_.y+v,_.z,y.x,y.y+S,y.z,y.x,y.y-S,y.z,y.x,y.y-S,y.z,_.x,_.y-v,_.z,_.x,_.y+v,_.z],p),p+=18}c.fill(0,p),l.needsUpdate=!0}}};var $a=new U,Xh=new U;function u0(i){let t=i.fall;return $a.copy(t.centroid).applyQuaternion(t.surface),$a.x+=i.course.center(i.s)+i.x,$a.y+=i.course.slope(i.s)+i.h,$a.z-=i.s,$a}function f0(i,t){let e=i.fall;if(!e.loose||e.age>=2.4)return 0;let n=kt(O((2.4-e.age)/1.05,0,1))*kt(O(e.age/.28,0,1));return Xh.subVectors(e.loose.position,t).clampLength(0,5.8),t.addScaledVector(Xh,(i.pipe?.145:.34)*n),Xh.length()*.54*n}function d0(i,t,e){for(let n=12;n>0;n--){let s=n/12,r=-Qt(e.z,t.z,s),o=Qt(e.x,t.x,s)-i.center(r),a=i.floor(o,r);t.y=Math.max(t.y,e.y+(a+.1-e.y)/s+.95)}}function p0(i,t){let{size:e,horizon:n,key:s}=t;for(let r of Object.values(i).flat()){let o=r===i.cliff,a=r===i.piste?"snow":r===i.static?"surfaces":o?"granite":r.userData.lamp?"lamps":"sky";r.customProgramCacheKey=()=>"park "+a,r.onBeforeCompile=l=>{r===i.piste&&Bg(l,s),r===i.static&&Og(l,s),l.uniforms.parkSky=t.skyMap,l.uniforms.parkUV=t.skyUV,l.uniforms.parkSize={value:e},l.uniforms.horizon={value:n};let c=o?"varying float belowSnow;":"";if(l.vertexShader=c+`varying vec3 parkView;
`+l.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          parkView=mvPosition.xyz;
          ${o?`vec3 crag=(modelMatrix*vec4(transformed,1.)).xyz;
          belowSnow=-crag.y-crag.z*(${hi});`:""}
        `),r.userData.lamp){l.fragmentShader=`varying vec3 parkView;
`+l.fragmentShader.replace("#include <fog_fragment>","gl_FragColor.a*=1.-smoothstep(52.,100.,length(parkView));");return}l.fragmentShader=c+`varying vec3 parkView;
        uniform sampler2D parkSky;
        uniform mat3 parkUV;
        uniform vec2 parkSize;
        uniform vec2 horizon;
      `+l.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
        float fade=smoothstep(horizon.x,horizon.y,length(parkView));
        ${o?"fade=max(fade,smoothstep(3.,64.,belowSnow));":""}
        if (fade > 0.) {
          vec2 skyUV=(parkUV*vec3(gl_FragCoord.xy/parkSize,1.)).xy;
          vec3 backdrop=linearToOutputTexel(texture2D(parkSky,skyUV)).rgb;
          gl_FragColor.rgb=mix(gl_FragColor.rgb,backdrop,fade);
        }
      `)}}}var Yh=class{constructor(t,e,n){this.settings=e,this.media=n,this.canvas=t;let r=document.createElement("canvas").getContext("webgl2",{powerPreference:"high-performance"}),o=r?.getExtension("WEBGL_debug_renderer_info");this.software=!r||!!(o&&/swiftshader|llvmpipe|software renderer/i.test(r.getParameter(o.UNMASKED_RENDERER_WEBGL))),r?.getExtension("WEBGL_lose_context")?.loseContext(),this.software?this.renderer=new To(t):this.renderer=new fh({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.camera=new ri(60,1,.06,265),this.aim=new U,this.scene=new or,this.materials={lamps:qg(),banner:new me({map:Wg(),side:fe}),cliff:new me({vertexColors:!0,side:fe}),static:new me({vertexColors:!0,side:fe}),piste:new me({vertexColors:!0,side:fe,map:r0()}),shade:new me({vertexColors:!0,side:fe,transparent:!0,depthWrite:!1,opacity:.53}),pines:new me({vertexColors:!0,side:fe,alphaTest:.39}),sign:new me({map:o0(),side:fe})},this.materials.static.userData.mipScale=1,this.materials.static.userData.finishes=!0,this.materials.shade.forceSinglePass=!0,this.materials.shade.userData.mask=!0,this.materials.pines.userData.mipScale=1,this.materials.cliff.userData.mipScale=4,this.materials.details=this.materials.pines.clone(),this.materials.crowd=this.materials.pines.clone(),this.ambient=new ga("#fffaf1","#bccaf7",1.9),this.key=new Rs("#fff2d0",2.2),this.back=new Rs("#d1f4ff",.89),this.back.position.set(-4,3,-3),this.scene.add(this.ambient,this.key,this.back),this.sections=new Map,this.backgrounds=new Map,this.rider=new Ro(this.scene),this.software||(this.haze=new Uh(this.scene)),this.sunShadow=new Bh(this.scene),this.shadow=h0(this.scene),this.boardShadow=this.shadow.clone(),this.boardShadow.material=this.shadow.material.clone(),this.boardShadow.visible=!1,this.grindShadow=this.shadow.clone(),this.grindShadow.material=this.shadow.material.clone(),this.grindShadow.visible=!1,this.scene.add(this.boardShadow,this.grindShadow),this.collect=new Gh(this.scene,this.materials.static),this.spray=new Wh(this.scene),this.trails=new qh(this.scene),this.maxWidth=this.software?1190:1920,this.limit=this.maxWidth,this.count=0,this.average=0,this.smoothRuns=0,this.cameraState={},this.size=new ae,this.horizon=new ae(105,171),this.skyMap={value:null},this.skyUV={value:null},this.software||p0(this.materials,this),this.resize()}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight,n=this.settings.quality,s=n==="High"?2560:n==="Low"?950:this.limit,r=Math.min(devicePixelRatio||1,1.65,s/t,s*.78/e);this.renderer.setSize(Math.round(t*r),Math.round(e*r),!1),this.size.set(this.canvas.width,this.canvas.height),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.aspect=t/e}performance(t){if(!(this.settings.quality!=="Auto"||t>.24)&&(this.count++,this.average+=t,this.count>33)){let e=this.average/this.count;this.smoothRuns=e<1/58?this.smoothRuns+1:0;let s=e>1/(this.software?48:44)?Math.max(640,Math.round(this.limit*(e>1/34?.8:.9))):this.smoothRuns>=5?Math.min(this.maxWidth,this.limit+80):this.limit;s!==this.limit&&(this.smoothRuns=0),this.limit!==s&&(this.limit=s,this.resize()),this.count=0,this.average=0}}async prepare(t,e){let n=async a=>{let l=await e?.get(a),c=l?new Ie(l):await new cr().loadAsync(this.media(a+".webp"));return l&&(c.needsUpdate=!0),c.colorSpace=We,c};this.surfaces||(this.surfaces=Promise.all([n("snow"),n("pines"),n("shell"),n("surfaces")]).then(([a,l,c,u])=>{this.materials.static.map=u,this.rider.dress(c);let{piste:h,pines:f,shade:d}=this.materials;h.map.image=a.image,h.map.needsUpdate=!0,f.map=l,d.map=Ke(512,512,g=>{g.filter="blur(1.65px)",g.drawImage(f.map.image,0,0,512,372),g.filter="none",g.globalCompositeOperation="source-in",g.fillStyle="#fff",g.fillRect(0,0,512,379),g.globalCompositeOperation="source-over";let x=g.createRadialGradient(72,445,0,72,445,64);x.addColorStop(0,"#fffffff0"),x.addColorStop(.58,"#ffffff66"),x.addColorStop(1,"#fff0"),g.fillStyle=x,g.fillRect(4,381,136,131);let p=g.createLinearGradient(155,0,507,0);p.addColorStop(0,"#fff0"),p.addColorStop(.19,"#fffffff3"),p.addColorStop(.81,"#fffffff3"),p.addColorStop(1,"#fff0"),g.fillStyle=p,g.fillRect(155,389,352,121)})})),!t.pipe&&!this.details&&(this.details=n("rocks").then(a=>{this.materials.details.map=a})),t.megaPark&&!this.cliff&&(this.cliff=n("cliff").then(a=>{this.materials.cliff.map=a}));let s=t.pipe||t.city;s&&!this.crowd&&(this.crowd=n("crowd").then(a=>{this.materials.crowd.map=a})),this.backgrounds.has(t.id)||this.backgrounds.set(t.id,n(t.id));try{[this.sky]=await Promise.all([this.backgrounds.get(t.id),this.surfaces,t.pipe?null:this.details,t.megaPark?this.cliff:null,s?this.crowd:null])}catch(a){throw this.backgrounds.delete(t.id),this.surfaces=this.details=null,t.megaPark&&(this.cliff=null),s&&(this.crowd=null),a}this.scene.background=this.skyMap.value=this.sky,this.skyUV.value=this.sky.matrix,this.rider.reflect(this.sky),this.scene.fog=new rr(t.fog,35,232),Ug(this,t),this.rider.tilt=this.rider.lean=this.rider.slide=this.rider.rise=0,this.spray.reset(),this.trails.reset(),this.cameraState={};let r=t.pipes>1;this.scene.userData.horizon=this.horizon,r?this.horizon.set(105,171):this.horizon.set(t.pipe?99:106,177);let o=t.city?"mixed":"park";if(r&&!this[o]){let{piste:a,banner:l,pines:c,static:u,details:h,cliff:f,shade:d,lamps:g,crowd:x}=this.materials,p=this[o]={piste:a.clone(),static:u.clone(),banner:l.clone(),pines:c.clone(),shade:d.clone(),crowd:x.clone(),lamps:g.clone(),lanes:nd(t)};t.city&&Object.assign(p,{cliff:f.clone(),details:h.clone(),junction:new me({map:Zg(),side:fe})}),this.software||p0(p,this)}this.track(t,0),this.resize()}removeSection(t){let e=this.sections.get(t);this.scene.remove(e),e.traverse(n=>{n.geometry?.dispose(),n.isInstancedMesh&&n.dispose()}),this.sections.delete(t)}range(t,e,n,s,r=Be,o=0,a=0){if(e>=n)return;let l=t.megaPark&&(t.city||t.pipe)?t:t.id;for(let c=Math.floor(e/r);c*r<n;c++){let u=(t.pipe?"wall":"slope")+c,h=this.sections.get(u);h&&h.userData.source!==l&&(this.removeSection(u),h=null),h||(h=c0(t,c,s,r),h.userData.source=l,this.sections.set(u,h),this.scene.add(h)),h.userData.active=!0,h.position.set(o,t.slope(a)-t.slope(0),-a)}}track(t,e,n=!1,s=null){s&&(t=s,e-=t.tail.s);let r=t.pipes>1,o=t.megaPark&&t.tracks.find(u=>e>=u.s&&e<=u.s+u.len+16),a=e-(t.city&&!n?34:r?182:n||t.pipe?156:16),l=o?Math.min(a,o.s):a,c=e+(n&&!r?150:182);if(t.city){let u=t.tail,h=s?u.x:0,f=s?u.s:0;u&&l<0&&this.range(u.city,l+u.s,Math.min(0,c)+u.s,this.mixed,Yi,h-u.x,f-u.s),this.range(t,u?Math.max(0,l):l,Math.min(t.pipeStart,c),this.mixed,Be,h,f),this.range(t.city,Math.max(t.pipeStart,l),c,this.mixed,Yi,h,f)}else this.range(t,l,c,r?this.park:this.materials);for(let[u,h]of this.sections){if(!h.userData.active){this.removeSection(u);continue}h.userData.active=!1;let f=h.userData.canopies;if(f)for(let d of f)d.tree.visible=e<d.s+.2||e>d.s+11}}pose(t,e){if(!t.flow)return this.follow(t,e);let n=this.camera,s=this.cameraState,r=!!t.pipe,o=t.x,a=t.h+t.course.slope(t.s),l=-t.s;s.wasPipe!==r&&(s.boom&&(s.change={boom:s.boom.clone(),rotation:n.quaternion.clone(),fov:n.fov,t:0}),s.y=s.lead=s.yaw=s.follow=s.lift=s.span=s.fly=void 0,s.wasPipe=r),this.follow(t,e);let c=s.change;if(c){c.t=Math.min(1,c.t+e/.66);let f=kt(c.t),d=n.position;d.set(Qt(o+c.boom.x,d.x,f),Qt(a+c.boom.y,d.y,f),Qt(l+c.boom.z,d.z,f)),n.quaternion.slerp(c.rotation,1-f),n.fov=Qt(c.fov,n.fov,f),n.updateProjectionMatrix(),f>=1&&(s.change=null)}(s.boom??(s.boom=new U)).set(n.position.x-o,n.position.y-a,n.position.z-l);let u=O(.89*this.aspect/1.68,.33,.92),h=O(-n.rotation.y*.14,-(1-u)*.48,(1-u)*.48);this.sky.repeat.set(u,.824),this.sky.offset.set((1-u)*.5+h,O(.099+(n.rotation.x+.39)*.36,.002,.176))}follow(t,e){let n=this.camera,s=t.course,r=this.cameraState,o=(b,R,C=8)=>r[b]=r[b]===void 0?R:Vt(r[b],R,C,e);if(t.pipe)return this.pipeCamera(t,o);let a=this.settings.lowMotion?0:1,l=t.s,c=t.turn,u=o("fast",t.rush?1:t.boost?.6:0,3),h=Math.atan((s.center(l+9)-s.center(l-6))/15),f=o("head",h,9),d=Math.min(1,t.h/5),g=4.87+d*.48+Math.max(0,1.2-this.aspect)*1.4,x=-.398+((s.slope(l+9)-s.slope(l-7))/16+.218)*.5-.025*d,p=o("roll",.05*c*a,6),m=s.slope(l)+4.46+o("y",t.h*.885+Math.max(0,t.h-6)*.099,22)-(.25*u+.15*(t.squat||0))*a,y=s.center(l)+t.x,_=o("lead",c*.53,10);n.position.set(y-g*Math.sin(f)-_,m,-l+g*Math.cos(f));let v=o("pitch",x,6);n.rotation.set(v,-f-c*.066+O(t.x*.0045,-.07,.07),p,"YXZ"),n.fov=60+Math.max(0,1-this.aspect)*9+a*(u*5.25+t.tuck*1.8+d*1.75),s.megaPark&&this.parkCamera(t),t.fall&&this.tumbleCamera(t,h),n.updateProjectionMatrix();let S=this.sky,T=O(.89*(this.aspect/1.68),.33,.92),A=s.megaPark?.824:1.99+Math.max(0,1.5-this.aspect)*.19;S.repeat.set(T,A);let I=s.megaPark?-n.rotation.y*.14:-n.rotation.y*.105,M=s.megaPark?O(.099+(n.rotation.x+.39)*.36,.002,1-A):1-A-.131+(n.rotation.x+.397)*.63;S.offset.set((1-T)*.5+O(I,-(1-T)*.48,(1-T)*.48),M),this.placeShadow(t,h)}tumbleCamera(t,e){let{camera:n,aspect:s}=this,{fall:r,course:o}=t,a=kt(O(r.age/.42,0,1))*kt(O(t.crash/.57,0,1)),l=(t.pipe?t.pipe.direction:r.cameraSide)*(.7+.32*r.age/r.duration)-e,c=u0(t),u=f0(t,c),h=(4.36+.32*r.severity+u)*Math.max(1,.86/s),f=n.position,d=n.getWorldDirection(this.aim).multiplyScalar(6).add(f);if(this.settings.lowMotion){c.y+=.58,n.lookAt(d.lerp(c,.65*a));return}let g=n.rotation.z;f.x=Qt(f.x,c.x+h*Math.sin(l),a),f.z=Qt(f.z,c.z+h*Math.cos(l),a),f.y=Qt(f.y,c.y+h*.47-(r.centroid.y-.75)*.55,a),d0(o,f,c),c.y+=.43,d.lerp(c,a),n.lookAt(d);let x=r.contacts.at(-1),p=(r.age-x.time)*28,m=Math.sin(p)*Math.exp(-p*.43)*x.power;n.rotateZ(g*(1-a)+r.side*(.036*a+.105*m)),n.fov=Qt(n.fov,54+Math.max(0,1-s)*8,a)+m*4}parkCamera(t,e=null){let{camera:n,aspect:s}=this,{s:r,x:o,h:a,rail:l}=t;if(e===null&&(n.position.z+=.46),e===null&&!this.settings.lowMotion&&t.time<2.2){let et=1-kt(O((t.time-.2)/2,0,1));n.position.z+=et*3.4,n.position.y+=et*1.45,n.rotation.x+=et*.145,n.fov+=et*9}if(t.air?.gap&&e===null){let et=kt(O(t.air.t/.85,0,1))*kt(O(a/12,0,1));n.position.z+=et*3.5,n.position.y+=et*2.8,n.rotation.x-=et*.152,n.fov+=et*5}if(!l?.stunt)return;let c=t.grind,u=kt(O(Math.min(c.progress,1-c.progress)/.175,0,1)),{lo:h,t:f}=Ur(l,c.distance),d=l.path[h].up,g=l.path[h+1].up,x=Qt(d[0],g[0],f),p=Qt(d[1],g[1],f),m=Qt(d[2],g[2],f),y=e!==null,_=(y?.82:1)*Math.max(1,.79/s),v=t.course.slope(r)+a,S=l.hand,T=y?e===0?Math.sin(c.progress*Math.PI*2)*.28:e===2?-.21:.1:0,A=l.loop?1.47+T:.13+T,I=_*(l.loop?7.2:6.6),M=Math.sin(A)*S*I,b=Math.cos(A)*I,R=M*x+.45*p+b*m,C=l.loop?2.68-R*.81:Math.max(2.53,2.28-R),L=M+x*C,N=.45+p*C,G=b+m*C,H=n.position,Z=y?this.aim.set(o,v+.79,-r):n.getWorldDirection(this.aim).multiplyScalar(6.1).add(H),V=n.rotation.z;H.x=Qt(H.x,o+L,u),H.y=Qt(H.y,v+N,u),H.z=Qt(H.z,-r+G,u),Z.x=Qt(Z.x,o+x*.78,u),Z.y=Qt(Z.y,v+p*.78+.45,u),Z.z=Qt(Z.z,-r+m*.78,u),n.lookAt(Z),n.rotateZ(V*(1-u)),n.fov=Qt(n.fov,(y?49:62)+Math.max(0,1-s)*9,u)}syncRail(t){let e=t.rail?.bridge?t.rail:t.air?.transfer?.rail,n=t.grind?.next;e!==this.litRail&&(this.litRail=e,this.line=this.changeGuide(this.line,t.course,e,!1)),n!==this.previewRail&&(this.previewRail=n,this.preview=this.changeGuide(this.preview,t.course,n,!0))}changeGuide(t,e,n,s){if(t&&(this.scene.remove(t),t.geometry.dispose()),!n)return null;let r=Vg(e,n,(e.city?this.mixed:this.park).static,s);return this.scene.add(r),r}pipeCamera(t,e){let{camera:n,sky:s,aspect:r}=this,{course:o,s:a,x:l,pipe:c}=t,u=Math.sin(c.angle),h=this.settings.lowMotion?0:1,f=kt(O(c.height/19,0,1)),d=t.rail?.bridge,g=d?t.grind.incoming.transfer:t.air?.transfer,x=e("onLine",d?1:0,10),p=t.air?.approach?.hop,m=this.cameraState.drop=d||p?.44:g&&!t.air.approach?Math.max(this.cameraState.drop||0,1-kt(O((t.remainingAir-.065)/.86,0,1))):0,y=g?c.direction*(1-2*m):O((l-c.offset)/Bt.rim,-1,1),_=y*y,v=h*(1-kt(O((t.time-.32)/1.45,0,1))),S=e("fast",t.rush?1:0,4),T=e("span",f,7),A=h?T:0,I=c.multi&&h?1-kt(O((t.time-.25)/1.03,0,1)):0;c.multi&&this.horizon.set(105+70*I,171+62*I);let M=e("fly",g?1:0,7)*h,b=6.45-_*.91+v*3.9+Math.max(0,1.25-r)*2.3+62*I**1.6-M*.24-x*.69,R=g?c.direction*Qt(-.52-.45*A,.39,m):y*(-.45*_+A*1.22);if(d){let Ut=Ui(t.rail,t.grind.progress+8/t.rail.len);R=Math.atan2(l-Ut.x,10)*(.34+h*.57)}else if(p){let Ut=t.air.approach.rail;R=Math.atan2(l-Ut.x,Math.max(17,Ut.s-a))*(.4+h*.6)}let C=e("yaw",R-t.turn*.091*h,d||p?5:8),L=l-u*.61,N=o.slope(a)+t.h+.68*Math.cos(c.angle),G=[1,3,7].includes(g?.rail?.shape),H=.615+T*(h?.219:.08)-_*.037+I*.16+M*.062+x*(G?.174:-.114),Z=e("lift",H,10),V=e("follow",t.turn*.119-.075*y*_,6)*h;n.position.set(L+Math.sin(C)*b,N+Math.tan(Z)*b,-a+Math.cos(C)*b);let et=.156+v*.065-T*.081+I*.037;n.rotation.set(-Z+et,C-V,e("roll",t.turn*.052*h,6),"YXZ"),n.fov=64+Math.max(0,1-r)*8+h*(v*1.5+S*3.1+_*1.5+T*3+I*10+M),t.fall&&this.tumbleCamera(t,0),n.updateProjectionMatrix();let nt=O(.91*r/1.75,.29,.94),yt=c.multi?1.66:1.75;s.repeat.set(nt,yt),s.offset.set((1-nt)*.5+O(n.rotation.y*-.17,-(1-nt)*.49,(1-nt)*.49),1-yt-.165-T*.081),this.placeShadow(t,0)}looseShadow(t){let{boardShadow:e}=this;e.visible=!1;let n=t.fall?.loose;if(!n)return;let{x:s,y:r,z:o}=n.position,a=(d,g)=>Qn(t.course,t.first||0,d,g),l=a(s,o),c=Math.max(0,r-l);if(c>7||r<l-.22)return;let u=Math.atan((a(s,o-.1)-a(s,o+.1))/.2),h=Math.atan((a(s+.1,o)-a(s-.1,o))/.2);if(!Number.isFinite(u+h))return;e.visible=!0,e.position.set(s,l+.065,o),e.rotation.set(u,0,h,"XYZ"),e.rotateX(-Math.PI/2);let f=Xh.set(1,0,0).applyQuaternion(n.orientation);e.rotateZ(Math.atan2(f.x,f.z)),e.scale.set(.48+.08*c,.4+.55*Math.hypot(f.x,f.z),1),e.material.opacity=.47/(1+c)*(t.fall.recovery?.weight??1)}placeShadow(t,e){let{course:n,s}=t,r=n.center(s)+t.x;if(this.looseShadow(t),t.rail?.stunt||n.inGap?.(s)){this.shadow.visible=!1;return}if(t.fall){let{surface:h,centroid:f,clearance:d}=t.fall,g=Math.max(0,f.y+d-.47),x=1.23+g*.16;this.shadow.visible=!0,this.shadow.scale.set(x,x*.93,1),this.shadow.position.set(f.x,.063,f.z).applyQuaternion(h),this.shadow.position.add(this.aim.set(r,n.slope(s)+t.h-d,-s)),this.shadow.quaternion.copy(h),this.shadow.rotateX(-Math.PI/2),this.shadow.material.opacity=.56/(1+g*.8);return}if(t.pipe){if(this.shadow.visible=!t.air&&!t.rail,!this.shadow.visible)return;let h=t.pipe.angle,f=Math.atan((n.slope(s+1)-n.slope(s-1))*.5);this.shadow.position.set(r-Math.sin(h)*.055,n.slope(s)+t.h+Math.cos(h)*.06,-s),this.shadow.rotation.set(f,0,h,"XYZ"),this.shadow.rotateX(-Math.PI/2),this.shadow.rotateZ(-t.turn*1.12),this.shadow.scale.set(1,1,1),this.shadow.material.opacity=.51;return}let o=t.air||t.rail?n.bank(t.x,s):t.h,a=Math.max(0,t.h-o);this.shadow.scale.set(.73+a*.087,.76+a*.032,1),this.shadow.position.set(r-this.key.position.x*(.019+a*.032),n.slope(s)+o+.072,-s+.081+a*.11);let l=n.bank(t.x+.5,s)-n.bank(t.x-.5,s),c=n.floor(t.x,s+.5)-n.floor(t.x,s-.5);if(t.ramp){let h=n.objects[t.ramp.id];l=ni(h,s,t.x+.5)-ni(h,s,t.x-.5),c+=ni(h,s+.5,t.x)-ni(h,s-.5,t.x)}c-=l*Math.tan(e);let u=new U(-l,1,c).normalize();this.shadow.quaternion.setFromUnitVectors(new U(0,0,1),u),this.shadow.rotateZ(e+.22-(t.yaw??t.turn*.85)),this.shadow.material.opacity=.42-O(a*.054,0,.39),this.shadow.visible=!0}beginReplay(){let{tilt:t,rise:e,lean:n,slide:s}=this.rider;this.riderState={tilt:t,rise:e,lean:n,slide:s};let r=[this.spray.track,this.spray.puffs,this.collect.glow,this.collect.tokens,...this.collect.hoops,...this.trails.sides.map(o=>o.mesh)];this.filmHidden=r.filter(o=>o.visible);for(let o of this.filmHidden)o.visible=!1}endReplay(){for(let t of this.filmHidden)t.visible=!0;Object.assign(this.rider,this.riderState),this.filmHidden=this.riderState=null}renderReplay(t,e,n,s,r,o,a){let{course:l,s:c}=t;this.track(l,c,!0,t.preview),this.syncRail(t);let u=Math.atan((l.center(c+2)-l.center(c-2))*.25);this.placeShadow(t,u),this.rider.update(t,2);let h=this.camera,f=n===0?(.68+3.22*e)*s:n===1?1.24*s:.12;if(o&&n===0&&(f=s*(.36+1.52*e+1.93*kt(O((e-.74)/.26,0,1)))),o&&t.rail?.stunt&&t.grind.distance<21&&(f=Qt(-Math.atan2(t.x,5),f,kt(O((t.grind.distance-8)/13,0,1)))),t.pipe&&(f=n===0?(.28+2.55*e)*s:n===1?1.45*s:.52*s),r){let I=r.rail?O((e-.095)/.81,0,1):O(1+(r.target-t.x)*s/r.distance,0,1),M=kt(I);n===0&&(f=(1.4+(Math.PI*2-2.8)*M)*s),n===1&&(f=1.38*(1-2*kt(O((I-.52)/.44,0,1)))*s),n===2&&(f=.36*(1-2*M)*s)}a&&(f=(n===0?.54+2.03*e:n===1?1.44:.58)*a);let d=f-u,g=t.pipe?.angle||0,x=this.aim.set(l.center(c)+t.x-.78*Math.sin(g),l.slope(c)+t.h+.85*Math.cos(g),-c),p=t.fall?kt(O(t.fall.age/.18,0,1))*kt(O(t.crash/.52,0,1)):0,m=0;if(p){let I=u0(t);m=f0(t,I),x.lerp(I,p)}let y=((n===2?5.5:5.1)+m)*Math.max(1,.79/this.aspect),_=(n===2?2.52:.7+.78*Math.cos(f))+(t.pipe?1.15*t.pipe.height/(t.pipe.height+9):0),v=y,S=_;if(r?.rail){let I=t.rail||t.air?.transfer?.rail||r.rail,M=kt(O(1+Math.min(c-I.s,I.s+I.len-c)/11,0,1))*(t.fall?1-kt(O(t.fall.age/.65,0,1)):1),b=kt(O((Bt.radius+.85-t.h)/3.6,0,1)),R=[1,3,7].includes(I.shape),C=Qt(Math.atan2(_,y),R?.71+.28*b:.38+.28*b,M),L=Math.hypot(y,_);v=L*Math.cos(C),S=L*Math.sin(C)}h.position.set(x.x+Math.sin(d)*v,x.y+S,x.z+Math.cos(d)*v),(t.fall||a||t.pipe&&!r&&!t.rail)&&d0(l,h.position,x),h.lookAt(x.x,x.y-.06,x.z),h.fov=(n===2?51:47)+p*3,t.rail?.stunt&&this.parkCamera(t,n),h.updateProjectionMatrix();let T=O(this.aspect*.42,.26,.87),A=l.megaPark?.69:n===2?1.85:1.3;this.sky.repeat.set(T,A),this.sky.offset.set((1-T)*(.5-.43*Math.sin(d)),l.megaPark?.25:1-A-.095),this.spray?.drawImpacts(t,h,this.settings.lowMotion),this.draw(t)}event(t,e,n){let s=this.spray;e==="rebase"&&(s.rebase(n),this.trails.reset()),e==="rail"&&t.rail?.bridge&&s.spray(t,43,1.26,"rail"),e==="railPop"&&s.spray(t,n.sweet?69:33,1.25,"rail"),e==="land"&&s.spray(t,Math.round(14+82*n.impact),.55+.96*n.impact),e==="jump"&&s.spray(t,29,.97),e==="airBoost"&&s.spray(t,68,1.22,"rush"),e==="linked"&&!this.settings.lowMotion&&s.spray(t,62,1.92,"gold"),e==="transfer"&&s.spray(t,n.steps===2?65:32,1.3,"rush"),e==="alley"&&s.spray(t,15,.99,"rush"),e==="specialDone"&&s.spray(t,12,.74,"gold"),e==="hoop"&&s.spray(t,37,1.69,"gold"),e==="bolt"&&s.spray(t,14,.75,"gold"),e==="rush"&&s.spray(t,40,1.33,"rush")}grindContact(t){let e=this.grindShadow;if(e.visible=!!t.rail,!e.visible)return;let{stunt:n,bridge:s,loop:r}=t.rail,{root:o,slope:a}=this.rider;e.quaternion.copy(o.quaternion),n||e.rotateX(s?t.grind.pitch:a.rotation.x),e.position.copy(o.position),e.translateY(s?.019:.006),e.rotateX(-Math.PI/2),e.scale.set(r?1:s?.45:.74,r?.84:s?.35:.52,1),e.material.opacity=s?.85:.72}draw(t){if(this.sections)if(t.course.pipes>1)Yg(this.sections,this.camera.position);else for(let e of this.sections.values())e.userData.lift?.(t.time);this.grindShadow&&this.grindContact(t),this.sunShadow?.update(t,this.rider,this.shadow,this.key),this.haze?.update(t.course,this.camera,this.sky),this.renderer.render(this.scene,this.camera)}scrub(t){this.cameraState={},this.track(t.course,t.s,!1,t.flow?.next),this.syncRail(t),this.pose(t,2),this.rider.update(t,2),this.collect.update(t),this.spray.puffs.count=0,this.spray.drawImpacts(t,this.camera,this.settings.lowMotion),this.draw(t)}render(t,e){this.track(t.course,t.s,!1,t.flow?.next),this.syncRail(t),this.pose(t,e),this.rider.update(t,e),this.collect.update(t),this.spray.update(t,e,this.settings.lowMotion,this.camera),this.trails.update(this.rider,t,e,this.settings.lowMotion),this.draw(t)}};var rt=i=>document.getElementById(i),kn=i=>Math.round(i).toLocaleString("en-US"),ss=(i,t)=>i.style.setProperty("--fill",t.toFixed(3)),re=(i,t)=>{i.textContent!==t&&(i.textContent=t)},Le=(i,t)=>{i.hidden===!!t&&(i.hidden=!t)},He=i=>"<kbd>"+i+"</kbd>";function Ka(i,t="pop"){i.classList.remove(t),i.offsetWidth,i.classList.add(t)}function dM(i,t,e,n){let s=i.difficulty==="pro"?"Tap ":"Hold ";if(i.flow){if(i.pipe)return"";let r=i.course;return i.s<43&&r.lap===1?e?s+"Wild + Spin":s+He("B")+" + "+He("Z")+" to link tricks":i.s>r.pipeStart-110?i.flow.armed||t.grind?"Rail lined up":e?"First rail lined up":"First rail automatic  \xB7  "+He("G")+" to hop":i.ramp&&r.objects[i.ramp.id].gap?"Aim through all three rings":r.tail&&i.s<Be?r.gaps[0]?.s<r.tracks[0].s?"Canyon ahead  \xB7  Hit all three rings":"Straight ahead  \xB7  "+r.tracks[0].name:r.tracks.some(o=>o.s>i.s&&o.s-i.s<55)?"Ride through the centre gate":r.gaps.some(o=>o.s>i.s&&o.s-i.s<88)?"Canyon ahead  \xB7  Aim for the rings":""}return i.course.megaPark?i.s<43?"Go straight for the loop":i.ramp&&i.course.objects[i.ramp.id].gap?"Aim through all three rings":i.s>176&&i.s<222?e?s+"Wild + Spin":s+He("B")+" + "+He("Z")+" through the jump":i.s>380&&i.s<443?e?"Tap Bank or keep linking":He("E")+" Bank bonus  \xB7  "+He("Q")+" Rewind 5s":i.s>817&&i.s<866?"Try a side jump or rail":"":i.course.id==="clouds"?i.s<38?e?s+"Wild as you take off":s+He("B")+" as you take off":i.s>131&&i.s<158?e?"Try Backflip and Spin together":"Try "+He("Z")+" + "+He("X")+" together":i.s>226&&i.s<267?e?"Tap Jump in the air to boost":He("Space")+" Boost again in the air":i.s>339&&i.s<377&&!e?He("1")+" \u2013 "+He("8")+" Pick your tricks":"":i.course.index!==0?"":i.s<39&&!e?He("\u2190")+He("\u2192")+" Carve  \xB7  "+He("Space")+" Jump":i.s<39&&e?n?"Tilt to carve  \xB7  Tap Center to reset":"Carve with the arrows or tap Tilt":i.s<56?e?"Tap Pop near the lip for more air":He("Space")+" Pop near the lip for more air":i.s>92&&i.s<132&&!i.rail?"Line up with the rail to slide":i.s>158&&i.s<195?e?"Tap Jump anywhere":He("Space")+" Jump anywhere":i.s>250&&i.s<287?"Ride up either bank for a wall air":i.s>390&&i.s<427?"Try a grab and a spin together":i.s>736&&i.s<772?e?"Tap Jump on a ramp for extra air":He("Space")+" On the ramp for extra air":""}var $h=class{constructor(t,e){this.touch=e,this.settings=t;let n=e?"Land":"\u2193";this.landingLabels={square:"Ease off arrows",hurry:"Release now!",loose:"Off balance",ride:"Release on green",prepare:"Release tricks",release:"Release tricks!",safe:"Board level",late:"Too late!",early:"Too early!",held:"Release first!",short:"Unfinished trick",finishing:"Finishing trick",rescue:e?"Boost now!":"Space \xB7 Boost!",ready:"Tap "+n+" on green",stomp:"Tap "+n+" now!",good:"Landing set",perfect:"Perfect!"},this.releaseAndTap="Let go, then "+n,this.progress=rt("distance").querySelector(".progress"),this.bar=rt("meter"),rt("railTrack").style.setProperty("--gold",Ni*100+"%"),this.grindButton=document.querySelector("[data-hold=grind]"),this.jumpButton=document.querySelector("[data-hold=jump]"),this.railButtons=["flip","front","wild"].map(r=>document.querySelector("[data-hold="+r+"]")),this.spans=[...rt("keyline").children],this.arrows=["left","right"].map(r=>document.querySelector("[data-hold="+r+"]")),this.reset();let s="";for(let r=0;r<52;r++){let o=Math.random()*52-26+r%2*180;s+=' <i style="--dir:'+o+"deg;--t:"+(Math.random()*.35+.32)+"s;--d:-"+Math.random()+'s"></i>'}rt("rushFlash").innerHTML=s}reset(){this.holdUntil=0,this.pickupEnd=0,this.tipText="",this.flashUntil=this.noteEnd=0,this.pipeMode=null,this.cue="",this.mapState="";for(let t of this.arrows)t.classList.remove("aim");this.fallUntil=0,rt("landing").dataset.cue="",delete rt("landing").dataset.balance,delete rt("hud").dataset.counter;for(let t of["pipeHud","pumpCue","pipeCombo","landing","stomp"])rt(t).hidden=!0;rt("hud").classList.remove("fallen"),rt("trick").classList.remove("wipeout");for(let t of["tip","pickup","trick","chain","rushLabel","bank","bankNote"])rt(t).hidden=!0;rt("rushFlash").classList.remove("active"),rt("keyline").style.opacity="1"}popup(t,e,n,s=!1){let r=rt("trick");r.hidden=!1,r.classList.toggle("air",!!s);let o=t.length>19?"true":"false";r.dataset.wide!==o&&(r.dataset.wide=o),re(rt("trickInfo"),e||""),re(rt("trickName"),t),re(rt("points"),n||""),s||Ka(r)}pickup(t,e){this.pickupEnd=e+.8;let n=rt("pickup");n.hidden=!1,re(n,t),Ka(n)}event(t,e,n){let s=t.time;if(e==="score"){this.holdUntil=s+(n.moves>=3?1.55:1.22);let r=n.ring?"Ring bonus":n.pop?"Super pop":n.style?"Fresh trick":n.clean?"Clean landing":"Landed",o=n.moves>=2?n.moves+" moves  \xB7  "+(n.clean?"Clean landing":"Landed"):r,a=n.name;if(n.stunt&&(o=(n.gold?"Gold exit":n.stunt.name)+"  \xB7  "+n.moves+" moves"),n.gap&&(o=n.gap.width+" m gap  \xB7  "+(n.rings===3?"Perfect rings":n.rings+"/3 rings")),n.wall){let l=n.wall.transfer;o=n.wall.complete?"All 5 pipes!":l?l.distance+" m gap":n.wall.above.toFixed(1)+" m air",n.wall.rail&&!n.wall.complete&&(o=Math.round(n.wall.rail.distance)+" m grind"),n.wall.complete&&this.pickup("Park bonus!",s),n.moves?(o+="  \xB7  "+n.moves+(n.moves===1?" move":" moves"),Ka(rt("pipeCombo"),"linked")):n.wall.perfect&&(a="Perfect pop")}if(t.flow&&n.moves){let l=t.flow.moves;Math.floor(l/50)>Math.floor((l-n.moves)/50)&&(this.pickup(kn(l)+" moves linked!",s),Ka(rt("pipeCombo"),"linked"))}n.perfect&&(o="Perfect +"+$s*100+"%"+(n.moves?"  \xB7  "+n.moves+(n.moves===1?" move":" moves"):"")),n.saved&&(o="Saved!  \xB7  "+n.saved+"\xB0 skid"),this.popup(a,o+(n.multiplier>1?"  \xD7"+n.multiplier:""),"+"+kn(n.pts))}else if(e==="skid")this.pickupEnd=this.holdUntil=0;else if(e==="save"&&this.holdUntil<=s)this.pickup("Saved!",s);else if(e==="banked"||e==="bankLost"){let r=e==="bankLost",o=rt("bankNote");this.noteEnd=s+1.78,o.classList.toggle("lost",r),re(o,r?this.touch?"Bonus lost \xB7 Rewind?":"Bonus lost \xB7 Q to retry":"Banked +"+kn(n.pts)),Le(o,!0),Ka(o)}else if(e==="lap")this.pickup("Lap "+kn(n)+"!",s);else if(e==="stuntCharge")this.pickup(n.sweet?"Gold exit!":"Pop loaded!",s);else if(e==="gap")this.pickup(n.width+" m gap!",s);else if(e==="perfectCatch")this.pickup("Perfect rail +"+$s*100+"%!",s);else if(e==="crash"){this.pickupEnd=this.flashUntil=0,this.holdUntil=this.fallUntil=s+Math.max(1.6,n.duration+.1);let r=n.reason==="missed"?this.touch?"Tap Land on green":"Tap \u2193 on green":zo[n.reason],o=n.lost&&(t.flow||t.pipe)?"  \xB7  "+kn(n.lost)+(n.lost===1?" move":" moves")+" lost":"";n.bonus&&re(rt("bankNote"),"Lost "+kn(n.bonus)+" bonus");let a=n.detached?"Board off!  \xB7  ":"",l=n.recover==null?"Straighten sooner":n.recover?(this.tilt?"Tilt ":"Tap ")+(n.recover<0?"\u2190":"\u2192")+" sooner":this.tilt?"Level your phone":"Let go of arrows";this.popup(n.reason==="edge"?"Caught an edge!":n.rail?"Rail wipeout!":"Wipeout!",a+(n.reason==="edge"?n.angle+"\xB0  \xB7  "+l:r)+o,this.touch?"Tap rewind to retry":"Q  Rewind   \xB7   Y  Replay")}else e==="pump"&&this.pickupEnd<=s?this.pickup("Pumped!",s):e==="alley"?this.pickup("Alley-oop!",s):e==="railAim"?this.pickup(n.name+"!",s):e==="railCharge"?this.pickup("Kicker charged!",s):e==="rail"&&n?.bridge?this.pickup(t.grind.number>1?"Rail "+t.grind.number+" linked!":"Locked on!",s):e==="railPop"?this.pickup(n.hop?n.sweet?"Gold hop!":"Rail hop!":n.sweet?"Perfect pop!":"Kick out!",s):e==="transfer"?this.pickup(n.steps===2?"Double transfer!":n.distance+" m transfer!",s):e==="linked"&&!n.complete&&(!t.flow||this.pickupEnd<=s)?this.pickup(n.count+" walls linked!",s):e==="perfectPop"||e==="pipePop"&&n.perfect?this.pickup("Perfect pop!",s):e==="bolt"?this.pickup("+"+n.pts,s):e==="airBoost"?this.pickup("Air boost!",s):e==="boost"?this.pickup("Boost!",s):e==="hoop"?this.pickup(t.air?.gap?t.air.rings===3?"Perfect rings!":t.air.rings+"/3 rings":"Ring +350",s):e==="rush"&&(this.pickup("Rush!",s),this.flashUntil=s+1.35)}setupMap(t){let e=rt("cityMap").querySelector("svg");e.innerHTML=t.centers.map((n,s)=>`<g transform="translate(${90+n/2},0)">
      <path d="M-13 21Q-13 34 -4 34H4Q13 34 13 21" stroke="${t.colors[s]}"/>
      <text y="54">${s+1}</text><path class="tick" d="M7 47l2.5 2.5L14 44"/>
    </g>`).join("")+'<circle id="cityDot" r="5" fill="#ffdf00" stroke="#071938" />',this.mapLanes=[...e.querySelectorAll("g")]}cityMap(t){let e=t.pipe,n=t.air?.transfer||t.grind?.incoming?.transfer,s=[e.lane,n?.to,e.visited.size,e.direction,e.hits].join(",");if(this.mapState!==s){this.mapState=s,this.mapLanes.forEach((l,c)=>{l.classList.toggle("active",c===e.lane),l.classList.toggle("target",c===n?.to),l.classList.toggle("visited",e.visited.has(c))});let o=n?"Pipe "+(n.from+1)+" \u2192 "+(n.to+1)+" \xB7 "+n.distance+" m":"Pipe "+(e.lane+1)+" \xB7 "+e.visited.size+"/5 visited",a=e.ending?"Next lap":"Wall "+(e.hits+1)+" / "+e.walls;re(rt("cityRoute"),t.flow&&!n?a+" \xB7 Pipe "+(e.lane+1):o),rt("pipeHud").dataset.direction=e.direction>0?"right":e.direction<0?"left":""}let r=rt("cityDot");r.setAttribute("cx",(90+(t.x+(e.ending&&t.flow?t.course.tail.x:0))/2).toFixed(2)),r.setAttribute("cy",(34-13*Math.min(1,t.h/Bt.radius)-15*Math.sqrt(e.height/Bt.boostedMax)).toFixed(2))}pipe(t,e){let n=t.pipe,s=n.hits,r=!!t.air,o=Math.min(s+1,n.walls);if(!n.endless&&!t.flow&&ss(this.progress,s/n.walls),t.flow||re(rt("distanceText"),n.endless?"Endless  \xB7  Wall "+o:"Wall "+o+" / "+n.walls),n.multi)this.cityMap(t);else{let H=rt("pipeDot");H.setAttribute("cx",(42+32*t.x/Bt.rim).toFixed(2)),H.setAttribute("cy",(60-22*Math.min(1,t.h/Bt.radius)-31*Math.sqrt(n.height/Bt.boostedMax)).toFixed(2)),rt("pipeGuide").style.transform=n.direction>0?"translateX(64px)":"",rt("pipeGuide").style.opacity=n.direction?"1":"0"}let a=r&&t.vh>0&&n.height===n.peak,l=t.rail?.bridge&&t.grind,c=t.air?.approach,u=n.armed||n.autoRail&&!e.left&&!e.right||!!(e.grind&&(!n.direction||n.hasLane())),h=l&&l.progress>=Ni,f=l?.next,d=f&&e.grind,g=f?.dir===1?"left":"right";re(this.grindButton,l?f?"Hop":"Drop":"Grind");let x=this.spans[7].lastChild,p=l?f?" Hop":" Drop":" Grind";x.textContent!==p&&(x.textContent=p);let m=this.spans[0].lastChild,y=l?" Aim":" Transfer";n.multi&&m.textContent!==y&&(m.textContent=y),re(rt("heightLabel"),l?"Grind":a?"Above lip":r?"Peak air":s?"Last air":"Above lip"),re(rt("heightValue"),(l?l.distance:r?n.peak:n.lastPeak).toFixed(1));let _=n.moves+(l?l.incoming.combo+1+l.moves.length+l.spin.count:t.air?.combo||0);t.flow||Le(rt("pipeCombo"),_>0),_&&!t.flow&&(re(rt("linkCount"),n.streak?n.streak+(n.streak===1?" wall":" walls"):"Combo"),re(rt("linkMoves"),_+(_===1?" move":" moves")));let v=rt("pumpCue"),S=r?n.transferOption(t):0,T=n.multi&&(!n.direction||n.canCatch(t)),A=T&&!c&&!l&&!u&&(r?S>0:!n.sweetSpot),I=this.settings.hints&&!t.crash&&!n.ending&&(l||(r?S>0||c||T:n.pop!==2));Le(v,I);let M=rt("grindOffer");if(Le(M,(A||!!(f&&!d))&&!this.touch),!M.hidden){re(M.firstElementChild,l?"Space":"G");let H=l?" Drop":" Grind";M.lastChild.textContent!==H&&(M.lastChild.textContent=H)}if(Le(rt("railTrack"),!!l),l&&ss(rt("railTrack"),l.progress),this.grindButton.classList.toggle("aim",!!(T&&I&&!u)),this.grindButton.classList.toggle("active",!!(l||c||u&&!r)),this.spans[7].classList.toggle("ready",!!(l||c||u&&!r)),this.touch&&this.arrows.forEach((H,Z)=>H.classList.toggle("aim",!!(I&&(f?f.dir===1-Z*2:!l&&!c&&(S||(n.multi?n.hasLane():!n.pumped))&&n.direction===Z*2-1)))),!I)return;let b=n.direction>0?"right":"left",R=n.direction>0?"\u2192":"\u2190",C=this.touch?"Pop":"Space",L,N,G;l?(L=h?"gold":"grinding",f?(N=this.touch?"Hop":d?"Space":"G",G=this.touch?(h?"Gold \xB7 ":"To the ")+g:(h?"Big hop ":"Hop ")+g):(N=this.touch?"Drop":"Space",G=h?"Gold drop!":(this.touch?"Into pipe ":"Drop into pipe ")+(l.incoming.transfer.to+1))):c?(L=t.air.charged?"charged":"charge",N=t.air.charged?"\u2713":this.touch?"Charge":"Space",G=t.air.charged?"Kicker ready":"Charge kicker"):n.multi&&r&&T&&!S?(L="grind",N=this.touch?"Grind":"G",G="Catch rail"):n.multi&&r?(L=S===2?"skip":b,N=R,G=(this.tilt?"Tilt":"Tap")+(S===2?" again \xB7 Skip to ":" to pipe ")+(n.lane+1+n.direction*S)):n.multi&&u&&!n.sweetSpot?(L="armed",N="\u2713",G=n.direction?"Rail to pipe "+(n.lane+1+n.direction):"Rail lined up"):n.multi&&!n.direction?(L="start",N=this.tilt?"Tilt":"\u2190 \u2192",G=this.tilt?"To transfer":"Hold to transfer"):n.multi&&!n.sweetSpot&&n.hasLane()?(L=b,N=R,G=(this.tilt?"Tilt":"Hold")+" to pipe "+(n.lane+1+n.direction)):n.multi&&!n.sweetSpot?(L="outer",N=this.touch?"Wild":"B",G="Outer wall \xB7 Trick"):(L=n.direction?n.sweetSpot?"pop":n.pumped?n.pop?"loaded":"pumped":b:"start",[N,G]={start:[this.tilt?"Tilt":"\u2190 \u2192","Choose a wall"],left:["\u2190","Pump left"],right:["\u2192","Pump right"],pumped:[C,this.touch?"At blue line":"Pop at blue line"],loaded:["\u2713","Pop ready"],pop:[C,this.touch?"Now!":"Pop now!"]}[L]),this.cue!==L&&(this.cue=v.dataset.cue=L),re(v.firstElementChild,N),re(rt("cueText"),G)}endlessPark(t){let e=t.grind,n=t.pipe,s=t.flow.moves+(t.air?.combo||0);e&&(s+=(e.incoming?.combo||0)+e.moves.length+e.spin.count),Le(rt("pipeCombo"),s>0),s&&(re(rt("linkCount"),"Combo"),re(rt("linkMoves"),kn(s)+(s===1?" move":" moves")));let r=t.course.lap-+!!n?.ending,o=t.flow.distance,a=o<1e3?Math.floor(o)+" m":(o/1e3).toFixed(2)+" km";re(rt("distanceText"),"Lap "+kn(r)+"  \xB7  "+a)}stunt(t){let e=rt("pumpCue");if(Le(e,t.rail?.stunt&&this.settings.hints),e.hidden)return;let n=t.grind,s=n.progress>=as;Le(rt("grindOffer"),!1),Le(rt("railTrack"),!0),ss(rt("railTrack"),n.progress);let r=s?"gold":"grinding";this.cue!==r&&(this.cue=e.dataset.cue=r),re(e.firstElementChild,n.sweet?"\u2713":this.touch?"Pop":"Space"),re(rt("cueText"),n.sweet?"Gold exit!":s?"Pop now!":n.pop?"Tap again on gold":"Pop on gold")}bank(t){let e=t.bank,n=rt("bank"),s=!e.links&&!e.queued,r=t.rail?.stunt||t.rail?.bridge||t.air?.combo>0||t.balance?.air.combo>0||t.balance?.spin;if(Le(rt("bankNote"),this.noteEnd>t.time&&s),Le(n,!t.finished&&(!s||r&&this.noteEnd<=t.time)),n.hidden)return;let o=e.queued?"true":"false";n.getAttribute("aria-pressed")!==o&&n.setAttribute("aria-pressed",o),re(rt("bankLabel"),t.balance?e.queued?"On save":"Bank on save":e.queued?"On landing":s?"Bank on landing":"Bank"),re(rt("stake"),t.atStake?"+"+kn(t.atStake):""),re(rt("factor"),e.links?"\xD7"+t.bankMultiplier:"")}landing(t){let e=rt("landing"),n=rt("stomp"),s=t.difficulty==="pro",r=t.balance;if(r){let l=r.needsTap&&!r.corrected,c=l?r.side>0?"left":"right":r.leaning?"ease":"sliding";e.dataset.balance!==c&&(e.dataset.balance=c,e.dataset.cue="balance",rt("hud").dataset.counter=c,l?rt("landAction").innerHTML=(this.tilt?"Tilt ":"Tap ")+He(r.side>0?"\u2190":"\u2192")+" to save":re(rt("landAction"),r.leaning?this.tilt?"Level your phone":"Let go of arrows":"Straightening"));let u=l||r.leaning;return re(rt("landTime"),u?r.left.toFixed(2)+" s":Math.ceil(Math.abs(r.angle)*180/Math.PI)+"\xB0"),ss(e,.5+.48*r.angle/r.limit),Le(e,!0),Le(n,!1),Le(rt("pumpCue"),!1),!0}e.dataset.balance&&(delete e.dataset.balance,delete rt("hud").dataset.counter);let o=Od(t);if(t.air&&!t.air.approach&&!t.air.landingRail&&t.remainingAir<.65&&(!o||o==="safe"||o==="perfect"||o==="good")&&Math.abs(vl(t))>.27&&(o="square"),Le(e,o||t.fall),Le(n,this.touch&&s&&o&&o!=="square"),t.fall){let{contacts:l,distance:c,entrySpeed:u,stoppedAt:h}=t.fall;return e.dataset.cue!=="tumble"&&(e.dataset.cue="tumble"),re(rt("landAction"),Math.round(c)+" m tumble"),re(rt("landTime"),h?"Stopped":l.length+(l.length===1?" impact":" impacts")),ss(e,h?1:Math.min(.97,Math.max(0,1-t.boardSpeed/u))),Le(rt("pumpCue"),!1),!0}if(!o)return!1;e.dataset.cue!==o&&(e.dataset.cue=o,re(rt("landAction"),o==="square"&&this.tilt?"Level your phone":s&&o==="release"?this.releaseAndTap:this.landingLabels[o]),n.classList.toggle("now",o==="stomp"),re(n,Mn(o)?"Miss":t.air.stomp?"Set":"Land"));let a=t.remainingAir;return ss(e,1-a/Nr),re(rt("landTime"),a.toFixed(2)+" s"),Le(rt("pumpCue"),!1),!0}update(t,e){let n=t.time;if(t.fall&&(this.fallUntil||this.event(t,"crash",t.fall.info),this.fallUntil=this.holdUntil=n+t.crash+.1),rt("hud").classList.toggle("fallen",t.fall?.age<.45),rt("trick").classList.toggle("wipeout",n<this.fallUntil&&!t.air&&!t.rail),re(rt("score"),kn(t.score)),this.bank(t),re(rt("speed"),String(t.velocity)),Le(rt("chain"),!t.finished&&t.combo>=2),t.combo>=2&&(re(rt("combo"),"\xD7"+t.multiplier),ss(rt("comboTime"),t.timer)),Le(rt("rushLabel"),t.rush),ss(this.bar,t.rush?t.rush/Gf:t.energy),this.pipeMode!==!!t.pipe){this.pipeMode=!!t.pipe;let p=t.difficulty==="pro",m=v=>(100*(1-v/Nr)).toFixed(2)+"%",y=rt("landing");y.style.setProperty("--green",m(p?ls:Oo)),y.style.setProperty("--gold",m(p?fl:ls)),y.style.setProperty("--end",m(p?0:sn)),rt("railTrack").style.setProperty("--gold",(!t.pipe&&t.course.megaPark?as:Ni)*100+"%"),rt("hud").classList.toggle("mega",!!t.course.megaPark),rt("hud").classList.toggle("mixed",!!t.flow),Le(rt("pipeHud"),this.pipeMode||!!t.flow),Le(rt("pipeHeight"),this.pipeMode);for(let v of this.arrows)v.classList.remove("aim");this.mapState="";let _=!!t.pipe?.multi;Le(rt("cityMap"),_),rt("soloMap").toggleAttribute("hidden",_),_&&this.setupMap(t.course),rt("hud").classList.toggle("city",_),rt("hud").classList.toggle("pipe",this.pipeMode),rt("distance").classList.toggle("endless",t.endless),rt("distance").querySelector("use").setAttribute("href",t.endless?"#i-infinity":_?"#i-city":t.pipe?"#i-pipe":t.course.megaPark?"#i-loop":"#i-peak"),this.spans[7].hidden=!_,this.spans[0].lastChild.textContent=_?" Transfer":t.pipe?" Pump":" Carve"}if(t.pipe)this.pipe(t,e);else if(t.course.megaPark&&this.stunt(t),!t.flow){let p=Bo(t);ss(this.progress,Math.min(1,p/t.course.length)),re(rt("distanceText"),Math.max(0,Math.ceil((t.course.length-p)/10)*10).toLocaleString("en-US")+" m")}t.flow&&this.endlessPark(t),rt("rushFlash").classList.toggle("active",!this.settings.lowMotion&&!!(t.rush||t.boost)),Le(rt("pickup"),this.pickupEnd>n);let s=t.air,r=this.settings.hints&&(this.settings.plays<3||t.course.id==="clouds"||t.course.megaPark),o="";if(s&&!t.finished){let p=Fr(s,!0);if(p||s.grip||s.tricks.length||s.special||s.entry?.count){let y=s.combo+(s.spin.duration?1:0)+(s.flip.duration?1:0)+(s.special?1:0),_=s.approach?.hop?"To rail "+(s.entry.rails+1)+"  \xB7  ":y>1?y+" moves  \xB7  ":s.pop?"Super pop  \xB7  ":"",v="",S=s.special?.name||(s.gripPose>.25?s.grip:"");if(S&&p?v=p:S&&s.gripPose>.25&&S!==s.grip&&(v=s.grip),s.queue.length){let A=s.queue[0]==="wild"?Ho[t.tour%Ho.length]:s.queue[0];v+=(v?"   \xB7   ":"")+"Next  "+hs[A].name}let T=s.gap?s.gap.width+" m gap  \xB7  "+s.rings+"/3 rings":s.t.toFixed(1)+" s airtime";this.popup(S||s.move,_+T,v,!0)}else rt("trick").hidden=!0,this.settings.hints&&(t.difficulty==="chill"||t.remainingAir>Nr)&&(o=this.touch?"Tap Wild for tricks":He("B")+" Wild tricks",s.gap&&s.rings<3?o+="  \xB7  "+s.rings+"/3 rings":!s.boosted&&!s.approach&&(o+=this.touch?"  \xB7  Tap Boost":"  \xB7  "+He("Space")+" Air boost"));this.holdUntil=0}else if(t.balance){let p=t.balance;this.popup(p.air.move||"Landing",Math.round(p.start*180/Math.PI)+"\xB0 skid","",!0)}else if(t.rail){let p=t.rail.stunt?t.rail.name:t.rail.bridge?"Rail "+t.grind.number+"/"+vu+" \xB7 "+t.rail.name:t.rail.curve?"Rainbow slide":"Boardslide",m=Wo(t.grind,!0),y=Math.floor(t.grind.distance??Math.max(0,t.s-t.rail.s))+" m",_=m.length?m.slice(-2).join(" + "):t.rail.bridge?"Boardslide":p,v=t.rail.bridge||t.rail.stunt?(t.grind.outFlip==="front"?"Frontflip":"Backflip")+" ready":"",S=m.length||t.rail.bridge?p+"  \xB7  "+y:y;this.popup(_,S,v,!0)}else this.holdUntil<=n&&(rt("trick").hidden=!0,this.flashUntil>n?this.popup("Rush!","Double points","",!0):r&&(o=dM(t,e,this.touch,this.tilt)));(this.landing(t)||t.crash)&&(o=""),this.tipText!==o&&(this.tipText=o,rt("tip").innerHTML=o,rt("tip").hidden=!o);let a=this.settings.hints&&(!!s||!!t.balance||!!t.rail||!!t.pipe||n<(this.settings.plays===0?30:10));rt("keyline").style.opacity=a?"1":"0";let l=!!s?.approach,c=!!s&&(l?!s.charged:!s.boosted),u=this.jumpButton,h=!!t.rail;if(this.grinding!==h){this.grinding=h;let p=h?["Tail press","Nose press","Handplant"]:["Backflip","Frontflip","Wild"];[3,5,6].forEach((m,y)=>{this.spans[m].lastChild.textContent=" "+p[y],this.railButtons[y].textContent=p[y]})}let f=t.ramp&&!t.course.objects[t.ramp.id].gap,d=h||!!t.pipe||f,g=c||f&&t.ramp.ready&&t.ramp.power<1||(t.rail?.stunt?t.grind.progress>=as:t.rail?.bridge?t.grind.progress>=Ni:!s&&t.pipe?.sweetSpot&&t.pipe.pop!==2),x=t.rail?.bridge?t.grind.next&&e.grind?"Hop":"Drop":l?c?"Charge":"Ready":c?this.touch?"Boost":"Air boost":s?"Used":d?"Pop":"Jump";if(this.touch)re(u,x),u.classList.toggle("ready",!!g);else{re(rt("spaceLabel"),x),this.spans[1].classList.toggle("ready",!!g);let p=[e.left||e.right,e.jump,e.spin,e.flip,e.grab,e.front,e.wild,e.grind];this.spans.forEach((m,y)=>m.classList.toggle("held",!!p[y]))}}};var Kh=class{constructor(t,e){this.settings=t,this.url=e,this.playing=!1,this.windLevel=0,this.surfLevel=0,this.grindLevel=0}async unlock(){let t=window.AudioContext||window.webkitAudioContext;if(t){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{let e=this.ctx=new t;this.master=e.createGain(),this.master.connect(e.destination),this.music=e.createGain(),this.music.connect(this.master),this.fx=e.createGain(),this.fx.connect(this.master),this.music.gain.value=0,this.noise=e.createBuffer(1,2*e.sampleRate,e.sampleRate);let n=this.noise.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;this.wind=this.loop("lowpass",490,.2),this.surf=this.loop("bandpass",2600,.65),this.grind=this.loop("bandpass",5100,5.1),this.volume(),e.state==="suspended"&&await e.resume()}catch{this.ctx=null}}}loop(t,e,n){let s=this.ctx,r=s.createBufferSource();r.buffer=this.noise,r.loop=!0;let o=s.createBiquadFilter();o.type=t,o.frequency.value=e,o.Q.value=n;let a=s.createGain();return a.gain.value=0,r.connect(o).connect(a).connect(this.fx),r.start(0,Math.random()),{source:r,filter:o,level:a}}async load(){if(!(this.loading||!this.ctx)){this.loading=!0;try{let t=await(await fetch(this.url)).arrayBuffer();this.buffer=await this.ctx.decodeAudioData(t),this.musicStart()}catch{this.loading=!1}}}musicStart(){if(!this.ctx||!this.buffer||!this.playing||this.track)return;let t=this.ctx.createBufferSource();t.buffer=this.buffer,t.loop=!0,t.loopEnd=Math.min(72,this.buffer.duration),t.connect(this.music),this.track=t,this.offset=this.offset||0,t.start(0,this.offset%t.loopEnd),this.began=this.ctx.currentTime-this.offset,this.volume()}run(t,e=!1){this.playing=t,this.ctx&&((!t||e)&&(this.track&&(this.offset=this.ctx.currentTime-this.began,this.track.stop(this.ctx.currentTime+.04),this.track=null),e&&(this.offset=0),this.activity(0,0,0)),t&&(this.load(),this.musicStart()),this.volume())}volume(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this.settings;this.master.gain.setTargetAtTime(e.sound?.86:0,t,.012),this.fx.gain.setTargetAtTime(e.effects,t,.013),this.music.gain.setTargetAtTime(this.playing?e.music*.86:0,t,.023)}beep(t,e,n,s=.1,r=0,o="sine"){if(!this.ctx||!this.settings.sound)return;let a=this.ctx,l=a.currentTime+r,c=a.createOscillator(),u=a.createGain();c.type=o,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(e,l+n),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(s,l+.007),u.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(u).connect(this.fx),c.start(l),c.stop(l+n+.02)}swish(t,e,n,s=.22,r=0){if(!this.ctx||!this.settings.sound)return;let o=this.ctx,a=o.currentTime+r,l=o.createBufferSource();l.buffer=this.noise;let c=o.createBiquadFilter(),u=o.createGain();c.type="bandpass",c.Q.value=1.3,c.frequency.setValueAtTime(t,a),c.frequency.exponentialRampToValueAtTime(e,a+n),u.gain.setValueAtTime(0,a),u.gain.linearRampToValueAtTime(s,a+.02),u.gain.exponentialRampToValueAtTime(1e-4,a+n),l.connect(c).connect(u).connect(this.fx),l.start(a,Math.random()),l.stop(a+n+.04)}play(t,e){if(e?.detached&&(t==="crash"||t==="tumble")){let n=1/Math.sqrt(e.rate||1);this.beep(1430/n,208,.076*n,.18,.032,"triangle"),this.swish(6100/n,820,.147*n,.41,.055),this.beep(971/n,165,.092*n,.13,.086,"triangle")}switch(t){case"ui":this.beep(590,850,.09,.096,0,"triangle");break;case"rewind":this.swish(6200,190,.4,.27),this.beep(1300,130,.35,.08,0,"triangle");break;case"banked":this.beep(530,1740,.22,.083),this.beep(950,2020,.24,.063,.081);break;case"bankLost":this.beep(280,92,.27,.077,0,"triangle");break;case"landNow":this.beep(570,920,.11,.072,0,"triangle");break;case"perfectCatch":this.beep(1400,2050,.22,.072,.04);break;case"stunt":this.swish(170,4100,.56,.31);break;case"stuntCharge":this.beep(340,e.sweet?1480:740,.23,.078);break;case"go":this.swish(250,4900,.42,.29),this.beep(127,560,.32,.13,0,"triangle");break;case"pump":this.swish(170,1400,.38,.23),this.beep(112,250,.24,.086,0,"triangle");break;case"transfer":this.swish(320,e.steps===2?6100:3100,.68,.22),this.beep(165,e.steps===2?1430:880,.39,.072,.06,"triangle");break;case"pipePop":this.swish(530,3700,.25,.23),this.beep(320,e.perfect?1300:650,.22,.085,0,"triangle"),e.perfect&&this.beep(580,1750,.27,.06,.049);break;case"jump":this.swish(800,6700,.45,.28),this.beep(149,76,.139,.093);break;case"linked":this.swish(175,2350,.63,.26,.12),this.beep(276,938,.29,.071,.16,"triangle"),this.beep(375,1550,.4,.053,.25,"triangle");break;case"alley":this.swish(400,3500,.45,.18);break;case"trick":this.swish(400,1850,.5,.12);break;case"special":this.swish(190,3800,e.duration*.8,.19),this.beep(355,1255,.27,.042,0,"triangle");break;case"specialDone":this.swish(2100,710,.2,.13),this.beep(1345,870,.147,.067);break;case"airBoost":this.swish(818,6110,.52,.33),this.beep(134,890,.31,.13,0,"triangle"),this.beep(369,960,.43,.064,.048);break;case"railAim":this.swish(260,2900,.41,.21),this.beep(320,980,.18,.07,0,"triangle");break;case"railCharge":this.swish(500,6300,.55,.24),this.beep(190,1200,.43,.064);break;case"railPop":this.beep(1890,440,.13,.093),this.swish(320,e.sweet?7100:4e3,.48,.34),e.hop&&this.swish(290,4650,.51,.22,.1),e.sweet&&this.beep(170,1330,.29,.078,.039,"triangle");break;case"rail":this.beep(1870,890,.23,.1),this.swish(6410,3025,.18,.18);break;case"land":{let n=e.impact;this.swish(1700+1200*n,180,.21+.27*n,.16+.28*n),this.beep(142,66-24*n,.11+.14*n,.045+.22*n),e.perfect&&this.beep(1400,2050,.22,.072,.04);break}case"skid":this.swish(5700,1120,.49,.27);break;case"save":this.swish(950,3700,.2,.16),this.beep(590,1540,.19,.066);break;case"score":this.beep(720,1100,.22,.04,.024),this.beep(980,1400,.23,.04,.09);break;case"bolt":{let n=710+e.seq*132;this.beep(n,n*1.24,.17,.098),this.beep(n*1.5,n*1.63,.26,.055,.031);break}case"hoop":this.beep(661,1490,.37,.11),this.swish(1200,5200,.51,.21);break;case"rush":case"boost":this.swish(185,1070,.74,.48),this.beep(92,439,.56,.135,0,"triangle"),this.beep(868,1710,.42,.038,.1);break;case"crash":this.swish(2750,91,.52+.38*e.severity,.37+.21*e.severity),this.swish(2940,164,.63,.21,.15),this.beep(e.rail?520:231,42,.29,.16+.1*e.severity,0,"triangle");break;case"tumble":{let n=e.power,s=1/Math.sqrt(e.rate||1);this.swish((e.board?3100:1780)/s,120,(.18+.29*n)*s,.13+.32*n),this.beep((e.rail?520:e.board?184:117)/s,41,(.084+.143*n)*s,.07+.15*n,0,"triangle");break}case"finish":this.swish(400,3100,.78,.29),this.beep(598,1350,.27,.1),this.beep(970,1810,.47,.07,.12),this.beep(1302,1783,.6,.058,.21);break}}activity(t,e,n){if(!this.ctx)return;let s=this.ctx.currentTime;this.wind.level.gain.setTargetAtTime(t*.195,s,.12),this.wind.filter.frequency.setTargetAtTime(370+464*t,s,.094),this.surf.level.gain.setTargetAtTime(e*.071,s,.04),this.surf.filter.frequency.setTargetAtTime(1800+1100*e,s,.04),this.grind.level.gain.setTargetAtTime(n*.13,s,.015),this.grind.filter.frequency.setTargetAtTime(3590+Math.random()*1307,s,.025)}update(t){if(!this.playing||!this.ctx)return;let e=Math.min(1.58,t.velocity/(t.pipe?106:80)),n=t.air||t.fall&&t.fall.centroid.y+t.fall.clearance>.55,s=t.balance?.4+1.45*Math.abs(t.balance.angle):t.pipe?Math.abs(t.turn)+t.brake:.78*Math.abs(t.edge)+1.23*t.skid;this.activity(e*(n?1.12:.82),n||t.rail?0:e*(.38+s),t.rail?1:0),this.music.gain.setTargetAtTime(this.settings.music*(t.air?.67:.86),this.ctx.currentTime,.14)}};var ut=i=>document.getElementById(i),ei=i=>Math.round(i).toLocaleString("en-US"),nl=i=>window.embeddedMedia?.[i]||"media/"+i,ye=i=>'<svg aria-hidden="true"><use href="#i-'+i+'"/></svg>',Se=window.matchMedia("(pointer: coarse)").matches,pM=window.matchMedia("(prefers-reduced-motion: reduce)").matches,At={sound:!0,music:.32,effects:.72,hints:!0,lowMotion:pM,quality:"Auto",trail:0,best:[],endlessBest:0,cityBest:0,megaBest:0,megaCombo:0,plays:0};try{let i=JSON.parse(localStorage.getItem("powder.rush.v1"));i&&Array.isArray(i.best)&&Oe[i.trail]&&Object.assign(At,i)}catch{}function hd(i){let t={best:Oe.map((e,n)=>Number(i?.best?.[n])||0)};for(let e of["endlessBest","cityBest","megaBest","megaCombo"])t[e]=Number(i?.[e])||0;return t}Object.assign(At,hd(At));At.records={sport:hd(At.records?.sport),pro:hd(At.records?.pro)};Vn.includes(At.difficulty)||(At.difficulty="sport");var jh=()=>At.difficulty==="chill"?At:At.records[At.difficulty],zs=i=>i[0].toUpperCase()+i.slice(1),mM={chill:"Assisted landings",sport:"Release tricks before landing",pro:Se?"Release tricks, tap Land on green":"Release tricks, tap \u2193 on green"},dd={chill:"Tricks land automatically. You can still catch an edge or hit an obstacle.",sport:"Let go of all trick buttons before touchdown. Release in the gold zone for a 25% bonus.",pro:"Tap once per rotation and let it finish. Release tricks, then "+(Se?"tap Land":"tap \u2193 or S")+" on green. Your first tap counts."},gM=Oe.findIndex(i=>i.id==="clouds"),y0=Oe.findIndex(i=>i.id==="halfpipe"),Lo=Oe.findIndex(i=>i.id==="pipe-city"),Hs=Oe.findIndex(i=>i.id==="mega-park"),Zh=i=>i===Hs?"megaBest":i===Lo?"cityBest":"endlessBest",xM=["#mega-endless","#endless-mega-park","#mega-park-endless"].includes(location.hash),Ve=xM||!location.hash&&At.trail===Hs&&!!At.endlessMega,m0=Oe.findIndex(i=>"#"+i.name.toLowerCase().replaceAll(" ","-")===location.hash),Zt="home",le=Ve?Hs:m0<0?At.trail:m0,v0=i=>i.pipe?i.walls+" walls":i.length.toLocaleString("en-US")+" m",zn=()=>{try{localStorage.setItem("powder.rush.v1",JSON.stringify(At))}catch{}};function Qh(){let i=Oe[le],t=jh();for(let[n,s]of Vn.entries())ut(s).setAttribute("aria-pressed",s===At.difficulty),ut(s).title=zs(s)+" ("+(n+1)+") \xB7 "+dd[s];ut("app").dataset.level=At.difficulty,ut("rule").textContent=mM[At.difficulty],ut("modeLabel").textContent=zs(At.difficulty),ut("trailName").textContent=Ve?"Endless Mega Park":i.name,ut("app").classList.toggle("endlessMega",Ve),ut("trailIcon").innerHTML='<use href="#i-'+(Ve?"infinity":i.icon)+'"/>',ut("level").textContent=Ve?t.megaCombo?"Best combo":"5 pipes":i.level;for(let[n,s]of[["quickPipe",y0],["quickCity",Lo]]){let r=s===le,o=Oe[s],a=ut(n);a.innerHTML=r?ye("infinity")+"Endless":ye(o.icon)+o.name,a.title=r?"Endless "+o.name+" \xB7 Best "+ei(t[Zh(s)]):s===Lo?"Grind or jump between five giant halfpipes":"Ride the 18-wall halfpipe",a.setAttribute("aria-label",r?"Endless "+o.name:"Ride "+o.name)}let e=t.megaCombo?ei(t.megaCombo):"Loops + gaps";ut("length").textContent=Ve?e:i.pipe?v0(i):Number(i.length/1e3).toFixed(2).replace(/0$/,"")+" km",ut("best").textContent=ei(Ve?t.megaBest:t.best[le]),ut("best").classList.toggle("long",ut("best").textContent.length>9),ut("app").dataset.trail=le}function yM(){let i=pi(782);for(let t=0;t<83;t++){let e=document.createElement("i"),n=i()**3;e.style.cssText="left:"+i()*121+"%;width:"+(2+5*n)+"px;height:"+(2+3*n)+"px;--a:"+(.25+i()*.65)+";animation-duration:"+(5+(1-n)*10+i()*3)+"s;animation-delay:-"+i()*18+"s",ut("drift").append(e)}}yM();Qh();var Ae=new Kh(At,nl("first-chair.mp3")),en=new $h(At,Se),Kt=Se?new kh(vd,yd,At.sensitivity):null,Za=ut("trim"),ld=0,ud=!1,ja=!!Kt&&At.tilt!==!1;if(Kt){ut("tilt").hidden=!1,ut("tilt").onclick=w0;let i;Za.onclick=()=>{Zt!=="playing"||!Kt.recenter()||(clearTimeout(i),Za.firstElementChild.textContent="Centered",i=setTimeout(()=>Za.firstElementChild.textContent="Center",900))}}var Do=new Set,Os=new Map,Wi={},tn=ut("panel"),vM=ut("panelTitle"),_M=ut("panelBody"),Ge=(i,t,e="primary",n="")=>`<button id="${i}" class="slab ${e}">${n?ye(n):""}${t}</button>`,bM=i=>"<kbd>"+i+"</kbd>",Ye="",Qa,ci,Ct,Ze,Nn,rs,tl=0,Ja=0,Fn,Jh,g0,fd;window.addEventListener("load",()=>{let i=navigator.connection;if(!location.protocol.startsWith("http")||!Image.prototype.decode||i?.saveData||i?.effectiveType?.includes("2g"))return;let t=()=>{if(Zt!=="home"||document.hidden||ci)return;let e=Oe[le],n=["snow","pines","shell","surfaces",e.id];(e.pipe||Ve)&&n.push("crowd"),e.pipe||n.push("rocks"),e.megaPark&&n.push("cliff"),fd=new Map(n.map(s=>{let r=new Image;return r.fetchPriority="low",r.src=nl(s+".webp"),[s,r.decode().then(()=>r,()=>null)]}))};window.requestIdleCallback?window.requestIdleCallback(t):setTimeout(t,100)},{once:!0});var Bn={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"jump",KeyG:"grind",KeyZ:"spin",KeyJ:"spin",KeyX:"flip",KeyK:"flip",KeyC:"grab",KeyL:"grab",KeyV:"front",KeyI:"front",KeyB:"wild",KeyO:"wild"};cs.forEach(({id:i},t)=>{Bn["Digit"+(t+1)]=Bn["Numpad"+(t+1)]=i});function _n(i){let t=Zt==="loading";Zt=i,Kt&&(i==="playing"?Kt.listen({dropIn:t}):Kt.suspend()),ut("app").dataset.state=i,ut("home").hidden=!["home","loading"].includes(i),ut("replay").hidden=i!=="replay",ut("hud").hidden=!["playing","finishing"].includes(i),ut("mountain").hidden=i==="home",ut("pause").hidden=ut("rewind").hidden=i!=="playing",ut("rewindFx").hidden=i!=="rewinding",ut("toolbar").hidden=i!=="playing"&&i!=="home",ut("loading").hidden=i!=="loading"}function pd(){ut("app").classList.toggle("reduced",!!At.lowMotion),ut("drift").hidden=At.lowMotion;let i=At.sound?"Mute sound":"Turn sound on";ut("sound").setAttribute("aria-label",i),ut("sound").title=i+" (M)",ut("sound").innerHTML=ye(At.sound?"sound":"mute"),ut("fullscreen").hidden=!document.fullscreenEnabled}pd();function md(i){At.difficulty=i,Qh(),zn()}for(let i of Vn)ut(i).onclick=()=>md(i);function _0(){let i=Zt==="paused";os("difficulty","Difficulty",`
    <p class="intro">${i?"Changing difficulty restarts this ride.":"Each difficulty has its own personal bests. Original scores are saved in Chill."}</p>
    ${Vn.map(t=>`<button id="pick-${t}" class="difficultyChoice" aria-pressed="${t===At.difficulty}">
      <strong>${zs(t)}</strong><span>${dd[t]}</span>${t===At.difficulty?ye("check"):""}
    </button>`).join("")}
    ${Ge("doneLevel",i?"Back":"Done","dark")}`,{doneLevel:On},"pick-"+At.difficulty);for(let t of Vn)ut("pick-"+t).onclick=()=>{if(t===At.difficulty){On();return}md(t),i?ko():On()}}function Un(i){Ve=At.endlessMega=!1,le=At.trail=(Oe.length+le+i)%Oe.length,Qh(),zn();let t=ut("trailInfo");t.classList.remove("switch"),t.offsetWidth,t.classList.add("switch"),Ae.play("ui")}function el(i){clearTimeout(g0),ut("toast").textContent=i,ut("toast").hidden=!1,g0=setTimeout(()=>ut("toast").hidden=!0,2e3)}function Hn(i=!1){i||Do.clear(),Os.clear(),T0();for(let t in Wi)Wi[t]=!1;if(i)for(let t of Do)Wi[Bn[t]]=!0;if(Ct)for(let t in Ct.taps)Ct.taps[t]=0;document.querySelectorAll("[data-hold]").forEach(t=>t.classList.remove("down"))}function MM(){Qa?.stop(),Qa=null}function b0(){MM(),Ye==="tilt"&&(Kt.active?Kt.suspend():Kt.state!=="off"&&Kt.stop())}function Uo(){b0(),tn.open&&tn.close(),Ye=""}function os(i,t,e,n,s){b0(),Ye=i,vM.textContent=t,_M.innerHTML=e,tn.dataset.mode=i,ut("close").hidden=i==="pause"||i==="results";for(let[r,o]of Object.entries(n))o&&(ut(r).onclick=o);tn.open||tn.showModal(),s?ut(s).focus({preventScroll:!0}):ut("close").focus({preventScroll:!0}),tn.scrollTop=0}function On(){Zt==="paused"?Ye==="pause"||Ye==="tilt"&&ud?Vs():bd():Zt==="results"?Ye==="results"?tu():iu():(Uo(),ut("play").focus({preventScroll:!0}))}function tu(){cancelAnimationFrame(Fn),Uo(),Hn(),Ae.run(!1,!0),rs=null,Qh(),_n("home"),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function eu(){Zt==="playing"&&Lr();let i=Zt==="home",t=Oe[le].pipe||le===Hs?le:gM;os("book","Trick book",`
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
      ${Ge("bookPlay",i?Ve?"Ride endless":"Ride "+Oe[t].name:"Resume","primary",i?"bolt":"play")}
    </div>`,{bookPlay:i?()=>{le!==t&&Un(t-le),Gs()}:Vs},"bookPlay"),Qa=Rg(nl,At,le===Lo||Ve)}function gd(){let i=(h,f)=>`<div><span>${h.map(bM).join("")}</span>${f}</div>`,t=Oe[le].pipe,e=le===Lo||Ve,n=le===Hs,s=At.difficulty==="pro",r=s?"Tap":"Hold",o=Kt?.active,a=Ve?`${r} ${Se?"Wild + Spin":"B + Z"} in the air. Link tricks over canyons, on rails and across five giant halfpipes.`:n?"Ride straight through the pink gates for giant loops and the blue gates for corkscrews. Steer wide for side jumps and rails.":e?`Start in pipe 3. Tap ${Se?"Grind":"G"} to catch a rail. On the rail, aim with ${o?"a tilt":"\u2190 \u2192"} and tap ${Se?"Hop":"G again"} to flip onto the pink line. Chain up to five rails in one jump.`:t?`${o?"Tilt to choose a wall.":"Pick a wall with an arrow."} The board carries you across after each landing. ${o?"Tilt":"Press the arrow"} toward the next wall to pump for more height.`:`${o?"Tilt to carve. Level the phone to straighten out.":"Carve with the arrows. Ease off to straighten out."} Ramps launch you automatically. Tap ${Se?"Pop":"Space"} near the lip for extra air.`,l=Ve?`<p>${ye("loop")}<span><b>Stay centered.</b> The gates lead into loops and corkscrews. ${Se?"Tap Pop":"Press Space"} on gold for a bigger exit.</span></p>
      <p>${ye("city")}<span><b>Chain the rails.</b> Ride straight for the first grind. ${Se?"Tap Hop":"Tap G"} on a rail to flip to the next one. ${Se?"Hold Grind":"Hold G"} to catch more as you cross the pipes.</span></p>
      <p>${ye("pipe")}<span><b>Pick a line.</b> ${o?"Keep tilting":"Hold an arrow"} off the lip to transfer. The last wall sends you into the next lap.</span></p>`:n?`<p>${ye("loop")}<span><b>Time your exit.</b> Tap ${Se?"Pop":"Space"} when the track turns gold for extra air. Hold ${Se?"Nose press":"V"} to exit with a frontflip.</span></p>
      <p>${ye("bolt")}<span><b>Cross the canyon.</b> Stay centered to hit all three rings. ${r} ${Se?"Wild and Spin":"B + Z"} to stack tricks, then boost after the last ring.</span></p>`:e?`<p>${ye("bolt")}<span><b>Jump farther.</b> ${Se?"Tap Hop":"Tap G"} on gold to clear an extra crossing. ${Se?"Charge":"Space"} in the air powers up your next jump.</span></p>
      <p>${ye("pipe")}<span><b>Flip into the pipe.</b> Ride off the end, or ${Se?"tap Drop":"release G and tap Space"}. Press ${Se?"Nose press":"V"} for a frontflip. ${r} ${Se?"Spin + Wild":"Z + B"} to stack tricks.</span></p>
      <p>${ye("city")}<span><b>Keep going.</b> ${Se?"Hold Grind to take every rail.":"Hold G to catch each rail and tap Space to hop."} To fly straight across, ${o?"tilt off the lip. Level out and tilt again":"hold just an arrow off the lip. Tap again"} to skip a pipe.</span></p>`:t?`<p>${ye("pipe")}<span><b>Go higher.</b> Tap ${Se?"Pop":"Space"} as you cross the blue line. Tap ${Se?"Boost":"Space again"} in the air for extra lift.</span></p>
      <p>${ye("bolt")}<span><b>Link walls.</b> ${r} ${Se?"Wild":"B"} on takeoff and add ${Se?"a spin or flip":"Z + X"} in the air. Land a trick on every wall to keep your streak. Rush doubles your points.</span></p>
      <p>${ye("pipe")}<span><b>Alley-oop.</b> ${o?"Tilt":"Hold the arrow"} toward the opposite wall and tap ${Se?"Spin":"Z"} to spin uphill.</span></p>`:`<p>${ye("peak")}<span><b>Stack tricks.</b> ${r} ${Se?"Wild":"B"} to start a wild move. Add a flip or a spin. Release the buttons and try a new combination on the next jump.</span></p>
    <p>${ye("bolt")}<span><b>Build Rush.</b> Collect bolts, hit rings and mix up tricks for double points and a burst of speed. Try the same keys on rails.</span></p>`,c=Se,u=c?`<div class="controls">
    <div><h3>On the snow</h3>${i(o?["Tilt"]:["\u2190","\u2192"],Ve?"Carve / transfer":e?"Transfer":t?"Pump":"Carve")}${e?i(["Grind"],"Catch / hop"):t||n?i(["Pop"],"Extra height"):i(["Jump"],"Ollie")}</div>
    <div><h3>In the air</h3>${i(["Wild"],"Tricks")}${i(["Boost"],"More air")}${s?i(["Land"],"Touchdown"):""}</div>
  </div>`:`<div class="controls">
    <div><h3>On the snow</h3>
    ${i(["\u2190","\u2192"],Ve?"Carve / transfer":e?"Pump / transfer":t?"Pump left / right":"Carve")}
    ${e?i(["G"],"Catch / hop"):i(["\u2191","\u2193"],"Tuck / brake")}
    ${i(["Space"],t?"Pop off lip":n?"Pop on gold":"Jump")}
    ${i(["T"],"Trick book")}</div>
    <div><h3>In the air</h3>
    ${i(["X","V"],"Backflip / frontflip")}
    ${i(["Z","C"],"Spin / grab")}
    ${i(["B"],"Wild tricks")}
    ${i(["Space"],"Air boost")}${s?i(["\u2193","S"],"Land on green"):""}</div>
    </div>`;os("help",Ve?"Endless Mega Park":n?"Ride Mega Park":e?"Ride Pipe City":t?"Ride the pipe":"How to play",`
    <p class="intro"><b>${zs(At.difficulty)} \xB7 ${dd[At.difficulty]}</b> ${a}</p>
    ${u}
    <div class="advice">
      ${c?`<p>${ye("tilt")}<span><b>Ride with two thumbs.</b> ${o?`Tap Center in your usual riding position. ${r} Spin on the left and Backflip on the right for a cork. Slide your right thumb to Wild to add a trick.`:"Slide between arrows to steer. Slide from Spin to Backflip for a cork. Tap Tilt in the upper right to free both thumbs."} Lift your thumbs to release tricks.</span></p>`:""}
      <p>${ye("check")}<span><b>Save a skid.</b> ${At.difficulty==="chill"?"Your board straightens itself on most skids.":o?"Level your phone on a small skid. For a bigger one, tilt toward the highlighted arrow to save your combo.":"Let go of the arrows on a small skid. For a bigger one, tap the highlighted arrow to keep your combo."} Land too far sideways and you\u2019ll catch an edge.</span></p>
      ${l}
      <p>${ye("rewind")}<span><b>${Se?"Tap Bank":"Press E"} to save your bonus.</b> ${Ve?"Banking keeps your combo going.":"Land more tricks to grow it up to 8\xD7."} Miss a trick and lose the bonus. ${Se?"Tap the rewind button":"Press Q"} to retry the last five seconds.</span></p>
    </div>
    <p class="aliases">${c?"Pause to replay tricks or finish an endless ride.":"WASD to ride &nbsp; \xB7 &nbsp; 1\u20138 for specials &nbsp; \xB7 &nbsp; Y to replay &nbsp; \xB7 &nbsp; Esc to pause &nbsp; \xB7 &nbsp; R to restart"}</p>
    <div class="helpButtons">${Ge("helpBook","Trick book","light","book")}${Ge("okHow",Zt==="home"?"Drop in":"Resume","primary","play")}</div>
  `,{okHow:Zt==="home"?Gs:Vs,helpBook:eu},"okHow")}function M0(i,t){return'<div class="medals">'+i.medals.map((e,n)=>`<span class="${t>=e?"achieved":""}">${ye("cup")}<strong>${ei(e)}</strong>${t>=e?ye("check"):""}</span>`).join("")+"</div>"}function xd(){let i=Oe[le],t=i.pipe||i.megaPark,e=Oe.map((n,s)=>`<button class="choice ${s===le?"selected":""}" id="course${s}" aria-pressed="${s===le}">
   <img src="${nl(n.id+".webp")}" alt="">
   <span>${n.name}<small>${n.level} &nbsp; \xB7 &nbsp; ${v0(n)}</small></span>
   ${s===le?ye("check"):""}</button>`).join("");os("trails","Choose a trail",`<div class="courses">${e}</div>
    <h3>${zs(At.difficulty)} \xB7 Medal targets</h3>${M0(i,jh().best[le])}
    <div class="trailActions">${Ge("goTrail","Drop in","primary","play")}${t?Ge("goEndless","Endless","light","infinity"):""}</div>`,{goTrail:()=>sl(!1),goEndless:t&&su},Ve?"goEndless":"goTrail"),Oe.forEach((n,s)=>ut("course"+s).onclick=()=>{Un(s-le),xd()})}function S0(){let i=(e,n)=>`<label class="setting">${e}<input type="checkbox" id="opt-${n}" ${At[n]?"checked":""}></label>`,t=(e,n)=>`<label class="setting">${e}<input id="opt-${n}" type="range" min="0" max="100" value="${Math.round(At[n]*100)}"></label>`;os("options","Settings",`
    <button class="setting" id="changeDifficulty">Difficulty<span>${zs(At.difficulty)} ${ye("next")}</span></button>
    ${Kt?'<button class="setting" id="tiltOption">Tilt steering<span>'+(Kt.active?"On":Kt.state==="auto"?"Auto":"Off")+" "+ye("next")+"</span></button>":""}
    ${i("Sound","sound")}
    ${t("Music","music")}
    ${t("Riding sounds","effects")}
    ${i("Control hints","hints")}
    ${i("Reduce motion","lowMotion")}
    <label class="setting">Graphics<select id="quality">${["Auto","Low","High"].map(e=>"<option "+(At.quality===e?"selected":"")+">"+e+"</option>").join("")}</select></label>
    ${Ge("saveOptions","Done")}
  `,{saveOptions:On,changeDifficulty:_0,tiltOption:Kt&&w0},"saveOptions");for(let e of["sound","music","effects","hints","lowMotion"]){let n=ut("opt-"+e);n.oninput=()=>{let s=n.type==="range";At[e]=s?n.valueAsNumber/100:n.checked,s&&At[e]>0&&(At.sound=ut("opt-sound").checked=!0),Ae.volume(),pd(),zn()},e==="effects"&&(n.onchange=()=>Ae.play("ui"))}ut("quality").onchange=()=>{At.quality=ut("quality").value,zn(),ci?.resize()}}function w0(){ja=!1,ud=Zt==="playing",ud&&R0(),os("tilt","Tilt steering",`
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
      ${Object.keys(Co).map(e=>'<button data-range="'+e+'">'+e+"</button>").join("")}
    </div>
    <div class="tiltActions">${Ge("tiltOff","Use arrows","dark")}${Ge("rideTilt","Drop in")}</div>
  `,{centerTilt:()=>Kt.recenter(),tiltOff:()=>{At.tilt=!1,zn(),Kt.stop(),On()},rideTilt:()=>{Kt.active?Zt==="paused"?Vs():Gs():Kt.enable()}});let i=ut("tiltResponse").querySelectorAll("button"),t=()=>i.forEach(e=>e.setAttribute("aria-pressed",Co[e.dataset.range]===Kt.range));for(let e of i)e.onclick=()=>{At.sensitivity=e.dataset.range,Kt.range=Co[At.sensitivity],zn(),t(),yd(Kt.target)};t(),Kt.active||Kt.state==="waiting"?(vd(Kt.state),Kt.listen()):Kt.enable()}function yd(i){if(Ye!=="tilt")return;let t=ut("tiltDial");t.setAttribute("aria-valuenow",Math.round(i*100)),t.style.setProperty("--lean",i.toFixed(3)),t.dataset.side=i<0?"left":i>0?"right":""}function T0(){!Os.size&&Kt?.active&&!en.tilt&&vd("on")}function vd(i){let t=Kt.active,e=en.tilt,n=i==="auto";if(t&&!e&&Os.size)return;if(t&&At.tilt===!1&&(At.tilt=!0,zn()),ut("tilt").classList.toggle("enabled",t),ut("tilt").setAttribute("aria-label",t?"Tilt steering on":n?"Automatic tilt steering on drop-in":"Tilt steering"),ut("tilt").querySelector("span").textContent=t?"Tilt on":n?"Auto tilt":"Tilt",ut("hud").classList.toggle("tilting",t),Za.hidden=!t,e!==t&&(en.tilt=t,ut("landing").dataset.cue="",delete ut("landing").dataset.balance,delete ut("hud").dataset.counter),Ye!=="tilt"){t&&Zt==="home"&&(Kt.suspend(),Kt.center=null),i==="silent"&&e&&Zt==="playing"&&(Hn(!0),el("Motion unavailable \xB7 Use arrows"));return}let s=i==="asking"||i==="waiting";ut("tiltHelp").textContent={asking:"Allow motion access to steer. Readings stay on your phone.",waiting:"Hold your phone still in your riding position.",on:"Lower either edge to carve. Try Spin and Backflip together for a cork.",denied:"Motion access is off. Allow motion for this site in your browser, then try again.",silent:"No motion readings. Check motion access on your phone or use the arrows.",unavailable:"Tilt needs a phone with motion sensors and a secure page. You can still ride with arrows."}[i]||"",ut("tiltLive").hidden=ut("tiltResponse").hidden=!t,ut("rideTilt").hidden=s||i==="unavailable",ut("rideTilt").textContent=t?Zt==="paused"?"Resume":"Drop in":"Try again",yd(0)}function _d(){E0(Zt==="results"?Ze.best||Ze.longest:Ze.playable(Ct))}function E0(i){let t=Zt==="results";if(!i){el("Land a trick to watch the replay");return}let e=Zt;e==="playing"&&(cancelAnimationFrame(Fn),Hn(),Ae.run(!1)),Uo(),_n("replay"),Nn=new Dh(ci,i,t,()=>{Nn.close(),Nn=null,_n(t?"results":"paused"),ci.render(Ct,0),e==="playing"?Vs():t?iu():bd()},(n,s)=>Ae.play("tumble",{...n,rate:s}))}function bd(){let i=Ct.endless;os("pause","Paused",`
  <p class="runInfo"><button class="pauseLevel" id="pauseLevel" title="Change difficulty">${zs(Ct.difficulty)}${ye("next")}</button>${ye(Ct.course.icon)} ${(i?"Endless ":"")+Ct.course.name} <b>\xB7</b> ${ei(Ct.score)} pts</p>
  <div class="menuButtons">
   ${Ge("resume","Resume","primary","play")}
   <div>${Ge("rewindPaused","Rewind 5s","dark","rewind")}${Ze.last?Ge("seeLast",Ze.last.fall?"View wipeout":"Replay trick","dark","film"):""}</div>
   <div>${Ge("restart","Restart","dark","restart")}${Ge("pauseBook","Trick book","dark","book")}</div>
   <div>${Ge("pauseHelp","Controls","dark","keyboard")}${Ge("pauseSettings","Settings","dark","gear")}</div>
  </div>
  <button class="textBtn" id="quit">${i?"End ride & save score":"Back to main menu"}</button>`,{resume:Vs,pauseLevel:_0,rewindPaused:Md,seeLast:Ze.last&&_d,restart:ko,pauseHelp:gd,pauseBook:eu,pauseSettings:S0,quit:i?SM:tu},"resume")}function A0(){let i=Ct.endless,t=jh();Jh=Ct.score>(i?t[Zh(le)]:t.best[le]),Jh&&(i?t[Zh(le)]=Ct.score:t.best[le]=Ct.score),Ct.flow&&(t.megaCombo=Math.max(t.megaCombo,Ct.flow.best)),At.plays++,zn()}function SM(){Ct.settleBank("finish"),Ct.fall&&Ze.last?.fall&&Ze.rememberFall(Ze.playable(Ct)),rs=null,Ct.score=Math.round(Ct.score),A0(),_n("results"),Ae.run(!1,!0),Ae.play("finish"),iu()}function iu(){let i=Ct.course,t=Ct.stats,e=Ct.pipe,{endless:n,flow:s}=Ct,r=jh(),o=n?r[Zh(le)]:r.best[le],a=Ze.best,l=Ze.longest?.frames.at(-1).fall,c=l?`<button id="seeFall">${ye("film")} Replay ${ei(l.distance)} m tumble</button>`:"",u=Go(a?.parts||t.bestList).join(" + "),h=n?"Endless ride":["Run complete","Bronze run","Silver run","Gold run"][kd(i,Ct.score)],f=Math.round(Ct.time*10),d=Math.floor(f/600),g=(f%600/10).toFixed(1).padStart(4,"0"),x=s?[[ei(s.best),"Best combo"],[ei(t.tricks),"Tricks"],[ei(s.walls),"Walls"],[ei(s.hops),"Rail hops"]]:e?[[e.highest.toFixed(1)+" m","Peak air"],[e.bestWalls,"Walls linked"],[e.bestMoves,"Combo moves"],e.multi?[e.transfers,"Transfers"]:[e.perfect,"Perfect pops"]]:[[t.tricks,"Tricks"],[t.combo,"In one jump"],[t.airTime.toFixed(1)+"s","Air time"],[t.best+"\xD7","Best chain"]],p=i.megaPark?Ge("otherTrail",s?"Classic park":"Ride endless","dark",s?"loop":"infinity"):e?Ge("otherTrail",e.endless?Oe[le].walls+" walls":"Ride endless","dark",e.endless?i.icon:"infinity"):Ge("otherTrail","Next trail","dark","next"),m=!s&&e?.multi?[`${e.visited.size} / ${e.centers.length} pipes visited`,t.rails&&`${t.rails} grind${t.rails===1?"":"s"} (${ei(e.railDistance)} m)`,e.hops&&`${e.longestLine} rails in one jump`,e.railPops&&`${e.railPops} gold pop${e.railPops===1?"":"s"}`,(e.doubles||!t.rails)&&`${e.doubles} double transfer${e.doubles===1?"":"s"}`].filter(Boolean).join(" &nbsp; \xB7 &nbsp; "):"",y=Ct.parkStats,_=(A,I)=>ei(A)+" "+I+(A===1?"":"s"),v=s?[_(y.loops+y.spirals,"stunt"),_(y.gaps,"gap"),_(s.rails,"crossing rail"),_(s.transfers,"transfer")].join(" &nbsp; \xB7 &nbsp; "):y?`${y.loops+y.spirals} / 6 stunts &nbsp; \xB7 &nbsp; ${y.gold} gold exits &nbsp; \xB7 &nbsp; ${y.gaps} / 4 gaps &nbsp; \xB7 &nbsp; ${y.perfect} perfect`:"",S=Ct.bank,T=s&&r.megaCombo?"Combo record &nbsp; "+_(r.megaCombo,"move")+" &nbsp; \xB7 &nbsp; ":!s&&e?.bestPoints?"Best combo &nbsp; "+ei(e.bestPoints)+" &nbsp; \xB7 &nbsp; ":"";os("results",h,`
    <p class="runInfo">${ye(i.icon)} ${i.name} <b>\xB7</b> ${s?(s.distance/1e3).toFixed(2)+" km <b>\xB7</b> ":e?e.hits+(e.hits===1?" wall":" walls")+" <b>\xB7</b> ":""}${d}:${g}</p>
    <div class="bigScore">${ei(Ct.score)}</div>
    <span class="newBest">${zs(Ct.difficulty)} &nbsp; \xB7 &nbsp; ${Jh?"New personal best!":"Best  "+ei(o)}</span>
    ${n?"":M0(i,Ct.score)}
    <div class="stats">${x.map(([A,I])=>`<span><b>${A}</b>${I}</span>`).join("")}</div>
    <p class="landingStats">${Ct.difficulty!=="chill"?_(t.perfectLandings,"perfect landing")+" &nbsp; \xB7 &nbsp; ":""}${t.saves?_(t.saves,"save")+" &nbsp; \xB7 &nbsp; ":""}${_(t.crashes,"wipeout")}${c}</p>
    ${m||v?`<p class="cityStats">${m||v}</p>`:""}
    ${S.total?`<p class="bankStats">Banked bonus &nbsp; <strong>+${ei(S.total)}</strong>${S.count>1?" &nbsp; \xB7 &nbsp; Best bank "+ei(S.best):""}</p>`:""}
    ${t.bestMove?'<p class="bestMove">'+T+"Best move &nbsp; +"+ei(a?.pts||t.bestMove)+"<b>"+u+"</b></p>":""}
    <div class="menuButtons">${Ge("retry","Ride again","primary","restart")}
      <div>${Ze.best?Ge("seeBest","Replay best","dark","film"):""}${p}</div>
    </div>
    <button id="homeResults" class="textBtn">Main menu</button>`,{retry:ko,seeBest:Ze.best&&_d,seeFall:l&&(()=>E0(Ze.longest)),otherTrail:i.megaPark||e?n?()=>sl(!1):su:()=>{Un(1),Gs()},homeResults:tu},"retry")}function R0(){cancelAnimationFrame(Fn),Hn(),_n("paused"),Ae.run(!1)}function Lr(){Zt==="playing"&&(R0(),bd())}function Vs(){Zt==="paused"&&(Uo(),Hn(),_n("playing"),Ae.run(!0),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),tl=performance.now(),Fn=requestAnimationFrame(nu))}function Md(){if(Zt!=="playing"&&Ye!=="pause")return;if(!rs.steps){el("At the start of the run");return}cancelAnimationFrame(Fn),Uo(),Hn(!0),_n("rewinding"),Ae.run(!1),Ae.play("rewind"),ci.spray.reset(),ci.trails.reset();let i=performance.now(),t=rs.steps,e=!1,n=()=>{e=!0};window.addEventListener("blur",n);function s(r){let o=At.lowMotion?1:Math.max(0,Math.min(1,(r-i)/435));if(o<1){let l=Math.round(t*o);ut("rewindTime").textContent="\u2212"+(l*ii).toFixed(1)+" s",ci.scrub(rs.at(l).ride),Fn=requestAnimationFrame(s);return}window.removeEventListener("blur",n);let a=rs.restore(Ct,Ze);Ja=0,en.reset(),_n("playing"),ci.scrub(Ct),en.update(Ct,Wi),Ae.run(!0),At.lowMotion&&el("Rewound "+a.toFixed(1)+" s"),tl=performance.now(),Fn=requestAnimationFrame(nu),(document.hidden||e)&&Lr()}s(i)}function wM(i,t){Ze.event(i,t),Ae.play(i,t),ci.event(Ct,i,t),en.event(Ct,i,t),i==="finish"&&(Zt="finishing",Kt?.active&&Kt.suspend(),A0(),Hn(),en.update(Ct,Wi),ut("pumpCue").hidden=!0,ut("toolbar").hidden=!0,ut("tip").hidden=!0,en.popup("Finish!",Jh?"New personal best":Ct.course.name,ei(Ct.score)))}function nu(i){if(Zt!=="playing"&&Zt!=="finishing")return;let t=Math.max(0,(i-tl)*.001),e=Math.min(.12,t);tl=i;let n=Wi;for(en.tilt&&Zt==="playing"&&(n=Kt.sample(e,Wi,Ct),Kt.axis!==ld&&(ld=Kt.axis,Za.style.setProperty("--lean",ld))),Ja+=e;Ja>=ii;)Ct.step(ii,n),Ze.record(Ct),Ct.finished?rs=null:rs.record(Ct,Ze),Ja-=ii;if(Zt==="playing"&&ci.performance(t),ci.render(Ct,e),Ae.update(Ct),Zt==="playing")en.update(Ct,n);else if(Ct.tail>=1.15){_n("results"),Ae.run(!1,!0),iu();return}Fn=requestAnimationFrame(nu)}function Gs(){return sl(Ve)}function ko(){return sl(!!Ct?.endless)}function su(){return sl(!0)}function x0(i){if(le===i)return su();Un(i-le),Gs()}async function sl(i){if(Zt==="loading")return;cancelAnimationFrame(Fn),Uo(),Hn(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Ae.unlock(),Ae.run(!1,!0),Ae.play("go"),_n("loading");let t=ja&&!Kt.active?Kt.enable():null;ja=!1,Ve=At.endlessMega=le===Hs&&i,At.trail=le,zn();let e=cl(le,{lap:Ve?1:0});e.pipe&&i&&(e.walls=1/0),ut("mountain").style.setProperty("--sky",e.sky),Ze=new Lh,Ct=new So(e,wM,At.difficulty),rs=new Ph(Ct,Ze),en.reset();try{if(!ci){let s=document.fonts.load("italic 900 112px Race").catch(()=>{});await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0))),await Promise.race([s,new Promise(r=>setTimeout(r,180))]),ci=new Yh(ut("world"),At,nl)}let n=fd;fd=null,await ci.prepare(e,n),ci.render(Ct,.18),t&&await t}catch(n){console.error("Unable to start the run",n),tu(),os("error","Lift stopped",`<p class="intro">The mountain couldn\u2019t load. Check your connection and make sure your browser has hardware acceleration enabled.</p>${Ge("tryAgain","Try again")}`,{tryAgain:ko},"tryAgain");return}_n("playing"),en.update(Ct,Wi),Ae.run(!0,!0),Ja=0,tl=performance.now(),Fn=requestAnimationFrame(nu),document.hidden&&Lr()}function C0(){At.sound=!At.sound,zn(),Ae.volume(),pd(),Ae.play("ui"),ut("opt-sound")&&(ut("opt-sound").checked=At.sound)}async function P0(){if(document.fullscreenEnabled)try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{el("Full screen is unavailable here.")}}document.addEventListener("fullscreenchange",()=>{let i=!!document.fullscreenElement;ut("fullscreen").innerHTML=ye(i?"reduce":"full");let t=i?"Exit full screen":"Full screen";ut("fullscreen").title=t+" (F)",ut("fullscreen").setAttribute("aria-label",t)});function il(i){Wi[i]=[...Do].some(t=>Bn[t]===i)||[...Os.values()].includes(i),document.querySelector('[data-hold="'+i+'"]')?.classList.toggle("down",Wi[i])}function TM(i,t){let e=Bn[i];e&&(Do.add(i),il(e),t.repeat||Ct.press(e,Wi))}document.addEventListener("pointerdown",()=>Ae.unlock(),{capture:!0});document.addEventListener("keydown",i=>{if(ut("app").inert||i.metaKey||i.ctrlKey||i.altKey||i.isComposing)return;let t=i.code;i.repeat||Ae.unlock();let e=t==="Enter"||t==="NumpadEnter";if(t==="KeyM"){i.repeat||C0();return}if(t==="KeyF"&&!tn.open){i.repeat||P0();return}if(Nn){Nn.key(i);return}if(t==="KeyQ"&&(Zt==="playing"||Ye==="pause")){i.preventDefault(),i.repeat||Md();return}if(t==="KeyY"&&(Zt==="playing"||Ye==="pause"||Ye==="results")){i.preventDefault(),i.repeat||_d();return}if(t==="KeyT"&&(Ye==="book"||Ye==="pause"||Ye==="help"||!tn.open&&["home","playing"].includes(Zt))){i.preventDefault(),i.repeat||(Ye==="book"?Zt==="paused"?Vs():On():eu());return}if(tn.open){if(Qa&&Qa.key(t)){i.preventDefault();return}if(t==="Escape"){i.preventDefault(),i.repeat||On();return}if(i.repeat&&(e||t==="Space")){i.preventDefault();return}!i.repeat&&Ye==="trails"&&["ArrowLeft","ArrowRight"].includes(t)?(i.preventDefault(),Un(t==="ArrowLeft"?-1:1),xd()):!i.repeat&&Ye==="pause"&&t==="KeyP"?Vs():!i.repeat&&["pause","results"].includes(Ye)&&t==="KeyR"&&ko();return}if(Zt==="home"){if(i.repeat)return;if(e||t==="Space"){if(i.target instanceof HTMLButtonElement&&i.target.matches(":focus-visible"))return;i.preventDefault(),Gs()}else t==="ArrowLeft"||t==="ArrowRight"?(i.preventDefault(),Un(t==="ArrowLeft"?-1:1),document.activeElement.blur()):t==="KeyH"?gd():/^(Digit|Numpad)[1-3]$/.test(t)&&(i.preventDefault(),md(Vn[Number(t.at(-1))-1]),Ae.play("ui"),document.activeElement.blur())}else if(Zt==="rewinding"&&Bn[t])i.preventDefault(),Do.add(t),il(Bn[t]);else if(Zt==="playing"){if(t==="Escape"||t==="KeyP"){i.preventDefault(),i.repeat||Lr();return}if(t==="KeyE"){i.preventDefault(),i.repeat||Ct.press("bank");return}if(t==="KeyR"){i.repeat||ko();return}Bn[t]&&(i.preventDefault(),i.repeat||TM(t,i))}});document.addEventListener("keyup",i=>{Do.delete(i.code),Bn[i.code]&&il(Bn[i.code])});ut("stomp").onpointerdown=i=>{Zt==="playing"&&(i.preventDefault(),Ct.press("down",Wi))};function cd(i,t){let e=Os.get(i);e!==t&&(t?Os.set(i,t):Os.delete(i),e&&il(e),t?(il(t),Ct.press(t,Wi)):T0())}for(let i of document.querySelectorAll("[data-hold]")){i.addEventListener("pointerdown",e=>{Zt==="playing"&&(e.preventDefault(),i.setPointerCapture(e.pointerId),cd(e.pointerId,i.dataset.hold))}),i.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"||!Os.has(e.pointerId))return;let n=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-hold]");if(n?.parentElement!==i.parentElement)return;let s=n.dataset.hold;s!=="jump"&&s!=="grind"&&cd(e.pointerId,s)});let t=e=>cd(e.pointerId);i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t),i.addEventListener("lostpointercapture",t),i.oncontextmenu=e=>e.preventDefault()}for(let[i,t]of Object.entries({bank:()=>{Zt==="playing"&&Ct.press("bank")},rewind:Md,play:Gs,quickMega:()=>{Un(Hs-le),Gs()},quickEndless:()=>{Un(Hs-le),su()},quickPipe:()=>x0(y0),quickCity:()=>x0(Lo),help:gd,guide:eu,previous:()=>Un(-1),next:()=>Un(1),trailInfo:xd,settings:S0,fullscreen:P0,sound:C0,close:On,pause:Lr}))ut(i).onclick=t;document.addEventListener("click",i=>{i.target.closest("button:not(#play,#sound,#previous,#next)")&&Ae.play("ui"),i.detail&&i.target.closest("button:focus")&&i.target.closest("button").blur()});tn.addEventListener("cancel",i=>{i.preventDefault(),On()});tn.addEventListener("click",i=>{i.target===tn&&!["pause","results"].includes(Ye)&&On()});window.addEventListener("blur",()=>{Hn(),Nn?.pause(),Zt==="playing"&&Lr()});document.addEventListener("visibilitychange",()=>{document.hidden?(Hn(),Nn?.pause(),Lr(),Kt?.listening&&Kt.suspend()):(Ye==="tilt"||Zt==="home"&&ja&&!Kt.active)&&Kt.listen()});window.addEventListener("resize",()=>{ci?.resize(),Nn&&Nn.seek(Nn.time),ci&&Ct&&(Zt==="paused"||Zt==="results")&&ci.render(Ct,0)});ut("startup").dispatchEvent(new Event("ready"));ja&&Kt.enable({prompt:!1});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
