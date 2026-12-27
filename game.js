(()=>{var zh=2*Math.PI,Po=n=>n*n*(3-2*n),td=(n,t,e)=>{let i=Math.hypot(n,t,e);return[n/i,t/i,e/i]},Jf=(n,t)=>td(n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]),ts=.79,oi=-.19,Ue=80,Os=n=>1-Po(Math.min(1,n/18));function Bs(n,t,e,i,s,r=1){let o=[],a=n==="loop",l=a?72:r===2?128:98,c=(h,f,d,p)=>o.push({x:s*h,s:e+f,h:d,up:p});if(a){let f=l-56,d=-i*.42,p=d/(i+f/zh),x=m=>-6*Po(m)+p*28*m*m*(m-1);for(let m=0;m<24;m++){let g=m/24;c(x(g),g*28,1.85*Po(g),[0,1,oi*Os(g*28)])}for(let m=0;m<=128;m++){let g=m/128,y=zh*g;c(-6*Math.cos(Math.PI*g)+d*Math.sin(y),28+f*g+i*Math.sin(y),1.85+i*(1-Math.cos(y)),[0,Math.cos(y),Math.sin(y)])}for(let m=1;m<=24;m++){let g=1-m/24;c(-x(g),l-g*28,1.85*Po(g),[0,1,oi*Os(g*28)])}}else{let h=128*r;for(let f=0;f<=h;f++){let d=f/h,p=zh*r*Po(d),x=i*(1-Math.cos(p))+4.85*Math.sin(d*Math.PI)**2,m=Os(l*Math.min(d,1-d));c(i*Math.sin(p),l*d,x,[-s*Math.sin(p)*(1-m),m+Math.cos(p)*(1-m),oi*m])}o[h].x=o[h].h=0}let u=0;for(let h=0;h<o.length;h++){let f=o[h],d=o[h-1]||f,p=o[h+1]||f;u+=Math.hypot(f.x-d.x,f.h-d.h+oi*(f.s-d.s),f.s-d.s),f.at=u,f.tangent=td(p.x-d.x,p.h-d.h+oi*(p.s-d.s),d.s-p.s),f.side=Jf(f.tangent,f.up),f.up=Jf(f.side,f.tangent)}return{type:"stunt",kind:n,name:t,x:0,s:e,len:l,hand:s,turns:r,path:o,length:u,loop:a,stunt:!0}}function Pr(n,t,e=0){let i=n.path,s=0,r=i.length-1;for(;r-s>1;){let h=r+s>>1;i[h].at<=t?s=h:r=h}let o=i[s],a=i[r],l=Math.max(0,Math.min(1,(t-o.at)/(a.at-o.at))),c=(h,f)=>h+(f-h)*l,u={x:c(o.x,a.x),s:c(o.s,a.s),h:c(o.h,a.h),lo:s,t:l};if(e&&t<18){let h=d=>e*c(Os(o.at)*o.side[d],Os(a.at)*a.side[d]),f=-h(2);u.x+=h(0),u.h=Math.max(0,u.h+h(1)-f*oi),u.s+=f}return u}function Io(n){return n.rail?.stunt?n.rail.s+n.rail.len*n.grind.progress:n.s}function zg(){return{tracks:[Bs("loop","Sky loop",44,17,1),Bs("twist","Corkscrew",458,6.6,1),Bs("loop","Switch loop",896,21,-1),Bs("twist","Double helix",1112,6.3,-1,2),Bs("loop","Summit loop",1588,23,1),Bs("twist","Twin spiral",1800,7,1,2)],jumps:[[256,76,"First light"],[692,84,"Glacier gap"],[1376,94,"Cloud nine"],[2064,100,"Last flight"]]}}var jf=[["loop","gap"],["twist","loop"],["gap","double"],["loop","gap","twist"],["gap","loop"],["double","gap"],["loop","twist","gap"],["gap","loop","double"]],Qf=["First light","Glacier gap","Cloud nine","Skyfall","Split peak","Whiteout"];function Hg(n,t){let e=n===1,i=[],s=[],r=jf[(n-1)%jf.length],o=e?44:r[0]==="gap"?136:108,a=n%2?1:-1;for(let l of r)if(l==="gap"){let c=e?80:76+2*Math.floor(t()*13);s.push([o,c,Qf[(n-1)%Qf.length]]),o+=224}else{let c=l==="loop",u=l==="double",h=c?e?17:17+Math.floor(t()*7):6+t()*1.25,f=c?e?"Sky loop":a>0?"Summit loop":"Switch loop":u?a>0?"Twin spiral":"Double helix":"Corkscrew",d=Bs(c?"loop":"twist",f,o,h,a,u?2:1);i.push(d),o+=d.len+140,a=-a}return{tracks:i,jumps:s,pipeStart:Math.ceil(o/Ue)*Ue,walls:e?3:2+Math.floor(t()*3)}}function ed(n,t,e,i){let{tracks:s,jumps:r,...o}=e?Hg(e,i):zg(),a=[];e>1&&n("boost",0,12,{len:11,w:8});let l=(c,u,h,f)=>{for(let d=0;d<h;d++)n("bolt",u,c+d*f,{h:1.14})};for(let c of s){t.push(c),l(c.s-29,0,5,5.2);for(let u of[-1,1]){let h=u*12.6;if(u===c.hand){let f=c.s+(c.loop?61:14);n("ramp",h,f,{w:6.85,len:16,mega:!0,height:4.5}),n("hoop",h,f+26,{radius:2.85,h:13.1})}else n("rail",h,c.s+5,{len:c.len*.68,curve:!0});l(c.s-19,h,3,5.5)}}for(let[c,u,h]of r){let f={s:c,width:u,end:c+u,name:h};a.push(f),n("ramp",0,c,{gap:f,xl:!0,mega:!0,w:37,len:32,height:10.6}),l(c-60,0,5,5.5);for(let[d,p]of[[24,27.35],[54,36.15],[86,30.35]])n("hoop",0,c+d,{h:p,radius:4.15,gap:f})}return{...o,tracks:s,gaps:a,inGap:c=>a.some(u=>c>u.s&&c<u.end)}}var W=(n,t,e)=>Math.max(t,Math.min(e,n)),ne=(n,t,e)=>n+(t-n)*e,Bt=n=>n*n*(3-2*n),Zt=(n,t,e,i)=>ne(n,t,1-Math.exp(-e*i)),Oe=Math.PI*2;function hi(n){return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}var Be=[{name:"Bluebird Peak",id:"peak",level:"Easy",icon:"sun",seed:176,speed:21,length:1600,medals:[15e3,45e3,95e3],snow:"#fffef8",shade:"#82a8d4",shadeDeep:"#587bac",fog:"#93b9db",tree:"#13486a",rock:"#4d7198",flags:"#ff4d19",second:"#0071ed",sky:"#0060ce",rail:"#0758cf",sun:"#fff5dd",lines:[[57,"K0"],[133,"B-7 R5"],[208,"P-10 K0 K10"],[292,"R-8 K5"],[362,"K-4 P8"],[440,"K-11 R0 B10"],[525,"B0"],[615,"R-7 K6"],[692,"K-10 P0 K10"],[778,"R-11 K-1 R9"],[847,"K-10 T-2 B7"],[927,"B-5 R9"],[1015,"K-9 R0 K9"],[1092,"P-6 K5"],[1160,"B0"],[1250,"K-10 L0 R9"],[1318,"R-7 B6"],[1400,"B-7 K6"],[1500,"K-11 B0 K11"]]},{name:"Ember Pass",id:"sunset",level:"Medium",icon:"sunset",seed:214,speed:23,length:1950,medals:[25e3,65e3,14e4],snow:"#ffe6c4",shade:"#8078a6",shadeDeep:"#5c528e",fog:"#d89da7",tree:"#382d67",rock:"#644f77",flags:"#fc3075",second:"#5435bf",sky:"#6350b2",rail:"#602392",sun:"#ffce88",lines:[[60,"R-11 B0 R11"],[150,"B-8 T0 K9"],[230,"P-9 R0 K10"],[295,"K-10 K0 R10"],[370,"R-12 B-2 P10"],[458,"K-10 L0 K8"],[530,"K-8 R1 K10"],[600,"R-9 K1 T10"],[678,"B-9 B8"],[767,"R-11 K-1 R9"],[842,"K-9 R0 K10"],[914,"P-10 K-1 T9"],[990,"B-8 R6"],[1080,"T-9 R0 B10"],[1164,"K-11 R-1 K9"],[1239,"R-9 B1 P12"],[1324,"B-10 R2 K12"],[1419,"P-10 K0 R10"],[1489,"K-9 T-2 K8"],[1564,"B-8 R6"],[1656,"R-9 L1 B10"],[1746,"P-11 K-2 K8"],[1836,"B-9 B8"]]},{name:"Aurora Ridge",id:"aurora",level:"Expert",icon:"moon",seed:537,speed:25,length:2300,medals:[4e4,9e4,18e4],snow:"#c5e3ff",shade:"#465e9a",shadeDeep:"#263f78",fog:"#394a7c",tree:"#121746",rock:"#302862",flags:"#fb3182",second:"#20f3ff",sky:"#171951",rail:"#fd357b",sun:"#cacfff",lines:[[59,"K-10 R0 B10"],[146,"K-10 B1 R11"],[236,"B-9 T0 K8"],[324,"R-11 K-1 L9"],[398,"K-10 T0 R9"],[474,"P-9 B0 K11"],[562,"R-10 T-1 B9"],[653,"B-9 R1 K11"],[741,"K-10 R0 K10"],[816,"P-10 K-1 R9"],[892,"K-10 R0 T9"],[966,"T-9 B1 R11"],[1050,"R-12 K-2 B10"],[1146,"B-10 R2 T10"],[1234,"K-11 L0 K9"],[1312,"R-10 B0 K11"],[1400,"P-9 K0 R9"],[1479,"K-11 T-1 B8"],[1569,"B-9 R4"],[1659,"R-10 K-1 T9"],[1734,"K-9 R1 K10"],[1811,"R-11 L-2 B9"],[1902,"B-10 R1 K11"],[1996,"T-9 K0 R9"],[2070,"P-10 R0 K9"],[2175,"K-11 B0 K11"]]},{name:"Big Air",id:"clouds",level:"Freestyle",icon:"bolt",seed:1442,speed:22,length:1850,medals:[1e5,225e3,45e4],snow:"#fffdf4",shade:"#8baee0",shadeDeep:"#5c77ac",fog:"#b6cce5",tree:"#17508a",rock:"#5567a3",flags:"#e33285",second:"#5838cf",sky:"#008bff",rail:"#5d32d8",sun:"#fff4d9",lines:[[48,"R-11 X0 R11"],[158,"K-11 X0 K11"],[268,"R-10 X0 B11"],[378,"B-11 X0 R11"],[488,"P-10 X0 K11"],[598,"R-11 X0 P10"],[708,"K-11 X0 K11"],[818,"R-11 X0 R11"],[928,"B-11 X0 P11"],[1038,"P-10 X0 K11"],[1148,"R-10 X0 R10"],[1258,"B-11 X0 K11"],[1368,"K-11 X0 B11"],[1478,"R-11 X0 P10"],[1588,"B-11 X0 R10"],[1698,"B-11 X0 B11"]]},{name:"Halfpipe",id:"halfpipe",level:"Freestyle",icon:"pipe",pipe:!0,seed:3917,speed:18,walls:18,medals:[1e5,6e5,15e5],snow:"#e7f4ff",shade:"#5477aa",shadeDeep:"#2f5585",fog:"#5874a4",tree:"#132960",rock:"#485d9e",flags:"#ff2675",second:"#06e5ff",sky:"#282bb5",rail:"#3153c3",sun:"#ffe5fb"},{name:"Pipe City",id:"pipe-city",level:"5 pipes",icon:"city",pipe:!0,seed:6238,speed:19,walls:20,medals:[175e3,9e5,25e5],snow:"#ffecd6",shade:"#7284b4",shadeDeep:"#4b5984",fog:"#b7aed1",tree:"#192c68",rock:"#3f528c",flags:"#ff3066",second:"#993eff",sky:"#3650bf",rail:"#4b4dcb",sun:"#ffe0bd",colors:["#963cff","#00cbcf","#ff6729","#0088ff","#ff266a"]},{name:"Mega Park",id:"mega-park",level:"Stunts",icon:"loop",megaPark:!0,seed:76476,speed:28.8,length:2290,medals:[195e3,405e3,68e4],snow:"#fff1da",shade:"#8598c6",shadeDeep:"#50618e",fog:"#c4bbd4",tree:"#284675",rock:"#394977",flags:"#fc3067",second:"#0b9add",sky:"#3167aa",rail:"#16357e",sun:"#ffdebd",lines:[]}],Ya=18,$a=8,Ee=9.81,Ut={radius:Ya,flat:$a,rim:$a+Ya,arc:$a+Math.PI*Ya/2,popLine:$a+Ya*.65,maxAir:56,boostedMax:66,gap:20};function Si(n){let{radius:t,flat:e,arc:i}=Ut,s=Math.sign(n);if(Math.abs(n)<=e)return{x:n,h:0,angle:0};let r=(Math.min(Math.abs(n),i)-e)/t;return{x:s*(e+t*Math.sin(r)),h:t*(1-Math.cos(r)),angle:r*s}}function id(n,t){let{flat:e,radius:i,rim:s}=Ut,r=n.colors?.length||1,o=2*s+Ut.gap,a=Array.from({length:r},(f,d)=>(d-(r-1)/2)*o),l=a.at(-1)+s,c=()=>0,u=f=>(n.megaPark?oi:-.165)*f,h=f=>{if(Math.abs(f)>l)return i-Math.max(0,Math.abs(f)-l-26)*.27;let d=Math.abs(f-Math.round(f/o)*o);if(d>s)return i-Math.min(5.5,(d-s)*1.75);let p=Math.max(0,d-e);return i-Math.sqrt(Math.max(0,i*i-p*p))};return{...n,index:t,pipes:r,centers:a,spacing:o,half:l,center:c,slope:u,bank:h,floor:(f,d)=>u(d)+h(f),objects:[]}}function Za(n=0,{lap:t=0,tail:e=null}={}){let i=Be[n];if(i.pipe)return id(i,n);let s=[],r=(y,v,_,b)=>s.push({type:y,x:v,s:_,...b}),o=t?i.seed+Math.imul(t,2654435761)>>>0:i.seed,a=hi(o),l=18,c=i.megaPark?()=>0:y=>{let v=n===3?.73:1+n*.24;return(14*Math.sin(y*.0104)-9.5*Math.sin(y*.016+.3)+7.1*Math.sin(y*.025-.6))*v},u=i.megaPark?y=>oi*y:y=>-.218*y+2.9*Math.cos(y/47)+1.1*Math.sin((y-20)/19)+(n===3?.85:n)*1.12*Math.sin(y/31),h=i.megaPark?ed(r,s,t,a):null,f=t&&i.megaPark?id({...i,pipe:!0,seed:o,speed:19,colors:Be.find(y=>y.id==="pipe-city").colors,walls:h.walls},n):null,d=(y,v)=>{let _=Math.max(0,Math.abs(y)-13.5);if(!_)return 0;let b=1+.23*Math.sin(.017*v);if(h)for(let A of h.gaps)b*=Bt(W(Math.max(A.s-v,v-A.end)/18,0,1));if(_<5)return _*_*.132*b;let E=(_-5)*(.036+.095*Math.sin(v*.034+Math.sign(y)*.9));return 3.3*b+E*(h?b:1)},p=y=>Bt(W(Math.max((y-h.pipeStart+Ue)/Ue,e?1-y/Ue:0),0,1)),x=f?(y,v)=>{let _=p(v);if(_===0)return d(y,v);let b=f.bank(y+(v<Ue&&e?e.x:0));return _===1?b:ne(d(y,v),b,_)}:d,m=(y,v)=>u(v)+x(y,v);for(let y=0;y<i.lines.length;y++){let[v,_]=i.lines[y],b=_.split(" ");for(let[E,A]of b.entries()){let I=A[0],S=Number(A.slice(1));if(["K","B","X"].includes(I)){let C=I==="X",L=I==="B"||C;r("ramp",S,v,{xl:C,mega:L,w:C?11.5:y===0&&!n?10.4:L?8.6:7.3,height:C?5.2:L?3.5:2.25,len:C?18.5:L?14.5:11}),(L||y===0||(y+E+n)%4===0)&&r("hoop",S,v+(C?25:L?22:16)*(i.speed/21),{h:C?15.1:L?9.55:6.9,radius:2.85})}if(I==="R"&&r("rail",S,v-6,{len:18+a()*7,curve:y%3===0}),I==="P"&&r("boost",S,v-9,{len:11,w:6}),I==="T"&&r("pine",S,v,{radius:1.35,height:6.6}),I==="L"&&r("log",S,v,{radius:3.5,height:1.1}),I==="L"||I==="T"||(n===3?I!=="X":E>0&&(E+y)%2)||y===0&&S!==0&&n===0)continue;let M=I==="X"?23:I==="B"?19:16,R=y===0||n===3?0:(a()-.5)*7;for(let C=0;C<4;C++)r("bolt",S+R*C/3,v-M-C*6,{h:1.15})}}if(!h)for(let y=115;y<i.length-80;y+=112){let v=a()>.5?1:-1;for(let _=0;_<5;_++){let b=v*(14+_*.7),E=y+_*5;r("bolt",b,E,{h:1.25+x(b,E)})}}f||r("finish",0,i.length,{}),s.sort((y,v)=>y.s-v.s),s.forEach((y,v)=>y.key=v);let g={...i,...h,index:n,seed:o,half:l,center:c,slope:u,floor:m,bank:x,objects:s};return f&&Object.assign(g,{lap:t,city:f,tail:e,blend:p,length:1/0,centers:f.centers,colors:f.colors,pipes:f.pipes}),g}var tn=1.65;function ui(n,t,e=n.x){let i=W(1+(t-n.s)/n.len,0,1),s=W((Math.abs(e-n.x)-n.w*.5)/tn,0,1);return n.height*i*(.25+.75*i)*(1-s)}function en(n,t){return t<n.s?1.06*W(1+(t-n.s)/3.6,0,1):1.06+(n.curve?Math.sin(W((t-n.s)/n.len,0,1)*Math.PI)*1.24:0)}function nd(n,t){return n.medals.reduce((e,i)=>e+(t>=i?1:0),0)}var kn=["chill","sport","pro"];var es=n=>n.difficulty!=="chill";function Hh(n,t){n.lastTrick=n.t,n.inputLeft=t,n.stomp&&n.stomp!=="early"&&(n.stomp="held")}function sd(n,t){let e=n.air;if(n.difficulty!=="pro"||!e||e.stomp||n.crash)return;let i=n.remainingAir;i>1.3||e.t+i<.75||(e.stomp=i>.46?"early":t?"held":i<=.2?"perfect":"good")}function Vh(n){n.stomp="",n.window=0,n.edge=0,n.inputLeft=void 0}function rd(n){return Math.max(n.flip.duration-n.flip.t,n.spin.duration-n.spin.t,n.special?n.specialLength-n.specialTime:0)}function od(n,t,e,i){let s=n.air;t&&Hh(s,e);let r=n.difficulty==="pro";e<=(r?.46:.72)&&s.t+e>=.75&&(!s.window&&(r||t)&&n.emit("landNow"),s.window+=i);let o=s.t-(s.lastTrick??-1),a=Math.min(1,Math.max(0,1-e/.72));s.edge=a*Math.max(0,1-o/(r?.1:.16))}function Ka(n){let t=n.air;if(!es(n)||t.t<.75||t.window<.23)return"safe";if(n.difficulty==="pro")return!t.stomp&&n.remainingAir>.2*.5?"safe":rd(t)>0?"short":t.stomp||(t.lastTrick===t.t?"held":"missed");let e=t.t-(t.lastTrick??-1);return e?t.inputLeft>=.16?t.inputLeft<=.46?"perfect":"safe":e<.16?"late":"safe":"late"}var zs=n=>Object.hasOwn(Lo,n),Lo={late:"Release tricks sooner",early:"Wait for green",held:"Release tricks first",short:"Unfinished trick",missed:"Missed the landing",obstacle:"Clipped an obstacle"};function ad(n){let t=n.air;if(!es(n)||!t||n.crash)return"";let e=n.remainingAir;if(e>1.3||t.t+e<.75)return"";let i=t.lastTrick===t.t;if(n.difficulty==="pro"){let s=rd(t);return s>e+.006?!t.approach&&!t.boosted&&e>.065?"rescue":"short":t.stomp?s>0&&!zs(t.stomp)?"finishing":t.stomp:i?e>.46?"prepare":"release":e>.46?"ready":"stomp"}return t.lastTrick===void 0?"":i?e<.16?"late":e<=.72?"release":"ride":Math.max(t.inputLeft??0,e+t.t-t.lastTrick)<.16?"late":"safe"}var is=[{id:"barrel",name:"Barrel roll",duration:.71,points:340,color:"#37e8ff",hint:"Roll a full turn sideways, like a stunt plane."},{id:"kick",name:"Kickflip",duration:.68,points:380,color:"#ffce18",hint:"Kick the board loose and flip it twice under your boots."},{id:"heli",name:"Helicopter",duration:.76,points:410,color:"#65fbd5",hint:"Float above your board while it spins three times."},{id:"orbit",name:"Orbit",duration:1.05,points:560,color:"#ff4f9b",hint:"Send a free-spinning board on a full orbit around you."},{id:"super",name:"Superman",duration:.96,points:500,color:"#ff9633",hint:"Stretch out in flight and tow your board by one hand."},{id:"hand",name:"Handstand",duration:1.06,points:600,color:"#40ecff",hint:"Plant both hands on the board and kick your feet into the sky."},{id:"rocket",name:"Rocket ride",duration:.9,points:470,color:"#ff7c3e",hint:"Stand the board on its tail and launch upright like a rocket."},{id:"vortex",name:"Vortex",duration:1.04,points:660,color:"#d389ff",hint:"Whip around a tilted axis as the board spins the other way."}],ns=Object.fromEntries(is.map(n=>[n.id,n])),Do=["orbit","kick","barrel","hand","vortex","super","heli","rocket"],Hs=["spin","flip","front","grab","wild",...is.map(n=>n.id)],Gh=()=>({count:0,positive:0,t:0,duration:0,angle:0,sign:1});function Ja(n,t){return{kind:n,pop:t,t:0,spin:Gh(),flip:Gh(),grip:"",gripTime:0,gripPose:0,grabs:[],hoop:!1,move:"",boosted:!1,kickTime:-5,special:null,specialTime:0,specialLength:0,queue:[],tricks:[],specialPoints:0,combo:0,gripLock:0}}var ld=n=>["","","Double ","Triple ","Quad ","Quintuple "][n]??n+"\xD7 ";function Ir(n,t=!1){let{spin:e,flip:i}=n,s=i.count+(t&&i.duration?1:0),r=e.count+(t&&e.duration?1:0),o=i.positive+(t&&i.duration&&i.sign>0?1:0),a=e.positive+(t&&e.duration&&e.sign>0?1:0),l=s>o&&o>0,c=r*360;if(s&&r){if(l)return"Rewind cork "+c;let u=o?a?"Cork":"Rodeo":a?"Misty":"McTwist";return ld(s)+u+" "+c}return s?l?"Rewind flip":ld(s)+(o?"Backflip":"Frontflip"):r?(a===0?"BS ":a===r?"FS ":"Revert ")+c:""}function ja(n){let t=n.spin.count,e=n.flip.count,i=+(t>0)+ +(e>0)+ +(n.grabs.length>0)+ +(n.tricks.length>0),r=(n.entry?.points||0)+(n.entry?.count&&i?165:0)+Math.max(0,i-1)*130+Math.max(0,n.grabs.length-1)*100,o=e>n.flip.positive&&n.flip.positive>0;return t*155+e*215+n.specialPoints+n.gripTime*108+(n.grip?90:0)+r+(o?280:0)}function ko(n,t=!1){let e=n.transfer?.rail&&n.entry?[...n.entry.parts]:[],i=Ir(n,t);return i&&e.push(i),n.transfer&&!n.approach&&e.push(n.transfer.steps===2?"Double transfer":"Transfer"),n.alley&&e.push("Alley-oop"),n.entry&&!n.transfer?.rail&&e.push(...n.entry.parts),e.push(...n.grabs,...n.tricks.map(s=>s.name)),t&&n.special&&e.push(n.special.name),!e.length&&!n.approach&&e.push({canyon:"Canyon jump",stunt:"Kick out",pipe:"Wall air",rail:"Rail pop",bank:"Wall air",mega:"Big air",xl:"Sky high",ramp:"Air",ollie:"Ollie"}[n.kind]||"Air"),e}function Uo(n){let t=[];for(let e=0;e<n.length;){let i=n[e],s=1;for(;e+s<n.length&&n[e+s]===i;)s++;t.push((s===1?"":s+"\xD7 ")+i),e+=s}return t}function qh(n,t=!1){let e=Uo(ko(n,t));if(n.entry&&n.transfer?.rail){let a=Ir(n,t)||n.special?.name||n.tricks.at(-1)?.name,l=n.approach?"Hop to "+n.transfer.rail.name:n.entry.rails>1?n.entry.rails+" rails":n.transfer.rail.name;return a?l+" + "+a:l+" transfer"}let i=e.join(" + ");if(i.length<=29||e.length===2)return i;let s=e[e.length-1],r=e[0].length+s.length<=21;return(r?e[0]+" + "+s:e[0])+" + "+(e.length-(r?2:1))+" more"}function Wh(n,t,e,i,s,r,o,a){if(!t.duration&&(a||n.taps[e])){let c=n.difficulty==="pro",u=n.taps[e]?.29:t.count?s*.83:.4;(c||r>u+.07)&&(t.sign=i,t.t=0,t.duration=c?s:Math.min(r-.065,s),c&&(n.spent[e]=!0),n.taps[e]=0,n.emit("trick",e))}if(!t.duration)return;t.t+=o;let l=Math.min(1,t.t/t.duration);if(t.angle=t.sign*(l*.55+Bt(l)*.45)*Oe,l>=1){t.count++,t.sign>0&&t.positive++;let c=n.air;e==="spin"&&c?.wall&&t.sign===-c.wall&&!c.alley&&(c.alley=!0,n.emit("alley")),t.t=t.duration=t.angle=0,n.emit("rotation",e)}}function Vg(n,t,e,i,s){if(!t.special){let r=t.queue[0];if(r||(r=is.find(u=>n.taps[u.id])?.id),!r&&(n.taps.wild||e("wild"))&&(r="wild"),r||(r=is.find(u=>e(u.id))?.id),!r)return;let o=r==="wild",a=ns[o?Do[n.tour%Do.length]:r],l=n.taps[r]||t.queue.length,c=n.difficulty==="pro";if(!c&&s<a.duration*(l?.55:.79)+.08)return;t.queue.length&&t.queue.shift(),o&&n.tour++,n.taps[r]=0,t.special=a,t.specialTime=0,t.specialLength=c?a.duration:Math.min(s-.07,a.duration),c&&(n.spent[r]=!0),n.emit("special",a)}if(t.specialTime+=i,t.specialTime>=t.specialLength){let r=t.special;t.specialPoints+=r.points*(t.tricks.includes(r)?.45:1),t.tricks.push(r),t.special=null,t.specialTime=0,t.specialLength=0,n.emit("specialDone",r)}}function Qa(n,t,e){let i=n.air;i.t+=e,n.stats.airTime+=e;let s=n.remainingAir,r=l=>t[l]&&!n.spent[l];es(n)&&od(n,Hs.some(l=>t[l]),s,e);let o=n.taps.front>0||!n.taps.flip&&r("front")&&(!r("flip")||i.flip.sign>0);Wh(n,i.spin,"spin",t.left?-1:1,.71,s,e,r("spin")),Wh(n,i.flip,o?"front":"flip",o?-1:1,.78,s,e,r(o?"front":"flip"));let a=s>.115&&(n.taps.grab>0||r("grab"));if(a){let l=t.left?"Tail grab":t.right?"Nose grab":t.down?"Stalefish":t.up?"Melon":"Indy";i.gripLock=Math.max(0,i.gripLock-e),(!i.grip||!i.gripLock&&l!==i.grip)&&(i.grip=l,i.gripLock=.22,i.grabs.includes(l)||(i.grabs.push(l),n.emit("trick","grab"))),i.gripTime+=e}i.gripPose=Zt(i.gripPose,a?1:0,16,e),Vg(n,i,r,e,s),i.combo=i.spin.count+i.flip.count+i.grabs.length+i.tricks.length+(i.entry?.count||0)+ +!!i.transfer,i.move=qh(i,!0)}function cd(n){if(!n?.special)return null;let t=W(n.specialTime/n.specialLength,0,1),e=Bt(W(Math.min(t,1-t)*4.35,0,1)),i=Oe*(.3*t+.7*Bt(t));return{id:n.special.id,weight:e,theta:i,t}}function ss(){return{t:0,spin:Gh(),gripPose:0,press:0,pressHold:0,pressDir:0,moves:[],special:null,specialTime:0,specialLength:0,handDone:!1}}function No(n,t=!1){let e=[...n.moves],i=n.spin.count+(t&&n.spin.duration?1:0);return i&&e.unshift("Rail "+i*360),t&&n.special&&e.push("Handplant"),e}function Lr(n,t,e){let i=n.grind;i.t+=e;let s=l=>t[l]&&!n.spent[l];Wh(n,i.spin,"spin",t.left?-1:1,.56,1/0,e,s("spin")),!i.special&&!i.handDone&&(s("wild")||n.taps.wild||s("hand")||n.taps.hand)&&(i.special=ns.hand,i.specialTime=0,i.specialLength=.83,n.taps.wild=n.taps.hand=0,n.emit("special",i.special)),i.special&&(i.specialTime+=e,i.specialTime>=i.specialLength&&(i.moves.push("Handplant"),i.handDone=!0,n.emit("specialDone",i.special),i.special=null)),(n.taps.flip||n.taps.front)&&(i.pressHold=.36,i.pressDir=n.taps.front?-1:1,n.taps.flip=n.taps.front=0),i.pressHold=Math.max(0,i.pressHold-e);let r=s("front")?-1:s("flip")?1:i.pressHold?i.pressDir:0;i.press=Zt(i.press,r,14,e);let o=!i.special&&(s("grab")||n.taps.grab>0);i.gripPose=Zt(i.gripPose,o?1:0,16,e);let a=l=>{i.moves.includes(l)||(i.moves.push(l),n.emit("trick","grind"))};Math.abs(i.press)>.74&&a(i.press>0?"Tail press":"Nose press"),i.gripPose>.78&&a("Grab slide")}function Dr(n,t){let e=No(t),i=t.moves.length+t.spin.count,s=t.moves.length*180+(t.handDone?285:0)+t.spin.count*210;n.entry={parts:e,count:i,points:s},n.entryPress=t.press,t.spin.duration&&(n.spin={...t.spin,count:0,positive:0}),t.special&&(n.special=t.special,n.specialTime=t.specialTime,n.specialLength=t.specialLength)}function hd(n,t){if(n.air&&n.land(),n.crash)return;n.ramp=null,n.rail=t;let e=n.grind=ss();e.distance=e.progress=0,e.offset=n.x,e.startSpeed=Math.max(t.loop?36:29,n.speed+3.5),n.vh=n.vx=0,n.h=0,n.s=t.s,n.collected.add(t.key),n.taps.jump=0,n.emit("stunt",t)}function ud(n,t,e){let i=n.rail,s=n.grind,r=n.course.slope(i.s)-n.course.slope(n.s)-n.h;n.speed=Math.sqrt(Math.max(1,s.startSpeed**2+2*Ee*(r-.038*s.distance)));let o=Math.min(i.length-s.distance,n.speed*e);s.distance+=o,s.progress=s.distance/i.length,n.score+=o*1.5;let a=Pr(i,s.distance,s.offset);if(n.vx=(a.x-n.x)/e,n.vh=(a.h-n.h)/e,n.s=a.s,n.x=a.x,n.h=a.h,n.turn=Zt(n.turn,n.steer*.32,8,e),t.front||n.taps.front?s.outFlip="front":(t.flip||n.taps.flip)&&(s.outFlip="flip"),Lr(n,t,e),n.taps.jump){let c=s.progress>=ts;(!s.pop||c&&!s.sweet)&&n.emit("stuntCharge",{sweet:c}),s.pop=!0,s.sweet=c,n.taps.jump=0}if(s.distance<i.length)return;n.speed=W(n.speed*.89,25,31),n.vx=0,n.stats.jumps++,n.launch("stunt",s.sweet?14.2:s.pop?12.2:10.1,!0,{sweet:s.sweet,stunt:i});let l=n.air;Dr(l,s),l.entry.stunt=i,l.entry.sweet=!!s.sweet,l.entry.parts.unshift(i.name),l.entry.count+=i.turns,l.entry.points+=Math.round(s.distance*5)+(s.sweet?1150:s.pop?380:0),l.combo=l.entry.count,n.taps[s.outFlip||"flip"]=.32}function fd(n,t,e){if(n.air){let o=n.s;if(n.s=t.s,n.land(),n.crash)return;n.s=o}let i=1.75*t.height/t.len,s=n.speed/Math.hypot(1,i);n.speed=W(s,24.6,28.3);let r=22+(e?1.65:0)+W((s-25)*.125,0,.65);n.h=Math.max(n.h,t.height),n.launch("canyon",r,e),n.air.gap=t.gap,n.air.rings=0,n.emit("gap",t.gap)}var qi=40,Gg=33,Un=18,ki=.72,Xh=5,dd=2.4,Wg=[{name:"Sky arch",color:"#02f6ff"},{name:"Riptide",color:"#ff429a"},{name:"Switchback",color:"#ad74ff"},{name:"Double dip",color:"#ff9930"},{name:"Scissors",color:"#fa3d85"},{name:"High wire",color:"#4ad9ff"},{name:"Sidewinder",color:"#994cfd"},{name:"Roller",color:"#ff7951"}];function tl(n,t,e,i){let s=(2+2*Math.abs(e%2)+t*3)%4+(Math.floor(e/2)%2?0:4),r=(n.centers[t]+n.centers[t+1])*.5;return{bridge:!0,dir:i,mid:r,gap:t,slot:e,shape:s,...Wg[s],s:e*qi+4,len:Gg,x:r-i*(Ut.gap/2-dd)}}function Di(n,t){let e=W(t,0,1),i=Math.sin(Math.PI*e),s=2*e-1,r=Ut.gap/2-dd,o=r*(2*Bt(e)-1),a=0;switch(n.shape){case 0:a=1.78*i*i;break;case 1:a=1.26*i*i-4.42*i**8;break;case 2:a=1.18*i*i,o=Math.sign(s)*r*Bt(Math.abs(s))+4.1*Math.sin(4*Math.PI*e)*i*i;break;case 3:a=1.69*i*i-3.66*Math.sin(2*Math.PI*e)**2;break;case 4:o+=8.25*Math.sin(2*Math.PI*e)*i*i,a=.85*i*i+1.6*Math.sin(2*Math.PI*e)**2;break;case 5:a=3.85*i*i;break;case 6:o-=3.55*Math.sin(6*Math.PI*e)*i**4,a=1.33*Math.sin(3*Math.PI*e)**2;break;case 7:a=2.26*Math.sin(3*Math.PI*e)*i*i;break}let l=W((e-.82)/.18,0,1);return{x:n.mid+o*n.dir,h:Ut.radius+a+1.39*l*l,s:n.s+n.len*e}}function el(n,t){let e=Di(n,t-.001),i=Di(n,t+.001),s=i.s-e.s;return{dx:(i.x-e.x)/s,dh:(i.h-e.h)/s}}function pd(n,t,e){let i=n.remainingAir,s=n.speed,r=(s+Un)*.5,o=r*i,a=Math.round((n.s+o-4)/qi),l=Math.ceil((n.s+o*.56-4)/qi),c=tl(n.course,t>0?e:e-1,Math.max(a,l),t),u=c.s-n.s,h=r+Math.max(0,38-Math.max(Un,s))/1.5,f=Math.max(i,u/h);return f>i&&(n.vh=.5*Ee*f-(n.h-Ut.radius)/f),{rail:c,start:n.s,speed:s,duration:f,adjust:u-r*f,elapsed:0}}function il(n,t){let e=n.rail,i=n.grind;if(i.number>=Xh)return null;let s=i.progress>=ki,r=t?-t:s?e.dir:-e.dir,o=e.slot+(s?2:1);return i.next?.dir===r&&i.next.slot===o?i.next:tl(n.course,e.gap,o,r)}function md(n,t,e){let i=t.s-n.s,s=.5*(n.speed+Un),r=W(i/s,1.29,3.07),o=()=>{let a=Math.min(n.speed,1.19*i/r),l=i-.5*(a+Un)*r;return{rail:t,start:n.s,speed:a,duration:r,adjust:l,elapsed:0,hop:!0}};for(let a=0;a<3;a++){let l=o(),c=r;for(let u=1;u<32;u++){let h=u/32,f=(xd(l,h)-n.rail.s)/n.rail.len;if(f>=1)break;let x=2*((Di(n.rail,f).h-n.h-(Ut.radius-n.h)*h)/(h*(1-h))+1.35)/Ee;x>c*c&&(c=Math.sqrt(x))}if(c<=r+.001)break;r=Math.min(3.12,c)}return e&&(r+=.21),o()}function gd(n){let t=n.rail,e=n.grind,i=n.course.slope(t.s)+Ut.radius-n.course.slope(n.s)-n.h,s=e.entrySpeed2+2*Ee*(i-.059*e.distance);return Math.sqrt(Math.max(0,s))*Math.cos(e.pitch)*Math.cos(e.yaw)}function xd({duration:n,start:t,speed:e,adjust:i},s){return t+n*s*(e+.5*(Un-e)*s)+i*Bt(s)}function yd(n,t,e){let{duration:i,speed:s,adjust:r}=t;t.elapsed=Math.min(i,t.elapsed+e);let o=t.elapsed/i,a=(Un-s)*o;n.s=xd(t,o),n.speed=s+a+6*o*(1-o)*r/i}var{radius:Nn,arc:Fo,flat:_d,popLine:qg,maxAir:vd}=Ut,nl=Math.PI*.5,kr=class{constructor(t){this.walls=t.walls,this.centers=t.centers,this.lane=Math.floor(this.centers.length/2),this.visited=new Set([this.lane]),this.transfers=this.doubles=0,this.armed=!1,this.railDistance=this.railPops=this.hops=this.longestLine=0,this.hits=0,this.q=0,this.angle=0,this.direction=0,this.speed=0,this.target=this.energy=4.25,this.pumped=!1,this.pop=0,this.height=this.peak=this.lastPeak=0,this.streak=this.moves=this.points=0,this.pumps=this.perfect=0,this.bestWalls=this.bestMoves=this.bestPoints=this.highest=0,this.done=!1,this.crouch=0,this.lastDirection=0,this.buffered=0}get offset(){return this.centers[this.lane]}get multi(){return this.centers.length>1}hasLane(t=1){let e=this.lane+t*this.direction;return!!this.direction&&e>=0&&e<this.centers.length}get ending(){return this.hits>=this.walls}get sweetSpot(){return this.q*this.direction>=qg}get endless(){return this.walls===1/0}addEnergy(t){this.target=W(this.target+t*(1-this.target/vd),2.2,vd)}steer(t,e){if(!(!e||this.ending)){if(t.rail){t.grind.side=e,t.grind.next=il(t,e);return}if(t.air){this.multi&&e===this.direction&&this.transfer(t);let i=t.air.transfer?this.direction:-this.direction;e===i&&t.remainingAir<.46&&(this.buffered=e);return}this.direction||(this.direction=e),e===this.direction&&!this.pumped&&(this.pumped=!0,this.pumps++,this.addEnergy(3.35),t.emit("pump",{side:e}))}}transferOption(t){let e=t.air;return!this.multi||!e||e.transfer?.rail||t.vh<0||!this.hasLane()?0:e.transfer?e.transfer.steps===1&&this.hasLane(2)&&e.skipReady&&t.remainingAir>=2.2?2:0:t.remainingAir>=.88?1:0}canCatch(t){let e=t.air;return!this.multi||this.ending||!this.hasLane()||t.rail?!1:e?e.transfer?.rail||e.transfer?.steps===2||t.vh<0||t.remainingAir<.88?!1:(t.x-this.offset)*this.direction<Ut.rim+2.2:!0}requestRail(t){if(!(!this.multi||this.ending)){if(this.autoRail=!1,t.rail){t.grind.pop=!0,t.grind.hop=!!t.grind.next;return}if(t.air?.approach&&t.remainingAir<.27&&(t.air.hopQueued=!0),!t.air){(!this.direction||this.hasLane())&&(this.armed=!this.armed);return}this.canCatch(t)&&this.transfer(t,!0)}}transfer(t,e=!1){let i=e&&this.hasLane()?1:this.transferOption(t);if(!i)return;let s=this.lane,r=s+i*this.direction,o=this.centers[r]-this.direction*Ut.rim,a=Math.abs(o-(this.offset+this.direction*Ut.rim));if(t.air.transfer={steps:i,from:s,to:r,target:o,distance:a},e){let l=pd(t,this.direction,this.lane);t.air.approach=l,t.air.transfer.rail=l.rail,t.emit("railAim",l.rail)}else t.emit("transfer",t.air.transfer)}flyAcross(t,e){let i=t.air.approach?.rail.x??t.air.transfer.target,s=t.remainingAir;if(s<=e||Math.abs(i-t.x)<1e-8){t.x=i,t.vx=0;return}let r=e/s,o=i-t.x,a=t.vx;if(a*s/o>3){let l=a*s/o,c=(1-r)**(l-1);t.x+=o*(1-(1-r)*c),t.vx*=c}else t.x+=o*Bt(r)+a*e*(1-r)**2,t.vx=(1-r)*(6*r*o/s+a*(1-3*r))}popOff(t){let e=this.sweetSpot?2:1;e>this.pop&&(this.addEnergy((e===2?3.6:1.45)-(this.pop?1.45:0)),this.pop=e,e===2&&this.perfect++,t.emit("pipePop",{perfect:e===2})),t.taps.jump=0}onSnow(t,e,i,s){let r=+!!e.right-+!!e.left;this.steer(t,this.buffered||r),this.buffered=0;let o=this.multi&&(this.armed||e.grind||this.autoRail&&!r);if(!this.direction&&t.time>=(o?.21:.88)&&(this.direction=1),o&&this.hasLane()&&!this.pumped&&this.steer(t,this.direction),t.taps.jump&&!this.ending&&this.popOff(t),!this.direction)return;let a=this.direction;this.target=Math.max(2.2,this.target-t.brake*i*5),this.energy=Zt(this.energy,this.target,this.q*a<0?3.3:10,i);let l=Math.max(0,Nn+this.energy-t.h),c=Math.sqrt(2*s*l),u=Si(this.q+a*c*i*.5),h=Math.sqrt(2*s*Math.max(0,Nn+this.energy-u.h));this.speed=this.hits||this.q*a>_d?h:Zt(this.speed,h,4.2,i);let f=this.ending&&t.flow;f&&(this.speed*=Math.sqrt(W(-this.q*a/_d,0,1))),this.q=W(this.q+a*this.speed*i,-Fo,Fo),f&&this.q*a>=-.01?(this.q=this.speed=0,this.done=!0):!f&&this.ending&&this.q*a>=-1&&(this.q=-a,this.done=!0);let{x:d,h:p,angle:x}=Si(this.q);this.angle=x,t.x=this.offset+d,t.h=p,t.vx=a*this.speed*Math.cos(x),t.vh=a*this.speed*Math.sin(x),t.turn=Zt(t.turn,a*W(this.speed/34,.53,.95),9,i);let m=this.pop?.55:this.pumped?.34:.12;this.crouch=Zt(this.crouch,m*(1-.55*Math.abs(x)/nl),12,i),!(this.q*a<Fo||this.ending)&&(this.energy=this.target,t.vx=0,this.peak=this.height=0,t.h=Nn,t.launch("pipe",Math.sqrt(2*s*this.energy),!!this.pop),t.air.wall=a,t.air.perfect=this.pop===2,t.air.pumped=this.pumped,o&&this.hasLane()?this.transfer(t,!0):this.multi&&r===a&&this.transfer(t),this.autoRail=!1,this.armed=!1)}catchRail(t){let e=t.air,i=e.approach.rail,s=Ka(t);if(zs(s)){t.wipeout(s),this.lane=i.gap+ +(i.dir<0),this.direction=-i.dir,this.q=i.dir*Fo,this.lastPeak=this.peak,this.skidFrom=t.x,t.vx=0;return}e.cleanCatch=s==="perfect",e.cleanCatch&&t.stats.perfectLandings++;let r=t.grind=ss();r.incoming=e,r.number=(e.entry?.rails||0)+1,r.progress=r.distance=0;let o=t.gradeAt(i.s);r.yaw=0,r.pitch=Math.atan(o),r.entrySpeed2=Un**2*(1+o*o),this.angle=0,t.rail=i,r.next=il(t,0),e.hopQueued&&r.next&&(r.pop=r.hop=!0),t.air=null,t.s=i.s,t.x=i.x,t.speed=Un,t.vx=t.vh=0,t.squat=.42,t.emit("rail",i),e.cleanCatch&&t.emit("perfectCatch")}slideToWall(t){let e=W(t.fall.age/.48,0,1),i=-this.direction;t.x=this.skidFrom+(this.offset+i*Ut.rim-this.skidFrom)*Bt(e),this.angle=i*nl*Bt(e),e>=1&&(this.skidFrom=null,this.hits++,this.speed=0,this.energy=0)}onRail(t,e,i){let s=t.rail,r=t.grind,o=r.progress=W((t.s-s.s)/s.len,0,1),a=Di(s,o),l=el(s,o),c=a.s-(r.s??s.s),u=t.course.slope(a.s+1)-t.course.slope(a.s);r.distance+=Math.hypot(a.x-t.x,a.h-t.h+c*u,c),r.s=a.s,t.x=a.x,t.h=a.h,r.yaw=-Math.atan(l.dx),r.pitch=Math.atan((l.dh+u)*Math.cos(r.yaw)),t.speed=gd(t),t.vx=l.dx*t.speed,t.vh=l.dh*t.speed,this.height=Math.max(0,t.h-Nn),this.crouch=Zt(this.crouch,o>=ki?.4:.12,12,i),t.turn=Zt(t.turn,W(l.dx*1.3,-.8,.8),9,i);let h=+!!e.right-+!!e.left;h&&(r.side=h),r.next=il(t,r.side),e.front||t.taps.front?r.outFlip="front":(e.flip||t.taps.flip)&&(r.outFlip="flip"),Lr(t,e,i),t.taps.jump&&(r.pop=!0,r.next&&(r.hopOnJump??e.grind)&&(r.hop=!0),t.taps.jump=0),(o>=1||r.pop&&o>=.15)&&this.kickOut(t)}kickOut(t){let e=t.grind,i=e.incoming,s=!!e.pop&&e.progress>=ki,r=e.hop?md(t,e.next,i.charged):null,o=r?.duration?.5*Ee*r.duration+(Nn-t.h)/r.duration:10.6+(e.pop?1.35:0)+(s?2.4:0)+(i.charged?1.85:0)+W(t.vh*.18,-.85,1.65);t.launch("pipe",o,!0,{sweet:s,rail:i.transfer.rail,hop:!!r});let a=t.air;a.transfer=r?{...i.transfer,rail:r.rail}:i.transfer,r&&(a.approach=r),a.railYaw=e.yaw,a.wall=i.wall,a.pumped=i.pumped,a.perfect=i.perfect,a.queue=i.queue,Dr(a,e);let l=a.entry,c=i.entry;l.rails=e.number,l.airTime=i.t+(c?.airTime||0),l.railTime=e.t+(c?.railTime||0),l.distance=e.distance+(c?.distance||0),l.railMoves=l.count+1+(c?.railMoves||0),l.sweet=s,l.gold=(c?.gold||0)+Number(s),l.parts=[...ko(i),i.transfer.rail.name,...l.parts],l.count+=i.combo;let u=410+e.distance*24+(s?620:0)+(e.number-1)*375;l.points+=ja(i)+i.t*62+u*(i.cleanCatch?1+.25:1),a.combo=l.count+1,t.countTricks(i),t.taps[e.outFlip||"flip"]=.32}inAir(t,e,i,s){let r=t.air,o=this.direction;r.transfer&&this.flyAcross(t,i),t.h+=t.vh*i-s*i*i*.5,t.vh-=s*i,this.height=Math.max(0,t.h-Nn),this.peak=Math.max(this.peak,this.height),this.highest=Math.max(this.highest,this.peak),this.crouch=Zt(this.crouch,0,12,i);let a=t.remainingAir;r.transfer?.steps===1&&r.t>.08&&a>=2.65&&(r.skipReady=!0);let l=r.approach?0:r.transfer?-o:o,c=Bt(W(Math.min(r.t,a)/.36,0,1)),u=r.entry?0:o;this.angle=(r.t<a?u:l)*nl*(1-c),r.recoveryAngle&&(this.angle+=r.recoveryAngle*(1-Bt(W((r.t-r.kickTime)/.36,0,1))));let h=r.transfer?.58+Math.min(.36,Math.abs(t.vx)/80):.75*W(t.vh/7,-1,1);if(t.turn=Zt(t.turn,o*h,11,i),Qa(t,e,i),t.vh>0||t.h>Nn)return;let f=Math.sqrt(Math.max(0,t.vh*t.vh+2*s*(t.h-Nn)));if(t.h=Nn,r.approach){this.catchRail(t);return}r.transfer&&(this.lane=r.transfer.to,this.q=l*Fo,t.x=r.transfer.target,t.vx=0),this.angle=l*nl,this.height=0,this.lastPeak=this.peak,this.hits++,t.land(),this.direction=-l,this.pumped=!1,this.pop=0,this.speed=t.crash?f*.34:f,this.energy=this.speed*this.speed/(2*s),t.vh=-this.speed}link(t,e,i,s){e.combo?(this.streak=this.lastDirection===-e.wall?this.streak+1:1,this.moves+=e.combo,this.bestMoves=Math.max(this.bestMoves,this.moves),this.bestWalls=Math.max(this.bestWalls,this.streak)):(this.streak=this.moves=this.points=0,t.chain=t.combo=0),this.lastDirection=e.transfer?-e.wall:e.wall;let r=0,o=!1;if(e.entry&&(this.railDistance+=e.entry.distance,this.railPops+=e.entry.gold,this.hops+=e.entry.rails-1,this.longestLine=Math.max(this.longestLine,e.entry.rails),t.stats.rails+=e.entry.rails),e.transfer){this.transfers++;let l=e.transfer.steps===2;l&&this.doubles++;let c=!this.visited.has(this.lane);this.visited.add(this.lane),o=c&&this.visited.size===this.centers.length,r=(l?2100:660)+(c?500:0)+(o?4500:0)}this.addEnergy(.55+(e.transfer?1.1:0)+(e.combo?1.45:0)+(i&&s?.85:0)+(e.boosted?.9:0));let a=Math.round(this.peak*10)/10;return{count:this.streak,moves:this.moves,above:a,transfer:e.transfer,complete:o,rail:e.entry,perfect:e.perfect,pumped:e.pumped,side:e.wall,scale:1+(e.pumped?.14:0)+(e.perfect?.16:0),bonus:Math.round(r+a*12+(e.perfect?340:e.pop?90:0)+(e.pumped?140:0)+(e.alley?330:0))}}step(t,e,i){this.done||(t.rail?this.onRail(t,e,i):t.air?this.inAir(t,e,i,Ee):this.onSnow(t,e,i,Ee))}};function bd(){return{distance:0,moves:0,best:0,walls:0,transfers:0,hops:0,rails:0,armed:!1,next:null}}function Md(n,t){let e=n.flow;t.combo?(e.moves+=t.combo,e.best=Math.max(e.best,e.moves)):e.moves=n.chain=n.combo=0,n.pipe&&(e.walls++,t.transfer&&e.transfers++,t.entry&&(e.rails+=t.entry.rails,e.hops+=t.entry.rails-1))}function Xg(n,t){let e=n.course,i=n.pipe=new kr(e.city),s=Math.max(0,Math.abs(n.x)-Ut.flat);i.q=s?Math.sign(n.x)*(Ut.flat+Ut.radius*Math.asin(s/Ut.radius)):n.x,i.angle=Math.sign(n.x)*Math.asin(s/Ut.radius);let r=+!!t.right-+!!t.left;i.direction=r||(Math.abs(n.x)>4?-Math.sign(n.x):e.lap%2?1:-1),i.speed=Math.max(0,i.direction*n.vx),i.target=i.energy=W(8+n.speed*.22+(n.rush?2:0),11,19),i.autoRail=!0,i.armed=n.flow.armed,n.flow.armed=!1,n.bankLock=0}function Sd(n){let{course:t,pipe:e,air:i,flow:s}=n,r=i?.transfer?.to??e.lane,o=i?n.remainingAir:0,a=t.city.speed+n.tuck*2.5-n.brake*4+(n.rush?2:0),l=n.s+a*o+(n.speed-a)*(1-Math.exp(-.24*o))/.24,c=s.next?.tail.s-l;if(s.next&&r===s.next.tail.lane&&c>=28&&c<=86)return;let u=Math.ceil((l+38)/qi)*qi,h={city:t.city,s:u,x:e.centers[r],lane:r};s.next=Za(t.index,{lap:t.lap+1,tail:h})}function Yg(n){Sd(n);let t=n.pipe,e=n.flow.next.tail,{x:i,s}=e;n.course=n.flow.next,n.flow.next=null,n.x-=i,n.s-=s,t.centers=t.centers.map(r=>r-i),n.first=0,n.collected=new Set,n.emit("rebase",e)}function wd(n,t,e){let i=n.pipe;if(!i){n.s>=n.course.pipeStart&&!n.air&&!n.rail&&Xg(n,t);return}if(!i.ending){i.hits===i.walls-1&&(n.air&&!n.air.approach?Sd(n):n.flow.next=null);return}n.s>=n.course.pipeStart&&Yg(n),i.done&&(n.turn=Zt(n.turn,0,9,e),i.crouch=Zt(i.crouch,0,9,e),n.s>=0&&(n.pipe=null,n.emit("lap",n.course.lap)))}var Xd=0,Eu=1,Yd=2;var Tu=1,$d=2,Sn=3,Ei=0,yi=1,he=2,Wn=0,Ys=1,ln=2,Au=3,Ru=4,Zd=5,ds=100,Kd=101,Jd=102,jd=103,Qd=104,tp=200,ep=201,ip=202,np=203,El=204,Tl=205,sp=206,rp=207,op=208,ap=209,lp=210,cp=211,hp=212,up=213,fp=214,$l=0,Zl=1,Kl=2,$s=3,Jl=4,jl=5,Ql=6,tc=7,ec=0,dp=1,pp=2,qn=0,mp=1,gp=2,xp=3,yp=4,_p=5,vp=6,bp=7;var Cu=300,er=301,ir=302,ic=303,nc=304,la=306,ps=1e3,fs=1001,Al=1002,Ti=1003,Mp=1004;var ca=1005;var Fi=1006,sc=1007;var bs=1008;var cn=1009,Pu=1010,Iu=1011,ro=1012,rc=1013,Ms=1014,hn=1015,oo=1016,oc=1017,ac=1018,ao=1020,Lu=35902,Du=35899,ku=1021,Uu=1022,$i=1023,Jr=1026,lo=1027,lc=1028,cc=1029,Nu=1030,hc=1031;var uc=1033,ha=33776,ua=33777,fa=33778,da=33779,fc=35840,dc=35841,pc=35842,mc=35843,gc=36196,xc=37492,yc=37496,_c=37808,vc=37809,bc=37810,Mc=37811,Sc=37812,wc=37813,Ec=37814,Tc=37815,Ac=37816,Rc=37817,Cc=37818,Pc=37819,Ic=37820,Lc=37821,Dc=36492,kc=36494,Uc=36495,Nc=36283,Fc=36284,Bc=36285,Oc=36286;var qo=2300,Rl=2301,Sl=2302,xu=2400,yu=2401,_u=2402;var Sp=3200,wp=3201;var Fu=0,Ep=1,un="",ze="srgb",Zs="srgb-linear",Xo="linear",ge="srgb";var Xs=7680;var vu=519,Tp=512,Ap=513,Rp=514,Bu=515,Cp=516,Pp=517,Ip=518,Lp=519,bu=35044,nr=35048;var Ou="300 es",on=2e3,Yo=2001;var Gn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yh=Math.PI/180,Cl=180/Math.PI;function pa(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fi[n&255]+fi[n>>8&255]+fi[n>>16&255]+fi[n>>24&255]+"-"+fi[t&255]+fi[t>>8&255]+"-"+fi[t>>16&15|64]+fi[t>>24&255]+"-"+fi[e&63|128]+fi[e>>8&255]+"-"+fi[e>>16&255]+fi[e>>24&255]+fi[i&255]+fi[i>>8&255]+fi[i>>16&255]+fi[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function $g(n,t){return(n%t+t)%t}function $h(n,t,e){return(1-e)*n+e*t}function Bo(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function wi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var te=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ae=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(h!==x||l!==f||c!==d||u!==p){let m=1-a,g=l*f+c*d+u*p+h*x,y=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let b=Math.sqrt(v),E=Math.atan2(b,g*y);m=Math.sin(m*E)/b,a=Math.sin(a*E)/b}let _=a*y;if(l=l*m+f*_,c=c*m+d*_,u=u*m+p*_,h=h*m+x*_,m===1-a){let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+u*h+l*d-c*f,t[e+1]=l*p+u*f+c*h-a*d,t[e+2]=c*p+u*d+a*f-l*h,t[e+3]=u*p-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ed.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zh.copy(this).projectOnVector(t),this.sub(Zh)}reflect(t){return this.sub(Zh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zh=new U,Ed=new Ae,Gt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],x=s[0],m=s[3],g=s[6],y=s[1],v=s[4],_=s[7],b=s[2],E=s[5],A=s[8];return r[0]=o*x+a*y+l*b,r[3]=o*m+a*v+l*E,r[6]=o*g+a*_+l*A,r[1]=c*x+u*y+h*b,r[4]=c*m+u*v+h*E,r[7]=c*g+u*_+h*A,r[2]=f*x+d*y+p*b,r[5]=f*m+d*v+p*E,r[8]=f*g+d*_+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,p=e*h+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(s*c-u*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Kh.makeScale(t,e)),this}rotate(t){return this.premultiply(Kh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Kh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Kh=new Gt;function zu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dp(){let n=jr("canvas");return n.style.display="block",n}var Td={};function Qr(n){n in Td||(Td[n]=!0,console.warn(n))}function kp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ad=new Gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rd=new Gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zg(){let n={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ge&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ge&&(s.r=Kr(s.r),s.g=Kr(s.g),s.b=Kr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===un?Xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zs]:{primaries:t,whitePoint:i,transfer:Xo,toXYZ:Ad,fromXYZ:Rd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:Ad,fromXYZ:Rd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),n}var ce=Zg();function Vn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Kr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Nr,Pl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Nr===void 0&&(Nr=jr("canvas")),Nr.width=t.width,Nr.height=t.height;let s=Nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Nr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Vn(e[i]/255)*255):e[i]=Vn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kg=0,to=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=pa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Jh(s[o].image)):r.push(Jh(s[o]))}else r=Jh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Jh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Pl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jg=0,jh=new U,Pe=class n extends Gn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=fs,s=fs,r=Fi,o=bs,a=$i,l=cn,c=n.DEFAULT_ANISOTROPY,u=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=pa(),this.name="",this.source=new to(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jh).x}get height(){return this.source.getSize(jh).y}get depth(){return this.source.getSize(jh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ps:t.x=t.x-Math.floor(t.x);break;case fs:t.x=t.x<0?0:1;break;case Al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ps:t.y=t.y-Math.floor(t.y);break;case fs:t.y=t.y<0?0:1;break;case Al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=Cu;Pe.DEFAULT_ANISOTROPY=1;var De=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,_=(d+1)/2,b=(g+1)/2,E=(u+f)/4,A=(h+x)/4,I=(p+m)/4;return v>_&&v>b?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=E/i,r=A/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=I/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=A/r,s=I/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Il=class extends Gn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Pe(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Fi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new to(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Il{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},$o=class extends Pe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ll=class extends Pe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,nn):nn.fromBufferAttribute(r,o),nn.applyMatrix4(t.matrixWorld),this.expandByPoint(nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sl.copy(i.boundingBox)),sl.applyMatrix4(t.matrixWorld),this.union(sl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,nn),nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Oo),rl.subVectors(this.max,Oo),Fr.subVectors(t.a,Oo),Br.subVectors(t.b,Oo),Or.subVectors(t.c,Oo),rs.subVectors(Br,Fr),os.subVectors(Or,Br),Vs.subVectors(Fr,Or);let e=[0,-rs.z,rs.y,0,-os.z,os.y,0,-Vs.z,Vs.y,rs.z,0,-rs.x,os.z,0,-os.x,Vs.z,0,-Vs.x,-rs.y,rs.x,0,-os.y,os.x,0,-Vs.y,Vs.x,0];return!Qh(e,Fr,Br,Or,rl)||(e=[1,0,0,0,1,0,0,0,1],!Qh(e,Fr,Br,Or,rl))?!1:(ol.crossVectors(rs,os),e=[ol.x,ol.y,ol.z],Qh(e,Fr,Br,Or,rl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fn=[new U,new U,new U,new U,new U,new U,new U,new U],nn=new U,sl=new Yi,Fr=new U,Br=new U,Or=new U,rs=new U,os=new U,Vs=new U,Oo=new U,rl=new U,ol=new U,Gs=new U;function Qh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Gs.fromArray(n,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=t.dot(Gs),c=e.dot(Gs),u=i.dot(Gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var jg=new Yi,zo=new U,tu=new U,bn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):jg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zo.subVectors(t,this.center);let e=zo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zo.copy(t.center).add(tu)),this.expandByPoint(zo.copy(t.center).sub(tu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bn=new U,eu=new U,al=new U,as=new U,iu=new U,ll=new U,nu=new U,Dl=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){eu.copy(t).add(e).multiplyScalar(.5),al.copy(e).sub(t).normalize(),as.copy(this.origin).sub(eu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(al),a=as.dot(this.direction),l=-as.dot(al),c=as.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=r*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(eu).addScaledVector(al,f),d}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);let i=Bn.dot(this.direction),s=Bn.dot(Bn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,i,s,r){iu.subVectors(e,t),ll.subVectors(i,t),nu.crossVectors(iu,ll);let o=this.direction.dot(nu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;as.subVectors(this.origin,t);let l=a*this.direction.dot(ll.crossVectors(as,ll));if(l<0)return null;let c=a*this.direction.dot(iu.cross(as));if(c<0||l+c>o)return null;let u=-a*as.dot(nu);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class n{constructor(t,e,i,s,r,o,a,l,c,u,h,f,d,p,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,f,d,p,x,m)}set(t,e,i,s,r,o,a,l,c,u,h,f,d,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/zr.setFromMatrixColumn(t,0).length(),r=1/zr.setFromMatrixColumn(t,1).length(),o=1/zr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,p=c*u,x=c*h;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,p=c*u,x=c*h;e[0]=f-x*a,e[4]=-o*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,p=a*u,x=a*h;e[0]=l*u,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=x-f*h,e[8]=p*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+p,e[10]=f-x*h}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=o*u,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qg,t,t0)}lookAt(t,e,i){let s=this.elements;return Ui.subVectors(t,e),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),ls.crossVectors(i,Ui),ls.lengthSq()===0&&(Math.abs(i.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),ls.crossVectors(i,Ui)),ls.normalize(),cl.crossVectors(Ui,ls),s[0]=ls.x,s[4]=cl.x,s[8]=Ui.x,s[1]=ls.y,s[5]=cl.y,s[9]=Ui.y,s[2]=ls.z,s[6]=cl.z,s[10]=Ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],v=i[7],_=i[11],b=i[15],E=s[0],A=s[4],I=s[8],S=s[12],M=s[1],R=s[5],C=s[9],L=s[13],N=s[2],V=s[6],B=s[10],J=s[14],H=s[3],et=s[7],ot=s[11],ut=s[15];return r[0]=o*E+a*M+l*N+c*H,r[4]=o*A+a*R+l*V+c*et,r[8]=o*I+a*C+l*B+c*ot,r[12]=o*S+a*L+l*J+c*ut,r[1]=u*E+h*M+f*N+d*H,r[5]=u*A+h*R+f*V+d*et,r[9]=u*I+h*C+f*B+d*ot,r[13]=u*S+h*L+f*J+d*ut,r[2]=p*E+x*M+m*N+g*H,r[6]=p*A+x*R+m*V+g*et,r[10]=p*I+x*C+m*B+g*ot,r[14]=p*S+x*L+m*J+g*ut,r[3]=y*E+v*M+_*N+b*H,r[7]=y*A+v*R+_*V+b*et,r[11]=y*I+v*C+_*B+b*ot,r[15]=y*S+v*L+_*J+b*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],p=t[3],x=t[7],m=t[11],g=t[15];return p*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+m*(+e*c*h-e*a*d-r*o*h+i*o*d+r*a*u-i*c*u)+g*(-s*a*u-e*l*h+e*a*f+s*o*h-i*o*f+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],p=t[12],x=t[13],m=t[14],g=t[15],y=h*m*c-x*f*c+x*l*d-a*m*d-h*l*g+a*f*g,v=p*f*c-u*m*c-p*l*d+o*m*d+u*l*g-o*f*g,_=u*x*c-p*h*c+p*a*d-o*x*d-u*a*g+o*h*g,b=p*h*l-u*x*l-p*a*f+o*x*f+u*a*m-o*h*m,E=e*y+i*v+s*_+r*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=y*A,t[1]=(x*f*r-h*m*r-x*s*d+i*m*d+h*s*g-i*f*g)*A,t[2]=(a*m*r-x*l*r+x*s*c-i*m*c-a*s*g+i*l*g)*A,t[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*d-i*l*d)*A,t[4]=v*A,t[5]=(u*m*r-p*f*r+p*s*d-e*m*d-u*s*g+e*f*g)*A,t[6]=(p*l*r-o*m*r-p*s*c+e*m*c+o*s*g-e*l*g)*A,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*d+e*l*d)*A,t[8]=_*A,t[9]=(p*h*r-u*x*r-p*i*d+e*x*d+u*i*g-e*h*g)*A,t[10]=(o*x*r-p*a*r+p*i*c-e*x*c-o*i*g+e*a*g)*A,t[11]=(u*a*r-o*h*r-u*i*c+e*h*c+o*i*d-e*a*d)*A,t[12]=b*A,t[13]=(u*x*s-p*h*s+p*i*f-e*x*f-u*i*m+e*h*m)*A,t[14]=(p*a*s-o*x*s-p*i*l+e*x*l+o*i*m-e*a*m)*A,t[15]=(o*h*s-u*a*s+u*i*l-e*h*l-o*i*f+e*a*f)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,p=r*h,x=o*u,m=o*h,g=a*h,y=l*c,v=l*u,_=l*h,b=i.x,E=i.y,A=i.z;return s[0]=(1-(x+g))*b,s[1]=(d+_)*b,s[2]=(p-v)*b,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+g))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(p+v)*A,s[9]=(m-y)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=zr.set(s[0],s[1],s[2]).length(),o=zr.set(s[4],s[5],s[6]).length(),a=zr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],sn.copy(this);let c=1/r,u=1/o,h=1/a;return sn.elements[0]*=c,sn.elements[1]*=c,sn.elements[2]*=c,sn.elements[4]*=u,sn.elements[5]*=u,sn.elements[6]*=u,sn.elements[8]*=h,sn.elements[9]*=h,sn.elements[10]*=h,e.setFromRotationMatrix(sn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=on,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===on)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Yo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=on,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===on)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Yo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zr=new U,sn=new fe,Qg=new U(0,0,0),t0=new U(1,1,1),ls=new U,cl=new U,Ui=new U,Cd=new fe,Pd=new Ae,Bi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Cd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pd.setFromEuler(this),this.setFromQuaternion(Pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bi.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},e0=0,Id=new U,Hr=new Ae,On=new fe,hl=new U,Ho=new U,i0=new U,n0=new Ae,Ld=new U(1,0,0),Dd=new U(0,1,0),kd=new U(0,0,1),Ud={type:"added"},s0={type:"removed"},Vr={type:"childadded",child:null},su={type:"childremoved",child:null},He=class n extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=pa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new Bi,i=new Ae,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new Gt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(t,e){return Hr.setFromAxisAngle(t,e),this.quaternion.premultiply(Hr),this}rotateX(t){return this.rotateOnAxis(Ld,t)}rotateY(t){return this.rotateOnAxis(Dd,t)}rotateZ(t){return this.rotateOnAxis(kd,t)}translateOnAxis(t,e){return Id.copy(t).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ld,t)}translateY(t){return this.translateOnAxis(Dd,t)}translateZ(t){return this.translateOnAxis(kd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?hl.copy(t):hl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?On.lookAt(Ho,hl,this.up):On.lookAt(hl,Ho,this.up),this.quaternion.setFromRotationMatrix(On),s&&(On.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(On),this.quaternion.premultiply(Hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ud),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(s0),su.child=t,this.dispatchEvent(su),su.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld)),t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ud),Vr.child=t,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,t,i0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,n0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};He.DEFAULT_UP=new U(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rn=new U,zn=new U,ru=new U,Hn=new U,Gr=new U,Wr=new U,Nd=new U,ou=new U,au=new U,lu=new U,cu=new De,hu=new De,uu=new De,us=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),rn.subVectors(t,e),s.cross(rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){rn.subVectors(s,e),zn.subVectors(i,e),ru.subVectors(t,e);let o=rn.dot(rn),a=rn.dot(zn),l=rn.dot(ru),c=zn.dot(zn),u=zn.dot(ru),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(o,Hn.y),l.addScaledVector(a,Hn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return cu.setScalar(0),hu.setScalar(0),uu.setScalar(0),cu.fromBufferAttribute(t,e),hu.fromBufferAttribute(t,i),uu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cu,r.x),o.addScaledVector(hu,r.y),o.addScaledVector(uu,r.z),o}static isFrontFacing(t,e,i,s){return rn.subVectors(i,e),zn.subVectors(t,e),rn.cross(zn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),rn.cross(zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Gr.subVectors(s,i),Wr.subVectors(r,i),ou.subVectors(t,i);let l=Gr.dot(ou),c=Wr.dot(ou);if(l<=0&&c<=0)return e.copy(i);au.subVectors(t,s);let u=Gr.dot(au),h=Wr.dot(au);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Gr,o);lu.subVectors(t,r);let d=Gr.dot(lu),p=Wr.dot(lu);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Wr,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Nd.subVectors(r,s),a=(h-u)/(h-u+(d-p)),e.copy(s).addScaledVector(Nd,a);let g=1/(m+x+f);return o=x*g,a=f*g,e.copy(i).addScaledVector(Gr,o).addScaledVector(Wr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},ul={h:0,s:0,l:0};function fu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ce.workingColorSpace){if(t=$g(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=fu(o,r,t+1/3),this.g=fu(o,r,t),this.b=fu(o,r,t-1/3)}return ce.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let i=Up[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ce.workingToColorSpace(di.copy(this),t),Math.round(se(di.r*255,0,255))*65536+Math.round(se(di.g*255,0,255))*256+Math.round(se(di.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(di.copy(this),e);let i=di.r,s=di.g,r=di.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(di.copy(this),e),t.r=di.r,t.g=di.g,t.b=di.b,t}getStyle(t=ze){ce.workingToColorSpace(di.copy(this),t);let e=di.r,i=di.g,s=di.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(cs),this.setHSL(cs.h+t,cs.s+e,cs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(cs),t.getHSL(ul);let i=$h(cs.h,ul.h,e),s=$h(cs.s,ul.s,e),r=$h(cs.l,ul.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new Yt;Yt.NAMES=Up;var r0=0,ms=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r0++}),this.uuid=pa(),this.name="",this.type="Material",this.blending=Ys,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Tl,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xs,this.stencilZFail=Xs,this.stencilZPass=Xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ys&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==El&&(i.blendSrc=this.blendSrc),this.blendDst!==Tl&&(i.blendDst=this.blendDst),this.blendEquation!==ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},de=class extends ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new U,fl=new te,o0=0,ni=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bu,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)fl.fromBufferAttribute(this,e),fl.applyMatrix3(t),this.setXY(e,fl.x,fl.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Bo(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=wi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bo(e,this.array)),e}setX(t,e){return this.normalized&&(e=wi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bo(e,this.array)),e}setY(t,e){return this.normalized&&(e=wi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bo(e,this.array)),e}setZ(t,e){return this.normalized&&(e=wi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bo(e,this.array)),e}setW(t,e){return this.normalized&&(e=wi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=wi(e,this.array),i=wi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=wi(e,this.array),i=wi(i,this.array),s=wi(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=wi(e,this.array),i=wi(i,this.array),s=wi(s,this.array),r=wi(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bu&&(t.usage=this.usage),t}};var Ko=class extends ni{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Jo=class extends ni{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ai=class extends ni{constructor(t,e,i){super(new Float32Array(t),e,i)}},a0=0,Xi=new fe,du=new He,qr=new U,Ni=new Yi,Vo=new Yi,ti=new U,Ai=class n extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=pa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zu(t)?Jo:Ko)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Gt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xi.makeRotationFromQuaternion(t),this.applyMatrix4(Xi),this}rotateX(t){return Xi.makeRotationX(t),this.applyMatrix4(Xi),this}rotateY(t){return Xi.makeRotationY(t),this.applyMatrix4(Xi),this}rotateZ(t){return Xi.makeRotationZ(t),this.applyMatrix4(Xi),this}translate(t,e,i){return Xi.makeTranslation(t,e,i),this.applyMatrix4(Xi),this}scale(t,e,i){return Xi.makeScale(t,e,i),this.applyMatrix4(Xi),this}lookAt(t){return du.lookAt(t),du.updateMatrix(),this.applyMatrix4(du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ai(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ni.setFromBufferAttribute(r),this.morphTargetsRelative?(ti.addVectors(this.boundingBox.min,Ni.min),this.boundingBox.expandByPoint(ti),ti.addVectors(this.boundingBox.max,Ni.max),this.boundingBox.expandByPoint(ti)):(this.boundingBox.expandByPoint(Ni.min),this.boundingBox.expandByPoint(Ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Ni.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vo.setFromBufferAttribute(a),this.morphTargetsRelative?(ti.addVectors(Ni.min,Vo.min),Ni.expandByPoint(ti),ti.addVectors(Ni.max,Vo.max),Ni.expandByPoint(ti)):(Ni.expandByPoint(Vo.min),Ni.expandByPoint(Vo.max))}Ni.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ti.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ti));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ti.fromBufferAttribute(a,c),l&&(qr.fromBufferAttribute(t,c),ti.add(qr)),s=Math.max(s,i.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ni(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<i.count;I++)a[I]=new U,l[I]=new U;let c=new U,u=new U,h=new U,f=new te,d=new te,p=new te,x=new U,m=new U;function g(I,S,M){c.fromBufferAttribute(i,I),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,M),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,S),p.fromBufferAttribute(r,M),u.sub(c),h.sub(c),d.sub(f),p.sub(f);let R=1/(d.x*p.y-p.x*d.y);isFinite(R)&&(x.copy(u).multiplyScalar(p.y).addScaledVector(h,-d.y).multiplyScalar(R),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-p.x).multiplyScalar(R),a[I].add(x),a[S].add(x),a[M].add(x),l[I].add(m),l[S].add(m),l[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,S=y.length;I<S;++I){let M=y[I],R=M.start,C=M.count;for(let L=R,N=R+C;L<N;L+=3)g(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let v=new U,_=new U,b=new U,E=new U;function A(I){b.fromBufferAttribute(s,I),E.copy(b);let S=a[I];v.copy(S),v.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(E,S);let R=_.dot(l[I])<0?-1:1;o.setXYZW(I,v.x,v.y,v.z,R)}for(let I=0,S=y.length;I<S;++I){let M=y[I],R=M.start,C=M.count;for(let L=R,N=R+C;L<N;L+=3)A(t.getX(L+0)),A(t.getX(L+1)),A(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ni(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ti.fromBufferAttribute(t,e),ti.normalize(),t.setXYZ(e,ti.x,ti.y,ti.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new ni(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fd=new fe,Ws=new Dl,dl=new bn,Bd=new U,pl=new U,ml=new U,gl=new U,pu=new U,xl=new U,Od=new U,yl=new U,be=class extends He{constructor(t=new Ai,e=new de){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){xl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(pu.fromBufferAttribute(h,t),o?xl.addScaledVector(pu,u):xl.addScaledVector(pu.sub(e),u))}e.add(xl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),dl.copy(i.boundingSphere),dl.applyMatrix4(r),Ws.copy(t.ray).recast(t.near),!(dl.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(dl,Bd)===null||Ws.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(Fd.copy(r).invert(),Ws.copy(t.ray).applyMatrix4(Fd),!(i.boundingBox!==null&&Ws.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ws)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=v;_<b;_+=3){let E=a.getX(_),A=a.getX(_+1),I=a.getX(_+2);s=_l(this,g,t,i,c,u,h,E,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);s=_l(this,o,t,i,c,u,h,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,b=v;_<b;_+=3){let E=_,A=_+1,I=_+2;s=_l(this,g,t,i,c,u,h,E,A,I),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,v=m+1,_=m+2;s=_l(this,o,t,i,c,u,h,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function l0(n,t,e,i,s,r,o,a){let l;if(t.side===yi?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ei,a),l===null)return null;yl.copy(a),yl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(yl);return c<e.near||c>e.far?null:{distance:c,point:yl.clone(),object:n}}function _l(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,pl),n.getVertexPosition(l,ml),n.getVertexPosition(c,gl);let u=l0(n,t,e,i,pl,ml,gl,Od);if(u){let h=new U;us.getBarycoord(Od,pl,ml,gl,h),s&&(u.uv=us.getInterpolatedAttribute(s,a,l,c,h,new te)),r&&(u.uv1=us.getInterpolatedAttribute(r,a,l,c,h,new te)),o&&(u.normal=us.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};us.getNormal(pl,ml,gl,f.normal),u.face=f,u.barycoord=h}return u}var gs=class n extends Ai{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ai(c,3)),this.setAttribute("normal",new ai(u,3)),this.setAttribute("uv",new ai(h,2));function p(x,m,g,y,v,_,b,E,A,I,S){let M=_/A,R=b/I,C=_/2,L=b/2,N=E/2,V=A+1,B=I+1,J=0,H=0,et=new U;for(let ot=0;ot<B;ot++){let ut=ot*R-L;for(let gt=0;gt<V;gt++){let zt=gt*M-C;et[x]=zt*y,et[m]=ut*v,et[g]=N,c.push(et.x,et.y,et.z),et[x]=0,et[m]=0,et[g]=E>0?1:-1,u.push(et.x,et.y,et.z),h.push(gt/A),h.push(1-ot/I),J+=1}}for(let ot=0;ot<I;ot++)for(let ut=0;ut<A;ut++){let gt=f+ut+V*ot,zt=f+ut+V*(ot+1),Wt=f+(ut+1)+V*(ot+1),Tt=f+(ut+1)+V*ot;l.push(gt,zt,Tt),l.push(zt,Wt,Tt),H+=6}a.addGroup(d,H,S),d+=H,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function sr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function pi(n){let t={};for(let e=0;e<n.length;e++){let i=sr(n[e]);for(let s in i)t[s]=i[s]}return t}function c0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Hu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var Np={clone:sr,merge:pi},h0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h0,this.fragmentShader=u0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=c0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},jo=class extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=on,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hs=new U,zd=new te,Hd=new te,ei=class extends jo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cl*2*Math.atan(Math.tan(Yh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,zd,Hd),e.subVectors(Hd,zd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xr=-90,Yr=1,kl=class extends He{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ei(Xr,Yr,t,e);s.layers=this.layers,this.add(s);let r=new ei(Xr,Yr,t,e);r.layers=this.layers,this.add(r);let o=new ei(Xr,Yr,t,e);o.layers=this.layers,this.add(o);let a=new ei(Xr,Yr,t,e);a.layers=this.layers,this.add(a);let l=new ei(Xr,Yr,t,e);l.layers=this.layers,this.add(l);let c=new ei(Xr,Yr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===on)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Qo=class extends Pe{constructor(t=[],e=er,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ul=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Qo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gs(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yi,blending:Wn});r.uniforms.tEquirect.value=e;let o=new be(s,r),a=e.minFilter;return e.minFilter===bs&&(e.minFilter=Fi),new kl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ii=class extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}},f0={type:"move"},eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(f0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ii;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Ks=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Js=class extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var io=class extends Pe{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ti,u=Ti,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var js=class extends ni{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$r=new fe,Vd=new fe,vl=[],Gd=new Yi,d0=new fe,Go=new be,Wo=new bn,Mn=class extends be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new js(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,d0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$r),Gd.copy(t.boundingBox).applyMatrix4($r),this.boundingBox.union(Gd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$r),Wo.copy(t.boundingSphere).applyMatrix4($r),this.boundingSphere.union(Wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wo.copy(this.boundingSphere),Wo.applyMatrix4(i),t.ray.intersectsSphere(Wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),Vd.multiplyMatrices(i,$r),Go.matrixWorld=Vd,Go.raycast(t,vl);for(let o=0,a=vl.length;o<a;o++){let l=vl[o];l.instanceId=r,l.object=this,e.push(l)}vl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new js(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new io(new Float32Array(s*this.count),s,this.count,lc,hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},mu=new U,p0=new U,m0=new Gt,_n=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=mu.subVectors(i,e).cross(p0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(mu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||m0.getNormalMatrix(t),s=this.coplanarPoint(mu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},qs=new bn,g0=new te(.5,.5),bl=new U,xs=class{constructor(t=new _n,e=new _n,i=new _n,s=new _n,r=new _n,o=new _n){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=on,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],v=r[13],_=r[14],b=r[15];if(s[0].setComponents(c-o,d-u,g-p,b-y).normalize(),s[1].setComponents(c+o,d+u,g+p,b+y).normalize(),s[2].setComponents(c+a,d+h,g+x,b+v).normalize(),s[3].setComponents(c-a,d-h,g-x,b-v).normalize(),i)s[4].setComponents(l,f,m,_).normalize(),s[5].setComponents(c-l,d-f,g-m,b-_).normalize();else if(s[4].setComponents(c-l,d-f,g-m,b-_).normalize(),e===on)s[5].setComponents(c+l,d+f,g+m,b+_).normalize();else if(e===Yo)s[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(t){qs.center.set(0,0,0);let e=g0.distanceTo(t.center);return qs.radius=.7071067811865476+e,qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(bl.x=s.normal.x>0?t.max.x:t.min.x,bl.y=s.normal.y>0?t.max.y:t.min.y,bl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ta=class extends Pe{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ea=class extends Pe{constructor(t,e,i=Ms,s,r,o,a=Ti,l=Ti,c,u=Jr,h=1){if(u!==Jr&&u!==lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new to(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ia=class extends Pe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var na=class n extends Ai{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,u=new te;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=i+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ai(o,3)),this.setAttribute("normal",new ai(a,3)),this.setAttribute("uv",new ai(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Ri=class n extends Ai{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let y=g*f-o;for(let v=0;v<c;v++){let _=v*h-r;p.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let v=y+c*g,_=y+c*(g+1),b=y+1+c*(g+1),E=y+1+c*g;d.push(v,_,E),d.push(_,b,E)}this.setIndex(d),this.setAttribute("position",new ai(p,3)),this.setAttribute("normal",new ai(x,3)),this.setAttribute("uv",new ai(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var no=class extends ms{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fu,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nl=class extends ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fl=class extends ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ml(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function x0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Qs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Bl=class extends Qs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yu:r=t,a=2*e-i;break;case _u:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yu:o=t,l=2*i-e;break;case _u:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,v=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let b=0;b!==a;++b)r[b]=g*o[u+b]+y*o[c+b]+v*o[l+b]+_*o[h+b];return r}},Ol=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},zl=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Oi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ml(e,this.TimeBufferType),this.values=Ml(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ml(t.times,Array),values:Ml(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qo:e=this.InterpolantFactoryMethodDiscrete;break;case Rl:e=this.InterpolantFactoryMethodLinear;break;case Sl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return Rl;case this.InterpolantFactoryMethodSmooth:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&x0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Sl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let p=0;p!==i;++p){let x=e[h+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Rl;var ys=class extends Oi{constructor(t,e,i){super(t,e,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=qo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Oi{constructor(t,e,i,s){super(t,e,i,s)}};Hl.prototype.ValueTypeName="color";var Vl=class extends Oi{constructor(t,e,i,s){super(t,e,i,s)}};Vl.prototype.ValueTypeName="number";var Gl=class extends Qs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Ae.slerpFlat(r,0,o,c-a,o,c,l);return r}},sa=class extends Oi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends Oi{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=qo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends Oi{constructor(t,e,i,s){super(t,e,i,s)}};Wl.prototype.ValueTypeName="vector";var wl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},ql=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Fp=new ql,so=class{constructor(t){this.manager=t!==void 0?t:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=new WeakMap,Xl=class extends so{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=wl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=Zr.get(o);h===void 0&&(h=[],Zr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=jr("img");function l(){u(),e&&e(this);let h=Zr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}Zr.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),wl.remove(`image:${t}`);let f=Zr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(h)}Zr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),wl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var tr=class extends so{constructor(t){super(t)}load(t,e,i,s){let r=new Pe,o=new Xl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},ra=class extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},oa=class extends ra{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},gu=new fe,Wd=new U,qd=new U,Mu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=cn,this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Wd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wd),qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qd),e.updateMatrixWorld(),gu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var aa=class extends jo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Su=class extends Mu{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends ra{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Su}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Yl=class extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Vu="\\[\\]\\.:\\/",y0=new RegExp("["+Vu+"]","g"),Gu="[^"+Vu+"]",_0="[^"+Vu.replace("\\.","")+"]",v0=/((?:WC+[\/:])*)/.source.replace("WC",Gu),b0=/(WCOD+)?/.source.replace("WCOD",_0),M0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gu),S0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gu),w0=new RegExp("^"+v0+b0+M0+S0+"$"),E0=["material","materials","bones","map"],wu=class{constructor(t,e,i){let s=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(y0,"")}static parseTrackName(t){let e=w0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);E0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=wu;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yb=new Float32Array(1);function Wu(n,t,e,i){let s=T0(i);switch(e){case ku:return n*t;case lc:return n*t/s.components*s.byteLength;case cc:return n*t/s.components*s.byteLength;case Nu:return n*t*2/s.components*s.byteLength;case hc:return n*t*2/s.components*s.byteLength;case Uu:return n*t*3/s.components*s.byteLength;case $i:return n*t*4/s.components*s.byteLength;case uc:return n*t*4/s.components*s.byteLength;case ha:case ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fa:case da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case dc:case mc:return Math.max(n,16)*Math.max(t,8)/4;case fc:case pc:return Math.max(n,8)*Math.max(t,8)/2;case gc:case xc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case bc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Dc:case kc:case Uc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Nc:case Fc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Bc:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T0(n){switch(n){case cn:case Pu:return{byteLength:1,components:1};case ro:case Iu:case oo:return{byteLength:2,components:1};case oc:case ac:return{byteLength:2,components:4};case Ms:case rc:case hn:return{byteLength:4,components:1};case Lu:case Du:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function am(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function R0(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],x=h[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let x=h[d];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var C0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P0=`#ifdef USE_ALPHAHASH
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
#endif`,I0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,U0=`#ifdef USE_AOMAP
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
#endif`,N0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F0=`#ifdef USE_BATCHING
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
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V0=`#ifdef USE_IRIDESCENCE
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
#endif`,G0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,K0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,j0=`#define PI 3.141592653589793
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
} // validated`,Q0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,t1=`vec3 transformedNormal = objectNormal;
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
#endif`,e1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,i1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,s1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r1="gl_FragColor = linearToOutputTexel( gl_FragColor );",o1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a1=`#ifdef USE_ENVMAP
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
#endif`,l1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,p1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,m1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,g1=`#ifdef USE_GRADIENTMAP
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
}`,x1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,y1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v1=`uniform bool receiveShadow;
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
#endif`,b1=`#ifdef USE_ENVMAP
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
#endif`,M1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,S1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,E1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T1=`PhysicalMaterial material;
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
#endif`,A1=`struct PhysicalMaterial {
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
}`,R1=`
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
#endif`,C1=`#if defined( RE_IndirectDiffuse )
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
#endif`,P1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B1=`#if defined( USE_POINTS_UV )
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
#endif`,O1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,H1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W1=`#ifdef USE_MORPHTARGETS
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
#endif`,q1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J1=`#ifdef USE_NORMALMAP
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
#endif`,j1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ix=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dx=`float getShadowMask() {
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
}`,px=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mx=`#ifdef USE_SKINNING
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
#endif`,gx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xx=`#ifdef USE_SKINNING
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
#endif`,yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_x=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mx=`#ifdef USE_TRANSMISSION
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
#endif`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cx=`uniform sampler2D t2D;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`#include <common>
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
}`,Ux=`#if DEPTH_PACKING == 3200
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
}`,Nx=`#define DISTANCE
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
}`,Fx=`#define DISTANCE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`uniform float scale;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Wx=`#define LAMBERT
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
}`,qx=`#define LAMBERT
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
}`,Xx=`#define MATCAP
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
}`,Yx=`#define MATCAP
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
}`,$x=`#define NORMAL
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
}`,Zx=`#define NORMAL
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
}`,Kx=`#define PHONG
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
}`,Jx=`#define PHONG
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
}`,jx=`#define STANDARD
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
}`,Qx=`#define STANDARD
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
}`,ty=`#define TOON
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
}`,ey=`#define TOON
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
}`,iy=`uniform float size;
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
}`,ny=`uniform vec3 diffuse;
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
}`,sy=`#include <common>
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
}`,ry=`uniform vec3 color;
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
}`,oy=`uniform float rotation;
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
}`,ay=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:C0,alphahash_pars_fragment:P0,alphamap_fragment:I0,alphamap_pars_fragment:L0,alphatest_fragment:D0,alphatest_pars_fragment:k0,aomap_fragment:U0,aomap_pars_fragment:N0,batching_pars_vertex:F0,batching_vertex:B0,begin_vertex:O0,beginnormal_vertex:z0,bsdfs:H0,iridescence_fragment:V0,bumpmap_pars_fragment:G0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:q0,clipping_planes_pars_vertex:X0,clipping_planes_vertex:Y0,color_fragment:$0,color_pars_fragment:Z0,color_pars_vertex:K0,color_vertex:J0,common:j0,cube_uv_reflection_fragment:Q0,defaultnormal_vertex:t1,displacementmap_pars_vertex:e1,displacementmap_vertex:i1,emissivemap_fragment:n1,emissivemap_pars_fragment:s1,colorspace_fragment:r1,colorspace_pars_fragment:o1,envmap_fragment:a1,envmap_common_pars_fragment:l1,envmap_pars_fragment:c1,envmap_pars_vertex:h1,envmap_physical_pars_fragment:b1,envmap_vertex:u1,fog_vertex:f1,fog_pars_vertex:d1,fog_fragment:p1,fog_pars_fragment:m1,gradientmap_pars_fragment:g1,lightmap_pars_fragment:x1,lights_lambert_fragment:y1,lights_lambert_pars_fragment:_1,lights_pars_begin:v1,lights_toon_fragment:M1,lights_toon_pars_fragment:S1,lights_phong_fragment:w1,lights_phong_pars_fragment:E1,lights_physical_fragment:T1,lights_physical_pars_fragment:A1,lights_fragment_begin:R1,lights_fragment_maps:C1,lights_fragment_end:P1,logdepthbuf_fragment:I1,logdepthbuf_pars_fragment:L1,logdepthbuf_pars_vertex:D1,logdepthbuf_vertex:k1,map_fragment:U1,map_pars_fragment:N1,map_particle_fragment:F1,map_particle_pars_fragment:B1,metalnessmap_fragment:O1,metalnessmap_pars_fragment:z1,morphinstance_vertex:H1,morphcolor_vertex:V1,morphnormal_vertex:G1,morphtarget_pars_vertex:W1,morphtarget_vertex:q1,normal_fragment_begin:X1,normal_fragment_maps:Y1,normal_pars_fragment:$1,normal_pars_vertex:Z1,normal_vertex:K1,normalmap_pars_fragment:J1,clearcoat_normal_fragment_begin:j1,clearcoat_normal_fragment_maps:Q1,clearcoat_pars_fragment:tx,iridescence_pars_fragment:ex,opaque_fragment:ix,packing:nx,premultiplied_alpha_fragment:sx,project_vertex:rx,dithering_fragment:ox,dithering_pars_fragment:ax,roughnessmap_fragment:lx,roughnessmap_pars_fragment:cx,shadowmap_pars_fragment:hx,shadowmap_pars_vertex:ux,shadowmap_vertex:fx,shadowmask_pars_fragment:dx,skinbase_vertex:px,skinning_pars_vertex:mx,skinning_vertex:gx,skinnormal_vertex:xx,specularmap_fragment:yx,specularmap_pars_fragment:_x,tonemapping_fragment:vx,tonemapping_pars_fragment:bx,transmission_fragment:Mx,transmission_pars_fragment:Sx,uv_pars_fragment:wx,uv_pars_vertex:Ex,uv_vertex:Tx,worldpos_vertex:Ax,background_vert:Rx,background_frag:Cx,backgroundCube_vert:Px,backgroundCube_frag:Ix,cube_vert:Lx,cube_frag:Dx,depth_vert:kx,depth_frag:Ux,distanceRGBA_vert:Nx,distanceRGBA_frag:Fx,equirect_vert:Bx,equirect_frag:Ox,linedashed_vert:zx,linedashed_frag:Hx,meshbasic_vert:Vx,meshbasic_frag:Gx,meshlambert_vert:Wx,meshlambert_frag:qx,meshmatcap_vert:Xx,meshmatcap_frag:Yx,meshnormal_vert:$x,meshnormal_frag:Zx,meshphong_vert:Kx,meshphong_frag:Jx,meshphysical_vert:jx,meshphysical_frag:Qx,meshtoon_vert:ty,meshtoon_frag:ey,points_vert:iy,points_frag:ny,shadow_vert:sy,shadow_frag:ry,sprite_vert:oy,sprite_frag:ay},ft={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Gt}},envmap:{envMap:{value:null},envMapRotation:{value:new Gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Gt},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0},uvTransform:{value:new Gt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Gt},alphaMap:{value:null},alphaMapTransform:{value:new Gt},alphaTest:{value:0}}},wn={basic:{uniforms:pi([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:pi([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:pi([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:pi([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:pi([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:pi([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:pi([ft.points,ft.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:pi([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:pi([ft.common,ft.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:pi([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:pi([ft.sprite,ft.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Gt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:pi([ft.common,ft.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:pi([ft.lights,ft.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};wn.physical={uniforms:pi([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Gt},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Gt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Gt},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Gt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Gt},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Gt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var zc={r:0,b:0,g:0},rr=new Bi,ly=new fe;function cy(n,t,e,i,s,r,o){let a=new Yt(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function p(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function x(v){let _=!1,b=p(v);b===null?g(a,l):b&&b.isColor&&(g(b,1),_=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,_){let b=p(_);b&&(b.isCubeTexture||b.mapping===la)?(u===void 0&&(u=new be(new gs(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:sr(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),rr.copy(_.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ly.makeRotationFromEuler(rr)),u.material.toneMapped=ce.getTransfer(b.colorSpace)!==ge,(h!==b||f!==b.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new be(new Ri(2,2),new an({name:"BackgroundMaterial",uniforms:sr(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ce.getTransfer(b.colorSpace)!==ge,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function g(v,_){v.getRGB(zc,Hu(n)),i.buffers.color.setClear(zc.r,zc.g,zc.b,_,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,g(a,l)},render:x,addToRenderList:m,dispose:y}}function hy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,R,C,L,N){let V=!1,B=h(L,C,R);r!==B&&(r=B,c(r.object)),V=d(M,L,C,N),V&&p(M,L,C,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,_(M,R,C,L),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function h(M,R,C){let L=C.wireframe===!0,N=i[M.id];N===void 0&&(N={},i[M.id]=N);let V=N[R.id];V===void 0&&(V={},N[R.id]=V);let B=V[L];return B===void 0&&(B=f(l()),V[L]=B),B}function f(M){let R=[],C=[],L=[];for(let N=0;N<e;N++)R[N]=0,C[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:L,object:M,attributes:{},index:null}}function d(M,R,C,L){let N=r.attributes,V=R.attributes,B=0,J=C.getAttributes();for(let H in J)if(J[H].location>=0){let ot=N[H],ut=V[H];if(ut===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ut=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ut=M.instanceColor)),ot===void 0||ot.attribute!==ut||ut&&ot.data!==ut.data)return!0;B++}return r.attributesNum!==B||r.index!==L}function p(M,R,C,L){let N={},V=R.attributes,B=0,J=C.getAttributes();for(let H in J)if(J[H].location>=0){let ot=V[H];ot===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor));let ut={};ut.attribute=ot,ot&&ot.data&&(ut.data=ot.data),N[H]=ut,B++}r.attributes=N,r.attributesNum=B,r.index=L}function x(){let M=r.newAttributes;for(let R=0,C=M.length;R<C;R++)M[R]=0}function m(M){g(M,0)}function g(M,R){let C=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;C[M]=1,L[M]===0&&(n.enableVertexAttribArray(M),L[M]=1),N[M]!==R&&(n.vertexAttribDivisor(M,R),N[M]=R)}function y(){let M=r.newAttributes,R=r.enabledAttributes;for(let C=0,L=R.length;C<L;C++)R[C]!==M[C]&&(n.disableVertexAttribArray(C),R[C]=0)}function v(M,R,C,L,N,V,B){B===!0?n.vertexAttribIPointer(M,R,C,N,V):n.vertexAttribPointer(M,R,C,L,N,V)}function _(M,R,C,L){x();let N=L.attributes,V=C.getAttributes(),B=R.defaultAttributeValues;for(let J in V){let H=V[J];if(H.location>=0){let et=N[J];if(et===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(et=M.instanceColor)),et!==void 0){let ot=et.normalized,ut=et.itemSize,gt=t.get(et);if(gt===void 0)continue;let zt=gt.buffer,Wt=gt.type,Tt=gt.bytesPerElement,Y=Wt===n.INT||Wt===n.UNSIGNED_INT||et.gpuType===rc;if(et.isInterleavedBufferAttribute){let G=et.data,st=G.stride,It=et.offset;if(G.isInstancedInterleavedBuffer){for(let St=0;St<H.locationSize;St++)g(H.location+St,G.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let St=0;St<H.locationSize;St++)m(H.location+St);n.bindBuffer(n.ARRAY_BUFFER,zt);for(let St=0;St<H.locationSize;St++)v(H.location+St,ut/H.locationSize,Wt,ot,st*Tt,(It+ut/H.locationSize*St)*Tt,Y)}else{if(et.isInstancedBufferAttribute){for(let G=0;G<H.locationSize;G++)g(H.location+G,et.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let G=0;G<H.locationSize;G++)m(H.location+G);n.bindBuffer(n.ARRAY_BUFFER,zt);for(let G=0;G<H.locationSize;G++)v(H.location+G,ut/H.locationSize,Wt,ot,ut*Tt,ut/H.locationSize*G*Tt,Y)}}else if(B!==void 0){let ot=B[J];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(H.location,ot);break;case 3:n.vertexAttrib3fv(H.location,ot);break;case 4:n.vertexAttrib4fv(H.location,ot);break;default:n.vertexAttrib1fv(H.location,ot)}}}}y()}function b(){I();for(let M in i){let R=i[M];for(let C in R){let L=R[C];for(let N in L)u(L[N].object),delete L[N];delete R[C]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let C in R){let L=R[C];for(let N in L)u(L[N].object),delete L[N];delete R[C]}delete i[M.id]}function A(M){for(let R in i){let C=i[R];if(C[M.id]===void 0)continue;let L=C[M.id];for(let N in L)u(L[N].object),delete L[N];delete C[M.id]}}function I(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function uy(n,t,e){let i;function s(c){i=c}function r(c,u){n.drawArrays(i,c,u),e.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),e.update(u,i,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];e.update(d,i,1)}function l(c,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],u[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let p=0;for(let x=0;x<h;x++)p+=u[x]*f[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==$i&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let I=A===oo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==cn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==hn&&!I)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:b,maxSamples:E}}function dy(n){let t=this,e=null,i=0,s=!1,r=!1,o=new _n,a=new Gt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||s;return s=f,i=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):c();else{let y=r?0:i,v=y*4,_=g.clippingState||null;l.value=_,_=u(p,f,v,d);for(let b=0;b!==v;++b)_[b]=e[b];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,_=d;v!==x;++v,_+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function py(n){let t=new WeakMap;function e(o,a){return a===ic?o.mapping=er:a===nc&&(o.mapping=ir),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ic||a===nc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ul(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ho=4,Bp=[.125,.215,.35,.446,.526,.582],lr=20,qu=new aa,Op=new Yt,Xu=null,Yu=0,$u=0,Zu=!1,ar=(1+Math.sqrt(5))/2,co=1/ar,zp=[new U(-ar,co,0),new U(ar,co,0),new U(-co,0,ar),new U(co,0,ar),new U(0,ar,-co),new U(0,ar,co),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],my=new U,Gc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=my}=r;Xu=this._renderer.getRenderTarget(),Yu=this._renderer.getActiveCubeFace(),$u=this._renderer.getActiveMipmapLevel(),Zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xu,Yu,$u),this._renderer.xr.enabled=Zu,t.scissorTest=!1,Hc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xu=this._renderer.getRenderTarget(),Yu=this._renderer.getActiveCubeFace(),$u=this._renderer.getActiveMipmapLevel(),Zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Fi,minFilter:Fi,generateMipmaps:!1,type:oo,format:$i,colorSpace:Zs,depthBuffer:!1},s=Hp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gy(r)),this._blurMaterial=xy(r,t,e)}return s}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,qu)}_sceneToCubeUV(t,e,i,s,r){let l=new ei(90,1,e,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Op),h.toneMapping=qn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new de({name:"PMREM.Background",side:yi,depthWrite:!1,depthTest:!1}),m=new be(new gs,x),g=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,g=!0):(x.color.copy(Op),g=!0);for(let v=0;v<6;v++){let _=v%3;_===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):_===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));let b=this._cubeSize;Hc(s,_*b,v>2?b:0,b,b),h.setRenderTarget(s),g&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===er||t.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Hc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,qu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zp[(s-r-1)%zp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new be(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*lr-1),x=r/p,m=isFinite(r)?1+Math.floor(u*x):lr;m>lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lr}`);let g=[],y=0;for(let A=0;A<lr;++A){let I=A/x,S=Math.exp(-I*I/2);g.push(S),A===0?y+=S:A<m&&(y+=2*S)}for(let A=0;A<g.length;A++)g[A]=g[A]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=p,f.mipInt.value=v-i;let _=this._sizeLods[s],b=3*_*(s>v-ho?s-v+ho:0),E=4*(this._cubeSize-_);Hc(e,b,E,3*_,2*_),l.setRenderTarget(e),l.render(h,qu)}};function gy(n){let t=[],e=[],i=[],s=n,r=n-ho+1+Bp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-ho?l=Bp[o-n+ho-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,p=6,x=3,m=2,g=1,y=new Float32Array(x*p*d),v=new Float32Array(m*p*d),_=new Float32Array(g*p*d);for(let E=0;E<d;E++){let A=E%3*2/3-1,I=E>2?0:-1,S=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];y.set(S,x*p*E),v.set(f,m*p*E);let M=[E,E,E,E,E,E];_.set(M,g*p*E)}let b=new Ai;b.setAttribute("position",new ni(y,x)),b.setAttribute("uv",new ni(v,m)),b.setAttribute("faceIndex",new ni(_,g)),t.push(b),s>ho&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Hp(n,t,e){let i=new vn(n,t,e);return i.texture.mapping=la,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Hc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function xy(n,t,e){let i=new Float32Array(lr),s=new U(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:of(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Vp(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:of(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Gp(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function of(){return`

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
	`}function yy(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ic||l===nc,u=l===er||l===ir;if(c||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Gc(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Gc(n)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function _y(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Qr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function vy(n,t,e,i){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,p=h.attributes.position,x=0;if(d!==null){let y=d.array;x=d.version;for(let v=0,_=y.length;v<_;v+=3){let b=y[v+0],E=y[v+1],A=y[v+2];f.push(b,E,E,A,A,b)}}else if(p!==void 0){let y=p.array;x=p.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let b=v+0,E=v+1,A=v+2;f.push(b,E,E,A,A,b)}}else return;let m=new(zu(f)?Jo:Ko)(f,1);m.version=x;let g=r.get(h);g&&t.remove(g),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function by(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),e.update(d,i,p))}function u(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];e.update(m,i,1)}function h(f,d,p,x){if(p===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)c(f[g]/o,d[g],x[g]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,p);let g=0;for(let y=0;y<p;y++)g+=d[y]*x[y];e.update(g,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function My(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Sy(n,t,e){let i=new WeakMap,s=new De;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let S=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let _=a.attributes.position.count*v,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*b*4*h),A=new $o(E,_,b,h);A.type=hn,A.needsUpdate=!0;let I=v*4;for(let M=0;M<h;M++){let R=m[M],C=g[M],L=y[M],N=_*b*4*M;for(let V=0;V<R.count;V++){let B=V*I;d===!0&&(s.fromBufferAttribute(R,V),E[N+B+0]=s.x,E[N+B+1]=s.y,E[N+B+2]=s.z,E[N+B+3]=0),p===!0&&(s.fromBufferAttribute(C,V),E[N+B+4]=s.x,E[N+B+5]=s.y,E[N+B+6]=s.z,E[N+B+7]=0),x===!0&&(s.fromBufferAttribute(L,V),E[N+B+8]=s.x,E[N+B+9]=s.y,E[N+B+10]=s.z,E[N+B+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new te(_,b)},i.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function wy(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var lm=new Pe,Wp=new ea(1,1),cm=new $o,hm=new Ll,um=new Qo,qp=[],Xp=[],Yp=new Float32Array(16),$p=new Float32Array(9),Zp=new Float32Array(4);function fo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=qp[s];if(r===void 0&&(r=new Float32Array(s),qp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function qc(n,t){let e=Xp[t];e===void 0&&(e=new Int32Array(t),Xp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ey(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function Ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function Ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function Cy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,i))return;Zp.set(i),n.uniformMatrix2fv(this.addr,!1,Zp),Ke(e,i)}}function Py(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,i))return;$p.set(i),n.uniformMatrix3fv(this.addr,!1,$p),Ke(e,i)}}function Iy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Ze(e,i))return;Yp.set(i),n.uniformMatrix4fv(this.addr,!1,Yp),Ke(e,i)}}function Ly(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function ky(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function Uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function Ny(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function By(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function Oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function zy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Wp.compareFunction=Bu,r=Wp):r=lm,e.setTexture2D(t||r,s)}function Hy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||hm,s)}function Vy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||um,s)}function Gy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||cm,s)}function Wy(n){switch(n){case 5126:return Ey;case 35664:return Ty;case 35665:return Ay;case 35666:return Ry;case 35674:return Cy;case 35675:return Py;case 35676:return Iy;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return ky;case 35669:case 35673:return Uy;case 5125:return Ny;case 36294:return Fy;case 36295:return By;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return zy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Vy;case 36289:case 36303:case 36311:case 36292:return Gy}}function qy(n,t){n.uniform1fv(this.addr,t)}function Xy(n,t){let e=fo(t,this.size,2);n.uniform2fv(this.addr,e)}function Yy(n,t){let e=fo(t,this.size,3);n.uniform3fv(this.addr,e)}function $y(n,t){let e=fo(t,this.size,4);n.uniform4fv(this.addr,e)}function Zy(n,t){let e=fo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ky(n,t){let e=fo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Jy(n,t){let e=fo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function jy(n,t){n.uniform1iv(this.addr,t)}function Qy(n,t){n.uniform2iv(this.addr,t)}function t_(n,t){n.uniform3iv(this.addr,t)}function e_(n,t){n.uniform4iv(this.addr,t)}function i_(n,t){n.uniform1uiv(this.addr,t)}function n_(n,t){n.uniform2uiv(this.addr,t)}function s_(n,t){n.uniform3uiv(this.addr,t)}function r_(n,t){n.uniform4uiv(this.addr,t)}function o_(n,t,e){let i=this.cache,s=t.length,r=qc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||lm,r[o])}function a_(n,t,e){let i=this.cache,s=t.length,r=qc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||hm,r[o])}function l_(n,t,e){let i=this.cache,s=t.length,r=qc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||um,r[o])}function c_(n,t,e){let i=this.cache,s=t.length,r=qc(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||cm,r[o])}function h_(n){switch(n){case 5126:return qy;case 35664:return Xy;case 35665:return Yy;case 35666:return $y;case 35674:return Zy;case 35675:return Ky;case 35676:return Jy;case 5124:case 35670:return jy;case 35667:case 35671:return Qy;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return i_;case 36294:return n_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}var Ju=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Wy(e.type)}},ju=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h_(e.type)}},Qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ku=/(\w+)(\])?(\[|\.)?/g;function Kp(n,t){n.seq.push(t),n.map[t.id]=t}function u_(n,t,e){let i=n.name,s=i.length;for(Ku.lastIndex=0;;){let r=Ku.exec(i),o=Ku.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Kp(e,c===void 0?new Ju(a,n,t):new ju(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Qu(a),Kp(e,h)),e=h}}}var uo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);u_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Jp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var f_=37297,d_=0;function p_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var jp=new Gt;function m_(n){ce._getMatrix(jp,ce.workingColorSpace,n);let t=`mat3( ${jp.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case Xo:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+p_(n.getShaderSource(t),a)}else return r}function g_(n,t){let e=m_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function x_(n,t){let e;switch(t){case mp:e="Linear";break;case gp:e="Reinhard";break;case xp:e="Cineon";break;case yp:e="ACESFilmic";break;case vp:e="AgX";break;case bp:e="Neutral";break;case _p:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vc=new U;function y_(){ce.getLuminanceCoefficients(Vc);let n=Vc.x.toFixed(4),t=Vc.y.toFixed(4),e=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function __(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function v_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function b_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ma(n){return n!==""}function tm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function em(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(n){return n.replace(M_,w_)}var S_=new Map;function w_(n,t){let e=Kt[t];if(e===void 0){let i=S_.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return tf(e)}var E_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function im(n){return n.replace(E_,T_)}function T_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nm(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function A_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===$d?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Sn&&(t="SHADOWMAP_TYPE_VSM"),t}function R_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case er:case ir:t="ENVMAP_TYPE_CUBE";break;case la:t="ENVMAP_TYPE_CUBE_UV";break}return t}function C_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ir&&(t="ENVMAP_MODE_REFRACTION"),t}function P_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ec:t="ENVMAP_BLENDING_MULTIPLY";break;case dp:t="ENVMAP_BLENDING_MIX";break;case pp:t="ENVMAP_BLENDING_ADD";break}return t}function I_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function L_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=A_(e),c=R_(e),u=C_(e),h=P_(e),f=I_(e),d=__(e),p=v_(r),x=s.createProgram(),m,g,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ma).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ma).join(`
`),g.length>0&&(g+=`
`)):(m=[nm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),g=[nm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==qn?x_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,g_("linearToOutputTexel",e.outputColorSpace),y_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ma).join(`
`)),o=tf(o),o=tm(o,e),o=em(o,e),a=tf(a),a=tm(a,e),a=em(a,e),o=im(o),a=im(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=y+m+o,_=y+g+a,b=Jp(s,s.VERTEX_SHADER,v),E=Jp(s,s.FRAGMENT_SHADER,_);s.attachShader(x,b),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(R){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(E)||"",V=C.trim(),B=L.trim(),J=N.trim(),H=!0,et=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,E);else{let ot=Qp(s,b,"vertex"),ut=Qp(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+ot+`
`+ut)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(B===""||J==="")&&(et=!1);et&&(R.diagnostics={runnable:H,programLog:V,vertexShader:{log:B,prefix:m},fragmentShader:{log:J,prefix:g}})}s.deleteShader(b),s.deleteShader(E),I=new uo(s,x),S=b_(s,x)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,f_)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=E,this}var D_=0,ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new nf(t),e.set(t,i)),i}},nf=class{constructor(t){this.id=D_++,this.code=t,this.usedTimes=0}};function k_(n,t,e,i,s,r,o){let a=new Zo,l=new ef,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,R,C,L){let N=C.fog,V=L.geometry,B=S.isMeshStandardMaterial?C.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),H=J&&J.mapping===la?J.image.height:null,et=p[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ut=ot!==void 0?ot.length:0,gt=0;V.morphAttributes.position!==void 0&&(gt=1),V.morphAttributes.normal!==void 0&&(gt=2),V.morphAttributes.color!==void 0&&(gt=3);let zt,Wt,Tt,Y;if(et){let le=wn[et];zt=le.vertexShader,Wt=le.fragmentShader}else zt=S.vertexShader,Wt=S.fragmentShader,l.update(S),Tt=l.getVertexShaderID(S),Y=l.getFragmentShaderID(S);let G=n.getRenderTarget(),st=n.state.buffers.depth.getReversed(),It=L.isInstancedMesh===!0,St=L.isBatchedMesh===!0,Ft=!!S.map,Re=!!S.matcap,D=!!J,Jt=!!S.aoMap,kt=!!S.lightMap,Lt=!!S.bumpMap,bt=!!S.normalMap,ie=!!S.displacementMap,wt=!!S.emissiveMap,qt=!!S.metalnessMap,Ce=!!S.roughnessMap,_e=S.anisotropy>0,P=S.clearcoat>0,w=S.dispersion>0,z=S.iridescence>0,$=S.sheen>0,tt=S.transmission>0,Z=_e&&!!S.anisotropyMap,_t=P&&!!S.clearcoatMap,nt=P&&!!S.clearcoatNormalMap,dt=P&&!!S.clearcoatRoughnessMap,xt=z&&!!S.iridescenceMap,K=z&&!!S.iridescenceThicknessMap,Q=$&&!!S.sheenColorMap,vt=$&&!!S.sheenRoughnessMap,pt=!!S.specularMap,at=!!S.specularColorMap,Mt=!!S.specularIntensityMap,k=tt&&!!S.transmissionMap,it=tt&&!!S.thicknessMap,ht=!!S.gradientMap,yt=!!S.alphaMap,rt=S.alphaTest>0,j=!!S.alphaHash,At=!!S.extensions,Xt=qn;S.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Xt=n.toneMapping);let me={shaderID:et,shaderType:S.type,shaderName:S.name,vertexShader:zt,fragmentShader:Wt,defines:S.defines,customVertexShaderID:Tt,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:St,batchingColor:St&&L._colorsTexture!==null,instancing:It,instancingColor:It&&L.instanceColor!==null,instancingMorph:It&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Zs,alphaToCoverage:!!S.alphaToCoverage,map:Ft,matcap:Re,envMap:D,envMapMode:D&&J.mapping,envMapCubeUVHeight:H,aoMap:Jt,lightMap:kt,bumpMap:Lt,normalMap:bt,displacementMap:f&&ie,emissiveMap:wt,normalMapObjectSpace:bt&&S.normalMapType===Ep,normalMapTangentSpace:bt&&S.normalMapType===Fu,metalnessMap:qt,roughnessMap:Ce,anisotropy:_e,anisotropyMap:Z,clearcoat:P,clearcoatMap:_t,clearcoatNormalMap:nt,clearcoatRoughnessMap:dt,dispersion:w,iridescence:z,iridescenceMap:xt,iridescenceThicknessMap:K,sheen:$,sheenColorMap:Q,sheenRoughnessMap:vt,specularMap:pt,specularColorMap:at,specularIntensityMap:Mt,transmission:tt,transmissionMap:k,thicknessMap:it,gradientMap:ht,opaque:S.transparent===!1&&S.blending===Ys&&S.alphaToCoverage===!1,alphaMap:yt,alphaTest:rt,alphaHash:j,combine:S.combine,mapUv:Ft&&x(S.map.channel),aoMapUv:Jt&&x(S.aoMap.channel),lightMapUv:kt&&x(S.lightMap.channel),bumpMapUv:Lt&&x(S.bumpMap.channel),normalMapUv:bt&&x(S.normalMap.channel),displacementMapUv:ie&&x(S.displacementMap.channel),emissiveMapUv:wt&&x(S.emissiveMap.channel),metalnessMapUv:qt&&x(S.metalnessMap.channel),roughnessMapUv:Ce&&x(S.roughnessMap.channel),anisotropyMapUv:Z&&x(S.anisotropyMap.channel),clearcoatMapUv:_t&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:nt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:K&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:vt&&x(S.sheenRoughnessMap.channel),specularMapUv:pt&&x(S.specularMap.channel),specularColorMapUv:at&&x(S.specularColorMap.channel),specularIntensityMapUv:Mt&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:it&&x(S.thicknessMap.channel),alphaMapUv:yt&&x(S.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(bt||_e),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(Ft||yt),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:st,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:gt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Ft&&S.map.isVideoTexture===!0&&ce.getTransfer(S.map.colorSpace)===ge,decodeVideoTextureEmissive:wt&&S.emissiveMap.isVideoTexture===!0&&ce.getTransfer(S.emissiveMap.colorSpace)===ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===he,flipSided:S.side===yi,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:At&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&S.extensions.multiDraw===!0||St)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return me.vertexUv1s=c.has(1),me.vertexUv2s=c.has(2),me.vertexUv3s=c.has(3),c.clear(),me}function g(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(y(M,S),v(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function y(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function v(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=p[S.type],R;if(M){let C=wn[M];R=Np.clone(C.uniforms)}else R=S.uniforms;return R}function b(S,M){let R;for(let C=0,L=u.length;C<L;C++){let N=u[C];if(N.cacheKey===M){R=N,++R.usedTimes;break}}return R===void 0&&(R=new L_(n,M,S,r),u.push(R)),R}function E(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function A(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:_,acquireProgram:b,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:I}}function U_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function N_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function sm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function rm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,d,p,x,m){let g=n[t];return g===void 0?(g={id:h.id,object:h,geometry:f,material:d,groupOrder:p,renderOrder:h.renderOrder,z:x,group:m},n[t]=g):(g.id=h.id,g.object=h,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=h.renderOrder,g.z=x,g.group=m),t++,g}function a(h,f,d,p,x,m){let g=o(h,f,d,p,x,m);d.transmission>0?i.push(g):d.transparent===!0?s.push(g):e.push(g)}function l(h,f,d,p,x,m){let g=o(h,f,d,p,x,m);d.transmission>0?i.unshift(g):d.transparent===!0?s.unshift(g):e.unshift(g)}function c(h,f){e.length>1&&e.sort(h||N_),i.length>1&&i.sort(f||sm),s.length>1&&s.sort(f||sm)}function u(){for(let h=t,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function F_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new rm,n.set(i,[o])):s>=r.length?(o=new rm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function B_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Yt};break;case"SpotLight":e={position:new U,direction:new U,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function O_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var z_=0;function H_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function V_(n){let t=new B_,e=O_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new fe,o=new fe;function a(c){let u=0,h=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let d=0,p=0,x=0,m=0,g=0,y=0,v=0,_=0,b=0,E=0,A=0;c.sort(H_);for(let S=0,M=c.length;S<M;S++){let R=c[S],C=R.color,L=R.intensity,N=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=C.r*L,h+=C.g*L,f+=C.b*L;else if(R.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(R.sh.coefficients[B],L);A++}else if(R.isDirectionalLight){let B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,H=e.get(R);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=V,i.directionalShadowMatrix[d]=R.shadow.matrix,y++}i.directional[d]=B,d++}else if(R.isSpotLight){let B=t.get(R);B.position.setFromMatrixPosition(R.matrixWorld),B.color.copy(C).multiplyScalar(L),B.distance=N,B.coneCos=Math.cos(R.angle),B.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),B.decay=R.decay,i.spot[x]=B;let J=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,J.updateMatrices(R),R.castShadow&&E++),i.spotLightMatrix[x]=J.matrix,R.castShadow){let H=e.get(R);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=V,_++}x++}else if(R.isRectAreaLight){let B=t.get(R);B.color.copy(C).multiplyScalar(L),B.halfWidth.set(R.width*.5,0,0),B.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=B,m++}else if(R.isPointLight){let B=t.get(R);if(B.color.copy(R.color).multiplyScalar(R.intensity),B.distance=R.distance,B.decay=R.decay,R.castShadow){let J=R.shadow,H=e.get(R);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,i.pointShadow[p]=H,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=R.shadow.matrix,v++}i.point[p]=B,p++}else if(R.isHemisphereLight){let B=t.get(R);B.skyColor.copy(R.color).multiplyScalar(L),B.groundColor.copy(R.groundColor).multiplyScalar(L),i.hemi[g]=B,g++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==d||I.pointLength!==p||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==g||I.numDirectionalShadows!==y||I.numPointShadows!==v||I.numSpotShadows!==_||I.numSpotMaps!==b||I.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=p,i.hemi.length=g,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=_+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,I.directionalLength=d,I.pointLength=p,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=g,I.numDirectionalShadows=y,I.numPointShadows=v,I.numSpotShadows=_,I.numSpotMaps=b,I.numLightProbes=A,i.version=z_++)}function l(c,u){let h=0,f=0,d=0,p=0,x=0,m=u.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let v=c[g];if(v.isDirectionalLight){let _=i.directional[h];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(v.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isRectAreaLight){let _=i.rectArea[p];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(v.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function om(n){let t=new V_(n),e=[],i=[];function s(u){c.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function o(u){i.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function G_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new om(n),t.set(s,[a])):r>=o.length?(a=new om(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var W_=`void main() {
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
}`;function X_(n,t,e){let i=new xs,s=new te,r=new te,o=new De,a=new Nl({depthPacking:wp}),l=new Fl,c={},u=e.maxTextureSize,h={[Ei]:yi,[yi]:Ei,[he]:he},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:W_,fragmentShader:q_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ai;p.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new be(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tu;let g=this.type;this.render=function(E,A,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Wn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let L=g!==Sn&&this.type===Sn,N=g===Sn&&this.type!==Sn;for(let V=0,B=E.length;V<B;V++){let J=E[V],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let et=H.getFrameExtents();if(s.multiply(et),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/et.x),s.x=r.x*et.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/et.y),s.y=r.y*et.y,H.mapSize.y=r.y)),H.map===null||L===!0||N===!0){let ut=this.type!==Sn?{minFilter:Ti,magFilter:Ti}:{};H.map!==null&&H.map.dispose(),H.map=new vn(s.x,s.y,ut),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let ot=H.getViewportCount();for(let ut=0;ut<ot;ut++){let gt=H.getViewport(ut);o.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),C.viewport(o),H.updateMatrices(J,ut),i=H.getFrustum(),_(A,I,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===Sn&&y(H,I),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,R)};function y(E,A){let I=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new vn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,I,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,I,d,x,null)}function v(E,A,I,S){let M=null,R=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)M=R;else if(M=I.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let C=M.uuid,L=A.uuid,N=c[C];N===void 0&&(N={},c[C]=N);let V=N[L];V===void 0&&(V=M.clone(),N[L]=V,A.addEventListener("dispose",b)),M=V}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Sn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:h[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let C=n.properties.get(M);C.light=I}return M}function _(E,A,I,S,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Sn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let L=t.update(E),N=E.material;if(Array.isArray(N)){let V=L.groups;for(let B=0,J=V.length;B<J;B++){let H=V[B],et=N[H.materialIndex];if(et&&et.visible){let ot=v(E,et,S,M);E.onBeforeShadow(n,E,A,I,L,ot,H),n.renderBufferDirect(I,null,L,ot,E,H),E.onAfterShadow(n,E,A,I,L,ot,H)}}}else if(N.visible){let V=v(E,N,S,M);E.onBeforeShadow(n,E,A,I,L,V,null),n.renderBufferDirect(I,null,L,V,E,null),E.onAfterShadow(n,E,A,I,L,V,null)}}let C=E.children;for(let L=0,N=C.length;L<N;L++)_(C[L],A,I,S,M)}function b(E){E.target.removeEventListener("dispose",b);for(let I in c){let S=c[I],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Y_={[$l]:Zl,[Kl]:Ql,[Jl]:tc,[$s]:jl,[Zl]:$l,[Ql]:Kl,[tc]:Jl,[jl]:$s};function $_(n,t){function e(){let k=!1,it=new De,ht=null,yt=new De(0,0,0,0);return{setMask:function(rt){ht!==rt&&!k&&(n.colorMask(rt,rt,rt,rt),ht=rt)},setLocked:function(rt){k=rt},setClear:function(rt,j,At,Xt,me){me===!0&&(rt*=Xt,j*=Xt,At*=Xt),it.set(rt,j,At,Xt),yt.equals(it)===!1&&(n.clearColor(rt,j,At,Xt),yt.copy(it))},reset:function(){k=!1,ht=null,yt.set(-1,0,0,0)}}}function i(){let k=!1,it=!1,ht=null,yt=null,rt=null;return{setReversed:function(j){if(it!==j){let At=t.get("EXT_clip_control");j?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),it=j;let Xt=rt;rt=null,this.setClear(Xt)}},getReversed:function(){return it},setTest:function(j){j?G(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(j){ht!==j&&!k&&(n.depthMask(j),ht=j)},setFunc:function(j){if(it&&(j=Y_[j]),yt!==j){switch(j){case $l:n.depthFunc(n.NEVER);break;case Zl:n.depthFunc(n.ALWAYS);break;case Kl:n.depthFunc(n.LESS);break;case $s:n.depthFunc(n.LEQUAL);break;case Jl:n.depthFunc(n.EQUAL);break;case jl:n.depthFunc(n.GEQUAL);break;case Ql:n.depthFunc(n.GREATER);break;case tc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=j}},setLocked:function(j){k=j},setClear:function(j){rt!==j&&(it&&(j=1-j),n.clearDepth(j),rt=j)},reset:function(){k=!1,ht=null,yt=null,rt=null,it=!1}}}function s(){let k=!1,it=null,ht=null,yt=null,rt=null,j=null,At=null,Xt=null,me=null;return{setTest:function(le){k||(le?G(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(le){it!==le&&!k&&(n.stencilMask(le),it=le)},setFunc:function(le,Qi,bi){(ht!==le||yt!==Qi||rt!==bi)&&(n.stencilFunc(le,Qi,bi),ht=le,yt=Qi,rt=bi)},setOp:function(le,Qi,bi){(j!==le||At!==Qi||Xt!==bi)&&(n.stencilOp(le,Qi,bi),j=le,At=Qi,Xt=bi)},setLocked:function(le){k=le},setClear:function(le){me!==le&&(n.clearStencil(le),me=le)},reset:function(){k=!1,it=null,ht=null,yt=null,rt=null,j=null,At=null,Xt=null,me=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],p=null,x=!1,m=null,g=null,y=null,v=null,_=null,b=null,E=null,A=new Yt(0,0,0),I=0,S=!1,M=null,R=null,C=null,L=null,N=null,V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=J>=2);let et=null,ot={},ut=n.getParameter(n.SCISSOR_BOX),gt=n.getParameter(n.VIEWPORT),zt=new De().fromArray(ut),Wt=new De().fromArray(gt);function Tt(k,it,ht,yt){let rt=new Uint8Array(4),j=n.createTexture();n.bindTexture(k,j),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let At=0;At<ht;At++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,rt):n.texImage2D(it+At,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,rt);return j}let Y={};Y[n.TEXTURE_2D]=Tt(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(n.DEPTH_TEST),o.setFunc($s),Lt(!1),bt(Eu),G(n.CULL_FACE),Jt(Wn);function G(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function st(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function It(k,it){return h[k]!==it?(n.bindFramebuffer(k,it),h[k]=it,k===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=it),k===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=it),!0):!1}function St(k,it){let ht=d,yt=!1;if(k){ht=f.get(it),ht===void 0&&(ht=[],f.set(it,ht));let rt=k.textures;if(ht.length!==rt.length||ht[0]!==n.COLOR_ATTACHMENT0){for(let j=0,At=rt.length;j<At;j++)ht[j]=n.COLOR_ATTACHMENT0+j;ht.length=rt.length,yt=!0}}else ht[0]!==n.BACK&&(ht[0]=n.BACK,yt=!0);yt&&n.drawBuffers(ht)}function Ft(k){return p!==k?(n.useProgram(k),p=k,!0):!1}let Re={[ds]:n.FUNC_ADD,[Kd]:n.FUNC_SUBTRACT,[Jd]:n.FUNC_REVERSE_SUBTRACT};Re[jd]=n.MIN,Re[Qd]=n.MAX;let D={[tp]:n.ZERO,[ep]:n.ONE,[ip]:n.SRC_COLOR,[El]:n.SRC_ALPHA,[lp]:n.SRC_ALPHA_SATURATE,[op]:n.DST_COLOR,[sp]:n.DST_ALPHA,[np]:n.ONE_MINUS_SRC_COLOR,[Tl]:n.ONE_MINUS_SRC_ALPHA,[ap]:n.ONE_MINUS_DST_COLOR,[rp]:n.ONE_MINUS_DST_ALPHA,[cp]:n.CONSTANT_COLOR,[hp]:n.ONE_MINUS_CONSTANT_COLOR,[up]:n.CONSTANT_ALPHA,[fp]:n.ONE_MINUS_CONSTANT_ALPHA};function Jt(k,it,ht,yt,rt,j,At,Xt,me,le){if(k===Wn){x===!0&&(st(n.BLEND),x=!1);return}if(x===!1&&(G(n.BLEND),x=!0),k!==Zd){if(k!==m||le!==S){if((g!==ds||_!==ds)&&(n.blendEquation(n.FUNC_ADD),g=ds,_=ds),le)switch(k){case Ys:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ln:n.blendFunc(n.ONE,n.ONE);break;case Au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ru:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ln:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Au:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ru:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,v=null,b=null,E=null,A.set(0,0,0),I=0,m=k,S=le}return}rt=rt||it,j=j||ht,At=At||yt,(it!==g||rt!==_)&&(n.blendEquationSeparate(Re[it],Re[rt]),g=it,_=rt),(ht!==y||yt!==v||j!==b||At!==E)&&(n.blendFuncSeparate(D[ht],D[yt],D[j],D[At]),y=ht,v=yt,b=j,E=At),(Xt.equals(A)===!1||me!==I)&&(n.blendColor(Xt.r,Xt.g,Xt.b,me),A.copy(Xt),I=me),m=k,S=!1}function kt(k,it){k.side===he?st(n.CULL_FACE):G(n.CULL_FACE);let ht=k.side===yi;it&&(ht=!ht),Lt(ht),k.blending===Ys&&k.transparent===!1?Jt(Wn):Jt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let yt=k.stencilWrite;a.setTest(yt),yt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),wt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?G(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(k){M!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),M=k)}function bt(k){k!==Xd?(G(n.CULL_FACE),k!==R&&(k===Eu?n.cullFace(n.BACK):k===Yd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),R=k}function ie(k){k!==C&&(B&&n.lineWidth(k),C=k)}function wt(k,it,ht){k?(G(n.POLYGON_OFFSET_FILL),(L!==it||N!==ht)&&(n.polygonOffset(it,ht),L=it,N=ht)):st(n.POLYGON_OFFSET_FILL)}function qt(k){k?G(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function Ce(k){k===void 0&&(k=n.TEXTURE0+V-1),et!==k&&(n.activeTexture(k),et=k)}function _e(k,it,ht){ht===void 0&&(et===null?ht=n.TEXTURE0+V-1:ht=et);let yt=ot[ht];yt===void 0&&(yt={type:void 0,texture:void 0},ot[ht]=yt),(yt.type!==k||yt.texture!==it)&&(et!==ht&&(n.activeTexture(ht),et=ht),n.bindTexture(k,it||Y[k]),yt.type=k,yt.texture=it)}function P(){let k=ot[et];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(k){zt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),zt.copy(k))}function vt(k){Wt.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),Wt.copy(k))}function pt(k,it){let ht=c.get(it);ht===void 0&&(ht=new WeakMap,c.set(it,ht));let yt=ht.get(k);yt===void 0&&(yt=n.getUniformBlockIndex(it,k.name),ht.set(k,yt))}function at(k,it){let yt=c.get(it).get(k);l.get(it)!==yt&&(n.uniformBlockBinding(it,yt,k.__bindingPointIndex),l.set(it,yt))}function Mt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},et=null,ot={},h={},f=new WeakMap,d=[],p=null,x=!1,m=null,g=null,y=null,v=null,_=null,b=null,E=null,A=new Yt(0,0,0),I=0,S=!1,M=null,R=null,C=null,L=null,N=null,zt.set(0,0,n.canvas.width,n.canvas.height),Wt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:st,bindFramebuffer:It,drawBuffers:St,useProgram:Ft,setBlending:Jt,setMaterial:kt,setFlipSided:Lt,setCullFace:bt,setLineWidth:ie,setPolygonOffset:wt,setScissorTest:qt,activeTexture:Ce,bindTexture:_e,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:z,texImage2D:xt,texImage3D:K,updateUBOMapping:pt,uniformBlockBinding:at,texStorage2D:nt,texStorage3D:dt,texSubImage2D:$,texSubImage3D:tt,compressedTexSubImage2D:Z,compressedTexSubImage3D:_t,scissor:Q,viewport:vt,reset:Mt}}function Z_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(P,w){return d?new OffscreenCanvas(P,w):jr("canvas")}function x(P,w,z){let $=1,tt=_e(P);if((tt.width>z||tt.height>z)&&($=z/Math.max(tt.width,tt.height)),$<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Z=Math.floor($*tt.width),_t=Math.floor($*tt.height);h===void 0&&(h=p(Z,_t));let nt=w?p(Z,_t):h;return nt.width=Z,nt.height=_t,nt.getContext("2d").drawImage(P,0,0,Z,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Z+"x"+_t+")."),nt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),P;return P}function m(P){return P.generateMipmaps}function g(P){n.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(P,w,z,$,tt=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=w;if(w===n.RED&&(z===n.FLOAT&&(Z=n.R32F),z===n.HALF_FLOAT&&(Z=n.R16F),z===n.UNSIGNED_BYTE&&(Z=n.R8)),w===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.R8UI),z===n.UNSIGNED_SHORT&&(Z=n.R16UI),z===n.UNSIGNED_INT&&(Z=n.R32UI),z===n.BYTE&&(Z=n.R8I),z===n.SHORT&&(Z=n.R16I),z===n.INT&&(Z=n.R32I)),w===n.RG&&(z===n.FLOAT&&(Z=n.RG32F),z===n.HALF_FLOAT&&(Z=n.RG16F),z===n.UNSIGNED_BYTE&&(Z=n.RG8)),w===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RG8UI),z===n.UNSIGNED_SHORT&&(Z=n.RG16UI),z===n.UNSIGNED_INT&&(Z=n.RG32UI),z===n.BYTE&&(Z=n.RG8I),z===n.SHORT&&(Z=n.RG16I),z===n.INT&&(Z=n.RG32I)),w===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),z===n.UNSIGNED_INT&&(Z=n.RGB32UI),z===n.BYTE&&(Z=n.RGB8I),z===n.SHORT&&(Z=n.RGB16I),z===n.INT&&(Z=n.RGB32I)),w===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),z===n.UNSIGNED_INT&&(Z=n.RGBA32UI),z===n.BYTE&&(Z=n.RGBA8I),z===n.SHORT&&(Z=n.RGBA16I),z===n.INT&&(Z=n.RGBA32I)),w===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),w===n.RGBA){let _t=tt?Xo:ce.getTransfer($);z===n.FLOAT&&(Z=n.RGBA32F),z===n.HALF_FLOAT&&(Z=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Z=_t===ge?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(P,w){let z;return P?w===null||w===Ms||w===ao?z=n.DEPTH24_STENCIL8:w===hn?z=n.DEPTH32F_STENCIL8:w===ro&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ms||w===ao?z=n.DEPTH_COMPONENT24:w===hn?z=n.DEPTH_COMPONENT32F:w===ro&&(z=n.DEPTH_COMPONENT16),z}function b(P,w){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ti&&P.minFilter!==Fi?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function E(P){let w=P.target;w.removeEventListener("dispose",E),I(w),w.isVideoTexture&&u.delete(w)}function A(P){let w=P.target;w.removeEventListener("dispose",A),M(w)}function I(P){let w=i.get(P);if(w.__webglInit===void 0)return;let z=P.source,$=f.get(z);if($){let tt=$[w.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&S(P),Object.keys($).length===0&&f.delete(z)}i.remove(P)}function S(P){let w=i.get(P);n.deleteTexture(w.__webglTexture);let z=P.source,$=f.get(z);delete $[w.__cacheKey],o.memory.textures--}function M(P){let w=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let tt=0;tt<w.__webglFramebuffer[$].length;tt++)n.deleteFramebuffer(w.__webglFramebuffer[$][tt]);else n.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)n.deleteFramebuffer(w.__webglFramebuffer[$]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let z=P.textures;for(let $=0,tt=z.length;$<tt;$++){let Z=i.get(z[$]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(z[$])}i.remove(P)}let R=0;function C(){R=0}function L(){let P=R;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),R+=1,P}function N(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function V(P,w){let z=i.get(P);if(P.isVideoTexture&&qt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&z.__version!==P.version){let $=P.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,P,w);return}}else P.isExternalTexture&&(z.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+w)}function B(P,w){let z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){Y(z,P,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+w)}function J(P,w){let z=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&z.__version!==P.version){Y(z,P,w);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+w)}function H(P,w){let z=i.get(P);if(P.version>0&&z.__version!==P.version){G(z,P,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+w)}let et={[ps]:n.REPEAT,[fs]:n.CLAMP_TO_EDGE,[Al]:n.MIRRORED_REPEAT},ot={[Ti]:n.NEAREST,[Mp]:n.NEAREST_MIPMAP_NEAREST,[ca]:n.NEAREST_MIPMAP_LINEAR,[Fi]:n.LINEAR,[sc]:n.LINEAR_MIPMAP_NEAREST,[bs]:n.LINEAR_MIPMAP_LINEAR},ut={[Tp]:n.NEVER,[Lp]:n.ALWAYS,[Ap]:n.LESS,[Bu]:n.LEQUAL,[Rp]:n.EQUAL,[Ip]:n.GEQUAL,[Cp]:n.GREATER,[Pp]:n.NOTEQUAL};function gt(P,w){if(w.type===hn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Fi||w.magFilter===sc||w.magFilter===ca||w.magFilter===bs||w.minFilter===Fi||w.minFilter===sc||w.minFilter===ca||w.minFilter===bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,et[w.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,et[w.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,et[w.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ot[w.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ot[w.minFilter]),w.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ut[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ti||w.minFilter!==ca&&w.minFilter!==bs||w.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function zt(P,w){let z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",E));let $=w.source,tt=f.get($);tt===void 0&&(tt={},f.set($,tt));let Z=N(w);if(Z!==P.__cacheKey){tt[Z]===void 0&&(tt[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),tt[Z].usedTimes++;let _t=tt[P.__cacheKey];_t!==void 0&&(tt[P.__cacheKey].usedTimes--,_t.usedTimes===0&&S(w)),P.__cacheKey=Z,P.__webglTexture=tt[Z].texture}return z}function Wt(P,w,z){return Math.floor(Math.floor(P/z)/w)}function Tt(P,w,z,$){let Z=P.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,z,$,w.data);else{Z.sort((K,Q)=>K.start-Q.start);let _t=0;for(let K=1;K<Z.length;K++){let Q=Z[_t],vt=Z[K],pt=Q.start+Q.count,at=Wt(vt.start,w.width,4),Mt=Wt(Q.start,w.width,4);vt.start<=pt+1&&at===Mt&&Wt(vt.start+vt.count-1,w.width,4)===at?Q.count=Math.max(Q.count,vt.start+vt.count-Q.start):(++_t,Z[_t]=vt)}Z.length=_t+1;let nt=n.getParameter(n.UNPACK_ROW_LENGTH),dt=n.getParameter(n.UNPACK_SKIP_PIXELS),xt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let K=0,Q=Z.length;K<Q;K++){let vt=Z[K],pt=Math.floor(vt.start/4),at=Math.ceil(vt.count/4),Mt=pt%w.width,k=Math.floor(pt/w.width),it=at,ht=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),e.texSubImage2D(n.TEXTURE_2D,0,Mt,k,it,ht,z,$,w.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,nt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,dt),n.pixelStorei(n.UNPACK_SKIP_ROWS,xt)}}function Y(P,w,z){let $=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=n.TEXTURE_3D);let tt=zt(P,w),Z=w.source;e.bindTexture($,P.__webglTexture,n.TEXTURE0+z);let _t=i.get(Z);if(Z.version!==_t.__version||tt===!0){e.activeTexture(n.TEXTURE0+z);let nt=ce.getPrimaries(ce.workingColorSpace),dt=w.colorSpace===un?null:ce.getPrimaries(w.colorSpace),xt=w.colorSpace===un||nt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let K=x(w.image,!1,s.maxTextureSize);K=Ce(w,K);let Q=r.convert(w.format,w.colorSpace),vt=r.convert(w.type),pt=v(w.internalFormat,Q,vt,w.colorSpace,w.isVideoTexture);gt($,w);let at,Mt=w.mipmaps,k=w.isVideoTexture!==!0,it=_t.__version===void 0||tt===!0,ht=Z.dataReady,yt=b(w,K);if(w.isDepthTexture)pt=_(w.format===lo,w.type),it&&(k?e.texStorage2D(n.TEXTURE_2D,1,pt,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,pt,K.width,K.height,0,Q,vt,null));else if(w.isDataTexture)if(Mt.length>0){k&&it&&e.texStorage2D(n.TEXTURE_2D,yt,pt,Mt[0].width,Mt[0].height);for(let rt=0,j=Mt.length;rt<j;rt++)at=Mt[rt],k?ht&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,at.width,at.height,Q,vt,at.data):e.texImage2D(n.TEXTURE_2D,rt,pt,at.width,at.height,0,Q,vt,at.data);w.generateMipmaps=!1}else k?(it&&e.texStorage2D(n.TEXTURE_2D,yt,pt,K.width,K.height),ht&&Tt(w,K,Q,vt)):e.texImage2D(n.TEXTURE_2D,0,pt,K.width,K.height,0,Q,vt,K.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){k&&it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,pt,Mt[0].width,Mt[0].height,K.depth);for(let rt=0,j=Mt.length;rt<j;rt++)if(at=Mt[rt],w.format!==$i)if(Q!==null)if(k){if(ht)if(w.layerUpdates.size>0){let At=Wu(at.width,at.height,w.format,w.type);for(let Xt of w.layerUpdates){let me=at.data.subarray(Xt*At/at.data.BYTES_PER_ELEMENT,(Xt+1)*At/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,Xt,at.width,at.height,1,Q,me)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,at.width,at.height,K.depth,Q,at.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,pt,at.width,at.height,K.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ht&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,at.width,at.height,K.depth,Q,vt,at.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,pt,at.width,at.height,K.depth,0,Q,vt,at.data)}else{k&&it&&e.texStorage2D(n.TEXTURE_2D,yt,pt,Mt[0].width,Mt[0].height);for(let rt=0,j=Mt.length;rt<j;rt++)at=Mt[rt],w.format!==$i?Q!==null?k?ht&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,at.width,at.height,Q,at.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,pt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ht&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,at.width,at.height,Q,vt,at.data):e.texImage2D(n.TEXTURE_2D,rt,pt,at.width,at.height,0,Q,vt,at.data)}else if(w.isDataArrayTexture)if(k){if(it&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,pt,K.width,K.height,K.depth),ht)if(w.layerUpdates.size>0){let rt=Wu(K.width,K.height,w.format,w.type);for(let j of w.layerUpdates){let At=K.data.subarray(j*rt/K.data.BYTES_PER_ELEMENT,(j+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,K.width,K.height,1,Q,vt,At)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,Q,vt,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,pt,K.width,K.height,K.depth,0,Q,vt,K.data);else if(w.isData3DTexture)k?(it&&e.texStorage3D(n.TEXTURE_3D,yt,pt,K.width,K.height,K.depth),ht&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,Q,vt,K.data)):e.texImage3D(n.TEXTURE_3D,0,pt,K.width,K.height,K.depth,0,Q,vt,K.data);else if(w.isFramebufferTexture){if(it)if(k)e.texStorage2D(n.TEXTURE_2D,yt,pt,K.width,K.height);else{let rt=K.width,j=K.height;for(let At=0;At<yt;At++)e.texImage2D(n.TEXTURE_2D,At,pt,rt,j,0,Q,vt,null),rt>>=1,j>>=1}}else if(Mt.length>0){if(k&&it){let rt=_e(Mt[0]);e.texStorage2D(n.TEXTURE_2D,yt,pt,rt.width,rt.height)}for(let rt=0,j=Mt.length;rt<j;rt++)at=Mt[rt],k?ht&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Q,vt,at):e.texImage2D(n.TEXTURE_2D,rt,pt,Q,vt,at);w.generateMipmaps=!1}else if(k){if(it){let rt=_e(K);e.texStorage2D(n.TEXTURE_2D,yt,pt,rt.width,rt.height)}ht&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Q,vt,K)}else e.texImage2D(n.TEXTURE_2D,0,pt,Q,vt,K);m(w)&&g($),_t.__version=Z.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function G(P,w,z){if(w.image.length!==6)return;let $=zt(P,w),tt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+z);let Z=i.get(tt);if(tt.version!==Z.__version||$===!0){e.activeTexture(n.TEXTURE0+z);let _t=ce.getPrimaries(ce.workingColorSpace),nt=w.colorSpace===un?null:ce.getPrimaries(w.colorSpace),dt=w.colorSpace===un||_t===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let xt=w.isCompressedTexture||w.image[0].isCompressedTexture,K=w.image[0]&&w.image[0].isDataTexture,Q=[];for(let j=0;j<6;j++)!xt&&!K?Q[j]=x(w.image[j],!0,s.maxCubemapSize):Q[j]=K?w.image[j].image:w.image[j],Q[j]=Ce(w,Q[j]);let vt=Q[0],pt=r.convert(w.format,w.colorSpace),at=r.convert(w.type),Mt=v(w.internalFormat,pt,at,w.colorSpace),k=w.isVideoTexture!==!0,it=Z.__version===void 0||$===!0,ht=tt.dataReady,yt=b(w,vt);gt(n.TEXTURE_CUBE_MAP,w);let rt;if(xt){k&&it&&e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Mt,vt.width,vt.height);for(let j=0;j<6;j++){rt=Q[j].mipmaps;for(let At=0;At<rt.length;At++){let Xt=rt[At];w.format!==$i?pt!==null?k?ht&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,0,0,Xt.width,Xt.height,pt,Xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,Mt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,0,0,Xt.width,Xt.height,pt,at,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,Mt,Xt.width,Xt.height,0,pt,at,Xt.data)}}}else{if(rt=w.mipmaps,k&&it){rt.length>0&&yt++;let j=_e(Q[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Mt,j.width,j.height)}for(let j=0;j<6;j++)if(K){k?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Q[j].width,Q[j].height,pt,at,Q[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Mt,Q[j].width,Q[j].height,0,pt,at,Q[j].data);for(let At=0;At<rt.length;At++){let me=rt[At].image[j].image;k?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,0,0,me.width,me.height,pt,at,me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,Mt,me.width,me.height,0,pt,at,me.data)}}else{k?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,pt,at,Q[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Mt,pt,at,Q[j]);for(let At=0;At<rt.length;At++){let Xt=rt[At];k?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,0,0,pt,at,Xt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,Mt,pt,at,Xt.image[j])}}}m(w)&&g(n.TEXTURE_CUBE_MAP),Z.__version=tt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function st(P,w,z,$,tt,Z){let _t=r.convert(z.format,z.colorSpace),nt=r.convert(z.type),dt=v(z.internalFormat,_t,nt,z.colorSpace),xt=i.get(w),K=i.get(z);if(K.__renderTarget=w,!xt.__hasExternalTextures){let Q=Math.max(1,w.width>>Z),vt=Math.max(1,w.height>>Z);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,Z,dt,Q,vt,w.depth,0,_t,nt,null):e.texImage2D(tt,Z,dt,Q,vt,0,_t,nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),wt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,tt,K.__webglTexture,0,ie(w)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,tt,K.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function It(P,w,z){if(n.bindRenderbuffer(n.RENDERBUFFER,P),w.depthBuffer){let $=w.depthTexture,tt=$&&$.isDepthTexture?$.type:null,Z=_(w.stencilBuffer,tt),_t=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=ie(w);wt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,Z,w.width,w.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,Z,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Z,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,P)}else{let $=w.textures;for(let tt=0;tt<$.length;tt++){let Z=$[tt],_t=r.convert(Z.format,Z.colorSpace),nt=r.convert(Z.type),dt=v(Z.internalFormat,_t,nt,Z.colorSpace),xt=ie(w);z&&wt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,dt,w.width,w.height):wt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,dt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,dt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);let tt=$.__webglTexture,Z=ie(w);if(w.depthTexture.format===Jr)wt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(w.depthTexture.format===lo)wt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Ft(P){let w=i.get(P),z=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let $=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){let tt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",tt)};$.addEventListener("dispose",tt),w.__depthDisposeCallback=tt}w.__boundDepthTexture=$}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let $=P.texture.mipmaps;$&&$.length>0?St(w.__webglFramebuffer[0],P):St(w.__webglFramebuffer,P)}else if(z){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=n.createRenderbuffer(),It(w.__webglDepthbuffer[$],P,!1);else{let tt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Z)}}else{let $=P.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),It(w.__webglDepthbuffer,P,!1);else{let tt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Z)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Re(P,w,z){let $=i.get(P);w!==void 0&&st($.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Ft(P)}function D(P){let w=P.texture,z=i.get(P),$=i.get(w);P.addEventListener("dispose",A);let tt=P.textures,Z=P.isWebGLCubeRenderTarget===!0,_t=tt.length>1;if(_t||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=w.version,o.memory.textures++),Z){z.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[nt]=[];for(let dt=0;dt<w.mipmaps.length;dt++)z.__webglFramebuffer[nt][dt]=n.createFramebuffer()}else z.__webglFramebuffer[nt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let nt=0;nt<w.mipmaps.length;nt++)z.__webglFramebuffer[nt]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(_t)for(let nt=0,dt=tt.length;nt<dt;nt++){let xt=i.get(tt[nt]);xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&wt(P)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let nt=0;nt<tt.length;nt++){let dt=tt[nt];z.__webglColorRenderbuffer[nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[nt]);let xt=r.convert(dt.format,dt.colorSpace),K=r.convert(dt.type),Q=v(dt.internalFormat,xt,K,dt.colorSpace,P.isXRRenderTarget===!0),vt=ie(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,Q,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+nt,n.RENDERBUFFER,z.__webglColorRenderbuffer[nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),It(z.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),gt(n.TEXTURE_CUBE_MAP,w);for(let nt=0;nt<6;nt++)if(w.mipmaps&&w.mipmaps.length>0)for(let dt=0;dt<w.mipmaps.length;dt++)st(z.__webglFramebuffer[nt][dt],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,dt);else st(z.__webglFramebuffer[nt],P,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);m(w)&&g(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let nt=0,dt=tt.length;nt<dt;nt++){let xt=tt[nt],K=i.get(xt),Q=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Q=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Q,K.__webglTexture),gt(Q,xt),st(z.__webglFramebuffer,P,xt,n.COLOR_ATTACHMENT0+nt,Q,0),m(xt)&&g(Q)}e.unbindTexture()}else{let nt=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(nt=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(nt,$.__webglTexture),gt(nt,w),w.mipmaps&&w.mipmaps.length>0)for(let dt=0;dt<w.mipmaps.length;dt++)st(z.__webglFramebuffer[dt],P,w,n.COLOR_ATTACHMENT0,nt,dt);else st(z.__webglFramebuffer,P,w,n.COLOR_ATTACHMENT0,nt,0);m(w)&&g(nt),e.unbindTexture()}P.depthBuffer&&Ft(P)}function Jt(P){let w=P.textures;for(let z=0,$=w.length;z<$;z++){let tt=w[z];if(m(tt)){let Z=y(P),_t=i.get(tt).__webglTexture;e.bindTexture(Z,_t),g(Z),e.unbindTexture()}}}let kt=[],Lt=[];function bt(P){if(P.samples>0){if(wt(P)===!1){let w=P.textures,z=P.width,$=P.height,tt=n.COLOR_BUFFER_BIT,Z=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=i.get(P),nt=w.length>1;if(nt)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);let dt=P.texture.mipmaps;dt&&dt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let K=i.get(w[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,K,0)}n.blitFramebuffer(0,0,z,$,0,0,z,$,tt,n.NEAREST),l===!0&&(kt.length=0,Lt.length=0,kt.push(n.COLOR_ATTACHMENT0+xt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(kt.push(Z),Lt.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Lt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),nt)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,_t.__webglColorRenderbuffer[xt]);let K=i.get(w[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,_t.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,K,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let w=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function ie(P){return Math.min(s.maxSamples,P.samples)}function wt(P){let w=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function qt(P){let w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Ce(P,w){let z=P.colorSpace,$=P.format,tt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||z!==Zs&&z!==un&&(ce.getTransfer(z)===ge?($!==$i||tt!==cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function _e(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=C,this.setTexture2D=V,this.setTexture2DArray=B,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=Re,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=st,this.useMultisampledRTT=wt}function K_(n,t){function e(i,s=un){let r,o=ce.getTransfer(s);if(i===cn)return n.UNSIGNED_BYTE;if(i===oc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Du)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Pu)return n.BYTE;if(i===Iu)return n.SHORT;if(i===ro)return n.UNSIGNED_SHORT;if(i===rc)return n.INT;if(i===Ms)return n.UNSIGNED_INT;if(i===hn)return n.FLOAT;if(i===oo)return n.HALF_FLOAT;if(i===ku)return n.ALPHA;if(i===Uu)return n.RGB;if(i===$i)return n.RGBA;if(i===Jr)return n.DEPTH_COMPONENT;if(i===lo)return n.DEPTH_STENCIL;if(i===lc)return n.RED;if(i===cc)return n.RED_INTEGER;if(i===Nu)return n.RG;if(i===hc)return n.RG_INTEGER;if(i===uc)return n.RGBA_INTEGER;if(i===ha||i===ua||i===fa||i===da)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ha)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ha)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fc||i===dc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===pc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===gc||i===xc||i===yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===gc||i===xc)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===yc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===_c||i===vc||i===bc||i===Mc||i===Sc||i===wc||i===Ec||i===Tc||i===Ac||i===Rc||i===Cc||i===Pc||i===Ic||i===Lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===_c)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ec)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ac)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ic)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Dc||i===kc||i===Uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Dc)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nc||i===Fc||i===Bc||i===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var J_=`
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

}`,sf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ia(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new an({vertexShader:J_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new Ri(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rf=class extends Gn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new sf,g={},y=e.getContextAttributes(),v=null,_=null,b=[],E=[],A=new te,I=null,S=new ei;S.viewport=new De;let M=new ei;M.viewport=new De;let R=[S,M],C=new Yl,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let G=b[Y];return G===void 0&&(G=new eo,b[Y]=G),G.getTargetRaySpace()},this.getControllerGrip=function(Y){let G=b[Y];return G===void 0&&(G=new eo,b[Y]=G),G.getGripSpace()},this.getHand=function(Y){let G=b[Y];return G===void 0&&(G=new eo,b[Y]=G),G.getHandSpace()};function V(Y){let G=E.indexOf(Y.inputSource);if(G===-1)return;let st=b[G];st!==void 0&&(st.update(Y.inputSource,Y.frame,c||o),st.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<b.length;Y++){let G=E[Y];G!==null&&(E[Y]=null,b[Y].disconnect(G))}L=null,N=null,m.reset();for(let Y in g)delete g[Y];t.setRenderTarget(v),d=null,f=null,h=null,s=null,_=null,Tt.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",B),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,It=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=y.stencil?lo:Jr,It=y.stencil?ao:Ms);let Ft={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ft),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new vn(f.textureWidth,f.textureHeight,{format:$i,type:cn,depthTexture:new ea(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let st={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new vn(d.framebufferWidth,d.framebufferHeight,{format:$i,type:cn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Tt.setContext(s),Tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(Y){for(let G=0;G<Y.removed.length;G++){let st=Y.removed[G],It=E.indexOf(st);It>=0&&(E[It]=null,b[It].disconnect(st))}for(let G=0;G<Y.added.length;G++){let st=Y.added[G],It=E.indexOf(st);if(It===-1){for(let Ft=0;Ft<b.length;Ft++)if(Ft>=E.length){E.push(st),It=Ft;break}else if(E[Ft]===null){E[Ft]=st,It=Ft;break}if(It===-1)break}let St=b[It];St&&St.connect(st)}}let H=new U,et=new U;function ot(Y,G,st){H.setFromMatrixPosition(G.matrixWorld),et.setFromMatrixPosition(st.matrixWorld);let It=H.distanceTo(et),St=G.projectionMatrix.elements,Ft=st.projectionMatrix.elements,Re=St[14]/(St[10]-1),D=St[14]/(St[10]+1),Jt=(St[9]+1)/St[5],kt=(St[9]-1)/St[5],Lt=(St[8]-1)/St[0],bt=(Ft[8]+1)/Ft[0],ie=Re*Lt,wt=Re*bt,qt=It/(-Lt+bt),Ce=qt*-Lt;if(G.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ce),Y.translateZ(qt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),St[10]===-1)Y.projectionMatrix.copy(G.projectionMatrix),Y.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let _e=Re+qt,P=D+qt,w=ie-Ce,z=wt+(It-Ce),$=Jt*D/P*_e,tt=kt*D/P*_e;Y.projectionMatrix.makePerspective(w,z,$,tt,_e,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ut(Y,G){G===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(G.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let G=Y.near,st=Y.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(st=m.depthFar)),C.near=M.near=S.near=G,C.far=M.far=S.far=st,(L!==C.near||N!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),L=C.near,N=C.far),C.layers.mask=Y.layers.mask|6,S.layers.mask=C.layers.mask&3,M.layers.mask=C.layers.mask&5;let It=Y.parent,St=C.cameras;ut(C,It);for(let Ft=0;Ft<St.length;Ft++)ut(St[Ft],It);St.length===2?ot(C,S,M):C.projectionMatrix.copy(S.projectionMatrix),gt(Y,C,It)};function gt(Y,G,st){st===null?Y.matrix.copy(G.matrixWorld):(Y.matrix.copy(st.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(G.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(G.projectionMatrix),Y.projectionMatrixInverse.copy(G.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Cl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(Y){return g[Y]};let zt=null;function Wt(Y,G){if(u=G.getViewerPose(c||o),p=G,u!==null){let st=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let It=!1;st.length!==C.cameras.length&&(C.cameras.length=0,It=!0);for(let D=0;D<st.length;D++){let Jt=st[D],kt=null;if(d!==null)kt=d.getViewport(Jt);else{let bt=h.getViewSubImage(f,Jt);kt=bt.viewport,D===0&&(t.setRenderTargetTextures(_,bt.colorTexture,bt.depthStencilTexture),t.setRenderTarget(_))}let Lt=R[D];Lt===void 0&&(Lt=new ei,Lt.layers.enable(D),Lt.viewport=new De,R[D]=Lt),Lt.matrix.fromArray(Jt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(Jt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(kt.x,kt.y,kt.width,kt.height),D===0&&(C.matrix.copy(Lt.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),It===!0&&C.cameras.push(Lt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let D=h.getDepthInformation(st[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(St&&St.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let D=0;D<st.length;D++){let Jt=st[D].camera;if(Jt){let kt=g[Jt];kt||(kt=new ia,g[Jt]=kt);let Lt=h.getCameraImage(Jt);kt.sourceTexture=Lt}}}}for(let st=0;st<b.length;st++){let It=E[st],St=b[st];It!==null&&St!==void 0&&St.update(It,G,c||o)}zt&&zt(Y,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),p=null}let Tt=new am;Tt.setAnimationLoop(Wt),this.setAnimationLoop=function(Y){zt=Y},this.dispose=function(){}}},or=new Bi,Q_=new fe;function tv(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Hu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,v,_){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===yi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===yi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,or.copy(_),or.x*=-1,or.y*=-1,or.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),m.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(or)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ev(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){let _=v.program;i.uniformBlockBinding(y,_)}function c(y,v){let _=s[y.id];_===void 0&&(p(y),_=u(y),s[y.id]=_,y.addEventListener("dispose",m));let b=v.program;i.updateUBOMapping(y,b);let E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function u(y){let v=h();y.__bindingPointIndex=v;let _=n.createBuffer(),b=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let E=0,A=_.length;E<A;E++){let I=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,M=I.length;S<M;S++){let R=I[S];if(d(R,E,S,b)===!0){let C=R.__offset,L=Array.isArray(R.value)?R.value:[R.value],N=0;for(let V=0;V<L.length;V++){let B=L[V],J=x(B);typeof B=="number"||typeof B=="boolean"?(R.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,C+N,R.__data)):B.isMatrix3?(R.__data[0]=B.elements[0],R.__data[1]=B.elements[1],R.__data[2]=B.elements[2],R.__data[3]=0,R.__data[4]=B.elements[3],R.__data[5]=B.elements[4],R.__data[6]=B.elements[5],R.__data[7]=0,R.__data[8]=B.elements[6],R.__data[9]=B.elements[7],R.__data[10]=B.elements[8],R.__data[11]=0):(B.toArray(R.__data,N),N+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(y,v,_,b){let E=y.value,A=v+"_"+_;if(b[A]===void 0)return typeof E=="number"||typeof E=="boolean"?b[A]=E:b[A]=E.clone(),!0;{let I=b[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return b[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function p(y){let v=y.uniforms,_=0,b=16;for(let A=0,I=v.length;A<I;A++){let S=Array.isArray(v[A])?v[A]:[v[A]];for(let M=0,R=S.length;M<R;M++){let C=S[M],L=Array.isArray(C.value)?C.value:[C.value];for(let N=0,V=L.length;N<V;N++){let B=L[N],J=x(B),H=_%b,et=H%J.boundary,ot=H+et;_+=et,ot!==0&&b-ot<J.storage&&(_+=b-ot),C.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=J.storage}}}let E=_%b;return E>0&&(_+=b-E),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:g}}var Wc=class{constructor(t={}){let{canvas:e=Dp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),m=null,g=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=ze;let E=0,A=0,I=null,S=-1,M=null,R=new De,C=new De,L=null,N=new Yt(0),V=0,B=e.width,J=e.height,H=1,et=null,ot=null,ut=new De(0,0,B,J),gt=new De(0,0,B,J),zt=!1,Wt=new xs,Tt=!1,Y=!1,G=new fe,st=new U,It=new De,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function Re(){return I===null?H:1}let D=i;function Jt(T,F){return e.getContext(T,F)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",rt,!1),D===null){let F="webgl2";if(D=Jt(F,T),D===null)throw Jt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let kt,Lt,bt,ie,wt,qt,Ce,_e,P,w,z,$,tt,Z,_t,nt,dt,xt,K,Q,vt,pt,at,Mt;function k(){kt=new _y(D),kt.init(),pt=new K_(D,kt),Lt=new fy(D,kt,t,pt),bt=new $_(D,kt),Lt.reversedDepthBuffer&&f&&bt.buffers.depth.setReversed(!0),ie=new My(D),wt=new U_,qt=new Z_(D,kt,bt,wt,Lt,pt,ie),Ce=new py(_),_e=new yy(_),P=new R0(D),at=new hy(D,P),w=new vy(D,P,ie,at),z=new wy(D,w,P,ie),K=new Sy(D,Lt,qt),nt=new dy(wt),$=new k_(_,Ce,_e,kt,Lt,at,nt),tt=new tv(_,wt),Z=new F_,_t=new G_(kt),xt=new cy(_,Ce,_e,bt,z,d,l),dt=new X_(_,z,Lt),Mt=new ev(D,ie,Lt,bt),Q=new uy(D,kt,ie),vt=new by(D,kt,ie),ie.programs=$.programs,_.capabilities=Lt,_.extensions=kt,_.properties=wt,_.renderLists=Z,_.shadowMap=dt,_.state=bt,_.info=ie}k();let it=new rf(_,D);this.xr=it,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=kt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=kt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(B,J,!1))},this.getSize=function(T){return T.set(B,J)},this.setSize=function(T,F,q=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=T,J=F,e.width=Math.floor(T*H),e.height=Math.floor(F*H),q===!0&&(e.style.width=T+"px",e.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(B*H,J*H).floor()},this.setDrawingBufferSize=function(T,F,q){B=T,J=F,H=q,e.width=Math.floor(T*q),e.height=Math.floor(F*q),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(ut)},this.setViewport=function(T,F,q,X){T.isVector4?ut.set(T.x,T.y,T.z,T.w):ut.set(T,F,q,X),bt.viewport(R.copy(ut).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(gt)},this.setScissor=function(T,F,q,X){T.isVector4?gt.set(T.x,T.y,T.z,T.w):gt.set(T,F,q,X),bt.scissor(C.copy(gt).multiplyScalar(H).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(T){bt.setScissorTest(zt=T)},this.setOpaqueSort=function(T){et=T},this.setTransparentSort=function(T){ot=T},this.getClearColor=function(T){return T.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,q=!0){let X=0;if(T){let O=!1;if(I!==null){let lt=I.texture.format;O=lt===uc||lt===hc||lt===cc}if(O){let lt=I.texture.type,mt=lt===cn||lt===Ms||lt===ro||lt===ao||lt===oc||lt===ac,Ct=xt.getClearColor(),Et=xt.getClearAlpha(),Ht=Ct.r,Vt=Ct.g,Nt=Ct.b;mt?(p[0]=Ht,p[1]=Vt,p[2]=Nt,p[3]=Et,D.clearBufferuiv(D.COLOR,0,p)):(x[0]=Ht,x[1]=Vt,x[2]=Nt,x[3]=Et,D.clearBufferiv(D.COLOR,0,x))}else X|=D.COLOR_BUFFER_BIT}F&&(X|=D.DEPTH_BUFFER_BIT),q&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),xt.dispose(),Z.dispose(),_t.dispose(),wt.dispose(),Ce.dispose(),_e.dispose(),z.dispose(),at.dispose(),Mt.dispose(),$.dispose(),it.dispose(),it.removeEventListener("sessionstart",bi),it.removeEventListener("sessionend",Rr),Ns.stop()};function ht(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let T=ie.autoReset,F=dt.enabled,q=dt.autoUpdate,X=dt.needsUpdate,O=dt.type;k(),ie.autoReset=T,dt.enabled=F,dt.autoUpdate=q,dt.needsUpdate=X,dt.type=O}function rt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function j(T){let F=T.target;F.removeEventListener("dispose",j),At(F)}function At(T){Xt(T),wt.remove(T)}function Xt(T){let F=wt.get(T).programs;F!==void 0&&(F.forEach(function(q){$.releaseProgram(q)}),T.isShaderMaterial&&$.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,q,X,O,lt){F===null&&(F=St);let mt=O.isMesh&&O.matrixWorld.determinant()<0,Ct=kg(T,F,q,X,O);bt.setMaterial(X,mt);let Et=q.index,Ht=1;if(X.wireframe===!0){if(Et=w.getWireframeAttribute(q),Et===void 0)return;Ht=2}let Vt=q.drawRange,Nt=q.attributes.position,Qt=Vt.start*Ht,xe=(Vt.start+Vt.count)*Ht;lt!==null&&(Qt=Math.max(Qt,lt.start*Ht),xe=Math.min(xe,(lt.start+lt.count)*Ht)),Et!==null?(Qt=Math.max(Qt,0),xe=Math.min(xe,Et.count)):Nt!=null&&(Qt=Math.max(Qt,0),xe=Math.min(xe,Nt.count));let ke=xe-Qt;if(ke<0||ke===1/0)return;at.setup(O,X,Ct,q,Et);let we,ve=Q;if(Et!==null&&(we=P.get(Et),ve=vt,ve.setIndex(we)),O.isMesh)X.wireframe===!0?(bt.setLineWidth(X.wireframeLinewidth*Re()),ve.setMode(D.LINES)):ve.setMode(D.TRIANGLES);else if(O.isLine){let Ot=X.linewidth;Ot===void 0&&(Ot=1),bt.setLineWidth(Ot*Re()),O.isLineSegments?ve.setMode(D.LINES):O.isLineLoop?ve.setMode(D.LINE_LOOP):ve.setMode(D.LINE_STRIP)}else O.isPoints?ve.setMode(D.POINTS):O.isSprite&&ve.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))ve.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ot=O._multiDrawStarts,Ie=O._multiDrawCounts,ue=O._multiDrawCount,Ii=Et?P.get(Et).bytesPerElement:1,Cr=wt.get(X).currentProgram.getUniforms();for(let Li=0;Li<ue;Li++)Cr.setValue(D,"_gl_DrawID",Li),ve.render(Ot[Li]/Ii,Ie[Li])}else if(O.isInstancedMesh)ve.renderInstances(Qt,ke,O.count);else if(q.isInstancedBufferGeometry){let Ot=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ie=Math.min(q.instanceCount,Ot);ve.renderInstances(Qt,ke,Ie)}else ve.render(Qt,ke)};function me(T,F,q){T.transparent===!0&&T.side===he&&T.forceSinglePass===!1?(T.side=yi,T.needsUpdate=!0,Xa(T,F,q),T.side=Ei,T.needsUpdate=!0,Xa(T,F,q),T.side=he):Xa(T,F,q)}this.compile=function(T,F,q=null){q===null&&(q=T),g=_t.get(q),g.init(F),v.push(g),q.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(g.pushLight(O),O.castShadow&&g.pushShadow(O))}),T!==q&&T.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(g.pushLight(O),O.castShadow&&g.pushShadow(O))}),g.setupLights();let X=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let lt=O.material;if(lt)if(Array.isArray(lt))for(let mt=0;mt<lt.length;mt++){let Ct=lt[mt];me(Ct,q,O),X.add(Ct)}else me(lt,q,O),X.add(lt)}),g=v.pop(),X},this.compileAsync=function(T,F,q=null){let X=this.compile(T,F,q);return new Promise(O=>{function lt(){if(X.forEach(function(mt){wt.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){O(T);return}setTimeout(lt,10)}kt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let le=null;function Qi(T){le&&le(T)}function bi(){Ns.stop()}function Rr(){Ns.start()}let Ns=new am;Ns.setAnimationLoop(Qi),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(T){le=T,it.setAnimationLoop(T),T===null?Ns.stop():Ns.start()},it.addEventListener("sessionstart",bi),it.addEventListener("sessionend",Rr),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,F,I),g=_t.get(T,v.length),g.init(F),v.push(g),G.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Wt.setFromProjectionMatrix(G,on,F.reversedDepth),Y=this.localClippingEnabled,Tt=nt.init(this.clippingPlanes,Y),m=Z.get(T,y.length),m.init(),y.push(m),it.enabled===!0&&it.isPresenting===!0){let lt=_.xr.getDepthSensingMesh();lt!==null&&Bh(lt,F,-1/0,_.sortObjects)}Bh(T,F,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(et,ot),Ft=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ft&&xt.addToRenderList(m,T),this.info.render.frame++,Tt===!0&&nt.beginShadows();let q=g.state.shadowsArray;dt.render(q,T,F),Tt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,O=m.transmissive;if(g.setupLights(),F.isArrayCamera){let lt=F.cameras;if(O.length>0)for(let mt=0,Ct=lt.length;mt<Ct;mt++){let Et=lt[mt];Yf(X,O,T,Et)}Ft&&xt.render(T);for(let mt=0,Ct=lt.length;mt<Ct;mt++){let Et=lt[mt];Xf(m,T,Et,Et.viewport)}}else O.length>0&&Yf(X,O,T,F),Ft&&xt.render(T),Xf(m,T,F);I!==null&&A===0&&(qt.updateMultisampleRenderTarget(I),qt.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(_,T,F),at.resetDefaultState(),S=-1,M=null,v.pop(),v.length>0?(g=v[v.length-1],Tt===!0&&nt.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Bh(T,F,q,X){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Wt.intersectsSprite(T)){X&&It.setFromMatrixPosition(T.matrixWorld).applyMatrix4(G);let mt=z.update(T),Ct=T.material;Ct.visible&&m.push(T,mt,Ct,q,It.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Wt.intersectsObject(T))){let mt=z.update(T),Ct=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),It.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),It.copy(mt.boundingSphere.center)),It.applyMatrix4(T.matrixWorld).applyMatrix4(G)),Array.isArray(Ct)){let Et=mt.groups;for(let Ht=0,Vt=Et.length;Ht<Vt;Ht++){let Nt=Et[Ht],Qt=Ct[Nt.materialIndex];Qt&&Qt.visible&&m.push(T,mt,Qt,q,It.z,Nt)}}else Ct.visible&&m.push(T,mt,Ct,q,It.z,null)}}let lt=T.children;for(let mt=0,Ct=lt.length;mt<Ct;mt++)Bh(lt[mt],F,q,X)}function Xf(T,F,q,X){let O=T.opaque,lt=T.transmissive,mt=T.transparent;g.setupLightsView(q),Tt===!0&&nt.setGlobalState(_.clippingPlanes,q),X&&bt.viewport(R.copy(X)),O.length>0&&qa(O,F,q),lt.length>0&&qa(lt,F,q),mt.length>0&&qa(mt,F,q),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Yf(T,F,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[X.id]===void 0&&(g.state.transmissionRenderTarget[X.id]=new vn(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?oo:cn,minFilter:bs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));let lt=g.state.transmissionRenderTarget[X.id],mt=X.viewport||R;lt.setSize(mt.z*_.transmissionResolutionScale,mt.w*_.transmissionResolutionScale);let Ct=_.getRenderTarget(),Et=_.getActiveCubeFace(),Ht=_.getActiveMipmapLevel();_.setRenderTarget(lt),_.getClearColor(N),V=_.getClearAlpha(),V<1&&_.setClearColor(16777215,.5),_.clear(),Ft&&xt.render(q);let Vt=_.toneMapping;_.toneMapping=qn;let Nt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),g.setupLightsView(X),Tt===!0&&nt.setGlobalState(_.clippingPlanes,X),qa(T,q,X),qt.updateMultisampleRenderTarget(lt),qt.updateRenderTargetMipmap(lt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let xe=0,ke=F.length;xe<ke;xe++){let we=F[xe],ve=we.object,Ot=we.geometry,Ie=we.material,ue=we.group;if(Ie.side===he&&ve.layers.test(X.layers)){let Ii=Ie.side;Ie.side=yi,Ie.needsUpdate=!0,$f(ve,q,X,Ot,Ie,ue),Ie.side=Ii,Ie.needsUpdate=!0,Qt=!0}}Qt===!0&&(qt.updateMultisampleRenderTarget(lt),qt.updateRenderTargetMipmap(lt))}_.setRenderTarget(Ct,Et,Ht),_.setClearColor(N,V),Nt!==void 0&&(X.viewport=Nt),_.toneMapping=Vt}function qa(T,F,q){let X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,lt=T.length;O<lt;O++){let mt=T[O],Ct=mt.object,Et=mt.geometry,Ht=mt.group,Vt=mt.material;Vt.allowOverride===!0&&X!==null&&(Vt=X),Ct.layers.test(q.layers)&&$f(Ct,F,q,Et,Vt,Ht)}}function $f(T,F,q,X,O,lt){T.onBeforeRender(_,F,q,X,O,lt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(_,F,q,X,T,lt),O.transparent===!0&&O.side===he&&O.forceSinglePass===!1?(O.side=yi,O.needsUpdate=!0,_.renderBufferDirect(q,F,X,O,T,lt),O.side=Ei,O.needsUpdate=!0,_.renderBufferDirect(q,F,X,O,T,lt),O.side=he):_.renderBufferDirect(q,F,X,O,T,lt),T.onAfterRender(_,F,q,X,O,lt)}function Xa(T,F,q){F.isScene!==!0&&(F=St);let X=wt.get(T),O=g.state.lights,lt=g.state.shadowsArray,mt=O.state.version,Ct=$.getParameters(T,O.state,lt,F,q),Et=$.getProgramCacheKey(Ct),Ht=X.programs;X.environment=T.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(T.isMeshStandardMaterial?_e:Ce).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ht===void 0&&(T.addEventListener("dispose",j),Ht=new Map,X.programs=Ht);let Vt=Ht.get(Et);if(Vt!==void 0){if(X.currentProgram===Vt&&X.lightsStateVersion===mt)return Kf(T,Ct),Vt}else Ct.uniforms=$.getUniforms(T),T.onBeforeCompile(Ct,_),Vt=$.acquireProgram(Ct,Et),Ht.set(Et,Vt),X.uniforms=Ct.uniforms;let Nt=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=nt.uniform),Kf(T,Ct),X.needsLights=Ng(T),X.lightsStateVersion=mt,X.needsLights&&(Nt.ambientLightColor.value=O.state.ambient,Nt.lightProbe.value=O.state.probe,Nt.directionalLights.value=O.state.directional,Nt.directionalLightShadows.value=O.state.directionalShadow,Nt.spotLights.value=O.state.spot,Nt.spotLightShadows.value=O.state.spotShadow,Nt.rectAreaLights.value=O.state.rectArea,Nt.ltc_1.value=O.state.rectAreaLTC1,Nt.ltc_2.value=O.state.rectAreaLTC2,Nt.pointLights.value=O.state.point,Nt.pointLightShadows.value=O.state.pointShadow,Nt.hemisphereLights.value=O.state.hemi,Nt.directionalShadowMap.value=O.state.directionalShadowMap,Nt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Nt.spotShadowMap.value=O.state.spotShadowMap,Nt.spotLightMatrix.value=O.state.spotLightMatrix,Nt.spotLightMap.value=O.state.spotLightMap,Nt.pointShadowMap.value=O.state.pointShadowMap,Nt.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Vt,X.uniformsList=null,Vt}function Zf(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=uo.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Kf(T,F){let q=wt.get(T);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function kg(T,F,q,X,O){F.isScene!==!0&&(F=St),qt.resetTextureUnits();let lt=F.fog,mt=X.isMeshStandardMaterial?F.environment:null,Ct=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Zs,Et=(X.isMeshStandardMaterial?_e:Ce).get(X.envMap||mt),Ht=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Vt=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Nt=!!q.morphAttributes.position,Qt=!!q.morphAttributes.normal,xe=!!q.morphAttributes.color,ke=qn;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ke=_.toneMapping);let we=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ve=we!==void 0?we.length:0,Ot=wt.get(X),Ie=g.state.lights;if(Tt===!0&&(Y===!0||T!==M)){let xi=T===M&&X.id===S;nt.setState(X,T,xi)}let ue=!1;X.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Ie.state.version||Ot.outputColorSpace!==Ct||O.isBatchedMesh&&Ot.batching===!1||!O.isBatchedMesh&&Ot.batching===!0||O.isBatchedMesh&&Ot.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ot.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ot.instancing===!1||!O.isInstancedMesh&&Ot.instancing===!0||O.isSkinnedMesh&&Ot.skinning===!1||!O.isSkinnedMesh&&Ot.skinning===!0||O.isInstancedMesh&&Ot.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ot.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ot.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ot.instancingMorph===!1&&O.morphTexture!==null||Ot.envMap!==Et||X.fog===!0&&Ot.fog!==lt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==nt.numPlanes||Ot.numIntersection!==nt.numIntersection)||Ot.vertexAlphas!==Ht||Ot.vertexTangents!==Vt||Ot.morphTargets!==Nt||Ot.morphNormals!==Qt||Ot.morphColors!==xe||Ot.toneMapping!==ke||Ot.morphTargetsCount!==ve)&&(ue=!0):(ue=!0,Ot.__version=X.version);let Ii=Ot.currentProgram;ue===!0&&(Ii=Xa(X,F,O));let Cr=!1,Li=!1,Co=!1,Le=Ii.getUniforms(),Gi=Ot.uniforms;if(bt.useProgram(Ii.program)&&(Cr=!0,Li=!0,Co=!0),X.id!==S&&(S=X.id,Li=!0),Cr||M!==T){bt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Le.setValue(D,"projectionMatrix",T.projectionMatrix),Le.setValue(D,"viewMatrix",T.matrixWorldInverse);let Mi=Le.map.cameraPosition;Mi!==void 0&&Mi.setValue(D,st.setFromMatrixPosition(T.matrixWorld)),Lt.logarithmicDepthBuffer&&Le.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Le.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Li=!0,Co=!0)}if(O.isSkinnedMesh){Le.setOptional(D,O,"bindMatrix"),Le.setOptional(D,O,"bindMatrixInverse");let xi=O.skeleton;xi&&(xi.boneTexture===null&&xi.computeBoneTexture(),Le.setValue(D,"boneTexture",xi.boneTexture,qt))}O.isBatchedMesh&&(Le.setOptional(D,O,"batchingTexture"),Le.setValue(D,"batchingTexture",O._matricesTexture,qt),Le.setOptional(D,O,"batchingIdTexture"),Le.setValue(D,"batchingIdTexture",O._indirectTexture,qt),Le.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&Le.setValue(D,"batchingColorTexture",O._colorsTexture,qt));let Wi=q.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&K.update(O,q,Ii),(Li||Ot.receiveShadow!==O.receiveShadow)&&(Ot.receiveShadow=O.receiveShadow,Le.setValue(D,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Gi.envMap.value=Et,Gi.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Gi.envMapIntensity.value=F.environmentIntensity),Li&&(Le.setValue(D,"toneMappingExposure",_.toneMappingExposure),Ot.needsLights&&Ug(Gi,Co),lt&&X.fog===!0&&tt.refreshFogUniforms(Gi,lt),tt.refreshMaterialUniforms(Gi,X,H,J,g.state.transmissionRenderTarget[T.id]),uo.upload(D,Zf(Ot),Gi,qt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(uo.upload(D,Zf(Ot),Gi,qt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Le.setValue(D,"center",O.center),Le.setValue(D,"modelViewMatrix",O.modelViewMatrix),Le.setValue(D,"normalMatrix",O.normalMatrix),Le.setValue(D,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let xi=X.uniformsGroups;for(let Mi=0,Oh=xi.length;Mi<Oh;Mi++){let Fs=xi[Mi];Mt.update(Fs,Ii),Mt.bind(Fs,Ii)}}return Ii}function Ug(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Ng(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,F,q){let X=wt.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),wt.get(T.texture).__webglTexture=F,wt.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let q=wt.get(T);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0};let Fg=D.createFramebuffer();this.setRenderTarget=function(T,F=0,q=0){I=T,E=F,A=q;let X=!0,O=null,lt=!1,mt=!1;if(T){let Et=wt.get(T);if(Et.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Et.__webglFramebuffer===void 0)qt.setupRenderTarget(T);else if(Et.__hasExternalTextures)qt.rebindTextures(T,wt.get(T.texture).__webglTexture,wt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Nt=T.depthTexture;if(Et.__boundDepthTexture!==Nt){if(Nt!==null&&wt.has(Nt)&&(T.width!==Nt.image.width||T.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(T)}}let Ht=T.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(mt=!0);let Vt=wt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Vt[F])?O=Vt[F][q]:O=Vt[F],lt=!0):T.samples>0&&qt.useMultisampledRTT(T)===!1?O=wt.get(T).__webglMultisampledFramebuffer:Array.isArray(Vt)?O=Vt[q]:O=Vt,R.copy(T.viewport),C.copy(T.scissor),L=T.scissorTest}else R.copy(ut).multiplyScalar(H).floor(),C.copy(gt).multiplyScalar(H).floor(),L=zt;if(q!==0&&(O=Fg),bt.bindFramebuffer(D.FRAMEBUFFER,O)&&X&&bt.drawBuffers(T,O),bt.viewport(R),bt.scissor(C),bt.setScissorTest(L),lt){let Et=wt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Et.__webglTexture,q)}else if(mt){let Et=F;for(let Ht=0;Ht<T.textures.length;Ht++){let Vt=wt.get(T.textures[Ht]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ht,Vt.__webglTexture,q,Et)}}else if(T!==null&&q!==0){let Et=wt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Et.__webglTexture,q)}S=-1},this.readRenderTargetPixels=function(T,F,q,X,O,lt,mt,Ct=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et){bt.bindFramebuffer(D.FRAMEBUFFER,Et);try{let Ht=T.textures[Ct],Vt=Ht.format,Nt=Ht.type;if(!Lt.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Lt.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-X&&q>=0&&q<=T.height-O&&(T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ct),D.readPixels(F,q,X,O,pt.convert(Vt),pt.convert(Nt),lt))}finally{let Ht=I!==null?wt.get(I).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(T,F,q,X,O,lt,mt,Ct=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&mt!==void 0&&(Et=Et[mt]),Et)if(F>=0&&F<=T.width-X&&q>=0&&q<=T.height-O){bt.bindFramebuffer(D.FRAMEBUFFER,Et);let Ht=T.textures[Ct],Vt=Ht.format,Nt=Ht.type;if(!Lt.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Lt.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Qt),D.bufferData(D.PIXEL_PACK_BUFFER,lt.byteLength,D.STREAM_READ),T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ct),D.readPixels(F,q,X,O,pt.convert(Vt),pt.convert(Nt),0);let xe=I!==null?wt.get(I).__webglFramebuffer:null;bt.bindFramebuffer(D.FRAMEBUFFER,xe);let ke=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await kp(D,ke,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Qt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,lt),D.deleteBuffer(Qt),D.deleteSync(ke),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,q=0){let X=Math.pow(2,-q),O=Math.floor(T.image.width*X),lt=Math.floor(T.image.height*X),mt=F!==null?F.x:0,Ct=F!==null?F.y:0;qt.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,mt,Ct,O,lt),bt.unbindTexture()};let Bg=D.createFramebuffer(),Og=D.createFramebuffer();this.copyTextureToTexture=function(T,F,q=null,X=null,O=0,lt=null){lt===null&&(O!==0?(Qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=O,O=0):lt=0);let mt,Ct,Et,Ht,Vt,Nt,Qt,xe,ke,we=T.isCompressedTexture?T.mipmaps[lt]:T.image;if(q!==null)mt=q.max.x-q.min.x,Ct=q.max.y-q.min.y,Et=q.isBox3?q.max.z-q.min.z:1,Ht=q.min.x,Vt=q.min.y,Nt=q.isBox3?q.min.z:0;else{let Wi=Math.pow(2,-O);mt=Math.floor(we.width*Wi),Ct=Math.floor(we.height*Wi),T.isDataArrayTexture?Et=we.depth:T.isData3DTexture?Et=Math.floor(we.depth*Wi):Et=1,Ht=0,Vt=0,Nt=0}X!==null?(Qt=X.x,xe=X.y,ke=X.z):(Qt=0,xe=0,ke=0);let ve=pt.convert(F.format),Ot=pt.convert(F.type),Ie;F.isData3DTexture?(qt.setTexture3D(F,0),Ie=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(qt.setTexture2DArray(F,0),Ie=D.TEXTURE_2D_ARRAY):(qt.setTexture2D(F,0),Ie=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let ue=D.getParameter(D.UNPACK_ROW_LENGTH),Ii=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Cr=D.getParameter(D.UNPACK_SKIP_PIXELS),Li=D.getParameter(D.UNPACK_SKIP_ROWS),Co=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,we.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,we.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ht),D.pixelStorei(D.UNPACK_SKIP_ROWS,Vt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Nt);let Le=T.isDataArrayTexture||T.isData3DTexture,Gi=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Wi=wt.get(T),xi=wt.get(F),Mi=wt.get(Wi.__renderTarget),Oh=wt.get(xi.__renderTarget);bt.bindFramebuffer(D.READ_FRAMEBUFFER,Mi.__webglFramebuffer),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Oh.__webglFramebuffer);for(let Fs=0;Fs<Et;Fs++)Le&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wt.get(T).__webglTexture,O,Nt+Fs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,wt.get(F).__webglTexture,lt,ke+Fs)),D.blitFramebuffer(Ht,Vt,mt,Ct,Qt,xe,mt,Ct,D.DEPTH_BUFFER_BIT,D.NEAREST);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(O!==0||T.isRenderTargetTexture||wt.has(T)){let Wi=wt.get(T),xi=wt.get(F);bt.bindFramebuffer(D.READ_FRAMEBUFFER,Bg),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Og);for(let Mi=0;Mi<Et;Mi++)Le?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Wi.__webglTexture,O,Nt+Mi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Wi.__webglTexture,O),Gi?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,xi.__webglTexture,lt,ke+Mi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,xi.__webglTexture,lt),O!==0?D.blitFramebuffer(Ht,Vt,mt,Ct,Qt,xe,mt,Ct,D.COLOR_BUFFER_BIT,D.NEAREST):Gi?D.copyTexSubImage3D(Ie,lt,Qt,xe,ke+Mi,Ht,Vt,mt,Ct):D.copyTexSubImage2D(Ie,lt,Qt,xe,Ht,Vt,mt,Ct);bt.bindFramebuffer(D.READ_FRAMEBUFFER,null),bt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Gi?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ie,lt,Qt,xe,ke,mt,Ct,Et,ve,Ot,we.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Ie,lt,Qt,xe,ke,mt,Ct,Et,ve,we.data):D.texSubImage3D(Ie,lt,Qt,xe,ke,mt,Ct,Et,ve,Ot,we):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,lt,Qt,xe,mt,Ct,ve,Ot,we.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,lt,Qt,xe,we.width,we.height,ve,we.data):D.texSubImage2D(D.TEXTURE_2D,lt,Qt,xe,mt,Ct,ve,Ot,we);D.pixelStorei(D.UNPACK_ROW_LENGTH,ue),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ii),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Cr),D.pixelStorei(D.UNPACK_SKIP_ROWS,Li),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Co),lt===0&&F.generateMipmaps&&D.generateMipmap(Ie),bt.unbindTexture()},this.initRenderTarget=function(T){wt.get(T).__webglFramebuffer===void 0&&qt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?qt.setTextureCube(T,0):T.isData3DTexture?qt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?qt.setTexture2DArray(T,0):qt.setTexture2D(T,0),bt.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,bt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return on}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var af=new Map;function Xc(n){return Array.isArray(n)?n:(af.has(n)||af.set(n,new Yt(n).toArray()),af.get(n))}function jt(n,t,e){return n=Xc(n),t=Xc(t),[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e]}var lf=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],iv=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],ga=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],fm=n=>ga(n,1/(Math.hypot(...n)||1)),dm=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],nv=[0,0],sv=[1,0],rv=[1,1],ov=[0,1],zi=n=>Math.abs(1-n%8*.25),$t=class{constructor(){this.p=[],this.c=[],this.tex=null}vertex(t,e,i){if(i){for(this.tex||(this.tex=[]);this.tex.length<this.p.length/3*2;)this.tex.push(0,0);this.tex.push(...i)}this.p.push(...t),this.c.push(...Xc(e))}tri(t,e,i,s){let r=Xc(s);this.p.push(...t,...e,...i),this.c.push(...r,...r,...r)}quad(t,e,i,s,r){this.tri(t,e,i,r),this.tri(i,s,t,r)}panel(t,e,i,s,r="#ffffff",o=nv,a=sv,l=rv,c=ov){this.vertex(t,r,o),this.vertex(e,r,a),this.vertex(i,r,l),this.vertex(i,r,l),this.vertex(s,r,c),this.vertex(t,r,o)}finish(t,e,i,s,r,o,a=0,l=1){let c=t==="paint"||t==="timber"?.51:.01,u=t==="timber"||t==="concrete"?.01:.51,h=u+.48*a,f=u+.48*l;this.panel(e,i,s,r,o,[c,h],[c+.48,h],[c+.48,f],[c,f])}band(t,e,i,s,r){this.panel(t,e,i,s,r,[.304,.04],[.99,.04],[.99,.19],[.304,.19])}box(t,e,i,s,r,o,a,l=0){let c=Math.cos(l),u=Math.sin(l),h=(A,I,S)=>[t+(c*A*s+u*S*o)*.5,e+I*r*.5,i+(c*S*o-u*A*s)*.5],f=h(-1,-1,1),d=h(1,-1,1),p=h(1,1,1),x=h(-1,1,1),m=h(-1,-1,-1),g=h(1,-1,-1),y=h(1,1,-1),v=h(-1,1,-1),_=typeof a=="object"&&a.top,b=_?a.front:a,E=_?a.side:a;this.quad(f,d,p,x,b),this.quad(g,m,v,y,b),this.quad(d,g,y,p,E),this.quad(m,f,x,v,E),this.quad(x,p,y,v,_?a.top:a),this.quad(m,g,d,f,E)}rings(t,e,i=12,s=Math.PI/i){let r;for(let o=0;o<t.length;o++){let[a,l,c=l,u=0,h=0]=t[o],f=[];for(let d=0;d<i;d++){let p=d*2*Math.PI/i+s;f.push([u+l*Math.sin(p),a,h+c*Math.cos(p)])}if(r)for(let d=0;d<i;d++){let p=(d+1)%i,x=typeof e=="function"?e(o-1,d):e;x&&this.quad(r[d],r[p],f[p],f[d],x)}if(o===0||o===t.length-1)for(let d=2;d<i;d++){let p=typeof e=="function"?e(o===0?0:o-1,d):e;p&&this.tri(f[0],f[o?d-1:d],f[o?d:d-1],p)}r=f}}ball(t,e,i,s,r,o,a,l=10,c=6){let u=[];for(let h=0;h<=c;h++){let f=(h/c-.5)*Math.PI;u.push([e+r*Math.sin(f),s*Math.cos(f),o*Math.cos(f),t,i])}this.rings(u,a,l)}pipe(t,e,i,s,r=6,o=i){let a=fm(iv(e,t)),l=fm(dm(a,Math.abs(a[2])>.92?[1,0,0]:[0,0,1])),c=dm(l,a),u,h;for(let f=0;f<=r;f++){let d=f*Math.PI*2/r,p=lf(ga(l,Math.cos(d)),ga(c,Math.sin(d))),x=lf(t,ga(p,i)),m=lf(e,ga(p,o)),g=typeof s=="function"?s(f,p):s;f&&(this.quad(u,x,m,h,g),this.tri(t,x,u,g),this.tri(e,h,m,g)),u=x,h=m}}geometry(t=!1){let e=new Ai;if(e.setAttribute("position",new ai(this.p,3)),e.setAttribute("color",new ai(this.c,3)),this.tex){for(;this.tex.length<this.p.length/3*2;)this.tex.push(0,0);e.setAttribute("uv",new ai(this.tex,2))}if(t){e.computeVertexNormals();let i=new Map,s=e.attributes.normal,r=s.array.slice();for(let o=0;o<this.p.length;o+=3){let a=this.p.slice(o,o+3).map(l=>Math.round(l*1e5)).join(",");i.has(a)||i.set(a,[]),i.get(a).push(o)}for(let o of i.values())for(let a of o){let l=0,c=0,u=0;for(let f of o)r[a]*r[f]+r[a+1]*r[f+1]+r[a+2]*r[f+2]<.48||(l+=r[f],c+=r[f+1],u+=r[f+2]);let h=Math.sqrt(l*l+c*c+u*u)||1;s.setXYZ(a/3,l/h,c/h,u/h)}}return e.computeBoundingSphere(),e}mesh(t,e){let i=new be(this.geometry(!t.isMeshBasicMaterial),t);return e&&e.add(i),i}};function _i(n,t=0,e=0,i=0){let s=new ii;return n.add(s),s.position.set(t,e,i),s}function qe(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new ta(i);return s.colorSpace=ze,s}function Je(n,t,e){n.beginPath();for(let i=0;i<e.length;i+=2)n.lineTo(e[i],e[i+1]);n.closePath(),n.fillStyle=t,n.fill()}var Ss=new U,av=(n,t)=>t,po=class{constructor(t){this.root=t?_i(t):new ii,this.mount={side:new U,up:new U,back:new U,work:new U,axes:new fe},this.slope=_i(this.root),this.roll=_i(this.slope),this.center=_i(this.roll,0,.84),this.spin=_i(this.center),this.frame=_i(this.spin,0,-.84),this.deck=_i(this.frame),this.rig=_i(this.frame),this.body=_i(this.rig),this.head=_i(this.body,0,.556,.02),this.head.scale.set(.82,.86,.84),this.limbs=[-1,1].map(e=>({s:e,hip:new U,knee:new U,ankle:new U,boot:_i(this.rig),shoulder:new U,elbow:new U,wrist:new U})),this.slide=this.tilt=this.lean=this.rise=0}onTrack(t){let{side:e,up:i,back:s,work:r,axes:o}=this.mount,{lo:a,t:l}=Pr(t.rail,t.grind.distance),c=t.rail.path[a],u=t.rail.path[a+1];e.fromArray(c.side).lerp(r.fromArray(u.side),l).normalize(),i.fromArray(c.up).lerp(r.fromArray(u.up),l),s.crossVectors(e,i).normalize(),i.crossVectors(s,e),this.root.quaternion.setFromRotationMatrix(o.makeBasis(e,i,s)),this.root.position.set(t.x,t.course.slope(t.s)+t.h,-t.s).addScaledVector(i,.056)}update(t,e){let i=e>=2?av:Zt,s=t.course,r=t.air,o=t.grind,a=t.pipe,l=Math.atan((s.center(t.s+1)-s.center(t.s-1))/2),c=t.ramp?s.objects[t.ramp.id]:null,u=(s.slope(t.s+1)-s.slope(t.s-1))*.5,h=0;c&&(h=c.height*(1.75+1.5*(t.s-c.s)/c.len)/c.len),t.rail&&!a&&!t.rail.stunt&&(h=(en(t.rail,t.s+.16)-en(t.rail,t.s-.16))/.32);let f=t.rail?.bridge?o.pitch:a?Math.atan(u)+(r?Math.cos(a.angle)*W(t.vh*.013,-.1,.39):0):r?W(t.vh*.023,-.24,.32):Math.atan(u+h);this.slide=i(this.slide,t.rail?1:0,19,e),this.rise=i(this.rise,r?1:0,14,e),this.tilt=i(this.tilt,f,18,e);let d=(s.bank(t.x+.1,t.s)-s.bank(t.x-.1,t.s))*5;this.lean=a?a.angle-.045*t.turn*Math.cos(a.angle):i(this.lean,r?t.turn*.09:Math.atan(d)-t.turn*.215,11,e);let p=Math.sin(t.time*5.3),x=Math.abs(t.turn),m=(1-this.rise)*(1-this.slide),g=t.turn*m,y=o?.yaw?W(o.yaw,-.68,.68):0,v=cd(r||o),_=v?.id,b=v?.weight||0,E=v?.theta||0,A=_&&_!=="barrel"?b:0,I=(r?.gripPose||o?.gripPose||0)*(1-A),S=o?.press||(r?.entryPress||0)*Math.exp(-13*(r?.t||0)),M=a?a.crouch:t.ramp?.pop?.32:0,R=r?Math.max(0,1-(r.t-r.kickTime)*2.8):0,C=_==="hand"||_==="super"||_==="rocket",L=Number.isFinite(t.squat)?t.squat:0,N=W(.13+t.tuck*.41+x*.21+.42*this.rise+.37*I+.63*L+M+Math.abs(S)*.22+R*.18-(C?.49:.11)*b,0,1),V=r?.edge||0,B=this.slide,J=(a?1.78-t.turn*1.29:2.01-t.turn*.97)+.085*Math.sin(t.time*1.6)+t.brake*.78,H=a?.angle||0;if(this.root.position.set(s.center(t.s)+t.x-.066*Math.sin(H),s.slope(t.s)+t.h+.056*Math.cos(H),-t.s),t.rail?.stunt)this.onTrack(t),this.slope.rotation.x=this.roll.rotation.z=0;else{let G=-l+(o?.yaw||(r?.railYaw?r.railYaw*Math.exp(-10*r.t):0));this.root.rotation.set(0,G,0),this.slope.rotation.x=this.tilt,this.roll.rotation.z=this.lean}let et=_==="barrel"?E:_==="vortex"?E*2:0,ot=r?.spin.duration&&r?.flip.duration?Math.sin(r.flip.angle*.5)*.53:0;this.center.rotation.set((r?.flip.angle||0)+V*.38+(_==="vortex"?.82*b:0),0,I*.34*(1-B)+this.rise*.13*Math.sin((r?.t||0)*4)+et+ot,"ZXY"),this.frame.rotation.set(0,0,S*.45),this.frame.position.set(S*.26,-.84+Math.abs(Math.sin(S*.45))*.65,0),this.spin.rotation.y=ne(J,Math.PI-.08,t.rail?.loop?B*.21:B)+(r?.spin.angle||o?.spin.angle||0)+this.rise*(.35+I*.31)+V*.84+(_==="vortex"?E:0);let{rig:ut,deck:gt}=this;gt.position.set(0,0,0),gt.rotation.set(0,0,0,"YXZ"),ut.position.set(0,0,0),ut.rotation.set(0,0,0,"ZXY");let zt=0;if(_==="barrel")this.spin.rotation.y+=.42*b;else if(_==="kick")gt.position.y=-.32*b,gt.rotation.x=E*2,gt.rotation.z=.19*b,ut.position.y=.19*b;else if(_==="heli")gt.position.y=-.31*b,gt.rotation.y=E*3,ut.position.y=.21*b;else if(_==="orbit")gt.position.set(Math.sin(E)*1.17*b,(.63+.23*Math.sin(E*2))*b,Math.cos(E)*1.19*b),gt.rotation.set(E*2,E,.59*Math.sin(E),"YXZ"),ut.position.y=.17*b;else if(_==="super")ut.rotation.z=-1.49*b,ut.position.set(-1.08*b,1.11*b,0),gt.position.set(.99*b,.54*b,.1*b),gt.rotation.z=.1*b;else if(_==="hand"){let G=v.t,st=Bt(W(Math.min(G,1-G)*3.13,0,1)),It=G<.5?st*Math.PI:Oe-st*Math.PI;ut.rotation.z=It,ut.position.set(.924*Math.sin(It),.924*(1-Math.cos(It))+.25*Math.sin(It)**2,0),zt=st}else _==="rocket"?(ut.position.set(-.26*b,.21*b,0),ut.rotation.z=.15*b,gt.position.set(.59*b,.76*b,.15*b),gt.rotation.z=1.51*b):_==="vortex"&&(gt.position.y=-.26*b,gt.rotation.y=-E*2,gt.rotation.x=E*2,ut.position.y=.18*b);let Wt=.88-.31*N+.009*p,Tt=-.075-.115*N+t.turn*.046,Y=-.012-g*.079-t.brake*.09;this.body.position.set(Y,Wt,Tt),this.body.rotation.set(.24+.46*N+t.turn*.073-.28*zt,.53-.22*I-.46*zt+g*.13,-.09-g*.16+y*.18,"YXZ"),this.head.rotation.set(-.19-.34*N,.74-t.turn*.29+y*.34,.04-t.turn*.075,"YXZ"),this.body.updateMatrix();for(let G of this.limbs){let st=G.s;G.ankle.set(st*.324,.203,-.023),G.boot.position.copy(G.ankle),G.boot.quaternion.identity(),G.hip.set(Y+.138*st,Wt-.015,Tt-.061*st),G.knee.set(.292*st+Y*.44,Wt*.45+.164,.114+.168*N-.09*st);let It=r?.grip==="Melon"||r?.grip==="Stalefish",St=r?.grip==="Tail grab"||r?.grip==="Nose grab",Ft=(r?.grip==="Tail grab"||r?.grip==="Melon"?-1:1)===st?I:0,Re=.154*B+.14*this.rise;G.shoulder.set(.216*st,.377,0).applyMatrix4(this.body.matrix),G.wrist.set(ne(st*(.59+Re-t.tuck*.28)-.15*t.tuck-.105*x,(St?.8:.06)*st,Ft),ne(Wt+.017+.069*p*st+.14*t.turn*st+Re*1.93+y*st*.21+(st<0?.21*I:0)-.09*t.tuck,.08,Ft),ne(st<0?.087:.25,It?-.174:.185,Ft)),zt&&G.wrist.lerp(Ss.set(.31*st,1.672,0),zt),_==="super"&&st===1&&G.wrist.lerp(Ss.set(.6,1.78,.16),b),_==="rocket"&&st===1&&G.wrist.lerp(Ss.set(.723,1.19,.16),b),Ss.subVectors(G.wrist,G.shoulder);let D=Ss.length();Ss.normalize(),G.elbow.set(st*(.47+.27*Ft),-.61+t.tuck*.34+zt,.42*Ft-.72),G.elbow.addScaledVector(Ss,-Ss.dot(G.elbow)).normalize();let Jt=Math.sqrt(Math.max(4e-4,.342**2-(D*.5)**2));G.elbow.multiplyScalar(Jt).addScaledVector(G.shoulder,.49).addScaledVector(G.wrist,.51)}}};var xa=.073,vi=U,lv=new vi(0,1,0),Yc=new vi,hr=new vi,ur=new vi,cr=new vi,En=new vi,cv=new Ae,hv=new Ae,cf=[];for(let n of[-1,1])for(let t of[-1,1])cf.push(new vi(.9*n,.05,.108*t),new vi(.735*n,-.052,.15*t),new vi(.33*n,.076,.122*t));for(let n of[-1,1])cf.push(new vi(n*.29,.26,-.14));function pm(n,t,e,i,s,r){let{course:o,s:a}=n,l=e.add(En.set(0,xa,0).applyQuaternion(t.deck)).applyQuaternion(t.surface);l.add(En.set(o.center(a)+n.x,o.slope(a)+n.h,-a));let c=t.surface.clone().multiply(t.deck);n.air?.special&&(r.deck.localToWorld(l.set(0,xa,0)),r.deck.getWorldQuaternion(c));let u=n.pipe&&t.bank?-Math.sign(t.bank):t.side,h=n.air?.approach?.rail,f=u*((h?5.8:3.05)+1.25*t.severity)+W(s*.63,-5,5),d=(h?3.65:7.6)+2*t.severity,p=new vi(f,d,-(i*.94+(h?4:1.5))).applyQuaternion(t.surface);p.y+=4*Math.abs(Math.sin(t.bank));let x=new vi(-7.6,u*5.4,u*8.8).multiplyScalar(.72+.45*t.severity).applyQuaternion(t.surface);return{position:l,orientation:c,velocity:p,omega:x,contacts:[]}}function Xn(n,t,e,i){let s=-i;if(n.inGap?.(s))return-1/0;let r=e-n.center(s),o=n.bank(r,s);for(let a=t;a<n.objects.length;a++){let l=n.objects[a];if(l.s-s>33)break;l.type==="ramp"&&s<=l.s&&s>=l.s-l.len&&Math.abs(r-l.x)<=l.w*.5+tn&&(o=Math.max(o,ui(l,s,r)))}return o+n.slope(s)}function uv(n,t){let{position:e,orientation:i,omega:s,velocity:r}=t,{course:o,first:a}=n,l=0;for(let x of cf){En.copy(x).applyQuaternion(i),hr.addVectors(e,En);let m=Xn(o,a,hr.x,hr.z)-hr.y;m>l&&(l=m,Yc.copy(En))}if(!l)return 0;hr.addVectors(e,Yc);let{x:c,z:u}=hr,h=Xn(o,a,c-.1,u)-Xn(o,a,c+.1,u),f=Xn(o,a,c,u-.1)-Xn(o,a,c,u+.1);ur.set(Number.isFinite(h)?h:0,.2,Number.isFinite(f)?f:0).normalize(),e.addScaledVector(ur,l*ur.y);let d=-En.crossVectors(s,Yc).add(r).dot(ur);if(d<=0)return 0;En.crossVectors(Yc,ur),cr.copy(En).applyQuaternion(hv.copy(i).invert()),cr.set(cr.x*72,cr.y*3.42,cr.z*3.34).applyQuaternion(i);let p=d*(d>1.8?1.46:1)/(1+En.dot(cr));return r.addScaledVector(ur,p),s.addScaledVector(cr,p),d}function mm(n,t,e,i){let s={...t,position:t.position.clone(),orientation:t.orientation.clone(),velocity:t.velocity.clone(),omega:t.omega.clone()},{position:r,orientation:o,velocity:a,omega:l}=s;a.multiplyScalar(Math.exp(-i*.35)),a.y-=Ee*i,r.addScaledVector(a,i),l.multiplyScalar(Math.exp(-i*.26));let c=l.length();c&&o.premultiply(cv.setFromAxisAngle(En.copy(l).divideScalar(c),c*i)).normalize();let u=uv(n,s);return u>0&&(u>3&&e-(t.contacts.at(-1)?.time||0)>.17&&(s.contacts=[...t.contacts,{time:e,position:hr.clone(),power:W(u/15,.24,.88),surface:new Ae().setFromUnitVectors(lv,ur),board:!0}]),a.multiplyScalar(Math.exp(-i*1.2-Math.min(.26,u*.022))),l.multiplyScalar(Math.exp(-i*4-Math.min(.31,u*.033)))),s}function gm(n,t,e,i,s){let r=e.localToWorld(new vi(0,xa,0)),o=e.getWorldQuaternion(new Ae),a=W(r.distanceTo(n.position)*.11,.46,1.3);return r.lerp(n.position,i),r.y+=a*4*i*(1-i),o.slerp(t.orientation,s*s),{position:r,orientation:o,velocity:new vi,omega:new vi,contacts:n.contacts}}var je=U,Ne=[],ba=[];function si(n,t){return Ne.push(n),ba.push(t),Ne.length-1}var gr=[si(9,.15),si(9,.15)],Zc=[si(7,.145),si(7,.145)],go=si(6,.211),dn=si(5,.19),Kc=[si(1.9,.101),si(1.9,.101)],Ma=[si(1.1,.107),si(1.1,.107)],Yn=[si(5.7,.136),si(5.7,.136)],Hi=[si(3.2,.102),si(3.2,.102)],Jc=[si(1,.085),si(1,.085)],fr=[si(.8,.056),si(.8,.056)],_m=Ne.reduce((n,t)=>n+t,0),jc=Jc[0],$c=Ne.slice(0,jc).reduce((n,t)=>n+t,0),pf=ba.slice(0,jc);for(let n of Hi)pf[n]=.158;var xm=()=>Ne.map(()=>new je),xr=new je,xo=new je,Tn=new je,mo=new je,df=new Ae,hf=new Ae,dv=new Bi;function vm(n,t){let e=t.map(c=>new je(...c)),i=n.reduce((c,u)=>c+Ne[u],0),s=new je;n.forEach((c,u)=>s.addScaledVector(e[u],Ne[c]/i));let r=new Gt().set(0,0,0,0,0,0,0,0,0),o=e.map(c=>c.sub(s)),a=o.map(()=>new je);o.forEach(({x:c,y:u,z:h},f)=>{let d=Ne[n[f]],p=new Gt().set(u*u+h*h,-c*u,-c*h,-c*u,c*c+h*h,-u*h,-c*h,-u*h,c*c+u*u);for(let x=0;x<9;x++)r.elements[x]+=d*p.elements[x]}),r.invert();function l(c,u){u.set(0,0,0);for(let h=0;h<n.length;h++)u.addScaledVector(c[n[h]],Ne[n[h]]/i);return u}return{put(c,u,h){for(let f=0;f<n.length;f++)c[n[f]].copy(o[f]).add(s).applyQuaternion(u).add(h)},position(c,u,h){return l(c,h).sub(xr.copy(s).applyQuaternion(u))},project(c,u){l(c,Tn),mo.set(0,0,0);for(let h=0;h<n.length;h++){let f=n[h],d=a[h].copy(o[h]).applyQuaternion(u);xo.subVectors(c[f],Tn),mo.addScaledVector(xr.crossVectors(d,xo),Ne[f])}df.copy(u).conjugate(),mo.applyQuaternion(df).applyMatrix3(r).applyQuaternion(u),hf.set(mo.x*.5,mo.y*.5,mo.z*.5,1).normalize(),u.premultiply(hf).normalize();for(let h=0;h<n.length;h++)c[n[h]].copy(a[h]).applyQuaternion(hf).add(Tn)}}}var Qc=vm([...gr,...Zc,go],[[-.149,-.015,0],[.149,-.015,0],[-.216,.377,0],[.216,.377,0],[0,.197,0]]),Sa=vm([...Hi,...Jc,...fr],[[-.324,.203,-.023],[.324,.203,-.023],[-.842,.123,0],[.842,.123,0],[0,.064,-.14],[0,.064,.14]]),mf=[],An=[],dr=[];function pe(n,t,e,i=e,s=mf){s.push({a:n,b:t,lo:e,hi:i,share:Ne[t]/(Ne[n]+Ne[t])})}for(let n=0;n<2;n++){let t=gr[n],e=Zc[n],i=Yn[n],s=Hi[n],r=Kc[n],o=Ma[n];pe(t,s,.345,.776),pe(e,o,.205,.681),pe(t,dn,.656,.739),pe(e,dn,.341,.428),pe(i,Jc[n],.542,.786,An),pe(i,fr[0],.536,.808,An),pe(i,fr[1],.406,.666,An),pe(t,fr[0],.4,1.04,An),pe(t,fr[1],.4,1.04,An),pe(i,Hi[1-n],.61,.93,An),pe(i,Hi[1-n],.275,1.13,dr),pe(s,go,.37,1.08,dr),pe(s,dn,.39,1.55,dr),pe(s,gr[1-n],.35,1,dr),pe(i,go,.352,.635),pe(i,dn,.39,1.17),pe(r,go,.29,.64),pe(r,t,.245,.75),pe(o,go,.302,1),pe(o,dn,.296,1.14),pe(o,t,.245,1.08),pe(o,i,.235,1.47),pe(t,i,.404),pe(i,s,.388),pe(e,r,.342),pe(r,o,.342)}pe(Yn[0],Yn[1],.326,.776);pe(go,dn,.445,.54);pe(dn,fr[1],.48,1.68,An);pe(dn,fr[0],.48,1.68,An);pe(Hi[0],Hi[1],.32,1.24,dr);An.push(...mf);dr.push(...mf);var ya=new je;function bm(n){let t=n.p,e=n.loose?dr:An;if(n.loose){ya.set(0,0,1).applyQuaternion(n.body);for(let i=0;i<2;i++){let s=t[Yn[i]],r=t[Hi[i]],o=t[gr[i]],a=xr.addVectors(o,r).multiplyScalar(.5).sub(s).dot(ya),l=Math.max(0,a+.015)*.21;s.addScaledVector(ya,l),o.addScaledVector(ya,-l*.5*Ne[Yn[i]]/Ne[gr[i]]),r.addScaledVector(ya,-l*.5*Ne[Yn[i]]/Ne[Hi[i]])}}for(let i=0;i<e.length;i++){let{a:s,b:r,lo:o,hi:a,share:l}=e[i],c=xo.subVectors(t[r],t[s]),u=c.length();if(!u||u>=o&&u<=a)continue;let h=1-(u<o?o:a)/u;t[s].addScaledVector(c,h*l),t[r].addScaledVector(c,h*(l-1))}Qc.project(t,n.body),n.loose?n.deck.multiplyQuaternions(n.body,n.rigOffset):Sa.project(t,n.deck)}function Mm(n,t,e=0){let{course:i,x:s,s:r,pipe:o}=n,a=o?0:Math.atan((i.center(r+1)-i.center(r-1))*.5),l=o?n.h:i.bank(s,r),c=n.gradeAt(r),u=o?o.angle:Math.atan((i.bank(s+.13,r)-i.bank(s-.13,r))/.26);if(!o)for(let d=n.first;d<i.objects.length;d++){let p=i.objects[d];if(p.s-r>36)break;if(p.type!=="ramp"||r>p.s||p.s-r>p.len||Math.abs(s-p.x)>p.w*.5+tn)continue;let x=ui(p,r,s);x<=l||(c+=(x-ui(p,r-.12,s))/.12,u=Math.atan((ui(p,r,s+.12)-ui(p,r,s-.12))/.24),l=x)}let h=Math.atan(c),f=e&&!o?4*e:1/0;return t.bank=W(u,(t.bank||0)-f,(t.bank||0)+f),t.pitch=W(h,(t.pitch||0)-f,(t.pitch||0)+f),t.surface.setFromEuler(dv.set(t.pitch,-a,t.bank,"YXZ")),l}var pr;function pv(n,t){let e=pr??(pr=new po);e.update(n,2),e.root.updateMatrixWorld(!0);let i=new je(n.course.center(n.s)+n.x,n.course.slope(n.s)+n.h,-n.s),s=t.surface.clone().conjugate(),r=(l,c)=>l.applyMatrix4(c.matrixWorld).sub(i).applyQuaternion(s);e.rig.getWorldQuaternion(t.deck).premultiply(s),e.body.getWorldQuaternion(t.body).premultiply(s),Sa.put(t.p,t.deck,r(new je,e.rig)),Qc.put(t.p,t.body,r(new je,e.body)),r(t.p[dn].set(0,.155,.024),e.head),e.limbs.forEach((l,c)=>{r(t.p[Kc[c]].copy(l.elbow),e.rig),r(t.p[Ma[c]].copy(l.wrist),e.rig),r(t.p[Yn[c]].copy(l.knee),e.rig)});for(let l=0;l<12;l++)bm(t);let o=-1/0,a=0;for(let l=0;l<Ne.length;l++){let c=ba[l]-t.p[l].y;c>o&&(o=c,a=l)}for(let l of t.p)l.y+=o;return a}function mr(n,t){t.set(0,0,0);let e=n.length===jc?$c:_m;for(let i=0;i<n.length;i++)t.addScaledVector(n[i],Ne[i]/e);return t}function ym(n){let t=0;for(let e=0;e<n.length;e++)t+=Ne[e]*n[e].lengthSq();return t}function Sm(n,t,e,i,s=!1){let r=t.p[e].clone();return r.y=-t.clearance,r.applyQuaternion(t.surface),r.add(xr.set(n.course.center(n.s)+n.x,n.course.slope(n.s)+n.h,-n.s)),{time:t.age,position:r,surface:t.surface,power:i,board:!t.loose&&e>=Hi[0],rail:s}}function wm(n,t){let e=n.air,i=n.pipe,s=e?.approach?.rail,r=Math.max(0,-n.vh),o=n.speed,a=e?.flip.duration?e.flip.sign:0,l=e?.spin.duration?e.spin.sign:0,c=Math.sign(t?n.x-t.x:s?-s.dir:n.vx||n.turn||e?.spin.sign||1)||1,u=a?.12+.13*(1-Math.cos(e.flip.angle)):l?.06+.12*Math.sin(e.spin.angle)**2:e?.special?.17:0,h=W(.016*(o-8)+.023*(r-4)+.098*(e?.edge||0)+u+(t?.31:s?.15:0),.08,1),f=.98+h*2.04,d=Math.abs(n.x)>10?-Math.sign(n.x):c,p={p:xm(),v:xm(),body:new Ae,deck:new Ae,surface:new Ae,cameraSide:d,severity:h,side:c,duration:f,age:0,distance:0,bounces:0,clearance:0},x=Mm(n,p);i||(n.h=Math.max(x,n.h),p.clearance=n.h-x);let m=pv(n,p);p.contacts=[Sm(n,p,m,.55+.45*h,!!s)];let g=i&&!s,y=t?W((n.x-t.x)*3,-4,4)+c*.74:n.vx*.72+c*.72,v=g?-Math.sign(i.angle)*W(r*.63,6,18):s?-s.dir*5.5:W(y,-7,7),_=Math.max(6,o*(t?.38:.79));if(h+.018*Math.max(0,o-25)>=.67){let M=Sa.position(p.p,p.deck,new je);p.loose=pm(n,p,M,_,v,pr),p.contacts[0].detached=!0,p.rigOffset=p.body.clone().invert().multiply(p.deck),p.p.length=p.v.length=jc}p.impacts=p.contacts,p.entrySpeed=Math.hypot(_,v);let b=1.12+4.68*h,E=e?.flip.count&&e.edge?e.flip.sign:0,A=(a||E||-1)*(5.35+h*7.3),I=(g?Math.sign(i.angle):c)*(2.15+h*4.3),S=new je(A,(l||c)*(l?5.4:1.6+h*2.2),I);p.centroid=mr(p.p,new je),p.loose&&S.multiplyScalar(1.16);for(let M=0;M<p.p.length;M++){let R=p.v[M].crossVectors(S,xo.subVectors(p.p[M],p.centroid));R.x+=v,R.y+=b,R.z-=_}for(let M=0;M<2;M++){let R=M?1:-1;p.v[Ma[M]].addScaledVector(xr.set(R*2.8,1.65-R*c,c*2.5),.55+h),p.loose&&p.v[Hi[M]].add(xr.set(R*3.3,1.2+R*c*2.1,R*c*3.4).applyQuaternion(p.deck))}return n.fall=p,n.crash=f,n.speed=_,n.vx=g?0:v,n.vh=0,p}function mv(n,t,e,i){let{p:s,v:r}=t,o=t.loose?pf:ba,a=ym(r),l=-1,c=0;for(let x=0;x<8;x++){for(let m=0;m<s.length;m++){let g=s[m],y=o[m]-g.y-t.clearance;if(y<=0)continue;let v=-r[m].y;v>c&&(c=v,l=m),g.y+=y;let _=e.p[m].x-g.x,b=e.p[m].z-g.z,E=Math.min(1,y*(m>=Jc[0]?.68:.29)/Math.max(1e-5,Math.sqrt(_*_+b*b)));g.x+=_*E,g.z+=b*E}bm(t)}let u=-mr(r,Tn).y,h=0;for(let x=0;x<s.length;x++)h=Math.max(h,o[x]-s[x].y-t.clearance),r[x].subVectors(s[x],e.p[x]).multiplyScalar(1/i);if(h>0)for(let x of s)x.y+=h;let f=t.contacts.at(-1).time,d=l>=0&&c>2.55&&t.age-f>=.125;if(t.grounded=l>=0&&!t.clearance,l>=0){let x=W((c-1)*.086,.18,1),m=mr(r,Tn).y,g=d&&u>1?u*(.26+.23*t.severity)+.47*x:m,y=Math.max(-u,Math.min(4.3,1.22+.58*Math.max(0,u))),v=Math.min(y,Math.max(g,m))-m;for(let _ of r)_.y+=v;d&&(t.contacts=[...e.contacts,Sm(n,t,l,x)],t.bounces++)}let p=ym(r);if(p>a){mr(r,Tn);let x=(t.loose?$c:_m)*Tn.lengthSq(),m=Math.sqrt(Math.max(0,a-x)/Math.max(1e-6,p-x));for(let g of r)g.sub(Tn).multiplyScalar(m).add(Tn)}}function gv(n,t,e){let i=n.pipe;if(i.skidFrom!=null){i.slideToWall(n);return}let s=i.direction,r=t*s;i.q+=t*e,i.speed=r;let{x:o,h:a,angle:l}=Si(i.q);i.angle=l,i.energy=r*r/(2*Ee)+a-Ut.radius,n.x=o+i.offset,n.h=a,n.vx=s*r*Math.cos(l),n.vh=s*r*Math.sin(l)}var uf=new je,_a=new je,ff=new je;function xv(n,t,e,i){if(!n.loose||!i||e<1)return;uf.set(t.z/e,0,-t.x/e),mr(n.p,ff);let s=0,r=0;for(let u=0;u<n.p.length;u++)_a.crossVectors(uf,xo.subVectors(n.p[u],ff)),s+=Ne[u]*_a.lengthSq(),r+=Ne[u]*_a.dot(n.v[u]);let o=r/s,a=(.4+.32*n.severity)*$c*i/s,l=Math.sqrt(o*o+$c*i*(2*e-i)/s),c=Math.min(a,Math.min(l,12,e*1.36)-o);if(!(c<=0))for(let u=0;u<n.p.length;u++)_a.crossVectors(uf,xo.subVectors(n.p[u],ff)),n.v[u].addScaledVector(_a,c)}function yv(n,t,e){let i=n.fall,s=mr(t.v,Tn),r=Math.hypot(s.x,s.z),o=t.grounded?Math.max(0,Math.cos(t.bank)):0,a=o*(5.4+.11*r),l=r?Math.max(0,1-a*e/r):0;xv(t,s,r,r*(1-l));let c=s.x*l,u=W(-s.z*l,0,32);if(n.pipe&&n.pipe.skidFrom==null){let y=n.pipe.direction,v=(n.pipe.ending?-1.1:Ut.flat)-n.pipe.q*y;c=y*W(c*y,0,Math.max(0,v/e))}if(!n.pipe&&n.course.megaPark)for(let y of n.course.gaps)y.s>=n.s&&(u=Math.min(u,Math.sqrt(18*Math.max(0,y.s-n.s-.55))));let h=o*(1+12/(1+r*r*.12)),f=Math.exp(-e*(.23+h)),d=u*e,p=c*e;for(let y=0;y<t.p.length;y++){let v=t.p[y],_=t.v[y];v.x-=s.x*e,v.z-=s.z*e,_.x=(_.x-s.x)*f+c,_.y=(_.y-s.y)*f+s.y,_.z=(_.z-s.z)*f-u,_.clampLength(0,46)}let x=n.x,m=n.h;if(n.speed=u,n.s+=d,n.pipe)gv(n,c,e);else{let y=n.x+p*Math.cos(t.bank);if(n.x=W(y,-n.course.half+.05,n.course.half-.05),Math.abs(y)>n.course.half-.05)for(let v of t.v)v.x-=c*1.25;n.vx=(n.x-x)/e}let g=Mm(n,t,e);if(!n.pipe){if(i.clearance>0){let y=0,v=t.loose?pf:ba;for(let _=0;_<t.p.length;_++)y=Math.max(y,v[_]-t.p[_].y);n.h-=y;for(let _ of t.p)_.y+=y}t.clearance=n.h-g>(i.clearance?.08:.18)?n.h-g:0,n.h=g+t.clearance}t.distance=i.distance+Math.hypot(n.x-x,n.h-m,d),t.centroid=mr(t.p,new je)}var va=.55;function _v(n,t,e){let i=(.55*e)**2,s=t.grounded&&!t.clearance&&n.pipe?.skidFrom==null&&n.speed<.18&&Math.hypot(n.vx,n.vh)<.18&&t.p.every((r,o)=>r.distanceToSquared(n.fall.p[o])<i);if(t.quiet=s?(t.quiet||0)+e:0,t.quiet>=.1){t.stoppedAt=t.age,t.duration=t.age+va+.24+.17*t.severity;for(let r of t.v)r.set(0,0,0);n.speed=n.vx=n.vh=0,n.pipe&&(n.pipe.speed=0)}else t.duration=Math.max(t.duration,t.age+va+.42)}function vv(n,t){let e=n.fall;if(!e.stoppedAt||n.crash>=va||!n.crash)return;let i=Bt(n.crash/va),s=i/(t.recovery?.weight??1);pr.update(n,2);let r=pr.rig.getWorldQuaternion(new Ae).premultiply(df.copy(e.surface).invert()),o=(t.recovery?.deck||e.deck).clone().slerp(r,1-s),a=t.recovery?.body.clone()||e.deck.clone().invert().multiply(e.body);if(a.slerp(pr.body.quaternion,1-s),e.recovery={weight:i,deck:o,body:a},e.loose){let l=t.recovery?.from||t.loose;e.recovery.from=l,e.loose=gm(l,t.loose,pr.deck,i,s)}}function bv(n,t,e){let i={...t,age:t.age+e,p:t.p.map(l=>l.clone()),v:t.v.map(l=>l.clone()),deck:t.deck.clone(),body:t.body.clone(),surface:t.surface.clone()},s=Ee*Math.cos(i.pitch),r=n.pipe&&Math.abs(i.bank)>.001&&n.pipe.skidFrom==null?n.pipe.speed**2/Ut.radius:0,o=xr.set(-s*Math.sin(i.bank),-s*Math.cos(i.bank)-r,Ee*Math.sin(i.pitch)),a=Math.exp(-.36*e);for(let l=0;l<i.p.length;l++)i.v[l].multiplyScalar(a).addScaledVector(o,e),i.p[l].addScaledVector(i.v[l],e);return mv(n,i,t,e),yv(n,i,e),_v(n,i,e),i}function Em(n,t){let e=n.fall,i=e.stoppedAt?{...e,age:e.age+t}:bv(n,e,t);n.fall=i,n.crash=Math.max(0,i.duration-i.age),e.loose&&n.crash>=va&&(i.loose=mm(n,e.loose,i.age,t)),n.shield=Math.max(n.shield,n.crash+.75),n.turn=Zt(n.turn,0,6,t),n.squat=.78*Bt(W((.62-n.crash)/.32,0,1)),n.rebound=0,vv(n,e),i.bounces>e.bounces&&(i.impacts=i.loose?[...i.impacts,i.contacts.at(-1)]:i.contacts),i.loose&&i.loose.contacts!==e.loose.contacts&&(i.impacts=[...i.impacts,i.loose.contacts.at(-1)]);for(let s=e.impacts.length;s<i.impacts.length;s++)n.emit("tumble",i.impacts[s]);n.crash||(n.fall=null,n.vh=n.pipe?n.vh:0,n.impact=.19)}var Tm=5.8,gf=6,Am=8,Ci=1/120,yo=class{constructor(t,e=()=>{},i="chill"){this.course=t,this.difficulty=kn.includes(i)?i:"chill",this.pipe=t.pipe?new kr(t):null,this.flow=t.city?bd():null,this.emit=e,this.time=0,this.x=this.s=this.h=this.vx=this.vh=0,this.speed=this.boardSpeed=11,this.steer=this.tuck=this.brake=this.turn=this.pump=0,this.tour=0,this.squat=0,this.rebound=0,this.air=this.grind=this.rail=this.ramp=null,this.crash=this.shield=this.impact=this.boost=0,this.fall=null,this.fallReason="",this.energy=this.rush=this.combo=this.chain=this.score=0,this.stats={best:0,jumps:0,tricks:0,spins:0,flips:0,grabs:0,airTime:0,rails:0,railTricks:0,rings:0,bolts:0,crashes:0,perfectLandings:0,specials:0,rushes:0,bestName:"",bestMove:0,bestList:[],combo:0,boosts:0,topSpeed:0},this.parkStats=t.megaPark?{loops:0,spirals:0,gold:0,gaps:0,perfect:0}:null,this.finished=!1,this.tail=0,this.taps=Object.fromEntries(["jump",...Hs].map(s=>[s,0])),this.collected=new Set,this.first=0,this.bankLock=0,this.bank={pool:0,links:0,queued:!1,best:0,total:0,count:0},this.lastName="",this.stale=0,this.spent=Object.fromEntries(Hs.map(s=>[s,!1])),this.lastBolt=-50,this.boltStreak=0}get endless(){return!!this.flow||!!this.pipe?.endless}get bankMultiplier(){return Math.min(Am,this.bank.links)}get atStake(){return this.bank.pool*this.bankMultiplier}settleBank(t="manual"){let e=this.bank,i=this.atStake,s=e.links;e.pool=e.links=0,e.queued=!1,i&&(t==="miss"?this.emit("bankLost",{pts:i,links:s}):(this.score+=i,e.total+=i,e.best=Math.max(e.best,i),e.count++,this.emit("banked",{pts:i,links:s,reason:t})))}press(t,e){if(!(this.finished||this.crash)){if(this.air&&es(this)&&(t==="down"&&sd(this,Hs.some(i=>e?.[i])),Hs.includes(t)&&Hh(this.air,this.remainingAir)),t==="bank"){this.air||this.rail?this.bank.queued=!this.bank.queued:this.settleBank();return}if(t==="grind"){this.pipe?.multi?this.pipe.requestRail(this):this.flow&&(this.flow.armed=!this.flow.armed);return}if(t==="jump"&&this.rail?.bridge&&(this.grind.hopOnJump=e&&!!e.grind),t==="jump"&&this.air?.approach){this.air.charged||this.emit("railCharge"),this.air.charged=!0;return}if(this.pipe&&(t==="left"||t==="right")&&this.pipe.steer(this,t==="left"?-1:1),t in this.spent&&(this.spent[t]=!1),!(t==="jump"&&this.air&&(this.air.boosted||this.remainingAir<.065))){if(this.air&&(ns[t]||t==="wild")){if(this.difficulty==="pro"&&this.air.special)return;this.air.queue.length<(es(this)?1:4)&&this.air.queue.push(t)}else if(t in this.taps){let i=this.air&&["front","flip","spin"].includes(t),s=this.pipe&&!this.air&&!this.rail&&this.pipe.sweetSpot;this.taps[t]=t==="jump"?.16:s?1.45:i?this.difficulty==="pro"?.12:.83:.37}}}}gradeAt(t){let e=this.course;return .5*(e.slope(t+1)-e.slope(t-1))}get velocity(){return Math.round(this.boardSpeed*3.6)}get timer(){return this.chain/Tm}get multiplier(){return Math.max(1,this.combo)*(this.rush?2:1)}get remainingAir(){let t=this.pipe?Ut.radius:this.air?.surface??this.course.bank(this.x,this.s),e=this.vh-(this.air?.rise||0),i=this.pipe?this.h-t:Math.max(0,this.h-t);return(e+Math.sqrt(Math.max(0,e*e+2*Ee*i)))/Ee}gain(t){this.rush>0||this.finished||(this.energy=Math.min(1,this.energy+t),this.energy>=1&&(this.rush=gf,this.stats.rushes++,this.energy=0,this.emit("rush")))}award(t,e,i={}){i.plain||(this.combo=Math.min(this.pipe||this.flow?10:5,this.combo+1),this.chain=Tm),this.stats.best=Math.max(this.stats.best,this.combo);let s=Math.round(e*this.multiplier);if(this.score+=s,i.wall&&i.moves&&(this.pipe.points+=s,this.pipe.bestPoints=Math.max(this.pipe.bestPoints,this.pipe.points)),s>this.stats.bestMove&&(this.stats.bestMove=s,this.stats.bestName=t,this.stats.bestList=i.parts||[t]),this.emit("score",{name:t,pts:s,multiplier:this.multiplier,...i}),i.wall&&i.moves){let r=i.wall.count;(r===3||r%5===0||r===this.pipe.walls)&&this.emit("linked",i.wall)}}launch(t,e,i=!1,s=null){this.rail=this.grind=this.ramp=null,this.air=Ja(t,i),Vh(this.air),this.pipe||(this.air.s=this.s,this.air.gradeSpeed=this.speed*this.gradeAt(this.s)),this.air.velocity=e,this.vh=e,this.taps.jump=0,this.impact=0,s?this.emit("railPop",s):(this.stats.jumps++,this.emit("jump",{kind:t,pop:i}))}airBoost(){let t=this.air;if(!t||t.approach||t.boosted||t.t<.1||this.remainingAir<.065)return;t.boosted=!0,t.kickTime=t.t,this.pipe&&this.vh<0&&(t.recoveryAngle=this.pipe.angle),this.taps.jump=0;let e=this.pipe?Ut.radius+Ut.boostedMax:t.gap?47:t.kind==="xl"?21:14.8,i=Math.sqrt(Math.max(0,2*Ee*(e-this.h))),s=this.vh;this.vh=Math.max(this.vh,Math.min(i,Math.max(7.35,this.vh+4.25))),this.vh>s&&Vh(t),this.stats.boosts++,this.emit("airBoost")}countTricks(t){this.stats.spins+=t.spin.count,this.stats.flips+=t.flip.count,this.stats.grabs+=t.grabs.length,this.stats.specials+=t.tricks.length}land(){let t=this.air,e=t.spin.count,i=t.flip.count,s=t.combo;if(this.flow&&!s&&!t.pop&&t.t<.48&&!this.pipe&&!t.gap){this.air=null,this.vh=0;return}let r=Ka(this);if(zs(r)){this.wipeout(r);return}let o=r==="perfect";o&&this.stats.perfectLandings++;let a=ko(t),l=a.join(" + "),c=qh(t);this.countTricks(t),this.stats.railTricks+=t.entry?.railMoves??t.entry?.count??0,this.stats.tricks+=s,this.stats.combo=Math.max(this.stats.combo,s);let u=Math.abs(this.vx)<4.5&&!t.flip.duration&&!t.spin.duration&&!t.special,h=s>0&&l!==this.lastName;t.entry?.stunt&&(this.stats.rails++,this.parkStats[t.entry.stunt.loop?"loops":"spirals"]++,t.entry.sweet&&this.parkStats.gold++),t.gap&&(this.parkStats.gaps++,t.rings===3&&this.parkStats.perfect++);let f=this.pipe?.link(this,t,u,h);if(this.flow&&Md(this,t),!f&&!this.parkStats&&(e&&(this.spent.spin=!0),i&&(this.spent.flip=this.spent.front=!0),t.grip&&(this.spent.grab=!0),t.tricks.length)){this.spent.wild=!0;for(let g of t.tricks)this.spent[g.id]=!0}this.stale=s&&!h?Math.min(3,this.stale+1):0;let d=f?f.scale:t.kind==="ollie"?.36:t.kind==="bank"?.78:1,p=t.gap?t.rings*350+(t.rings===3?1250:0):t.hoop?350:0,x=Math.round(d*(t.t*62+(f?f.bonus:t.pop?140:0)+p+ja(t))*(h?1.28:1-this.stale*.17)*(u?1.13:1)*(o?1+.25:1)),m=f?0:Math.max(0,-this.vh);this.rebound=f?.18:W(m*.096,.12,1.24),!f&&!u&&(this.speed*=1-W(m*.006,.018,.12)),this.vx*=u?.82:.66,u&&s>0&&(this.pump=Math.min(3.1,1.2+s*.31)),this.impact=f?.21:W(m*.083,.18,1),this.vh=0,this.air=null,this.emit("land",{clean:u,big:t.t>1.4,perfect:o}),(f||s||t.pop||t.kind==="ramp"||t.kind==="mega"||t.kind==="xl"||t.hoop)&&(this.award(c,x,{parts:a,moves:s,style:h,clean:u,perfect:o,wall:f,plain:!s&&(!!this.flow||!!f||!t.hoop&&!t.pop),ring:t.hoop,gap:t.gap,rings:t.rings,stunt:t.entry?.stunt,gold:t.entry?.sweet,time:t.t+(t.entry?.airTime||0),pop:t.pop}),this.gain(d*(.035+Math.min(4,s)*.043+(h?.04:0)+(t.hoop?.05:0))),this.lastName=l),s>0?(this.bank.pool+=Math.round(x/Am),this.bank.links++,this.bank.queued&&this.settleBank("landing")):this.settleBank("miss")}exitRail(t){let e=this.rail,i=this.grind;this.award(e.curve?"Rainbow slide":"Boardslide",155+24*(this.s-e.s)),this.gain(.2),this.stats.rails++;let s=(en(e,this.s+.15)-en(e,this.s-.15))/.3,r=t?W(this.speed*s*.42,-1.2,1.45):0;this.launch("rail",(t?7.9:4.5)+r,t),Dr(this.air,i)}slam(t){this.wipeout("obstacle",t)}wipeout(t,e=null){let i=this.pipe,s=this.flow?.moves||i?.moves||this.combo,r=!!this.air?.approach,o=this.atStake,a=wm(this,e);this.settleBank("miss"),this.flow&&(this.flow.moves=0,this.flow.armed=!1,this.flow.next=null,i&&this.flow.walls++),i&&(i.moves=i.points=i.streak=i.buffered=i.pop=0,i.pumped=i.armed=i.autoRail=!1,i.target=3.5),this.fallReason=t,this.shield=a.duration+.75,this.grind=this.rail=this.ramp=this.air=null,this.pump=this.rush=this.combo=this.chain=this.boost=0,this.bankLock=0;for(let l in this.taps)this.taps[l]=0;this.energy*=.6,this.stats.crashes++,a.info={reason:t,lost:s,rail:r,bonus:o,severity:a.severity,duration:a.duration,detached:!!a.loose},this.emit("crash",a.info)}pickup(t){this.collected.add(t.key),t.type==="bolt"?(this.boltStreak=this.time-this.lastBolt<.62?this.boltStreak+1:0,this.lastBolt=this.time,this.stats.bolts++,this.score+=65*this.multiplier,this.emit("bolt",{seq:this.boltStreak%6,object:t,pts:65*this.multiplier}),this.gain(.047)):t.type==="hoop"?(this.air&&(this.air.hoop=!0,this.air.gap&&this.air.rings++),this.stats.rings++,this.emit("hoop",{object:t}),this.gain(.1)):t.type==="boost"&&(this.boost=2.8,this.score+=120*this.multiplier,this.emit("boost"),this.gain(.13))}step(t,e={}){if(this.finished){if(this.tail>2)return;this.tail+=t,this.s+=this.speed*t,this.speed=Zt(this.speed,0,1.7,t),this.vx=Zt(this.vx,0,7,t),this.pipe&&(this.pipe.speed=Math.abs(this.vx),this.turn=Zt(this.turn,0,7,t),this.pipe.angle=Zt(this.pipe.angle,0,7,t),this.pipe.crouch=Zt(this.pipe.crouch,0,7,t),this.x+=this.vx*t),this.h=Zt(this.h,this.course.bank(this.x,this.s),7,t),this.brake=Zt(this.brake,1,7,t);return}let i=this.course;this.time+=t;for(let f of Hs)e[f]||(this.spent[f]=!1);this.air&&this.taps.jump&&this.airBoost(),this.pump*=Math.exp(-t*1.42),this.rebound-=(this.squat*12+this.rebound*8)*t,this.squat+=this.rebound*t*11;let s=(this.pipe||this.parkStats)&&(this.air||this.rail)&&this.rush>0;this.rush=Math.max(s?.01:0,this.rush-t);for(let f of["boost","impact","bankLock","shield"])this[f]=Math.max(0,this[f]-t);!this.flow&&!this.pipe&&!this.air&&!this.rail&&(this.chain=Math.max(0,this.chain-t),this.chain||(this.combo=0,this.bank.links&&this.settleBank("coast")));let r=this.crash?0:+!!e.right-+!!e.left,o=this.bankLock>0?-Math.sign(this.x)*.78:r;this.steer=Zt(this.steer,o,16,t),this.tuck=Zt(this.tuck,e.up&&!this.crash?1:0,10,t),this.brake=Zt(this.brake,e.down&&!this.crash?1:0,10,t),this.fall||this.advanceSpeed(e,t);let a=this.flow?Io(this):0,l=this.s,c=i.center(this.s)+this.x,u=i.slope(this.s)+this.h;this.fall?Em(this,t):this.rail?.stunt?ud(this,e,t):(this.air?.approach?yd(this,this.air.approach,t):this.rail?.bridge?this.s=Math.min(this.rail.s+this.rail.len,this.s+this.speed*t):this.s+=this.speed*t,this.score+=(this.s-l)*1.5,this.pipe?this.pipe.step(this,e,t):this.park(e,t,l,o,r));let h=Math.hypot(i.center(this.s)+this.x-c,i.slope(this.s)+this.h-u,this.s-l);this.boardSpeed=this.fall?.stoppedAt?0:Zt(this.boardSpeed,h/t,16,t),this.stats.topSpeed=Math.max(this.velocity,this.stats.topSpeed);for(let f in this.taps)this.taps[f]=Math.max(0,this.taps[f]-t);this.flow?(this.flow.distance+=Io(this)-a,this.fall||wd(this,e,t)):!this.fall&&(this.pipe?this.pipe.done:this.s>=i.length&&!this.air)&&(this.settleBank("finish"),this.finished=!0,this.score=Math.round(this.score),this.emit("finish"))}advanceSpeed(t,e){if(this.rail?.bridge||this.rail?.stunt||this.air?.approach)return;let i=this.course;if(this.pipe&&!(this.flow&&this.pipe.ending)){let s=(i.city?.speed??i.speed)+this.tuck*2.5-this.brake*4+(this.rush?2:0);this.speed=Zt(this.speed,s,this.air?.24:1.3,e)}else if(this.air)this.speed/=1+e*46e-5*this.speed;else{let s=-this.gradeAt(this.s),r=this.turn*this.turn*(1.5+this.speed*.05),o=i.speed+this.tuck*4-this.brake*10+(this.rush?6:this.boost?5:0)+(s-.218)*21+this.pump-r,a=this.rush||this.boost||t.down?3.3:1.18;this.speed+=W((o-this.speed)*a,-18,12)*e}}park(t,e,i,s,r){let o=this.course;if(this.rail)this.x=Zt(this.x,this.rail.x,23,e),this.vx=0,this.h=Math.min(this.h+17*e,en(this.rail,this.s)),Lr(this,t,e),(this.taps.jump||this.s>this.rail.s+this.rail.len)&&this.exitRail(!!this.taps.jump);else{if(this.air){let f=s?1.46:.32;this.vx=Zt(this.vx,s*8.3,f,e)}else{let f=W(this.speed*.58,7.5,13.4)*(1-.24*this.brake),d=o.megaPark&&!s&&Math.abs(this.x)<7&&o.tracks.some(g=>g.s>=i&&g.s-this.s<23),p=d?W(-this.x*6.5,-f,f):s*f,x=d?12:r?8.8:7.6,m=W((p-this.vx)*x,-46,46);this.vx+=m*e}this.x=W(this.x+this.vx*e,-o.half,o.half)}let a=W(this.vx/13,-1,1);this.turn=Zt(this.turn,this.air?a:a*.68+this.steer*.32,10,e);let l=o.objects;for(;l[this.first]?.s<this.s-32;)this.first++;let c=null,u=o.bank(this.x,this.s),h=0;for(let f=this.first;f<l.length;f++){let d=l[f],p=d.s-this.s,x=Math.abs(d.x-this.x);if(p>(o.megaPark?34:25))break;if(!this.collected.has(d.key)){if(d.type==="stunt"&&!this.rail&&p<=19&&i<=d.s){if(p<=0&&Math.abs(this.x)<4.5&&this.h<=.25){hd(this,d);return}}else if(d.gap&&d.type==="ramp"&&p<=0&&i<=d.s){if(fd(this,d,this.ramp?.pop||this.taps.jump>0),this.fall)return;c=null}else if(d.type==="ramp"&&!this.rail&&x<=d.w/2+tn&&p<=d.len&&i<=d.s){c=d;let m=ui(d,this.s,this.x);if(p<=0&&m>(o.city?u+.2:.2)&&(!this.air||this.h<=m+.16)){if(this.air&&this.land(),this.crash)return;this.h=m;let g=this.ramp?.pop||this.taps.jump>0,y=1.75*m/d.len,v=(d.xl?3.4:d.mega?1.28:1.06)+(g?1.38:0);this.speed/=Math.hypot(1,y);let _=this.speed*y+v;this.launch(d.xl?"xl":d.mega?"mega":"ramp",_,g),c=null}else p>0&&(u=Math.max(u,m))}else if(d.type==="rail"&&!this.rail&&this.vh<=0&&x<1.5&&p<3.6&&p>-d.len+2){let m=en(d,this.s);if(p<=-.68&&(!this.air||this.h<m-.23))continue;if(this.h>m+.18){h=m+.18;continue}if(this.air&&this.land(),this.crash)return;this.rail=d,this.grind=ss(),this.ramp=null,this.h=Math.min(this.h+17*e,m),this.collected.add(d.key),this.emit("rail")}else if(d.type==="bolt"&&x<1.52&&Math.abs(p)<1.05&&Math.abs(this.h+.95-d.h)<1.85)this.pickup(d);else if(d.type==="hoop"&&this.air&&Math.abs(p)<.72&&Math.hypot(x,this.h+.9-d.h)<d.radius+.55)this.pickup(d);else if(d.type==="boost"&&p<=0&&p>-d.len&&x<=d.w/2&&this.h<.5)this.pickup(d);else if((d.type==="pine"||d.type==="log")&&!this.shield&&!this.rush&&Math.abs(p)<1&&x<d.radius&&this.h<d.height){this.slam(d),this.collected.add(d.key);return}}}if(this.air){let f=this.air;if(f.s!==this.s){let d=this.vh+f.gradeSpeed;this.h+=d*e-.5*Ee*e*e+o.slope(f.s)-o.slope(this.s),f.s=this.s,f.gradeSpeed=this.speed*this.gradeAt(this.s),this.vh=d-Ee*e-f.gradeSpeed}if(es(this)){let d=Math.max(u,h),p=(d-(f.surface??d))/e;f.rise=p>0&&p<12?p*W(-this.vh/2,0,1):0,f.surface=d}if(Qa(this,t,e),this.h<=u&&(this.h=u,this.land(),this.fall))return}if(!this.air&&!this.rail){if(this.s>=o.length&&!this.flow)return;if(o.city&&this.s>=o.pipeStart){this.h=u,this.ramp=null;return}this.h>u+.28?this.launch("bank",3.7):(this.h=u,c?(this.ramp?.id!==c.key&&(this.ramp={id:c.key,pop:!1}),this.taps.jump&&(this.ramp.pop=!0),this.taps.jump=0):(this.ramp=null,Math.abs(this.x)>=o.half-.05?(this.vx=-Math.sign(this.x)*10.8,this.bankLock=.77,this.launch("bank",7.45)):this.taps.jump&&this.launch("ollie",6.1)))}}};var th=new Uint8Array(4096);for(let n=0;n<th.length;n++){let t=n/(th.length-1);th[n]=Math.round(255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055))}var _o=n=>th[Math.min(4095,n*4095|0)],Rn=(n,t,e)=>4278190080|e<<16|t<<8|n,Zi=(n,t,e)=>n+((t-n)*e>>8)&255,xf=(n,t,e)=>{let i=document.createElement("canvas");i.width=t,i.height=e;let s=i.getContext("2d",{willReadFrequently:!0});return s.imageSmoothingQuality="high",s.drawImage(n,0,0,t,e),new Uint32Array(s.getImageData(0,0,t,e).data.buffer)},yf=new fe,Rm=new fe,Cm=new fe,Mv=new Gt,Pm=new U,wa=new U,Im=new Yt,vo=class{constructor(t){this.ctx=t.getContext("2d",{alpha:!1}),this.canvas=t,this.cache=new WeakMap,this.indexed=new WeakMap,this.info={render:{calls:0,triangles:0,frame:0}},this.translucent=[],this.opaque=[],this.frustum=new xs,this.bounds=new Yi,this.draw=e=>{if(e.isMesh)if(Object.hasOwn(e,"onBeforeRender")&&e.onBeforeRender(this,null,this.camera),e.isInstancedMesh)for(let i=0;i<e.count;i++)e.getMatrixAt(i,yf),Rm.multiplyMatrices(e.matrixWorld,yf),e.instanceColor&&e.getColorAt(i,Im),this.mesh(e,Rm,e.instanceColor?Im:e.material.color,e.geometry.attributes.fade?.array[i]);else this.mesh(e,e.matrixWorld,e.material.color)}}setSize(t,e){this.width===t&&this.height===e||(this.canvas.width=this.width=t,this.canvas.height=this.height=e,this.image=this.ctx.createImageData(t,e),this.buffer=new Uint32Array(this.image.data.buffer),this.depth=new Float32Array(t*e),this.radial=new Float32Array(t),this.edgeLo=new Uint16Array(e),this.edgeHi=new Uint16Array(e),this.sky=null)}backdrop(t){let e=this.width,i=this.height,s=Math.ceil(e/t.repeat.x),r=Math.ceil(i/t.repeat.y);(this.sky!==t.image||this.sw!==s||this.sh!==r)&&(this.sky=t.image,this.skyData=xf(this.sky,s,r),this.sw=s,this.sh=r);let o=W(Math.round(s*t.offset.x),0,s-e),a=Math.round(r*(1-t.offset.y-t.repeat.y));this.skyStart=o+a*s;let l=Math.min(i,r-a);for(let c=0;c<l;c++){let u=o+Math.max(0,c+a)*s;this.buffer.set(this.skyData.subarray(u,u+e),c*e)}this.buffer.fill(Rn(this.fr,this.fg,this.fb),l*e)}horizon(t,e){let{width:i,height:s,buffer:r,depth:o,focal:a,sw:l,sh:c,skyData:u,skyStart:h}=this,f=this.horizonZ,d=this.radial,p=t*t,x=e*e;for(let m=0;m<i;m++)d[m]=((m-i*.5)/a)**2;for(let m=0;m<s;m++){let g=this.edgeLo[m],y=this.edgeHi[m];if(g>=y)continue;let v=h+m*l;if(v<0||v+i>l*c)continue;let _=1+((m-s*.5)/a)**2;for(let b=g,E=i*m+g;b<y;b++,E++){let A=o[E];if(!A||A>=f)continue;let I=_+d[b],S=A*A;if(I<=p*S)continue;let M=u[v+b];if(I>=x*S){r[E]=M;continue}let R=(Math.sqrt(I)/A-t)/(e-t),C=Math.round(256*R*R*(3-2*R)),L=r[E];r[E]=Rn(Zi(L&255,M&255,C),Zi(L>>8&255,M>>8&255,C),Zi(L>>16&255,M>>16&255,C))}}}render(t,e){t.updateMatrixWorld(),e.updateMatrixWorld(),this.info.render.frame++,this.info.render.calls=0,this.info.render.triangles=0,this.camera=e,this.frustum.setFromProjectionMatrix(yf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.focal=e.projectionMatrix.elements[5]*.5*this.height,this.fr=_o(t.fog.color.r),this.fg=_o(t.fog.color.g),this.fb=_o(t.fog.color.b),this.near=t.fog.near,this.span=t.fog.far-t.fog.near,this.backdrop(t.background),this.depth.fill(0);let i=t.children.find(r=>r.isDirectionalLight);Pm.copy(i.position).normalize().transformDirection(e.matrixWorldInverse);let s=t.userData.horizon;this.opaque.length=this.translucent.length=0,this.horizonZ=s?Math.hypot(1,.5*this.width/this.focal,.5*this.height/this.focal)/s.x:0,this.edgeLo.fill(this.width),this.edgeHi.fill(0),t.traverseVisible(r=>{if(!r.isMesh||r.frustumCulled&&!this.frustum.intersectsObject(r))return;let o=0;if(s&&r.frustumCulled&&!r.isInstancedMesh&&r.geometry.attributes.position.count>480){r.geometry.boundingBox||r.geometry.computeBoundingBox();let a=this.bounds.copy(r.geometry.boundingBox).applyMatrix4(r.matrixWorld);if(o=a.distanceToPoint(e.position),o>s.y||!this.frustum.intersectsBox(a))return}r.material.transparent?this.translucent.push(r):(r.userData.softwareDistance=o,this.opaque.push(r))}),this.opaque.sort((r,o)=>r.userData.softwareDistance-o.userData.softwareDistance);for(let r of this.opaque)this.draw(r);s&&this.horizon(s.x,s.y),this.horizonZ=0;for(let r of this.translucent)this.draw(r);this.ctx.putImageData(this.image,0,0)}mesh(t,e,i,s=1){let r=t.geometry,o=t.material;this.additive=o.blending===ln,r.index&&(this.indexed.has(r)||this.indexed.set(r,r.toNonIndexed()),r=this.indexed.get(r));let a=r.attributes.position.array,l=r.attributes.color?.array,c=r.attributes.uv?.array,u=r.attributes.normal?.array,h=Cm.multiplyMatrices(this.camera.matrixWorldInverse,e).elements,f=!!(u&&o.isMeshLambertMaterial),d=o.side===Ei,p=o.userData.finishes,x=o.userData.lamp,m=f?Mv.getNormalMatrix(Cm).elements:null;if(this.info.render.calls++,this.info.render.triangles+=a.length/9,this.texture=null,this.raw=!!o.map?.isDataTexture,this.mask=!!o.userData.mask,this.opacity=o.opacity*s,this.depthWrite=o.depthWrite,this.alphaTest=o.alphaTest*255,this.snow=!1,this.mipScale=0,o.map?.isDataTexture&&c){let{width:C,height:L,data:N}=o.map.image;this.tw=C,this.th=L,this.cache.has(N)||this.cache.set(N,new Uint32Array(N.buffer)),this.texture=this.cache.get(N)}else if(o.map&&c){let C=o.map.image;this.snow=o.map.wrapS===ps,this.mipScale=o.userData.mipScale||0;let L=this.snow?512:C.width,N=this.snow?512:C.height;if(!this.cache.has(C)){let V=this.snow||this.mipScale?[512,256,128].map(B=>xf(C,B,B)):xf(C,L,N);if(this.snow)for(let B of V)for(let J=0;J<B.length;J++){let H=B[J],et=W(((H&255)-170)*.54+((H>>8&255)-170)*.19+((H>>16&255)-170)*.41|0,-47,14);B[J]=et+(et*.81|0)*256+(et*.6|0)*65536}this.cache.set(C,V)}(this.snow||this.mipScale)&&(this.mips=this.cache.get(C)),this.texture=this.snow||this.mipScale?this.mips[0]:this.cache.get(C),this.tw=L,this.th=N}let g=this.snow?.002:f?.78:p?1.3:.52,y=i.r,v=i.g,_=i.b,b=this.width,E=this.height,A=b*.5,I=E*.5,S=this.focal,M=A/S,R=I/S;for(let C=0,L=0;C<a.length;C+=9,L+=6){let N=a[C],V=a[C+1],B=a[C+2],J=a[C+3],H=a[C+4],et=a[C+5],ot=a[C+6],ut=a[C+7],gt=a[C+8],zt=-h[2]*N-h[6]*V-h[10]*B-h[14],Wt=-h[2]*J-h[6]*H-h[10]*et-h[14],Tt=-h[2]*ot-h[6]*ut-h[10]*gt-h[14];if(zt<=.08&&Wt<=.08&&Tt<=.08||zt>238&&Wt>238&&Tt>238)continue;let Y=h[0]*N+h[4]*V+h[8]*B+h[12],G=h[0]*J+h[4]*H+h[8]*et+h[12],st=h[0]*ot+h[4]*ut+h[8]*gt+h[12];if(Y<-M*zt&&G<-M*Wt&&st<-M*Tt||Y>M*zt&&G>M*Wt&&st>M*Tt)continue;let It=h[1]*N+h[5]*V+h[9]*B+h[13],St=h[1]*J+h[5]*H+h[9]*et+h[13],Ft=h[1]*ot+h[5]*ut+h[9]*gt+h[13];if(It<-R*zt&&St<-R*Wt&&Ft<-R*Tt||It>R*zt&&St>R*Wt&&Ft>R*Tt)continue;let Re=zt<=.08||Wt<=.08||Tt<=.08,D=1/zt,Jt=1/Wt,kt=1/Tt,Lt=A+Y*S*D,bt=I-It*S*D,ie=A+G*S*Jt,wt=I-St*S*Jt,qt=A+st*S*kt,Ce=I-Ft*S*kt,_e=(ie-Lt)*(Ce-bt)-(qt-Lt)*(wt-bt);if(!Re&&(d?_e>-g:Math.abs(_e)<g))continue;let P=1;if(f){let K=u[C]+u[C+3]+u[C+6],Q=u[C+1]+u[C+4]+u[C+7],vt=u[C+2]+u[C+5]+u[C+8];wa.set(m[0]*K+m[3]*Q+m[6]*vt,m[1]*K+m[4]*Q+m[7]*vt,m[2]*K+m[5]*Q+m[8]*vt).normalize(),_e>0&&wa.negate(),P=.48+.22*wa.y+.82*Math.max(0,wa.dot(Pm))+.2*Math.max(0,-wa.z)}let w=y*P,z=v*P,$=_*P;l&&(this.snow||this.mipScale&&!p?(w*=(l[C]+l[C+3]+l[C+6])/3,z*=(l[C+1]+l[C+4]+l[C+7])/3,$*=(l[C+2]+l[C+5]+l[C+8])/3):(w*=l[C],z*=l[C+1],$*=l[C+2]));let tt=(zt+Wt+Tt)/3;if(x){let K=Math.hypot((Y+G+st)/3,(It+St+Ft)/3,tt);if(K>=100)continue;this.opacity=W((100-K)/48,0,1)}let Z=W((tt-this.near)/this.span,0,1),_t=Z*Z*(3-2*Z),nt=Math.round(_o(w)*(1-_t)+this.fr*_t),dt=Math.round(_o(z)*(1-_t)+this.fg*_t),xt=Math.round(_o($)*(1-_t)+this.fb*_t);if(this.red=nt,this.green=dt,this.blue=xt,this.fill=this.snow?Rn(Math.min(nt,241),Math.min(dt,244),Math.min(xt,247)):Rn(nt,dt,xt),this.useTex=!!this.texture&&(!this.snow||tt<53)&&(!p||c[L]>0&&tt<55),this.useTex&&this.snow){let K=tt>28?2:tt>14?1:0;this.tw=512>>K,this.texture=this.mips[K]}if(this.useTex&&this.mipScale){let K=tt/this.mipScale,Q=K>47?2:K>24?1:0;this.tw=512>>Q,this.texture=this.mips[Q]}if(this.texFog=this.useTex&&!this.snow?_t:0,Re){let K=[[Y,It,zt,c?.[L]||0,c?.[L+1]||0],[G,St,Wt,c?.[L+2]||0,c?.[L+3]||0],[st,Ft,Tt,c?.[L+4]||0,c?.[L+5]||0]];this.clip(K);continue}this.useTex?this.tri(Lt,bt,D,ie,wt,Jt,qt,Ce,kt,c[L]*D,c[L+1]*D,c[L+2]*Jt,c[L+3]*Jt,c[L+4]*kt,c[L+5]*kt):this.tri(Lt,bt,D,ie,wt,Jt,qt,Ce,kt,0,0,0,0,0,0)}}clip(t){let e=[],i=t[2];for(let o of t){if(o[2]>.08!=i[2]>.08){let a=(.08-i[2])/(o[2]-i[2]);e.push(o.map((l,c)=>i[c]+a*(l-i[c])))}o[2]>.08&&e.push(o),i=o}let s=[],r=e.map(([o,a,l,c,u])=>(s.push(c/l,u/l),[this.width*.5+this.focal*o/l,this.height*.5-this.focal*a/l,1/l]));for(let o=2;o<r.length;o++)this.tri(...r[0],...r[o-1],...r[o],s[0],s[1],...s.slice(2*o-2,2*o+2))}tri(t,e,i,s,r,o,a,l,c,u,h,f,d,p,x){let m=s-t,g=r-e,y=a-t,v=l-e,_=m*v-y*g;if(Math.abs(_)<(this.snow?.002:.23))return;let b=Math.max(0,Math.ceil(Math.min(e,r,l)-.5)),E=Math.min(this.height,Math.ceil(Math.max(e,r,l)-.5));if(b>=E)return;if(Math.min(i,o,c)<this.horizonZ){let w=Math.max(0,Math.min(t,s,a)|0),z=Math.min(this.width,Math.ceil(Math.max(t,s,a)));for(let $=b;$<E;$++)w<this.edgeLo[$]&&(this.edgeLo[$]=w),z>this.edgeHi[$]&&(this.edgeHi[$]=z)}let A=((o-i)*v-(c-i)*g)/_,I=(m*(c-i)-y*(o-i))/_,S=t,M=e,R=this.width,C=0,L=0,N=0,V=0,B=this.useTex?this.texture:null,J=this.fr*this.texFog,H=this.fg*this.texFog,et=this.fb*this.texFog;B&&(C=((f-u)*v-(p-u)*g)/_,L=((d-h)*v-(x-h)*g)/_,N=(m*(p-u)-y*(f-u))/_,V=(m*(x-h)-y*(d-h))/_);let ot;e>r&&(ot=t,t=s,s=ot,ot=e,e=r,r=ot),r>l&&(ot=s,s=a,a=ot,ot=r,r=l,l=ot),e>r&&(ot=t,t=s,s=ot,ot=e,e=r,r=ot);let ut=(a-t)/(l-e),gt=(s-t)/(r-e||1),zt=(a-s)/(l-r||1),Wt=this.fill,Tt=this.depth,Y=this.buffer,G=this.tw,st=this.th,It=this.snow,St=this.raw,Ft=this.opacity,Re=this.alphaTest,D=this.depthWrite,Jt=this.red,kt=this.green,Lt=this.blue,bt=this.mipScale,ie=G-1,wt=this.mask,qt=Jt-J|0,Ce=kt-H|0,_e=Lt-et|0,P=Rn(J|0,H|0,et|0);for(let w=b;w<E;w++){let z=w+.5,$=t+(z-e)*ut,tt=z<r?t+(z-e)*gt:s+(z-r)*zt,Z=Math.max(0,Math.ceil(Math.min($,tt)-.5)),_t=Math.min(R,Math.ceil(Math.max($,tt)-.5));if(_t<=Z)continue;let nt=Z+.5-S,dt=z-M,xt=w*R+_t,K=i+nt*A+dt*I,Q=w*R+Z;if(!B&&Ft===1)for(;Q<xt;Q++,K+=A)Tt[Q]<K&&(Y[Q]=Wt,Tt[Q]=K);else if(B&&bt){let vt=u+nt*C+dt*N,pt=h+nt*L+dt*V;for(;Q<xt;Q++,K+=A,vt+=C,pt+=L){if(Tt[Q]>=K)continue;let at=G/K,Mt=B[(vt*at&ie)+(~(pt*at)&ie)*G];Mt>>>24<100||(Y[Q]=P+((Mt&255)*qt>>8)+((Mt>>>8&255)*Ce&65280)+(((Mt>>>16&255)*_e&65280)<<8),Tt[Q]=K)}}else if(B&&St){let vt=u+nt*C+dt*N,pt=h+nt*L+dt*V;for(;Q<xt;Q++,K+=A,vt+=C,pt+=L){if(Tt[Q]>=K)continue;let at=1/K,Mt=G*vt*at-.5,k=st*pt*at-.5,it=Mt|0,ht=k|0,yt=ht*G+it;if(Mt<0||k<0||it>=G-1||ht>=st-1)continue;let rt=B[yt]>>>24,j=B[yt+1]>>>24,At=B[yt+G]>>>24,Xt=B[yt+G+1]>>>24;if(!(rt|j|At|Xt))continue;let me=Mt-it,le=rt+(j-rt)*me,Qi=At+(Xt-At)*me,bi=(le+(Qi-le)*(k-ht))*Ft|0,Rr=Y[Q];Y[Q]=Rn(Zi(Rr&255,Jt,bi),Zi(Rr>>8&255,kt,bi),Zi(Rr>>16&255,Lt,bi))}}else if(B&&wt){let vt=u+nt*C+dt*N,pt=h+nt*L+dt*V;for(;Q<xt;Q++,K+=A,vt+=C,pt+=L){if(Tt[Q]>=K)continue;let at=G/K,Mt=(B[(vt*at&ie)+(~(pt*at)&ie)*G]>>>24)*Ft|0;if(Mt<3)continue;let k=Y[Q];Y[Q]=Rn(Zi(k&255,Jt,Mt),Zi(k>>8&255,kt,Mt),Zi(k>>16&255,Lt,Mt))}}else if(B&&It){let vt=u+nt*C+dt*N,pt=h+nt*L+dt*V;for(;Q<xt;Q++,K+=A,vt+=C,pt+=L){if(Tt[Q]>=K)continue;let at=G/K;Y[Q]=Wt+B[(vt*at&ie)+(-pt*at&ie)*G],Tt[Q]=K}}else{let vt=u+nt*C+dt*N,pt=h+nt*L+dt*V;for(;Q<xt;Q++,K+=A,vt+=C,pt+=L){if(Tt[Q]>=K)continue;let at=255,Mt=Wt;if(B){let k=W(G*vt/K|0,0,G-1),it=W(st*(1-pt/K)|0,0,st-1),ht=B[it*G+k];if(at=ht>>>24,!at||at<Re)continue;Mt=Rn((ht&255)*(Jt-J)/255+J|0,(ht>>8&255)*(kt-H)/255+H|0,(ht>>16&255)*(Lt-et)/255+et|0)}if(Ft!==1||at!==255){let k=Y[Q],it=at*Ft|0;this.additive?Mt=Rn(Math.min(255,(k&255)+((Mt&255)*it>>8)),Math.min(255,(k>>8&255)+((Mt>>8&255)*it>>8)),Math.min(255,(k>>16&255)+((Mt>>16&255)*it>>8))):Mt=Rn(Zi(k&255,Mt&255,it),Zi(k>>8&255,Mt>>8&255,it),Zi(k>>16&255,Mt>>16&255,it))}Y[Q]=Mt,D&&(Tt[Q]=K)}}}}};function _f(n,t,e,i,s=1){let r=i==="body",o=i==="hood",a=i==="pants",l;for(let c=0;c<t.length;c++){let[u,h,f,d,p,x=0]=t[c],m=[];for(let y=0;y<=e;y++){let v=(y/e-.25)*Oe,b=1+(Math.cos(5*v+c*2.2)*.024+Math.sin(3*v-c*1.72)*.047)*(r?.6:1),E=o?-.059*Math.cos(v):Math.sin(v*3+c*1.3)*.009*(r?1:3),A=[h*b*Math.sin(v),u+E,x+f*b*Math.cos(v)],I=1-(r?.21:.06)*Math.sin(v)**6,S=d*I;m.push({pos:A,value:S,u:y/e,v:p})}let g=(y,v)=>{if(r)return[v?.515+(y.u-.5)*.94:.012+y.u*.976,.985-y.v*.47];let _=s<0?1-y.u:y.u;return o?[.69+_*.29,.96-y.v*.38]:[(a?.51:.012)+_*.477,.488-y.v*.474]};if(l)for(let y=0;y<e;y++)for(let v of[l[y],l[y+1],m[y+1],m[y+1],m[y],l[y]]){let _=v.value;n.vertex(v.pos,[_,_,_],g(v,y>=e/2))}if((r||o)&&(!c||c===t.length-1))for(let y=2;y<e;y++){let v=d*.71;for(let _ of[m[0],m[c?y-1:y],m[c?y:y-1]])n.vertex(_.pos,[v,v,v],g(_,!1))}l=m}}function Lm(n,t,e){let i=new $t;_f(i,[[-.097,.217,.153,.32,1],[-.083,.259,.18,.69,.977],[-.062,.269,.183,1,.94],[.002,.26,.171,.72,.84],[.054,.271,.183,.99,.75],[.083,.258,.172,.84,.704],[.177,.252,.178,.99,.54],[.29,.259,.18,.96,.369],[.367,.265,.178,.83,.24],[.421,.253,.158,1,.15],[.48,.178,.136,.8,.078],[.527,.131,.126,.53,.01]],20,"body"),_f(i,[[.325,.077,.047,.36,.92,-.155],[.377,.183,.08,.71,.8,-.148],[.434,.221,.112,1,.59,-.143],[.467,.204,.113,.83,.4,-.144],[.515,.214,.121,1.06,.27,-.118],[.539,.189,.109,.86,.19,-.104],[.517,.17,.106,.34,.08,-.09]],16,"hood"),i.mesh(t,n);let s=new $t;s.rings([[.464,.135,.118],[.542,.149,.135],[.59,.133,.128]],"#131a27",14);let r=(a,l)=>[a,l,-.189+a*a*1.22],o="#fffcf0";s.tri(r(.085,.156),r(.011,.24),r(-.054,.156),o),s.tri(r(-.017,.156),r(-.051,.21),r(-.094,.156),o),s.tri([.044,.154,-.191],[.011,.197,-.193],[-.021,.154,-.191],"#d74709");for(let a of[-1,1])s.pipe([a*.067,.48,.135],[a*.074,.398,.181],.004,"#142136",4),s.pipe([a*.074,.398,.181],[a*.074,.385,.185],.006,"#bcc5c9",4),s.pipe([a*.166,.133,.15],[a*.117,.017,.164],.005,"#321b18",4);s.mesh(e,n)}function eh(n,t,e,i,s){let r=new $t;return _f(r,s,12,i,e),r.mesh(t,n)}function Dm(n,t,e,i){let s=eh(n,e,i,"pants",[[-.22,.083,.092,.36,0],[.014,.141,.145,.55,.03],[.2,.146,.154,.79,.15],[.36,.143,.14,.96,.235],[.45,.141,.139,.93,.28],[.63,.143,.15,1,.36],[.82,.128,.128,.74,.44],[.94,.139,.139,1,.5],[1.14,.107,.107,.74,.54],[1.22,.069,.07,.55,.57]]),r=eh(n,e,i,"pants",[[-.2,.083,.084,.46,.46],[-.047,.138,.134,.86,.52],[.125,.135,.133,1,.6],[.28,.119,.114,.76,.66],[.37,.133,.136,.95,.7],[.51,.13,.123,.88,.75],[.668,.136,.14,1,.84],[.76,.121,.13,.76,.89],[.87,.13,.14,.91,.95],[.91,.116,.128,.6,1]]),o=eh(n,t,i,"sleeve",[[-.28,.036,.04,.86,0],[-.18,.091,.09,1,.04],[-.049,.116,.119,1,.097],[.15,.122,.118,.93,.18],[.26,.114,.114,1,.26],[.45,.111,.119,.91,.31],[.66,.104,.1,.98,.39],[.8,.109,.11,.89,.42],[.92,.1,.095,.83,.46],[1.1,.09,.09,.71,.51],[1.19,.06,.056,.55,.54]]),a=eh(n,t,i,"sleeve",[[-.19,.051,.052,.45,.43],[-.06,.094,.085,.77,.48],[.08,.101,.097,.93,.51],[.22,.092,.095,.79,.58],[.37,.106,.11,1,.66],[.58,.095,.093,.96,.72],[.69,.093,.09,.77,.82],[.79,.098,.1,1,.89],[.95,.084,.08,.89,.96],[.985,.081,.076,.48,1]]);return{upper:o,lower:a,top:s,calf:r}}var li="#101722",pn="#171f34",Mf="#25344a",vf="#374762",$n="#070e1a",bf="#ff6314",rh="#fbfcff",oh="#c2d7e5",Sv="#16f4ff";function wv(){return qe(1024,192,(n,t,e)=>{n.fillStyle="#0bd3cf",n.fillRect(0,0,t,e),Je(n,"#018abb",[0,128,500,65,368,120,1024,4,1024,192,0,192]),Je(n,"#063464",[0,190,192,48,225,77,310,20,376,67,437,43,534,112,678,51,708,74,819,15,930,116,1024,90,1024,192]),Je(n,rh,[0,190,192,48,225,77,310,20,376,67,437,43,534,112,432,64,455,91,393,74,307,32,276,95,284,55,190,108,201,87]),Je(n,rh,[427,170,678,51,708,74,819,15,930,116,812,49,818,67,770,56,733,99,693,87,644,88]),Je(n,bf,[0,146,533,12,213,128,355,92,94,192,0,192]),Je(n,bf,[552,192,939,37,883,80,1024,15,1024,114,779,192]),Je(n,rh,[379,176,612,77,535,142,835,71,614,162,632,145,509,172,548,127]);let i=hi(21550);for(let s=0;s<1440;s++){let r=t*i(),o=e*i();n.fillStyle=s%3?"#ffffff1f":"#06273025",n.fillRect(r,o,i()**4*156,.8+i())}for(let s=0;s<2850;s++){let r=t*i(),o=e*i(),a=i()**4*3+.5;n.fillStyle="rgba(248,253,255,"+i()*.75+")",n.fillRect(r,o,a,a)}for(let s of[-1,1]){let r=512+s*179,o=n.createRadialGradient(r,96,46,r,96,114);o.addColorStop(0,"#06213980"),o.addColorStop(1,"#09264000"),n.fillStyle=o,n.fillRect(r-114,0,228,192)}})}function Ev(n,t,e,i){let s=new $t,r=new $t,o=(c,u,h)=>{let f=W((Math.abs(c)-.755)/.245,0,1),d=Math.sqrt(Math.max(0,1-Math.max(0,(f-.35)/.65)**2));return[c*.932,.045+f*f*.119+h,u*(.152+c*c*.036)*d]};for(let c=0;c<48;c++){let u=c/24-1,h=(c+1)/24-1,f=d=>[o(u,1,d),o(h,1,d),o(h,-1,d),o(u,-1,d)];for(let d of[.01,-.016]){let p=f(d),x=p.map(([m,,g])=>[.5+m/1.87,.5-g/.38]);r.panel(...p,"#ffffff",...x)}for(let d of[-1,1])s.quad(o(u,d,-.016),o(h,d,-.016),o(h,d,.012),o(u,d,.012),Math.abs(u)<.78?$n:oh),s.quad(o(u,d,.014),o(h,d,.014),o(h,d*.94,.014),o(u,d*.94,.014),rh)}let a=wv(),l=new no({map:a,side:he});r.mesh(l,n);for(let{s:c,boot:u}of e){let h=c*.235,f=(x,m,g)=>[c*.324+x*Math.cos(h)+g*Math.sin(h),m,g*Math.cos(h)-x*Math.sin(h)];s.box(c*.324,.068,0,.208,.029,.294,$n,h);for(let x=-3;x<3;x++){let m=(g,y,v)=>f(Math.sin(g*.37)*.112,v,y-Math.cos(g*.37)*.11);for(let[g,y,v]of[[.069,.25,li],[.25,.308,pn],[.308,.322,Sv],[.322,.334,li]]){let _=(b,E)=>m(b,-.057-E*.088,E-.022*(b/3)**2);s.quad(_(x,g),_(x+1,g),_(x+1,y),_(x,y),v)}}let d=_i(u,0,-.135,.019);d.rotation.y=h;let p=new $t;p.rings([[.002,.087,.162,0,.015],[.012,.099,.173,0,.022],[.022,.1,.175,0,.023],[.04,.104,.178,0,.027],[.078,.096,.172,0,.024],[.101,.093,.149,0,.01],[.152,.087,.118,0,-.013],[.209,.099,.105,0,-.02],[.282,.099,.1,0,-.022]],x=>[$n,"#349fab","#52637a",li,pn,li,Mf,pn][x],12);for(let x=0;x<4;x++){let m=.104+x*.024,g=.176-x*.022;p.pipe([-.054,m,g],[.054,m+.02,g-.022],.006,"#8193a9",4)}for(let x of[-1,1]){p.box(x*.098,.13,-.035,.019,.058,.1,li),p.box(x*.107,.136,-.022,.014,.03,.057,oh),p.box(x*.094,.09,-.097,.019,.145,.056,pn,-x*.48);for(let[m,g,y]of[[.109,.132,.054],[.171,.067,.059]])p.pipe([x*.11,m*.55,g-y*1.34],[x*.066,m,g],y*.44,$n,6),p.box(0,m+.003,g,.143,.019,y,li)}p.mesh(i,d)}return s.mesh(t,n)}function Tv(n,t){let e=new $t,i=_i(n);i.scale.set(.92,.96,.94),e.rings([[-.063,.118,.13,0,.02],[-.006,.14,.149,0,.036],[.082,.163,.186,0,.026],[.12,.174,.176,0,.016],[.172,.159,.17]],(f,d)=>d===0||d===15?pn:li,16),e.rings([[.059,.175,.18,0,-.02],[.077,.198,.207,0,-.015],[.142,.215,.227,0,-.005],[.173,.218,.234],[.218,.215,.23],[.27,.193,.21],[.314,.146,.159],[.34,.088,.09],[.35,.026,.028]],f=>f===0?$n:f===1?"#8ea3b7":f===2?"#d8e4ed":"#edf3f9",22),e.rings([[.091,.211,.219,0,-.012],[.102,.219,.224,0,-.011],[.166,.221,.237,0,-.004],[.178,.222,.237,0,-.004]],f=>f===1?li:pn,24),e.box(0,.132,-.238,.041,.105,.023,$n),e.box(0,.132,-.251,.027,.054,.008,vf);for(let f of[-1,1]){e.ball(f*.163,.054,-.005,.038,.083,.085,li,10,5),e.pipe([f*.177,.088,.097],[f*.112,-.022,.128],.013,pn,5),e.pipe([f*.163,.106,.112],[f*.132,.075,.162],.007,oh,4),e.pipe([f*.066,.336,.078],[f*.064,.348,-.043],.011,li,6),e.pipe([f*.067,.348,-.044],[f*.075,.314,-.135],.011,li,6),e.pipe([f*.119,.307,.072],[f*.125,.312,-.058],.009,pn,5),e.pipe([f*.041,.249,-.216],[f*.11,.241,-.19],.009,pn,5),e.pipe([f*.136,.215,-.181],[f*.189,.216,-.106],.007,li,5),e.box(f*.216,.135,.024,.024,.052,.067,"#9cbacf",-f*.17),e.box(f*.226,.135,.024,.013,.026,.035,$n,-f*.17);for(let d=0;d<3;d++){let p=.075+.021*d;e.pipe([f*p,.113,-.232+p*p*2.22],[f*(p-.018),.153,-.241+p*p*2.14],.005,oh,4)}}let s=new $t,r=(f,d,p)=>{let x=f/10,m=1.32*x,g=p+.012*(1-d*d),y=.044*Math.max(0,1-Math.abs(x)*4.3)*(1-d)**2*.25;return[(.21+g)*Math.sin(m),.149+d*(.061-.013*x**6)+y,.04+(.216+g)*Math.cos(m)]},o=[[-1,"#043249"],[-.75,"#066996"],[-.17,"#30cee2"],[.25,"#61ffff"],[.84,"#12bfe2"],[1,"#073c5d"]];for(let f=-10;f<10;f++){for(let[d,p,x]of[[.006,1.32,$n],[.015,1.14,"#829fae"]])e.quad(r(f,-p,d),r(f+1,-p,d),r(f+1,p,d),r(f,p,d),x);for(let d=1;d<o.length;d++)for(let[p,x]of[[f,d-1],[f+1,d-1],[f+1,d],[f+1,d],[f,d],[f,d-1]]){let[m,g]=o[x];s.vertex(r(p,m,.021),g,[.5+.033*p,.46+.29*m])}}e.mesh(t,i);let a=s.mesh(new de({vertexColors:!0,side:he}),i),l=a.geometry.attributes.uv,c=l.array.slice(),u=new U,h=new U;return a.onBeforeRender=(f,d,p)=>{if(!a.material.map)return;let x=a.matrixWorld;u.setFromMatrixPosition(x).sub(p.position).normalize();let m=.146*u.dot(h.setFromMatrixColumn(x,0).normalize()),g=.132*u.dot(h.setFromMatrixColumn(x,1).normalize());for(let y=0;y<l.count;y++)l.setXY(y,c[y*2]+m,c[y*2+1]+g);l.needsUpdate=!0},a.material}var Ta=new U(0,1,0),Ki=new U;function ih(n,t,e){n.position.copy(t),Ki.subVectors(e,t),n.scale.y=Ki.length(),n.quaternion.setFromUnitVectors(Ta,Ki.normalize())}function Av(n,t,e){let i=new $t;i.rings([[-.066,.081,.077],[-.038,.083,.082],[-.023,.072,.069],[.001,.073,.068],[.018,.071,.069],[.078,.077,.061],[.121,.071,.058],[.16,.063,.049,0,.008],[.18,.04,.038,0,.016]],s=>[li,vf,$n,Mf,li,pn,li,li][s],10),i.pipe([-.042*e,.036,.025],[-.072*e,.107,.048],.037,pn,7,.029),i.ball(-.07*e,.108,.046,.03,.027,.03,li,7,3);for(let s of[-1,1])i.pipe([s*.04,.05,-.056],[s*.039,.104,-.055],.004,vf,4);return i.mesh(t,n)}var Ea=new U,nh=new U,yr=new U,sh=new U,bo=new Ae,Mo=new Ae,ws=new Ae;function Rv(n,t){let{frame:e,spin:i,body:s,head:r,limbs:o}=n,a=t.fall,l=a.p,c=a.recovery?.weight??1;a.loose?Ea.copy(a.centroid):Sa.position(l,a.deck,Ea),Qc.position(l,a.body,nh),i.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(i.matrixWorld),yr.x-=t.course.center(t.s)+t.x,yr.y-=t.course.slope(t.s)+t.h,yr.z+=t.s,Mo.setFromRotationMatrix(i.matrixWorld).invert(),yr.applyQuaternion(Mo),Mo.multiply(a.surface),e.quaternion.multiplyQuaternions(Mo,a.recovery?.deck||a.deck),e.position.lerp(Ki.copy(Ea).applyQuaternion(Mo).sub(yr),c),bo.copy(a.deck).invert(),s.position.lerp(Ki.subVectors(nh,Ea).applyQuaternion(bo),c),a.recovery?s.quaternion.copy(a.recovery.body):s.quaternion.multiplyQuaternions(bo,a.body),Ki.subVectors(l[dn],nh).applyQuaternion(ws.copy(a.body).invert()),Ki.sub(r.position).normalize(),ws.setFromUnitVectors(Ta,Ki),ws.multiply(bo.setFromAxisAngle(Ta,.48)),r.quaternion.slerp(ws,c),bo.copy(a.deck).invert();function u(h,f){h.lerp(Ki.subVectors(l[f],Ea).applyQuaternion(bo),c)}for(let h=0;h<2;h++){let f=o[h];u(f.hip,gr[h]),u(f.knee,Yn[h]),a.loose&&(u(f.ankle,Hi[h]),f.boot.position.copy(f.ankle),ws.setFromUnitVectors(Ta,Ki.subVectors(f.knee,f.ankle).normalize()),f.boot.quaternion.slerp(ws,c)),u(f.shoulder,Zc[h]),u(f.elbow,Kc[h]),u(f.wrist,Ma[h])}if(c<1){sh.copy(Ta).applyQuaternion(Mo);let h=yr.add(e.position).dot(sh),f=Ki.copy(sh).applyQuaternion(ws.copy(e.quaternion).invert()),d=nh.set(0,.133,.02).applyQuaternion(r.quaternion).add(r.position).applyQuaternion(s.quaternion).add(s.position),p=Math.min(s.position.dot(f)-.14,d.dot(f)-.18);a.loose||(p=Math.min(p,.104*f.y-.916*Math.abs(f.x)-.15*Math.abs(f.z)-.029,.048*f.y-.73*Math.abs(f.x)-.15*Math.abs(f.z)-.03));for(let x of o)p=Math.min(p,x.ankle.dot(f)-.15,x.knee.dot(f)-.13,x.wrist.dot(f)-.1,x.elbow.dot(f)-.1,x.shoulder.dot(f)-.15);h+p<0&&e.position.addScaledVector(sh,-h-p)}if(a.loose){let{position:h,orientation:f}=a.loose,{deck:d}=n;d.position.copy(h).sub(Ki.set(0,xa,0).applyQuaternion(f)),e.worldToLocal(d.position),d.quaternion.copy(e.getWorldQuaternion(ws).invert()).multiply(f)}}var So=class extends po{constructor(t){super(t);let e=new no({side:he,vertexColors:!0,flatShading:!1}),i=e.clone();i.side=Ei,Ev(this.deck,e,this.limbs,i),this.shell=e.clone(),this.pants=e.clone(),this.shell.side=this.pants.side=Ei,this.shell.userData.mipScale=this.pants.userData.mipScale=.34,this.shell.color.set(bf),this.pants.color.set(Mf),Lm(this.body,this.shell,e),this.lens=Tv(this.head,i);for(let s of this.limbs)Object.assign(s,Dm(this.rig,this.shell,this.pants,s.s)),s.glove=Av(this.rig,i,s.s)}reflect(t){this.lens.map?.image!==t.image&&(this.lens.map?.dispose(),this.lens.map=new Pe(t.image),this.lens.map.colorSpace=ze,this.lens.map.needsUpdate=!0,this.lens.color.setRGB(2.65,1.8,1.38),this.lens.needsUpdate=!0)}dress(t){for(let e of[this.shell,this.pants])e.map=t,e.color.setRGB(1.22,1.17,1.12),e.needsUpdate=!0}update(t,e){super.update(t,e),t.fall&&Rv(this,t);for(let i of this.limbs)ih(i.top,i.hip,i.knee),ih(i.calf,i.knee,i.ankle),ih(i.upper,i.shoulder,i.elbow),ih(i.lower,i.elbow,i.wrist),i.glove.position.copy(i.wrist),i.glove.quaternion.copy(i.lower.quaternion)}};var Cv={Spin:"Tap Z for one full turn. Steer left to spin the other way.",Backflip:"Tap X to flip backwards. Tap again after one turn for a double.",Frontflip:"Tap V for each frontflip. Leave enough airtime to finish.",Cork:"Tap both together. Wait for the rotation to finish before repeating.","Orbit spin":"Spin while the board circles you. Finish before starting another special.","Rail 360":"Tap Z for one rotation on the rail. You can finish it on the way out."},Pv=[["Spin","Z","Hold for more rotations. Steer left to spin the other way.",{spin:1}],["Backflip","X","Tuck and flip backwards. Hold X for doubles and triples.",{flip:1}],["Frontflip","V","Tip over the nose. Hold V to keep flipping forward.",{flip:-1}],["Indy","C","Reach between your boots. Hold the grab for more points.",{grab:"Indy"}],["Tail grab","\u2190 C","Steer left and reach back for the tail.",{grab:"Tail grab"}],["Nose grab","\u2192 C","Steer right and reach for the nose of the board.",{grab:"Nose grab"}],["Melon","\u2191 C","Tuck and use your front hand to grab the heel edge.",{grab:"Melon"}],["Stalefish","\u2193 C","Brake and grab the heel edge with your back hand.",{grab:"Stalefish"}]],Iv=is.map((n,t)=>[n.name,String(t+1),n.hint,{special:n.id}]),Lv=[["Cork","Z X","Spin and backflip together. Hold both to add more turns.",{spin:1,flip:1}],["Misty","Z V","Combine a spin and a frontflip to pitch forward off axis.",{spin:1,flip:-1}],["Rodeo","\u2190 Z X","Steer left, spin and backflip together for a reverse cork.",{spin:-1,flip:1}],["McTwist","\u2190 Z V","Steer left and mix a reverse spin with a frontflip.",{spin:-1,flip:-1}],["Rewind flip","X \u2192 V","Tap X, then tap V in the same jump to reverse your rotation.",{rewind:!0}],["Grabbed cork","Z X C","Hold a grab during a cork. Change direction to switch grabs.",{spin:1,flip:1,grab:"Indy"}],["Orbit spin","Z 4","Spin while your board circles you. Tap another number to queue a move.",{spin:1,special:"orbit"}],["Vortex misty","Z V 8","Stack a forward flip, a spin and a vortex. Tap Space in the air to go higher.",{spin:1,flip:-1,special:"vortex"}]],wf=[["Boardslide","Auto","Ride straight onto the rail. The board turns sideways and lines up for you.",{}],["Rail 360","Z","Spin a full turn without leaving the rail. Hold for a second rotation.",{spin:1}],["Tail press","X","Balance on the tail and lift the nose. Hold X to flip as you leave.",{press:1}],["Nose press","V","Shift your weight forward to press the nose. Try switching to X halfway.",{press:-1}],["Grab slide","C","Crouch low to grab the edge of your board while sliding.",{grab:"Indy"}],["Handplant","B","Kick up onto your hands. Pop off early to finish the move in the air.",{special:"hand"}],["Inverted 360","Z B","Spin while upside down on a rail. The rotation carries into your jump.",{special:"hand",spin:1}],["Press to flip","X Space","Hold a tail press and tap Space to pop into a backflip.",{press:1,pop:!0}]],km=[["Basics",Pv,"Tap once or hold to repeat. Your board levels out to land."],["Wild",Iv,"Hold B to chain wild tricks or tap the numbers in any order."],["Combos",Lv,"Mix moves on one jump. Tap Space in the air for a second boost."],["Rails",wf,"Steer onto a rail to slide. Use Space to launch and finish your combo in the air."]],Dv=[...km.slice(0,3),["Rails",[["Gap grind","G","Tap G on the wall to catch the lit rail. Ride off for a backflip into the next pipe.",{gap:!0,pop:!0}],["Rail hop","G","Tap G on a rail to flip onto the pink line. Aim with \u2190 or \u2192. A gold hop clears an extra crossing.",{gap:!0,hop:!0,pop:!0}],...wf.slice(1,3),...wf.slice(4,-1),["Nose to flip","V Space","Press V on the rail, then hit Space on gold to launch a frontflip.",{gap:!0,press:-1,pop:!0,flip:-1}]],"Holding G? Tap Space to hop. Release G and tap Space to drop into the next pipe."]],kv={center:()=>0,slope:()=>0,bank:()=>0},Uv={s:-5,len:10,curve:!1};function Sf(n=!1,t=!1){let e=new ii;function i(s,r,o,a,l=0,c=6.5,u=0){let h=new be(new gs(r,o,c),new de({color:s}));h.position.set(l,a,u),e.add(h)}i(t?"#bb1b81":n?"#15617d":"#6639d8",1.26,.35,-.24),i("#091832",1.28,.1,-.05);for(let s of[-1,1])i(t?"#ff69cb":n?"#47ffdb":"#ffe31e",.14,.021,.004,s*.57);return n&&!t&&i("#ffd610",1.29,.18,-.07,0,1.82,-2.34),e}var Aa=n=>Oe*(n*.55+Bt(n)*.45),Ef=class{constructor(t){this.canvas=document.createElement("canvas"),this.canvas.setAttribute("aria-hidden","true"),this.draw=new vo(this.canvas),this.draw.setSize(560,346),this.scene=new Js,this.scene.fog=new Ks("#b5ddf8",32,120);let e=new vs(16777215,1);e.position.set(5,8,-4),this.scene.add(e),this.sky=new Image,this.sky.src=t("clouds.webp");let i=new Pe(this.sky);i.repeat.set(.69,.93),i.offset.set(.14,.055),this.scene.background=i,this.camera=new ei(36,560/346,.05,28),this.camera.position.set(.5,1.22,-4.91),this.camera.lookAt(0,.81,0),this.rider=new So(this.scene),new tr().load(t("shell.webp"),s=>{s.colorSpace=ze,this.rider.dress(s),this.refresh?.()}),this.ride=new yo(kv),this.flight=Ja("xl",!1),this.grind=ss(),this.rail=Sf(),this.gap=Sf(!0),this.target=Sf(!0,!0),this.scene.add(this.rail,this.gap,this.target)}render(t,e,i){if(!this.sky.naturalWidth)return;let s=W((e-.105)/.79,0,1),r=t.hop?0:t.gap?.21:0,o=t.hop?.23:t.gap?.55:.29,a=t.hop?.77:1,l=s<r,c=!!t.pop&&s>o&&(s<a||!t.hop),u=i&&!c&&!l,h=this.ride;if(h.rail=u?Uv:null,h.grind=u?this.grind:null,h.air=u?null:this.flight,this.rider.slide=u?1:0,this.rider.rise=u?0:1,this.rail.visible=i&&!t.gap,this.gap.visible=!!t.gap,this.target.visible=!!t.hop,this.gap.position.set(0,0,0),this.gap.rotation.y=0,t.hop){let p=Bt(W((s-o)/(a-o),0,1)),x=(s-.5)*7.4;this.gap.rotation.y=.42,this.target.rotation.y=-.42,this.gap.position.set(Math.tan(.42)*(x+3.8)-p*3.4,0,x+3.8),this.target.position.set(-Math.tan(.42)*(x-3.8)+(1-p)*3.4,0,x-3.8)}else t.gap&&(this.gap.position.z=6.5*((s-r)/(o-r)-.5));l?s/=r:c?s=(s-o)/(a-o):t.gap&&(s=W((s-r)/(o-r),0,1)),this.rail.position.z=c?6.9*s:0,h.h=l||c?Math.sin(s*Math.PI)*(t.gap?1:.7):0,this.camera.position.set(t.gap?3.65:i?1.92:.5,(i?1.72:1.22)+h.h,t.gap?-3.86:-4.91),this.camera.lookAt(0,(i?.75:.81)+h.h,0);let f=u?h.grind:h.air;u?f.press=(t.press||0)*Bt(Math.min(1,s*(t.pop?6:4),t.pop?1:(1-s)*4)):f.entryPress=c&&t.press||0;let d=t.rewind?s<.5?Aa(s*2):-Aa(s*2-1):(t.flip||0)*Aa(s);f.spin.angle=(t.spin||0)*Aa(s),f.spin.duration=t.spin?1:0,u||(f.flip.angle=l?0:c?(t.flip||1)*Aa(s):d,f.flip.duration=f.flip.angle?1:0),f.grip=t.grab,f.gripPose=t.grab?Bt(Math.min(1,s*4,(1-s)*4)):0,f.special=ns[t.special],f.specialTime=s,f.specialLength=1,f.t=c?s:e*Oe/4,h.time=e*Oe/4,this.rider.update(this.ride,1/30),this.rider.reflect(this.scene.background),this.draw.render(this.scene,this.camera)}},Es;function Um(n,t,e=!1){let i=e?Dv:km;Es??(Es=new Ef(n));let s=b=>document.getElementById(b),r=s("bookTabs"),o=s("bookList"),a=s("screen"),l=s("bookMotion"),c=s("previewTime");a.prepend(Es.canvas);let u=1,h=0,f,d,p,x=!t.lowMotion;function m(){Es.render(i[u][1][h][3],f,u===3),c.style.transform="scaleX("+f+")"}function g(b){x&&b-d>=1e3/40&&(f=(f+Math.min(b-d,100)/(u===2||u===3?2640:2150))%1,d=b,m()),x&&(p=requestAnimationFrame(g))}function y(b){h=b;let[E,A,I]=i[u][1][h];s("previewName").textContent=E,s("previewKeys").textContent=A,s("previewDesc").textContent=t.difficulty==="pro"&&Cv[E]||I,[...o.children].forEach((S,M)=>S.setAttribute("aria-pressed",M===h)),f=x?0:.45,d=performance.now(),m()}function v(b,E=0){u=b;let[,A,I]=i[u];[...r.children].forEach((S,M)=>S.setAttribute("aria-pressed",b===M)),s("bookHint").textContent=t.difficulty==="pro"?"Tap once per move. Finish, release, then land on green. A boost can save a late trick.":t.difficulty==="sport"&&b===0?"Hold to repeat. Release before landing. Gold earns 25% extra.":I,o.innerHTML=A.map(([S,M])=>`<button><span>${S}</span><kbd>${M}</kbd></button>`).join(""),[...o.children].forEach((S,M)=>S.onclick=()=>y(M)),y(E)}function _(){l.setAttribute("aria-label",x?"Pause demo":"Play demo"),l.innerHTML=`<svg><use href="#i-${x?"pause":"play"}"/></svg>`,cancelAnimationFrame(p),d=performance.now(),x&&(p=requestAnimationFrame(g))}return l.onclick=()=>{x=!x,_()},r.innerHTML=i.map(([b])=>"<button>"+b+"</button>").join(""),[...r.children].forEach((b,E)=>b.onclick=()=>v(E)),Es.refresh=Es.sky.onload=m,e?v(3):v(1,3),_(),{stop(){cancelAnimationFrame(p),Es.refresh=Es.sky.onload=null},key(b){let E=Number(b.match(/^(?:Digit|Numpad)([1-8])$/)?.[1]),A=["KeyZ","KeyX","KeyV","KeyC"].indexOf(b);if(e&&b==="KeyG")v(3);else if(E)v(1,E-1);else if(A!==-1)v(0,A);else if(b==="KeyB")v(1,u===1?(h+1)%8:3);else if(b==="ArrowDown"||b==="ArrowUp")y((h+(b==="ArrowDown"?1:7))%8);else if(b==="ArrowLeft"||b==="ArrowRight")v((u+(b==="ArrowRight"?1:i.length-1))%i.length);else return!1;return!0}}}var Bm=Math.round(5/Ci),_r=3*Bm+1,Nm=(n,t)=>Object.assign(Object.create(Object.getPrototypeOf(n)),n,t),Fm=(n,t)=>t?.size===n.size?t:new Set(n);function ah(n,t){let{air:e,grind:i,pipe:s}=n;return Nm(n,{collected:Fm(n.collected,t?.course===n.course?t.collected:null),flow:n.flow&&{...n.flow},taps:{...n.taps},spent:{...n.spent},stats:{...n.stats},bank:{...n.bank},parkStats:n.parkStats&&{...n.parkStats},ramp:n.ramp&&{...n.ramp},air:e&&{...e,spin:{...e.spin},flip:{...e.flip},grabs:e.grabs.slice(),tricks:e.tricks.slice(),queue:e.queue.slice(),...e.approach&&{approach:{...e.approach}}},grind:i&&{...i,spin:{...i.spin},moves:i.moves.slice(),...i.incoming&&{incoming:{...i.incoming,queue:i.incoming.queue.slice()}}},pipe:s&&Nm(s,{visited:Fm(s.visited,t?.pipe?.visited)})})}var lh=class{constructor(t,e){this.buffer=new Array(_r),this.head=-1,this.size=0,this.record(t,e)}get steps(){return Math.min(Bm,this.size-1)}at(t){return this.buffer[(this.head-Math.min(this.size-1,Math.max(0,t))+_r)%_r]}record(t,e){if(t.finished)return;let i=ah(t,this.buffer[this.head]?.ride);this.head=(this.head+1)%_r,this.size=Math.min(_r,this.size+1),this.buffer[this.head]={ride:i,start:e.start.slice(),flight:e.flight,flightEnd:e.flight?.length,last:e.last,lastEnd:e.last?.frames.length,best:e.best,bestEnd:e.best?.frames.length,longest:e.longest,remaining:e.remaining}}restore(t,e){let i=this.steps;if(!i)return 0;let s=this.at(i);Object.assign(t,ah(s.ride)),e.start=s.start.slice(),e.flight=s.flight,e.last=s.last,e.best=s.best,e.longest=s.longest,e.remaining=s.remaining,e.flight&&(e.flight.length=s.flightEnd),e.last&&(e.last.frames.length=s.lastEnd),e.best&&(e.best.frames.length=s.bestEnd);for(let r=0;r<i;r++)this.buffer[this.head]=void 0,this.head=(this.head+_r-1)%_r;return this.size-=i,i*Ci}};function Tf(n){let{course:t,s:e,x:i,h:s,vh:r,time:o,turn:a,squat:l,brake:c,tuck:u,rail:h,air:f}=n,d=n.ramp?{...n.ramp}:null,p=f&&{t:f.t,hop:f.approach?.hop,railYaw:f.railYaw,kickTime:f.kickTime,grip:f.grip,gripPose:f.gripPose,spin:{...f.spin},flip:{...f.flip},special:f.special,specialTime:f.specialTime,specialLength:f.specialLength,boosted:f.boosted,transfer:f.transfer,alley:f.alley,combo:f.combo,move:f.move,entryPress:f.entryPress,edge:f.edge},x=n.grind&&{...n.grind,moves:[...n.grind.moves],spin:{...n.grind.spin}},m=n.pipe&&{angle:n.pipe.angle,crouch:n.pipe.crouch,height:n.pipe.height,direction:n.pipe.direction,lane:n.pipe.lane};return{course:t,first:n.first,s:e,x:i,h:s,vh:r,time:o,turn:a,squat:l,brake:c,tuck:u,rail:h,air:p,grind:x,ramp:d,pipe:m,preview:n.flow?.next,crash:n.crash,fall:n.fall}}var hh=class{constructor(){this.start=[],this.flight=null,this.last=this.best=this.longest=null,this.remaining=0}event(t,e){if(t==="jump"||t==="stunt")this.flight=this.start,this.start=[],this.remaining=0;else if(t==="crash"){let i=(this.flight||this.start).slice(-Math.round(1.85/Ci)),s=i.at(-1);s&&(this.last={frames:i,fall:e,wall:s.pipe?{side:s.pipe.direction,transfer:s.air?.transfer}:null}),this.start=[],this.flight=null,this.remaining=0}else t==="score"&&e.moves&&this.flight?.length&&(this.last={frames:this.flight,...e},(!this.best||this.last.pts>this.best.pts)&&(this.best=this.last),this.flight=null,this.remaining=e.wall?85:34)}playable(t){if(!t.fall||!this.last?.fall)return this.last;let e=ah(t);e.emit=()=>{};let i=this.last.frames.slice();for(;e.fall;)e.step(Ci),e.fall&&i.push(Tf(e));return{...this.last,frames:i}}rememberFall(t){(!this.longest||t.frames.at(-1).fall.distance>this.longest.frames.at(-1).fall.distance||t.fall===this.longest.fall&&t.frames.length>this.longest.frames.length)&&(this.longest=t)}record(t){if(t.crash){this.last?.fall&&(this.last.frames.push(Tf(t)),this.longest!==this.last&&this.rememberFall(this.last));return}if(t.finished&&!this.remaining)return;let e=Tf(t);(t.air||t.rail?.bridge||t.rail?.stunt)&&this.flight?this.flight.push(e):(this.flight=null,this.start.push(e),!t.rail&&this.start.length>(t.pipe?100:28)&&this.start.shift(),this.remaining>0&&(this.last.frames.push(e),this.remaining--))}},Ve=n=>document.getElementById(n),Om=["Orbit","Side","Chase"],ch=[.25,.5,1],Nv=["\xBC\xD7","\xBD\xD7","1\xD7"],zm=(n,t)=>{n.textContent!==t&&(n.textContent=t)},uh=class{constructor(t,e,i,s,r){this.mountain=t,this.clip=e,this.side=e.stunt?.hand||(e.wall?-e.wall.side:e.frames[0].x>0?-1:1),this.fallSide=e.fall&&e.frames.at(-1).pipe?.direction,this.exit=s,this.onImpact=r,this.camera=t.settings.lowMotion?1:0,this.speed=1,this.time=0,this.duration=(e.frames.length-1)*Ci,this.scrub=Ve("timeline"),this.scrub.max=e.frames.length-1,this.scrub.oninput=()=>{this.pause(),this.seek(this.scrub.valueAsNumber*Ci)};let o=Ve("filmParts");if(e.fall){let{reason:a,rail:l,bonus:c}=e.fall;Ve("filmName").textContent=l?"Rail wipeout":"Wipeout",Ve("filmStats").textContent=Lo[a],Ve("filmPoints").textContent=c?"\u2212"+c.toLocaleString("en-US")+" bonus":"Combo broken";let u=e.frames.at(-1).fall,h=u?.stoppedAt?"  \xB7  "+u.stoppedAt.toFixed(2)+" s to stop":"";o.textContent=u?Math.round(u.distance)+" m tumble  \xB7  "+u.contacts.length+(u.contacts.length===1?" impact":" impacts")+h:"Rewind five seconds to try again"}else{let a=e.wall?.transfer,l=e.wall?.rail?.rails;Ve("filmName").textContent=e.stunt?e.stunt.name:e.gap?e.gap.name+" \xB7 "+e.gap.width+" m":a?"Pipe "+(a.from+1)+" \u2192 "+(a.to+1)+" \xB7 "+(l>1?l+" rails":a.rail?a.rail.name:a.distance+" m"):i?"Best trick":"Last trick",Ve("filmPoints").textContent="+"+e.pts.toLocaleString("en-US"),o.textContent=Uo(e.parts).join(" + "),Ve("filmStats").textContent=e.moves+(e.moves===1?" move":" moves")+"  \xB7  "+e.time.toFixed(2)+" s air"+(e.wall?"  \xB7  "+e.wall.above.toFixed(1)+" m":"")}o.classList.toggle("long",o.textContent.length>130),o.scrollTop=0,Ve("exitReplay").onclick=s,Ve("replayPlay").onclick=()=>this.toggle(),Ve("angle").onclick=()=>this.view(),Ve("rate").onclick=()=>this.rate(),this.mountain.beginReplay(),this.buttons(),this.seek(0),this.play(),Ve("replayPlay").focus({preventScroll:!0})}buttons(){let t=this.playing?"Pause replay":"Play replay";Ve("replayPlay").setAttribute("aria-label",t),Ve("replayPlay").innerHTML=`<svg><use href="#i-${this.playing?"pause":"play"}"/></svg>`,Ve("angleName").textContent=Om[this.camera],Ve("rate").textContent=Nv[this.speed],Ve("rate").setAttribute("aria-label","Playback speed, "+ch[this.speed]+" times")}seek(t){this.time=W(t,0,this.duration);let e=Math.round(this.time/Ci);this.scrub.value=e,this.scrub.style.setProperty("--progress",this.time/this.duration*100+"%"),this.scrub.setAttribute("aria-valuetext",this.time.toFixed(2)+" seconds");let i=this.clip.frames[e],s=i.air,r=i.grind?No(i.grind,!0).join(" + ")||"Boardslide":"";i.rail?.stunt&&(r=i.rail.name+" \xB7 "+Math.floor(i.grind.distance)+" m"+(r==="Boardslide"?"":" \xB7 "+r)),i.rail?.bridge&&(r=i.rail.name+" \xB7 "+Math.floor(i.grind.distance)+" m \xB7 "+r),s&&(r=[Ir(s,!0),s.gripPose>.26?s.grip:"",s.special?.name].filter(Boolean).join(" + "),s.hop&&(r=(r?r+" \u2192 ":"Hop to ")+s.transfer.rail.name),!r&&s.transfer&&(r=s.transfer.steps===2?"Double transfer":"Transfer"),r||(r=s.combo?"Landing":"Takeoff")),i.crash&&(r=i.fall.loose&&!i.fall.stoppedAt?"Board off!":"Wipeout!"),zm(Ve("filmMove"),r),zm(Ve("filmClock"),this.time.toFixed(2)+" s"),this.mountain.renderReplay(i,this.time/this.duration,this.camera,this.side,this.clip.wall?.transfer,this.clip.stunt,this.fallSide)}view(){this.camera=(this.camera+1)%Om.length,this.buttons(),this.seek(this.time)}rate(){this.speed=(this.speed+1)%ch.length,this.buttons()}play(){if(this.playing)return;this.time>=this.duration&&(this.time=0),this.playing=!0,this.buttons();let t=performance.now(),e=i=>{if(!this.playing)return;let s=this.time+W(i-t,0,100)*.001*ch[this.speed];if(t=i,this.clip.fall){let r=this.clip.frames.at(-1).fall;for(let o of r.impacts){let a=this.duration-r.age+o.time;this.time<a&&s>=a&&this.onImpact?.(o,ch[this.speed])}}this.seek(s),s>=this.duration?this.pause():this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}pause(){this.playing=!1,cancelAnimationFrame(this.raf),this.buttons()}toggle(){this.playing?this.pause():this.play()}key(t){let e=t.code;if(!(e==="Tab"||e==="Enter"||e==="NumpadEnter")){if(t.preventDefault(),e==="ArrowLeft"||e==="ArrowRight"){this.pause(),this.seek(this.time+(e==="ArrowLeft"?-.075:.075));return}t.repeat||((e==="Escape"||e==="KeyY")&&this.exit(),(e==="Space"||e==="KeyP")&&this.toggle(),e==="KeyC"&&this.view(),e==="KeyS"&&this.rate(),(e==="Home"||e==="End")&&(this.pause(),this.seek(e==="Home"?0:this.duration)))}}close(){this.pause();for(let t of["exitReplay","replayPlay","angle","rate"])Ve(t).onclick=null;this.scrub.oninput=null,this.mountain.endReplay()}};var Fv=[[5.6,4.7,-4.3],[-6,3.55,-3.3],[4.5,6,-3],[5.2,6,-3.7],[5.6,6,-3],[-5.8,4.6,-3.5],[-6,4.35,-3.6]],Ts=n=>Fv[n.index];function Hm(n,t){let e=t.index===1||t.index>=5,i=t.index===2||t.index===4,{key:s,back:r,ambient:o}=n;s.position.set(...Ts(t)),s.color.set(t.sun),s.intensity=i?2.36:e?3.67:3.12,o.color.set(i?"#bcdafe":e?"#ffedfc":"#eaf4ff"),o.groundColor.set(i?"#7c9adc":e?"#a6b6de":"#b6cefc"),o.intensity=i?1.63:1.94,r.position.set(-s.position.x,1.7,2.6),r.color.set(i?"#88eaff":e?"#c3d9ff":"#e2f3ff"),r.intensity=i?1.35:1.1}var Bv=[[.8596,.7633,.54,"#ffecd2",.28],[.0752,.3644,.72,"#ffa056",.48],null,null,[.8492,.7179,.39,"#bed8ff",.25],[.1903,.4518,.61,"#ffad62",.45],[.0777,.7852,.6,"#ffb673",.37]],fh=class{constructor(t){let e=qe(128,128,s=>{let r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#fff"),r.addColorStop(.068,"#ffffffcb"),r.addColorStop(.18,"#ffffff6a"),r.addColorStop(.49,"#ffffff25"),r.addColorStop(1,"#ffffff00"),s.fillStyle=r,s.fillRect(0,0,128,128)}),i=new de({map:e,blending:ln,transparent:!0,depthWrite:!1,fog:!1});this.mist=new be(new Ri(1,1),i),this.mist.renderOrder=-2,t.add(this.mist)}update(t,e,i){let{mist:s}=this;s.visible=!1;let r=Bv[t.index];if(!r)return;let[o,a,l,c,u]=r,h=(o-i.offset.x)/i.repeat.x-.5,f=(a-i.offset.y)/i.repeat.y-.5;if(Math.abs(h)>.5+l*.5/e.aspect||Math.abs(f)>.5+l*.5)return;let d=68,p=2*d/e.projectionMatrix.elements[5];s.visible=!0,s.position.set(h*e.aspect*p,f*p,-d).applyQuaternion(e.quaternion).add(e.position),s.quaternion.copy(e.quaternion),s.scale.setScalar(p*l),s.material.color.set(c),s.material.opacity=u}};function Vm(n,t,e){let i=Math.abs(t),s=W((i-12.7)*.165,0,1),r=Math.sign(t*Ts(n)[0]),o=.036*Math.sin(.31*t-.097*e)+.034*Math.sin(.17*t+.268*e),a=.5+.28*Math.cos(.181*t+.076*e)+.22*Math.sin(.114*t-.126*e),l=Bt(W((i-5)/14,0,1)),u=(n.index===2?.55:n.index===1?.22:.23)+o+a*(.11+.13*l);return u+=l*(.23+.077*Math.sin(e*.31))+(r>0?.44:-.35)*s,(n.index===1||n.megaPark)&&(u+=.26*Bt(W((a-.56)*2.6,0,1))),n.index===2&&(u-=.38*Math.exp(-((e%80-39)**2/250+t*t/110))),jt(n.snow,n.shade,W(u,0,1))}function Gm(n,t,e,i,s){let[r,o]=Ts(n),a=e+(26-t*Math.sign(r))*o/Math.abs(r)-18,l=Bt(W((a+4)/8,0,1)),c=Math.cos(i)*o-Math.sin(i)*r,u=W(c/Math.hypot(r,o),0,1),h=n.index===4?.18*Math.cos(s*.157-t*.058):0,f=.92-(.2+.69*u)*l+h+.035*Math.sin(s*.32+t*.25);return jt(n.snow,n.shade,W(f,0,1))}function Wm(n,t){n.uniforms.sunVector={value:t.position},n.vertexShader=`varying vec3 toCamera;
`+n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      toCamera=cameraPosition-(modelMatrix*vec4(transformed,1.)).xyz;`),n.fragmentShader=`varying vec3 toCamera; uniform vec3 sunVector;
`+n.fragmentShader.replace("#include <map_fragment>",`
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
    `)}function qm(n,t){n.uniforms.sunVector={value:t.position},n.vertexShader=`varying vec3 parkPosition;
`+n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      // mvPosition already includes per-instance transforms.
      parkPosition=cameraPosition+(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;`),n.fragmentShader=`varying vec3 parkPosition; uniform vec3 sunVector;
`+n.fragmentShader.replace("#include <map_fragment>",`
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
    `)}var vr="#1d2c40",Ov="#99aac2",Ra="#ffb11b",zv="#55ffe0",Xm={front:"#8492a7",side:"#374963",top:"#e3ecf7"},As=25;function Ca(n,t,e){let{x:i,s,h:r}=Di(t,e),{dx:o}=el(t,e),a=1/Math.hypot(1,o);return(l,c=0)=>[i+l*a,n.slope(s)+r+c,-s+l*o*a]}function Hv(n,t,e,i){let s=Ca(e,i,0),r=jt(i.color,vr,.34),o=e.bank(i.mid),a=Ut.gap/2-(Ut.radius-o)/1.75-.04,[l,c,u]=Ts(e),h=(p,x)=>[i.mid+W(p-i.mid,-a,a),o+e.slope(x)+.055,-x],f=(p,x)=>{let{x:m,h:g,s:y}=Di(i,p),v=(g-o)/(c+e.slope(u));return h(m-l*v+x*.64,y+u*v)},d="#2f3966";for(let p=1;p<=As;p++){let x=p/As,m=(p-1)/As,g=Ca(e,i,x),y=m>=ki,v=.43+.29*Math.cos((x-.5)*8+i.dir);n.finish("steel",s(-.34),s(.34),g(.34),g(-.34),y?Ra:jt(vr,"#abbaca",v),zi(p-1),zi(p));for(let _ of[-1,1]){let b=_*.34,E=_*.44,A=_===1?Ov:"#f4f7ff";n.quad(s(b),s(E,-.075),g(E,-.075),g(b),y?"#ffec8b":A),n.finish("paint",s(E,-.075),s(b,-.42),g(b,-.42),g(E,-.075),y?Ra:r,zi(p-1),zi(p))}if(p===1||p===As){let _=p===1?s:g;n.quad(_(-.44),_(.44),_(.34,-.42),_(-.34,-.42),y?Ra:vr)}t.band(f(m,-1),f(m,1),f(x,1),f(x,-1),d),s=g}for(let p of[.04,.28,.5,.72,.96]){if(i.dir<0&&p===.5)continue;let{x,s:m,h:g}=Di(i,p),y=e.slope(m)+e.bank(x),v=e.slope(m)+g-.31;n.box(x,(v+y)*.5,-m,.28,v-y,.3,Xm),n.box(x,y+.08,-m,.83,.34,.82,vr);let _=(A,I)=>h(x-l*A,m+u*A+I*.28),b=(g-o)/(c+e.slope(u));t.band(_(0,-1),_(0,1),_(b,1),_(b,-1),d);let E=v-.24;n.quad([x-.3,E,-m+.18],[x+.3,E,-m+.18],[x+.39,v,-m+.18],[x-.39,v,-m+.18],Xm.side)}}function Ym(n,t,e,i,s){for(let r=0;r<n.pipes-1;r++){let o=new $t,a=new $t;for(let l=t/qi;l<(t+e)/qi;l++)for(let c of[-1,1])Hv(o,a,n,tl(n,r,l,c));o.mesh(i.static,s),a.mesh(i.shade||i.static,s)}}function $m(n,t,e,i=!1){let s=i?"#ff52c6":zv,r=new $t,o=Ca(n,t,0);for(let a=1;a<=As;a++){let l=Ca(n,t,a/As),c=!i&&(a-1)/As>=ki,u=c?Ra:s;r.finish("steel",o(-.33,.018),o(.33,.018),l(.33,.018),l(-.33,.018),c?"#ffb21b":i?"#cb1c98":"#1975a6",zi(a-1),zi(a));for(let h of[-1,1]){let f=h*.34,d=h*.47;r.quad(o(f,.028),o(d,.01),l(d,.01),l(f,.028),u),r.quad(o(d,.01),o(d,-.16),l(d,-.16),l(d,.01),c?"#fffdbc":s),r.quad(o(d,-.16),o(d,-.27),l(d,-.27),l(d,-.16),vr)}if(a%2===0){let h=Ca(n,t,(a-.5)/As),f=c?vr:"#f7ffff";r.tri(o(-.31,.051),o(.31,.051),h(0,.051),f)}o=l}if(i){let a=n.slope(t.s)+Di(t,0).h;for(let l=0;l<2;l++){let c=(u,h)=>[t.x+u,a+2.42+l*.89+h,-t.s];for(let u of[-1,1])r.quad(c(0,0),c(u*1.18,.55),c(u*1.18,.96),c(0,.42),l?"#fff1fb":s)}}for(let[a,l]of i?[[0,s]]:[[0,s],[ki,Ra]]){let{x:c,h:u,s:h}=Di(t,a);for(let f of[-1,1]){let d=n.slope(h)+u,p=c+f*1.49;r.box(p,d+.35,-h,.18,1.65,.18,vr),r.box(p,d+1.06,-h,.23,.99,.22,l),r.box(p,d+1.57,-h,.23,.12,.23,"#ffffff")}}return r.mesh(e)}var{radius:gn,flat:mn,rim:xn,arc:Ji}=Ut,Pi="#0c1b49",Pa="#3065db",Vv="#c9edff",Af="#ffdd09",Rf=(n,t)=>t>0?n.flags:n.second;function Km(){return qe(1024,128,(n,t,e)=>{n.fillStyle="#0e1947",n.fillRect(0,0,t,e),n.font="italic 900 112px Race,sans-serif",n.textAlign="right",n.fillStyle="white",n.fillText("POWDER",535,103),n.textAlign="left",n.fillStyle=Af,n.fillText("RUSH",545,103);for(let i of[-1,1])for(let s=0;s<3;s++){let r=t*.5+i*(321+s*49);Je(n,s===0?Af:"#7eb8ff",[r-16,0,r+14,0,r-11,128,r-41,128])}})}function Gv(n,t,e,i,s){let r=[0,4,mn],o=t.colors?24:32;for(let l=1;l<=o;l++)r.push(mn+(Ji-mn)*l/o);let a=r.map(l=>({...Si(l),q:l}));for(let l of[-1,1]){let c=[...a];if(s.includes(l))for(let h of[2,6,12,25,45,72,130,240])c.push({x:xn+h,h:t.bank(xn+h),q:Ji+h,angle:0});let u;for(let h=e;h<=e+i;h+=t.colors?10:5){let f=c.map(({x:d,h:p,q:x,angle:m})=>{let g=W((d-xn-5)/20,0,1),y=g*(Math.cos(h*.14+x)*.57-.15),v=d>xn?jt(t.snow,t.shade,.17+.38*g):Gm(t,l*d,p,l*m,h);return[[l*d,t.slope(h)+p+y,-h],v,[x*l/16,h/16]]});if(u)for(let d=1;d<f.length;d++)for(let p of[u[d-1],u[d],f[d],f[d],f[d-1],u[d-1]])n.vertex(...p);u=f}}}function Wv(n,t,e,i,s){let r=Rf(t,s),o=(l,c,u=.038)=>{let{x:h,h:f,angle:d}=Si(l);return[s*(h-u*Math.sin(d)),t.slope(c)+f+u*Math.cos(d),-c]};function a(l,c,u,h=e,f=e+i){n.quad(o(l,h),o(l+c,h),o(l+c,f),o(l,f),u)}a(mn-.14,.19,"#7ab5f3"),a(mn+.22,.07,"#a6d0ff"),a(Ji-1.05,.15,Pa),a(Ji-.64,.63,r),a(Ji-.68,.06,Pi),t.colors&&(a(Ji-2.45,1.24,jt(r,t.shade,.14)),a(Ji-2.65,.21,Pi),a(mn+.39,.14,r)),a(Ut.popLine-.28,.45,"#368fff"),a(Ut.popLine+.21,.13,"#f0fcff");for(let l=e;l<e+i;l+=20){let c=t.colors?2:1;for(let u=mn;u<Ji-.9;u+=c){let h=Math.min(Ji-.9,u+c),d=u<=mn+1||u>=Ji-4?"#498af8":"#91c1ff";n.quad(o(u,l),o(u,l+.32),o(h,l+.32),o(h,l),jt(d,t.shade,.36))}for(let u=0;u<5;u++){let h=l+u*4;a(Ji-1.52,.46,Pi,h,h+.17),a(mn-(u?.47:1.12),u?.3:.94,Pa,h,h+.16)}for(let u=0;u<3;u++){let h=mn+13.3+u*2.32,f=jt(u===2?r:Pa,t.shade,u===2?.12:.38),d=t.colors?3:8;for(let p=0;p<d;p++){let x=p/d,m=(p+1)/d,g=h-2.5*x,y=h-2.5*m;for(let v of[-1,1]){let _=l+10+v*x*3.54,b=l+10+v*m*3.54;n.finish("paint",o(g,_,.062),o(y,b,.062),o(y+1.02,b,.062),o(g+1.02,_,.062),f)}}}if(!t.colors)for(let u=0;u<4;u++)a(.03,.15,"#87baf9",l+u*5,l+u*5+1.75)}}function qv(n,t,e,i,s,r){let o=Rf(e,r),a=(l,c,u)=>[r*(xn+l),e.slope(u)+gn+c,-u];n.quad(a(0,.02,i),a(.7,.02,i),a(.7,.02,i+s),a(0,.02,i+s),o);for(let l=i;l<i+s;l+=10){let u=r>0?l+10:l,h=r>0?l:l+10;if(n.quad(a(4.45,-.09,u),a(4.45,-.09,h),a(4.45,1.29,h),a(4.45,1.29,u),Pi),n.quad(a(4.4,1.29,u),a(4.4,1.29,h),a(4.4,1.29+.12,h),a(4.4,1.29+.12,u),o),l/10%2===0)t.panel(a(4.4,.09,u),a(4.4,.09,h),a(4.4,1.24,h),a(4.4,1.24,u));else for(let f=0;f<7;f++){let d=l+f*1.36+.24;n.quad(a(4.39,.12,d),a(4.39,.12,d+.6),a(4.39,1.18,d+1.2),a(4.39,1.18,d+.6),f===3?Af:o)}if(n.pipe(a(4.36,0,l),a(4.36,1.41,l),.081,Pi,4),l/10%4===0){n.pipe(a(4.95,-.1,l),a(4.95,7.42,l),.062,Pi,4);let d=(p,x)=>a(4.95+p*.67,x,l+p*.81);n.quad(d(0,1.7),d(1.48,2.3),d(1.48,7.4),d(0,7.4),o);for(let p=0;p<3;p++){let x=p*.68+2.42;n.quad(d(.038,x),d(1.45,x+.69),d(1.45,x+.97),d(.038,x+.28),Vv)}}}}function Jm(){let n=qe(256,160,e=>{let i=(s,r,o,a)=>{let l=e.createRadialGradient(s,r,0,s,r,o);l.addColorStop(0,a),l.addColorStop(.32,"#a2ceff84"),l.addColorStop(1,"#6294ff00"),e.fillStyle=l,e.fillRect(s-o,r-o,o*2,o*2)};e.globalCompositeOperation="lighter",i(104,80,78,"#c1e8ffa0"),i(152,80,78,"#c1e8ffa0");for(let s=-2;s<=2;s++)for(let r=-1;r<=1;r++){let o=128+s*20,a=80+r*18;i(o,a,15,"#fff"),e.fillStyle="#fffce8",e.beginPath(),e.arc(o,a,6.8,0,Math.PI*2),e.fill()}}),t=new de({map:n,transparent:!0,depthWrite:!1,fog:!1,side:he,blending:ln});return t.forceSinglePass=!0,t.userData.lamp=!0,t}function Xv(n,t,e,i){let s=i*(xn+10.7),r=t.slope(e)+gn,o=13.8,a=(u,h,f=0)=>[s+u,r+h,-e+f];n.pipe(a(0,-.9),a(0,o),.145,Pi,6),n.pipe(a(0,-.1),a(0,2.15),.43,Rf(t,i),6);for(let u of[-1,1])n.pipe(a(0,o-2.5),a(-.29*i,o,u*1.65),.072,Pi,5);let l=(u,h,f=0)=>a(u*.48-i*(f*.88+h*.22),o+.97*h-f*.25,i*u*.88+h*.12+f*.48);n.quad(l(-2.29,-1.32),l(2.29,-1.32),l(2.29,1.32),l(-2.29,1.32),Pi);let c=(u,h)=>l(u*5.57,h*3.48,.11);(n.lamps??(n.lamps=new $t)).panel(c(-1,-1),c(1,-1),c(1,1),c(-1,1))}function Yv(n,t,e,i,s){let r=(a,l,c)=>[i*(xn+a),t.slope(e+c)+gn+l,-e-c],o=n.crowd??(n.crowd=new $t);for(let a=0;a<4;a++){let l=5.4+a*1.42,c=.75*a;n.finish("concrete",r(l,-.34,0),r(l,-.34,25),r(l,c+.54,25),r(l,c+.54,0),"#637496"),n.quad(r(l,c+.54,0),r(l+1.43,c+.54,0),r(l+1.43,c+.54,25),r(l,c+.54,25),"#90a2b6");let u=s()*.65;for(let h=0;h<4;h++){let f=h*6.06+u,d=f+5.78,p=(a+h)%2?.08:.546,x=p+.381,m=s()<.5?.003:.997,g=1-m,y=l+.26+s()*.25,v=c+1.97+s()*.097,_=jt("#93aaf2","#fff1eb",.25+s()*.61);o.panel(r(y,c+.51,f),r(y,c+.51,d),r(y,v,d),r(y,v,f),_,[m,p],[g,p],[g,x],[m,x])}}}function $v(n,t,e,i,s,r){let o=(l,c,u)=>[s*l,t.slope(c)+gn+u,-c];for(let l of[0,1]){let c=86+l*46,u=h=>{let f=h*.066+l*4+s,d=-6+l*6+Math.sin(f*.58)*3+Math.sin(f*1.31)*4.3+Math.sin(f*3.4)*1.76;return o(c+6*Math.sin(f),h,d)};for(let h=e;h<e+i;h+=5){let f=u(h),d=u(h+5),p=f[1]<d[1],x=o(c-24,h,-12-l*10),m=o(c-24,h+5,-12-l*10),g=p?.23:.09,y=.11+r()*.3,v=(E,A,I)=>E.map((S,M)=>S+(A[M]-S)*I),_=v(f,x,y),b=v(d,m,g);n.quad(x,_,b,m,p?"#6080b1":"#36548b"),n.quad(f,d,b,_,p?"#cfdefb":"#83a4db")}}let a=n.forest??(n.forest=new $t);for(let l=0;l<i*45/80;l++){let c=65+r()*15,u=e+i*r(),h=t.bank(c)-gn-1.62,f=6+r()*9+Math.cos(u*.19)*2,d=f*(.21+r()*.08),p=r()>.5?.002:.502,x=p+.496,m=jt("#455384","#bbd2ff",r()*.8),g=(y,v)=>o(c+y*d*.54,u+y*d,h+f*v);a.panel(g(-1,0),g(1,0),g(1,1),g(-1,1),m,[p,0],[x,0],[x,1],[p,1])}}function Zv(n,t,e,i,s,r){let o=(h,f,d=0)=>[r*(xn+h),e.slope(f)+e.bank(r*(xn+h))+d,-f],a=jt(e.flags,Pi,.08),l=5.5/1.75,c=(h,f,d,p=0)=>n.quad(o(h,i,p),o(f,i,p),o(f,i+s,p),o(h,i+s,p),d);c(0,.26,a),c(.32,.56,"#d5e4f4",.045),c(l,l+.38,Pi);let u=jt(e.shade,"#9daec4",.63);for(let h=i;h<i+s;h+=10){let f=l+.38,d=10,p=r===1?"#9fa8bb":"#8995ae";n.finish("concrete",o(l,h),o(l,h+10),o(.26,h+10),o(.26,h),p),t.panel(o(f,h),o(d,h),o(d,h+10),o(f,h+10),u,[f*r/16,h/16],[d*r/16,h/16],[d*r/16,(h+10)/16],[f*r/16,(h+10)/16]),n.quad(o(.56,h,.055),o(.56,h+.14,.055),o(l,h+.14,.055),o(l,h,.055),"#34455d"),n.quad(o(.59,h,.06),o(.59,h+2.7,.06),o(.79,h+2.7,.06),o(.79,h,.06),a)}c(9.86,10,"#849ab5",.024)}var Cf=n=>n.colors.map((t,e)=>Kv(e+1,t));function Kv(n,t){let e=qe(512,384,(i,s,r)=>{i.fillStyle=Pi,Je(i,Pi,[52,0,510,0,460,384,2,384]),Je(i,t,[64,13,495,13,448,370,17,370]);for(let o=0;o<4;o++){let a=44+o*40;Je(i,Pi,[a,370,a+13,370,a+63,309,a+50,309])}i.fillStyle="#fff",i.font="italic 900 363px Race,sans-serif",i.textAlign="center",i.fillText(String(n).padStart(2,"0"),261,285);for(let o=0;o<3;o++){let a=248+o*52;Je(i,"#ffec6b",[a,349,a+24,349,a+56,303,a+32,303])}});return new de({map:e,side:he,alphaTest:.42})}function Jv(n,t,e,i,s,r,o){let a=new $t,l=(u,h,f=.042)=>[u,n.slope(h)+f,-h],c=(u,h,f,d,p)=>r.quad(l(u,f),l(u+h,f),l(u+h,d),l(u,d),p);for(let u=t;u<t+e;u+=40){a.panel(l(-3.32,u+12),l(3.32,u+12),l(3.32,u+20),l(-3.32,u+20));for(let h of[-1,1]){c(h*4.67,.17,u+4,u+28,n.flags),c(h*4.99,.07,u+8,u+24,Pa),c(h*1.4,.19,u+26,u+36,n.flags);for(let g=0;g<3;g++)c(h*5.48,.33,u+10+g*4,u+11+g*4,Pa);let f=(g,y)=>{let{x:v,h:_,angle:b}=Si(g);return[h*(v-.068*Math.sin(b)),n.slope(y)+_+.068*Math.cos(b),-y]},d=u+15,p=h>0?d+4:d,x=p-h*4,m=Ji-8.17;for(let g=0;g<5;g++){let y=g/5,v=(g+1)/5,_=m+4*y,b=m+4*v;a.panel(f(_,p),f(_,x),f(b,x),f(b,p),"#fff",[0,y],[1,y],[1,v],[0,v])}}}o.lanes??(o.lanes=Cf(n)),a.mesh(o.lanes[i],s)}function Zm(n,t,e,i,s,r,o,a,l){let c=new $t,u=new $t,h=new $t,f=t*i,d=hi(n.seed+t*6793);Gv(u,n,f,i,a),n.colors&&Jv(n,f,i,o,l,c,e);for(let p of[-1,1]){if(Wv(c,n,f,i,p),!a.includes(p)){Zv(c,u,n,f,i,p);continue}qv(c,h,n,f,i,p),$v(c,n,f,i,p,hi(n.seed+t*413+p*13));let x=p===1?0:13;for(let g=7;g<i;g+=40)Xv(c,n,f+g+x,p);let m=i<80;(t+p)%3!==0?Yv(c,n,f+(m?6:14+x),p,d):r(c,n,p*45,f+(m?21:29+x),p);for(let g=0;g<i*18/80;g++){let y=f+i*d(),v=p*(43+d()*24);s(c,n,d,v,y,6+d()*13,!1)}}u.mesh(e.piste,l),c.mesh(e.static,l),c.forest?.mesh(e.pines,l),c.crowd?.mesh(e.crowd||e.pines,l),c.lamps?.mesh(e.lamps||e.static,l),h.p.length&&h.mesh(e.banner,l)}function jm(n,t,e,i,s,r){let o=new ii;if(n.pipes===1)return Zm(n,t,e,i,s,r,0,[-1,1],o),o;n.centers.forEach((l,c)=>{let u=new ii;u.position.x=l,o.add(u);let h=c===0?[-1]:c===n.pipes-1?[1]:[],f=p=>n.bank(l+p),d={...n,bank:f,floor:(p,x)=>n.slope(x)+f(p),flags:n.colors[c],second:n.colors[c]};Zm(d,t,e,i,s,r,c,h,u)}),Ym(n,t*i,i,e,o);let a=[];for(let l of o.children)for(let c of l.isGroup?l.children:[l]){let u=c.geometry.attributes.position.array,h=1/0,f=-1/0,d=-1/0;for(let x=0;x<u.length;x+=3)h=Math.min(h,u[x]),f=Math.max(f,u[x]),d=Math.max(d,u[x+1]-n.slope(-u[x+2]));let p=l.position.x;a.push({node:c,left:h+p,right:f+p,top:d})}return o.userData.pipeBatches={batches:a,from:t*i,to:(t+1)*i,slope:n.slope,spacing:n.spacing,half:n.half},o}function Qm(n,t){let e;for(let i of n.values()){let s=i.userData.pipeBatches;if(!s)continue;let r=i.position.z-t.z;if(r>=s.from&&r<s.to){e=i.userData.source;break}}for(let i of n.values()){let s=i.userData.pipeBatches;if(!s)continue;let{batches:r,slope:o,spacing:a,half:l}=s,c=t.x-i.position.x,u=t.y-i.position.y-o(i.position.z-t.z),h=a*Math.round(c/a),f=h-xn,d=h+xn,p=Math.max(0,Math.abs(c-h)-mn),x=e!==void 0&&i.userData.source===e&&Math.abs(c)<l&&u<gn-.2&&p*p+(gn-u)**2<gn*gn;for(let{node:m,left:g,right:y,top:v}of r)m.visible=!x||(g<d||(v-u)*(d-c)>=(gn-u-.12)*(g-c))&&(y>f||(v-u)*(c-f)>=(gn-u-.12)*(c-y))}}var Ia="#12224b",Pf="#faffff",tg="#16e6fb",eg="#ffdf11";function ig(){return qe(1024,384,(n,t)=>{for(let[e,i]of["PIPE CITY","MEGA PARK"].entries()){n.save(),n.translate(0,192*e),n.fillStyle=Ia,n.fillRect(0,0,t,192),n.font="italic 900 152px Race,sans-serif",n.textAlign="center",n.fillStyle=Pf,n.fillText(i,t/2,148,631);for(let s of[-1,1]){n.save(),n.translate(s<0?0:t,0),n.scale(-s,1);for(let r=0;r<3;r++){let o=r*48;Je(n,r===2?eg:e?"#ff4081":tg,[o,0,o+32,0,o+70,96,o+32,192,o,192,o+38,96])}n.restore()}n.restore()}})}function ng(n,t,e,i,s,r){let o=s>0,a=o?0:i.tail.x,l=o?2:i.tail.lane,c=i.colors[l],{arc:u,flat:h,rim:f}=Ut,d=(_,b,E=0)=>[_,i.floor(_,b)+E,-b],p=[0,4,h];for(let _=1;_<=24;_++)p.push(Si(h+(u-h)*_/24).x);let x=[];for(let _ of i.centers)for(let b of[-1,1]){let A=_*b===i.centers.at(-1)?[2,6,12,25,45,72,130]:[.26,5.5/1.75,6,10];for(let I of[...p,...A.map(S=>S+f)]){let S=_-a+b*I,M=I>f?.41:.32+W((I-h)/Ut.radius,0,1)*(b<0?.5:-.16);x.push({x:S,face:M})}}x.sort((_,b)=>_.x-b.x);let m;for(let _=s;_<=s+r;_+=4){let b=i.blend(_),E=[];for(let{x:A,face:I}of x){let S=W(A,-32,32),M=ne(S,A,b),R=S===A?i.bank(A,_):ne(i.bank(S,o?s:s+r),i.city.bank(A+a),b),C=.045*Math.cos(_*.24+M*.34)+.04*Math.sin(_*.11-M*.16),L=ne(.19+W((Math.abs(A)-12)/6,0,1)*(A>0?.55:.09),I,b);E.push([[M,i.slope(_)+R,-_],jt(i.snow,i.shade,W(L+C,0,1)),[A/16,_/16]])}if(m)for(let A=1;A<E.length;A++)for(let I of[m[A-1],m[A],E[A],E[A],E[A-1],m[A-1]])t.vertex(...I);m=E}for(let _ of[-1,1]){for(let b=0;b<r;b+=4){let E=s+b,A=(S,M,R=.095)=>d(_*(ne(15.6,7.86,i.blend(E+S))+M),E+S,R);n.quad(A(0,0),A(0,.33),A(4,.33),A(4,0),c),n.quad(A(0,.51),A(0,.63),A(4,.63),A(4,.51),Ia),b%12===0&&n.quad(A(0,-.45),A(0,-1),A(3,-1),A(3,-.45),tg);let I=(S,M)=>{let{x:R,angle:C}=Si(M);return d(_*(R-.09*Math.sin(C)),E+S,.1)};for(let[S,M,R]of[[u-2.7,1.42,c],[u-.64,.63,Ia],[Ut.popLine-.25,.39,"#428aff"]])n.quad(I(0,S),I(0,S+M),I(4,S+M),I(4,S),R)}for(let b=0;b<4;b++){let E=s+11+18*b,A=_*20.8,I=i.floor(A,E),S=(C,L,N=0)=>[A+_*C,I+L,-E+N],M=C=>C*.115,R=1.64;n.pipe(S(0,-1),S(M(9),9),.117,Ia,5),n.quad(S(M(1),1),S(M(1)+R,1.4),S(M(9)+R,9.4),S(M(9),9),Ia);for(let C=0;C<5;C++){let L=2.05+1.26*C;n.quad(S(M(L),L,.034),S(M(L)+R,L+.4,.034),S(M(L)+R,L+1.08,.034),S(M(L),L+.68,.034),C===4?eg:C%2?Pf:c)}}for(let b=0;b<3;b++){let E=s+54+b*6,A=(I,S)=>d(_*I,E+S,.065);n.quad(A(.12,1.62),A(3.4,0),A(3.4,1.04),A(.12,2.68),b===2?c:"#2680ed")}}let g=s+31,y=g+12,v=o?.5:0;e.panel(d(-6.1,g,.072),d(6.1,g,.072),d(6.1,y,.072),d(-6.1,y,.072),Pf,[0,v],[1,v],[1,v+.5],[0,v+.5])}var wo=112,La=64,Zn=new U,Rs=new U,dh=new U,Da=new U,ph=new U,If=new U,jv=new fe,mh=class{constructor(t){this.bytes=new Uint8Array(wo*La*4).fill(255);let e=new io(this.bytes,wo,La);e.minFilter=e.magFilter=Fi,e.needsUpdate=!0;let i=new Ri(1,1,7,4);this.indices=i.index.array,this.grid=i.attributes;let s=i.toNonIndexed();s.attributes.position.setUsage(nr),this.mesh=new be(s,new de({map:e,transparent:!0,depthWrite:!1,color:"#24447b",side:he})),this.mesh.material.forceSinglePass=!0,this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.joints=Array.from({length:19},()=>new U),t.add(this.mesh)}stroke(t,e,i,s=1){let r=this.bytes,o=(e.x-t.x)/s,a=e.y-t.y,l=1/(o*o+a*a||1),c=.94+Math.min(3.4,.46*(t.z+e.z)),u=i+c,h=Math.max(0,Math.floor(Math.min(t.x,e.x)-u*s)),f=Math.min(wo,Math.ceil(Math.max(t.x,e.x)+u*s)),d=Math.max(0,Math.floor(Math.min(t.y,e.y)-u)),p=Math.min(La,Math.ceil(Math.max(t.y,e.y)+u));for(let x=d;x<p;x++)for(let m=h,g=(x*wo+h)*4+3;m<f;m++,g+=4){let y=(m-t.x)/s,v=x-t.y,_=W((y*o+v*a)*l,0,1),b=(y-_*o)**2+(v-_*a)**2;if(b>=u*u)continue;let E=Math.min(1,(u-Math.sqrt(b))/(2*c));r[g]=Math.max(r[g],255*E*E*(3-2*E))}}update(t,e,i,s){let{mesh:r,joints:o}=this;if(r.visible=!1,!i.visible)return;Zn.set(0,0,1).applyQuaternion(i.quaternion);let a=ph.copy(s.position).normalize(),l=Zn.dot(a);if(l<.25)return;let c=t.course;Da.set(c.center(t.s)+t.x,i.position.y,-t.s),(t.pipe||t.fall)&&Da.copy(i.position);let u=Math.max(0,ph.subVectors(e.root.position,Da).dot(Zn));if(u>=4.8)return;Rs.copy(s.position).normalize().negate().addScaledVector(Zn,l);let h=Rs.length()/l;if(h<.001)return;Rs.normalize(),dh.crossVectors(Zn,Rs);let f=3.5+1.92*h,d=(u+.84)*h,p=wo/f,x=La/3.42;If.copy(Da).addScaledVector(Rs,d),r.position.copy(If),r.quaternion.setFromRotationMatrix(jv.makeBasis(Rs,dh,Zn));let{position:m,uv:g}=this.grid;for(let S=0;S<m.count;S++){let M=(g.getX(S)-.5)*f,R=(g.getY(S)-.5)*3.42,C=ph.copy(If).addScaledVector(Rs,M).addScaledVector(dh,R),L=0;if(t.pipe){let N=Math.max(0,Math.abs(C.x-c.centers[t.pipe.lane])-Ut.flat);L=Math.hypot(N,Ut.radius+c.slope(-C.z)-C.y)-Ut.radius+.068}else if(Zn.y>.55){let N=Xn(c,t.first,C.x,C.z);if(!Number.isFinite(N))return;L=(N+.069-C.y)*Zn.y}m.setXYZ(S,M,R,W(L,-.29,.55))}let y=r.geometry.attributes.position;for(let S=0;S<this.indices.length;S++)y.copyAt(S,m,this.indices[S]);y.needsUpdate=!0;for(let S=3;S<this.bytes.length;S+=4)this.bytes[S]=0;e.root.updateWorldMatrix(!0,!0);let v=0,_=(S,M=0,R=0,C=0)=>{let L=ph.set(M,R,C).applyMatrix4(S.matrixWorld).sub(Da),N=Math.max(0,L.dot(Zn));return o[v++].set((L.dot(Rs)+N*h-d)*p+wo/2-.5,L.dot(dh)*x+La/2-.5,N)},b=(S,M,R)=>this.stroke(S,M,R*x,p/x),E=_(e.head,0,.16,.02),A=_(e.body),I=_(e.body,0,.32);this.stroke(E,E,.168*x,p/x/l),b(I,E,.115),b(I,A,.213);for(let S of e.limbs){let M=_(S.upper),R=_(S.lower),C=_(S.calf),L=_(S.boot);b(I,M,.131),b(M,R,.111),b(R,_(S.glove,0,.11),.094);let N=_(S.top);b(A,N,.126),b(N,C,.139),b(C,L,.122),b(L,_(S.boot,0,-.079,.14),.106)}t.fall?.loose||b(_(e.deck,-.8,.064),_(e.deck,.8,.064),.147),r.material.map.needsUpdate=!0,r.material.opacity=(c.index===2?.34:.52)*Math.min(1,(l-.25)*5)*W(1-u/4.8,0,1),r.material.color.set(c.index===1||c.megaPark?"#362f66":c.pipe?"#142e6f":"#234875"),r.visible=!0}};var Cs="#132450",sg="#425f8c",xh="#f8fcff",Qv="#ffbc08",rg="#fff25a",tb=n=>n.loop?["#f92c62","#940863","#ff7c3e"]:["#15ffe3","#1851e8","#91fcff"],Mr=(n,t,e=0)=>[n,t*oi+e,-t],gh=(n,t,e)=>[n.x+t*n.side[0]+e*n.up[0],oi*n.s+n.h+t*n.side[1]+e*n.up[1],-n.s+t*n.side[2]+e*n.up[2]];function ag(n,t,e){let{path:i,loop:s}=e,[r,o,a]=tb(e),l=s?2.54:.69,c=s?.63:.43,u=i.length-1,h=m=>(4.5-l)*Os(m.at),f=n.shadows??(n.shadows=new $t),d=(m,g)=>{let y=g*(l+h(m)+.32),v=Math.max(0,m.h+y*(m.side[1]+oi*m.side[2])),_=m.x+y*m.side[0]+v*1.19;return Mr(Math.min(13.5,_),m.s-y*m.side[2]-v*.715,.068)},p=(m,g,y)=>gh(m,g+Math.sign(g)*Math.min(Math.abs(g)/l,1)*h(m),y);for(let m=0;m<u;m++){let g=i[m],y=i[m+1],v=(M,R=0)=>p(g,M,R),_=(M,R=0)=>p(y,M,R),b=(M,R,C,L,N,V)=>V?n.finish(V,v(M,R),v(C,L),_(C,L),_(M,R),N,zi(m),zi(m+1)):n.quad(v(M,R),v(C,L),_(C,L),_(M,R),N),E=g.at/e.length>=ts,A=E?Qv:r,I=Math.min(1,Math.max(0,.39+.48*g.up[1]-.38*g.up[0]-.26*g.up[2])),S=E?"#ffc417":s?jt("#647faf","#fff2df",I):jt("#122058","#3b78af",I);if(s&&!E){let M=g.at/12,R=y.at/12;t.panel(v(-l),v(l),_(l),_(-l),S,[0,M],[.44,M],[.44,R],[0,R])}else b(-l,0,l,0,S,"steel");b(l,-c,-l,-c,m%9===0?"#4a5872":"#293958","steel");for(let M of[-1,1]){let R=M*l,C=R+M*(s?.38:.165);if(b(R,0,C,.045,A,"paint"),b(C,.045,C,-.095,m%7===0?xh:E?rg:a),b(C,-.095,C,-c,E?"#ff8209":m%9===0?A:o,"paint"),b(C,-c,R,-c,Cs),s&&b(R,-.64,M*(l-.47),-.99,m%9===0?r:"#213970"),m%8<3&&b(R-M*.15,.014,R-M*.28,.014,E?Cs:r),s&&m%4===0){let L=Math.min(m+4,u);n.quad(v(M*1.65,-.65),v(M*1.78,-.65),gh(i[L],M*.12,-1.19),gh(i[L],0,-1.19),sg)}}if(m%6===0||m===u-1){let M=s?l+.38:l+.165;n.quad(v(-M,-.12),v(M,-.12),v(M,-c),v(-M,-c),Cs)}if(m%7===1&&m+2<=u){let M=E?Cs:s?"#3263ce":xh,R=(C,L)=>p(i[m+2],C,L);for(let C of[-1,1]){let L=C*l*.51;n.finish("paint",v(L,.041),_(L,.041),R(0,.041),_(0,.041),M)}}(g.h<17||y.h<17)&&f.band(d(g,-1),d(g,1),d(y,1),d(y,-1),"#384478")}let x=s?[.082,.123,.88,.92]:e.turns===2?[.115,.5,.885]:[.154,.846];for(let m of x){let g=i[Math.round(u*m)];if(!(g.h<.35))for(let y of[-1,1]){let v=g.x+y*(s?2:1.4);n.pipe(Mr(v,g.s,-.06),gh(g,y*l*.77,-c*.68),.17,sg,5),n.box(v,oi*g.s+.13,-g.s,.69,.27,.95,Cs)}}for(let m of[-1,1]){let g=m*4.9,y=(v,_,b=0)=>Mr(g+m*v,e.s+b,_);n.pipe(y(0,0),y(.58,6.5),.17,Cs,5),n.pipe(y(.08,.3),y(.58,6.1),.117,r,5),n.finish("paint",y(.12,1.1),y(1.35,1.76),y(1.76,6.4),y(.53,5.9),o);for(let v=0;v<4;v++){let _=1.68+v*.95,b=.2+v*.077;n.quad(y(b,_,-.05),y(b+1,.5+_,-.05),y(b+1,.85+_,-.05),y(b,.35+_,-.05),v===3?rg:xh)}n.quad(y(0,.12,-18),y(-.28,.12,-18),y(-1.8,.12),y(-1.4,.12),r)}}var ka=[0,3.5,11,26,50,85,152],Ps=[1,.956,.86,.715,.51,.27,0];function br(n,t,e){let i=ka[e],s=n+t*351,r=Math.sin(s*.177)+.7*Math.sin(s*.097)+.45*Math.sin(s*.438),o=.88*Math.sin(s*.82)+.53*Math.sin(s*2.33)+.94*Math.cos(s*.29),l=(3.1+Math.max(0,r+.74)**1.56*1.5+o)*(1-e/ka.length)**2-i,c=43+r*3.1+o+i*(.53+.071*r);return Mr(t*c,n,l)}function og(n,t,e,i){let s=i?e.end:e.s,r=i?-1:1,o=i?"#3edcfc":"#fa4070",a=(u,h,f)=>Mr(u,s+f*r,h);function l(u,h){if(u<0||u>20)return br(s,Math.sign(u),h);let f=(u-10)/10,d=Math.cos(u*.78)*.67+Math.sin(u*1.7+.6+s*.37),p=Math.sin(s*.12+u*2+h)*.6+d,x=ka[h],m=Math.sqrt(x),g=f*(32+.33*x)+.39*m*p,y=f**6,v=m*(1+.82*p)+x*.12+y*(1.44+d)*Math.min(1,x);return a(g,-x+m*d*.43,v)}for(let u=-1;u<=20;u++)for(let h=0;h<ka.length-1;h++){let f=l(u,h),d=l(u+1,h),p=l(u+1,h+1),x=l(u,h+1),m=(u+1)/22,g=m+1/22,y=Math.sin(u*.7)>.36,v=h===0?"#fbf6ff":h>=4?"#b1a8cc":y?"#dcedff":"#b1cbf9";t.panel(f,d,p,x,v,[m,Ps[h]],[g,Ps[h]],[g,Ps[h+1]],[m,Ps[h+1]])}if(n.quad(a(-18,-.04,.035),a(18,-.04,.035),a(18,-.82,.89),a(-18,-.82,.89),o),!i)return;let c=(u,h,f)=>Mr(u,s+h,f);for(let u=-8;u<8;u++){let h=u*2;n.quad(c(h,0,.09),c(h+2,0,.09),c(h+2,1.3,.09),c(h,1.3,.09),u%2?Cs:o)}for(let u of[-1,1]){let h=u*14;n.pipe(c(h,1,-.2),c(h,1,7),.22,Cs,6);for(let f=0;f<3;f++)n.box(h,s*oi+3+f*1.23,-s-1,.69,.84,.68,f===1?xh:o);for(let f=0;f<5;f++){let d=8+f*5;n.quad(c(u*11,d,.1),c(u*8,d+2,.1),c(u*8,d+3,.1),c(u*11,d+1,.1),"#258dd9")}}}function lg(n,t,e,i,s,r,o,a,l,c){let u=i+s;for(let f of e.gaps)f.s>=i&&f.s<u&&og(n,t,f,!1),f.end>=i&&f.end<u&&og(n,t,f,!0);let h=(f,d)=>e.gaps.every(p=>f+d<p.s||f-d>p.end);for(let f of[-1,1]){let d=p=>Mr(f*32,p,e.bank(f*32,p));for(let p=i;p<u;p+=2){if(e.inGap(p+1))continue;let x=(p-i)/s,m=x+2/s;t.panel(d(p),d(p+2),br(p+2,f,0),br(p,f,0),"#f8faff",[x,1],[m,1],[m,.88],[x,.88]);for(let g=0;g<ka.length-1;g++)t.panel(br(p,f,g),br(p+2,f,g),br(p+2,f,g+1),br(p,f,g+1),f>0?"#dbe4ff":"#a9bce8",[x,Ps[g]],[m,Ps[g]],[m,Ps[g+1]],[x,Ps[g+1]])}for(let p=0;p<6;p++){let x=i+7+p*13.1+3.6*Math.sin(p*13+f*3+i);h(x,5)&&a(n,e,()=>.5+.5*Math.cos(x*.9),f*(31+3.2*Math.cos(x)),x,3.1+1.5*Math.sin(x*.38),6.4+3.1*Math.cos(x*.47))}for(let p=0;p<17;p++){let x=i+(p+r())*s/17,m=f*(20.5+r()*9);h(x,6)&&(p%4===0?a(n,e,r,m,x,1.7+r()*1.7,3+r()*4.7):o(n,e,r,m,x,4+r()*9.5))}for(let p=0;p<4;p++){let x=i+p*20;!h(x,4)||e.gaps.some(m=>m.s>x&&m.s-x<32)||(l(n,e,f*17.65,x,-f,p%2?e.flags:e.second,p%2===1),h(x+8,9)&&c(n,e,f*16.5,f*16.69,x+1,14,e.second,.13))}}}var Kn="#fffef6",mi="#0b2343",eb="#ff4e16",Eo="#ffdf00";var oe=(n,t,e,i=0)=>[n.center(e)+t,n.slope(e)+i,-e],ci=(n,t,e,i=0)=>[n.center(e)+t,n.floor(t,e)+i,-e];function ug(){let n=new Pe;return n.colorSpace=un,n.wrapS=n.wrapT=ps,n.anisotropy=4,n}function fg(){return qe(1024,128,(n,t,e)=>{n.fillStyle=mi,n.fillRect(0,0,t,e);for(let i=0;i<32;i++)for(let s=0;s<4;s++)(i<9||i>22)&&(i+s)%2&&(n.fillStyle=Kn,n.fillRect(i*32,s*32,32,32));n.fillStyle=Eo,n.textAlign="center",n.textBaseline="middle",n.font="italic 900 124px Race, sans-serif",n.fillText("FINISH",t/2,e/2-5,420)})}function ib(n,t,e){let i=t.megaPark?[-32,-27,-22,-20,-18,-17,-16,-15,-14,-13,-10,-5,0,5,10,13,14,15,16,17,18,20,22,27,32]:[-100,-60,-44,-32,-27,-22,-20,-19,-18,-17,-16,-15,-14,-13,-11,-8,-5,-2,1,4,7,10,12,13,14,15,16,17,18,19,20,22,27,32,44,60,100],s;for(let r=e;r<=e+Ue;r+=2){let o=i.map(a=>{let l=Math.abs(a),c=W((l-19)/8,0,1),u=t.megaPark?0:c*(Math.sin(a*.33+r*.071)*.86+.54*Math.cos(a*.36-r*.193));return[ci(t,a,r,u),Vm(t,a,r),[a/16,r/16]]});t.megaPark&&t.inGap(r-1)&&(s=null);for(let a=1;s&&a<i.length;a++)for(let l of[s[a-1],s[a],o[a],o[a],o[a-1],s[a-1]])n.vertex(...l);s=o}}function yh(n,t,e,i,s,r,o,a=.065){let l=Math.ceil(r/2);for(let c=0;c<l;c++){let u=s+c*r/l,h=s+(c+1)*r/l;n.quad(ci(t,e,u,a),ci(t,i,u,a),ci(t,i,h,a),ci(t,e,h,a),o)}}var Df=n=>n.index===2?"#152955":n.index===0||n.index===3?"#2a5289":"#393266";function dg(n,t,e,i,s,r=s){let o=(a,l)=>ci(t,e+s*a,i+r*l,.059);(n.shadows??(n.shadows=new $t)).panel(o(-1,-1),o(1,-1),o(1,1),o(-1,1),Df(t),[.015,.004],[.265,.004],[.265,.254],[.015,.254])}function Ua(n,t,e,i,s,r,o=!0){let[a,l,c]=ci(t,i,s,o?-.55:-1.35),u=r*(.188+e()*.068),h=e()<.5?.002:.502,f=h+.496,d=Math.sign(i)*(.37+e()*.51),[p,x,m]=Ts(t),g=t.index===1||t.megaPark,y=jt(t.snow,t.shade,o?.21:e()*.49+.22),v=jt(t.shade,t.shadeDeep,.39),_=g?"#ffd5ae":t.snow,b=n.forest??(n.forest=new $t),E=(L,N,V)=>{let B=(Tt,Y)=>[a+Tt*L,l+Y*r,c+Tt*N],J=jt(V,v,.69),H=(Tt,Y)=>{let G=Tt*L*p>0?_:V;return[B(Tt,Y),jt(J,G,Y),[h+(f-h)*(.5+.5*Tt),Y]]},et=H(-1,0),ot=H(1,0),ut=H(1,.31),gt=H(-1,.31),zt=H(h>.5?.25:.5,1),Wt=H(h>.5?-.47:-.31,1);for(let Tt of[et,ot,ut,ut,gt,et,gt,ut,zt,zt,Wt,gt])b.vertex(...Tt)};if(E(u,u*d,y),o&&(Math.abs(i)<t.half||r>7)&&E(-u*d,u,jt(y,v,.18)),!o||Math.abs(i)>28||(dg(n,t,i,s,u*1.43),p*i<0&&Math.abs(i)>t.half))return;let A=(r+(Math.abs(i)>17?2:0))/(x-m*.145),I=-p*A,S=m*A,M=(L,N)=>ci(t,i+I*N+u*L*m/p,s+S*N+u*L,.087),R=Math.ceil(Math.abs(I)/1.44),C=n.shadows??(n.shadows=new $t);for(let L=0;L<R;L++){let N=L/R,V=(L+1)/R;if(t.inGap?.(s+S*V-u))break;let B=.27+N*.723,J=.27+V*.723;C.panel(M(-1,N),M(1,N),M(1,V),M(-1,V),Df(t),[h,B],[f,B],[f,J],[h,J])}}function Lf(n,t,e,i,s,r,o){let[a,l,c]=ci(t,i,s,-1.42),u=e()>.46,h=u?.522:.002,f=u?.999:.517,d=n.details??(n.details=new $t),p=jt(t.snow,t.shade,.27);dg(n,t,i,s,r*1.41,r*.94);let x=(m,g)=>[a+m*r,l+g*o,c+Math.sign(i)*m*r*.48];d.panel(x(-1,0),x(1,0),x(1,1),x(-1,1),p,[h,.003],[f,.003],[f,.997],[h,.997])}function _h(n,t,e,i,s,r,o=!1){let[a,l,c]=ci(t,e,i),u=o?4.8:2.17;n.pipe([a,l-.12,c],[a,l+u,c],o?.055:.035,mi,4);let h=a+s*(o?.9:.88);if(o){let f=(d,p,x=.04)=>[a+s*d,l+p,c+x];n.finish("paint",f(0,1.01),f(.82,1.36),f(.82,u-.03),f(0,u),r);for(let d=0;d<3;d++){let p=1.4+.61*d;n.quad(f(.02,p,.062),f(.82,p+.44,.062),f(.82,p+.64,.062),f(.02,p+.2,.062),Kn)}}else n.tri([a,l+u,c],[h,l+u-.32,c-.16],[a,l+u-.63,c],r)}function cg(n,t,e,i,s){let[r,o,a]=ci(t,e,i,-1),l=(u,h,f)=>[r+u,o+h,a+f],c={front:"#87432a",side:"#602e29",top:"#af6a35"};for(let u of[-1,1]){n.finish("timber",l(-4,-1,3*u),l(4,-1,3*u),l(4,4.75,3*u),l(-4,4.75,3*u),"#e2dfeb"),n.finish("timber",l(4*u,-1,-3),l(4*u,-1,3),l(4*u,4.75,3),l(4*u,4.75,-3),"#c7c4de"),n.box(...l(u*4,4.54,0),.19,.3,6.31,"#4c2819");for(let h of[-1,1])n.box(...l(u*4,2,h*3),.27,5.86,.21,"#48292a")}n.box(...l(0,4.75,0),8.65,.25,6.42,mi);for(let u of[1,-1])n.tri(l(0,7.23,3*u),l(-4,4.75,3*u),l(4,4.75,3*u),c.side),n.quad(l(0,7.45,4),l(0,7.45,-4),l(4.83*u,4.92,-4),l(4.83*u,4.92,4),u>0?t.snow:t.shade),n.quad(l(4.83*u,4.92,4),l(4.83*u,4.92,-4),l(4.83*u,4.51,-4),l(4.83*u,4.51,4),t.shade),n.quad(l(4.83*u,4.92,4),l(0,7.45,4),l(0,7.11,4),l(4.83*u,4.51,4),t.snow);n.box(...l(-2.2,6.8,-1),.82,2.6,.87,c),n.box(...l(-2.2,8.1,-1),1.04,.18,1.04,Kn);for(let u=-1;u<2;u++){let h=t.index===0?"#ffed98":"#ffc733";n.box(...l(u*2.6,3.35,3.1),1.36,1.36,.15,mi),n.box(...l(u*2.6,3.35,3.19),1.15,1.14,.14,h),n.box(...l(u*2.6,3.35,3.28),.074,1.23,.096,mi),n.box(...l(-4.12*s,2.9,u*1.7),.21,1.67,.97,h)}}function pg(n,t,e,i,s,r,o){let a=(l,c)=>t(e+l*s,i+c*r);for(let l of[-1,1])n.finish("paint",a(0,.95),a(.5*l,.5),a(.5*l,.12),a(0,.57),o)}function nb(n,t,e,i){let{x:s,s:r,w:o,len:a,mega:l}=e,c=r-a,u=e.gap?"#ff2861":e.xl?"#6521d1":l?t.flags:t.second,h=(d,p,x=0)=>oe(t,d,p,ui(e,p)+x);for(let d=0;d<12;d++){let p=c+a*d/12,x=c+a*(d+1)/12,m=s-o*.5,g=s+o*.5,y=jt(t.snow,t.shade,.16+.2*d/12);i.panel(h(m,p,.04),h(g,p,.04),h(g,x,.04),h(m,x,.04),y,[m/16,p/16],[g/16,p/16],[g/16,x/16],[m/16,x/16]),d===11&&n.quad(h(m,x-.32,.058),h(g,x-.32,.058),h(g,x,.058),h(m,x,.058),u);for(let v of[-1,1]){let _=s+v*o*.5;n.quad(h(_,p,.055),h(_,x,.055),oe(t,_+v*tn,x,.005),oe(t,_+v*tn,p,.005),d===11?u:t.shadeDeep),n.quad(h(_,p,.064),h(_-v*.27,p,.064),h(_-v*.27,x,.064),h(_,x,.064),u),n.quad(h(_-v*.31,p,.065),h(_-v*.43,p,.065),h(_-v*.43,x,.065),h(_-v*.31,x,.065),Kn),(d===2||d===6||d===9)&&n.quad(h(_-v*.02,p,.077),h(_-v*.27,p,.077),h(_-v*.27,p+.36,.077),h(_-v*.02,p+.36,.077),Kn)}}let f=(d,p)=>h(d,p,.093);for(let d=0;d<(e.xl?4:l?3:2);d++)pg(n,f,s,r-5.56-2.52*d,o*.4,2.63,jt(u,t.shade,.15));for(let d of[-1,1])_h(n,t,s+d*(o/2+.28),r-.35,d,u,!0);for(let d of[-1,1]){let p=s+d*o*.5;n.tri(oe(t,p,r),h(p,r,.055),oe(t,p+d*tn,r),t.shadeDeep)}n.quad(h(s-o/2,r,.04),h(s+o/2,r,.04),oe(t,s+o/2,r),oe(t,s-o/2,r),t.shadeDeep)}function sb(n,t,e){let{x:i,s,len:r}=e,o=(f,d,p)=>oe(t,i+f,d,en(e,d)+p);for(let f=0;f<16;f++){let d=s+r*f/16,p=s+r*(f+1)/16,x=f===0||f===15?Eo:t.rail;(f%4===0||f===15)&&(n.pipe(oe(t,i,d,-.22),o(0,d,-.1),.115,mi,5),n.pipe(oe(t,i-.58,d,.04),oe(t,i+.58,d,.04),.103,mi,5));for(let m of[-1,1])n.quad(o(.64*m,d,-.025),o(.64*m,p,-.025),o(.64*m,p,-.42),o(.64*m,d,-.42),x),n.quad(o(.64*m,d,0),o(.64*m,p,0),o(.64*m,p,-.08),o(.64*m,d,-.08),Kn),n.quad(o(.44*m,d,.029),o(.44*m,p,.029),o(.64*m,p,.029),o(.64*m,d,.029),Eo);n.finish("steel",o(-.64,d,0),o(.64,d,0),o(.64,p,0),o(-.64,p,0),f===0?Eo:"#485875",zi(f),zi(f+1))}n.quad(o(-.64,s,0),o(.64,s,0),o(.64,s,-.42),o(-.64,s,-.42),t.rail);let a=n.shadows??(n.shadows=new $t),[l,c,u]=Ts(t),h=(f,d)=>{let p=en(e,d)/c;return ci(t,i+.97*f-l*p,d+u*p,.055)};for(let f=0;f<8;f++){let d=s+r*f/8,p=d+r/8;a.band(h(-1,d),h(1,d),h(1,p),h(-1,p),Df(t))}for(let f of[-1,1])n.quad(oe(t,i+f*1.73,s-3.6,.08),oe(t,i+f*1.73,s,.08),oe(t,i+f*1.13,s,1.06),oe(t,i+f*1.13,s-3.6,.07),t.shade);n.quad(oe(t,i-1.16,s-3.6,.08),oe(t,i+1.16,s-3.6,.08),oe(t,i+1.16,s,1.06),oe(t,i-1.16,s,1.06),t.rail)}function rb(n,t,e){let{x:i,s,len:r,w:o}=e,a=(l,c)=>oe(t,l,c,.124);yh(n,t,i-o/2,i+o/2,s,r,"#0070db");for(let l=0;l<3;l++)pg(n,a,i,s+r*l/3,o*.73,3.7,Eo);for(let l of[-1,1])yh(n,t,i+o*l/2,i+o*l*.43,s,r,"#2df7ff",.13)}function hg(n,t,e,i){let{x:s,s:r,type:o}=i;o==="pine"?(Ua(n,t,e,s,r,i.height),n.pipe(oe(t,s,r,.04),oe(t,s,r,1.35),.44,eb,8)):(n.pipe(oe(t,s-3.5,r,.49),oe(t,s+3.5,r,.49),.54,"#783b28",8),n.pipe(oe(t,s-3.42,r,.89),oe(t,s+3.42,r,.89),.27,t.snow,8));let a=s,l=o==="pine"?1.15:.64,c=(u,h)=>oe(t,a+u,r-(o==="pine"?1.72:.59),h+l);n.quad(c(-1,-.52),c(1,-.52),c(1,.52),c(-1,.52),"#ff4e24");for(let u=-1;u<=1;u++)n.quad(c(u*.6-.25,-.37),c(u*.6,-.37),c(u*.6+.27,.37),c(u*.6+.02,.37),mi)}function ob(n,t,e){let i=t.length,s=(r,o,a=0)=>oe(t,r,i+a,o);for(let r of[-1,1]){n.box(...s(19*r,8.1),1.12,14,1.3,mi),n.box(...s(19*r,5.1),1.44,8.25,1.46,t.flags);for(let o=0;o<4;o++)n.box(...s(19*r,4.2+o*1.28),1.5,.46,1.55,Kn);for(let o=0;o<7;o++)_h(n,t,(16+o*.55)*r,i+12-o*5,r,o%2?t.flags:t.second,!0)}for(let r=0;r<38;r++)for(let o=0;o<3;o++){let a=r-19,l=i+o;n.quad(ci(t,a,l,.19),ci(t,a+1,l,.19),ci(t,a+1,l+1,.19),ci(t,a,l+1,.19),(r+o)%2?mi:Kn)}e.panel(s(-19,11,-.8),s(19,11,-.8),s(19,15,-.8),s(-19,15,-.8)),n.box(...s(0,13),39.3,4.24,1.16,Eo)}function ab(n,t,e,i,s){let r=t.center(e),o=(h,f=0,d=0)=>[r+h,t.slope(e)+16+2*(h/47)**2+f,-e-h*.26+d],a=h=>{let f=(m,g,y)=>[m,g,y];h.pipe(f(-.31,0,0),f(0,-1.27,0),.081,"#495761",5),h.pipe(f(-.32,-.06,0),f(-.11,-.86,0),.063,"#a4adc0",4),h.box(...f(-.31,0,0),.54,.24,.39,"#2c3c52");let d=[[-1.34,1],[1.34,1],[1.65,.65],[1.65,-.65],[1.34,-1],[-1.34,-1],[-1.65,-.65],[-1.65,.65]],p=[[-3.98,.74,"#102338"],[-3.86,.87,"#8b2028"],[-3.55,.986,"#c4322c"],[-3.02,1,"#131d2c"],[-2.94,1,"#182d45"],[-2.37,1,"#426680"],[-2.23,1,"#88adc2"],[-1.69,.946,"#13273b"],[-1.53,.94,"#d13d2f"],[-1.36,.97,"#22304a"],[-1.24,.92,"#e8f1fa"],[-1.16,.8]],x=(m,g)=>{let[y,v]=d[m%8],[_,b]=p[g];return f(y*b,_+(g===5?.147*Math.sin(m%8*1.3):0),v*b*1.19)};for(let m=0;m<8;m++){let g=m===0?.02:m===4?.34:m<4?.23:.52;for(let y=0;y<p.length-1;y++){let v=jt(p[y][2],mi,g);h.quad(x(m,y),x(m+1,y),x(m+1,y+1),x(m,y+1),v)}h.tri(x(m,0),x(m+1,0),f(0,-3.98,0),mi),h.tri(x(m,11),x(m+1,11),f(0,-1.16,0),Kn)}for(let m of[-1,1]){for(let g of[-1,-.33,.33,1]){let y=g*1.34;h.quad(f(y-.056,-2.97,1.2*m),f(y+.056,-2.97,1.2*m),f(y*.94+.056,-1.55,1.14*m),f(y*.94-.056,-1.55,1.14*m),"#102032")}h.quad(f(-1.21,-3.28,m*1.2),f(1.21,-3.28,m*1.2),f(1.21,-3.23,m*1.2),f(-1.21,-3.23,m*1.2),"#ffd19f")}};for(let h of[-42,42])n.pipe(o(h,-26),o(h,.64),.38,mi),n.box(...o(h,.29),1.45,.43,4.7,mi);for(let h=-90;h<90;h+=9)n.pipe(o(h,0,0),o(h+9,0,0),.087,mi,3),n.pipe(o(h,.34,0),o(h+9,.34,0),.063,mi,3);let l=new $t;a(l);let c=new Mn(l.geometry(),i.static,8),u=new He;c.boundingSphere=new bn(new U(...o(0)),95),s.add(c),s.userData.lift=h=>{for(let f=0;f<c.count;f++){let d=(f*22+h*4.2)%176-88;u.position.set(...o(d)),u.rotation.z=.016*Math.sin(h*1.88+f*4.3),u.updateMatrix(),c.setMatrixAt(f,u.matrix)}c.instanceMatrix.needsUpdate=!0},s.userData.lift(0)}function mg(n,t,e,i=Ue){var f;if(n.pipe)return jm(n,t,e,i,Ua,cg);let s=t*Ue,r=n.city&&(s===n.pipeStart-Ue||n.tail&&t===0),o=hi(n.seed+6394349*(t+5)),a=new ii,l=new $t,c=new $t,u=new $t,h=n.megaPark?new $t:null;if(r||ib(c,n,s),r)ng(l,c,u,n,s,Ue);else if(h)lg(l,h,n,s,Ue,o,Ua,Lf,_h,yh);else for(let d of[-1,1]){for(let p=0;p<(n.index===3?5:13);p++){let x=s+(p+o())*Ue/13,m=d*(19.8+o()*9.8),g=3.75+o()*8;p%5===2?Lf(l,n,o,m,x,1.3+o()*2,2.6+o()*3):Ua(l,n,o,m,x,g)}for(let p=0;p<(n.index===3?11:36);p++){let x=s+o()*Ue,m=d*(30+o()*34);Ua(l,n,o,m,x,4+o()*11,!1)}n.index!==3&&(t+d)%4===0&&cg(l,n,d*24,s+36,d),(t+d)%3===0&&Lf(l,n,o,d*31,s+64,8.3,11.3);for(let p=0;p<4;p++){let x=s+20*p;_h(l,n,d*17.65,x,-d,p%2?n.flags:n.second,p===0),yh(l,n,d*16.5,d*16.64,x+1,15,jt(n.second,n.shade,.42),.13)}if((t+d)%3===0)for(let p=0;p<7;p++){let x=s+6*p,m=d*18.15,g=(y,v)=>ci(n,m,x+y,v);l.pipe(g(0,-.2),g(0,1.52),.069,n.flags,5);for(let y=0;y<4;y++)l.quad(g(0,.18+y*.34),g(6,.18+y*.34),g(6,.27+y*.34),g(0,.27+y*.34),n.flags)}}!n.megaPark&&n.index!==3&&t>=0&&(t===0||t%5===0)&&s<n.length-130&&ab(l,n,s+73,e,a);for(let d of n.objects)if(!(d.s<s||d.s>=s+Ue)){if(d.type==="stunt"&&ag(l,c,d),d.type==="ramp"&&nb(l,n,d,c),d.type==="rail"&&sb(l,n,d),d.type==="boost"&&rb(l,n,d),d.type==="log"&&hg(l,n,o,d),d.type==="pine"){let p=new $t;hg(p,n,o,d);let x=p.forest.mesh(e.pines,a);((f=a.userData).canopies??(f.canopies=[])).push({tree:x,s:d.s}),p.mesh(e.static,a),p.shadows?.mesh(e.shade||e.static,a)}d.type==="finish"&&ob(l,n,u)}return c.mesh(e.piste,a),l.mesh(e.static,a),l.forest?.mesh(e.pines,a),l.details?.mesh(e.details,a),l.shadows?.mesh(e.shade||e.static,a),u.p.length&&u.mesh(r?e.junction:e.sign,a),h?.p.length&&h.mesh(e.cliff,a),a}function lb(){return qe(160,160,n=>{let t=(s,...r)=>{let o=n.createLinearGradient(24,16,136,144);r.forEach((a,l)=>o.addColorStop(l/(r.length-1),a)),n.beginPath(),n.arc(80,80,s,0,Oe),n.fillStyle=o,n.fill()};t(79,"#fff5ae","#b46808","#66330e"),t(77,"#ffbc11","#fffde7","#ffca36","#bd5904","#fffdb0","#fdb626"),t(69,"#ac4302","#ff9400","#fffebc"),t(64,"#f79404","#ffb400","#ffe160","#ffaf00","#ed7000","#ffdf2c");let e=hi(724);for(let s=0;s<300;s++){let r=Oe*e(),o=62*e();n.fillStyle=s%2?"#ffffff26":"#803e051c",n.fillRect(80+Math.cos(r)*o,80+Math.sin(r)*o,2,.75)}for(let s=0;s<40;s++)n.save(),n.translate(80,80),n.rotate(s*Oe/40),n.fillStyle=s%5?"#b46c0b83":"#fff9c8",n.fillRect(-.8,69,1.6,5),n.restore();let i=[84,24,37,88,69,88,48,138,126,65,94,65,117,24];n.save(),n.translate(1,4),Je(n,"#913c08",i),n.restore(),n.shadowColor="#d47409",n.shadowBlur=4,Je(n,"#fffef0",i)})}function cb(){let n=new $t,t=(e,i,s)=>[Math.sin(e)*i,Math.cos(e)*i,s];for(let e=0;e<48;e++){let i=e*Oe/48,s=(e+1)*Oe/48,r=(l,c,u,h,f)=>n.quad(t(i,l,c),t(s,l,c),t(s,u,h),t(i,u,h),f),o=.5+.5*Math.sin(3*i+1.15),a=jt("#be5b0a","#fff08a",o*o);r(2.56,-.23,2.56,-.036,jt("#8c3605","#ffb015",.5+.5*Math.cos(i))),r(2.56,-.036,2.64,.035,"#fff8da"),r(2.64,.035,2.91,.035,e%12<2?"#fff8ce":e%12===2?"#cf5300":jt("#ff8a00","#ffe324",o)),r(2.91,.035,2.98,-.038,a),r(2.98,-.038,2.98,-.23,jt("#572d0f","#b46600",o)),e%12===0&&n.tri(t(i-.081,2.61,.081),t(i+.081,2.61,.081),t(i,2.24,.081),"#fffeda")}return n}var vh=class{constructor(t,e){this.count=48;let i=new na(.53,20),s=new de({map:lb(),side:he,alphaTest:.4});this.tokens=new Mn(i,s,this.count),this.tokens.frustumCulled=!1,this.tmp=new He,t.add(this.tokens);let r=cb().geometry();this.hoops=Array.from({length:7},()=>{let a=new be(r,e);return t.add(a),a});let o=qe(64,64,a=>{let l=a.createRadialGradient(32,32,0,32,32,31);l.addColorStop(0,"#fffcd3"),l.addColorStop(.24,"#ffed6999"),l.addColorStop(1,"#ffed5900"),a.fillStyle=l,a.fillRect(0,0,64,64)});this.glow=new Mn(new Ri(2.15,2.15),new de({map:o,depthWrite:!1,opacity:.196,transparent:!0,blending:ln}),this.count),this.glow.frustumCulled=!1,t.add(this.glow)}update(t){let e=0,i=0,s=t.course,r=t.fall?Math.min(6,t.crash*14,t.fall.age*14)-1.2:-1.2;for(let o=t.first;o<s.objects.length;o++){let a=s.objects[o];if(a.s-t.s>145)break;if(!(a.s-t.s<r||a.type!=="bolt"&&a.type!=="hoop"||t.collected.has(a.key))){if(a.type==="bolt"&&e<this.count){let l=t.time*4.5+a.key*.47,c=this.tmp;c.position.set(...oe(s,a.x,a.s,a.h+Math.sin(l)*.104)),c.rotation.set(-.3,.51*Math.sin(l),.03*Math.cos(l)),c.updateMatrix(),this.tokens.setMatrixAt(e,c.matrix),c.position.z-=.12,c.updateMatrix(),this.glow.setMatrixAt(e,c.matrix),e++}if(a.type==="hoop"&&i<this.hoops.length){let l=this.hoops[i++];l.position.set(...oe(s,a.x,a.s,a.h)),l.visible=!0,l.scale.setScalar(a.radius/2.85),l.rotation.set(-.18,-Math.atan((s.center(a.s+2)-s.center(a.s-2))*.25),t.time*.83,"YXZ")}}}for(;i<this.hoops.length;i++)this.hoops[i].visible=!1;this.tokens.count=this.glow.count=e,this.tokens.instanceMatrix.needsUpdate=this.glow.instanceMatrix.needsUpdate=!0}};function hb(){return qe(96,96,(n,t,e)=>{let i=hi(428),s=n.createLinearGradient(0,0,t,0);for(let[r,o]of[[0,"#fff0"],[.08,"#f6faffaa"],[.19,"#fff9"],[.24,"#56729b8a"],[.28,"#365079cd"],[.33,"#5975a17a"],[.66,"#58719855"],[.75,"#7a99b7aa"],[.79,"#fcfdffde"],[.84,"#e7f4ff6e"],[1,"#fff0"]])s.addColorStop(r,o);n.fillStyle=s,n.fillRect(0,0,t,e);for(let r=0;r<480;r++){let o=i()*3;n.fillStyle=r%3?"#ffffffe0":"#7396c386",n.fillRect((r%2?.19:.8)*t+(i()-.5)*23,e*i(),o,1+o)}})}var bh=class{constructor(t){this.max=350,this.seed=hi(97),this.at=0,this.dust=[],this.tmp=new He;let e=qe(64,64,r=>{let o=hi(721),a=r.createRadialGradient(32,32,1,32,32,31);a.addColorStop(0,"#ffffff97"),a.addColorStop(.31,"#ffffff82"),a.addColorStop(.7,"#ffffff21"),a.addColorStop(1,"#ffffff00"),r.fillStyle=a,r.fillRect(0,0,64,64);for(let l=0;l<23;l++){let c=o()*Oe,u=5+o()*15,h=32+Math.sin(c)*u,f=32+Math.cos(c)*u,d=r.createRadialGradient(h,f,1,h,f,3+o()*9);d.addColorStop(0,"#ffffffd0"),d.addColorStop(1,"#fff0"),r.fillStyle=d,r.fillRect(h-12,f-12,24,24)}for(let l=0;l<315;l++){let c=o()*Oe,u=o()*29,h=.37+o()**2*1.52;r.fillStyle="rgba(255,255,255,"+(.12+o()*.7)+")",r.fillRect(32+Math.sin(c)*u,32+Math.cos(c)*u,h,h)}});this.puffs=new Mn(new Ri(2,2),new de({map:e,transparent:!0,depthWrite:!1}),this.max),this.puffs.frustumCulled=!1,this.puffs.renderOrder=2,t.add(this.puffs),this.fade=new js(new Float32Array(this.max),1).setUsage(nr),this.puffs.geometry.setAttribute("fade",this.fade),this.impacts=new Mn(new Ri(2,2),this.puffs.material.clone(),240),this.puffs.material.onBeforeCompile=r=>{r.vertexShader=`attribute float fade; varying float density;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 density=fade;`),r.fragmentShader=`varying float density;
`+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.a*=density;`)},this.impacts.frustumCulled=this.impacts.visible=!1,this.impacts.renderOrder=2,t.add(this.impacts);let i=new Ai;this.trails=new Float32Array(1944),i.setAttribute("position",new ni(this.trails,3).setUsage(nr));let s=new Float32Array(1296);for(let r=0;r<s.length;r+=12)s.set([0,0,1,0,0,1,0,1,1,0,1,1],r);i.setAttribute("uv",new ni(s,2)),this.track=new be(i,new de({map:hb(),transparent:!0,opacity:.56,side:he,depthWrite:!1})),this.track.material.forceSinglePass=!0,this.track.frustumCulled=!1,t.add(this.track),this.last=null,this.pos=0,this.freq=0}reset(){this.dust.length=0,this.at=0,this.freq=0,this.last=null,this.impacts.visible=!1,this.trails.fill(0),this.track.geometry.attributes.position.needsUpdate=!0}rebase({city:t,x:e,s:i}){let s=t.slope(i);for(let o of this.dust)o.x-=e,o.y-=s,o.z+=i;this.last=null;let r=this.trails;for(let o=0;o<r.length;o+=3)r[o]-=e,r[o+1]-=s,r[o+2]+=i;this.track.geometry.attributes.position.needsUpdate=!0}spray(t,e,i,s="snow"){let r=this.seed,o=Math.sign(-t.vx||1),a=t.course,l=a.center(t.s)+t.x,c=a.slope(t.s)+t.h,u=-t.s,h=t.pipe?.angle||0,f=-Math.sin(h),d=Math.cos(h);for(let p=0;p<e;p++){let x=s==="edge",m=s==="snow"||x,g=m&&r()<.52,y=m?(g?.012+r()*.048:.084+r()*.13)*i:.04+r()*.051,v=(x?.15:m?.31:.48)+r()*(x?.18:.29),_=r()-.5,b=this.dust[this.at];b||(this.dust[this.at]=b={});let E=s==="rail",A=m?0:E?.06:1.1;if(Object.assign(b,{x:l+_*.5-t.turn*.48-.1,y:c+A+.09+r()*.16,z:u+.32+r()*.43,dx:(_*7+(m?o*Math.abs(t.turn)*3.1:0))*i,dy:(.62+r()*(E?2.62:4.1))*i,dz:-r()*2.6-(m?t.speed*.12:0),rot:r()*6.2,life:v,left:v,initial:y,color:m?jt(a.snow,a.shade,r()*.75):r()>.6?"#fffad0":s==="rush"?"#08edff":"#ffcb00",rail:E,edge:x,drift:m&&!g}),x){let I=Math.abs(t.turn)>.08?-Math.sign(t.turn):Math.sign(_);b.dx+=I*(.9+r()*3.78)*i,b.dz=-t.speed*(.42+r()*.33),b.dx+=t.vx*.57,b.dy=(.72+r()*(g?4.9:2.9))*i,b.color=jt("#fbfdff",a.shade,r()*(g?.4:.36))}if(t.pipe){let I=b.y-c,S=_*.44;b.x=l+f*I+d*S,b.y=c+d*I-f*S;let M=b.dy,R=b.dx;b.dx=d*R+f*M,b.dy=d*M-f*R}this.at=(this.at+1)%this.max}}drawImpacts(t,e,i){let{impacts:s,tmp:r}=this,o=t.fall;if(s.visible=!1,!o)return;let a=0,l=o.impacts;for(let c=l.length-1;c>=0;c--){let u=l[c],h=o.age-u.time;if(h>.65)break;let f=hi(273+c*73),d=u.power,p=(36+68*d)*(i?.36:1);for(let x=0;x<p&&a<s.instanceMatrix.count;x++){let m=u.rail&&x%3!==0,g=m||x%4===0,y=.24+f()*.4,v=f()-.5,_=f(),b=f(),E=f(),A=f()*Oe;if(h>y)continue;let I=.57+d*.82;r.position.set(v*(.45+h*I*11),.09+h*(.8+_*I*(g?7:4)),-h*(1+b*10)),r.position.applyQuaternion(u.surface).add(u.position),r.position.y-=Ee*.5*h*h,r.quaternion.copy(e.quaternion),r.rotateZ(A+h*3);let S=(1-h/y)*I*(g?.038+E*.06:.1+E**2*.25+h*.45);r.scale.set(S,m?S*4:S,1),r.updateMatrix(),s.setMatrixAt(a,r.matrix),m?Na.set(x%2?"#ffae21":"#fff7b3"):Na.setRGB(.49+.51*E,.65+.35*E,1),s.setColorAt(a++,Na)}}s.visible=a>0,s.count=a,s.instanceMatrix.needsUpdate=!0,a&&(s.instanceColor.needsUpdate=!0)}update(t,e,i,s){let r=t.course;this.drawImpacts(t,s,i);let o=!t.air&&!t.rail&&!t.ramp&&(!t.fall||!t.fall.stoppedAt&&t.fall.centroid.y+t.fall.clearance<.5),a=W(Math.abs(t.turn)+t.brake*.9+(t.pipe?Math.abs(Math.sin(t.pipe.angle))*.35:0),0,1),l=t.fall?Math.min(120,15*t.boardSpeed):(92+a*130)*W(t.speed/11,0,1);this.freq+=e*(t.rail?67:o?l:t.rush?22:0)*(i?.48:1),this.freq>1&&(this.spray(t,Math.floor(this.freq),t.rail?.65:.79+a*.79,t.rail?"rail":t.rush?"rush":"edge"),this.freq%=1);let c=t.fall?.44:.206+.18*a;if(!o)this.last=null;else if(!this.last||this.last.s<t.s-.24){let h={s:t.s};if(t.pipe){let f=t.pipe.speed*t.pipe.direction,d=Math.hypot(f,t.speed)||1,p=x=>{let{x:m,h:g,angle:y}=Si(t.pipe.q+x*t.speed/d);return oe(r,t.pipe.offset+m-.048*Math.sin(y),t.s-x*f/d,g+.048*Math.cos(y))};h.a=p(-c),h.b=p(c)}else h.a=oe(r,t.x-c,t.s,t.h+.045),h.b=oe(r,t.x+c,t.s,t.h+.045);this.last&&(this.trails.set([...this.last.a,...this.last.b,...h.a,...h.a,...this.last.b,...h.b],this.pos),this.pos=(this.pos+18)%this.trails.length,this.track.geometry.attributes.position.needsUpdate=!0),this.last=h}let u=0;for(let h of this.dust){if(h.left<=0)continue;if(h.left-=e,h.x+=e*h.dx,h.y+=e*h.dy,h.z+=e*h.dz,h.dy-=Ee*e,h.y<r.slope(-h.z)-.12){h.left=0;continue}let f=1-W(h.left/h.life,0,1),d=h.drift?(1-f)**2*(h.edge?.54:.63):1-f*.66;if(d<.025)continue;this.fade.setX(u,d);let p=h.initial*(h.drift?1+f*1.87:1-f),x=this.tmp;x.position.set(h.x,h.y,h.z),s?x.quaternion.copy(s.quaternion):x.quaternion.identity(),x.rotateZ(h.rot+h.left*(h.rail?.6:2.2)),h.rail?x.scale.set(p*.62,p*3.45,1):x.scale.set(p,p,1),x.updateMatrix(),this.puffs.setMatrixAt(u,x.matrix),this.puffs.setColorAt(u,Array.isArray(h.color)?Na.fromArray(h.color):Na.set(h.color)),u++}this.fade.needsUpdate=!0,this.puffs.count=u,this.puffs.instanceMatrix.needsUpdate=!0,u&&(this.puffs.instanceColor.needsUpdate=!0)}},Na=new Yt;function gg(n){let t=qe(128,128,i=>{let s=i.createRadialGradient(64,64,0,64,64,62);s.addColorStop(0,"#fff"),s.addColorStop(.33,"#ffffffb5"),s.addColorStop(.76,"#ffffff2a"),s.addColorStop(1,"#fff0"),i.fillStyle=s,i.fillRect(0,0,128,128),i.filter="blur(5px)",i.fillStyle="#ffffffd8",i.beginPath(),i.ellipse(64,64,11,45,0,0,Oe),i.fill()}),e=new be(new Ri(1.65,2.68),new de({map:t,transparent:!0,opacity:.52,color:"#142c58",depthWrite:!1,side:he}));return e.material.forceSinglePass=!0,n.add(e),e}var Mh=class{constructor(t){this.verts=14,this.sides=[-1,1].map((e,i)=>{let s=new Ai,r=new Float32Array((this.verts-1)*18),o=new ni(r,3).setUsage(nr);s.setAttribute("position",o);let a=new de({color:i?"#ffde29":"#27f9fb",opacity:.83,transparent:!0,side:he,depthWrite:!1}),l=new be(s,a);return l.frustumCulled=!1,t.add(l),{side:e,pos:o,array:r,mesh:l,mat:a,dots:[]}}),this.clock=0}reset(){for(let t of this.sides)t.mesh.visible=!1,t.dots.length=0}update(t,e,i,s){let r=e.air,o=e.fall?.loose&&e.fall.age<.85,a=o||e.rail?.stunt||r&&(r.special||r.spin.duration||r.flip.duration||r.boosted);if(s||!a&&!e.rush){this.reset();return}this.clock+=i,t.deck.updateWorldMatrix(!0,!1);for(let{pos:l,array:c,mesh:u,mat:h,dots:f,side:d}of this.sides){let p=new U(d*.949,.12,0).applyMatrix4(t.deck.matrixWorld),x=f.at(-1);for((!x||this.clock-x.t>.009)&&f.push({p,t:this.clock});f.length>this.verts||this.clock-f[0].t>.163;)f.shift();if(u.visible=f.length>=2,!u.visible)continue;h.color.set(d<0?"#00eaff":r?.special?.color||"#ffbd0c"),h.opacity=.83*(o?W((.85-e.fall.age)/.36,0,1):1);let m=0;for(let g=1;g<f.length;g++){let y=f[g].p,v=f[g-1].p,_=.065*(g-1)/f.length,b=.065*g/f.length;c.set([v.x,v.y+_,v.z,y.x,y.y+b,y.z,y.x,y.y-b,y.z,y.x,y.y-b,y.z,v.x,v.y-_,v.z,v.x,v.y+_,v.z],m),m+=18}c.fill(0,m),l.needsUpdate=!0}}};var Fa=new U,Sh=new U;function xg(n){let t=n.fall;return Fa.copy(t.centroid).applyQuaternion(t.surface),Fa.x+=n.course.center(n.s)+n.x,Fa.y+=n.course.slope(n.s)+n.h,Fa.z-=n.s,Fa}function yg(n,t){let e=n.fall;if(!e.loose||e.age>=2.4)return 0;let i=Bt(W((2.4-e.age)/1.05,0,1))*Bt(W(e.age/.28,0,1));return Sh.subVectors(e.loose.position,t).clampLength(0,5.8),t.addScaledVector(Sh,(n.pipe?.145:.34)*i),Sh.length()*.54*i}function _g(n,t,e){for(let i=12;i>0;i--){let s=i/12,r=-ne(e.z,t.z,s),o=ne(e.x,t.x,s)-n.center(r),a=n.floor(o,r);t.y=Math.max(t.y,e.y+(a+.1-e.y)/s+.95)}}function vg(n,t){let{size:e,horizon:i,key:s}=t;for(let r of Object.values(n).flat()){let o=r===n.cliff,a=r===n.piste?"snow":r===n.static?"surfaces":o?"granite":r.userData.lamp?"lamps":"sky";r.customProgramCacheKey=()=>"park "+a,r.onBeforeCompile=l=>{r===n.piste&&Wm(l,s),r===n.static&&qm(l,s),l.uniforms.parkSky=t.skyMap,l.uniforms.parkUV=t.skyUV,l.uniforms.parkSize={value:e},l.uniforms.horizon={value:i};let c=o?"varying float belowSnow;":"";if(l.vertexShader=c+`varying vec3 parkView;
`+l.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          parkView=mvPosition.xyz;
          ${o?`vec3 crag=(modelMatrix*vec4(transformed,1.)).xyz;
          belowSnow=-crag.y-crag.z*(${oi});`:""}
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
      `)}}}var wh=class{constructor(t,e,i){this.settings=e,this.media=i,this.canvas=t;let r=document.createElement("canvas").getContext("webgl2",{powerPreference:"high-performance"}),o=r?.getExtension("WEBGL_debug_renderer_info");this.software=!r||!!(o&&/swiftshader|llvmpipe|software renderer/i.test(r.getParameter(o.UNMASKED_RENDERER_WEBGL))),r?.getExtension("WEBGL_lose_context")?.loseContext(),this.software?this.renderer=new vo(t):this.renderer=new Wc({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.camera=new ei(60,1,.06,265),this.aim=new U,this.scene=new Js,this.materials={lamps:Jm(),banner:new de({map:Km(),side:he}),cliff:new de({vertexColors:!0,side:he}),static:new de({vertexColors:!0,side:he}),piste:new de({vertexColors:!0,side:he,map:ug()}),shade:new de({vertexColors:!0,side:he,transparent:!0,depthWrite:!1,opacity:.53}),pines:new de({vertexColors:!0,side:he,alphaTest:.39}),sign:new de({map:fg(),side:he})},this.materials.static.userData.mipScale=1,this.materials.static.userData.finishes=!0,this.materials.shade.forceSinglePass=!0,this.materials.shade.userData.mask=!0,this.materials.pines.userData.mipScale=1,this.materials.cliff.userData.mipScale=4,this.materials.details=this.materials.pines.clone(),this.materials.crowd=this.materials.pines.clone(),this.ambient=new oa("#fffaf1","#bccaf7",1.9),this.key=new vs("#fff2d0",2.2),this.back=new vs("#d1f4ff",.89),this.back.position.set(-4,3,-3),this.scene.add(this.ambient,this.key,this.back),this.sections=new Map,this.backgrounds=new Map,this.rider=new So(this.scene),this.software||(this.haze=new fh(this.scene)),this.sunShadow=new mh(this.scene),this.shadow=gg(this.scene),this.boardShadow=this.shadow.clone(),this.boardShadow.material=this.shadow.material.clone(),this.boardShadow.visible=!1,this.grindShadow=this.shadow.clone(),this.grindShadow.material=this.shadow.material.clone(),this.grindShadow.visible=!1,this.scene.add(this.boardShadow,this.grindShadow),this.collect=new vh(this.scene,this.materials.static),this.spray=new bh(this.scene),this.trails=new Mh(this.scene),this.maxWidth=this.software?1190:1920,this.limit=this.maxWidth,this.count=0,this.average=0,this.smoothRuns=0,this.cameraState={},this.size=new te,this.horizon=new te(105,171),this.skyMap={value:null},this.skyUV={value:null},this.software||vg(this.materials,this),this.resize()}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight,i=this.settings.quality,s=i==="High"?2560:i==="Low"?950:this.limit,r=Math.min(devicePixelRatio||1,1.65,s/t,s*.78/e);this.renderer.setSize(Math.round(t*r),Math.round(e*r),!1),this.size.set(this.canvas.width,this.canvas.height),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.aspect=t/e}performance(t){if(!(this.settings.quality!=="Auto"||t>.24)&&(this.count++,this.average+=t,this.count>33)){let e=this.average/this.count;this.smoothRuns=e<1/58?this.smoothRuns+1:0;let s=e>1/(this.software?48:44)?Math.max(640,Math.round(this.limit*(e>1/34?.8:.9))):this.smoothRuns>=5?Math.min(this.maxWidth,this.limit+80):this.limit;s!==this.limit&&(this.smoothRuns=0),this.limit!==s&&(this.limit=s,this.resize()),this.count=0,this.average=0}}async prepare(t,e){let i=async a=>{let l=await e?.get(a),c=l?new Pe(l):await new tr().loadAsync(this.media(a+".webp"));return l&&(c.needsUpdate=!0),c.colorSpace=ze,c};this.surfaces||(this.surfaces=Promise.all([i("snow"),i("pines"),i("shell"),i("surfaces")]).then(([a,l,c,u])=>{this.materials.static.map=u,this.rider.dress(c);let{piste:h,pines:f,shade:d}=this.materials;h.map.image=a.image,h.map.needsUpdate=!0,f.map=l,d.map=qe(512,512,p=>{p.filter="blur(1.65px)",p.drawImage(f.map.image,0,0,512,372),p.filter="none",p.globalCompositeOperation="source-in",p.fillStyle="#fff",p.fillRect(0,0,512,379),p.globalCompositeOperation="source-over";let x=p.createRadialGradient(72,445,0,72,445,64);x.addColorStop(0,"#fffffff0"),x.addColorStop(.58,"#ffffff66"),x.addColorStop(1,"#fff0"),p.fillStyle=x,p.fillRect(4,381,136,131);let m=p.createLinearGradient(155,0,507,0);m.addColorStop(0,"#fff0"),m.addColorStop(.19,"#fffffff3"),m.addColorStop(.81,"#fffffff3"),m.addColorStop(1,"#fff0"),p.fillStyle=m,p.fillRect(155,389,352,121)})})),!t.pipe&&!this.details&&(this.details=i("rocks").then(a=>{this.materials.details.map=a})),t.megaPark&&!this.cliff&&(this.cliff=i("cliff").then(a=>{this.materials.cliff.map=a}));let s=t.pipe||t.city;s&&!this.crowd&&(this.crowd=i("crowd").then(a=>{this.materials.crowd.map=a})),this.backgrounds.has(t.id)||this.backgrounds.set(t.id,i(t.id));try{[this.sky]=await Promise.all([this.backgrounds.get(t.id),this.surfaces,t.pipe?null:this.details,t.megaPark?this.cliff:null,s?this.crowd:null])}catch(a){throw this.backgrounds.delete(t.id),this.surfaces=this.details=null,t.megaPark&&(this.cliff=null),s&&(this.crowd=null),a}this.scene.background=this.skyMap.value=this.sky,this.skyUV.value=this.sky.matrix,this.rider.reflect(this.sky),this.scene.fog=new Ks(t.fog,35,232),Hm(this,t),this.rider.tilt=this.rider.lean=this.rider.slide=this.rider.rise=0,this.spray.reset(),this.trails.reset(),this.cameraState={};let r=t.pipes>1;this.scene.userData.horizon=this.horizon,r?this.horizon.set(105,171):this.horizon.set(t.pipe?99:106,177);let o=t.city?"mixed":"park";if(r&&!this[o]){let{piste:a,banner:l,pines:c,static:u,details:h,cliff:f,shade:d,lamps:p,crowd:x}=this.materials,m=this[o]={piste:a.clone(),static:u.clone(),banner:l.clone(),pines:c.clone(),shade:d.clone(),crowd:x.clone(),lamps:p.clone(),lanes:Cf(t)};t.city&&Object.assign(m,{cliff:f.clone(),details:h.clone(),junction:new de({map:ig(),side:he})}),this.software||vg(m,this)}this.track(t,0),this.resize()}removeSection(t){let e=this.sections.get(t);this.scene.remove(e),e.traverse(i=>{i.geometry?.dispose(),i.isInstancedMesh&&i.dispose()}),this.sections.delete(t)}range(t,e,i,s,r=Ue,o=0,a=0){if(e>=i)return;let l=t.megaPark&&(t.city||t.pipe)?t:t.id;for(let c=Math.floor(e/r);c*r<i;c++){let u=(t.pipe?"wall":"slope")+c,h=this.sections.get(u);h&&h.userData.source!==l&&(this.removeSection(u),h=null),h||(h=mg(t,c,s,r),h.userData.source=l,this.sections.set(u,h),this.scene.add(h)),h.userData.active=!0,h.position.set(o,t.slope(a)-t.slope(0),-a)}}track(t,e,i=!1,s=null){s&&(t=s,e-=t.tail.s);let r=t.pipes>1,o=t.megaPark&&t.tracks.find(u=>e>=u.s&&e<=u.s+u.len+16),a=e-(t.city&&!i?34:r?182:i||t.pipe?156:16),l=o?Math.min(a,o.s):a,c=e+(i&&!r?150:182);if(t.city){let u=t.tail,h=s?u.x:0,f=s?u.s:0;u&&l<0&&this.range(u.city,l+u.s,Math.min(0,c)+u.s,this.mixed,qi,h-u.x,f-u.s),this.range(t,u?Math.max(0,l):l,Math.min(t.pipeStart,c),this.mixed,Ue,h,f),this.range(t.city,Math.max(t.pipeStart,l),c,this.mixed,qi,h,f)}else this.range(t,l,c,r?this.park:this.materials);for(let[u,h]of this.sections){if(!h.userData.active){this.removeSection(u);continue}h.userData.active=!1;let f=h.userData.canopies;if(f)for(let d of f)d.tree.visible=e<d.s+.2||e>d.s+11}}pose(t,e){if(!t.flow)return this.follow(t,e);let i=this.camera,s=this.cameraState,r=!!t.pipe,o=t.x,a=t.h+t.course.slope(t.s),l=-t.s;s.wasPipe!==r&&(s.boom&&(s.change={boom:s.boom.clone(),rotation:i.quaternion.clone(),fov:i.fov,t:0}),s.y=s.lead=s.yaw=s.follow=s.lift=s.span=s.fly=void 0,s.wasPipe=r),this.follow(t,e);let c=s.change;if(c){c.t=Math.min(1,c.t+e/.66);let f=Bt(c.t),d=i.position;d.set(ne(o+c.boom.x,d.x,f),ne(a+c.boom.y,d.y,f),ne(l+c.boom.z,d.z,f)),i.quaternion.slerp(c.rotation,1-f),i.fov=ne(c.fov,i.fov,f),i.updateProjectionMatrix(),f>=1&&(s.change=null)}(s.boom??(s.boom=new U)).set(i.position.x-o,i.position.y-a,i.position.z-l);let u=W(.89*this.aspect/1.68,.33,.92),h=W(-i.rotation.y*.14,-(1-u)*.48,(1-u)*.48);this.sky.repeat.set(u,.824),this.sky.offset.set((1-u)*.5+h,W(.099+(i.rotation.x+.39)*.36,.002,.176))}follow(t,e){let i=this.camera,s=t.course,r=this.cameraState,o=(M,R,C=8)=>r[M]=r[M]===void 0?R:Zt(r[M],R,C,e);if(t.pipe)return this.pipeCamera(t,o);let a=this.settings.lowMotion?0:1,l=t.s,c=t.turn,u=o("fast",t.rush?1:t.boost?.6:0,3),h=Math.atan((s.center(l+9)-s.center(l-6))/15),f=o("head",h,9),d=Math.min(1,t.h/5),p=4.87+d*.48+Math.max(0,1.2-this.aspect)*1.4,x=-.398+((s.slope(l+9)-s.slope(l-7))/16+.218)*.5-.025*d,m=o("roll",.05*c*a,6),g=s.slope(l)+4.46+o("y",t.h*.885+Math.max(0,t.h-6)*.099,22)-.25*u*a,y=s.center(l)+t.x,v=o("lead",c*.53,10);i.position.set(y-p*Math.sin(f)-v,g,-l+p*Math.cos(f));let _=o("pitch",x,6);i.rotation.set(_,-f-c*.066+W(t.x*.0045,-.07,.07),m,"YXZ"),i.fov=60+Math.max(0,1-this.aspect)*9+a*(u*5.25+t.tuck*1.8+d*1.75),s.megaPark&&this.parkCamera(t),t.fall&&this.tumbleCamera(t,h),i.updateProjectionMatrix();let b=this.sky,E=W(.89*(this.aspect/1.68),.33,.92),A=s.megaPark?.824:1.99+Math.max(0,1.5-this.aspect)*.19;b.repeat.set(E,A);let I=s.megaPark?-i.rotation.y*.14:-i.rotation.y*.105,S=s.megaPark?W(.099+(i.rotation.x+.39)*.36,.002,1-A):1-A-.131+(i.rotation.x+.397)*.63;b.offset.set((1-E)*.5+W(I,-(1-E)*.48,(1-E)*.48),S),this.placeShadow(t,h)}tumbleCamera(t,e){let{camera:i,aspect:s}=this,{fall:r,course:o}=t,a=Bt(W(r.age/.42,0,1))*Bt(W(t.crash/.57,0,1)),l=(t.pipe?t.pipe.direction:r.cameraSide)*(.7+.32*r.age/r.duration)-e,c=xg(t),u=yg(t,c),h=(4.36+.32*r.severity+u)*Math.max(1,.86/s),f=i.position,d=i.getWorldDirection(this.aim).multiplyScalar(6).add(f);if(this.settings.lowMotion){c.y+=.58,i.lookAt(d.lerp(c,.65*a));return}let p=i.rotation.z;f.x=ne(f.x,c.x+h*Math.sin(l),a),f.z=ne(f.z,c.z+h*Math.cos(l),a),f.y=ne(f.y,c.y+h*.47-(r.centroid.y-.75)*.55,a),_g(o,f,c),c.y+=.43,d.lerp(c,a),i.lookAt(d);let x=r.contacts.at(-1),m=(r.age-x.time)*28,g=Math.sin(m)*Math.exp(-m*.43)*x.power;i.rotateZ(p*(1-a)+r.side*(.036*a+.105*g)),i.fov=ne(i.fov,54+Math.max(0,1-s)*8,a)+g*4}parkCamera(t,e=null){let{camera:i,aspect:s}=this,{s:r,x:o,h:a,rail:l}=t;if(e===null&&(i.position.z+=.46),e===null&&!this.settings.lowMotion&&t.time<2.2){let et=1-Bt(W((t.time-.2)/2,0,1));i.position.z+=et*3.4,i.position.y+=et*1.45,i.rotation.x+=et*.145,i.fov+=et*9}if(t.air?.gap&&e===null){let et=Bt(W(t.air.t/.85,0,1))*Bt(W(a/12,0,1));i.position.z+=et*3.5,i.position.y+=et*2.8,i.rotation.x-=et*.152,i.fov+=et*5}if(!l?.stunt)return;let c=t.grind,u=Bt(W(Math.min(c.progress,1-c.progress)/.175,0,1)),{lo:h,t:f}=Pr(l,c.distance),d=l.path[h].up,p=l.path[h+1].up,x=ne(d[0],p[0],f),m=ne(d[1],p[1],f),g=ne(d[2],p[2],f),y=e!==null,v=(y?.82:1)*Math.max(1,.79/s),_=t.course.slope(r)+a,b=l.hand,E=y?e===0?Math.sin(c.progress*Math.PI*2)*.28:e===2?-.21:.1:0,A=l.loop?1.47+E:.13+E,I=v*(l.loop?7.2:6.6),S=Math.sin(A)*b*I,M=Math.cos(A)*I,R=S*x+.45*m+M*g,C=l.loop?2.68-R*.81:Math.max(2.53,2.28-R),L=S+x*C,N=.45+m*C,V=M+g*C,B=i.position,J=y?this.aim.set(o,_+.79,-r):i.getWorldDirection(this.aim).multiplyScalar(6.1).add(B),H=i.rotation.z;B.x=ne(B.x,o+L,u),B.y=ne(B.y,_+N,u),B.z=ne(B.z,-r+V,u),J.x=ne(J.x,o+x*.78,u),J.y=ne(J.y,_+m*.78+.45,u),J.z=ne(J.z,-r+g*.78,u),i.lookAt(J),i.rotateZ(H*(1-u)),i.fov=ne(i.fov,(y?49:62)+Math.max(0,1-s)*9,u)}syncRail(t){let e=t.rail?.bridge?t.rail:t.air?.transfer?.rail,i=t.grind?.next;e!==this.litRail&&(this.litRail=e,this.line=this.changeGuide(this.line,t.course,e,!1)),i!==this.previewRail&&(this.previewRail=i,this.preview=this.changeGuide(this.preview,t.course,i,!0))}changeGuide(t,e,i,s){if(t&&(this.scene.remove(t),t.geometry.dispose()),!i)return null;let r=$m(e,i,(e.city?this.mixed:this.park).static,s);return this.scene.add(r),r}pipeCamera(t,e){let{camera:i,sky:s,aspect:r}=this,{course:o,s:a,x:l,pipe:c}=t,u=Math.sin(c.angle),h=this.settings.lowMotion?0:1,f=Bt(W(c.height/19,0,1)),d=t.rail?.bridge,p=d?t.grind.incoming.transfer:t.air?.transfer,x=e("onLine",d?1:0,10),m=t.air?.approach?.hop,g=this.cameraState.drop=d||m?.44:p&&!t.air.approach?Math.max(this.cameraState.drop||0,1-Bt(W((t.remainingAir-.065)/.86,0,1))):0,y=p?c.direction*(1-2*g):W((l-c.offset)/Ut.rim,-1,1),v=y*y,_=h*(1-Bt(W((t.time-.32)/1.45,0,1))),b=e("fast",t.rush?1:0,4),E=e("span",f,7),A=h?E:0,I=c.multi&&h?1-Bt(W((t.time-.25)/1.03,0,1)):0;c.multi&&this.horizon.set(105+70*I,171+62*I);let S=e("fly",p?1:0,7)*h,M=6.45-v*.91+_*3.9+Math.max(0,1.25-r)*2.3+62*I**1.6-S*.24-x*.69,R=p?c.direction*ne(-.52-.45*A,.39,g):y*(-.45*v+A*1.22);if(d){let gt=Di(t.rail,t.grind.progress+8/t.rail.len);R=Math.atan2(l-gt.x,10)*(.34+h*.57)}else if(m){let gt=t.air.approach.rail;R=Math.atan2(l-gt.x,Math.max(17,gt.s-a))*(.4+h*.6)}let C=e("yaw",R-t.turn*.091*h,d||m?5:8),L=l-u*.61,N=o.slope(a)+t.h+.68*Math.cos(c.angle),V=[1,3,7].includes(p?.rail?.shape),B=.615+E*(h?.219:.08)-v*.037+I*.16+S*.062+x*(V?.174:-.114),J=e("lift",B,10),H=e("follow",t.turn*.119-.075*y*v,6)*h;i.position.set(L+Math.sin(C)*M,N+Math.tan(J)*M,-a+Math.cos(C)*M);let et=.156+_*.065-E*.081+I*.037;i.rotation.set(-J+et,C-H,e("roll",t.turn*.052*h,6),"YXZ"),i.fov=64+Math.max(0,1-r)*8+h*(_*1.5+b*3.1+v*1.5+E*3+I*10+S),t.fall&&this.tumbleCamera(t,0),i.updateProjectionMatrix();let ot=W(.91*r/1.75,.29,.94),ut=c.multi?1.66:1.75;s.repeat.set(ot,ut),s.offset.set((1-ot)*.5+W(i.rotation.y*-.17,-(1-ot)*.49,(1-ot)*.49),1-ut-.165-E*.081),this.placeShadow(t,0)}looseShadow(t){let{boardShadow:e}=this;e.visible=!1;let i=t.fall?.loose;if(!i)return;let{x:s,y:r,z:o}=i.position,a=(d,p)=>Xn(t.course,t.first||0,d,p),l=a(s,o),c=Math.max(0,r-l);if(c>7||r<l-.22)return;let u=Math.atan((a(s,o-.1)-a(s,o+.1))/.2),h=Math.atan((a(s+.1,o)-a(s-.1,o))/.2);if(!Number.isFinite(u+h))return;e.visible=!0,e.position.set(s,l+.065,o),e.rotation.set(u,0,h,"XYZ"),e.rotateX(-Math.PI/2);let f=Sh.set(1,0,0).applyQuaternion(i.orientation);e.rotateZ(Math.atan2(f.x,f.z)),e.scale.set(.48+.08*c,.4+.55*Math.hypot(f.x,f.z),1),e.material.opacity=.47/(1+c)*(t.fall.recovery?.weight??1)}placeShadow(t,e){let{course:i,s}=t,r=i.center(s)+t.x;if(this.looseShadow(t),t.rail?.stunt||i.inGap?.(s)){this.shadow.visible=!1;return}if(t.fall){let{surface:h,centroid:f,clearance:d}=t.fall,p=Math.max(0,f.y+d-.47),x=1.23+p*.16;this.shadow.visible=!0,this.shadow.scale.set(x,x*.93,1),this.shadow.position.set(f.x,.063,f.z).applyQuaternion(h),this.shadow.position.add(this.aim.set(r,i.slope(s)+t.h-d,-s)),this.shadow.quaternion.copy(h),this.shadow.rotateX(-Math.PI/2),this.shadow.material.opacity=.56/(1+p*.8);return}if(t.pipe){if(this.shadow.visible=!t.air&&!t.rail,!this.shadow.visible)return;let h=t.pipe.angle,f=Math.atan((i.slope(s+1)-i.slope(s-1))*.5);this.shadow.position.set(r-Math.sin(h)*.055,i.slope(s)+t.h+Math.cos(h)*.06,-s),this.shadow.rotation.set(f,0,h,"XYZ"),this.shadow.rotateX(-Math.PI/2),this.shadow.rotateZ(-t.turn*1.12),this.shadow.scale.set(1,1,1),this.shadow.material.opacity=.51;return}let o=t.air||t.rail?i.bank(t.x,s):t.h,a=Math.max(0,t.h-o);this.shadow.scale.set(.73+a*.087,.76+a*.032,1),this.shadow.position.set(r-this.key.position.x*(.019+a*.032),i.slope(s)+o+.072,-s+.081+a*.11);let l=i.bank(t.x+.5,s)-i.bank(t.x-.5,s),c=i.floor(t.x,s+.5)-i.floor(t.x,s-.5);if(t.ramp){let h=i.objects[t.ramp.id];l=ui(h,s,t.x+.5)-ui(h,s,t.x-.5),c+=ui(h,s+.5,t.x)-ui(h,s-.5,t.x)}c-=l*Math.tan(e);let u=new U(-l,1,c).normalize();this.shadow.quaternion.setFromUnitVectors(new U(0,0,1),u),this.shadow.rotateZ(e+.39-t.turn*.85),this.shadow.material.opacity=.42-W(a*.054,0,.39),this.shadow.visible=!0}beginReplay(){let{tilt:t,rise:e,lean:i,slide:s}=this.rider;this.riderState={tilt:t,rise:e,lean:i,slide:s};let r=[this.spray.track,this.spray.puffs,this.collect.glow,this.collect.tokens,...this.collect.hoops,...this.trails.sides.map(o=>o.mesh)];this.filmHidden=r.filter(o=>o.visible);for(let o of this.filmHidden)o.visible=!1}endReplay(){for(let t of this.filmHidden)t.visible=!0;Object.assign(this.rider,this.riderState),this.filmHidden=this.riderState=null}renderReplay(t,e,i,s,r,o,a){let{course:l,s:c}=t;this.track(l,c,!0,t.preview),this.syncRail(t);let u=Math.atan((l.center(c+2)-l.center(c-2))*.25);this.placeShadow(t,u),this.rider.update(t,2);let h=this.camera,f=i===0?(.68+3.22*e)*s:i===1?1.24*s:.12;if(o&&i===0&&(f=s*(.36+1.52*e+1.93*Bt(W((e-.74)/.26,0,1)))),t.pipe&&(f=i===0?(.28+2.55*e)*s:i===1?1.45*s:.52*s),r){let I=r.rail?W((e-.095)/.81,0,1):W(1+(r.target-t.x)*s/r.distance,0,1),S=Bt(I);i===0&&(f=(1.4+(Math.PI*2-2.8)*S)*s),i===1&&(f=1.38*(1-2*Bt(W((I-.52)/.44,0,1)))*s),i===2&&(f=.36*(1-2*S)*s)}a&&(f=(i===0?.54+2.03*e:i===1?1.44:.58)*a);let d=f-u,p=t.pipe?.angle||0,x=this.aim.set(l.center(c)+t.x-.78*Math.sin(p),l.slope(c)+t.h+.85*Math.cos(p),-c),m=t.fall?Bt(W(t.fall.age/.18,0,1))*Bt(W(t.crash/.52,0,1)):0,g=0;if(m){let I=xg(t);g=yg(t,I),x.lerp(I,m)}let y=((i===2?5.5:5.1)+g)*Math.max(1,.79/this.aspect),v=(i===2?2.52:.7+.78*Math.cos(f))+(t.pipe?1.15*t.pipe.height/(t.pipe.height+9):0),_=y,b=v;if(r?.rail){let I=t.rail||t.air?.transfer?.rail||r.rail,S=Bt(W(1+Math.min(c-I.s,I.s+I.len-c)/11,0,1))*(t.fall?1-Bt(W(t.fall.age/.65,0,1)):1),M=Bt(W((Ut.radius+.85-t.h)/3.6,0,1)),R=[1,3,7].includes(I.shape),C=ne(Math.atan2(v,y),R?.71+.28*M:.38+.28*M,S),L=Math.hypot(y,v);_=L*Math.cos(C),b=L*Math.sin(C)}h.position.set(x.x+Math.sin(d)*_,x.y+b,x.z+Math.cos(d)*_),(t.fall||a||t.pipe&&!r&&!t.rail)&&_g(l,h.position,x),h.lookAt(x.x,x.y-.06,x.z),h.fov=(i===2?51:47)+m*3,t.rail?.stunt&&this.parkCamera(t,i),h.updateProjectionMatrix();let E=W(this.aspect*.42,.26,.87),A=l.megaPark?.69:i===2?1.85:1.3;this.sky.repeat.set(E,A),this.sky.offset.set((1-E)*(.5-.43*Math.sin(d)),l.megaPark?.25:1-A-.095),this.spray?.drawImpacts(t,h,this.settings.lowMotion),this.draw(t)}event(t,e,i){let s=this.spray;e==="rebase"&&(s.rebase(i),this.trails.reset()),e==="rail"&&t.rail?.bridge&&s.spray(t,43,1.26,"rail"),e==="railPop"&&s.spray(t,i.sweet?69:33,1.25,"rail"),e==="land"&&s.spray(t,i.big?89:55,i.big?1.42:1.04),e==="jump"&&s.spray(t,29,.97),e==="airBoost"&&s.spray(t,68,1.22,"rush"),e==="linked"&&!this.settings.lowMotion&&s.spray(t,62,1.92,"gold"),e==="transfer"&&s.spray(t,i.steps===2?65:32,1.3,"rush"),e==="alley"&&s.spray(t,15,.99,"rush"),e==="specialDone"&&s.spray(t,12,.74,"gold"),e==="hoop"&&s.spray(t,37,1.69,"gold"),e==="bolt"&&s.spray(t,14,.75,"gold"),e==="rush"&&s.spray(t,40,1.33,"rush")}grindContact(t){let e=this.grindShadow;if(e.visible=!!t.rail,!e.visible)return;let{stunt:i,bridge:s,loop:r}=t.rail,{root:o,slope:a}=this.rider;e.quaternion.copy(o.quaternion),i||e.rotateX(s?t.grind.pitch:a.rotation.x),e.position.copy(o.position),e.translateY(s?.019:.006),e.rotateX(-Math.PI/2),e.scale.set(r?1:s?.45:.74,r?.84:s?.35:.52,1),e.material.opacity=s?.85:.72}draw(t){if(this.sections)if(t.course.pipes>1)Qm(this.sections,this.camera.position);else for(let e of this.sections.values())e.userData.lift?.(t.time);this.grindShadow&&this.grindContact(t),this.sunShadow?.update(t,this.rider,this.shadow,this.key),this.haze?.update(t.course,this.camera,this.sky),this.renderer.render(this.scene,this.camera)}scrub(t){this.cameraState={},this.track(t.course,t.s,!1,t.flow?.next),this.syncRail(t),this.pose(t,2),this.rider.update(t,2),this.collect.update(t),this.spray.puffs.count=0,this.spray.drawImpacts(t,this.camera,this.settings.lowMotion),this.draw(t)}render(t,e){this.track(t.course,t.s,!1,t.flow?.next),this.syncRail(t),this.pose(t,e),this.rider.update(t,e),this.collect.update(t),this.spray.update(t,e,this.settings.lowMotion,this.camera),this.trails.update(this.rider,t,e,this.settings.lowMotion),this.draw(t)}};var ct=n=>document.getElementById(n),Cn=n=>Math.round(n).toLocaleString("en-US"),Is=(n,t)=>n.style.setProperty("--fill",t.toFixed(3)),re=(n,t)=>{n.textContent!==t&&(n.textContent=t)},Ge=(n,t)=>{n.hidden===!!t&&(n.hidden=!t)},Xe=n=>"<kbd>"+n+"</kbd>";function Ba(n,t="pop"){n.classList.remove(t),n.offsetWidth,n.classList.add(t)}function pb(n,t,e){let i=n.difficulty==="pro"?"Tap ":"Hold ";if(n.flow){if(n.pipe)return"";let s=n.course;return n.s<43&&s.lap===1?e?i+"Wild + Spin":i+Xe("B")+" + "+Xe("Z")+" to link tricks":n.s>s.pipeStart-110?n.flow.armed||t.grind?"Rail lined up":e?"First rail lined up":"First rail automatic  \xB7  "+Xe("G")+" to hop":n.ramp&&s.objects[n.ramp.id].gap?"Aim through all three rings":s.tail&&n.s<Ue?s.gaps[0]?.s<s.tracks[0].s?"Canyon ahead  \xB7  Hit all three rings":"Straight ahead  \xB7  "+s.tracks[0].name:s.tracks.some(r=>r.s>n.s&&r.s-n.s<55)?"Ride through the centre gate":s.gaps.some(r=>r.s>n.s&&r.s-n.s<88)?"Canyon ahead  \xB7  Aim for the rings":""}return n.course.megaPark?n.s<43?"Go straight for the loop":n.ramp&&n.course.objects[n.ramp.id].gap?"Aim through all three rings":n.s>176&&n.s<222?e?i+"Wild + Spin":i+Xe("B")+" + "+Xe("Z")+" through the jump":n.s>380&&n.s<443?e?"Tap Bank or keep linking":Xe("E")+" Bank bonus  \xB7  "+Xe("Q")+" Rewind 5s":n.s>817&&n.s<866?"Try a side jump or rail":"":n.course.id==="clouds"?n.s<38?e?i+"Wild as you take off":i+Xe("B")+" as you take off":n.s>131&&n.s<158?e?"Try Backflip and Spin together":"Try "+Xe("Z")+" + "+Xe("X")+" together":n.s>226&&n.s<267?e?"Tap Jump in the air to boost":Xe("Space")+" Boost again in the air":n.s>339&&n.s<377&&!e?Xe("1")+" \u2013 "+Xe("8")+" Pick your tricks":"":n.course.index!==0?"":n.s<39&&!e?Xe("\u2190")+Xe("\u2192")+" Carve  \xB7  "+Xe("Space")+" Jump":n.s<39&&e?"Steer with the arrows":n.s<56?"Ramps launch you automatically":n.s>92&&n.s<132&&!n.rail?"Line up with the rail to slide":n.s>158&&n.s<195?e?"Tap Jump anywhere":Xe("Space")+" Jump anywhere":n.s>250&&n.s<287?"Ride up either bank for a wall air":n.s>390&&n.s<427?"Try a grab and a spin together":n.s>736&&n.s<772?e?"Tap Jump on a ramp for extra air":Xe("Space")+" On the ramp for extra air":""}var Eh=class{constructor(t,e){this.touch=e,this.settings=t;let i=e?"Land":"\u2193";this.landingLabels={ride:"Release on green",prepare:"Release tricks",release:"Release tricks!",safe:"Board level",late:"Too late!",early:"Too early!",held:"Release first!",short:"Unfinished trick",finishing:"Finishing trick",rescue:e?"Boost now!":"Space \xB7 Boost!",ready:"Tap "+i+" on green",stomp:"Tap "+i+" now!",good:"Landing set",perfect:"Perfect!"},this.releaseAndTap="Let go, then "+i,this.progress=ct("distance").querySelector(".progress"),this.bar=ct("meter"),ct("railTrack").style.setProperty("--gold",ki*100+"%"),this.grindButton=document.querySelector("[data-hold=grind]"),this.jumpButton=document.querySelector("[data-hold=jump]"),this.railButtons=["flip","front","wild"].map(r=>document.querySelector("[data-hold="+r+"]")),this.spans=[...ct("keyline").children],this.arrows=["left","right"].map(r=>document.querySelector("[data-hold="+r+"]")),this.reset();let s="";for(let r=0;r<52;r++){let o=Math.random()*52-26+r%2*180;s+=' <i style="--dir:'+o+"deg;--t:"+(Math.random()*.35+.32)+"s;--d:-"+Math.random()+'s"></i>'}ct("rushFlash").innerHTML=s}reset(){this.holdUntil=0,this.pickupEnd=0,this.tipText="",this.flashUntil=this.noteEnd=0,this.pipeMode=null,this.cue="",this.mapState="";for(let t of this.arrows)t.classList.remove("aim");this.fallUntil=0,ct("landing").dataset.cue="";for(let t of["pipeHud","pumpCue","pipeCombo","landing","stomp"])ct(t).hidden=!0;ct("hud").classList.remove("fallen"),ct("trick").classList.remove("wipeout");for(let t of["tip","pickup","trick","chain","rushLabel","bank","bankNote"])ct(t).hidden=!0;ct("rushFlash").classList.remove("active"),ct("keyline").style.opacity="1"}popup(t,e,i,s=!1){let r=ct("trick");r.hidden=!1,r.classList.toggle("air",!!s);let o=t.length>19?"true":"false";r.dataset.wide!==o&&(r.dataset.wide=o),re(ct("trickInfo"),e||""),re(ct("trickName"),t),re(ct("points"),i||""),s||Ba(r)}pickup(t,e){this.pickupEnd=e+.8;let i=ct("pickup");i.hidden=!1,re(i,t),Ba(i)}event(t,e,i){let s=t.time;if(e==="score"){this.holdUntil=s+(i.moves>=3?1.55:1.22);let r=i.ring?"Ring bonus":i.pop?"Super pop":i.style?"Fresh trick":i.clean?"Clean landing":"Landed",o=i.moves>=2?i.moves+" moves  \xB7  "+(i.clean?"Clean landing":"Landed"):r,a=i.name;if(i.stunt&&(o=(i.gold?"Gold exit":i.stunt.name)+"  \xB7  "+i.moves+" moves"),i.gap&&(o=i.gap.width+" m gap  \xB7  "+(i.rings===3?"Perfect rings":i.rings+"/3 rings")),i.wall){let l=i.wall.transfer;o=i.wall.complete?"All 5 pipes!":l?l.distance+" m gap":i.wall.above.toFixed(1)+" m air",i.wall.rail&&!i.wall.complete&&(o=Math.round(i.wall.rail.distance)+" m grind"),i.wall.complete&&this.pickup("Park bonus!",s),i.moves?(o+="  \xB7  "+i.moves+(i.moves===1?" move":" moves"),Ba(ct("pipeCombo"),"linked")):i.wall.perfect&&(a="Perfect pop")}if(t.flow&&i.moves){let l=t.flow.moves;Math.floor(l/50)>Math.floor((l-i.moves)/50)&&(this.pickup(Cn(l)+" moves linked!",s),Ba(ct("pipeCombo"),"linked"))}i.perfect&&(o="Perfect +"+.25*100+"%"+(i.moves?"  \xB7  "+i.moves+(i.moves===1?" move":" moves"):"")),this.popup(a,o+(i.multiplier>1?"  \xD7"+i.multiplier:""),"+"+Cn(i.pts))}else if(e==="banked"||e==="bankLost"){let r=e==="bankLost",o=ct("bankNote");this.noteEnd=s+1.78,o.classList.toggle("lost",r),re(o,r?this.touch?"Bonus lost \xB7 Rewind?":"Bonus lost \xB7 Q to retry":"Banked +"+Cn(i.pts)),Ge(o,!0),Ba(o)}else if(e==="lap")this.pickup("Lap "+Cn(i)+"!",s);else if(e==="stuntCharge")this.pickup(i.sweet?"Gold exit!":"Pop loaded!",s);else if(e==="gap")this.pickup(i.width+" m gap!",s);else if(e==="perfectCatch")this.pickup("Perfect rail +"+.25*100+"%!",s);else if(e==="crash"){this.pickupEnd=this.flashUntil=0,this.holdUntil=this.fallUntil=s+Math.max(1.6,i.duration+.1);let r=i.reason==="missed"?this.touch?"Tap Land on green":"Tap \u2193 on green":Lo[i.reason],o=i.lost&&(t.flow||t.pipe)?"  \xB7  "+Cn(i.lost)+(i.lost===1?" move":" moves")+" lost":"";i.bonus&&re(ct("bankNote"),"Lost "+Cn(i.bonus)+" bonus");let a=i.detached?"Board off!  \xB7  ":"";this.popup(i.rail?"Rail wipeout!":"Wipeout!",a+r+o,this.touch?"Tap rewind to retry":"Q  Rewind   \xB7   Y  Replay")}else e==="pump"&&this.pickupEnd<=s?this.pickup("Pumped!",s):e==="alley"?this.pickup("Alley-oop!",s):e==="railAim"?this.pickup(i.name+"!",s):e==="railCharge"?this.pickup("Kicker charged!",s):e==="rail"&&i?.bridge?this.pickup(t.grind.number>1?"Rail "+t.grind.number+" linked!":"Locked on!",s):e==="railPop"?this.pickup(i.hop?i.sweet?"Gold hop!":"Rail hop!":i.sweet?"Perfect pop!":"Kick out!",s):e==="transfer"?this.pickup(i.steps===2?"Double transfer!":i.distance+" m transfer!",s):e==="linked"&&!i.complete&&(!t.flow||this.pickupEnd<=s)?this.pickup(i.count+" walls linked!",s):e==="pipePop"&&i.perfect?this.pickup("Perfect pop!",s):e==="bolt"?this.pickup("+"+i.pts,s):e==="airBoost"?this.pickup("Air boost!",s):e==="boost"?this.pickup("Boost!",s):e==="hoop"?this.pickup(t.air?.gap?t.air.rings===3?"Perfect rings!":t.air.rings+"/3 rings":"Ring +350",s):e==="rush"&&(this.pickup("Rush!",s),this.flashUntil=s+1.35)}setupMap(t){let e=ct("cityMap").querySelector("svg");e.innerHTML=t.centers.map((i,s)=>`<g transform="translate(${90+i/2},0)">
      <path d="M-13 21Q-13 34 -4 34H4Q13 34 13 21" stroke="${t.colors[s]}"/>
      <text y="54">${s+1}</text><path class="tick" d="M7 47l2.5 2.5L14 44"/>
    </g>`).join("")+'<circle id="cityDot" r="5" fill="#ffdf00" stroke="#071938" />',this.mapLanes=[...e.querySelectorAll("g")]}cityMap(t){let e=t.pipe,i=t.air?.transfer||t.grind?.incoming?.transfer,s=[e.lane,i?.to,e.visited.size,e.direction,e.hits].join(",");if(this.mapState!==s){this.mapState=s,this.mapLanes.forEach((l,c)=>{l.classList.toggle("active",c===e.lane),l.classList.toggle("target",c===i?.to),l.classList.toggle("visited",e.visited.has(c))});let o=i?"Pipe "+(i.from+1)+" \u2192 "+(i.to+1)+" \xB7 "+i.distance+" m":"Pipe "+(e.lane+1)+" \xB7 "+e.visited.size+"/5 visited",a=e.ending?"Next lap":"Wall "+(e.hits+1)+" / "+e.walls;re(ct("cityRoute"),t.flow&&!i?a+" \xB7 Pipe "+(e.lane+1):o),ct("pipeHud").dataset.direction=e.direction>0?"right":e.direction<0?"left":""}let r=ct("cityDot");r.setAttribute("cx",(90+(t.x+(e.ending&&t.flow?t.course.tail.x:0))/2).toFixed(2)),r.setAttribute("cy",(34-13*Math.min(1,t.h/Ut.radius)-15*Math.sqrt(e.height/Ut.boostedMax)).toFixed(2))}pipe(t,e){let i=t.pipe,s=i.hits,r=!!t.air,o=Math.min(s+1,i.walls);if(!i.endless&&!t.flow&&Is(this.progress,s/i.walls),t.flow||re(ct("distanceText"),i.endless?"Endless  \xB7  Wall "+o:"Wall "+o+" / "+i.walls),i.multi)this.cityMap(t);else{let B=ct("pipeDot");B.setAttribute("cx",(42+32*t.x/Ut.rim).toFixed(2)),B.setAttribute("cy",(60-22*Math.min(1,t.h/Ut.radius)-31*Math.sqrt(i.height/Ut.boostedMax)).toFixed(2)),ct("pipeGuide").style.transform=i.direction>0?"translateX(64px)":"",ct("pipeGuide").style.opacity=i.direction?"1":"0"}let a=r&&t.vh>0&&i.height===i.peak,l=t.rail?.bridge&&t.grind,c=t.air?.approach,u=i.armed||i.autoRail&&!e.left&&!e.right||!!(e.grind&&(!i.direction||i.hasLane())),h=l&&l.progress>=ki,f=l?.next,d=f&&e.grind,p=f?.dir===1?"left":"right";re(this.grindButton,l?f?"Hop":"Drop":"Grind");let x=this.spans[7].lastChild,m=l?f?" Hop":" Drop":" Grind";x.textContent!==m&&(x.textContent=m);let g=this.spans[0].lastChild,y=l?" Aim":" Transfer";i.multi&&g.textContent!==y&&(g.textContent=y),re(ct("heightLabel"),l?"Grind":a?"Above lip":r?"Peak air":s?"Last air":"Above lip"),re(ct("heightValue"),(l?l.distance:r?i.peak:i.lastPeak).toFixed(1));let v=i.moves+(l?l.incoming.combo+1+l.moves.length+l.spin.count:t.air?.combo||0);t.flow||Ge(ct("pipeCombo"),v>0),v&&!t.flow&&(re(ct("linkCount"),i.streak?i.streak+(i.streak===1?" wall":" walls"):"Combo"),re(ct("linkMoves"),v+(v===1?" move":" moves")));let _=ct("pumpCue"),b=r?i.transferOption(t):0,E=i.multi&&(!i.direction||i.canCatch(t)),A=E&&!c&&!l&&!u&&(r?b>0:!i.sweetSpot),I=this.settings.hints&&!t.crash&&!i.ending&&(l||(r?b>0||c||E:i.pop!==2));Ge(_,I);let S=ct("grindOffer");if(Ge(S,(A||!!(f&&!d))&&!this.touch),!S.hidden){re(S.firstElementChild,l?"Space":"G");let B=l?" Drop":" Grind";S.lastChild.textContent!==B&&(S.lastChild.textContent=B)}if(Ge(ct("railTrack"),!!l),l&&Is(ct("railTrack"),l.progress),this.grindButton.classList.toggle("aim",!!(E&&I&&!u)),this.grindButton.classList.toggle("active",!!(l||c||u&&!r)),this.spans[7].classList.toggle("ready",!!(l||c||u&&!r)),this.touch&&this.arrows.forEach((B,J)=>B.classList.toggle("aim",!!(I&&(f?f.dir===1-J*2:!l&&!c&&(b||(i.multi?i.hasLane():!i.pumped))&&i.direction===J*2-1)))),!I)return;let M=i.direction>0?"right":"left",R=i.direction>0?"\u2192":"\u2190",C=this.touch?"Pop":"Space",L,N,V;l?(L=h?"gold":"grinding",f?(N=this.touch?"Hop":d?"Space":"G",V=this.touch?(h?"Gold \xB7 ":"To the ")+p:(h?"Big hop ":"Hop ")+p):(N=this.touch?"Drop":"Space",V=h?"Gold drop!":(this.touch?"Into pipe ":"Drop into pipe ")+(l.incoming.transfer.to+1))):c?(L=t.air.charged?"charged":"charge",N=t.air.charged?"\u2713":this.touch?"Charge":"Space",V=t.air.charged?"Kicker ready":"Charge kicker"):i.multi&&r&&E&&!b?(L="grind",N=this.touch?"Grind":"G",V="Catch rail"):i.multi&&r?(L=b===2?"skip":M,N=R,V=(b===2?"Tap again \xB7 Skip to ":"Tap to pipe ")+(i.lane+1+i.direction*b)):i.multi&&u&&!i.sweetSpot?(L="armed",N="\u2713",V=i.direction?"Rail to pipe "+(i.lane+1+i.direction):"Rail lined up"):i.multi&&!i.direction?(L="start",N="\u2190 \u2192",V="Hold to transfer"):i.multi&&!i.sweetSpot&&i.hasLane()?(L=M,N=R,V="Hold to pipe "+(i.lane+1+i.direction)):i.multi&&!i.sweetSpot?(L="outer",N=this.touch?"Wild":"B",V="Outer wall \xB7 Trick"):(L=i.direction?i.sweetSpot?"pop":i.pumped?i.pop?"loaded":"pumped":M:"start",[N,V]={start:["\u2190 \u2192","Choose a wall"],left:["\u2190","Pump left"],right:["\u2192","Pump right"],pumped:[C,this.touch?"At blue line":"Pop at blue line"],loaded:["\u2713","Pop ready"],pop:[C,this.touch?"Now!":"Pop now!"]}[L]),this.cue!==L&&(this.cue=_.dataset.cue=L),re(_.firstElementChild,N),re(ct("cueText"),V)}endlessPark(t){let e=t.grind,i=t.pipe,s=t.flow.moves+(t.air?.combo||0);e&&(s+=(e.incoming?.combo||0)+e.moves.length+e.spin.count),Ge(ct("pipeCombo"),s>0),s&&(re(ct("linkCount"),"Combo"),re(ct("linkMoves"),Cn(s)+(s===1?" move":" moves")));let r=t.course.lap-+!!i?.ending,o=t.flow.distance,a=o<1e3?Math.floor(o)+" m":(o/1e3).toFixed(2)+" km";re(ct("distanceText"),"Lap "+Cn(r)+"  \xB7  "+a)}stunt(t){let e=ct("pumpCue");if(Ge(e,t.rail?.stunt&&this.settings.hints),e.hidden)return;let i=t.grind,s=i.progress>=ts;Ge(ct("grindOffer"),!1),Ge(ct("railTrack"),!0),Is(ct("railTrack"),i.progress);let r=s?"gold":"grinding";this.cue!==r&&(this.cue=e.dataset.cue=r),re(e.firstElementChild,i.sweet?"\u2713":this.touch?"Pop":"Space"),re(ct("cueText"),i.sweet?"Gold exit!":s?"Pop now!":i.pop?"Tap again on gold":"Pop on gold")}bank(t){let e=t.bank,i=ct("bank"),s=!e.links&&!e.queued,r=t.rail?.stunt||t.rail?.bridge||t.air?.combo>0;if(Ge(ct("bankNote"),this.noteEnd>t.time&&s),Ge(i,!t.finished&&(!s||r&&this.noteEnd<=t.time)),i.hidden)return;let o=e.queued?"true":"false";i.getAttribute("aria-pressed")!==o&&i.setAttribute("aria-pressed",o),re(ct("bankLabel"),e.queued?"On landing":s?"Bank on landing":"Bank"),re(ct("stake"),t.atStake?"+"+Cn(t.atStake):""),re(ct("factor"),e.links?"\xD7"+t.bankMultiplier:"")}landing(t){let e=ad(t),i=ct("landing"),s=ct("stomp"),r=t.difficulty==="pro";if(Ge(i,e||t.fall),Ge(s,this.touch&&r&&e),t.fall){let{contacts:a,distance:l,entrySpeed:c,stoppedAt:u}=t.fall;return i.dataset.cue!=="tumble"&&(i.dataset.cue="tumble"),re(ct("landAction"),Math.round(l)+" m tumble"),re(ct("landTime"),u?"Stopped":a.length+(a.length===1?" impact":" impacts")),Is(i,u?1:Math.min(.97,Math.max(0,1-t.boardSpeed/c))),Ge(ct("pumpCue"),!1),!0}if(!e)return!1;i.dataset.cue!==e&&(i.dataset.cue=e,re(ct("landAction"),r&&e==="release"?this.releaseAndTap:this.landingLabels[e]),s.classList.toggle("now",e==="stomp"),re(s,zs(e)?"Miss":t.air.stomp?"Set":"Land"));let o=t.remainingAir;return Is(i,1-o/1.3),re(ct("landTime"),o.toFixed(2)+" s"),Ge(ct("pumpCue"),!1),!0}update(t,e){let i=t.time;if(t.fall&&(this.fallUntil||this.event(t,"crash",t.fall.info),this.fallUntil=this.holdUntil=i+t.crash+.1),ct("hud").classList.toggle("fallen",t.fall?.age<.45),ct("trick").classList.toggle("wipeout",i<this.fallUntil&&!t.air&&!t.rail),re(ct("score"),Cn(t.score)),this.bank(t),re(ct("speed"),String(t.velocity)),Ge(ct("chain"),!t.finished&&t.combo>=2),t.combo>=2&&(re(ct("combo"),"\xD7"+t.multiplier),Is(ct("comboTime"),t.timer)),Ge(ct("rushLabel"),t.rush),Is(this.bar,t.rush?t.rush/gf:t.energy),this.pipeMode!==!!t.pipe){this.pipeMode=!!t.pipe;let x=t.difficulty==="pro",m=v=>(100*(1-v/1.3)).toFixed(2)+"%",g=ct("landing");g.style.setProperty("--green",m(x?.46:.72)),g.style.setProperty("--gold",m(x?.2:.46)),g.style.setProperty("--end",m(x?0:.16)),ct("railTrack").style.setProperty("--gold",(!t.pipe&&t.course.megaPark?ts:ki)*100+"%"),ct("hud").classList.toggle("mega",!!t.course.megaPark),ct("hud").classList.toggle("mixed",!!t.flow),Ge(ct("pipeHud"),this.pipeMode||!!t.flow),Ge(ct("pipeHeight"),this.pipeMode);for(let v of this.arrows)v.classList.remove("aim");this.mapState="";let y=!!t.pipe?.multi;Ge(ct("cityMap"),y),ct("soloMap").toggleAttribute("hidden",y),y&&this.setupMap(t.course),ct("hud").classList.toggle("city",y),ct("hud").classList.toggle("pipe",this.pipeMode),ct("distance").classList.toggle("endless",t.endless),ct("distance").querySelector("use").setAttribute("href",t.endless?"#i-infinity":y?"#i-city":t.pipe?"#i-pipe":t.course.megaPark?"#i-loop":"#i-peak"),this.spans[7].hidden=!y,this.spans[0].lastChild.textContent=y?" Transfer":t.pipe?" Pump":" Carve"}if(t.pipe)this.pipe(t,e);else if(t.course.megaPark&&this.stunt(t),!t.flow){let x=Io(t);Is(this.progress,Math.min(1,x/t.course.length)),re(ct("distanceText"),Math.max(0,Math.ceil((t.course.length-x)/10)*10).toLocaleString("en-US")+" m")}t.flow&&this.endlessPark(t),ct("rushFlash").classList.toggle("active",!this.settings.lowMotion&&!!(t.rush||t.boost)),Ge(ct("pickup"),this.pickupEnd>i);let s=t.air,r=this.settings.hints&&(this.settings.plays<3||t.course.id==="clouds"||t.course.megaPark),o="";if(s&&!t.finished){let x=Ir(s,!0);if(x||s.grip||s.tricks.length||s.special||s.entry?.count){let g=s.combo+(s.spin.duration?1:0)+(s.flip.duration?1:0)+(s.special?1:0),y=s.approach?.hop?"To rail "+(s.entry.rails+1)+"  \xB7  ":g>1?g+" moves  \xB7  ":s.pop?"Super pop  \xB7  ":"",v="",_=s.special?.name||(s.gripPose>.25?s.grip:"");if(_&&x?v=x:_&&s.gripPose>.25&&_!==s.grip&&(v=s.grip),s.queue.length){let E=s.queue[0]==="wild"?Do[t.tour%Do.length]:s.queue[0];v+=(v?"   \xB7   ":"")+"Next  "+ns[E].name}let b=s.gap?s.gap.width+" m gap  \xB7  "+s.rings+"/3 rings":s.t.toFixed(1)+" s airtime";this.popup(_||s.move,y+b,v,!0)}else ct("trick").hidden=!0,this.settings.hints&&(t.difficulty==="chill"||t.remainingAir>1.3)&&(o=this.touch?"Tap Wild for tricks":Xe("B")+" Wild tricks",s.gap&&s.rings<3?o+="  \xB7  "+s.rings+"/3 rings":!s.boosted&&!s.approach&&(o+=this.touch?"  \xB7  Tap Boost":"  \xB7  "+Xe("Space")+" Air boost"));this.holdUntil=0}else if(t.rail){let x=t.rail.stunt?t.rail.name:t.rail.bridge?"Rail "+t.grind.number+"/"+Xh+" \xB7 "+t.rail.name:t.rail.curve?"Rainbow slide":"Boardslide",m=No(t.grind,!0),g=Math.floor(t.grind.distance??Math.max(0,t.s-t.rail.s))+" m",y=m.length?m.slice(-2).join(" + "):t.rail.bridge?"Boardslide":x,v=t.rail.bridge||t.rail.stunt?(t.grind.outFlip==="front"?"Frontflip":"Backflip")+" ready":"",_=m.length||t.rail.bridge?x+"  \xB7  "+g:g;this.popup(y,_,v,!0)}else this.holdUntil<=i&&(ct("trick").hidden=!0,this.flashUntil>i?this.popup("Rush!","Double points","",!0):r&&(o=pb(t,e,this.touch)));(this.landing(t)||t.crash)&&(o=""),this.tipText!==o&&(this.tipText=o,ct("tip").innerHTML=o,ct("tip").hidden=!o);let a=this.settings.hints&&(!!s||!!t.rail||!!t.pipe||i<(this.settings.plays===0?30:10));ct("keyline").style.opacity=a?"1":"0";let l=!!s?.approach,c=!!s&&(l?!s.charged:!s.boosted),u=this.jumpButton,h=!!t.rail;if(this.grinding!==h){this.grinding=h;let x=h?["Tail press","Nose press","Handplant"]:["Backflip","Frontflip","Wild"];[3,5,6].forEach((m,g)=>{this.spans[m].lastChild.textContent=" "+x[g],this.railButtons[g].textContent=x[g]})}let f=h||!!t.pipe,d=c||(t.rail?.stunt?t.grind.progress>=ts:t.rail?.bridge?t.grind.progress>=ki:!s&&t.pipe?.sweetSpot&&t.pipe.pop!==2),p=t.rail?.bridge?t.grind.next&&e.grind?"Hop":"Drop":l?c?"Charge":"Ready":c?this.touch?"Boost":"Air boost":s?"Used":f?"Pop":"Jump";if(this.touch)re(u,p),u.classList.toggle("ready",!!d);else{re(ct("spaceLabel"),p),this.spans[1].classList.toggle("ready",!!d);let x=[e.left||e.right,e.jump,e.spin,e.flip,e.grab,e.front,e.wild,e.grind];this.spans.forEach((m,g)=>m.classList.toggle("held",!!x[g]))}}};var Th=class{constructor(t,e){this.settings=t,this.url=e,this.playing=!1,this.windLevel=0,this.surfLevel=0,this.grindLevel=0}async unlock(){let t=window.AudioContext||window.webkitAudioContext;if(t){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{let e=this.ctx=new t;this.master=e.createGain(),this.master.connect(e.destination),this.music=e.createGain(),this.music.connect(this.master),this.fx=e.createGain(),this.fx.connect(this.master),this.music.gain.value=0,this.noise=e.createBuffer(1,2*e.sampleRate,e.sampleRate);let i=this.noise.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;this.wind=this.loop("lowpass",490,.2),this.surf=this.loop("bandpass",2600,.65),this.grind=this.loop("bandpass",5100,5.1),this.volume(),e.state==="suspended"&&await e.resume()}catch{this.ctx=null}}}loop(t,e,i){let s=this.ctx,r=s.createBufferSource();r.buffer=this.noise,r.loop=!0;let o=s.createBiquadFilter();o.type=t,o.frequency.value=e,o.Q.value=i;let a=s.createGain();return a.gain.value=0,r.connect(o).connect(a).connect(this.fx),r.start(0,Math.random()),{source:r,filter:o,level:a}}async load(){if(!(this.loading||!this.ctx)){this.loading=!0;try{let t=await(await fetch(this.url)).arrayBuffer();this.buffer=await this.ctx.decodeAudioData(t),this.musicStart()}catch{this.loading=!1}}}musicStart(){if(!this.ctx||!this.buffer||!this.playing||this.track)return;let t=this.ctx.createBufferSource();t.buffer=this.buffer,t.loop=!0,t.loopEnd=Math.min(72,this.buffer.duration),t.connect(this.music),this.track=t,this.offset=this.offset||0,t.start(0,this.offset%t.loopEnd),this.began=this.ctx.currentTime-this.offset,this.volume()}run(t,e=!1){this.playing=t,this.ctx&&((!t||e)&&(this.track&&(this.offset=this.ctx.currentTime-this.began,this.track.stop(this.ctx.currentTime+.04),this.track=null),e&&(this.offset=0),this.activity(0,0,0)),t&&(this.load(),this.musicStart()),this.volume())}volume(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this.settings;this.master.gain.setTargetAtTime(e.sound?.86:0,t,.012),this.fx.gain.setTargetAtTime(e.effects,t,.013),this.music.gain.setTargetAtTime(this.playing?e.music*.86:0,t,.023)}beep(t,e,i,s=.1,r=0,o="sine"){if(!this.ctx||!this.settings.sound)return;let a=this.ctx,l=a.currentTime+r,c=a.createOscillator(),u=a.createGain();c.type=o,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(e,l+i),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(s,l+.007),u.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(u).connect(this.fx),c.start(l),c.stop(l+i+.02)}swish(t,e,i,s=.22,r=0){if(!this.ctx||!this.settings.sound)return;let o=this.ctx,a=o.currentTime+r,l=o.createBufferSource();l.buffer=this.noise;let c=o.createBiquadFilter(),u=o.createGain();c.type="bandpass",c.Q.value=1.3,c.frequency.setValueAtTime(t,a),c.frequency.exponentialRampToValueAtTime(e,a+i),u.gain.setValueAtTime(0,a),u.gain.linearRampToValueAtTime(s,a+.02),u.gain.exponentialRampToValueAtTime(1e-4,a+i),l.connect(c).connect(u).connect(this.fx),l.start(a,Math.random()),l.stop(a+i+.04)}play(t,e){if(e?.detached&&(t==="crash"||t==="tumble")){let i=1/Math.sqrt(e.rate||1);this.beep(1430/i,208,.076*i,.18,.032,"triangle"),this.swish(6100/i,820,.147*i,.41,.055),this.beep(971/i,165,.092*i,.13,.086,"triangle")}switch(t){case"ui":this.beep(590,850,.09,.096,0,"triangle");break;case"rewind":this.swish(6200,190,.4,.27),this.beep(1300,130,.35,.08,0,"triangle");break;case"banked":this.beep(530,1740,.22,.083),this.beep(950,2020,.24,.063,.081);break;case"bankLost":this.beep(280,92,.27,.077,0,"triangle");break;case"landNow":this.beep(570,920,.11,.072,0,"triangle");break;case"perfectCatch":this.beep(1400,2050,.22,.072,.04);break;case"stunt":this.swish(170,4100,.56,.31);break;case"stuntCharge":this.beep(340,e.sweet?1480:740,.23,.078);break;case"go":this.swish(250,4900,.42,.29),this.beep(127,560,.32,.13,0,"triangle");break;case"pump":this.swish(170,1400,.38,.23),this.beep(112,250,.24,.086,0,"triangle");break;case"transfer":this.swish(320,e.steps===2?6100:3100,.68,.22),this.beep(165,e.steps===2?1430:880,.39,.072,.06,"triangle");break;case"pipePop":this.swish(530,3700,.25,.23),this.beep(320,e.perfect?1300:650,.22,.085,0,"triangle"),e.perfect&&this.beep(580,1750,.27,.06,.049);break;case"jump":this.swish(800,6700,.45,.28),this.beep(149,76,.139,.093);break;case"linked":this.swish(175,2350,.63,.26,.12),this.beep(276,938,.29,.071,.16,"triangle"),this.beep(375,1550,.4,.053,.25,"triangle");break;case"alley":this.swish(400,3500,.45,.18);break;case"trick":this.swish(400,1850,.5,.12);break;case"special":this.swish(190,3800,e.duration*.8,.19),this.beep(355,1255,.27,.042,0,"triangle");break;case"specialDone":this.swish(2100,710,.2,.13),this.beep(1345,870,.147,.067);break;case"airBoost":this.swish(818,6110,.52,.33),this.beep(134,890,.31,.13,0,"triangle"),this.beep(369,960,.43,.064,.048);break;case"railAim":this.swish(260,2900,.41,.21),this.beep(320,980,.18,.07,0,"triangle");break;case"railCharge":this.swish(500,6300,.55,.24),this.beep(190,1200,.43,.064);break;case"railPop":this.beep(1890,440,.13,.093),this.swish(320,e.sweet?7100:4e3,.48,.34),e.hop&&this.swish(290,4650,.51,.22,.1),e.sweet&&this.beep(170,1330,.29,.078,.039,"triangle");break;case"rail":this.beep(1870,890,.23,.1),this.swish(6410,3025,.18,.18);break;case"land":this.swish(2800,180,.46,.4),this.beep(134,46,.21,e.big?.24:.16),e.perfect&&this.beep(1400,2050,.22,.072,.04);break;case"score":this.beep(720,1100,.22,.04,.024),this.beep(980,1400,.23,.04,.09);break;case"bolt":{let i=710+e.seq*132;this.beep(i,i*1.24,.17,.098),this.beep(i*1.5,i*1.63,.26,.055,.031);break}case"hoop":this.beep(661,1490,.37,.11),this.swish(1200,5200,.51,.21);break;case"rush":case"boost":this.swish(185,1070,.74,.48),this.beep(92,439,.56,.135,0,"triangle"),this.beep(868,1710,.42,.038,.1);break;case"crash":this.swish(2750,91,.52+.38*e.severity,.37+.21*e.severity),this.swish(2940,164,.63,.21,.15),this.beep(e.rail?520:231,42,.29,.16+.1*e.severity,0,"triangle");break;case"tumble":{let i=e.power,s=1/Math.sqrt(e.rate||1);this.swish((e.board?3100:1780)/s,120,(.18+.29*i)*s,.13+.32*i),this.beep((e.rail?520:e.board?184:117)/s,41,(.084+.143*i)*s,.07+.15*i,0,"triangle");break}case"finish":this.swish(400,3100,.78,.29),this.beep(598,1350,.27,.1),this.beep(970,1810,.47,.07,.12),this.beep(1302,1783,.6,.058,.21);break}}activity(t,e,i){if(!this.ctx)return;let s=this.ctx.currentTime;this.wind.level.gain.setTargetAtTime(t*.195,s,.12),this.wind.filter.frequency.setTargetAtTime(370+464*t,s,.094),this.surf.level.gain.setTargetAtTime(e*.071,s,.04),this.surf.filter.frequency.setTargetAtTime(1800+1100*e,s,.04),this.grind.level.gain.setTargetAtTime(i*.13,s,.015),this.grind.filter.frequency.setTargetAtTime(3590+Math.random()*1307,s,.025)}update(t){if(!this.playing||!this.ctx)return;let e=t.pipe?Math.min(1.58,t.velocity/106):t.speed/22,i=t.air||t.fall&&t.fall.centroid.y+t.fall.clearance>.55;this.activity(e*(i?1.12:.82),i||t.rail?0:e*(.44+Math.abs(t.turn)+t.brake),t.rail?1:0),this.music.gain.setTargetAtTime(this.settings.music*(t.air?.67:.86),this.ctx.currentTime,.14)}};var Rt=n=>document.getElementById(n),Qe=n=>Math.round(n).toLocaleString("en-US"),Ga=n=>window.embeddedMedia?.[n]||"media/"+n,ye=n=>'<svg aria-hidden="true"><use href="#i-'+n+'"/></svg>',Me=window.matchMedia("(pointer: coarse)").matches,mb=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Dt={sound:!0,music:.32,effects:.72,hints:!0,lowMotion:mb,quality:"Auto",trail:0,best:[],endlessBest:0,cityBest:0,megaBest:0,megaCombo:0,plays:0};try{let n=JSON.parse(localStorage.getItem("powder.rush.v1"));n&&Array.isArray(n.best)&&Be[n.trail]&&Object.assign(Dt,n)}catch{}function Uf(n){let t={best:Be.map((e,i)=>Number(n?.best?.[i])||0)};for(let e of["endlessBest","cityBest","megaBest","megaCombo"])t[e]=Number(n?.[e])||0;return t}Object.assign(Dt,Uf(Dt));Dt.records={sport:Uf(Dt.records?.sport),pro:Uf(Dt.records?.pro)};kn.includes(Dt.difficulty)||(Dt.difficulty="sport");var Ih=()=>Dt.difficulty==="chill"?Dt:Dt.records[Dt.difficulty],Ds=n=>n[0].toUpperCase()+n.slice(1),gb={chill:"Automatic landings",sport:"Release tricks before landing",pro:Me?"Release tricks, tap Land on green":"Release tricks, tap \u2193 on green"},Ff={chill:"Land tricks automatically. Trees and logs can still take you out.",sport:"Let go of all trick buttons before touchdown. Release in the gold zone for a 25% bonus.",pro:"Tap once per rotation and let it finish. Release tricks, then "+(Me?"tap Land":"tap \u2193 or S")+" on green. Your first tap counts."},wg=Be.findIndex(n=>n.id==="clouds"),Bf=Be.findIndex(n=>n.id==="halfpipe"),Sr=Be.findIndex(n=>n.id==="pipe-city"),ks=Be.findIndex(n=>n.id==="mega-park"),Ah=n=>n===ks?"megaBest":n===Sr?"cityBest":"endlessBest",xb=["#mega-endless","#endless-mega-park","#mega-park-endless"].includes(location.hash),Fe=xb||!location.hash&&Dt.trail===ks&&!!Dt.endlessMega,ae="home",ee=location.hash==="#big-air"?wg:location.hash==="#halfpipe"?Bf:location.hash==="#pipe-city"?Sr:Fe||location.hash==="#mega-park"?ks:Dt.trail,Eg=n=>n.pipe?n.walls+" walls":n.length.toLocaleString("en-US")+" m",wr=()=>{try{localStorage.setItem("powder.rush.v1",JSON.stringify(Dt))}catch{}};function Lh(){let n=Be[ee],t=Ih();for(let[i,s]of kn.entries())Rt(s).setAttribute("aria-pressed",s===Dt.difficulty),Rt(s).title=Ds(s)+" ("+(i+1)+") \xB7 "+Ff[s];Rt("app").dataset.level=Dt.difficulty,Rt("rule").textContent=gb[Dt.difficulty],Rt("modeLabel").textContent=Ds(Dt.difficulty),Rt("trailName").textContent=Fe?"Endless Mega Park":n.name,Rt("app").classList.toggle("endlessMega",Fe),Rt("trailIcon").innerHTML='<use href="#i-'+(Fe?"infinity":n.icon)+'"/>',Rt("level").textContent=Fe?t.megaCombo?"Best combo":"5 pipes":n.level;for(let[i,s]of[["quickPipe",Bf],["quickCity",Sr]]){let r=s===ee,o=Be[s],a=Rt(i);a.innerHTML=r?ye("infinity")+"Endless":ye(o.icon)+o.name,a.title=r?"Endless "+o.name+" \xB7 Best "+Qe(t[Ah(s)]):s===Sr?"Grind or jump between five giant halfpipes":"Ride the 18-wall halfpipe",a.setAttribute("aria-label",r?"Endless "+o.name:"Ride "+o.name)}let e=t.megaCombo?Qe(t.megaCombo):"Loops + gaps";Rt("length").textContent=Fe?e:n.pipe?Eg(n):Number(n.length/1e3).toFixed(2).replace(/0$/,"")+" km",Rt("best").textContent=Qe(Fe?t.megaBest:t.best[ee]),Rt("best").classList.toggle("long",Rt("best").textContent.length>9),Rt("app").dataset.trail=ee}function yb(){let n=hi(782);for(let t=0;t<83;t++){let e=document.createElement("i"),i=n()**3;e.style.cssText="left:"+n()*121+"%;width:"+(2+5*i)+"px;height:"+(2+3*i)+"px;--a:"+(.25+n()*.65)+";animation-duration:"+(5+(1-i)*10+n()*3)+"s;animation-delay:-"+n()*18+"s",Rt("drift").append(e)}}yb();Lh();var Se=new Th(Dt,Ga("first-chair.mp3")),Ls=new Eh(Dt,Me),To=new Set,Rh=new Map,Vi={},ji=Rt("panel"),_b=Rt("panelTitle"),vb=Rt("panelBody"),Ye=(n,t,e="primary",i="")=>`<button id="${n}" class="slab ${e}">${i?ye(i):""}${t}</button>`,bb=n=>"<kbd>"+n+"</kbd>",gi="",za,ri,Pt,$e,In,Jn,Ha=0,Oa=0,Ln,Ch,Mg,Nf;window.addEventListener("load",()=>{let n=navigator.connection;if(!location.protocol.startsWith("http")||!Image.prototype.decode||n?.saveData||n?.effectiveType?.includes("2g"))return;let t=()=>{if(ae!=="home"||document.hidden||ri)return;let e=Be[ee],i=["snow","pines","shell","surfaces",e.id];(e.pipe||Fe)&&i.push("crowd"),e.pipe||i.push("rocks"),e.megaPark&&i.push("cliff"),Nf=new Map(i.map(s=>{let r=new Image;return r.fetchPriority="low",r.src=Ga(s+".webp"),[s,r.decode().then(()=>r,()=>null)]}))};window.requestIdleCallback?window.requestIdleCallback(t):setTimeout(t,100)},{once:!0});var Dn={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"jump",KeyG:"grind",KeyZ:"spin",KeyJ:"spin",KeyX:"flip",KeyK:"flip",KeyC:"grab",KeyL:"grab",KeyV:"front",KeyI:"front",KeyB:"wild",KeyO:"wild"};is.forEach(({id:n},t)=>{Dn["Digit"+(t+1)]=Dn["Numpad"+(t+1)]=n});function yn(n){ae=n,Rt("app").dataset.state=n,Rt("home").hidden=!["home","loading"].includes(n),Rt("replay").hidden=n!=="replay",Rt("hud").hidden=!["playing","finishing"].includes(n),Rt("mountain").hidden=n==="home",Rt("pause").hidden=Rt("rewind").hidden=n!=="playing",Rt("rewindFx").hidden=n!=="rewinding",Rt("toolbar").hidden=n!=="playing"&&n!=="home",Rt("loading").hidden=n!=="loading"}function Of(){Rt("app").classList.toggle("reduced",!!Dt.lowMotion),Rt("drift").hidden=Dt.lowMotion;let n=Dt.sound?"Mute sound":"Turn sound on";Rt("sound").setAttribute("aria-label",n),Rt("sound").title=n+" (M)",Rt("sound").innerHTML=ye(Dt.sound?"sound":"mute"),Rt("fullscreen").hidden=!document.fullscreenEnabled}Of();function zf(n){Dt.difficulty=n,Lh(),wr()}for(let n of kn)Rt(n).onclick=()=>zf(n);function Tg(){let n=ae==="paused";Us("difficulty","Difficulty",`
    <p class="intro">${n?"Changing difficulty restarts this ride.":"Each difficulty has its own personal bests. Original scores are saved in Chill."}</p>
    ${kn.map(t=>`<button id="pick-${t}" class="difficultyChoice" aria-pressed="${t===Dt.difficulty}">
      <strong>${Ds(t)}</strong><span>${Ff[t]}</span>${t===Dt.difficulty?ye("check"):""}
    </button>`).join("")}
    ${Ye("doneLevel",n?"Back":"Done","dark")}`,{doneLevel:jn},"pick-"+Dt.difficulty);for(let t of kn)Rt("pick-"+t).onclick=()=>{if(t===Dt.difficulty){jn();return}zf(t),n?Ao():jn()}}function Pn(n){Fe=Dt.endlessMega=!1,ee=Dt.trail=(Be.length+ee+n)%Be.length,Lh(),wr();let t=Rt("trailInfo");t.classList.remove("switch"),t.offsetWidth,t.classList.add("switch"),Se.play("ui")}function Ph(n){clearTimeout(Mg),Rt("toast").textContent=n,Rt("toast").hidden=!1,Mg=setTimeout(()=>Rt("toast").hidden=!0,2e3)}function Qn(n=!1){n||To.clear(),Rh.clear();for(let t in Vi)Vi[t]=!1;if(n)for(let t of To)Vi[Dn[t]]=!0;if(Pt)for(let t in Pt.taps)Pt.taps[t]=0;document.querySelectorAll("[data-hold]").forEach(t=>t.classList.remove("down"))}function Ag(){za?.stop(),za=null}function Ro(){Ag(),ji.open&&ji.close(),gi=""}function Us(n,t,e,i,s){Ag(),gi=n,_b.textContent=t,vb.innerHTML=e,ji.dataset.mode=n,Rt("close").hidden=n==="pause"||n==="results";for(let[r,o]of Object.entries(i))o&&(Rt(r).onclick=o);ji.open||ji.showModal(),s?Rt(s).focus({preventScroll:!0}):Rt("close").focus({preventScroll:!0}),ji.scrollTop=0}function jn(){ae==="paused"?gi==="pause"?Er():Wf():ae==="results"?gi==="results"?Dh():Uh():(Ro(),Rt("play").focus({preventScroll:!0}))}function Dh(){cancelAnimationFrame(Ln),Ro(),Qn(),Se.run(!1,!0),Jn=null,Lh(),yn("home"),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function kh(){ae==="playing"&&Ar();let n=ae==="home",t=Be[ee].pipe||ee===ks?ee:wg;Us("book","Trick book",`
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
      ${Ye("bookPlay",n?Fe?"Ride endless":"Ride "+Be[t].name:"Resume","primary",n?"bolt":"play")}
    </div>`,{bookPlay:n?()=>{ee!==t&&Pn(t-ee),Tr()}:Er},"bookPlay"),za=Um(Ga,Dt,ee===Sr||Fe)}function Hf(){let n=(u,h)=>`<div><span>${u.map(bb).join("")}</span>${h}</div>`,t=Be[ee].pipe,e=ee===Sr||Fe,i=ee===ks,s=Dt.difficulty==="pro",r=s?"Tap":"Hold",o=Fe?`${r} ${Me?"Wild + Spin":"B + Z"} in the air. Link tricks over canyons, on rails and across five giant halfpipes.`:i?"Ride straight through the pink gates for giant loops and the blue gates for corkscrews. Steer wide for side jumps and rails.":e?`Start in pipe 3. Tap ${Me?"Grind":"G"} to catch a rail. On the rail, aim with \u2190 \u2192 and tap ${Me?"Hop":"G again"} to flip onto the pink line. Chain up to five rails in one jump.`:t?"Pick a wall with an arrow. The board carries you across after each landing. Press the arrow toward the next wall to pump for more height.":"You ride downhill automatically. Steer onto a ramp to take off or jump anywhere.",a=Fe?`<p>${ye("loop")}<span><b>Stay centered.</b> The gates lead into loops and corkscrews. ${Me?"Tap Pop":"Press Space"} on gold for a bigger exit.</span></p>
      <p>${ye("city")}<span><b>Chain the rails.</b> Ride straight for the first grind. ${Me?"Tap Hop":"Tap G"} on a rail to flip to the next one. ${Me?"Hold Grind":"Hold G"} to catch more as you cross the pipes.</span></p>
      <p>${ye("pipe")}<span><b>Pick a line.</b> Hold an arrow off the lip to transfer. The last wall sends you into the next lap.</span></p>`:i?`<p>${ye("loop")}<span><b>Time your exit.</b> Tap ${Me?"Pop":"Space"} when the track turns gold for extra air. Hold ${Me?"Nose press":"V"} to exit with a frontflip.</span></p>
      <p>${ye("bolt")}<span><b>Cross the canyon.</b> Stay centered to hit all three rings. ${r} ${Me?"Wild and Spin":"B + Z"} to stack tricks, then boost after the last ring.</span></p>`:e?`<p>${ye("bolt")}<span><b>Jump farther.</b> ${Me?"Tap Hop":"Tap G"} on gold to clear an extra crossing. ${Me?"Charge":"Space"} in the air powers up your next jump.</span></p>
      <p>${ye("pipe")}<span><b>Flip into the pipe.</b> Ride off the end, or ${Me?"tap Drop":"release G and tap Space"}. Press ${Me?"Nose press":"V"} for a frontflip. ${r} ${Me?"Spin + Wild":"Z + B"} to stack tricks.</span></p>
      <p>${ye("city")}<span><b>Keep going.</b> ${Me?"Hold Grind to take every rail.":"Hold G to catch each rail and tap Space to hop."} To fly straight across, hold just an arrow off the lip. Tap again to skip a pipe.</span></p>`:t?`<p>${ye("pipe")}<span><b>Go higher.</b> Tap ${Me?"Pop":"Space"} as you cross the blue line. Tap ${Me?"Boost":"Space again"} in the air for extra lift.</span></p>
      <p>${ye("bolt")}<span><b>Link walls.</b> ${r} ${Me?"Wild":"B"} on takeoff and add ${Me?"a spin or flip":"Z + X"} in the air. Land a trick on every wall to keep your streak. Rush doubles your points.</span></p>
      <p>${ye("pipe")}<span><b>Alley-oop.</b> Hold the arrow toward the opposite wall and tap ${Me?"Spin":"Z"} to spin uphill.</span></p>`:`<p>${ye("peak")}<span><b>Stack tricks.</b> ${r} ${Me?"Wild":"B"} to start a wild move. Add a flip or a spin. Release the buttons and try a new combination on the next jump.</span></p>
    <p>${ye("bolt")}<span><b>Build Rush.</b> Collect bolts, hit rings and mix up tricks for double points and a burst of speed. Try the same keys on rails.</span></p>`,l=Me,c=l?`<div class="controls">
    <div><h3>On the snow</h3>${n(["\u2190","\u2192"],Fe?"Carve / transfer":e?"Transfer":t?"Pump":"Carve")}${e?n(["Grind"],"Catch / hop"):t||i?n(["Pop"],"Extra height"):n(["Jump"],"Ollie")}</div>
    <div><h3>In the air</h3>${n(["Wild"],"Tricks")}${n(["Boost"],"More air")}${s?n(["Land"],"Touchdown"):""}</div>
  </div>`:`<div class="controls">
    <div><h3>On the snow</h3>
    ${n(["\u2190","\u2192"],Fe?"Carve / transfer":e?"Pump / transfer":t?"Pump left / right":"Carve")}
    ${e?n(["G"],"Catch / hop"):n(["\u2191","\u2193"],"Tuck / brake")}
    ${n(["Space"],t?"Pop off lip":i?"Pop on gold":"Jump")}
    ${n(["T"],"Trick book")}</div>
    <div><h3>In the air</h3>
    ${n(["X","V"],"Backflip / frontflip")}
    ${n(["Z","C"],"Spin / grab")}
    ${n(["B"],"Wild tricks")}
    ${n(["Space"],"Air boost")}${s?n(["\u2193","S"],"Land on green"):""}</div>
    </div>`;Us("help",Fe?"Endless Mega Park":i?"Ride Mega Park":e?"Ride Pipe City":t?"Ride the pipe":"How to play",`
    <p class="intro"><b>${Ds(Dt.difficulty)} \xB7 ${Ff[Dt.difficulty]}</b> ${o}</p>
    ${c}
    <div class="advice">${a}
      <p>${ye("rewind")}<span><b>${Me?"Tap Bank":"Press E"} to save your bonus.</b> ${Fe?"Banking keeps your combo going.":"Land more tricks to grow it up to 8\xD7."} Miss a trick and lose the bonus. ${Me?"Tap the rewind button":"Press Q"} to retry the last five seconds.</span></p>
    </div>
    <p class="aliases">${l?"Pause to replay tricks or finish an endless ride.":"WASD to ride &nbsp; \xB7 &nbsp; 1\u20138 for specials &nbsp; \xB7 &nbsp; Y to replay &nbsp; \xB7 &nbsp; Esc to pause &nbsp; \xB7 &nbsp; R to restart"}</p>
    <div class="helpButtons">${Ye("helpBook","Trick book","light","book")}${Ye("okHow",ae==="home"?"Drop in":"Resume","primary","play")}</div>
  `,{okHow:ae==="home"?Tr:Er,helpBook:kh},"okHow")}function Rg(n,t){return'<div class="medals">'+n.medals.map((e,i)=>`<span class="${t>=e?"achieved":""}">${ye("cup")}<strong>${Qe(e)}</strong>${t>=e?ye("check"):""}</span>`).join("")+"</div>"}function Vf(){let n=Be[ee],t=n.pipe||n.megaPark,e=Be.map((i,s)=>`<button class="choice ${s===ee?"selected":""}" id="course${s}" aria-pressed="${s===ee}">
   <img src="${Ga(i.id+".webp")}" alt="">
   <span>${i.name}<small>${i.level} &nbsp; \xB7 &nbsp; ${Eg(i)}</small></span>
   ${s===ee?ye("check"):""}</button>`).join("");Us("trails","Choose a trail",`<div class="courses">${e}</div>
    <h3>${Ds(Dt.difficulty)} \xB7 Medal targets</h3>${Rg(n,Ih().best[ee])}
    <div class="trailActions">${Ye("goTrail","Drop in","primary","play")}${t?Ye("goEndless","Endless","light","infinity"):""}</div>`,{goTrail:()=>Wa(!1),goEndless:t&&Fh},Fe?"goEndless":"goTrail"),Be.forEach((i,s)=>Rt("course"+s).onclick=()=>{Pn(s-ee),Vf()})}function Cg(){let n=(e,i)=>`<label class="setting">${e}<input type="checkbox" id="opt-${i}" ${Dt[i]?"checked":""}></label>`,t=(e,i)=>`<label class="setting">${e}<input id="opt-${i}" type="range" min="0" max="100" value="${Math.round(Dt[i]*100)}"></label>`;Us("options","Settings",`
    <button class="setting" id="changeDifficulty">Difficulty<span>${Ds(Dt.difficulty)} ${ye("next")}</span></button>
    ${n("Sound","sound")}
    ${t("Music","music")}
    ${t("Riding sounds","effects")}
    ${n("Control hints","hints")}
    ${n("Reduce motion","lowMotion")}
    <label class="setting">Graphics<select id="quality">${["Auto","Low","High"].map(e=>"<option "+(Dt.quality===e?"selected":"")+">"+e+"</option>").join("")}</select></label>
    ${Ye("saveOptions","Done")}
  `,{saveOptions:jn,changeDifficulty:Tg},"saveOptions");for(let e of["sound","music","effects","hints","lowMotion"]){let i=Rt("opt-"+e);i.oninput=()=>{let s=i.type==="range";Dt[e]=s?i.valueAsNumber/100:i.checked,s&&Dt[e]>0&&(Dt.sound=Rt("opt-sound").checked=!0),Se.volume(),Of(),wr()},e==="effects"&&(i.onchange=()=>Se.play("ui"))}Rt("quality").onchange=()=>{Dt.quality=Rt("quality").value,wr(),ri?.resize()}}function Gf(){Pg(ae==="results"?$e.best||$e.longest:$e.playable(Pt))}function Pg(n){let t=ae==="results";if(!n){Ph("Land a trick to watch the replay");return}let e=ae;e==="playing"&&(cancelAnimationFrame(Ln),Qn(),Se.run(!1)),Ro(),yn("replay"),In=new uh(ri,n,t,()=>{In.close(),In=null,yn(t?"results":"paused"),ri.render(Pt,0),e==="playing"?Er():t?Uh():Wf()},(i,s)=>Se.play("tumble",{...i,rate:s}))}function Wf(){let n=Pt.endless;Us("pause","Paused",`
  <p class="runInfo"><button class="pauseLevel" id="pauseLevel" title="Change difficulty">${Ds(Pt.difficulty)}${ye("next")}</button>${ye(Pt.course.icon)} ${(n?"Endless ":"")+Pt.course.name} <b>\xB7</b> ${Qe(Pt.score)} pts</p>
  <div class="menuButtons">
   ${Ye("resume","Resume","primary","play")}
   <div>${Ye("rewindPaused","Rewind 5s","dark","rewind")}${$e.last?Ye("seeLast",$e.last.fall?"View wipeout":"Replay trick","dark","film"):""}</div>
   <div>${Ye("restart","Restart","dark","restart")}${Ye("pauseBook","Trick book","dark","book")}</div>
   <div>${Ye("pauseHelp","Controls","dark","keyboard")}${Ye("pauseSettings","Settings","dark","gear")}</div>
  </div>
  <button class="textBtn" id="quit">${n?"End ride & save score":"Back to main menu"}</button>`,{resume:Er,pauseLevel:Tg,rewindPaused:qf,seeLast:$e.last&&Gf,restart:Ao,pauseHelp:Hf,pauseBook:kh,pauseSettings:Cg,quit:n?Mb:Dh},"resume")}function Ig(){let n=Pt.endless,t=Ih();Ch=Pt.score>(n?t[Ah(ee)]:t.best[ee]),Ch&&(n?t[Ah(ee)]=Pt.score:t.best[ee]=Pt.score),Pt.flow&&(t.megaCombo=Math.max(t.megaCombo,Pt.flow.best)),Dt.plays++,wr()}function Mb(){Pt.settleBank("finish"),Pt.fall&&$e.last?.fall&&$e.rememberFall($e.playable(Pt)),Jn=null,Pt.score=Math.round(Pt.score),Ig(),yn("results"),Se.run(!1,!0),Se.play("finish"),Uh()}function Uh(){let n=Pt.course,t=Pt.stats,e=Pt.pipe,{endless:i,flow:s}=Pt,r=Ih(),o=i?r[Ah(ee)]:r.best[ee],a=$e.best,l=$e.longest?.frames.at(-1).fall,c=l?`<button id="seeFall">${ye("film")} Replay ${Qe(l.distance)} m tumble</button>`:"",u=Uo(a?.parts||t.bestList).join(" + "),h=i?"Endless ride":["Run complete","Bronze run","Silver run","Gold run"][nd(n,Pt.score)],f=Math.round(Pt.time*10),d=Math.floor(f/600),p=(f%600/10).toFixed(1).padStart(4,"0"),x=s?[[Qe(s.best),"Best combo"],[Qe(t.tricks),"Tricks"],[Qe(s.walls),"Walls"],[Qe(s.hops),"Rail hops"]]:e?[[e.highest.toFixed(1)+" m","Peak air"],[e.bestWalls,"Walls linked"],[e.bestMoves,"Combo moves"],e.multi?[e.transfers,"Transfers"]:[e.perfect,"Perfect pops"]]:[[t.tricks,"Tricks"],[t.combo,"In one jump"],[t.airTime.toFixed(1)+"s","Air time"],[t.best+"\xD7","Best chain"]],m=n.megaPark?Ye("otherTrail",s?"Classic park":"Ride endless","dark",s?"loop":"infinity"):e?Ye("otherTrail",e.endless?Be[ee].walls+" walls":"Ride endless","dark",e.endless?n.icon:"infinity"):Ye("otherTrail","Next trail","dark","next"),g=!s&&e?.multi?[`${e.visited.size} / ${e.centers.length} pipes visited`,t.rails&&`${t.rails} grind${t.rails===1?"":"s"} (${Qe(e.railDistance)} m)`,e.hops&&`${e.longestLine} rails in one jump`,e.railPops&&`${e.railPops} gold pop${e.railPops===1?"":"s"}`,(e.doubles||!t.rails)&&`${e.doubles} double transfer${e.doubles===1?"":"s"}`].filter(Boolean).join(" &nbsp; \xB7 &nbsp; "):"",y=Pt.parkStats,v=(A,I)=>Qe(A)+" "+I+(A===1?"":"s"),_=s?[v(y.loops+y.spirals,"stunt"),v(y.gaps,"gap"),v(s.rails,"crossing rail"),v(s.transfers,"transfer")].join(" &nbsp; \xB7 &nbsp; "):y?`${y.loops+y.spirals} / 6 stunts &nbsp; \xB7 &nbsp; ${y.gold} gold exits &nbsp; \xB7 &nbsp; ${y.gaps} / 4 gaps &nbsp; \xB7 &nbsp; ${y.perfect} perfect`:"",b=Pt.bank,E=s&&r.megaCombo?"Combo record &nbsp; "+v(r.megaCombo,"move")+" &nbsp; \xB7 &nbsp; ":!s&&e?.bestPoints?"Best combo &nbsp; "+Qe(e.bestPoints)+" &nbsp; \xB7 &nbsp; ":"";Us("results",h,`
    <p class="runInfo">${ye(n.icon)} ${n.name} <b>\xB7</b> ${s?(s.distance/1e3).toFixed(2)+" km <b>\xB7</b> ":e?e.hits+(e.hits===1?" wall":" walls")+" <b>\xB7</b> ":""}${d}:${p}</p>
    <div class="bigScore">${Qe(Pt.score)}</div>
    <span class="newBest">${Ds(Pt.difficulty)} &nbsp; \xB7 &nbsp; ${Ch?"New personal best!":"Best  "+Qe(o)}</span>
    ${i?"":Rg(n,Pt.score)}
    <div class="stats">${x.map(([A,I])=>`<span><b>${A}</b>${I}</span>`).join("")}</div>
    <p class="landingStats">${Pt.difficulty!=="chill"?v(t.perfectLandings,"perfect landing")+" &nbsp; \xB7 &nbsp; ":""}${v(t.crashes,"wipeout")}${c}</p>
    ${g||_?`<p class="cityStats">${g||_}</p>`:""}
    ${b.total?`<p class="bankStats">Banked bonus &nbsp; <strong>+${Qe(b.total)}</strong>${b.count>1?" &nbsp; \xB7 &nbsp; Best bank "+Qe(b.best):""}</p>`:""}
    ${t.bestMove?'<p class="bestMove">'+E+"Best move &nbsp; +"+Qe(a?.pts||t.bestMove)+"<b>"+u+"</b></p>":""}
    <div class="menuButtons">${Ye("retry","Ride again","primary","restart")}
      <div>${$e.best?Ye("seeBest","Replay best","dark","film"):""}${m}</div>
    </div>
    <button id="homeResults" class="textBtn">Main menu</button>`,{retry:Ao,seeBest:$e.best&&Gf,seeFall:l&&(()=>Pg($e.longest)),otherTrail:n.megaPark||e?i?()=>Wa(!1):Fh:()=>{Pn(1),Tr()},homeResults:Dh},"retry")}function Ar(){ae==="playing"&&(cancelAnimationFrame(Ln),Qn(),yn("paused"),Se.run(!1),Wf())}function Er(){ae==="paused"&&(Ro(),Qn(),yn("playing"),Se.run(!0),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Ha=performance.now(),Ln=requestAnimationFrame(Nh))}function qf(){if(ae!=="playing"&&gi!=="pause")return;if(!Jn.steps){Ph("At the start of the run");return}cancelAnimationFrame(Ln),Ro(),Qn(!0),yn("rewinding"),Se.run(!1),Se.play("rewind"),ri.spray.reset(),ri.trails.reset();let n=performance.now(),t=Jn.steps,e=!1,i=()=>{e=!0};window.addEventListener("blur",i);function s(r){let o=Dt.lowMotion?1:Math.max(0,Math.min(1,(r-n)/435));if(o<1){let l=Math.round(t*o);Rt("rewindTime").textContent="\u2212"+(l*Ci).toFixed(1)+" s",ri.scrub(Jn.at(l).ride),Ln=requestAnimationFrame(s);return}window.removeEventListener("blur",i);let a=Jn.restore(Pt,$e);Oa=0,Ls.reset(),yn("playing"),ri.scrub(Pt),Ls.update(Pt,Vi),Se.run(!0),Dt.lowMotion&&Ph("Rewound "+a.toFixed(1)+" s"),Ha=performance.now(),Ln=requestAnimationFrame(Nh),(document.hidden||e)&&Ar()}s(n)}function Sb(n,t){$e.event(n,t),Se.play(n,t),ri.event(Pt,n,t),Ls.event(Pt,n,t),n==="finish"&&(ae="finishing",Ig(),Qn(),Ls.update(Pt,Vi),Rt("pumpCue").hidden=!0,Rt("toolbar").hidden=!0,Rt("tip").hidden=!0,Ls.popup("Finish!",Ch?"New personal best":Pt.course.name,Qe(Pt.score)))}function Nh(n){if(ae!=="playing"&&ae!=="finishing")return;let t=Math.max(0,(n-Ha)*.001),e=Math.min(.12,t);for(Ha=n,Oa+=e;Oa>=Ci;)Pt.step(Ci,Vi),$e.record(Pt),Pt.finished?Jn=null:Jn.record(Pt,$e),Oa-=Ci;if(ae==="playing"&&ri.performance(t),ri.render(Pt,e),Se.update(Pt),ae==="playing")Ls.update(Pt,Vi);else if(Pt.tail>=1.15){yn("results"),Se.run(!1,!0),Uh();return}Ln=requestAnimationFrame(Nh)}function Tr(){return Wa(Fe)}function Ao(){return Wa(!!Pt?.endless)}function Fh(){return Wa(!0)}function Sg(n){if(ee===n)return Fh();Pn(n-ee),Tr()}async function Wa(n){if(ae==="loading")return;cancelAnimationFrame(Ln),Ro(),Qn(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Se.unlock(),Se.run(!1,!0),Se.play("go"),yn("loading"),Fe=Dt.endlessMega=ee===ks&&n,Dt.trail=ee,wr();let t=Za(ee,{lap:Fe?1:0});t.pipe&&n&&(t.walls=1/0),Rt("mountain").style.setProperty("--sky",t.sky),$e=new hh,Pt=new yo(t,Sb,Dt.difficulty),Jn=new lh(Pt,$e),Ls.reset();try{await document.fonts.ready,ri||(ri=new wh(Rt("world"),Dt,Ga));let e=Nf;Nf=null,await ri.prepare(t,e),ri.render(Pt,.18)}catch(e){console.error("Unable to start the run",e),Dh(),Us("error","Lift stopped",`<p class="intro">The mountain couldn\u2019t load. Check your connection and make sure your browser has hardware acceleration enabled.</p>${Ye("tryAgain","Try again")}`,{tryAgain:Ao},"tryAgain");return}yn("playing"),Ls.update(Pt,Vi),Se.run(!0,!0),Oa=0,Ha=performance.now(),Ln=requestAnimationFrame(Nh),document.hidden&&Ar()}function Lg(){Dt.sound=!Dt.sound,wr(),Se.volume(),Of(),Se.play("ui"),Rt("opt-sound")&&(Rt("opt-sound").checked=Dt.sound)}async function Dg(){if(document.fullscreenEnabled)try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ph("Full screen is unavailable here.")}}document.addEventListener("fullscreenchange",()=>{let n=!!document.fullscreenElement;Rt("fullscreen").innerHTML=ye(n?"reduce":"full");let t=n?"Exit full screen":"Full screen";Rt("fullscreen").title=t+" (F)",Rt("fullscreen").setAttribute("aria-label",t)});function Va(n){Vi[n]=[...To].some(t=>Dn[t]===n)||[...Rh.values()].includes(n),document.querySelector('[data-hold="'+n+'"]')?.classList.toggle("down",Vi[n])}function wb(n,t){let e=Dn[n];e&&(To.add(n),Va(e),t.repeat||Pt.press(e,Vi))}document.addEventListener("pointerdown",()=>Se.unlock(),{capture:!0});document.addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey||n.isComposing)return;let t=n.code;n.repeat||Se.unlock();let e=t==="Enter"||t==="NumpadEnter";if(t==="KeyM"){n.repeat||Lg();return}if(t==="KeyF"&&!ji.open){n.repeat||Dg();return}if(In){In.key(n);return}if(t==="KeyQ"&&(ae==="playing"||gi==="pause")){n.preventDefault(),n.repeat||qf();return}if(t==="KeyY"&&(ae==="playing"||gi==="pause"||gi==="results")){n.preventDefault(),n.repeat||Gf();return}if(t==="KeyT"&&(gi==="book"||gi==="pause"||gi==="help"||!ji.open&&["home","playing"].includes(ae))){n.preventDefault(),n.repeat||(gi==="book"?ae==="paused"?Er():jn():kh());return}if(ji.open){if(za&&za.key(t)){n.preventDefault();return}if(t==="Escape"){n.preventDefault(),n.repeat||jn();return}if(n.repeat&&(e||t==="Space")){n.preventDefault();return}!n.repeat&&gi==="trails"&&["ArrowLeft","ArrowRight"].includes(t)?(n.preventDefault(),Pn(t==="ArrowLeft"?-1:1),Vf()):!n.repeat&&gi==="pause"&&t==="KeyP"?Er():!n.repeat&&["pause","results"].includes(gi)&&t==="KeyR"&&Ao();return}if(ae==="home"){if(n.repeat)return;if(e||t==="Space"){if(n.target instanceof HTMLButtonElement&&n.target.matches(":focus-visible"))return;n.preventDefault(),Tr()}else t==="ArrowLeft"||t==="ArrowRight"?(n.preventDefault(),Pn(t==="ArrowLeft"?-1:1),document.activeElement.blur()):t==="KeyH"?Hf():/^(Digit|Numpad)[1-3]$/.test(t)&&(n.preventDefault(),zf(kn[Number(t.at(-1))-1]),Se.play("ui"),document.activeElement.blur())}else if(ae==="rewinding"&&Dn[t])n.preventDefault(),To.add(t),Va(Dn[t]);else if(ae==="playing"){if(t==="Escape"||t==="KeyP"){n.preventDefault(),n.repeat||Ar();return}if(t==="KeyE"){n.preventDefault(),n.repeat||Pt.press("bank");return}if(t==="KeyR"){n.repeat||Ao();return}Dn[t]&&(n.preventDefault(),n.repeat||wb(t,n))}});document.addEventListener("keyup",n=>{To.delete(n.code),Dn[n.code]&&Va(Dn[n.code])});Rt("stomp").onpointerdown=n=>{ae==="playing"&&(n.preventDefault(),Pt.press("down",Vi))};for(let n of document.querySelectorAll("[data-hold]")){n.addEventListener("pointerdown",e=>{if(ae!=="playing")return;e.preventDefault(),n.setPointerCapture(e.pointerId);let i=n.dataset.hold;Rh.set(e.pointerId,i),Va(i),Pt.press(i,Vi)});let t=e=>{Rh.delete(e.pointerId),Va(n.dataset.hold)};n.addEventListener("pointerup",t),n.addEventListener("pointercancel",t),n.addEventListener("lostpointercapture",t),n.oncontextmenu=e=>e.preventDefault()}for(let[n,t]of Object.entries({bank:()=>{ae==="playing"&&Pt.press("bank")},rewind:qf,play:Tr,quickMega:()=>{Pn(ks-ee),Tr()},quickEndless:()=>{Pn(ks-ee),Fh()},quickPipe:()=>Sg(Bf),quickCity:()=>Sg(Sr),help:Hf,guide:kh,previous:()=>Pn(-1),next:()=>Pn(1),trailInfo:Vf,settings:Cg,fullscreen:Dg,sound:Lg,close:jn,pause:Ar}))Rt(n).onclick=t;document.addEventListener("click",n=>{n.target.closest("button:not(#play,#sound,#previous,#next)")&&Se.play("ui"),n.detail&&n.target.closest("button:focus")&&n.target.closest("button").blur()});ji.addEventListener("cancel",n=>{n.preventDefault(),jn()});ji.addEventListener("click",n=>{n.target===ji&&!["pause","results"].includes(gi)&&jn()});window.addEventListener("blur",()=>{Qn(),In?.pause(),ae==="playing"&&Ar()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Qn(),In?.pause(),Ar())});window.addEventListener("resize",()=>{ri?.resize(),In&&In.seek(In.time),ri&&Pt&&(ae==="paused"||ae==="results")&&ri.render(Pt,0)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
