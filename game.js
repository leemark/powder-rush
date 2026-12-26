(()=>{var Dh=2*Math.PI,Mo=n=>n*n*(3-2*n),Gf=(n,t,e)=>{let i=Math.hypot(n,t,e);return[n/i,t/i,e/i]},zf=(n,t)=>Gf(n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]),qn=.79,vi=-.19,Ue=80,Is=n=>1-Mo(Math.min(1,n/18));function Ps(n,t,e,i,s,r=1){let o=[],a=n==="loop",l=a?72:r===2?128:98,c=(u,f,d,p)=>o.push({x:s*u,s:e+f,h:d,up:p});if(a){let f=l-56,d=-i*.42,p=d/(i+f/Dh),x=g=>-6*Mo(g)+p*28*g*g*(g-1);for(let g=0;g<24;g++){let m=g/24;c(x(m),m*28,1.85*Mo(m),[0,1,vi*Is(m*28)])}for(let g=0;g<=128;g++){let m=g/128,v=Dh*m;c(-6*Math.cos(Math.PI*m)+d*Math.sin(v),28+f*m+i*Math.sin(v),1.85+i*(1-Math.cos(v)),[0,Math.cos(v),Math.sin(v)])}for(let g=1;g<=24;g++){let m=1-g/24;c(-x(m),l-m*28,1.85*Mo(m),[0,1,vi*Is(m*28)])}}else{let u=128*r;for(let f=0;f<=u;f++){let d=f/u,p=Dh*r*Mo(d),x=i*(1-Math.cos(p))+4.85*Math.sin(d*Math.PI)**2,g=Is(l*Math.min(d,1-d));c(i*Math.sin(p),l*d,x,[-s*Math.sin(p)*(1-g),g+Math.cos(p)*(1-g),vi*g])}o[u].x=o[u].h=0}let h=0;for(let u=0;u<o.length;u++){let f=o[u],d=o[u-1]||f,p=o[u+1]||f;h+=Math.hypot(f.x-d.x,f.h-d.h+vi*(f.s-d.s),f.s-d.s),f.at=h,f.tangent=Gf(p.x-d.x,p.h-d.h+vi*(p.s-d.s),d.s-p.s),f.side=zf(f.tangent,f.up),f.up=zf(f.side,f.tangent)}return{type:"stunt",kind:n,name:t,x:0,s:e,len:l,hand:s,turns:r,path:o,length:h,loop:a,stunt:!0}}function Mr(n,t,e=0){let i=n.path,s=0,r=i.length-1;for(;r-s>1;){let u=r+s>>1;i[u].at<=t?s=u:r=u}let o=i[s],a=i[r],l=Math.max(0,Math.min(1,(t-o.at)/(a.at-o.at))),c=(u,f)=>u+(f-u)*l,h={x:c(o.x,a.x),s:c(o.s,a.s),h:c(o.h,a.h),lo:s,t:l};if(e&&t<18){let u=d=>e*c(Is(o.at)*o.side[d],Is(a.at)*a.side[d]),f=-u(2);h.x+=u(0),h.h=Math.max(0,h.h+u(1)-f*vi),h.s+=f}return h}function So(n){return n.rail?.stunt?n.rail.s+n.rail.len*n.grind.progress:n.s}function _g(){return{tracks:[Ps("loop","Sky loop",44,17,1),Ps("twist","Corkscrew",458,6.6,1),Ps("loop","Switch loop",896,21,-1),Ps("twist","Double helix",1112,6.3,-1,2),Ps("loop","Summit loop",1588,23,1),Ps("twist","Twin spiral",1800,7,1,2)],jumps:[[256,76,"First light"],[692,84,"Glacier gap"],[1376,94,"Cloud nine"],[2064,100,"Last flight"]]}}var Hf=[["loop","gap"],["twist","loop"],["gap","double"],["loop","gap","twist"],["gap","loop"],["double","gap"],["loop","twist","gap"],["gap","loop","double"]],Vf=["First light","Glacier gap","Cloud nine","Skyfall","Split peak","Whiteout"];function vg(n,t){let e=n===1,i=[],s=[],r=Hf[(n-1)%Hf.length],o=e?44:r[0]==="gap"?136:108,a=n%2?1:-1;for(let l of r)if(l==="gap"){let c=e?80:76+2*Math.floor(t()*13);s.push([o,c,Vf[(n-1)%Vf.length]]),o+=224}else{let c=l==="loop",h=l==="double",u=c?e?17:17+Math.floor(t()*7):6+t()*1.25,f=c?e?"Sky loop":a>0?"Summit loop":"Switch loop":h?a>0?"Twin spiral":"Double helix":"Corkscrew",d=Ps(c?"loop":"twist",f,o,u,a,h?2:1);i.push(d),o+=d.len+140,a=-a}return{tracks:i,jumps:s,pipeStart:Math.ceil(o/Ue)*Ue,walls:e?3:2+Math.floor(t()*3)}}function Wf(n,t,e,i){let{tracks:s,jumps:r,...o}=e?vg(e,i):_g(),a=[];e>1&&n("boost",0,12,{len:11,w:8});let l=(c,h,u,f)=>{for(let d=0;d<u;d++)n("bolt",h,c+d*f,{h:1.14})};for(let c of s){t.push(c),l(c.s-29,0,5,5.2);for(let h of[-1,1]){let u=h*12.6;if(h===c.hand){let f=c.s+(c.loop?61:14);n("ramp",u,f,{w:6.85,len:16,mega:!0,height:4.5}),n("hoop",u,f+26,{radius:2.85,h:13.1})}else n("rail",u,c.s+5,{len:c.len*.68,curve:!0});l(c.s-19,u,3,5.5)}}for(let[c,h,u]of r){let f={s:c,width:h,end:c+h,name:u};a.push(f),n("ramp",0,c,{gap:f,xl:!0,mega:!0,w:37,len:32,height:10.6}),l(c-60,0,5,5.5);for(let[d,p]of[[24,27.35],[54,36.15],[86,30.35]])n("hoop",0,c+d,{h:p,radius:4.15,gap:f})}return{...o,tracks:s,gaps:a,inGap:c=>a.some(h=>c>h.s&&c<h.end)}}var Y=(n,t,e)=>Math.max(t,Math.min(e,n)),Qt=(n,t,e)=>n+(t-n)*e,Ft=n=>n*n*(3-2*n),Yt=(n,t,e,i)=>Qt(n,t,1-Math.exp(-e*i)),oi=Math.PI*2;function Hi(n){return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}var Fe=[{name:"Bluebird Peak",id:"peak",level:"Easy",icon:"sun",seed:176,speed:21,length:1600,medals:[15e3,45e3,95e3],snow:"#fbfdff",shade:"#a6c8f5",shadeDeep:"#6284c8",fog:"#accff4",tree:"#13486a",rock:"#4d7198",flags:"#ff4d19",second:"#0071ed",sky:"#0060ce",rail:"#0758cf",sun:"#fff5dd",lines:[[57,"K0"],[133,"B-7 R5"],[208,"P-10 K0 K10"],[292,"R-8 K5"],[362,"K-4 P8"],[440,"K-11 R0 B10"],[525,"B0"],[615,"R-7 K6"],[692,"K-10 P0 K10"],[778,"R-11 K-1 R9"],[847,"K-10 T-2 B7"],[927,"B-5 R9"],[1015,"K-9 R0 K9"],[1092,"P-6 K5"],[1160,"B0"],[1250,"K-10 L0 R9"],[1318,"R-7 B6"],[1400,"B-7 K6"],[1500,"K-11 B0 K11"]]},{name:"Ember Pass",id:"sunset",level:"Medium",icon:"sunset",seed:214,speed:23,length:1950,medals:[25e3,65e3,14e4],snow:"#fff1e4",shade:"#c3b5e8",shadeDeep:"#806cb6",fog:"#efbdc7",tree:"#382d67",rock:"#644f77",flags:"#fc3075",second:"#5435bf",sky:"#6350b2",rail:"#602392",sun:"#ffce88",lines:[[60,"R-11 B0 R11"],[150,"B-8 T0 K9"],[230,"P-9 R0 K10"],[295,"K-10 K0 R10"],[370,"R-12 B-2 P10"],[458,"K-10 L0 K8"],[530,"K-8 R1 K10"],[600,"R-9 K1 T10"],[678,"B-9 B8"],[767,"R-11 K-1 R9"],[842,"K-9 R0 K10"],[914,"P-10 K-1 T9"],[990,"B-8 R6"],[1080,"T-9 R0 B10"],[1164,"K-11 R-1 K9"],[1239,"R-9 B1 P12"],[1324,"B-10 R2 K12"],[1419,"P-10 K0 R10"],[1489,"K-9 T-2 K8"],[1564,"B-8 R6"],[1656,"R-9 L1 B10"],[1746,"P-11 K-2 K8"],[1836,"B-9 B8"]]},{name:"Aurora Ridge",id:"aurora",level:"Expert",icon:"moon",seed:537,speed:25,length:2300,medals:[4e4,9e4,18e4],snow:"#b1cefc",shade:"#778ad8",shadeDeep:"#4647a0",fog:"#445098",tree:"#121746",rock:"#302862",flags:"#fb3182",second:"#20f3ff",sky:"#171951",rail:"#fd357b",sun:"#cacfff",lines:[[59,"K-10 R0 B10"],[146,"K-10 B1 R11"],[236,"B-9 T0 K8"],[324,"R-11 K-1 L9"],[398,"K-10 T0 R9"],[474,"P-9 B0 K11"],[562,"R-10 T-1 B9"],[653,"B-9 R1 K11"],[741,"K-10 R0 K10"],[816,"P-10 K-1 R9"],[892,"K-10 R0 T9"],[966,"T-9 B1 R11"],[1050,"R-12 K-2 B10"],[1146,"B-10 R2 T10"],[1234,"K-11 L0 K9"],[1312,"R-10 B0 K11"],[1400,"P-9 K0 R9"],[1479,"K-11 T-1 B8"],[1569,"B-9 R4"],[1659,"R-10 K-1 T9"],[1734,"K-9 R1 K10"],[1811,"R-11 L-2 B9"],[1902,"B-10 R1 K11"],[1996,"T-9 K0 R9"],[2070,"P-10 R0 K9"],[2175,"K-11 B0 K11"]]},{name:"Big Air",id:"clouds",level:"Freestyle",icon:"bolt",seed:1442,speed:22,length:1850,medals:[1e5,225e3,45e4],snow:"#fafbff",shade:"#9ec9ff",shadeDeep:"#5368c7",fog:"#c1dafe",tree:"#17508a",rock:"#5567a3",flags:"#e33285",second:"#5838cf",sky:"#008bff",rail:"#5d32d8",sun:"#fff4d9",lines:[[48,"R-11 X0 R11"],[158,"K-11 X0 K11"],[268,"R-10 X0 B11"],[378,"B-11 X0 R11"],[488,"P-10 X0 K11"],[598,"R-11 X0 P10"],[708,"K-11 X0 K11"],[818,"R-11 X0 R11"],[928,"B-11 X0 P11"],[1038,"P-10 X0 K11"],[1148,"R-10 X0 R10"],[1258,"B-11 X0 K11"],[1368,"K-11 X0 B11"],[1478,"R-11 X0 P10"],[1588,"B-11 X0 R10"],[1698,"B-11 X0 B11"]]},{name:"Halfpipe",id:"halfpipe",level:"Freestyle",icon:"pipe",pipe:!0,seed:3917,speed:18,walls:18,medals:[1e5,6e5,15e5],snow:"#f6fbff",shade:"#7bafff",shadeDeep:"#3950ad",fog:"#445fb8",tree:"#132960",rock:"#485d9e",flags:"#ff2675",second:"#06e5ff",sky:"#282bb5",rail:"#3153c3",sun:"#ffe5fb"},{name:"Pipe City",id:"pipe-city",level:"5 pipes",icon:"city",pipe:!0,seed:6238,speed:19,walls:20,medals:[175e3,9e5,25e5],snow:"#fff9f8",shade:"#81acff",shadeDeep:"#4a60c8",fog:"#acace9",tree:"#192c68",rock:"#3f528c",flags:"#ff3066",second:"#993eff",sky:"#3650bf",rail:"#4b4dcb",sun:"#ffe0bd",colors:["#963cff","#00cbcf","#ff6729","#0088ff","#ff266a"]},{name:"Mega Park",id:"mega-park",level:"Stunts",icon:"loop",megaPark:!0,seed:76476,speed:28.8,length:2290,medals:[195e3,405e3,68e4],snow:"#fffbff",shade:"#95b7ed",shadeDeep:"#535ea4",fog:"#d3c4e4",tree:"#284675",rock:"#394977",flags:"#fc3067",second:"#0b9add",sky:"#3167aa",rail:"#16357e",sun:"#ffdebd",lines:[]}],Ga=18,Wa=8,Te=9.81,Ut={radius:Ga,flat:Wa,rim:Wa+Ga,arc:Wa+Math.PI*Ga/2,popLine:Wa+Ga*.65,maxAir:56,boostedMax:66,gap:20};function bi(n){let{radius:t,flat:e,arc:i}=Ut,s=Math.sign(n);if(Math.abs(n)<=e)return{x:n,h:0,angle:0};let r=(Math.min(Math.abs(n),i)-e)/t;return{x:s*(e+t*Math.sin(r)),h:t*(1-Math.cos(r)),angle:r*s}}function qf(n,t){let{flat:e,radius:i,rim:s}=Ut,r=n.colors?.length||1,o=2*s+Ut.gap,a=Array.from({length:r},(f,d)=>(d-(r-1)/2)*o),l=a.at(-1)+s,c=()=>0,h=f=>(n.megaPark?vi:-.165)*f,u=f=>{if(Math.abs(f)>l)return i-Math.max(0,Math.abs(f)-l-26)*.27;let d=Math.abs(f-Math.round(f/o)*o);if(d>s)return i-Math.min(5.5,(d-s)*1.75);let p=Math.max(0,d-e);return i-Math.sqrt(Math.max(0,i*i-p*p))};return{...n,index:t,pipes:r,centers:a,spacing:o,half:l,center:c,slope:h,bank:u,floor:(f,d)=>h(d)+u(f),objects:[]}}function qa(n=0,{lap:t=0,tail:e=null}={}){let i=Fe[n];if(i.pipe)return qf(i,n);let s=[],r=(v,_,y,S)=>s.push({type:v,x:_,s:y,...S}),o=t?i.seed+Math.imul(t,2654435761)>>>0:i.seed,a=Hi(o),l=18,c=i.megaPark?()=>0:v=>{let _=n===3?.73:1+n*.24;return(14*Math.sin(v*.0104)-9.5*Math.sin(v*.016+.3)+7.1*Math.sin(v*.025-.6))*_},h=i.megaPark?v=>vi*v:v=>-.218*v+2.9*Math.cos(v/47)+1.1*Math.sin((v-20)/19)+(n===3?.85:n)*1.12*Math.sin(v/31),u=i.megaPark?Wf(r,s,t,a):null,f=t&&i.megaPark?qf({...i,pipe:!0,seed:o,speed:19,colors:Fe.find(v=>v.id==="pipe-city").colors,walls:u.walls},n):null,d=(v,_)=>{let y=Math.max(0,Math.abs(v)-13.5);if(!y)return 0;let S=1+.23*Math.sin(.017*_);if(u)for(let T of u.gaps)S*=Ft(Y(Math.max(T.s-_,_-T.end)/18,0,1));if(y<5)return y*y*.132*S;let A=(y-5)*(.036+.095*Math.sin(_*.034+Math.sign(v)*.9));return 3.3*S+A*(u?S:1)},p=v=>Ft(Y(Math.max((v-u.pipeStart+Ue)/Ue,e?1-v/Ue:0),0,1)),x=f?(v,_)=>{let y=p(_);if(y===0)return d(v,_);let S=f.bank(v+(_<Ue&&e?e.x:0));return y===1?S:Qt(d(v,_),S,y)}:d,g=(v,_)=>h(_)+x(v,_);for(let v=0;v<i.lines.length;v++){let[_,y]=i.lines[v],S=y.split(" ");for(let[A,T]of S.entries()){let C=T[0],b=Number(T.slice(1));if(["K","B","X"].includes(C)){let L=C==="X",U=C==="B"||L;r("ramp",b,_,{xl:L,mega:U,w:L?11.5:v===0&&!n?10.4:U?8.6:7.3,height:L?5.2:U?3.5:2.25,len:L?18.5:U?14.5:11}),(U||v===0||(v+A+n)%4===0)&&r("hoop",b,_+(L?25:U?22:16)*(i.speed/21),{h:L?15.1:U?9.55:6.9,radius:2.85})}if(C==="R"&&r("rail",b,_-6,{len:18+a()*7,curve:v%3===0}),C==="P"&&r("boost",b,_-9,{len:11,w:6}),C==="T"&&r("pine",b,_,{radius:1.35,height:6.6}),C==="L"&&r("log",b,_,{radius:3.5,height:1.1}),C==="L"||C==="T"||(n===3?C!=="X":A>0&&(A+v)%2)||v===0&&b!==0&&n===0)continue;let M=C==="X"?23:C==="B"?19:16,P=v===0||n===3?0:(a()-.5)*7;for(let L=0;L<4;L++)r("bolt",b+P*L/3,_-M-L*6,{h:1.15})}}if(!u)for(let v=115;v<i.length-80;v+=112){let _=a()>.5?1:-1;for(let y=0;y<5;y++){let S=_*(14+y*.7),A=v+y*5;r("bolt",S,A,{h:1.25+x(S,A)})}}f||r("finish",0,i.length,{}),s.sort((v,_)=>v.s-_.s),s.forEach((v,_)=>v.key=_);let m={...i,...u,index:n,seed:o,half:l,center:c,slope:h,floor:g,bank:x,objects:s};return f&&Object.assign(m,{lap:t,city:f,tail:e,blend:p,length:1/0,centers:f.centers,colors:f.colors,pipes:f.pipes}),m}var Ki=1.65;function ai(n,t,e=n.x){let i=Y(1+(t-n.s)/n.len,0,1),s=Y((Math.abs(e-n.x)-n.w*.5)/Ki,0,1);return n.height*i*(.25+.75*i)*(1-s)}function ln(n,t){return t<n.s?1.06*Y(1+(t-n.s)/3.6,0,1):1.06+(n.curve?Math.sin(Y((t-n.s)/n.len,0,1)*Math.PI)*1.24:0)}function Xf(n,t){return n.medals.reduce((e,i)=>e+(t>=i?1:0),0)}var Sn=["chill","sport","pro"];var Xn=n=>n.difficulty!=="chill";function Uh(n,t){n.lastTrick=n.t,n.inputLeft=t,n.stomp&&n.stomp!=="early"&&(n.stomp="held")}function Yf(n,t){let e=n.air;if(n.difficulty!=="pro"||!e||e.stomp||n.crash)return;let i=n.remainingAir;i>1.3||e.t+i<.75||(e.stomp=i>.46?"early":t?"held":i<=.2?"perfect":"good")}function kh(n){n.stomp="",n.window=0,n.edge=0,n.inputLeft=void 0}function $f(n){return Math.max(n.flip.duration-n.flip.t,n.spin.duration-n.spin.t,n.special?n.specialLength-n.specialTime:0)}function Kf(n,t,e,i){let s=n.air;t&&Uh(s,e);let r=n.difficulty==="pro";e<=(r?.46:.72)&&s.t+e>=.75&&(!s.window&&(r||t)&&n.emit("landNow"),s.window+=i);let o=s.t-(s.lastTrick??-1),a=Math.min(1,Math.max(0,1-e/.72));s.edge=a*Math.max(0,1-o/(r?.1:.16))}function Xa(n){let t=n.air;if(!Xn(n)||t.t<.75||t.window<.23)return"safe";if(n.difficulty==="pro")return!t.stomp&&n.remainingAir>.2*.5?"safe":$f(t)>0?"short":t.stomp||(t.lastTrick===t.t?"held":"missed");let e=t.t-(t.lastTrick??-1);return e?t.inputLeft>=.16?t.inputLeft<=.46?"perfect":"safe":e<.16?"late":"safe":"late"}var Ls=n=>Object.hasOwn(wo,n),wo={late:"Release tricks sooner",early:"Wait for green",held:"Release tricks first",short:"Unfinished trick",missed:"Missed the landing",obstacle:"Clipped an obstacle"};function Zf(n){let t=n.air;if(!Xn(n)||!t||n.crash)return"";let e=n.remainingAir;if(e>1.3||t.t+e<.75)return"";let i=t.lastTrick===t.t;if(n.difficulty==="pro"){let s=$f(t);return s>e+.006?!t.approach&&!t.boosted&&e>.065?"rescue":"short":t.stomp?s>0&&!Ls(t.stomp)?"finishing":t.stomp:i?e>.46?"prepare":"release":e>.46?"ready":"stomp"}return t.lastTrick===void 0?"":i?e<.16?"late":e<=.72?"release":"ride":Math.max(t.inputLeft??0,e+t.t-t.lastTrick)<.16?"late":"safe"}var Yn=[{id:"barrel",name:"Barrel roll",duration:.71,points:340,color:"#37e8ff",hint:"Roll a full turn sideways, like a stunt plane."},{id:"kick",name:"Kickflip",duration:.68,points:380,color:"#ffce18",hint:"Kick the board loose and flip it twice under your boots."},{id:"heli",name:"Helicopter",duration:.76,points:410,color:"#65fbd5",hint:"Float above your board while it spins three times."},{id:"orbit",name:"Orbit",duration:1.05,points:560,color:"#ff4f9b",hint:"Send a free-spinning board on a full orbit around you."},{id:"super",name:"Superman",duration:.96,points:500,color:"#ff9633",hint:"Stretch out in flight and tow your board by one hand."},{id:"hand",name:"Handstand",duration:1.06,points:600,color:"#40ecff",hint:"Plant both hands on the board and kick your feet into the sky."},{id:"rocket",name:"Rocket ride",duration:.9,points:470,color:"#ff7c3e",hint:"Stand the board on its tail and launch upright like a rocket."},{id:"vortex",name:"Vortex",duration:1.04,points:660,color:"#d389ff",hint:"Whip around a tilted axis as the board spins the other way."}],$n=Object.fromEntries(Yn.map(n=>[n.id,n])),To=["orbit","kick","barrel","hand","vortex","super","heli","rocket"],Ds=["spin","flip","front","grab","wild",...Yn.map(n=>n.id)],Nh=()=>({count:0,positive:0,t:0,duration:0,angle:0,sign:1});function Ya(n,t){return{kind:n,pop:t,t:0,spin:Nh(),flip:Nh(),grip:"",gripTime:0,gripPose:0,grabs:[],hoop:!1,move:"",boosted:!1,kickTime:-5,special:null,specialTime:0,specialLength:0,queue:[],tricks:[],specialPoints:0,combo:0,gripLock:0}}var Jf=n=>["","","Double ","Triple ","Quad ","Quintuple "][n]??n+"\xD7 ";function Sr(n,t=!1){let{spin:e,flip:i}=n,s=i.count+(t&&i.duration?1:0),r=e.count+(t&&e.duration?1:0),o=i.positive+(t&&i.duration&&i.sign>0?1:0),a=e.positive+(t&&e.duration&&e.sign>0?1:0),l=s>o&&o>0,c=r*360;if(s&&r){if(l)return"Rewind cork "+c;let h=o?a?"Cork":"Rodeo":a?"Misty":"McTwist";return Jf(s)+h+" "+c}return s?l?"Rewind flip":Jf(s)+(o?"Backflip":"Frontflip"):r?(a===0?"BS ":a===r?"FS ":"Revert ")+c:""}function $a(n){let t=n.spin.count,e=n.flip.count,i=+(t>0)+ +(e>0)+ +(n.grabs.length>0)+ +(n.tricks.length>0),r=(n.entry?.points||0)+(n.entry?.count&&i?165:0)+Math.max(0,i-1)*130+Math.max(0,n.grabs.length-1)*100,o=e>n.flip.positive&&n.flip.positive>0;return t*155+e*215+n.specialPoints+n.gripTime*108+(n.grip?90:0)+r+(o?280:0)}function Eo(n,t=!1){let e=n.transfer?.rail&&n.entry?[...n.entry.parts]:[],i=Sr(n,t);return i&&e.push(i),n.transfer&&!n.approach&&e.push(n.transfer.steps===2?"Double transfer":"Transfer"),n.alley&&e.push("Alley-oop"),n.entry&&!n.transfer?.rail&&e.push(...n.entry.parts),e.push(...n.grabs,...n.tricks.map(s=>s.name)),t&&n.special&&e.push(n.special.name),!e.length&&!n.approach&&e.push({canyon:"Canyon jump",stunt:"Kick out",pipe:"Wall air",rail:"Rail pop",bank:"Wall air",mega:"Big air",xl:"Sky high",ramp:"Air",ollie:"Ollie"}[n.kind]||"Air"),e}function Ao(n){let t=[];for(let e=0;e<n.length;){let i=n[e],s=1;for(;e+s<n.length&&n[e+s]===i;)s++;t.push((s===1?"":s+"\xD7 ")+i),e+=s}return t}function Bh(n,t=!1){let e=Ao(Eo(n,t));if(n.entry&&n.transfer?.rail){let a=Sr(n,t)||n.special?.name||n.tricks.at(-1)?.name,l=n.approach?"Hop to "+n.transfer.rail.name:n.entry.rails>1?n.entry.rails+" rails":n.transfer.rail.name;return a?l+" + "+a:l+" transfer"}let i=e.join(" + ");if(i.length<=29||e.length===2)return i;let s=e[e.length-1],r=e[0].length+s.length<=21;return(r?e[0]+" + "+s:e[0])+" + "+(e.length-(r?2:1))+" more"}function Fh(n,t,e,i,s,r,o,a){if(!t.duration&&(a||n.taps[e])){let c=n.difficulty==="pro",h=n.taps[e]?.29:t.count?s*.83:.4;(c||r>h+.07)&&(t.sign=i,t.t=0,t.duration=c?s:Math.min(r-.065,s),c&&(n.spent[e]=!0),n.taps[e]=0,n.emit("trick",e))}if(!t.duration)return;t.t+=o;let l=Math.min(1,t.t/t.duration);if(t.angle=t.sign*(l*.55+Ft(l)*.45)*oi,l>=1){t.count++,t.sign>0&&t.positive++;let c=n.air;e==="spin"&&c?.wall&&t.sign===-c.wall&&!c.alley&&(c.alley=!0,n.emit("alley")),t.t=t.duration=t.angle=0,n.emit("rotation",e)}}function bg(n,t,e,i,s){if(!t.special){let r=t.queue[0];if(r||(r=Yn.find(h=>n.taps[h.id])?.id),!r&&(n.taps.wild||e("wild"))&&(r="wild"),r||(r=Yn.find(h=>e(h.id))?.id),!r)return;let o=r==="wild",a=$n[o?To[n.tour%To.length]:r],l=n.taps[r]||t.queue.length,c=n.difficulty==="pro";if(!c&&s<a.duration*(l?.55:.79)+.08)return;t.queue.length&&t.queue.shift(),o&&n.tour++,n.taps[r]=0,t.special=a,t.specialTime=0,t.specialLength=c?a.duration:Math.min(s-.07,a.duration),c&&(n.spent[r]=!0),n.emit("special",a)}if(t.specialTime+=i,t.specialTime>=t.specialLength){let r=t.special;t.specialPoints+=r.points*(t.tricks.includes(r)?.45:1),t.tricks.push(r),t.special=null,t.specialTime=0,t.specialLength=0,n.emit("specialDone",r)}}function Ka(n,t,e){let i=n.air;i.t+=e,n.stats.airTime+=e;let s=n.remainingAir,r=l=>t[l]&&!n.spent[l];Xn(n)&&Kf(n,Ds.some(l=>t[l]),s,e);let o=n.taps.front>0||!n.taps.flip&&r("front")&&(!r("flip")||i.flip.sign>0);Fh(n,i.spin,"spin",t.left?-1:1,.71,s,e,r("spin")),Fh(n,i.flip,o?"front":"flip",o?-1:1,.78,s,e,r(o?"front":"flip"));let a=s>.115&&(n.taps.grab>0||r("grab"));if(a){let l=t.left?"Tail grab":t.right?"Nose grab":t.down?"Stalefish":t.up?"Melon":"Indy";i.gripLock=Math.max(0,i.gripLock-e),(!i.grip||!i.gripLock&&l!==i.grip)&&(i.grip=l,i.gripLock=.22,i.grabs.includes(l)||(i.grabs.push(l),n.emit("trick","grab"))),i.gripTime+=e}i.gripPose=Yt(i.gripPose,a?1:0,16,e),bg(n,i,r,e,s),i.combo=i.spin.count+i.flip.count+i.grabs.length+i.tricks.length+(i.entry?.count||0)+ +!!i.transfer,i.move=Bh(i,!0)}function jf(n){if(!n?.special)return null;let t=Y(n.specialTime/n.specialLength,0,1),e=Ft(Y(Math.min(t,1-t)*4.35,0,1)),i=oi*(.3*t+.7*Ft(t));return{id:n.special.id,weight:e,theta:i,t}}function Kn(){return{t:0,spin:Nh(),gripPose:0,press:0,pressHold:0,pressDir:0,moves:[],special:null,specialTime:0,specialLength:0,handDone:!1}}function Ro(n,t=!1){let e=[...n.moves],i=n.spin.count+(t&&n.spin.duration?1:0);return i&&e.unshift("Rail "+i*360),t&&n.special&&e.push("Handplant"),e}function wr(n,t,e){let i=n.grind;i.t+=e;let s=l=>t[l]&&!n.spent[l];Fh(n,i.spin,"spin",t.left?-1:1,.56,1/0,e,s("spin")),!i.special&&!i.handDone&&(s("wild")||n.taps.wild||s("hand")||n.taps.hand)&&(i.special=$n.hand,i.specialTime=0,i.specialLength=.83,n.taps.wild=n.taps.hand=0,n.emit("special",i.special)),i.special&&(i.specialTime+=e,i.specialTime>=i.specialLength&&(i.moves.push("Handplant"),i.handDone=!0,n.emit("specialDone",i.special),i.special=null)),(n.taps.flip||n.taps.front)&&(i.pressHold=.36,i.pressDir=n.taps.front?-1:1,n.taps.flip=n.taps.front=0),i.pressHold=Math.max(0,i.pressHold-e);let r=s("front")?-1:s("flip")?1:i.pressHold?i.pressDir:0;i.press=Yt(i.press,r,14,e);let o=!i.special&&(s("grab")||n.taps.grab>0);i.gripPose=Yt(i.gripPose,o?1:0,16,e);let a=l=>{i.moves.includes(l)||(i.moves.push(l),n.emit("trick","grind"))};Math.abs(i.press)>.74&&a(i.press>0?"Tail press":"Nose press"),i.gripPose>.78&&a("Grab slide")}function Tr(n,t){let e=Ro(t),i=t.moves.length+t.spin.count,s=t.moves.length*180+(t.handDone?285:0)+t.spin.count*210;n.entry={parts:e,count:i,points:s},n.entryPress=t.press,t.spin.duration&&(n.spin={...t.spin,count:0,positive:0}),t.special&&(n.special=t.special,n.specialTime=t.specialTime,n.specialLength=t.specialLength)}function Qf(n,t){if(n.air&&n.land(),n.crash)return;n.ramp=null,n.rail=t;let e=n.grind=Kn();e.distance=e.progress=0,e.offset=n.x,e.startSpeed=Math.max(t.loop?36:29,n.speed+3.5),n.vh=n.vx=0,n.h=0,n.s=t.s,n.collected.add(t.key),n.taps.jump=0,n.emit("stunt",t)}function td(n,t,e){let i=n.rail,s=n.grind,r=n.course.slope(i.s)-n.course.slope(n.s)-n.h;n.speed=Math.sqrt(Math.max(1,s.startSpeed**2+2*Te*(r-.038*s.distance)));let o=Math.min(i.length-s.distance,n.speed*e);s.distance+=o,s.progress=s.distance/i.length,n.score+=o*1.5;let a=Mr(i,s.distance,s.offset);if(n.vx=(a.x-n.x)/e,n.vh=(a.h-n.h)/e,n.s=a.s,n.x=a.x,n.h=a.h,n.turn=Yt(n.turn,n.steer*.32,8,e),t.front||n.taps.front?s.outFlip="front":(t.flip||n.taps.flip)&&(s.outFlip="flip"),wr(n,t,e),n.taps.jump){let c=s.progress>=qn;(!s.pop||c&&!s.sweet)&&n.emit("stuntCharge",{sweet:c}),s.pop=!0,s.sweet=c,n.taps.jump=0}if(s.distance<i.length)return;n.speed=Y(n.speed*.89,25,31),n.vx=0,n.stats.jumps++,n.launch("stunt",s.sweet?14.2:s.pop?12.2:10.1,!0,{sweet:s.sweet,stunt:i});let l=n.air;Tr(l,s),l.entry.stunt=i,l.entry.sweet=!!s.sweet,l.entry.parts.unshift(i.name),l.entry.count+=i.turns,l.entry.points+=Math.round(s.distance*5)+(s.sweet?1150:s.pop?380:0),l.combo=l.entry.count,n.taps[s.outFlip||"flip"]=.32}function ed(n,t,e){if(n.air){let o=n.s;if(n.s=t.s,n.land(),n.crash)return;n.s=o}let i=1.75*t.height/t.len,s=n.speed/Math.hypot(1,i);n.speed=Y(s,24.6,28.3);let r=22+(e?1.65:0)+Y((s-25)*.125,0,.65);n.h=Math.max(n.h,t.height),n.launch("canyon",r,e),n.air.gap=t.gap,n.air.rings=0,n.emit("gap",t.gap)}var Vi=40,Mg=33,wn=18,Pi=.72,Oh=5,id=2.4,Sg=[{name:"Sky arch",color:"#02f6ff"},{name:"Riptide",color:"#ff429a"},{name:"Switchback",color:"#ad74ff"},{name:"Double dip",color:"#ff9930"},{name:"Scissors",color:"#fa3d85"},{name:"High wire",color:"#4ad9ff"},{name:"Sidewinder",color:"#994cfd"},{name:"Roller",color:"#ff7951"}];function Za(n,t,e,i){let s=(2+2*Math.abs(e%2)+t*3)%4+(Math.floor(e/2)%2?0:4),r=(n.centers[t]+n.centers[t+1])*.5;return{bridge:!0,dir:i,mid:r,gap:t,slot:e,shape:s,...Sg[s],s:e*Vi+4,len:Mg,x:r-i*(Ut.gap/2-id)}}function Ci(n,t){let e=Y(t,0,1),i=Math.sin(Math.PI*e),s=2*e-1,r=Ut.gap/2-id,o=r*(2*Ft(e)-1),a=0;switch(n.shape){case 0:a=1.78*i*i;break;case 1:a=1.26*i*i-4.42*i**8;break;case 2:a=1.18*i*i,o=Math.sign(s)*r*Ft(Math.abs(s))+4.1*Math.sin(4*Math.PI*e)*i*i;break;case 3:a=1.69*i*i-3.66*Math.sin(2*Math.PI*e)**2;break;case 4:o+=8.25*Math.sin(2*Math.PI*e)*i*i,a=.85*i*i+1.6*Math.sin(2*Math.PI*e)**2;break;case 5:a=3.85*i*i;break;case 6:o-=3.55*Math.sin(6*Math.PI*e)*i**4,a=1.33*Math.sin(3*Math.PI*e)**2;break;case 7:a=2.26*Math.sin(3*Math.PI*e)*i*i;break}let l=Y((e-.82)/.18,0,1);return{x:n.mid+o*n.dir,h:Ut.radius+a+1.39*l*l,s:n.s+n.len*e}}function Ja(n,t){let e=Ci(n,t-.001),i=Ci(n,t+.001),s=i.s-e.s;return{dx:(i.x-e.x)/s,dh:(i.h-e.h)/s}}function nd(n,t,e){let i=n.remainingAir,s=n.speed,r=(s+wn)*.5,o=r*i,a=Math.round((n.s+o-4)/Vi),l=Math.ceil((n.s+o*.56-4)/Vi),c=Za(n.course,t>0?e:e-1,Math.max(a,l),t),h=c.s-n.s,u=r+Math.max(0,38-Math.max(wn,s))/1.5,f=Math.max(i,h/u);return f>i&&(n.vh=.5*Te*f-(n.h-Ut.radius)/f),{rail:c,start:n.s,speed:s,duration:f,adjust:h-r*f,elapsed:0}}function ja(n,t){let e=n.rail,i=n.grind;if(i.number>=Oh)return null;let s=i.progress>=Pi,r=t?-t:s?e.dir:-e.dir,o=e.slot+(s?2:1);return i.next?.dir===r&&i.next.slot===o?i.next:Za(n.course,e.gap,o,r)}function sd(n,t,e){let i=t.s-n.s,s=.5*(n.speed+wn),r=Y(i/s,1.29,3.07),o=()=>{let a=Math.min(n.speed,1.19*i/r),l=i-.5*(a+wn)*r;return{rail:t,start:n.s,speed:a,duration:r,adjust:l,elapsed:0,hop:!0}};for(let a=0;a<3;a++){let l=o(),c=r;for(let h=1;h<32;h++){let u=h/32,f=(od(l,u)-n.rail.s)/n.rail.len;if(f>=1)break;let x=2*((Ci(n.rail,f).h-n.h-(Ut.radius-n.h)*u)/(u*(1-u))+1.35)/Te;x>c*c&&(c=Math.sqrt(x))}if(c<=r+.001)break;r=Math.min(3.12,c)}return e&&(r+=.21),o()}function rd(n){let t=n.rail,e=n.grind,i=n.course.slope(t.s)+Ut.radius-n.course.slope(n.s)-n.h,s=e.entrySpeed2+2*Te*(i-.059*e.distance);return Math.sqrt(Math.max(0,s))*Math.cos(e.pitch)*Math.cos(e.yaw)}function od({duration:n,start:t,speed:e,adjust:i},s){return t+n*s*(e+.5*(wn-e)*s)+i*Ft(s)}function ad(n,t,e){let{duration:i,speed:s,adjust:r}=t;t.elapsed=Math.min(i,t.elapsed+e);let o=t.elapsed/i,a=(wn-s)*o;n.s=od(t,o),n.speed=s+a+6*o*(1-o)*r/i}var{radius:Tn,arc:Co,flat:ld,popLine:wg,maxAir:cd}=Ut,Qa=Math.PI*.5,Er=class{constructor(t){this.walls=t.walls,this.centers=t.centers,this.lane=Math.floor(this.centers.length/2),this.visited=new Set([this.lane]),this.transfers=this.doubles=0,this.armed=!1,this.railDistance=this.railPops=this.hops=this.longestLine=0,this.hits=0,this.q=0,this.angle=0,this.direction=0,this.speed=0,this.target=this.energy=4.25,this.pumped=!1,this.pop=0,this.height=this.peak=this.lastPeak=0,this.streak=this.moves=this.points=0,this.pumps=this.perfect=0,this.bestWalls=this.bestMoves=this.bestPoints=this.highest=0,this.done=!1,this.crouch=0,this.lastDirection=0,this.buffered=0}get offset(){return this.centers[this.lane]}get multi(){return this.centers.length>1}hasLane(t=1){let e=this.lane+t*this.direction;return!!this.direction&&e>=0&&e<this.centers.length}get ending(){return this.hits>=this.walls}get sweetSpot(){return this.q*this.direction>=wg}get endless(){return this.walls===1/0}addEnergy(t){this.target=Y(this.target+t*(1-this.target/cd),2.2,cd)}steer(t,e){if(!(!e||this.ending)){if(t.rail){t.grind.side=e,t.grind.next=ja(t,e);return}if(t.air){this.multi&&e===this.direction&&this.transfer(t);let i=t.air.transfer?this.direction:-this.direction;e===i&&t.remainingAir<.46&&(this.buffered=e);return}this.direction||(this.direction=e),e===this.direction&&!this.pumped&&(this.pumped=!0,this.pumps++,this.addEnergy(3.35),t.emit("pump",{side:e}))}}transferOption(t){let e=t.air;return!this.multi||!e||e.transfer?.rail||t.vh<0||!this.hasLane()?0:e.transfer?e.transfer.steps===1&&this.hasLane(2)&&e.skipReady&&t.remainingAir>=2.2?2:0:t.remainingAir>=.88?1:0}canCatch(t){let e=t.air;return!this.multi||this.ending||!this.hasLane()||t.rail?!1:e?e.transfer?.rail||e.transfer?.steps===2||t.vh<0||t.remainingAir<.88?!1:(t.x-this.offset)*this.direction<Ut.rim+2.2:!0}requestRail(t){if(!(!this.multi||this.ending)){if(this.autoRail=!1,t.rail){t.grind.pop=!0,t.grind.hop=!!t.grind.next;return}if(t.air?.approach&&t.remainingAir<.27&&(t.air.hopQueued=!0),!t.air){(!this.direction||this.hasLane())&&(this.armed=!this.armed);return}this.canCatch(t)&&this.transfer(t,!0)}}transfer(t,e=!1){let i=e&&this.hasLane()?1:this.transferOption(t);if(!i)return;let s=this.lane,r=s+i*this.direction,o=this.centers[r]-this.direction*Ut.rim,a=Math.abs(o-(this.offset+this.direction*Ut.rim));if(t.air.transfer={steps:i,from:s,to:r,target:o,distance:a},e){let l=nd(t,this.direction,this.lane);t.air.approach=l,t.air.transfer.rail=l.rail,t.emit("railAim",l.rail)}else t.emit("transfer",t.air.transfer)}flyAcross(t,e){let i=t.air.approach?.rail.x??t.air.transfer.target,s=t.remainingAir;if(s<=e||Math.abs(i-t.x)<1e-8){t.x=i,t.vx=0;return}let r=e/s,o=i-t.x,a=t.vx;if(a*s/o>3){let l=a*s/o,c=(1-r)**(l-1);t.x+=o*(1-(1-r)*c),t.vx*=c}else t.x+=o*Ft(r)+a*e*(1-r)**2,t.vx=(1-r)*(6*r*o/s+a*(1-3*r))}popOff(t){let e=this.sweetSpot?2:1;e>this.pop&&(this.addEnergy((e===2?3.6:1.45)-(this.pop?1.45:0)),this.pop=e,e===2&&this.perfect++,t.emit("pipePop",{perfect:e===2})),t.taps.jump=0}onSnow(t,e,i,s){let r=+!!e.right-+!!e.left;this.steer(t,this.buffered||r),this.buffered=0;let o=this.multi&&(this.armed||e.grind||this.autoRail&&!r);if(!this.direction&&t.time>=(o?.21:.88)&&(this.direction=1),o&&this.hasLane()&&!this.pumped&&this.steer(t,this.direction),t.taps.jump&&!this.ending&&this.popOff(t),!this.direction)return;let a=this.direction;this.target=Math.max(2.2,this.target-t.brake*i*5),this.energy=Yt(this.energy,this.target,this.q*a<0?3.3:10,i);let l=Math.max(0,Tn+this.energy-t.h),c=Math.sqrt(2*s*l),h=bi(this.q+a*c*i*.5),u=Math.sqrt(2*s*Math.max(0,Tn+this.energy-h.h));this.speed=this.hits||this.q*a>ld?u:Yt(this.speed,u,4.2,i);let f=this.ending&&t.flow;f&&(this.speed*=Math.sqrt(Y(-this.q*a/ld,0,1))),this.q=Y(this.q+a*this.speed*i,-Co,Co),f&&this.q*a>=-.01?(this.q=this.speed=0,this.done=!0):!f&&this.ending&&this.q*a>=-1&&(this.q=-a,this.done=!0);let{x:d,h:p,angle:x}=bi(this.q);this.angle=x,t.x=this.offset+d,t.h=p,t.vx=a*this.speed*Math.cos(x),t.vh=a*this.speed*Math.sin(x),t.turn=Yt(t.turn,a*Y(this.speed/34,.53,.95),9,i);let g=this.pop?.55:this.pumped?.34:.12;this.crouch=Yt(this.crouch,g*(1-.55*Math.abs(x)/Qa),12,i),!(this.q*a<Co||this.ending)&&(this.energy=this.target,t.vx=0,this.peak=this.height=0,t.h=Tn,t.launch("pipe",Math.sqrt(2*s*this.energy),!!this.pop),t.air.wall=a,t.air.perfect=this.pop===2,t.air.pumped=this.pumped,o&&this.hasLane()?this.transfer(t,!0):this.multi&&r===a&&this.transfer(t),this.autoRail=!1,this.armed=!1)}catchRail(t){let e=t.air,i=e.approach.rail,s=Xa(t);if(Ls(s)){t.wipeout(s),this.lane=i.gap+ +(i.dir<0),this.direction=-i.dir,this.q=i.dir*Co,this.lastPeak=this.peak,this.skidFrom=t.x,t.vx=0;return}e.cleanCatch=s==="perfect",e.cleanCatch&&t.stats.perfectLandings++;let r=t.grind=Kn();r.incoming=e,r.number=(e.entry?.rails||0)+1,r.progress=r.distance=0;let o=t.gradeAt(i.s);r.yaw=0,r.pitch=Math.atan(o),r.entrySpeed2=wn**2*(1+o*o),this.angle=0,t.rail=i,r.next=ja(t,0),e.hopQueued&&r.next&&(r.pop=r.hop=!0),t.air=null,t.s=i.s,t.x=i.x,t.speed=wn,t.vx=t.vh=0,t.squat=.42,t.emit("rail",i),e.cleanCatch&&t.emit("perfectCatch")}slideToWall(t){let e=Y(t.fall.age/.48,0,1),i=-this.direction;t.x=this.skidFrom+(this.offset+i*Ut.rim-this.skidFrom)*Ft(e),this.angle=i*Qa*Ft(e),e>=1&&(this.skidFrom=null,this.hits++,this.speed=0,this.energy=0)}onRail(t,e,i){let s=t.rail,r=t.grind,o=r.progress=Y((t.s-s.s)/s.len,0,1),a=Ci(s,o),l=Ja(s,o),c=a.s-(r.s??s.s),h=t.course.slope(a.s+1)-t.course.slope(a.s);r.distance+=Math.hypot(a.x-t.x,a.h-t.h+c*h,c),r.s=a.s,t.x=a.x,t.h=a.h,r.yaw=-Math.atan(l.dx),r.pitch=Math.atan((l.dh+h)*Math.cos(r.yaw)),t.speed=rd(t),t.vx=l.dx*t.speed,t.vh=l.dh*t.speed,this.height=Math.max(0,t.h-Tn),this.crouch=Yt(this.crouch,o>=Pi?.4:.12,12,i),t.turn=Yt(t.turn,Y(l.dx*1.3,-.8,.8),9,i);let u=+!!e.right-+!!e.left;u&&(r.side=u),r.next=ja(t,r.side),e.front||t.taps.front?r.outFlip="front":(e.flip||t.taps.flip)&&(r.outFlip="flip"),wr(t,e,i),t.taps.jump&&(r.pop=!0,r.next&&(r.hopOnJump??e.grind)&&(r.hop=!0),t.taps.jump=0),(o>=1||r.pop&&o>=.15)&&this.kickOut(t)}kickOut(t){let e=t.grind,i=e.incoming,s=!!e.pop&&e.progress>=Pi,r=e.hop?sd(t,e.next,i.charged):null,o=r?.duration?.5*Te*r.duration+(Tn-t.h)/r.duration:10.6+(e.pop?1.35:0)+(s?2.4:0)+(i.charged?1.85:0)+Y(t.vh*.18,-.85,1.65);t.launch("pipe",o,!0,{sweet:s,rail:i.transfer.rail,hop:!!r});let a=t.air;a.transfer=r?{...i.transfer,rail:r.rail}:i.transfer,r&&(a.approach=r),a.railYaw=e.yaw,a.wall=i.wall,a.pumped=i.pumped,a.perfect=i.perfect,a.queue=i.queue,Tr(a,e);let l=a.entry,c=i.entry;l.rails=e.number,l.airTime=i.t+(c?.airTime||0),l.railTime=e.t+(c?.railTime||0),l.distance=e.distance+(c?.distance||0),l.railMoves=l.count+1+(c?.railMoves||0),l.sweet=s,l.gold=(c?.gold||0)+Number(s),l.parts=[...Eo(i),i.transfer.rail.name,...l.parts],l.count+=i.combo;let h=410+e.distance*24+(s?620:0)+(e.number-1)*375;l.points+=$a(i)+i.t*62+h*(i.cleanCatch?1+.25:1),a.combo=l.count+1,t.countTricks(i),t.taps[e.outFlip||"flip"]=.32}inAir(t,e,i,s){let r=t.air,o=this.direction;r.transfer&&this.flyAcross(t,i),t.h+=t.vh*i-s*i*i*.5,t.vh-=s*i,this.height=Math.max(0,t.h-Tn),this.peak=Math.max(this.peak,this.height),this.highest=Math.max(this.highest,this.peak),this.crouch=Yt(this.crouch,0,12,i);let a=t.remainingAir;r.transfer?.steps===1&&r.t>.08&&a>=2.65&&(r.skipReady=!0);let l=r.approach?0:r.transfer?-o:o,c=Ft(Y(Math.min(r.t,a)/.36,0,1)),h=r.entry?0:o;this.angle=(r.t<a?h:l)*Qa*(1-c),r.recoveryAngle&&(this.angle+=r.recoveryAngle*(1-Ft(Y((r.t-r.kickTime)/.36,0,1))));let u=r.transfer?.58+Math.min(.36,Math.abs(t.vx)/80):.75*Y(t.vh/7,-1,1);if(t.turn=Yt(t.turn,o*u,11,i),Ka(t,e,i),t.vh>0||t.h>Tn)return;let f=Math.sqrt(Math.max(0,t.vh*t.vh+2*s*(t.h-Tn)));if(t.h=Tn,r.approach){this.catchRail(t);return}r.transfer&&(this.lane=r.transfer.to,this.q=l*Co,t.x=r.transfer.target,t.vx=0),this.angle=l*Qa,this.height=0,this.lastPeak=this.peak,this.hits++,t.land(),this.direction=-l,this.pumped=!1,this.pop=0,this.speed=t.crash?f*.34:f,this.energy=this.speed*this.speed/(2*s),t.vh=-this.speed}link(t,e,i,s){e.combo?(this.streak=this.lastDirection===-e.wall?this.streak+1:1,this.moves+=e.combo,this.bestMoves=Math.max(this.bestMoves,this.moves),this.bestWalls=Math.max(this.bestWalls,this.streak)):(this.streak=this.moves=this.points=0,t.chain=t.combo=0),this.lastDirection=e.transfer?-e.wall:e.wall;let r=0,o=!1;if(e.entry&&(this.railDistance+=e.entry.distance,this.railPops+=e.entry.gold,this.hops+=e.entry.rails-1,this.longestLine=Math.max(this.longestLine,e.entry.rails),t.stats.rails+=e.entry.rails),e.transfer){this.transfers++;let l=e.transfer.steps===2;l&&this.doubles++;let c=!this.visited.has(this.lane);this.visited.add(this.lane),o=c&&this.visited.size===this.centers.length,r=(l?2100:660)+(c?500:0)+(o?4500:0)}this.addEnergy(.55+(e.transfer?1.1:0)+(e.combo?1.45:0)+(i&&s?.85:0)+(e.boosted?.9:0));let a=Math.round(this.peak*10)/10;return{count:this.streak,moves:this.moves,above:a,transfer:e.transfer,complete:o,rail:e.entry,perfect:e.perfect,pumped:e.pumped,side:e.wall,scale:1+(e.pumped?.14:0)+(e.perfect?.16:0),bonus:Math.round(r+a*12+(e.perfect?340:e.pop?90:0)+(e.pumped?140:0)+(e.alley?330:0))}}step(t,e,i){this.done||(t.rail?this.onRail(t,e,i):t.air?this.inAir(t,e,i,Te):this.onSnow(t,e,i,Te))}};function hd(){return{distance:0,moves:0,best:0,walls:0,transfers:0,hops:0,rails:0,armed:!1,next:null}}function ud(n,t){let e=n.flow;t.combo?(e.moves+=t.combo,e.best=Math.max(e.best,e.moves)):e.moves=n.chain=n.combo=0,n.pipe&&(e.walls++,t.transfer&&e.transfers++,t.entry&&(e.rails+=t.entry.rails,e.hops+=t.entry.rails-1))}function Tg(n,t){let e=n.course,i=n.pipe=new Er(e.city),s=Math.max(0,Math.abs(n.x)-Ut.flat);i.q=s?Math.sign(n.x)*(Ut.flat+Ut.radius*Math.asin(s/Ut.radius)):n.x,i.angle=Math.sign(n.x)*Math.asin(s/Ut.radius);let r=+!!t.right-+!!t.left;i.direction=r||(Math.abs(n.x)>4?-Math.sign(n.x):e.lap%2?1:-1),i.speed=Math.max(0,i.direction*n.vx),i.target=i.energy=Y(8+n.speed*.22+(n.rush?2:0),11,19),i.autoRail=!0,i.armed=n.flow.armed,n.flow.armed=!1,n.bankLock=0}function fd(n){let{course:t,pipe:e,air:i,flow:s}=n,r=i?.transfer?.to??e.lane,o=i?n.remainingAir:0,a=t.city.speed+n.tuck*2.5-n.brake*4+(n.rush?2:0),l=n.s+a*o+(n.speed-a)*(1-Math.exp(-.24*o))/.24,c=s.next?.tail.s-l;if(s.next&&r===s.next.tail.lane&&c>=28&&c<=86)return;let h=Math.ceil((l+38)/Vi)*Vi,u={city:t.city,s:h,x:e.centers[r],lane:r};s.next=qa(t.index,{lap:t.lap+1,tail:u})}function Eg(n){fd(n);let t=n.pipe,e=n.flow.next.tail,{x:i,s}=e;n.course=n.flow.next,n.flow.next=null,n.x-=i,n.s-=s,t.centers=t.centers.map(r=>r-i),n.first=0,n.collected=new Set,n.emit("rebase",e)}function dd(n,t,e){let i=n.pipe;if(!i){n.s>=n.course.pipeStart&&!n.air&&!n.rail&&Tg(n,t);return}if(!i.ending){i.hits===i.walls-1&&(n.air&&!n.air.approach?fd(n):n.flow.next=null);return}n.s>=n.course.pipeStart&&Eg(n),i.done&&(n.turn=Yt(n.turn,0,9,e),i.crouch=Yt(i.crouch,0,9,e),n.s>=0&&(n.pipe=null,n.emit("lap",n.course.lap)))}var kd=0,yu=1,Nd=2;var _u=1,Fd=2,un=3,Ln=0,mi=1,pe=2,kn=0,Os=1,qs=2,vu=3,bu=4,Bd=5,ss=100,Od=101,zd=102,Hd=103,Vd=104,Gd=200,Wd=201,qd=202,Xd=203,bl=204,Ml=205,Yd=206,$d=207,Kd=208,Zd=209,Jd=210,jd=211,Qd=212,tp=213,ep=214,ql=0,Xl=1,Yl=2,zs=3,$l=4,Kl=5,Zl=6,Jl=7,jl=0,ip=1,np=2,Nn=0,sp=1,rp=2,op=3,ap=4,lp=5,cp=6,hp=7;var Mu=300,Xs=301,Ys=302,Ql=303,tc=304,na=306,rs=1e3,ns=1001,Sl=1002,Si=1003,up=1004;var sa=1005;var tn=1006,ec=1007;var ps=1008;var nn=1009,Su=1010,wu=1011,Kr=1012,ic=1013,ms=1014,sn=1015,Zr=1016,nc=1017,sc=1018,Jr=1020,Tu=35902,Eu=35899,Au=1021,Ru=1022,qi=1023,Gr=1026,jr=1027,rc=1028,oc=1029,Cu=1030,ac=1031;var lc=1033,ra=33776,oa=33777,aa=33778,la=33779,cc=35840,hc=35841,uc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37808,xc=37809,yc=37810,_c=37811,vc=37812,bc=37813,Mc=37814,Sc=37815,wc=37816,Tc=37817,Ec=37818,Ac=37819,Rc=37820,Cc=37821,Pc=36492,Ic=36494,Lc=36495,Dc=36283,Uc=36284,kc=36285,Nc=36286;var Fo=2300,wl=2301,_l=2302,hu=2400,uu=2401,fu=2402;var fp=3200,dp=3201;var Pu=0,pp=1,Fn="",Xe="srgb",Hs="srgb-linear",Bo="linear",de="srgb";var Bs=7680;var du=519,mp=512,gp=513,xp=514,Iu=515,yp=516,_p=517,vp=518,bp=519,pu=35044,Fc=35048;var Lu="300 es",Qi=2e3,Oo=2001;var Dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zh=Math.PI/180,Tl=180/Math.PI;function ca(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(li[n&255]+li[n>>8&255]+li[n>>16&255]+li[n>>24&255]+"-"+li[t&255]+li[t>>8&255]+"-"+li[t>>16&15|64]+li[t>>24&255]+"-"+li[e&63|128]+li[e>>8&255]+"-"+li[e>>16&255]+li[e>>24&255]+li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function Ag(n,t){return(n%t+t)%t}function Hh(n,t,e){return(1-e)*n+e*t}function Po(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Mi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ae=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==p){let g=1-a,m=l*f+c*d+h*p+u*x,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let S=Math.sqrt(_),A=Math.atan2(S,m*v);g=Math.sin(g*A)/S,a=Math.sin(a*A)/S}let y=a*v;if(l=l*g+f*y,c=c*g+d*y,h=h*g+p*y,u=u*g+x*y,g===1-a){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vh.copy(this).projectOnVector(t),this.sub(Vh)}reflect(t){return this.sub(Vh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vh=new k,pd=new Ae,Ht=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],_=s[4],y=s[7],S=s[2],A=s[5],T=s[8];return r[0]=o*x+a*v+l*S,r[3]=o*g+a*_+l*A,r[6]=o*m+a*y+l*T,r[1]=c*x+h*v+u*S,r[4]=c*g+h*_+u*A,r[7]=c*m+h*y+u*T,r[2]=f*x+d*v+p*S,r[5]=f*g+d*_+p*A,r[8]=f*m+d*y+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Gh.makeScale(t,e)),this}rotate(t){return this.premultiply(Gh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gh=new Ht;function Du(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mp(){let n=Wr("canvas");return n.style.display="block",n}var md={};function qr(n){n in md||(md[n]=!0,console.warn(n))}function Sp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var gd=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xd=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rg(){let n={enabled:!0,workingColorSpace:Hs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=In(s.r),s.g=In(s.g),s.b=In(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?Bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Hs]:{primaries:t,whitePoint:i,transfer:Bo,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:de,toXYZ:gd,fromXYZ:xd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}var oe=Rg();function In(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rr,El=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Rr===void 0&&(Rr=Wr("canvas")),Rr.width=t.width,Rr.height=t.height;let s=Rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Rr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=In(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(In(e[i]/255)*255):e[i]=In(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Cg=0,Xr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=ca(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wh(s[o].image)):r.push(Wh(s[o]))}else r=Wh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Wh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?El.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pg=0,qh=new k,ke=class n extends Dn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ns,s=ns,r=tn,o=ps,a=qi,l=nn,c=n.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=ca(),this.name="",this.source=new Xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qh).x}get height(){return this.source.getSize(qh).y}get depth(){return this.source.getSize(qh).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rs:t.x=t.x-Math.floor(t.x);break;case ns:t.x=t.x<0?0:1;break;case Sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rs:t.y=t.y-Math.floor(t.y);break;case ns:t.y=t.y<0?0:1;break;case Sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=Mu;ke.DEFAULT_ANISOTROPY=1;var Ie=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(d+1)/2,S=(m+1)/2,A=(h+f)/4,T=(u+x)/4,C=(p+g)/4;return _>y&&_>S?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=A/i,r=T/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=C/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=T/r,s=C/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends Dn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new ke(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Xr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hn=class extends Al{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},zo=class extends ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Si,this.minFilter=Si,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends ke{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Si,this.minFilter=Si,this.wrapR=ns,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zi):Zi.fromBufferAttribute(r,o),Zi.applyMatrix4(t.matrixWorld),this.expandByPoint(Zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),tl.copy(i.boundingBox)),tl.applyMatrix4(t.matrixWorld),this.union(tl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zi),Zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Io),el.subVectors(this.max,Io),Cr.subVectors(t.a,Io),Pr.subVectors(t.b,Io),Ir.subVectors(t.c,Io),Zn.subVectors(Pr,Cr),Jn.subVectors(Ir,Pr),Us.subVectors(Cr,Ir);let e=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-Us.z,Us.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,Us.z,0,-Us.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-Us.y,Us.x,0];return!Xh(e,Cr,Pr,Ir,el)||(e=[1,0,0,0,1,0,0,0,1],!Xh(e,Cr,Pr,Ir,el))?!1:(il.crossVectors(Zn,Jn),e=[il.x,il.y,il.z],Xh(e,Cr,Pr,Ir,el))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},En=[new k,new k,new k,new k,new k,new k,new k,new k],Zi=new k,tl=new Wi,Cr=new k,Pr=new k,Ir=new k,Zn=new k,Jn=new k,Us=new k,Io=new k,el=new k,il=new k,ks=new k;function Xh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ks.fromArray(n,r);let a=s.x*Math.abs(ks.x)+s.y*Math.abs(ks.y)+s.z*Math.abs(ks.z),l=t.dot(ks),c=e.dot(ks),h=i.dot(ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ig=new Wi,Lo=new k,Yh=new k,os=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Ig.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);let e=Lo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Lo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(Yh)),this.expandByPoint(Lo.copy(t.center).sub(Yh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},An=new k,$h=new k,nl=new k,jn=new k,Kh=new k,sl=new k,Zh=new k,Cl=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,An)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=An.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(An.copy(this.origin).addScaledVector(this.direction,e),An.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){$h.copy(t).add(e).multiplyScalar(.5),nl.copy(e).sub(t).normalize(),jn.copy(this.origin).sub($h);let r=t.distanceTo(e)*.5,o=-this.direction.dot(nl),a=jn.dot(this.direction),l=-jn.dot(nl),c=jn.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($h).addScaledVector(nl,f),d}intersectSphere(t,e){An.subVectors(t.center,this.origin);let i=An.dot(this.direction),s=An.dot(An)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,An)!==null}intersectTriangle(t,e,i,s,r){Kh.subVectors(e,t),sl.subVectors(i,t),Zh.crossVectors(Kh,sl);let o=this.direction.dot(Zh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;jn.subVectors(this.origin,t);let l=a*this.direction.dot(sl.crossVectors(jn,sl));if(l<0)return null;let c=a*this.direction.dot(Kh.cross(jn));if(c<0||l+c>o)return null;let h=-a*jn.dot(Zh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,x,g)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Lr.setFromMatrixColumn(t,0).length(),r=1/Lr.setFromMatrixColumn(t,1).length(),o=1/Lr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,x=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lg,t,Dg)}lookAt(t,e,i){let s=this.elements;return Ii.subVectors(t,e),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),Qn.crossVectors(i,Ii),Qn.lengthSq()===0&&(Math.abs(i.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),Qn.crossVectors(i,Ii)),Qn.normalize(),rl.crossVectors(Ii,Qn),s[0]=Qn.x,s[4]=rl.x,s[8]=Ii.x,s[1]=Qn.y,s[5]=rl.y,s[9]=Ii.y,s[2]=Qn.z,s[6]=rl.z,s[10]=Ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],_=i[7],y=i[11],S=i[15],A=s[0],T=s[4],C=s[8],b=s[12],M=s[1],P=s[5],L=s[9],U=s[13],H=s[2],X=s[6],O=s[10],J=s[14],z=s[3],Q=s[7],et=s[11],ft=s[15];return r[0]=o*A+a*M+l*H+c*z,r[4]=o*T+a*P+l*X+c*Q,r[8]=o*C+a*L+l*O+c*et,r[12]=o*b+a*U+l*J+c*ft,r[1]=h*A+u*M+f*H+d*z,r[5]=h*T+u*P+f*X+d*Q,r[9]=h*C+u*L+f*O+d*et,r[13]=h*b+u*U+f*J+d*ft,r[2]=p*A+x*M+g*H+m*z,r[6]=p*T+x*P+g*X+m*Q,r[10]=p*C+x*L+g*O+m*et,r[14]=p*b+x*U+g*J+m*ft,r[3]=v*A+_*M+y*H+S*z,r[7]=v*T+_*P+y*X+S*Q,r[11]=v*C+_*L+y*O+S*et,r[15]=v*b+_*U+y*J+S*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+m*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=u*g*c-x*f*c+x*l*d-a*g*d-u*l*m+a*f*m,_=p*f*c-h*g*c-p*l*d+o*g*d+h*l*m-o*f*m,y=h*x*c-p*u*c+p*a*d-o*x*d-h*a*m+o*u*m,S=p*u*l-h*x*l-p*a*f+o*x*f+h*a*g-o*u*g,A=e*v+i*_+s*y+r*S;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return t[0]=v*T,t[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*m-i*f*m)*T,t[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*m+i*l*m)*T,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*T,t[4]=_*T,t[5]=(h*g*r-p*f*r+p*s*d-e*g*d-h*s*m+e*f*m)*T,t[6]=(p*l*r-o*g*r-p*s*c+e*g*c+o*s*m-e*l*m)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*T,t[8]=y*T,t[9]=(p*u*r-h*x*r-p*i*d+e*x*d+h*i*m-e*u*m)*T,t[10]=(o*x*r-p*a*r+p*i*c-e*x*c-o*i*m+e*a*m)*T,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*T,t[12]=S*T,t[13]=(h*x*s-p*u*s+p*i*f-e*x*f-h*i*g+e*u*g)*T,t[14]=(p*a*s-o*x*s-p*i*l+e*x*l+o*i*g-e*a*g)*T,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,x=o*h,g=o*u,m=a*u,v=l*c,_=l*h,y=l*u,S=i.x,A=i.y,T=i.z;return s[0]=(1-(x+m))*S,s[1]=(d+y)*S,s[2]=(p-_)*S,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(f+m))*A,s[6]=(g+v)*A,s[7]=0,s[8]=(p+_)*T,s[9]=(g-v)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Lr.set(s[0],s[1],s[2]).length(),o=Lr.set(s[4],s[5],s[6]).length(),a=Lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ji.copy(this);let c=1/r,h=1/o,u=1/a;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=h,Ji.elements[5]*=h,Ji.elements[6]*=h,Ji.elements[8]*=u,Ji.elements[9]*=u,Ji.elements[10]*=u,e.setFromRotationMatrix(Ji),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Qi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Qi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Oo)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Qi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Qi)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===Oo)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Lr=new k,Ji=new ue,Lg=new k(0,0,0),Dg=new k(1,1,1),Qn=new k,rl=new k,Ii=new k,yd=new ue,_d=new Ae,Di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _d.setFromEuler(this),this.setFromQuaternion(_d,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ug=0,vd=new k,Dr=new Ae,Rn=new ue,ol=new k,Do=new k,kg=new k,Ng=new Ae,bd=new k(1,0,0),Md=new k(0,1,0),Sd=new k(0,0,1),wd={type:"added"},Fg={type:"removed"},Ur={type:"childadded",child:null},Jh={type:"childremoved",child:null},Ye=class n extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Di,i=new Ae,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Ht}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(t,e){return Dr.setFromAxisAngle(t,e),this.quaternion.premultiply(Dr),this}rotateX(t){return this.rotateOnAxis(bd,t)}rotateY(t){return this.rotateOnAxis(Md,t)}rotateZ(t){return this.rotateOnAxis(Sd,t)}translateOnAxis(t,e){return vd.copy(t).applyQuaternion(this.quaternion),this.position.add(vd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bd,t)}translateY(t){return this.translateOnAxis(Md,t)}translateZ(t){return this.translateOnAxis(Sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ol.copy(t):ol.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Do,ol,this.up):Rn.lookAt(ol,Do,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(Rn),this.quaternion.premultiply(Dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wd),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fg),Jh.child=t,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wd),Ur.child=t,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,t,kg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,Ng,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new k(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ji=new k,Cn=new k,jh=new k,Pn=new k,kr=new k,Nr=new k,Td=new k,Qh=new k,tu=new k,eu=new k,iu=new Ie,nu=new Ie,su=new Ie,is=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ji.subVectors(t,e),s.cross(ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ji.subVectors(s,e),Cn.subVectors(i,e),jh.subVectors(t,e);let o=ji.dot(ji),a=ji.dot(Cn),l=ji.dot(jh),c=Cn.dot(Cn),h=Cn.dot(jh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(o,Pn.y),l.addScaledVector(a,Pn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return iu.setScalar(0),nu.setScalar(0),su.setScalar(0),iu.fromBufferAttribute(t,e),nu.fromBufferAttribute(t,i),su.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(iu,r.x),o.addScaledVector(nu,r.y),o.addScaledVector(su,r.z),o}static isFrontFacing(t,e,i,s){return ji.subVectors(i,e),Cn.subVectors(t,e),ji.cross(Cn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),ji.cross(Cn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;kr.subVectors(s,i),Nr.subVectors(r,i),Qh.subVectors(t,i);let l=kr.dot(Qh),c=Nr.dot(Qh);if(l<=0&&c<=0)return e.copy(i);tu.subVectors(t,s);let h=kr.dot(tu),u=Nr.dot(tu);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(kr,o);eu.subVectors(t,r);let d=kr.dot(eu),p=Nr.dot(eu);if(p>=0&&d<=p)return e.copy(r);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Nr,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return Td.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Td,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(i).addScaledVector(kr,o).addScaledVector(Nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},al={h:0,s:0,l:0};function ru(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=Ag(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=ru(o,r,t+1/3),this.g=ru(o,r,t),this.b=ru(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=wp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=Vr(t.r),this.g=Vr(t.g),this.b=Vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return oe.workingToColorSpace(ci.copy(this),t),Math.round(te(ci.r*255,0,255))*65536+Math.round(te(ci.g*255,0,255))*256+Math.round(te(ci.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(ci.copy(this),e);let i=ci.r,s=ci.g,r=ci.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(ci.copy(this),e),t.r=ci.r,t.g=ci.g,t.b=ci.b,t}getStyle(t=Xe){oe.workingToColorSpace(ci.copy(this),t);let e=ci.r,i=ci.g,s=ci.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(al);let i=Hh(ts.h,al.h,e),s=Hh(ts.s,al.s,e),r=Hh(ts.l,al.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new qt;qt.NAMES=wp;var Bg=0,as=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=ca(),this.name="",this.type="Material",this.blending=Os,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=Ml,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bs,this.stencilZFail=Bs,this.stencilZPass=Bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Os&&(i.blending=this.blending),this.side!==Ln&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ml&&(i.blendDst=this.blendDst),this.blendEquation!==ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==du&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_e=class extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new k,ll=new Jt,Og=0,si=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Og++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=pu,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ll.fromBufferAttribute(this,e),ll.applyMatrix3(t),this.setXY(e,ll.x,ll.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Po(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Mi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Po(e,this.array)),e}setX(t,e){return this.normalized&&(e=Mi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Po(e,this.array)),e}setY(t,e){return this.normalized&&(e=Mi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Po(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Mi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Po(e,this.array)),e}setW(t,e){return this.normalized&&(e=Mi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Mi(e,this.array),i=Mi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Mi(e,this.array),i=Mi(i,this.array),s=Mi(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Mi(e,this.array),i=Mi(i,this.array),s=Mi(s,this.array),r=Mi(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pu&&(t.usage=this.usage),t}};var Vo=class extends si{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Go=class extends si{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ri=class extends si{constructor(t,e,i){super(new Float32Array(t),e,i)}},zg=0,Gi=new ue,ou=new Ye,Fr=new k,Li=new Wi,Uo=new Wi,Qe=new k,wi=class n extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zg++}),this.uuid=ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Du(t)?Go:Vo)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,i){return Gi.makeTranslation(t,e,i),this.applyMatrix4(Gi),this}scale(t,e,i){return Gi.makeScale(t,e,i),this.applyMatrix4(Gi),this}lookAt(t){return ou.lookAt(t),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ri(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Li.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Li.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Li.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Li.min,Uo.min),Li.expandByPoint(Qe),Qe.addVectors(Li.max,Uo.max),Li.expandByPoint(Qe)):(Li.expandByPoint(Uo.min),Li.expandByPoint(Uo.max))}Li.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qe.fromBufferAttribute(a,c),l&&(Fr.fromBufferAttribute(t,c),Qe.add(Fr)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new si(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new k,l[C]=new k;let c=new k,h=new k,u=new k,f=new Jt,d=new Jt,p=new Jt,x=new k,g=new k;function m(C,b,M){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,b),p.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(P),a[C].add(x),a[b].add(x),a[M].add(x),l[C].add(g),l[b].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,b=v.length;C<b;++C){let M=v[C],P=M.start,L=M.count;for(let U=P,H=P+L;U<H;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let _=new k,y=new k,S=new k,A=new k;function T(C){S.fromBufferAttribute(s,C),A.copy(S);let b=a[C];_.copy(b),_.sub(S.multiplyScalar(S.dot(b))).normalize(),y.crossVectors(A,b);let P=y.dot(l[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,P)}for(let C=0,b=v.length;C<b;++C){let M=v[C],P=M.start,L=M.count;for(let U=P,H=P+L;U<H;U+=3)T(t.getX(U+0)),T(t.getX(U+1)),T(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new si(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new si(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ed=new ue,Ns=new Cl,cl=new os,Ad=new k,hl=new k,ul=new k,fl=new k,au=new k,dl=new k,Rd=new k,pl=new k,Le=class extends Ye{constructor(t=new wi,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){dl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(au.fromBufferAttribute(u,t),o?dl.addScaledVector(au,h):dl.addScaledVector(au.sub(e),h))}e.add(dl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cl.copy(i.boundingSphere),cl.applyMatrix4(r),Ns.copy(t.ray).recast(t.near),!(cl.containsPoint(Ns.origin)===!1&&(Ns.intersectSphere(cl,Ad)===null||Ns.origin.distanceToSquared(Ad)>(t.far-t.near)**2))&&(Ed.copy(r).invert(),Ns.copy(t.ray).applyMatrix4(Ed),!(i.boundingBox!==null&&Ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ns)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,S=_;y<S;y+=3){let A=a.getX(y),T=a.getX(y+1),C=a.getX(y+2);s=ml(this,m,t,i,c,h,u,A,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=a.getX(g),_=a.getX(g+1),y=a.getX(g+2);s=ml(this,o,t,i,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],v=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,S=_;y<S;y+=3){let A=y,T=y+1,C=y+2;s=ml(this,m,t,i,c,h,u,A,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,y=g+2;s=ml(this,o,t,i,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Hg(n,t,e,i,s,r,o,a){let l;if(t.side===mi?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ln,a),l===null)return null;pl.copy(a),pl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(pl);return c<e.near||c>e.far?null:{distance:c,point:pl.clone(),object:n}}function ml(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,hl),n.getVertexPosition(l,ul),n.getVertexPosition(c,fl);let h=Hg(n,t,e,i,hl,ul,fl,Rd);if(h){let u=new k;is.getBarycoord(Rd,hl,ul,fl,u),s&&(h.uv=is.getInterpolatedAttribute(s,a,l,c,u,new Jt)),r&&(h.uv1=is.getInterpolatedAttribute(r,a,l,c,u,new Jt)),o&&(h.normal=is.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};is.getNormal(hl,ul,fl,f.normal),h.face=f,h.barycoord=u}return h}var ls=class n extends wi{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ri(c,3)),this.setAttribute("normal",new ri(h,3)),this.setAttribute("uv",new ri(u,2));function p(x,g,m,v,_,y,S,A,T,C,b){let M=y/T,P=S/C,L=y/2,U=S/2,H=A/2,X=T+1,O=C+1,J=0,z=0,Q=new k;for(let et=0;et<O;et++){let ft=et*P-U;for(let yt=0;yt<X;yt++){let Xt=yt*M-L;Q[x]=Xt*v,Q[g]=ft*_,Q[m]=H,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[m]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(yt/T),u.push(1-et/C),J+=1}}for(let et=0;et<C;et++)for(let ft=0;ft<T;ft++){let yt=f+ft+X*et,Xt=f+ft+X*(et+1),Kt=f+(ft+1)+X*(et+1),Bt=f+(ft+1)+X*et;l.push(yt,Xt,Bt),l.push(Xt,Kt,Bt),z+=6}a.addGroup(d,z,b),d+=z,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function $s(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function hi(n){let t={};for(let e=0;e<n.length;e++){let i=$s(n[e]);for(let s in i)t[s]=i[s]}return t}function Vg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Uu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var Tp={clone:$s,merge:hi},Gg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gg,this.fragmentShader=Wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=$s(t.uniforms),this.uniformsGroups=Vg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Wo=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},es=new k,Cd=new Jt,Pd=new Jt,ti=class extends Wo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tl*2*Math.atan(Math.tan(zh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,Cd,Pd),e.subVectors(Pd,Cd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Br=-90,Or=1,Pl=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ti(Br,Or,t,e);s.layers=this.layers,this.add(s);let r=new ti(Br,Or,t,e);r.layers=this.layers,this.add(r);let o=new ti(Br,Or,t,e);o.layers=this.layers,this.add(o);let a=new ti(Br,Or,t,e);a.layers=this.layers,this.add(a);let l=new ti(Br,Or,t,e);l.layers=this.layers,this.add(l);let c=new ti(Br,Or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},qo=class extends ke{constructor(t=[],e=Xs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Il=class extends hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new qo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ls(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mi,blending:kn});r.uniforms.tEquirect.value=e;let o=new Le(s,r),a=e.minFilter;return e.minFilter===ps&&(e.minFilter=tn),new Pl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ei=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},qg={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(qg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ei;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Vs=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gs=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ll=class extends ke{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Si,h=Si,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xo=class extends si{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new ue,Id=new ue,gl=[],Ld=new Wi,Xg=new ue,ko=new Le,No=new os,cs=class extends Le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Xg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),Ld.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(Ld)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,zr),No.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(No)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ko.geometry=this.geometry,ko.material=this.material,ko.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(i),t.ray.intersectsSphere(No)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),Id.multiplyMatrices(i,zr),ko.matrixWorld=Id,ko.raycast(t,gl);for(let o=0,a=gl.length;o<a;o++){let l=gl[o];l.instanceId=r,l.object=this,e.push(l)}gl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ll(new Float32Array(s*this.count),s,this.count,rc,sn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},lu=new k,Yg=new k,$g=new Ht,cn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=lu.subVectors(i,e).cross(Yg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(lu),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$g.getNormalMatrix(t),s=this.coplanarPoint(lu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new os,Kg=new Jt(.5,.5),xl=new k,hs=class{constructor(t=new cn,e=new cn,i=new cn,s=new cn,r=new cn,o=new cn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Qi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],_=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,d-h,m-p,S-v).normalize(),s[1].setComponents(c+o,d+h,m+p,S+v).normalize(),s[2].setComponents(c+a,d+u,m+x,S+_).normalize(),s[3].setComponents(c-a,d-u,m-x,S-_).normalize(),i)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,d-f,m-g,S-y).normalize();else if(s[4].setComponents(c-l,d-f,m-g,S-y).normalize(),e===Qi)s[5].setComponents(c+l,d+f,m+g,S+y).normalize();else if(e===Oo)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=Kg.distanceTo(t.center);return Fs.radius=.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(xl.x=s.normal.x>0?t.max.x:t.min.x,xl.y=s.normal.y>0?t.max.y:t.min.y,xl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Yo=class extends ke{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$o=class extends ke{constructor(t,e,i=ms,s,r,o,a=Si,l=Si,c,h=Gr,u=1){if(h!==Gr&&h!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ko=class extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Zo=class n extends wi{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new k,h=new Jt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ri(o,3)),this.setAttribute("normal",new ri(a,3)),this.setAttribute("uv",new ri(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Un=class n extends wi{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*f-o;for(let _=0;_<c;_++){let y=_*u-r;p.push(y,-v,0),x.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<a;v++){let _=v+c*m,y=v+c*(m+1),S=v+1+c*(m+1),A=v+1+c*m;d.push(_,y,A),d.push(y,S,A)}this.setIndex(d),this.setAttribute("position",new ri(p,3)),this.setAttribute("normal",new ri(x,3)),this.setAttribute("uv",new ri(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Jo=class extends as{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pu,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Dl=class extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ul=class extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function yl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Zg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ws=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kl=class extends Ws{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hu,endingEnd:hu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uu:r=t,a=2*e-i;break;case fu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uu:o=t,l=2*i-e;break;case fu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,y=d*g-d*x;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+v*o[c+S]+_*o[l+S]+y*o[u+S];return r}},Nl=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Fl=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ui=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yl(e,this.TimeBufferType),this.values=yl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:yl(t.times,Array),values:yl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Fo:e=this.InterpolantFactoryMethodDiscrete;break;case wl:e=this.InterpolantFactoryMethodLinear;break;case _l:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return _l}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Zg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===_l,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ui.prototype.ValueTypeName="";Ui.prototype.TimeBufferType=Float32Array;Ui.prototype.ValueBufferType=Float32Array;Ui.prototype.DefaultInterpolation=wl;var us=class extends Ui{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Fo;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};Bl.prototype.ValueTypeName="color";var Ol=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};Ol.prototype.ValueTypeName="number";var zl=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ae.slerpFlat(r,0,o,c-a,o,c,l);return r}},jo=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new zl(this.times,this.values,this.getValueSize(),t)}};jo.prototype.ValueTypeName="quaternion";jo.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Ui{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Fo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Ui{constructor(t,e,i,s){super(t,e,i,s)}};Hl.prototype.ValueTypeName="vector";var vl={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Vl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ep=new Vl,$r=class{constructor(t){this.manager=t!==void 0?t:Ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};$r.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=new WeakMap,Gl=class extends $r{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=vl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Hr.get(o);u===void 0&&(u=[],Hr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Wr("img");function l(){h(),e&&e(this);let u=Hr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Hr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),vl.remove(`image:${t}`);let f=Hr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onError&&p.onError(u)}Hr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vl.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Qo=class extends $r{constructor(t){super(t)}load(t,e,i,s){let r=new ke,o=new Gl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},ta=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ea=class extends ta{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},cu=new ue,Dd=new k,Ud=new k,mu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=nn,this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hs,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Dd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dd),Ud.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ud),e.updateMatrixWorld(),cu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cu,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(cu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ia=class extends Wo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gu=class extends mu{constructor(){super(new ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends ta{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new gu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wl=class extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var ku="\\[\\]\\.:\\/",Jg=new RegExp("["+ku+"]","g"),Nu="[^"+ku+"]",jg="[^"+ku.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",Nu),t0=/(WCOD+)?/.source.replace("WCOD",jg),e0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nu),i0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nu),n0=new RegExp("^"+Qg+t0+e0+i0+"$"),s0=["material","materials","bones","map"],xu=class{constructor(t,e,i){let s=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jg,"")}static parseTrackName(t){let e=n0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);s0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=xu;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sb=new Float32Array(1);function Fu(n,t,e,i){let s=r0(i);switch(e){case Au:return n*t;case rc:return n*t/s.components*s.byteLength;case oc:return n*t/s.components*s.byteLength;case Cu:return n*t*2/s.components*s.byteLength;case ac:return n*t*2/s.components*s.byteLength;case Ru:return n*t*3/s.components*s.byteLength;case qi:return n*t*4/s.components*s.byteLength;case lc:return n*t*4/s.components*s.byteLength;case ra:case oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case aa:case la:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hc:case fc:return Math.max(n,16)*Math.max(t,8)/4;case cc:case uc:return Math.max(n,8)*Math.max(t,8)/2;case dc:case pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case _c:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case bc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Pc:case Ic:case Lc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Dc:case Uc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case kc:case Nc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function r0(n){switch(n){case nn:case Su:return{byteLength:1,components:1};case Kr:case wu:case Zr:return{byteLength:2,components:1};case nc:case sc:return{byteLength:2,components:4};case ms:case ic:case sn:return{byteLength:4,components:1};case Tu:case Eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Zp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function a0(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,I0=`#define PI 3.141592653589793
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
} // validated`,L0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,U0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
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
#endif`,tx=`#ifdef USE_ENVMAP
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
#endif`,ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rx=`PhysicalMaterial material;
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
#endif`,ox=`struct PhysicalMaterial {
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
}`,ax=`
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
#endif`,lx=`#if defined( RE_IndirectDiffuse )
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xx=`#if defined( USE_POINTS_UV )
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
#endif`,yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sx=`#ifdef USE_MORPHTARGETS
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
#endif`,wx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Px=`#ifdef USE_NORMALMAP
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
#endif`,Ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ux=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xx=`float getShadowMask() {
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
}`,Yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Jx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,a1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`#include <common>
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
}`,p1=`#if DEPTH_PACKING == 3200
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
}`,m1=`#define DISTANCE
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
}`,g1=`#define DISTANCE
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_1=`uniform float scale;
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
}`,v1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,M1=`uniform vec3 diffuse;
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
}`,S1=`#define LAMBERT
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
}`,w1=`#define LAMBERT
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
}`,T1=`#define MATCAP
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
}`,E1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,R1=`#define NORMAL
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
}`,C1=`#define PHONG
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
}`,P1=`#define PHONG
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
}`,I1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,D1=`#define TOON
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
}`,U1=`#define TOON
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
}`,k1=`uniform float size;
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
}`,N1=`uniform vec3 diffuse;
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
}`,F1=`#include <common>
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
}`,B1=`uniform vec3 color;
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
}`,O1=`uniform float rotation;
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
}`,z1=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:l0,alphahash_pars_fragment:c0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:f0,alphatest_pars_fragment:d0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:x0,begin_vertex:y0,beginnormal_vertex:_0,bsdfs:v0,iridescence_fragment:b0,bumpmap_pars_fragment:M0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:w0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:E0,color_fragment:A0,color_pars_fragment:R0,color_pars_vertex:C0,color_vertex:P0,common:I0,cube_uv_reflection_fragment:L0,defaultnormal_vertex:D0,displacementmap_pars_vertex:U0,displacementmap_vertex:k0,emissivemap_fragment:N0,emissivemap_pars_fragment:F0,colorspace_fragment:B0,colorspace_pars_fragment:O0,envmap_fragment:z0,envmap_common_pars_fragment:H0,envmap_pars_fragment:V0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:tx,envmap_vertex:W0,fog_vertex:q0,fog_pars_vertex:X0,fog_fragment:Y0,fog_pars_fragment:$0,gradientmap_pars_fragment:K0,lightmap_pars_fragment:Z0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:j0,lights_pars_begin:Q0,lights_toon_fragment:ex,lights_toon_pars_fragment:ix,lights_phong_fragment:nx,lights_phong_pars_fragment:sx,lights_physical_fragment:rx,lights_physical_pars_fragment:ox,lights_fragment_begin:ax,lights_fragment_maps:lx,lights_fragment_end:cx,logdepthbuf_fragment:hx,logdepthbuf_pars_fragment:ux,logdepthbuf_pars_vertex:fx,logdepthbuf_vertex:dx,map_fragment:px,map_pars_fragment:mx,map_particle_fragment:gx,map_particle_pars_fragment:xx,metalnessmap_fragment:yx,metalnessmap_pars_fragment:_x,morphinstance_vertex:vx,morphcolor_vertex:bx,morphnormal_vertex:Mx,morphtarget_pars_vertex:Sx,morphtarget_vertex:wx,normal_fragment_begin:Tx,normal_fragment_maps:Ex,normal_pars_fragment:Ax,normal_pars_vertex:Rx,normal_vertex:Cx,normalmap_pars_fragment:Px,clearcoat_normal_fragment_begin:Ix,clearcoat_normal_fragment_maps:Lx,clearcoat_pars_fragment:Dx,iridescence_pars_fragment:Ux,opaque_fragment:kx,packing:Nx,premultiplied_alpha_fragment:Fx,project_vertex:Bx,dithering_fragment:Ox,dithering_pars_fragment:zx,roughnessmap_fragment:Hx,roughnessmap_pars_fragment:Vx,shadowmap_pars_fragment:Gx,shadowmap_pars_vertex:Wx,shadowmap_vertex:qx,shadowmask_pars_fragment:Xx,skinbase_vertex:Yx,skinning_pars_vertex:$x,skinning_vertex:Kx,skinnormal_vertex:Zx,specularmap_fragment:Jx,specularmap_pars_fragment:jx,tonemapping_fragment:Qx,tonemapping_pars_fragment:t1,transmission_fragment:e1,transmission_pars_fragment:i1,uv_pars_fragment:n1,uv_pars_vertex:s1,uv_vertex:r1,worldpos_vertex:o1,background_vert:a1,background_frag:l1,backgroundCube_vert:c1,backgroundCube_frag:h1,cube_vert:u1,cube_frag:f1,depth_vert:d1,depth_frag:p1,distanceRGBA_vert:m1,distanceRGBA_frag:g1,equirect_vert:x1,equirect_frag:y1,linedashed_vert:_1,linedashed_frag:v1,meshbasic_vert:b1,meshbasic_frag:M1,meshlambert_vert:S1,meshlambert_frag:w1,meshmatcap_vert:T1,meshmatcap_frag:E1,meshnormal_vert:A1,meshnormal_frag:R1,meshphong_vert:C1,meshphong_frag:P1,meshphysical_vert:I1,meshphysical_frag:L1,meshtoon_vert:D1,meshtoon_frag:U1,points_vert:k1,points_frag:N1,shadow_vert:F1,shadow_frag:B1,sprite_vert:O1,sprite_frag:z1},dt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},fn={basic:{uniforms:hi([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:hi([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new qt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:hi([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:hi([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:hi([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new qt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:hi([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:hi([dt.points,dt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:hi([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:hi([dt.common,dt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:hi([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:hi([dt.sprite,dt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:hi([dt.common,dt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:hi([dt.lights,dt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};fn.physical={uniforms:hi([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Bc={r:0,b:0,g:0},Ks=new Di,H1=new ue;function V1(n,t,e,i,s,r,o){let a=new qt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,S=p(_);S===null?m(a,l):S&&S.isColor&&(m(S,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,y){let S=p(y);S&&(S.isCubeTexture||S.mapping===na)?(h===void 0&&(h=new Le(new ls(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:$s(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ks.copy(y.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(H1.makeRotationFromEuler(Ks)),h.material.toneMapped=oe.getTransfer(S.colorSpace)!==de,(u!==S||f!==S.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Le(new Un(2,2),new en({name:"BackgroundMaterial",uniforms:$s(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=oe.getTransfer(S.colorSpace)!==de,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,y){_.getRGB(Bc,Uu(n)),i.buffers.color.setClear(Bc.r,Bc.g,Bc.b,y,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(a,l)},render:x,addToRenderList:g,dispose:v}}function G1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(M,P,L,U,H){let X=!1,O=u(U,L,P);r!==O&&(r=O,c(r.object)),X=d(M,U,L,H),X&&p(M,U,L,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(M,P,L,U),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,P,L){let U=L.wireframe===!0,H=i[M.id];H===void 0&&(H={},i[M.id]=H);let X=H[P.id];X===void 0&&(X={},H[P.id]=X);let O=X[U];return O===void 0&&(O=f(l()),X[U]=O),O}function f(M){let P=[],L=[],U=[];for(let H=0;H<e;H++)P[H]=0,L[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:U,object:M,attributes:{},index:null}}function d(M,P,L,U){let H=r.attributes,X=P.attributes,O=0,J=L.getAttributes();for(let z in J)if(J[z].location>=0){let et=H[z],ft=X[z];if(ft===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor)),et===void 0||et.attribute!==ft||ft&&et.data!==ft.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function p(M,P,L,U){let H={},X=P.attributes,O=0,J=L.getAttributes();for(let z in J)if(J[z].location>=0){let et=X[z];et===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(et=M.instanceColor));let ft={};ft.attribute=et,et&&et.data&&(ft.data=et.data),H[z]=ft,O++}r.attributes=H,r.attributesNum=O,r.index=U}function x(){let M=r.newAttributes;for(let P=0,L=M.length;P<L;P++)M[P]=0}function g(M){m(M,0)}function m(M,P){let L=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;L[M]=1,U[M]===0&&(n.enableVertexAttribArray(M),U[M]=1),H[M]!==P&&(n.vertexAttribDivisor(M,P),H[M]=P)}function v(){let M=r.newAttributes,P=r.enabledAttributes;for(let L=0,U=P.length;L<U;L++)P[L]!==M[L]&&(n.disableVertexAttribArray(L),P[L]=0)}function _(M,P,L,U,H,X,O){O===!0?n.vertexAttribIPointer(M,P,L,H,X):n.vertexAttribPointer(M,P,L,U,H,X)}function y(M,P,L,U){x();let H=U.attributes,X=L.getAttributes(),O=P.defaultAttributeValues;for(let J in X){let z=X[J];if(z.location>=0){let Q=H[J];if(Q===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){let et=Q.normalized,ft=Q.itemSize,yt=t.get(Q);if(yt===void 0)continue;let Xt=yt.buffer,Kt=yt.type,Bt=yt.bytesPerElement,$=Kt===n.INT||Kt===n.UNSIGNED_INT||Q.gpuType===ic;if(Q.isInterleavedBufferAttribute){let q=Q.data,nt=q.stride,Et=Q.offset;if(q.isInstancedInterleavedBuffer){for(let gt=0;gt<z.locationSize;gt++)m(z.location+gt,q.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let gt=0;gt<z.locationSize;gt++)g(z.location+gt);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let gt=0;gt<z.locationSize;gt++)_(z.location+gt,ft/z.locationSize,Kt,et,nt*Bt,(Et+ft/z.locationSize*gt)*Bt,$)}else{if(Q.isInstancedBufferAttribute){for(let q=0;q<z.locationSize;q++)m(z.location+q,Q.meshPerAttribute);M.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let q=0;q<z.locationSize;q++)g(z.location+q);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let q=0;q<z.locationSize;q++)_(z.location+q,ft/z.locationSize,Kt,et,ft*Bt,ft/z.locationSize*q*Bt,$)}}else if(O!==void 0){let et=O[J];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(z.location,et);break;case 3:n.vertexAttrib3fv(z.location,et);break;case 4:n.vertexAttrib4fv(z.location,et);break;default:n.vertexAttrib1fv(z.location,et)}}}}v()}function S(){C();for(let M in i){let P=i[M];for(let L in P){let U=P[L];for(let H in U)h(U[H].object),delete U[H];delete P[L]}delete i[M]}}function A(M){if(i[M.id]===void 0)return;let P=i[M.id];for(let L in P){let U=P[L];for(let H in U)h(U[H].object),delete U[H];delete P[L]}delete i[M.id]}function T(M){for(let P in i){let L=i[P];if(L[M.id]===void 0)continue;let U=L[M.id];for(let H in U)h(U[H].object),delete U[H];delete L[M.id]}}function C(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:S,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function W1(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)o(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x]*f[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function q1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==qi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===Zr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==nn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==sn&&!C)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:S,maxSamples:A}}function X1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new cn,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,_=v*4,y=m.clippingState||null;l.value=y,y=h(p,f,_,d);for(let S=0;S!==_;++S)y[S]=e[S];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Y1(n){let t=new WeakMap;function e(o,a){return a===Ql?o.mapping=Xs:a===tc&&(o.mapping=Ys),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ql||a===tc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Il(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var to=4,Ap=[.125,.215,.35,.446,.526,.582],js=20,Bu=new ia,Rp=new qt,Ou=null,zu=0,Hu=0,Vu=!1,Js=(1+Math.sqrt(5))/2,Qr=1/Js,Cp=[new k(-Js,Qr,0),new k(Js,Qr,0),new k(-Qr,0,Js),new k(Qr,0,Js),new k(0,Js,-Qr),new k(0,Js,Qr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],$1=new k,Hc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=$1}=r;Ou=this._renderer.getRenderTarget(),zu=this._renderer.getActiveCubeFace(),Hu=this._renderer.getActiveMipmapLevel(),Vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ip(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ou,zu,Hu),this._renderer.xr.enabled=Vu,t.scissorTest=!1,Oc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xs||t.mapping===Ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ou=this._renderer.getRenderTarget(),zu=this._renderer.getActiveCubeFace(),Hu=this._renderer.getActiveMipmapLevel(),Vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:Zr,format:qi,colorSpace:Hs,depthBuffer:!1},s=Pp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K1(r)),this._blurMaterial=Z1(r,t,e)}return s}_compileMaterial(t){let e=new Le(this._lodPlanes[0],t);this._renderer.compile(e,Bu)}_sceneToCubeUV(t,e,i,s,r){let l=new ti(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Rp),u.toneMapping=Nn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new _e({name:"PMREM.Background",side:mi,depthWrite:!1,depthTest:!1}),g=new Le(new ls,x),m=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(Rp),m=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let S=this._cubeSize;Oc(s,y*S,_>2?S:0,S,S),u.setRenderTarget(s),m&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Xs||t.mapping===Ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ip());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Oc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Bu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cp[(s-r-1)%Cp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Le(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*js-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):js;g>js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${js}`);let m=[],v=0;for(let T=0;T<js;++T){let C=T/x,b=Math.exp(-C*C/2);m.push(b),T===0?v+=b:T<g&&(v+=2*b)}for(let T=0;T<m.length;T++)m[T]=m[T]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-i;let y=this._sizeLods[s],S=3*y*(s>_-to?s-_+to:0),A=4*(this._cubeSize-y);Oc(e,S,A,3*y,2*y),l.setRenderTarget(e),l.render(u,Bu)}};function K1(n){let t=[],e=[],i=[],s=n,r=n-to+1+Ap.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-to?l=Ap[o-n+to-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*d),_=new Float32Array(g*p*d),y=new Float32Array(m*p*d);for(let A=0;A<d;A++){let T=A%3*2/3-1,C=A>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];v.set(b,x*p*A),_.set(f,g*p*A);let M=[A,A,A,A,A,A];y.set(M,m*p*A)}let S=new wi;S.setAttribute("position",new si(v,x)),S.setAttribute("uv",new si(_,g)),S.setAttribute("faceIndex",new si(y,m)),t.push(S),s>to&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Pp(n,t,e){let i=new hn(n,t,e);return i.texture.mapping=na,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Oc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Z1(n,t,e){let i=new Float32Array(js),s=new k(0,1,0);return new en({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ju(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Ip(){return new en({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ju(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Lp(){return new en({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ju(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function ju(){return`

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
	`}function J1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Ql||l===tc,h=l===Xs||l===Ys;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Hc(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Hc(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function j1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&qr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Q1(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,y=v.length;_<y;_+=3){let S=v[_+0],A=v[_+1],T=v[_+2];f.push(S,A,A,T,T,S)}}else if(p!==void 0){let v=p.array;x=p.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let S=_+0,A=_+1,T=_+2;f.push(S,A,A,T,T,S)}}else return;let g=new(Du(f)?Go:Vo)(f,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function ty(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),e.update(d,i,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,i,1)}function u(f,d,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)c(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=d[v]*x[v];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ey(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function iy(n,t,e){let i=new WeakMap,s=new Ie;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*S*4*u),T=new zo(A,y,S,u);T.type=sn,T.needsUpdate=!0;let C=_*4;for(let M=0;M<u;M++){let P=g[M],L=m[M],U=v[M],H=y*S*4*M;for(let X=0;X<P.count;X++){let O=X*C;d===!0&&(s.fromBufferAttribute(P,X),A[H+O+0]=s.x,A[H+O+1]=s.y,A[H+O+2]=s.z,A[H+O+3]=0),p===!0&&(s.fromBufferAttribute(L,X),A[H+O+4]=s.x,A[H+O+5]=s.y,A[H+O+6]=s.z,A[H+O+7]=0),x===!0&&(s.fromBufferAttribute(U,X),A[H+O+8]=s.x,A[H+O+9]=s.y,A[H+O+10]=s.z,A[H+O+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new Jt(y,S)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function ny(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Jp=new ke,Dp=new $o(1,1),jp=new zo,Qp=new Rl,tm=new qo,Up=[],kp=[],Np=new Float32Array(16),Fp=new Float32Array(9),Bp=new Float32Array(4);function io(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Up[s];if(r===void 0&&(r=new Float32Array(s),Up[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function $e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Gc(n,t){let e=kp[t];e===void 0&&(e=new Int32Array(t),kp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function sy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function ly(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,i))return;Bp.set(i),n.uniformMatrix2fv(this.addr,!1,Bp),Ke(e,i)}}function cy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,i))return;Fp.set(i),n.uniformMatrix3fv(this.addr,!1,Fp),Ke(e,i)}}function hy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,i))return;Np.set(i),n.uniformMatrix4fv(this.addr,!1,Np),Ke(e,i)}}function uy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function fy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function dy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function py(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function my(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function gy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function xy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function yy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function _y(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Dp.compareFunction=Iu,r=Dp):r=Jp,e.setTexture2D(t||r,s)}function vy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qp,s)}function by(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||tm,s)}function My(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||jp,s)}function Sy(n){switch(n){case 5126:return sy;case 35664:return ry;case 35665:return oy;case 35666:return ay;case 35674:return ly;case 35675:return cy;case 35676:return hy;case 5124:case 35670:return uy;case 35667:case 35671:return fy;case 35668:case 35672:return dy;case 35669:case 35673:return py;case 5125:return my;case 36294:return gy;case 36295:return xy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return My}}function wy(n,t){n.uniform1fv(this.addr,t)}function Ty(n,t){let e=io(t,this.size,2);n.uniform2fv(this.addr,e)}function Ey(n,t){let e=io(t,this.size,3);n.uniform3fv(this.addr,e)}function Ay(n,t){let e=io(t,this.size,4);n.uniform4fv(this.addr,e)}function Ry(n,t){let e=io(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Cy(n,t){let e=io(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Py(n,t){let e=io(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Iy(n,t){n.uniform1iv(this.addr,t)}function Ly(n,t){n.uniform2iv(this.addr,t)}function Dy(n,t){n.uniform3iv(this.addr,t)}function Uy(n,t){n.uniform4iv(this.addr,t)}function ky(n,t){n.uniform1uiv(this.addr,t)}function Ny(n,t){n.uniform2uiv(this.addr,t)}function Fy(n,t){n.uniform3uiv(this.addr,t)}function By(n,t){n.uniform4uiv(this.addr,t)}function Oy(n,t,e){let i=this.cache,s=t.length,r=Gc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Jp,r[o])}function zy(n,t,e){let i=this.cache,s=t.length,r=Gc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qp,r[o])}function Hy(n,t,e){let i=this.cache,s=t.length,r=Gc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||tm,r[o])}function Vy(n,t,e){let i=this.cache,s=t.length,r=Gc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||jp,r[o])}function Gy(n){switch(n){case 5126:return wy;case 35664:return Ty;case 35665:return Ey;case 35666:return Ay;case 35674:return Ry;case 35675:return Cy;case 35676:return Py;case 5124:case 35670:return Iy;case 35667:case 35671:return Ly;case 35668:case 35672:return Dy;case 35669:case 35673:return Uy;case 5125:return ky;case 36294:return Ny;case 36295:return Fy;case 36296:return By;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Vy}}var Wu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Sy(e.type)}},qu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gy(e.type)}},Xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function Op(n,t){n.seq.push(t),n.map[t.id]=t}function Wy(n,t,e){let i=n.name,s=i.length;for(Gu.lastIndex=0;;){let r=Gu.exec(i),o=Gu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Op(e,c===void 0?new Wu(a,n,t):new qu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Xu(a),Op(e,u)),e=u}}}var eo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Wy(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function zp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var qy=37297,Xy=0;function Yy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Hp=new Ht;function $y(n){oe._getMatrix(Hp,oe.workingColorSpace,n);let t=`mat3( ${Hp.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case Bo:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Vp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Yy(n.getShaderSource(t),a)}else return r}function Ky(n,t){let e=$y(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Zy(n,t){let e;switch(t){case sp:e="Linear";break;case rp:e="Reinhard";break;case op:e="Cineon";break;case ap:e="ACESFilmic";break;case cp:e="AgX";break;case hp:e="Neutral";break;case lp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zc=new k;function Jy(){oe.getLuminanceCoefficients(zc);let n=zc.x.toFixed(4),t=zc.y.toFixed(4),e=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function Qy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function t_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ha(n){return n!==""}function Gp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(n){return n.replace(e_,n_)}var i_=new Map;function n_(n,t){let e=$t[t];if(e===void 0){let i=i_.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Yu(e)}var s_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qp(n){return n.replace(s_,r_)}function r_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function o_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_u?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Fd?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===un&&(t="SHADOWMAP_TYPE_VSM"),t}function a_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xs:case Ys:t="ENVMAP_TYPE_CUBE";break;case na:t="ENVMAP_TYPE_CUBE_UV";break}return t}function l_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ys&&(t="ENVMAP_MODE_REFRACTION"),t}function c_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case jl:t="ENVMAP_BLENDING_MULTIPLY";break;case ip:t="ENVMAP_BLENDING_MIX";break;case np:t="ENVMAP_BLENDING_ADD";break}return t}function h_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function u_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=o_(e),c=a_(e),h=l_(e),u=c_(e),f=h_(e),d=jy(e),p=Qy(r),x=s.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ha).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ha).join(`
`),m.length>0&&(m+=`
`)):(g=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),m=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?$t.tonemapping_pars_fragment:"",e.toneMapping!==Nn?Zy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Ky("linearToOutputTexel",e.outputColorSpace),Jy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),o=Yu(o),o=Gp(o,e),o=Wp(o,e),a=Yu(a),a=Gp(a,e),a=Wp(a,e),o=qp(o),a=qp(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Lu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+g+o,y=v+m+a,S=zp(s,s.VERTEX_SHADER,_),A=zp(s,s.FRAGMENT_SHADER,y);s.attachShader(x,S),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(P){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(S)||"",H=s.getShaderInfoLog(A)||"",X=L.trim(),O=U.trim(),J=H.trim(),z=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,S,A);else{let et=Vp(s,S,"vertex"),ft=Vp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+et+`
`+ft)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(O===""||J==="")&&(Q=!1);Q&&(P.diagnostics={runnable:z,programLog:X,vertexShader:{log:O,prefix:g},fragmentShader:{log:J,prefix:m}})}s.deleteShader(S),s.deleteShader(A),C=new eo(s,x),b=t_(s,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,qy)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Xy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=A,this}var f_=0,$u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ku(t),e.set(t,i)),i}},Ku=class{constructor(t){this.id=f_++,this.code=t,this.usedTimes=0}};function d_(n,t,e,i,s,r,o){let a=new Ho,l=new $u,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,P,L,U){let H=L.fog,X=U.geometry,O=b.isMeshStandardMaterial?L.environment:null,J=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),z=J&&J.mapping===na?J.image.height:null,Q=p[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let et=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ft=et!==void 0?et.length:0,yt=0;X.morphAttributes.position!==void 0&&(yt=1),X.morphAttributes.normal!==void 0&&(yt=2),X.morphAttributes.color!==void 0&&(yt=3);let Xt,Kt,Bt,$;if(Q){let he=fn[Q];Xt=he.vertexShader,Kt=he.fragmentShader}else Xt=b.vertexShader,Kt=b.fragmentShader,l.update(b),Bt=l.getVertexShaderID(b),$=l.getFragmentShaderID(b);let q=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),Et=U.isInstancedMesh===!0,gt=U.isBatchedMesh===!0,Ot=!!b.map,be=!!b.matcap,I=!!J,se=!!b.aoMap,kt=!!b.lightMap,It=!!b.bumpMap,St=!!b.normalMap,le=!!b.displacementMap,vt=!!b.emissiveMap,Vt=!!b.metalnessMap,me=!!b.roughnessMap,re=b.anisotropy>0,R=b.clearcoat>0,w=b.dispersion>0,B=b.iridescence>0,K=b.sheen>0,Z=b.transmission>0,V=re&&!!b.anisotropyMap,xt=R&&!!b.clearcoatMap,tt=R&&!!b.clearcoatNormalMap,ht=R&&!!b.clearcoatRoughnessMap,_t=B&&!!b.iridescenceMap,it=B&&!!b.iridescenceThicknessMap,lt=K&&!!b.sheenColorMap,bt=K&&!!b.sheenRoughnessMap,mt=!!b.specularMap,ct=!!b.specularColorMap,Gt=!!b.specularIntensityMap,D=Z&&!!b.transmissionMap,at=Z&&!!b.thicknessMap,ut=!!b.gradientMap,Tt=!!b.alphaMap,st=b.alphaTest>0,j=!!b.alphaHash,Ct=!!b.extensions,Wt=Nn;b.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Wt=n.toneMapping);let Me={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:Xt,fragmentShader:Kt,defines:b.defines,customVertexShaderID:Bt,customFragmentShaderID:$,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:gt,batchingColor:gt&&U._colorsTexture!==null,instancing:Et,instancingColor:Et&&U.instanceColor!==null,instancingMorph:Et&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Hs,alphaToCoverage:!!b.alphaToCoverage,map:Ot,matcap:be,envMap:I,envMapMode:I&&J.mapping,envMapCubeUVHeight:z,aoMap:se,lightMap:kt,bumpMap:It,normalMap:St,displacementMap:f&&le,emissiveMap:vt,normalMapObjectSpace:St&&b.normalMapType===pp,normalMapTangentSpace:St&&b.normalMapType===Pu,metalnessMap:Vt,roughnessMap:me,anisotropy:re,anisotropyMap:V,clearcoat:R,clearcoatMap:xt,clearcoatNormalMap:tt,clearcoatRoughnessMap:ht,dispersion:w,iridescence:B,iridescenceMap:_t,iridescenceThicknessMap:it,sheen:K,sheenColorMap:lt,sheenRoughnessMap:bt,specularMap:mt,specularColorMap:ct,specularIntensityMap:Gt,transmission:Z,transmissionMap:D,thicknessMap:at,gradientMap:ut,opaque:b.transparent===!1&&b.blending===Os&&b.alphaToCoverage===!1,alphaMap:Tt,alphaTest:st,alphaHash:j,combine:b.combine,mapUv:Ot&&x(b.map.channel),aoMapUv:se&&x(b.aoMap.channel),lightMapUv:kt&&x(b.lightMap.channel),bumpMapUv:It&&x(b.bumpMap.channel),normalMapUv:St&&x(b.normalMap.channel),displacementMapUv:le&&x(b.displacementMap.channel),emissiveMapUv:vt&&x(b.emissiveMap.channel),metalnessMapUv:Vt&&x(b.metalnessMap.channel),roughnessMapUv:me&&x(b.roughnessMap.channel),anisotropyMapUv:V&&x(b.anisotropyMap.channel),clearcoatMapUv:xt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:tt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:bt&&x(b.sheenRoughnessMap.channel),specularMapUv:mt&&x(b.specularMap.channel),specularColorMapUv:ct&&x(b.specularColorMap.channel),specularIntensityMapUv:Gt&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:at&&x(b.thicknessMap.channel),alphaMapUv:Tt&&x(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(St||re),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!X.attributes.uv&&(Ot||Tt),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:U.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:yt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Ot&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===de,decodeVideoTextureEmissive:vt&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===de,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pe,flipSided:b.side===mi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ct&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&b.extensions.multiDraw===!0||gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function m(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)M.push(P),M.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(v(M,b),_(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=p[b.type],P;if(M){let L=fn[M];P=Tp.clone(L.uniforms)}else P=b.uniforms;return P}function S(b,M){let P;for(let L=0,U=h.length;L<U;L++){let H=h[L];if(H.cacheKey===M){P=H,++P.usedTimes;break}}return P===void 0&&(P=new u_(n,M,b,r),h.push(P)),P}function A(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:S,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:C}}function p_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function m_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Yp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function $p(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,p,x,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||m_),i.length>1&&i.sort(f||Yp),s.length>1&&s.sort(f||Yp)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function g_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new $p,n.set(i,[o])):s>=r.length?(o=new $p,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function x_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new qt};break;case"SpotLight":e={position:new k,direction:new k,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function y_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var __=0;function v_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function b_(n){let t=new x_,e=y_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new ue,o=new ue;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,v=0,_=0,y=0,S=0,A=0,T=0;c.sort(v_);for(let b=0,M=c.length;b<M;b++){let P=c[b],L=P.color,U=P.intensity,H=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=L.r*U,u+=L.g*U,f+=L.b*U;else if(P.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(P.sh.coefficients[O],U);T++}else if(P.isDirectionalLight){let O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,z=e.get(P);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=P.shadow.matrix,v++}i.directional[d]=O,d++}else if(P.isSpotLight){let O=t.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(L).multiplyScalar(U),O.distance=H,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,i.spot[x]=O;let J=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,J.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[x]=J.matrix,P.castShadow){let z=e.get(P);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=X,y++}x++}else if(P.isRectAreaLight){let O=t.get(P);O.color.copy(L).multiplyScalar(U),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=O,g++}else if(P.isPointLight){let O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let J=P.shadow,z=e.get(P);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,z.shadowCameraNear=J.camera.near,z.shadowCameraFar=J.camera.far,i.pointShadow[p]=z,i.pointShadowMap[p]=X,i.pointShadowMatrix[p]=P.shadow.matrix,_++}i.point[p]=O,p++}else if(P.isHemisphereLight){let O=t.get(P);O.skyColor.copy(P.color).multiplyScalar(U),O.groundColor.copy(P.groundColor).multiplyScalar(U),i.hemi[m]=O,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==S||C.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,C.directionalLength=d,C.pointLength=p,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=S,C.numLightProbes=T,i.version=__++)}function l(c,h){let u=0,f=0,d=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let _=c[m];if(_.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(_.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Kp(n){let t=new b_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function M_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Kp(n),t.set(s,[a])):r>=o.length?(a=new Kp(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var S_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,w_=`uniform sampler2D shadow_pass;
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
}`;function T_(n,t,e){let i=new hs,s=new Jt,r=new Jt,o=new Ie,a=new Dl({depthPacking:dp}),l=new Ul,c={},h=e.maxTextureSize,u={[Ln]:mi,[mi]:Ln,[pe]:pe},f=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:S_,fragmentShader:w_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new wi;p.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Le(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_u;let m=this.type;this.render=function(A,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),L=n.state;L.setBlending(kn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=m!==un&&this.type===un,H=m===un&&this.type!==un;for(let X=0,O=A.length;X<O;X++){let J=A[X],z=J.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();if(s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y)),z.map===null||U===!0||H===!0){let ft=this.type!==un?{minFilter:Si,magFilter:Si}:{};z.map!==null&&z.map.dispose(),z.map=new hn(s.x,s.y,ft),z.map.texture.name=J.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let et=z.getViewportCount();for(let ft=0;ft<et;ft++){let yt=z.getViewport(ft);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),L.viewport(o),z.updateMatrices(J,ft),i=z.getFrustum(),y(T,C,z.camera,J,this.type)}z.isPointLightShadow!==!0&&this.type===un&&v(z,C),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(b,M,P)};function v(A,T){let C=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new hn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,C,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,C,d,x,null)}function _(A,T,C,b){let M=null,P=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)M=P;else if(M=C.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let L=M.uuid,U=T.uuid,H=c[L];H===void 0&&(H={},c[L]=H);let X=H[U];X===void 0&&(X=M.clone(),H[U]=X,T.addEventListener("dispose",S)),M=X}if(M.visible=T.visible,M.wireframe=T.wireframe,b===un?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let L=n.properties.get(M);L.light=C}return M}function y(A,T,C,b,M){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===un)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let U=t.update(A),H=A.material;if(Array.isArray(H)){let X=U.groups;for(let O=0,J=X.length;O<J;O++){let z=X[O],Q=H[z.materialIndex];if(Q&&Q.visible){let et=_(A,Q,b,M);A.onBeforeShadow(n,A,T,C,U,et,z),n.renderBufferDirect(C,null,U,et,A,z),A.onAfterShadow(n,A,T,C,U,et,z)}}}else if(H.visible){let X=_(A,H,b,M);A.onBeforeShadow(n,A,T,C,U,X,null),n.renderBufferDirect(C,null,U,X,A,null),A.onAfterShadow(n,A,T,C,U,X,null)}}let L=A.children;for(let U=0,H=L.length;U<H;U++)y(L[U],T,C,b,M)}function S(A){A.target.removeEventListener("dispose",S);for(let C in c){let b=c[C],M=A.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var E_={[ql]:Xl,[Yl]:Zl,[$l]:Jl,[zs]:Kl,[Xl]:ql,[Zl]:Yl,[Jl]:$l,[Kl]:zs};function A_(n,t){function e(){let D=!1,at=new Ie,ut=null,Tt=new Ie(0,0,0,0);return{setMask:function(st){ut!==st&&!D&&(n.colorMask(st,st,st,st),ut=st)},setLocked:function(st){D=st},setClear:function(st,j,Ct,Wt,Me){Me===!0&&(st*=Wt,j*=Wt,Ct*=Wt),at.set(st,j,Ct,Wt),Tt.equals(at)===!1&&(n.clearColor(st,j,Ct,Wt),Tt.copy(at))},reset:function(){D=!1,ut=null,Tt.set(-1,0,0,0)}}}function i(){let D=!1,at=!1,ut=null,Tt=null,st=null;return{setReversed:function(j){if(at!==j){let Ct=t.get("EXT_clip_control");j?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),at=j;let Wt=st;st=null,this.setClear(Wt)}},getReversed:function(){return at},setTest:function(j){j?q(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(j){ut!==j&&!D&&(n.depthMask(j),ut=j)},setFunc:function(j){if(at&&(j=E_[j]),Tt!==j){switch(j){case ql:n.depthFunc(n.NEVER);break;case Xl:n.depthFunc(n.ALWAYS);break;case Yl:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case $l:n.depthFunc(n.EQUAL);break;case Kl:n.depthFunc(n.GEQUAL);break;case Zl:n.depthFunc(n.GREATER);break;case Jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Tt=j}},setLocked:function(j){D=j},setClear:function(j){st!==j&&(at&&(j=1-j),n.clearDepth(j),st=j)},reset:function(){D=!1,ut=null,Tt=null,st=null,at=!1}}}function s(){let D=!1,at=null,ut=null,Tt=null,st=null,j=null,Ct=null,Wt=null,Me=null;return{setTest:function(he){D||(he?q(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(he){at!==he&&!D&&(n.stencilMask(he),at=he)},setFunc:function(he,Mn,an){(ut!==he||Tt!==Mn||st!==an)&&(n.stencilFunc(he,Mn,an),ut=he,Tt=Mn,st=an)},setOp:function(he,Mn,an){(j!==he||Ct!==Mn||Wt!==an)&&(n.stencilOp(he,Mn,an),j=he,Ct=Mn,Wt=an)},setLocked:function(he){D=he},setClear:function(he){Me!==he&&(n.clearStencil(he),Me=he)},reset:function(){D=!1,at=null,ut=null,Tt=null,st=null,j=null,Ct=null,Wt=null,Me=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,S=null,A=null,T=new qt(0,0,0),C=0,b=!1,M=null,P=null,L=null,U=null,H=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,J=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=J>=1):z.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=J>=2);let Q=null,et={},ft=n.getParameter(n.SCISSOR_BOX),yt=n.getParameter(n.VIEWPORT),Xt=new Ie().fromArray(ft),Kt=new Ie().fromArray(yt);function Bt(D,at,ut,Tt){let st=new Uint8Array(4),j=n.createTexture();n.bindTexture(D,j),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<ut;Ct++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(at+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return j}let $={};$[n.TEXTURE_2D]=Bt(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=Bt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=Bt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=Bt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(zs),It(!1),St(yu),q(n.CULL_FACE),se(kn);function q(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function nt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Et(D,at){return u[D]!==at?(n.bindFramebuffer(D,at),u[D]=at,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=at),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=at),!0):!1}function gt(D,at){let ut=d,Tt=!1;if(D){ut=f.get(at),ut===void 0&&(ut=[],f.set(at,ut));let st=D.textures;if(ut.length!==st.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let j=0,Ct=st.length;j<Ct;j++)ut[j]=n.COLOR_ATTACHMENT0+j;ut.length=st.length,Tt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,Tt=!0);Tt&&n.drawBuffers(ut)}function Ot(D){return p!==D?(n.useProgram(D),p=D,!0):!1}let be={[ss]:n.FUNC_ADD,[Od]:n.FUNC_SUBTRACT,[zd]:n.FUNC_REVERSE_SUBTRACT};be[Hd]=n.MIN,be[Vd]=n.MAX;let I={[Gd]:n.ZERO,[Wd]:n.ONE,[qd]:n.SRC_COLOR,[bl]:n.SRC_ALPHA,[Jd]:n.SRC_ALPHA_SATURATE,[Kd]:n.DST_COLOR,[Yd]:n.DST_ALPHA,[Xd]:n.ONE_MINUS_SRC_COLOR,[Ml]:n.ONE_MINUS_SRC_ALPHA,[Zd]:n.ONE_MINUS_DST_COLOR,[$d]:n.ONE_MINUS_DST_ALPHA,[jd]:n.CONSTANT_COLOR,[Qd]:n.ONE_MINUS_CONSTANT_COLOR,[tp]:n.CONSTANT_ALPHA,[ep]:n.ONE_MINUS_CONSTANT_ALPHA};function se(D,at,ut,Tt,st,j,Ct,Wt,Me,he){if(D===kn){x===!0&&(nt(n.BLEND),x=!1);return}if(x===!1&&(q(n.BLEND),x=!0),D!==Bd){if(D!==g||he!==b){if((m!==ss||y!==ss)&&(n.blendEquation(n.FUNC_ADD),m=ss,y=ss),he)switch(D){case Os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qs:n.blendFunc(n.ONE,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}v=null,_=null,S=null,A=null,T.set(0,0,0),C=0,g=D,b=he}return}st=st||at,j=j||ut,Ct=Ct||Tt,(at!==m||st!==y)&&(n.blendEquationSeparate(be[at],be[st]),m=at,y=st),(ut!==v||Tt!==_||j!==S||Ct!==A)&&(n.blendFuncSeparate(I[ut],I[Tt],I[j],I[Ct]),v=ut,_=Tt,S=j,A=Ct),(Wt.equals(T)===!1||Me!==C)&&(n.blendColor(Wt.r,Wt.g,Wt.b,Me),T.copy(Wt),C=Me),g=D,b=!1}function kt(D,at){D.side===pe?nt(n.CULL_FACE):q(n.CULL_FACE);let ut=D.side===mi;at&&(ut=!ut),It(ut),D.blending===Os&&D.transparent===!1?se(kn):se(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Tt=D.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),vt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(D){M!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),M=D)}function St(D){D!==kd?(q(n.CULL_FACE),D!==P&&(D===yu?n.cullFace(n.BACK):D===Nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),P=D}function le(D){D!==L&&(O&&n.lineWidth(D),L=D)}function vt(D,at,ut){D?(q(n.POLYGON_OFFSET_FILL),(U!==at||H!==ut)&&(n.polygonOffset(at,ut),U=at,H=ut)):nt(n.POLYGON_OFFSET_FILL)}function Vt(D){D?q(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function me(D){D===void 0&&(D=n.TEXTURE0+X-1),Q!==D&&(n.activeTexture(D),Q=D)}function re(D,at,ut){ut===void 0&&(Q===null?ut=n.TEXTURE0+X-1:ut=Q);let Tt=et[ut];Tt===void 0&&(Tt={type:void 0,texture:void 0},et[ut]=Tt),(Tt.type!==D||Tt.texture!==at)&&(Q!==ut&&(n.activeTexture(ut),Q=ut),n.bindTexture(D,at||$[D]),Tt.type=D,Tt.texture=at)}function R(){let D=et[Q];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(D){Xt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Xt.copy(D))}function bt(D){Kt.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Kt.copy(D))}function mt(D,at){let ut=c.get(at);ut===void 0&&(ut=new WeakMap,c.set(at,ut));let Tt=ut.get(D);Tt===void 0&&(Tt=n.getUniformBlockIndex(at,D.name),ut.set(D,Tt))}function ct(D,at){let Tt=c.get(at).get(D);l.get(at)!==Tt&&(n.uniformBlockBinding(at,Tt,D.__bindingPointIndex),l.set(at,Tt))}function Gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,et={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,S=null,A=null,T=new qt(0,0,0),C=0,b=!1,M=null,P=null,L=null,U=null,H=null,Xt.set(0,0,n.canvas.width,n.canvas.height),Kt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:nt,bindFramebuffer:Et,drawBuffers:gt,useProgram:Ot,setBlending:se,setMaterial:kt,setFlipSided:It,setCullFace:St,setLineWidth:le,setPolygonOffset:vt,setScissorTest:Vt,activeTexture:me,bindTexture:re,unbindTexture:R,compressedTexImage2D:w,compressedTexImage3D:B,texImage2D:_t,texImage3D:it,updateUBOMapping:mt,uniformBlockBinding:ct,texStorage2D:tt,texStorage3D:ht,texSubImage2D:K,texSubImage3D:Z,compressedTexSubImage2D:V,compressedTexSubImage3D:xt,scissor:lt,viewport:bt,reset:Gt}}function R_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,w){return d?new OffscreenCanvas(R,w):Wr("canvas")}function x(R,w,B){let K=1,Z=re(R);if((Z.width>B||Z.height>B)&&(K=B/Math.max(Z.width,Z.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let V=Math.floor(K*Z.width),xt=Math.floor(K*Z.height);u===void 0&&(u=p(V,xt));let tt=w?p(V,xt):u;return tt.width=V,tt.height=xt,tt.getContext("2d").drawImage(R,0,0,V,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+V+"x"+xt+")."),tt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function g(R){return R.generateMipmaps}function m(R){n.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(R,w,B,K,Z=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let V=w;if(w===n.RED&&(B===n.FLOAT&&(V=n.R32F),B===n.HALF_FLOAT&&(V=n.R16F),B===n.UNSIGNED_BYTE&&(V=n.R8)),w===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(V=n.R8UI),B===n.UNSIGNED_SHORT&&(V=n.R16UI),B===n.UNSIGNED_INT&&(V=n.R32UI),B===n.BYTE&&(V=n.R8I),B===n.SHORT&&(V=n.R16I),B===n.INT&&(V=n.R32I)),w===n.RG&&(B===n.FLOAT&&(V=n.RG32F),B===n.HALF_FLOAT&&(V=n.RG16F),B===n.UNSIGNED_BYTE&&(V=n.RG8)),w===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(V=n.RG8UI),B===n.UNSIGNED_SHORT&&(V=n.RG16UI),B===n.UNSIGNED_INT&&(V=n.RG32UI),B===n.BYTE&&(V=n.RG8I),B===n.SHORT&&(V=n.RG16I),B===n.INT&&(V=n.RG32I)),w===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(V=n.RGB8UI),B===n.UNSIGNED_SHORT&&(V=n.RGB16UI),B===n.UNSIGNED_INT&&(V=n.RGB32UI),B===n.BYTE&&(V=n.RGB8I),B===n.SHORT&&(V=n.RGB16I),B===n.INT&&(V=n.RGB32I)),w===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(V=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(V=n.RGBA16UI),B===n.UNSIGNED_INT&&(V=n.RGBA32UI),B===n.BYTE&&(V=n.RGBA8I),B===n.SHORT&&(V=n.RGBA16I),B===n.INT&&(V=n.RGBA32I)),w===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(V=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(V=n.R11F_G11F_B10F)),w===n.RGBA){let xt=Z?Bo:oe.getTransfer(K);B===n.FLOAT&&(V=n.RGBA32F),B===n.HALF_FLOAT&&(V=n.RGBA16F),B===n.UNSIGNED_BYTE&&(V=xt===de?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(V=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(V=n.RGB5_A1)}return(V===n.R16F||V===n.R32F||V===n.RG16F||V===n.RG32F||V===n.RGBA16F||V===n.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function y(R,w){let B;return R?w===null||w===ms||w===Jr?B=n.DEPTH24_STENCIL8:w===sn?B=n.DEPTH32F_STENCIL8:w===Kr&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ms||w===Jr?B=n.DEPTH_COMPONENT24:w===sn?B=n.DEPTH_COMPONENT32F:w===Kr&&(B=n.DEPTH_COMPONENT16),B}function S(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Si&&R.minFilter!==tn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function A(R){let w=R.target;w.removeEventListener("dispose",A),C(w),w.isVideoTexture&&h.delete(w)}function T(R){let w=R.target;w.removeEventListener("dispose",T),M(w)}function C(R){let w=i.get(R);if(w.__webglInit===void 0)return;let B=R.source,K=f.get(B);if(K){let Z=K[w.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&b(R),Object.keys(K).length===0&&f.delete(B)}i.remove(R)}function b(R){let w=i.get(R);n.deleteTexture(w.__webglTexture);let B=R.source,K=f.get(B);delete K[w.__cacheKey],o.memory.textures--}function M(R){let w=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(w.__webglFramebuffer[K]))for(let Z=0;Z<w.__webglFramebuffer[K].length;Z++)n.deleteFramebuffer(w.__webglFramebuffer[K][Z]);else n.deleteFramebuffer(w.__webglFramebuffer[K]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[K])}else{if(Array.isArray(w.__webglFramebuffer))for(let K=0;K<w.__webglFramebuffer.length;K++)n.deleteFramebuffer(w.__webglFramebuffer[K]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let K=0;K<w.__webglColorRenderbuffer.length;K++)w.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[K]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let B=R.textures;for(let K=0,Z=B.length;K<Z;K++){let V=i.get(B[K]);V.__webglTexture&&(n.deleteTexture(V.__webglTexture),o.memory.textures--),i.remove(B[K])}i.remove(R)}let P=0;function L(){P=0}function U(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function H(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function X(R,w){let B=i.get(R);if(R.isVideoTexture&&Vt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let K=R.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,R,w);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+w)}function O(R,w){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){$(B,R,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+w)}function J(R,w){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){$(B,R,w);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+w)}function z(R,w){let B=i.get(R);if(R.version>0&&B.__version!==R.version){q(B,R,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+w)}let Q={[rs]:n.REPEAT,[ns]:n.CLAMP_TO_EDGE,[Sl]:n.MIRRORED_REPEAT},et={[Si]:n.NEAREST,[up]:n.NEAREST_MIPMAP_NEAREST,[sa]:n.NEAREST_MIPMAP_LINEAR,[tn]:n.LINEAR,[ec]:n.LINEAR_MIPMAP_NEAREST,[ps]:n.LINEAR_MIPMAP_LINEAR},ft={[mp]:n.NEVER,[bp]:n.ALWAYS,[gp]:n.LESS,[Iu]:n.LEQUAL,[xp]:n.EQUAL,[vp]:n.GEQUAL,[yp]:n.GREATER,[_p]:n.NOTEQUAL};function yt(R,w){if(w.type===sn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===tn||w.magFilter===ec||w.magFilter===sa||w.magFilter===ps||w.minFilter===tn||w.minFilter===ec||w.minFilter===sa||w.minFilter===ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Q[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Q[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Q[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,et[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,et[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ft[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Si||w.minFilter!==sa&&w.minFilter!==ps||w.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Xt(R,w){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",A));let K=w.source,Z=f.get(K);Z===void 0&&(Z={},f.set(K,Z));let V=H(w);if(V!==R.__cacheKey){Z[V]===void 0&&(Z[V]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Z[V].usedTimes++;let xt=Z[R.__cacheKey];xt!==void 0&&(Z[R.__cacheKey].usedTimes--,xt.usedTimes===0&&b(w)),R.__cacheKey=V,R.__webglTexture=Z[V].texture}return B}function Kt(R,w,B){return Math.floor(Math.floor(R/B)/w)}function Bt(R,w,B,K){let V=R.updateRanges;if(V.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,B,K,w.data);else{V.sort((it,lt)=>it.start-lt.start);let xt=0;for(let it=1;it<V.length;it++){let lt=V[xt],bt=V[it],mt=lt.start+lt.count,ct=Kt(bt.start,w.width,4),Gt=Kt(lt.start,w.width,4);bt.start<=mt+1&&ct===Gt&&Kt(bt.start+bt.count-1,w.width,4)===ct?lt.count=Math.max(lt.count,bt.start+bt.count-lt.start):(++xt,V[xt]=bt)}V.length=xt+1;let tt=n.getParameter(n.UNPACK_ROW_LENGTH),ht=n.getParameter(n.UNPACK_SKIP_PIXELS),_t=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let it=0,lt=V.length;it<lt;it++){let bt=V[it],mt=Math.floor(bt.start/4),ct=Math.ceil(bt.count/4),Gt=mt%w.width,D=Math.floor(mt/w.width),at=ct,ut=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,Gt,D,at,ut,B,K,w.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,tt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),n.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function $(R,w,B){let K=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(K=n.TEXTURE_3D);let Z=Xt(R,w),V=w.source;e.bindTexture(K,R.__webglTexture,n.TEXTURE0+B);let xt=i.get(V);if(V.version!==xt.__version||Z===!0){e.activeTexture(n.TEXTURE0+B);let tt=oe.getPrimaries(oe.workingColorSpace),ht=w.colorSpace===Fn?null:oe.getPrimaries(w.colorSpace),_t=w.colorSpace===Fn||tt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let it=x(w.image,!1,s.maxTextureSize);it=me(w,it);let lt=r.convert(w.format,w.colorSpace),bt=r.convert(w.type),mt=_(w.internalFormat,lt,bt,w.colorSpace,w.isVideoTexture);yt(K,w);let ct,Gt=w.mipmaps,D=w.isVideoTexture!==!0,at=xt.__version===void 0||Z===!0,ut=V.dataReady,Tt=S(w,it);if(w.isDepthTexture)mt=y(w.format===jr,w.type),at&&(D?e.texStorage2D(n.TEXTURE_2D,1,mt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,mt,it.width,it.height,0,lt,bt,null));else if(w.isDataTexture)if(Gt.length>0){D&&at&&e.texStorage2D(n.TEXTURE_2D,Tt,mt,Gt[0].width,Gt[0].height);for(let st=0,j=Gt.length;st<j;st++)ct=Gt[st],D?ut&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,ct.width,ct.height,lt,bt,ct.data):e.texImage2D(n.TEXTURE_2D,st,mt,ct.width,ct.height,0,lt,bt,ct.data);w.generateMipmaps=!1}else D?(at&&e.texStorage2D(n.TEXTURE_2D,Tt,mt,it.width,it.height),ut&&Bt(w,it,lt,bt)):e.texImage2D(n.TEXTURE_2D,0,mt,it.width,it.height,0,lt,bt,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){D&&at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,mt,Gt[0].width,Gt[0].height,it.depth);for(let st=0,j=Gt.length;st<j;st++)if(ct=Gt[st],w.format!==qi)if(lt!==null)if(D){if(ut)if(w.layerUpdates.size>0){let Ct=Fu(ct.width,ct.height,w.format,w.type);for(let Wt of w.layerUpdates){let Me=ct.data.subarray(Wt*Ct/ct.data.BYTES_PER_ELEMENT,(Wt+1)*Ct/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Wt,ct.width,ct.height,1,lt,Me)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,ct.width,ct.height,it.depth,lt,ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,mt,ct.width,ct.height,it.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,ct.width,ct.height,it.depth,lt,bt,ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,mt,ct.width,ct.height,it.depth,0,lt,bt,ct.data)}else{D&&at&&e.texStorage2D(n.TEXTURE_2D,Tt,mt,Gt[0].width,Gt[0].height);for(let st=0,j=Gt.length;st<j;st++)ct=Gt[st],w.format!==qi?lt!==null?D?ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,ct.width,ct.height,lt,ct.data):e.compressedTexImage2D(n.TEXTURE_2D,st,mt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ut&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,ct.width,ct.height,lt,bt,ct.data):e.texImage2D(n.TEXTURE_2D,st,mt,ct.width,ct.height,0,lt,bt,ct.data)}else if(w.isDataArrayTexture)if(D){if(at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,mt,it.width,it.height,it.depth),ut)if(w.layerUpdates.size>0){let st=Fu(it.width,it.height,w.format,w.type);for(let j of w.layerUpdates){let Ct=it.data.subarray(j*st/it.data.BYTES_PER_ELEMENT,(j+1)*st/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,it.width,it.height,1,lt,bt,Ct)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,lt,bt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,mt,it.width,it.height,it.depth,0,lt,bt,it.data);else if(w.isData3DTexture)D?(at&&e.texStorage3D(n.TEXTURE_3D,Tt,mt,it.width,it.height,it.depth),ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,lt,bt,it.data)):e.texImage3D(n.TEXTURE_3D,0,mt,it.width,it.height,it.depth,0,lt,bt,it.data);else if(w.isFramebufferTexture){if(at)if(D)e.texStorage2D(n.TEXTURE_2D,Tt,mt,it.width,it.height);else{let st=it.width,j=it.height;for(let Ct=0;Ct<Tt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,mt,st,j,0,lt,bt,null),st>>=1,j>>=1}}else if(Gt.length>0){if(D&&at){let st=re(Gt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,mt,st.width,st.height)}for(let st=0,j=Gt.length;st<j;st++)ct=Gt[st],D?ut&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,lt,bt,ct):e.texImage2D(n.TEXTURE_2D,st,mt,lt,bt,ct);w.generateMipmaps=!1}else if(D){if(at){let st=re(it);e.texStorage2D(n.TEXTURE_2D,Tt,mt,st.width,st.height)}ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt,bt,it)}else e.texImage2D(n.TEXTURE_2D,0,mt,lt,bt,it);g(w)&&m(K),xt.__version=V.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function q(R,w,B){if(w.image.length!==6)return;let K=Xt(R,w),Z=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+B);let V=i.get(Z);if(Z.version!==V.__version||K===!0){e.activeTexture(n.TEXTURE0+B);let xt=oe.getPrimaries(oe.workingColorSpace),tt=w.colorSpace===Fn?null:oe.getPrimaries(w.colorSpace),ht=w.colorSpace===Fn||xt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let _t=w.isCompressedTexture||w.image[0].isCompressedTexture,it=w.image[0]&&w.image[0].isDataTexture,lt=[];for(let j=0;j<6;j++)!_t&&!it?lt[j]=x(w.image[j],!0,s.maxCubemapSize):lt[j]=it?w.image[j].image:w.image[j],lt[j]=me(w,lt[j]);let bt=lt[0],mt=r.convert(w.format,w.colorSpace),ct=r.convert(w.type),Gt=_(w.internalFormat,mt,ct,w.colorSpace),D=w.isVideoTexture!==!0,at=V.__version===void 0||K===!0,ut=Z.dataReady,Tt=S(w,bt);yt(n.TEXTURE_CUBE_MAP,w);let st;if(_t){D&&at&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Gt,bt.width,bt.height);for(let j=0;j<6;j++){st=lt[j].mipmaps;for(let Ct=0;Ct<st.length;Ct++){let Wt=st[Ct];w.format!==qi?mt!==null?D?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct,0,0,Wt.width,Wt.height,mt,Wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct,Gt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct,0,0,Wt.width,Wt.height,mt,ct,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct,Gt,Wt.width,Wt.height,0,mt,ct,Wt.data)}}}else{if(st=w.mipmaps,D&&at){st.length>0&&Tt++;let j=re(lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Gt,j.width,j.height)}for(let j=0;j<6;j++)if(it){D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,lt[j].width,lt[j].height,mt,ct,lt[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Gt,lt[j].width,lt[j].height,0,mt,ct,lt[j].data);for(let Ct=0;Ct<st.length;Ct++){let Me=st[Ct].image[j].image;D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct+1,0,0,Me.width,Me.height,mt,ct,Me.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct+1,Gt,Me.width,Me.height,0,mt,ct,Me.data)}}else{D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,mt,ct,lt[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Gt,mt,ct,lt[j]);for(let Ct=0;Ct<st.length;Ct++){let Wt=st[Ct];D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct+1,0,0,mt,ct,Wt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct+1,Gt,mt,ct,Wt.image[j])}}}g(w)&&m(n.TEXTURE_CUBE_MAP),V.__version=Z.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function nt(R,w,B,K,Z,V){let xt=r.convert(B.format,B.colorSpace),tt=r.convert(B.type),ht=_(B.internalFormat,xt,tt,B.colorSpace),_t=i.get(w),it=i.get(B);if(it.__renderTarget=w,!_t.__hasExternalTextures){let lt=Math.max(1,w.width>>V),bt=Math.max(1,w.height>>V);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,V,ht,lt,bt,w.depth,0,xt,tt,null):e.texImage2D(Z,V,ht,lt,bt,0,xt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),vt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,Z,it.__webglTexture,0,le(w)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,Z,it.__webglTexture,V),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(R,w,B){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){let K=w.depthTexture,Z=K&&K.isDepthTexture?K.type:null,V=y(w.stencilBuffer,Z),xt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=le(w);vt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,V,w.width,w.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,V,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,V,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,R)}else{let K=w.textures;for(let Z=0;Z<K.length;Z++){let V=K[Z],xt=r.convert(V.format,V.colorSpace),tt=r.convert(V.type),ht=_(V.internalFormat,xt,tt,V.colorSpace),_t=le(w);B&&vt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,ht,w.width,w.height):vt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,ht,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ht,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function gt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(w.depthTexture);K.__renderTarget=w,(!K.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);let Z=K.__webglTexture,V=le(w);if(w.depthTexture.format===Gr)vt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(w.depthTexture.format===jr)vt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ot(R){let w=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let K=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),K){let Z=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,K.removeEventListener("dispose",Z)};K.addEventListener("dispose",Z),w.__depthDisposeCallback=Z}w.__boundDepthTexture=K}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let K=R.texture.mipmaps;K&&K.length>0?gt(w.__webglFramebuffer[0],R):gt(w.__webglFramebuffer,R)}else if(B){w.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[K]),w.__webglDepthbuffer[K]===void 0)w.__webglDepthbuffer[K]=n.createRenderbuffer(),Et(w.__webglDepthbuffer[K],R,!1);else{let Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=w.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,V)}}else{let K=R.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Et(w.__webglDepthbuffer,R,!1);else{let Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,V)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function be(R,w,B){let K=i.get(R);w!==void 0&&nt(K.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Ot(R)}function I(R){let w=R.texture,B=i.get(R),K=i.get(w);R.addEventListener("dispose",T);let Z=R.textures,V=R.isWebGLCubeRenderTarget===!0,xt=Z.length>1;if(xt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=w.version,o.memory.textures++),V){B.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[tt]=[];for(let ht=0;ht<w.mipmaps.length;ht++)B.__webglFramebuffer[tt][ht]=n.createFramebuffer()}else B.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)B.__webglFramebuffer[tt]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(xt)for(let tt=0,ht=Z.length;tt<ht;tt++){let _t=i.get(Z[tt]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&vt(R)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let tt=0;tt<Z.length;tt++){let ht=Z[tt];B.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[tt]);let _t=r.convert(ht.format,ht.colorSpace),it=r.convert(ht.type),lt=_(ht.internalFormat,_t,it,ht.colorSpace,R.isXRRenderTarget===!0),bt=le(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,lt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,B.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Et(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(V){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),yt(n.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps&&w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)nt(B.__webglFramebuffer[tt][ht],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ht);else nt(B.__webglFramebuffer[tt],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);g(w)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let tt=0,ht=Z.length;tt<ht;tt++){let _t=Z[tt],it=i.get(_t),lt=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,it.__webglTexture),yt(lt,_t),nt(B.__webglFramebuffer,R,_t,n.COLOR_ATTACHMENT0+tt,lt,0),g(_t)&&m(lt)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,K.__webglTexture),yt(tt,w),w.mipmaps&&w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)nt(B.__webglFramebuffer[ht],R,w,n.COLOR_ATTACHMENT0,tt,ht);else nt(B.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,tt,0);g(w)&&m(tt),e.unbindTexture()}R.depthBuffer&&Ot(R)}function se(R){let w=R.textures;for(let B=0,K=w.length;B<K;B++){let Z=w[B];if(g(Z)){let V=v(R),xt=i.get(Z).__webglTexture;e.bindTexture(V,xt),m(V),e.unbindTexture()}}}let kt=[],It=[];function St(R){if(R.samples>0){if(vt(R)===!1){let w=R.textures,B=R.width,K=R.height,Z=n.COLOR_BUFFER_BIT,V=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(R),tt=w.length>1;if(tt)for(let _t=0;_t<w.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer);let ht=R.texture.mipmaps;ht&&ht.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let _t=0;_t<w.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[_t]);let it=i.get(w[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,B,K,0,0,B,K,Z,n.NEAREST),l===!0&&(kt.length=0,It.length=0,kt.push(n.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.resolveDepthBuffer===!1&&(kt.push(V),It.push(V),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,It)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let _t=0;_t<w.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,xt.__webglColorRenderbuffer[_t]);let it=i.get(w[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function le(R){return Math.min(s.maxSamples,R.samples)}function vt(R){let w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Vt(R){let w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function me(R,w){let B=R.colorSpace,K=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Hs&&B!==Fn&&(oe.getTransfer(B)===de?(K!==qi||Z!==nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=O,this.setTexture3D=J,this.setTextureCube=z,this.rebindTextures=be,this.setupRenderTarget=I,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=vt}function C_(n,t){function e(i,s=Fn){let r,o=oe.getTransfer(s);if(i===nn)return n.UNSIGNED_BYTE;if(i===nc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Eu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Su)return n.BYTE;if(i===wu)return n.SHORT;if(i===Kr)return n.UNSIGNED_SHORT;if(i===ic)return n.INT;if(i===ms)return n.UNSIGNED_INT;if(i===sn)return n.FLOAT;if(i===Zr)return n.HALF_FLOAT;if(i===Au)return n.ALPHA;if(i===Ru)return n.RGB;if(i===qi)return n.RGBA;if(i===Gr)return n.DEPTH_COMPONENT;if(i===jr)return n.DEPTH_STENCIL;if(i===rc)return n.RED;if(i===oc)return n.RED_INTEGER;if(i===Cu)return n.RG;if(i===ac)return n.RG_INTEGER;if(i===lc)return n.RGBA_INTEGER;if(i===ra||i===oa||i===aa||i===la)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cc||i===hc||i===uc||i===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===dc||i===pc||i===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===dc||i===pc)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gc||i===xc||i===yc||i===_c||i===vc||i===bc||i===Mc||i===Sc||i===wc||i===Tc||i===Ec||i===Ac||i===Rc||i===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_c)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Mc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ac)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Pc||i===Ic||i===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Pc)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dc||i===Uc||i===kc||i===Nc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Dc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I_=`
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

}`,Zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ko(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new en({vertexShader:P_,fragmentShader:I_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Le(new Un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends Dn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",g=new Zu,m={},v=e.getContextAttributes(),_=null,y=null,S=[],A=[],T=new Jt,C=null,b=new ti;b.viewport=new Ie;let M=new ti;M.viewport=new Ie;let P=[b,M],L=new Wl,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let q=S[$];return q===void 0&&(q=new Yr,S[$]=q),q.getTargetRaySpace()},this.getControllerGrip=function($){let q=S[$];return q===void 0&&(q=new Yr,S[$]=q),q.getGripSpace()},this.getHand=function($){let q=S[$];return q===void 0&&(q=new Yr,S[$]=q),q.getHandSpace()};function X($){let q=A.indexOf($.inputSource);if(q===-1)return;let nt=S[q];nt!==void 0&&(nt.update($.inputSource,$.frame,c||o),nt.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",J);for(let $=0;$<S.length;$++){let q=A[$];q!==null&&(A[$]=null,S[$].disconnect(q))}U=null,H=null,g.reset();for(let $ in m)delete m[$];t.setRenderTarget(_),d=null,f=null,u=null,s=null,y=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",O),s.addEventListener("inputsourceschange",J),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,Et=null,gt=null;v.depth&&(gt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=v.stencil?jr:Gr,Et=v.stencil?Jr:ms);let Ot={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new hn(f.textureWidth,f.textureHeight,{format:qi,type:nn,depthTexture:new $o(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let nt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new hn(d.framebufferWidth,d.framebufferHeight,{format:qi,type:nn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J($){for(let q=0;q<$.removed.length;q++){let nt=$.removed[q],Et=A.indexOf(nt);Et>=0&&(A[Et]=null,S[Et].disconnect(nt))}for(let q=0;q<$.added.length;q++){let nt=$.added[q],Et=A.indexOf(nt);if(Et===-1){for(let Ot=0;Ot<S.length;Ot++)if(Ot>=A.length){A.push(nt),Et=Ot;break}else if(A[Ot]===null){A[Ot]=nt,Et=Ot;break}if(Et===-1)break}let gt=S[Et];gt&&gt.connect(nt)}}let z=new k,Q=new k;function et($,q,nt){z.setFromMatrixPosition(q.matrixWorld),Q.setFromMatrixPosition(nt.matrixWorld);let Et=z.distanceTo(Q),gt=q.projectionMatrix.elements,Ot=nt.projectionMatrix.elements,be=gt[14]/(gt[10]-1),I=gt[14]/(gt[10]+1),se=(gt[9]+1)/gt[5],kt=(gt[9]-1)/gt[5],It=(gt[8]-1)/gt[0],St=(Ot[8]+1)/Ot[0],le=be*It,vt=be*St,Vt=Et/(-It+St),me=Vt*-It;if(q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(me),$.translateZ(Vt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),gt[10]===-1)$.projectionMatrix.copy(q.projectionMatrix),$.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let re=be+Vt,R=I+Vt,w=le-me,B=vt+(Et-me),K=se*I/R*re,Z=kt*I/R*re;$.projectionMatrix.makePerspective(w,B,K,Z,re,R),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ft($,q){q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let q=$.near,nt=$.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(nt=g.depthFar)),L.near=M.near=b.near=q,L.far=M.far=b.far=nt,(U!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,H=L.far),L.layers.mask=$.layers.mask|6,b.layers.mask=L.layers.mask&3,M.layers.mask=L.layers.mask&5;let Et=$.parent,gt=L.cameras;ft(L,Et);for(let Ot=0;Ot<gt.length;Ot++)ft(gt[Ot],Et);gt.length===2?et(L,b,M):L.projectionMatrix.copy(b.projectionMatrix),yt($,L,Et)};function yt($,q,nt){nt===null?$.matrix.copy(q.matrixWorld):($.matrix.copy(nt.matrixWorld),$.matrix.invert(),$.matrix.multiply(q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(q.projectionMatrix),$.projectionMatrixInverse.copy(q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Tl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function($){return m[$]};let Xt=null;function Kt($,q){if(h=q.getViewerPose(c||o),p=q,h!==null){let nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Et=!1;nt.length!==L.cameras.length&&(L.cameras.length=0,Et=!0);for(let I=0;I<nt.length;I++){let se=nt[I],kt=null;if(d!==null)kt=d.getViewport(se);else{let St=u.getViewSubImage(f,se);kt=St.viewport,I===0&&(t.setRenderTargetTextures(y,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(y))}let It=P[I];It===void 0&&(It=new ti,It.layers.enable(I),It.viewport=new Ie,P[I]=It),It.matrix.fromArray(se.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(se.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(kt.x,kt.y,kt.width,kt.height),I===0&&(L.matrix.copy(It.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Et===!0&&L.cameras.push(It)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let I=u.getDepthInformation(nt[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let I=0;I<nt.length;I++){let se=nt[I].camera;if(se){let kt=m[se];kt||(kt=new Ko,m[se]=kt);let It=u.getCameraImage(se);kt.sourceTexture=It}}}}for(let nt=0;nt<S.length;nt++){let Et=A[nt],gt=S[nt];Et!==null&&gt!==void 0&&gt.update(Et,q,c||o)}Xt&&Xt($,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),p=null}let Bt=new Zp;Bt.setAnimationLoop(Kt),this.setAnimationLoop=function($){Xt=$},this.dispose=function(){}}},Zs=new Di,L_=new ue;function D_(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Uu(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,v,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===mi&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===mi&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,Zs.copy(y),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),g.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler(Zs)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mi&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function U_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(p(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",g));let S=_.program;i.updateUBOMapping(v,S);let A=t.render.frame;r[v.id]!==A&&(f(v),r[v.id]=A)}function h(v){let _=u();v.__bindingPointIndex=_;let y=n.createBuffer(),S=v.__size,A=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],y=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let A=0,T=y.length;A<T;A++){let C=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,M=C.length;b<M;b++){let P=C[b];if(d(P,A,b,S)===!0){let L=P.__offset,U=Array.isArray(P.value)?P.value:[P.value],H=0;for(let X=0;X<U.length;X++){let O=U[X],J=x(O);typeof O=="number"||typeof O=="boolean"?(P.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,L+H,P.__data)):O.isMatrix3?(P.__data[0]=O.elements[0],P.__data[1]=O.elements[1],P.__data[2]=O.elements[2],P.__data[3]=0,P.__data[4]=O.elements[3],P.__data[5]=O.elements[4],P.__data[6]=O.elements[5],P.__data[7]=0,P.__data[8]=O.elements[6],P.__data[9]=O.elements[7],P.__data[10]=O.elements[8],P.__data[11]=0):(O.toArray(P.__data,H),H+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(v,_,y,S){let A=v.value,T=_+"_"+y;if(S[T]===void 0)return typeof A=="number"||typeof A=="boolean"?S[T]=A:S[T]=A.clone(),!0;{let C=S[T];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return S[T]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function p(v){let _=v.uniforms,y=0,S=16;for(let T=0,C=_.length;T<C;T++){let b=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,P=b.length;M<P;M++){let L=b[M],U=Array.isArray(L.value)?L.value:[L.value];for(let H=0,X=U.length;H<X;H++){let O=U[H],J=x(O),z=y%S,Q=z%J.boundary,et=z+Q;y+=Q,et!==0&&S-et<J.storage&&(y+=S-et),L.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=J.storage}}}let A=y%S;return A>0&&(y+=S-A),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Vc=class{constructor(t={}){let{canvas:e=Mp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,S=!1;this._outputColorSpace=Xe;let A=0,T=0,C=null,b=-1,M=null,P=new Ie,L=new Ie,U=null,H=new qt(0),X=0,O=e.width,J=e.height,z=1,Q=null,et=null,ft=new Ie(0,0,O,J),yt=new Ie(0,0,O,J),Xt=!1,Kt=new hs,Bt=!1,$=!1,q=new ue,nt=new k,Et=new Ie,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function be(){return C===null?z:1}let I=i;function se(E,N){return e.getContext(E,N)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",st,!1),I===null){let N="webgl2";if(I=se(N,E),I===null)throw se(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let kt,It,St,le,vt,Vt,me,re,R,w,B,K,Z,V,xt,tt,ht,_t,it,lt,bt,mt,ct,Gt;function D(){kt=new j1(I),kt.init(),mt=new C_(I,kt),It=new q1(I,kt,t,mt),St=new A_(I,kt),It.reversedDepthBuffer&&f&&St.buffers.depth.setReversed(!0),le=new ey(I),vt=new p_,Vt=new R_(I,kt,St,vt,It,mt,le),me=new Y1(y),re=new J1(y),R=new a0(I),ct=new G1(I,R),w=new Q1(I,R,le,ct),B=new ny(I,w,R,le),it=new iy(I,It,Vt),tt=new X1(vt),K=new d_(y,me,re,kt,It,ct,tt),Z=new D_(y,vt),V=new g_,xt=new M_(kt),_t=new V1(y,me,re,St,B,d,l),ht=new T_(y,B,It),Gt=new U_(I,le,It,St),lt=new W1(I,kt,le),bt=new ty(I,kt,le),le.programs=K.programs,y.capabilities=It,y.extensions=kt,y.properties=vt,y.renderLists=V,y.shadowMap=ht,y.state=St,y.info=le}D();let at=new Ju(y,I);this.xr=at,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=kt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=kt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(O,J,!1))},this.getSize=function(E){return E.set(O,J)},this.setSize=function(E,N,G=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=E,J=N,e.width=Math.floor(E*z),e.height=Math.floor(N*z),G===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(O*z,J*z).floor()},this.setDrawingBufferSize=function(E,N,G){O=E,J=N,z=G,e.width=Math.floor(E*G),e.height=Math.floor(N*G),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(ft)},this.setViewport=function(E,N,G,W){E.isVector4?ft.set(E.x,E.y,E.z,E.w):ft.set(E,N,G,W),St.viewport(P.copy(ft).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(yt)},this.setScissor=function(E,N,G,W){E.isVector4?yt.set(E.x,E.y,E.z,E.w):yt.set(E,N,G,W),St.scissor(L.copy(yt).multiplyScalar(z).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(E){St.setScissorTest(Xt=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){et=E},this.getClearColor=function(E){return E.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,G=!0){let W=0;if(E){let F=!1;if(C!==null){let rt=C.texture.format;F=rt===lc||rt===ac||rt===oc}if(F){let rt=C.texture.type,pt=rt===nn||rt===ms||rt===Kr||rt===Jr||rt===nc||rt===sc,At=_t.getClearColor(),Mt=_t.getClearAlpha(),Nt=At.r,zt=At.g,Lt=At.b;pt?(p[0]=Nt,p[1]=zt,p[2]=Lt,p[3]=Mt,I.clearBufferuiv(I.COLOR,0,p)):(x[0]=Nt,x[1]=zt,x[2]=Lt,x[3]=Mt,I.clearBufferiv(I.COLOR,0,x))}else W|=I.COLOR_BUFFER_BIT}N&&(W|=I.DEPTH_BUFFER_BIT),G&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),_t.dispose(),V.dispose(),xt.dispose(),vt.dispose(),me.dispose(),re.dispose(),B.dispose(),ct.dispose(),Gt.dispose(),K.dispose(),at.dispose(),at.removeEventListener("sessionstart",an),at.removeEventListener("sessionend",Uf),Rs.stop()};function ut(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let E=le.autoReset,N=ht.enabled,G=ht.autoUpdate,W=ht.needsUpdate,F=ht.type;D(),le.autoReset=E,ht.enabled=N,ht.autoUpdate=G,ht.needsUpdate=W,ht.type=F}function st(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function j(E){let N=E.target;N.removeEventListener("dispose",j),Ct(N)}function Ct(E){Wt(E),vt.remove(E)}function Wt(E){let N=vt.get(E).programs;N!==void 0&&(N.forEach(function(G){K.releaseProgram(G)}),E.isShaderMaterial&&K.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,G,W,F,rt){N===null&&(N=gt);let pt=F.isMesh&&F.matrixWorld.determinant()<0,At=dg(E,N,G,W,F);St.setMaterial(W,pt);let Mt=G.index,Nt=1;if(W.wireframe===!0){if(Mt=w.getWireframeAttribute(G),Mt===void 0)return;Nt=2}let zt=G.drawRange,Lt=G.attributes.position,Zt=zt.start*Nt,ge=(zt.start+zt.count)*Nt;rt!==null&&(Zt=Math.max(Zt,rt.start*Nt),ge=Math.min(ge,(rt.start+rt.count)*Nt)),Mt!==null?(Zt=Math.max(Zt,0),ge=Math.min(ge,Mt.count)):Lt!=null&&(Zt=Math.max(Zt,0),ge=Math.min(ge,Lt.count));let De=ge-Zt;if(De<0||De===1/0)return;ct.setup(F,W,At,G,Mt);let we,ye=lt;if(Mt!==null&&(we=R.get(Mt),ye=bt,ye.setIndex(we)),F.isMesh)W.wireframe===!0?(St.setLineWidth(W.wireframeLinewidth*be()),ye.setMode(I.LINES)):ye.setMode(I.TRIANGLES);else if(F.isLine){let Dt=W.linewidth;Dt===void 0&&(Dt=1),St.setLineWidth(Dt*be()),F.isLineSegments?ye.setMode(I.LINES):F.isLineLoop?ye.setMode(I.LINE_LOOP):ye.setMode(I.LINE_STRIP)}else F.isPoints?ye.setMode(I.POINTS):F.isSprite&&ye.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)qr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ye.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))ye.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Dt=F._multiDrawStarts,Ce=F._multiDrawCounts,ae=F._multiDrawCount,Ai=Mt?R.get(Mt).bytesPerElement:1,br=vt.get(W).currentProgram.getUniforms();for(let Ri=0;Ri<ae;Ri++)br.setValue(I,"_gl_DrawID",Ri),ye.render(Dt[Ri]/Ai,Ce[Ri])}else if(F.isInstancedMesh)ye.renderInstances(Zt,De,F.count);else if(G.isInstancedBufferGeometry){let Dt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ce=Math.min(G.instanceCount,Dt);ye.renderInstances(Zt,De,Ce)}else ye.render(Zt,De)};function Me(E,N,G){E.transparent===!0&&E.side===pe&&E.forceSinglePass===!1?(E.side=mi,E.needsUpdate=!0,Va(E,N,G),E.side=Ln,E.needsUpdate=!0,Va(E,N,G),E.side=pe):Va(E,N,G)}this.compile=function(E,N,G=null){G===null&&(G=E),m=xt.get(G),m.init(N),_.push(m),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),E!==G&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();let W=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let rt=F.material;if(rt)if(Array.isArray(rt))for(let pt=0;pt<rt.length;pt++){let At=rt[pt];Me(At,G,F),W.add(At)}else Me(rt,G,F),W.add(rt)}),m=_.pop(),W},this.compileAsync=function(E,N,G=null){let W=this.compile(E,N,G);return new Promise(F=>{function rt(){if(W.forEach(function(pt){vt.get(pt).currentProgram.isReady()&&W.delete(pt)}),W.size===0){F(E);return}setTimeout(rt,10)}kt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let he=null;function Mn(E){he&&he(E)}function an(){Rs.stop()}function Uf(){Rs.start()}let Rs=new Zp;Rs.setAnimationLoop(Mn),typeof self<"u"&&Rs.setContext(self),this.setAnimationLoop=function(E){he=E,at.setAnimationLoop(E),E===null?Rs.stop():Rs.start()},at.addEventListener("sessionstart",an),at.addEventListener("sessionend",Uf),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,N,C),m=xt.get(E,_.length),m.init(N),_.push(m),q.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Kt.setFromProjectionMatrix(q,Qi,N.reversedDepth),$=this.localClippingEnabled,Bt=tt.init(this.clippingPlanes,$),g=V.get(E,v.length),g.init(),v.push(g),at.enabled===!0&&at.isPresenting===!0){let rt=y.xr.getDepthSensingMesh();rt!==null&&Ih(rt,N,-1/0,y.sortObjects)}Ih(E,N,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Q,et),Ot=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ot&&_t.addToRenderList(g,E),this.info.render.frame++,Bt===!0&&tt.beginShadows();let G=m.state.shadowsArray;ht.render(G,E,N),Bt===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,F=g.transmissive;if(m.setupLights(),N.isArrayCamera){let rt=N.cameras;if(F.length>0)for(let pt=0,At=rt.length;pt<At;pt++){let Mt=rt[pt];Nf(W,F,E,Mt)}Ot&&_t.render(E);for(let pt=0,At=rt.length;pt<At;pt++){let Mt=rt[pt];kf(g,E,Mt,Mt.viewport)}}else F.length>0&&Nf(W,F,E,N),Ot&&_t.render(E),kf(g,E,N);C!==null&&T===0&&(Vt.updateMultisampleRenderTarget(C),Vt.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(y,E,N),ct.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(m=_[_.length-1],Bt===!0&&tt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ih(E,N,G,W){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Kt.intersectsSprite(E)){W&&Et.setFromMatrixPosition(E.matrixWorld).applyMatrix4(q);let pt=B.update(E),At=E.material;At.visible&&g.push(E,pt,At,G,Et.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Kt.intersectsObject(E))){let pt=B.update(E),At=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Et.copy(E.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Et.copy(pt.boundingSphere.center)),Et.applyMatrix4(E.matrixWorld).applyMatrix4(q)),Array.isArray(At)){let Mt=pt.groups;for(let Nt=0,zt=Mt.length;Nt<zt;Nt++){let Lt=Mt[Nt],Zt=At[Lt.materialIndex];Zt&&Zt.visible&&g.push(E,pt,Zt,G,Et.z,Lt)}}else At.visible&&g.push(E,pt,At,G,Et.z,null)}}let rt=E.children;for(let pt=0,At=rt.length;pt<At;pt++)Ih(rt[pt],N,G,W)}function kf(E,N,G,W){let F=E.opaque,rt=E.transmissive,pt=E.transparent;m.setupLightsView(G),Bt===!0&&tt.setGlobalState(y.clippingPlanes,G),W&&St.viewport(P.copy(W)),F.length>0&&Ha(F,N,G),rt.length>0&&Ha(rt,N,G),pt.length>0&&Ha(pt,N,G),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Nf(E,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[W.id]===void 0&&(m.state.transmissionRenderTarget[W.id]=new hn(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Zr:nn,minFilter:ps,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let rt=m.state.transmissionRenderTarget[W.id],pt=W.viewport||P;rt.setSize(pt.z*y.transmissionResolutionScale,pt.w*y.transmissionResolutionScale);let At=y.getRenderTarget(),Mt=y.getActiveCubeFace(),Nt=y.getActiveMipmapLevel();y.setRenderTarget(rt),y.getClearColor(H),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Ot&&_t.render(G);let zt=y.toneMapping;y.toneMapping=Nn;let Lt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),m.setupLightsView(W),Bt===!0&&tt.setGlobalState(y.clippingPlanes,W),Ha(E,G,W),Vt.updateMultisampleRenderTarget(rt),Vt.updateRenderTargetMipmap(rt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ge=0,De=N.length;ge<De;ge++){let we=N[ge],ye=we.object,Dt=we.geometry,Ce=we.material,ae=we.group;if(Ce.side===pe&&ye.layers.test(W.layers)){let Ai=Ce.side;Ce.side=mi,Ce.needsUpdate=!0,Ff(ye,G,W,Dt,Ce,ae),Ce.side=Ai,Ce.needsUpdate=!0,Zt=!0}}Zt===!0&&(Vt.updateMultisampleRenderTarget(rt),Vt.updateRenderTargetMipmap(rt))}y.setRenderTarget(At,Mt,Nt),y.setClearColor(H,X),Lt!==void 0&&(W.viewport=Lt),y.toneMapping=zt}function Ha(E,N,G){let W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,rt=E.length;F<rt;F++){let pt=E[F],At=pt.object,Mt=pt.geometry,Nt=pt.group,zt=pt.material;zt.allowOverride===!0&&W!==null&&(zt=W),At.layers.test(G.layers)&&Ff(At,N,G,Mt,zt,Nt)}}function Ff(E,N,G,W,F,rt){E.onBeforeRender(y,N,G,W,F,rt),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(y,N,G,W,E,rt),F.transparent===!0&&F.side===pe&&F.forceSinglePass===!1?(F.side=mi,F.needsUpdate=!0,y.renderBufferDirect(G,N,W,F,E,rt),F.side=Ln,F.needsUpdate=!0,y.renderBufferDirect(G,N,W,F,E,rt),F.side=pe):y.renderBufferDirect(G,N,W,F,E,rt),E.onAfterRender(y,N,G,W,F,rt)}function Va(E,N,G){N.isScene!==!0&&(N=gt);let W=vt.get(E),F=m.state.lights,rt=m.state.shadowsArray,pt=F.state.version,At=K.getParameters(E,F.state,rt,N,G),Mt=K.getProgramCacheKey(At),Nt=W.programs;W.environment=E.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(E.isMeshStandardMaterial?re:me).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",j),Nt=new Map,W.programs=Nt);let zt=Nt.get(Mt);if(zt!==void 0){if(W.currentProgram===zt&&W.lightsStateVersion===pt)return Of(E,At),zt}else At.uniforms=K.getUniforms(E),E.onBeforeCompile(At,y),zt=K.acquireProgram(At,Mt),Nt.set(Mt,zt),W.uniforms=At.uniforms;let Lt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=tt.uniform),Of(E,At),W.needsLights=mg(E),W.lightsStateVersion=pt,W.needsLights&&(Lt.ambientLightColor.value=F.state.ambient,Lt.lightProbe.value=F.state.probe,Lt.directionalLights.value=F.state.directional,Lt.directionalLightShadows.value=F.state.directionalShadow,Lt.spotLights.value=F.state.spot,Lt.spotLightShadows.value=F.state.spotShadow,Lt.rectAreaLights.value=F.state.rectArea,Lt.ltc_1.value=F.state.rectAreaLTC1,Lt.ltc_2.value=F.state.rectAreaLTC2,Lt.pointLights.value=F.state.point,Lt.pointLightShadows.value=F.state.pointShadow,Lt.hemisphereLights.value=F.state.hemi,Lt.directionalShadowMap.value=F.state.directionalShadowMap,Lt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Lt.spotShadowMap.value=F.state.spotShadowMap,Lt.spotLightMatrix.value=F.state.spotLightMatrix,Lt.spotLightMap.value=F.state.spotLightMap,Lt.pointShadowMap.value=F.state.pointShadowMap,Lt.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=zt,W.uniformsList=null,zt}function Bf(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=eo.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Of(E,N){let G=vt.get(E);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function dg(E,N,G,W,F){N.isScene!==!0&&(N=gt),Vt.resetTextureUnits();let rt=N.fog,pt=W.isMeshStandardMaterial?N.environment:null,At=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Hs,Mt=(W.isMeshStandardMaterial?re:me).get(W.envMap||pt),Nt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,zt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Lt=!!G.morphAttributes.position,Zt=!!G.morphAttributes.normal,ge=!!G.morphAttributes.color,De=Nn;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(De=y.toneMapping);let we=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ye=we!==void 0?we.length:0,Dt=vt.get(W),Ce=m.state.lights;if(Bt===!0&&($===!0||E!==M)){let pi=E===M&&W.id===b;tt.setState(W,E,pi)}let ae=!1;W.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Ce.state.version||Dt.outputColorSpace!==At||F.isBatchedMesh&&Dt.batching===!1||!F.isBatchedMesh&&Dt.batching===!0||F.isBatchedMesh&&Dt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Dt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Dt.instancing===!1||!F.isInstancedMesh&&Dt.instancing===!0||F.isSkinnedMesh&&Dt.skinning===!1||!F.isSkinnedMesh&&Dt.skinning===!0||F.isInstancedMesh&&Dt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Dt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Dt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Dt.instancingMorph===!1&&F.morphTexture!==null||Dt.envMap!==Mt||W.fog===!0&&Dt.fog!==rt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==tt.numPlanes||Dt.numIntersection!==tt.numIntersection)||Dt.vertexAlphas!==Nt||Dt.vertexTangents!==zt||Dt.morphTargets!==Lt||Dt.morphNormals!==Zt||Dt.morphColors!==ge||Dt.toneMapping!==De||Dt.morphTargetsCount!==ye)&&(ae=!0):(ae=!0,Dt.__version=W.version);let Ai=Dt.currentProgram;ae===!0&&(Ai=Va(W,N,F));let br=!1,Ri=!1,bo=!1,Pe=Ai.getUniforms(),Oi=Dt.uniforms;if(St.useProgram(Ai.program)&&(br=!0,Ri=!0,bo=!0),W.id!==b&&(b=W.id,Ri=!0),br||M!==E){St.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Pe.setValue(I,"projectionMatrix",E.projectionMatrix),Pe.setValue(I,"viewMatrix",E.matrixWorldInverse);let _i=Pe.map.cameraPosition;_i!==void 0&&_i.setValue(I,nt.setFromMatrixPosition(E.matrixWorld)),It.logarithmicDepthBuffer&&Pe.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Pe.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Ri=!0,bo=!0)}if(F.isSkinnedMesh){Pe.setOptional(I,F,"bindMatrix"),Pe.setOptional(I,F,"bindMatrixInverse");let pi=F.skeleton;pi&&(pi.boneTexture===null&&pi.computeBoneTexture(),Pe.setValue(I,"boneTexture",pi.boneTexture,Vt))}F.isBatchedMesh&&(Pe.setOptional(I,F,"batchingTexture"),Pe.setValue(I,"batchingTexture",F._matricesTexture,Vt),Pe.setOptional(I,F,"batchingIdTexture"),Pe.setValue(I,"batchingIdTexture",F._indirectTexture,Vt),Pe.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&Pe.setValue(I,"batchingColorTexture",F._colorsTexture,Vt));let zi=G.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&it.update(F,G,Ai),(Ri||Dt.receiveShadow!==F.receiveShadow)&&(Dt.receiveShadow=F.receiveShadow,Pe.setValue(I,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Oi.envMap.value=Mt,Oi.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Oi.envMapIntensity.value=N.environmentIntensity),Ri&&(Pe.setValue(I,"toneMappingExposure",y.toneMappingExposure),Dt.needsLights&&pg(Oi,bo),rt&&W.fog===!0&&Z.refreshFogUniforms(Oi,rt),Z.refreshMaterialUniforms(Oi,W,z,J,m.state.transmissionRenderTarget[E.id]),eo.upload(I,Bf(Dt),Oi,Vt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(eo.upload(I,Bf(Dt),Oi,Vt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Pe.setValue(I,"center",F.center),Pe.setValue(I,"modelViewMatrix",F.modelViewMatrix),Pe.setValue(I,"normalMatrix",F.normalMatrix),Pe.setValue(I,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let pi=W.uniformsGroups;for(let _i=0,Lh=pi.length;_i<Lh;_i++){let Cs=pi[_i];Gt.update(Cs,Ai),Gt.bind(Cs,Ai)}}return Ai}function pg(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function mg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,N,G){let W=vt.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),vt.get(E.texture).__webglTexture=N,vt.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let G=vt.get(E);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};let gg=I.createFramebuffer();this.setRenderTarget=function(E,N=0,G=0){C=E,A=N,T=G;let W=!0,F=null,rt=!1,pt=!1;if(E){let Mt=vt.get(E);if(Mt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(Mt.__webglFramebuffer===void 0)Vt.setupRenderTarget(E);else if(Mt.__hasExternalTextures)Vt.rebindTextures(E,vt.get(E.texture).__webglTexture,vt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Lt=E.depthTexture;if(Mt.__boundDepthTexture!==Lt){if(Lt!==null&&vt.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(E)}}let Nt=E.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(pt=!0);let zt=vt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[N])?F=zt[N][G]:F=zt[N],rt=!0):E.samples>0&&Vt.useMultisampledRTT(E)===!1?F=vt.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?F=zt[G]:F=zt,P.copy(E.viewport),L.copy(E.scissor),U=E.scissorTest}else P.copy(ft).multiplyScalar(z).floor(),L.copy(yt).multiplyScalar(z).floor(),U=Xt;if(G!==0&&(F=gg),St.bindFramebuffer(I.FRAMEBUFFER,F)&&W&&St.drawBuffers(E,F),St.viewport(P),St.scissor(L),St.setScissorTest(U),rt){let Mt=vt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,Mt.__webglTexture,G)}else if(pt){let Mt=N;for(let Nt=0;Nt<E.textures.length;Nt++){let zt=vt.get(E.textures[Nt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Nt,zt.__webglTexture,G,Mt)}}else if(E!==null&&G!==0){let Mt=vt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Mt.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(E,N,G,W,F,rt,pt,At=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt){St.bindFramebuffer(I.FRAMEBUFFER,Mt);try{let Nt=E.textures[At],zt=Nt.format,Lt=Nt.type;if(!It.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-W&&G>=0&&G<=E.height-F&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+At),I.readPixels(N,G,W,F,mt.convert(zt),mt.convert(Lt),rt))}finally{let Nt=C!==null?vt.get(C).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,N,G,W,F,rt,pt,At=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt)if(N>=0&&N<=E.width-W&&G>=0&&G<=E.height-F){St.bindFramebuffer(I.FRAMEBUFFER,Mt);let Nt=E.textures[At],zt=Nt.format,Lt=Nt.type;if(!It.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Zt),I.bufferData(I.PIXEL_PACK_BUFFER,rt.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+At),I.readPixels(N,G,W,F,mt.convert(zt),mt.convert(Lt),0);let ge=C!==null?vt.get(C).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,ge);let De=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Sp(I,De,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Zt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,rt),I.deleteBuffer(Zt),I.deleteSync(De),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,G=0){let W=Math.pow(2,-G),F=Math.floor(E.image.width*W),rt=Math.floor(E.image.height*W),pt=N!==null?N.x:0,At=N!==null?N.y:0;Vt.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,pt,At,F,rt),St.unbindTexture()};let xg=I.createFramebuffer(),yg=I.createFramebuffer();this.copyTextureToTexture=function(E,N,G=null,W=null,F=0,rt=null){rt===null&&(F!==0?(qr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=F,F=0):rt=0);let pt,At,Mt,Nt,zt,Lt,Zt,ge,De,we=E.isCompressedTexture?E.mipmaps[rt]:E.image;if(G!==null)pt=G.max.x-G.min.x,At=G.max.y-G.min.y,Mt=G.isBox3?G.max.z-G.min.z:1,Nt=G.min.x,zt=G.min.y,Lt=G.isBox3?G.min.z:0;else{let zi=Math.pow(2,-F);pt=Math.floor(we.width*zi),At=Math.floor(we.height*zi),E.isDataArrayTexture?Mt=we.depth:E.isData3DTexture?Mt=Math.floor(we.depth*zi):Mt=1,Nt=0,zt=0,Lt=0}W!==null?(Zt=W.x,ge=W.y,De=W.z):(Zt=0,ge=0,De=0);let ye=mt.convert(N.format),Dt=mt.convert(N.type),Ce;N.isData3DTexture?(Vt.setTexture3D(N,0),Ce=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Vt.setTexture2DArray(N,0),Ce=I.TEXTURE_2D_ARRAY):(Vt.setTexture2D(N,0),Ce=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let ae=I.getParameter(I.UNPACK_ROW_LENGTH),Ai=I.getParameter(I.UNPACK_IMAGE_HEIGHT),br=I.getParameter(I.UNPACK_SKIP_PIXELS),Ri=I.getParameter(I.UNPACK_SKIP_ROWS),bo=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,we.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,we.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Nt),I.pixelStorei(I.UNPACK_SKIP_ROWS,zt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Lt);let Pe=E.isDataArrayTexture||E.isData3DTexture,Oi=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let zi=vt.get(E),pi=vt.get(N),_i=vt.get(zi.__renderTarget),Lh=vt.get(pi.__renderTarget);St.bindFramebuffer(I.READ_FRAMEBUFFER,_i.__webglFramebuffer),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,Lh.__webglFramebuffer);for(let Cs=0;Cs<Mt;Cs++)Pe&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.get(E).__webglTexture,F,Lt+Cs),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.get(N).__webglTexture,rt,De+Cs)),I.blitFramebuffer(Nt,zt,pt,At,Zt,ge,pt,At,I.DEPTH_BUFFER_BIT,I.NEAREST);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||vt.has(E)){let zi=vt.get(E),pi=vt.get(N);St.bindFramebuffer(I.READ_FRAMEBUFFER,xg),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,yg);for(let _i=0;_i<Mt;_i++)Pe?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,zi.__webglTexture,F,Lt+_i):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,zi.__webglTexture,F),Oi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,pi.__webglTexture,rt,De+_i):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,pi.__webglTexture,rt),F!==0?I.blitFramebuffer(Nt,zt,pt,At,Zt,ge,pt,At,I.COLOR_BUFFER_BIT,I.NEAREST):Oi?I.copyTexSubImage3D(Ce,rt,Zt,ge,De+_i,Nt,zt,pt,At):I.copyTexSubImage2D(Ce,rt,Zt,ge,Nt,zt,pt,At);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Oi?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ce,rt,Zt,ge,De,pt,At,Mt,ye,Dt,we.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Ce,rt,Zt,ge,De,pt,At,Mt,ye,we.data):I.texSubImage3D(Ce,rt,Zt,ge,De,pt,At,Mt,ye,Dt,we):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,rt,Zt,ge,pt,At,ye,Dt,we.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,rt,Zt,ge,we.width,we.height,ye,we.data):I.texSubImage2D(I.TEXTURE_2D,rt,Zt,ge,pt,At,ye,Dt,we);I.pixelStorei(I.UNPACK_ROW_LENGTH,ae),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ai),I.pixelStorei(I.UNPACK_SKIP_PIXELS,br),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ri),I.pixelStorei(I.UNPACK_SKIP_IMAGES,bo),rt===0&&N.generateMipmaps&&I.generateMipmap(Ce),St.unbindTexture()},this.initRenderTarget=function(E){vt.get(E).__webglFramebuffer===void 0&&Vt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Vt.setTextureCube(E,0):E.isData3DTexture?Vt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Vt.setTexture2DArray(E,0):Vt.setTexture2D(E,0),St.unbindTexture()},this.resetState=function(){A=0,T=0,C=null,St.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Qu=new Map;function Wc(n){return Array.isArray(n)?n:(Qu.has(n)||Qu.set(n,new qt(n).toArray()),Qu.get(n))}function Re(n,t,e){return n=Wc(n),t=Wc(t),[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e]}var tf=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],k_=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],ua=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],em=n=>ua(n,1/(Math.hypot(...n)||1)),im=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],N_=[0,0],F_=[1,0],B_=[1,1],O_=[0,1],fe=class{constructor(){this.p=[],this.c=[],this.tex=null}vertex(t,e,i){this.p.push(...t),this.c.push(...Wc(e)),i&&(this.tex||(this.tex=[]),this.tex.push(...i))}tri(t,e,i,s){let r=Wc(s);this.p.push(...t,...e,...i),this.c.push(...r,...r,...r)}quad(t,e,i,s,r){this.tri(t,e,i,r),this.tri(i,s,t,r)}panel(t,e,i,s,r="#ffffff",o=N_,a=F_,l=B_,c=O_){this.vertex(t,r,o),this.vertex(e,r,a),this.vertex(i,r,l),this.vertex(i,r,l),this.vertex(s,r,c),this.vertex(t,r,o)}box(t,e,i,s,r,o,a,l=0){let c=Math.cos(l),h=Math.sin(l),u=(T,C,b)=>[t+(c*T*s+h*b*o)*.5,e+C*r*.5,i+(c*b*o-h*T*s)*.5],f=u(-1,-1,1),d=u(1,-1,1),p=u(1,1,1),x=u(-1,1,1),g=u(-1,-1,-1),m=u(1,-1,-1),v=u(1,1,-1),_=u(-1,1,-1),y=typeof a=="object"&&a.top,S=y?a.front:a,A=y?a.side:a;this.quad(f,d,p,x,S),this.quad(m,g,_,v,S),this.quad(d,m,v,p,A),this.quad(g,f,x,_,A),this.quad(x,p,v,_,y?a.top:a),this.quad(g,m,d,f,A)}rings(t,e,i=12,s=Math.PI/i){let r;for(let o=0;o<t.length;o++){let[a,l,c=l,h=0,u=0]=t[o],f=[];for(let d=0;d<i;d++){let p=d*2*Math.PI/i+s;f.push([h+l*Math.sin(p),a,u+c*Math.cos(p)])}if(r)for(let d=0;d<i;d++){let p=(d+1)%i,x=typeof e=="function"?e(o-1,d):e;x&&this.quad(r[d],r[p],f[p],f[d],x)}if(o===0||o===t.length-1)for(let d=2;d<i;d++){let p=typeof e=="function"?e(o===0?0:o-1,d):e;p&&this.tri(f[0],f[o?d-1:d],f[o?d:d-1],p)}r=f}}ball(t,e,i,s,r,o,a,l=10,c=6){let h=[];for(let u=0;u<=c;u++){let f=(u/c-.5)*Math.PI;h.push([e+r*Math.sin(f),s*Math.cos(f),o*Math.cos(f),t,i])}this.rings(h,a,l)}pipe(t,e,i,s,r=6,o=i){let a=em(k_(e,t)),l=em(im(a,Math.abs(a[2])>.92?[1,0,0]:[0,0,1])),c=im(l,a),h,u;for(let f=0;f<=r;f++){let d=f*Math.PI*2/r,p=tf(ua(l,Math.cos(d)),ua(c,Math.sin(d))),x=tf(t,ua(p,i)),g=tf(e,ua(p,o)),m=typeof s=="function"?s(f,p):s;f&&(this.quad(h,x,g,u,m),this.tri(t,x,h,m),this.tri(e,u,g,m)),h=x,u=g}}geometry(t=!1){let e=new wi;if(e.setAttribute("position",new ri(this.p,3)),e.setAttribute("color",new ri(this.c,3)),this.tex&&e.setAttribute("uv",new ri(this.tex,2)),t){e.computeVertexNormals();let i=new Map,s=e.attributes.normal,r=s.array.slice();for(let o=0;o<this.p.length;o+=3){let a=this.p.slice(o,o+3).map(l=>Math.round(l*1e5)).join(",");i.has(a)||i.set(a,[]),i.get(a).push(o)}for(let o of i.values())for(let a of o){let l=0,c=0,h=0;for(let f of o)r[a]*r[f]+r[a+1]*r[f+1]+r[a+2]*r[f+2]<.48||(l+=r[f],c+=r[f+1],h+=r[f+2]);let u=Math.sqrt(l*l+c*c+h*h)||1;s.setXYZ(a/3,l/u,c/u,h/u)}}return e.computeBoundingSphere(),e}mesh(t,e){let i=new Le(this.geometry(!t.isMeshBasicMaterial),t);return e&&e.add(i),i}};function Ti(n,t=0,e=0,i=0){let s=new ei;return n.add(s),s.position.set(t,e,i),s}function ui(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new Yo(i);return s.colorSpace=Xe,s}function Ze(n,t,e){n.beginPath();for(let i=0;i<e.length;i+=2)n.lineTo(e[i],e[i+1]);n.closePath(),n.fillStyle=t,n.fill()}var gs=new k,z_=(n,t)=>t,no=class{constructor(t){this.root=t?Ti(t):new ei,this.mount={side:new k,up:new k,back:new k,work:new k,axes:new ue},this.slope=Ti(this.root),this.roll=Ti(this.slope),this.center=Ti(this.roll,0,.84),this.spin=Ti(this.center),this.frame=Ti(this.spin,0,-.84),this.deck=Ti(this.frame),this.rig=Ti(this.frame),this.body=Ti(this.rig),this.head=Ti(this.body,0,.556,.02),this.head.scale.set(.82,.86,.84),this.limbs=[-1,1].map(e=>({s:e,hip:new k,knee:new k,ankle:new k,boot:Ti(this.rig),shoulder:new k,elbow:new k,wrist:new k})),this.slide=this.tilt=this.lean=this.rise=0}onTrack(t){let{side:e,up:i,back:s,work:r,axes:o}=this.mount,{lo:a,t:l}=Mr(t.rail,t.grind.distance),c=t.rail.path[a],h=t.rail.path[a+1];e.fromArray(c.side).lerp(r.fromArray(h.side),l).normalize(),i.fromArray(c.up).lerp(r.fromArray(h.up),l),s.crossVectors(e,i).normalize(),i.crossVectors(s,e),this.root.quaternion.setFromRotationMatrix(o.makeBasis(e,i,s)),this.root.position.set(t.x,t.course.slope(t.s)+t.h,-t.s).addScaledVector(i,.056)}update(t,e){let i=e>=2?z_:Yt,s=t.course,r=t.air,o=t.grind,a=t.pipe,l=Math.atan((s.center(t.s+1)-s.center(t.s-1))/2),c=t.ramp?s.objects[t.ramp.id]:null,h=(s.slope(t.s+1)-s.slope(t.s-1))*.5,u=0;c&&(u=c.height*(1.75+1.5*(t.s-c.s)/c.len)/c.len),t.rail&&!a&&!t.rail.stunt&&(u=(ln(t.rail,t.s+.16)-ln(t.rail,t.s-.16))/.32);let f=t.rail?.bridge?o.pitch:a?Math.atan(h)+(r?Math.cos(a.angle)*Y(t.vh*.013,-.1,.39):0):r?Y(t.vh*.023,-.24,.32):Math.atan(h+u);this.slide=i(this.slide,t.rail?1:0,19,e),this.rise=i(this.rise,r?1:0,14,e),this.tilt=i(this.tilt,f,18,e);let d=(s.bank(t.x+.1,t.s)-s.bank(t.x-.1,t.s))*5;this.lean=a?a.angle-.045*t.turn*Math.cos(a.angle):i(this.lean,r?t.turn*.09:Math.atan(d)-t.turn*.215,11,e);let p=Math.sin(t.time*5.3),x=Math.abs(t.turn),g=(1-this.rise)*(1-this.slide),m=t.turn*g,v=o?.yaw?Y(o.yaw,-.68,.68):0,_=jf(r||o),y=_?.id,S=_?.weight||0,A=_?.theta||0,T=y&&y!=="barrel"?S:0,C=(r?.gripPose||o?.gripPose||0)*(1-T),b=o?.press||(r?.entryPress||0)*Math.exp(-13*(r?.t||0)),M=a?a.crouch:t.ramp?.pop?.32:0,P=r?Math.max(0,1-(r.t-r.kickTime)*2.8):0,L=y==="hand"||y==="super"||y==="rocket",U=Number.isFinite(t.squat)?t.squat:0,H=Y(.13+t.tuck*.41+x*.21+.42*this.rise+.37*C+.63*U+M+Math.abs(b)*.22+P*.18-(L?.49:.11)*S,0,1),X=r?.edge||0,O=this.slide,J=(a?1.78-t.turn*1.29:2.01-t.turn*.97)+.085*Math.sin(t.time*1.6)+t.brake*.78,z=a?.angle||0;if(this.root.position.set(s.center(t.s)+t.x-.066*Math.sin(z),s.slope(t.s)+t.h+.056*Math.cos(z),-t.s),t.rail?.stunt)this.onTrack(t),this.slope.rotation.x=this.roll.rotation.z=0;else{let q=-l+(o?.yaw||(r?.railYaw?r.railYaw*Math.exp(-10*r.t):0));this.root.rotation.set(0,q,0),this.slope.rotation.x=this.tilt,this.roll.rotation.z=this.lean}let Q=y==="barrel"?A:y==="vortex"?A*2:0,et=r?.spin.duration&&r?.flip.duration?Math.sin(r.flip.angle*.5)*.53:0;this.center.rotation.set((r?.flip.angle||0)+X*.38+(y==="vortex"?.82*S:0),0,C*.34*(1-O)+this.rise*.13*Math.sin((r?.t||0)*4)+Q+et,"ZXY"),this.frame.rotation.set(0,0,b*.45),this.frame.position.set(b*.26,-.84+Math.abs(Math.sin(b*.45))*.65,0),this.spin.rotation.y=Qt(J,Math.PI-.08,t.rail?.loop?O*.21:O)+(r?.spin.angle||o?.spin.angle||0)+this.rise*(.35+C*.31)+X*.84+(y==="vortex"?A:0);let{rig:ft,deck:yt}=this;yt.position.set(0,0,0),yt.rotation.set(0,0,0,"YXZ"),ft.position.set(0,0,0),ft.rotation.set(0,0,0,"ZXY");let Xt=0;if(y==="barrel")this.spin.rotation.y+=.42*S;else if(y==="kick")yt.position.y=-.32*S,yt.rotation.x=A*2,yt.rotation.z=.19*S,ft.position.y=.19*S;else if(y==="heli")yt.position.y=-.31*S,yt.rotation.y=A*3,ft.position.y=.21*S;else if(y==="orbit")yt.position.set(Math.sin(A)*1.17*S,(.63+.23*Math.sin(A*2))*S,Math.cos(A)*1.19*S),yt.rotation.set(A*2,A,.59*Math.sin(A),"YXZ"),ft.position.y=.17*S;else if(y==="super")ft.rotation.z=-1.49*S,ft.position.set(-1.08*S,1.11*S,0),yt.position.set(.99*S,.54*S,.1*S),yt.rotation.z=.1*S;else if(y==="hand"){let q=_.t,nt=Ft(Y(Math.min(q,1-q)*3.13,0,1)),Et=q<.5?nt*Math.PI:oi-nt*Math.PI;ft.rotation.z=Et,ft.position.set(.924*Math.sin(Et),.924*(1-Math.cos(Et))+.25*Math.sin(Et)**2,0),Xt=nt}else y==="rocket"?(ft.position.set(-.26*S,.21*S,0),ft.rotation.z=.15*S,yt.position.set(.59*S,.76*S,.15*S),yt.rotation.z=1.51*S):y==="vortex"&&(yt.position.y=-.26*S,yt.rotation.y=-A*2,yt.rotation.x=A*2,ft.position.y=.18*S);let Kt=.88-.31*H+.009*p,Bt=-.075-.115*H+t.turn*.046,$=-.012-m*.079-t.brake*.09;this.body.position.set($,Kt,Bt),this.body.rotation.set(.24+.46*H+t.turn*.073-.28*Xt,.53-.22*C-.46*Xt+m*.13,-.09-m*.16+v*.18,"YXZ"),this.head.rotation.set(-.19-.34*H,.74-t.turn*.29+v*.34,.04-t.turn*.075,"YXZ"),this.body.updateMatrix();for(let q of this.limbs){let nt=q.s;q.ankle.set(nt*.324,.203,-.023),q.boot.position.copy(q.ankle),q.boot.quaternion.identity(),q.hip.set($+.138*nt,Kt-.015,Bt-.061*nt),q.knee.set(.292*nt+$*.44,Kt*.45+.164,.114+.168*H-.09*nt);let Et=r?.grip==="Melon"||r?.grip==="Stalefish",gt=r?.grip==="Tail grab"||r?.grip==="Nose grab",Ot=(r?.grip==="Tail grab"||r?.grip==="Melon"?-1:1)===nt?C:0,be=.154*O+.14*this.rise;q.shoulder.set(.216*nt,.377,0).applyMatrix4(this.body.matrix),q.wrist.set(Qt(nt*(.59+be-t.tuck*.28)-.15*t.tuck-.105*x,(gt?.8:.06)*nt,Ot),Qt(Kt+.017+.069*p*nt+.14*t.turn*nt+be*1.93+v*nt*.21+(nt<0?.21*C:0)-.09*t.tuck,.08,Ot),Qt(nt<0?.087:.25,Et?-.174:.185,Ot)),Xt&&q.wrist.lerp(gs.set(.31*nt,1.672,0),Xt),y==="super"&&nt===1&&q.wrist.lerp(gs.set(.6,1.78,.16),S),y==="rocket"&&nt===1&&q.wrist.lerp(gs.set(.723,1.19,.16),S),gs.subVectors(q.wrist,q.shoulder);let I=gs.length();gs.normalize(),q.elbow.set(nt*(.47+.27*Ot),-.61+t.tuck*.34+Xt,.42*Ot-.72),q.elbow.addScaledVector(gs,-gs.dot(q.elbow)).normalize();let se=Math.sqrt(Math.max(4e-4,.342**2-(I*.5)**2));q.elbow.multiplyScalar(se).addScaledVector(q.shoulder,.49).addScaledVector(q.wrist,.51)}}};var fa=.073,gi=k,H_=new gi(0,1,0),qc=new gi,tr=new gi,er=new gi,Qs=new gi,dn=new gi,V_=new Ae,G_=new Ae,ef=[];for(let n of[-1,1])for(let t of[-1,1])ef.push(new gi(.9*n,.05,.108*t),new gi(.735*n,-.052,.15*t),new gi(.33*n,.076,.122*t));for(let n of[-1,1])ef.push(new gi(n*.29,.26,-.14));function nm(n,t,e,i,s,r){let{course:o,s:a}=n,l=e.add(dn.set(0,fa,0).applyQuaternion(t.deck)).applyQuaternion(t.surface);l.add(dn.set(o.center(a)+n.x,o.slope(a)+n.h,-a));let c=t.surface.clone().multiply(t.deck);n.air?.special&&(r.deck.localToWorld(l.set(0,fa,0)),r.deck.getWorldQuaternion(c));let h=n.pipe&&t.bank?-Math.sign(t.bank):t.side,u=n.air?.approach?.rail,f=h*((u?5.8:3.05)+1.25*t.severity)+Y(s*.63,-5,5),d=(u?3.65:7.6)+2*t.severity,p=new gi(f,d,-(i*.94+(u?4:1.5))).applyQuaternion(t.surface);p.y+=4*Math.abs(Math.sin(t.bank));let x=new gi(-7.6,h*5.4,h*8.8).multiplyScalar(.72+.45*t.severity).applyQuaternion(t.surface);return{position:l,orientation:c,velocity:p,omega:x,contacts:[]}}function ir(n,t,e,i){let s=-i;if(n.inGap?.(s))return-1/0;let r=e-n.center(s),o=n.bank(r,s);for(let a=t;a<n.objects.length;a++){let l=n.objects[a];if(l.s-s>33)break;l.type==="ramp"&&s<=l.s&&s>=l.s-l.len&&Math.abs(r-l.x)<=l.w*.5+Ki&&(o=Math.max(o,ai(l,s,r)))}return o+n.slope(s)}function W_(n,t){let{position:e,orientation:i,omega:s,velocity:r}=t,{course:o,first:a}=n,l=0;for(let x of ef){dn.copy(x).applyQuaternion(i),tr.addVectors(e,dn);let g=ir(o,a,tr.x,tr.z)-tr.y;g>l&&(l=g,qc.copy(dn))}if(!l)return 0;tr.addVectors(e,qc);let{x:c,z:h}=tr,u=ir(o,a,c-.1,h)-ir(o,a,c+.1,h),f=ir(o,a,c,h-.1)-ir(o,a,c,h+.1);er.set(Number.isFinite(u)?u:0,.2,Number.isFinite(f)?f:0).normalize(),e.addScaledVector(er,l*er.y);let d=-dn.crossVectors(s,qc).add(r).dot(er);if(d<=0)return 0;dn.crossVectors(qc,er),Qs.copy(dn).applyQuaternion(G_.copy(i).invert()),Qs.set(Qs.x*72,Qs.y*3.42,Qs.z*3.34).applyQuaternion(i);let p=d*(d>1.8?1.46:1)/(1+dn.dot(Qs));return r.addScaledVector(er,p),s.addScaledVector(Qs,p),d}function sm(n,t,e,i){let s={...t,position:t.position.clone(),orientation:t.orientation.clone(),velocity:t.velocity.clone(),omega:t.omega.clone()},{position:r,orientation:o,velocity:a,omega:l}=s;a.multiplyScalar(Math.exp(-i*.35)),a.y-=Te*i,r.addScaledVector(a,i),l.multiplyScalar(Math.exp(-i*.26));let c=l.length();c&&o.premultiply(V_.setFromAxisAngle(dn.copy(l).divideScalar(c),c*i)).normalize();let h=W_(n,s);return h>0&&(h>3&&e-(t.contacts.at(-1)?.time||0)>.17&&(s.contacts=[...t.contacts,{time:e,position:tr.clone(),power:Y(h/15,.24,.88),surface:new Ae().setFromUnitVectors(H_,er),board:!0}]),a.multiplyScalar(Math.exp(-i*1.2-Math.min(.26,h*.022))),l.multiplyScalar(Math.exp(-i*4-Math.min(.31,h*.033)))),s}function rm(n,t,e,i,s){let r=e.localToWorld(new gi(0,fa,0)),o=e.getWorldQuaternion(new Ae),a=Y(r.distanceTo(n.position)*.11,.46,1.3);return r.lerp(n.position,i),r.y+=a*4*i*(1-i),o.slerp(t.orientation,s*s),{position:r,orientation:o,velocity:new gi,omega:new gi,contacts:n.contacts}}var Je=k,Ne=[],ga=[];function ii(n,t){return Ne.push(n),ga.push(t),Ne.length-1}var ar=[ii(9,.15),ii(9,.15)],Yc=[ii(7,.145),ii(7,.145)],ro=ii(6,.211),rn=ii(5,.19),$c=[ii(1.9,.101),ii(1.9,.101)],xa=[ii(1.1,.107),ii(1.1,.107)],On=[ii(5.7,.136),ii(5.7,.136)],ki=[ii(3.2,.102),ii(3.2,.102)],Kc=[ii(1,.085),ii(1,.085)],nr=[ii(.8,.056),ii(.8,.056)],lm=Ne.reduce((n,t)=>n+t,0),Zc=Kc[0],Xc=Ne.slice(0,Zc).reduce((n,t)=>n+t,0),af=ga.slice(0,Zc);for(let n of ki)af[n]=.158;var om=()=>Ne.map(()=>new Je),lr=new Je,oo=new Je,pn=new Je,so=new Je,of=new Ae,nf=new Ae,X_=new Di;function cm(n,t){let e=t.map(c=>new Je(...c)),i=n.reduce((c,h)=>c+Ne[h],0),s=new Je;n.forEach((c,h)=>s.addScaledVector(e[h],Ne[c]/i));let r=new Ht().set(0,0,0,0,0,0,0,0,0),o=e.map(c=>c.sub(s)),a=o.map(()=>new Je);o.forEach(({x:c,y:h,z:u},f)=>{let d=Ne[n[f]],p=new Ht().set(h*h+u*u,-c*h,-c*u,-c*h,c*c+u*u,-h*u,-c*u,-h*u,c*c+h*h);for(let x=0;x<9;x++)r.elements[x]+=d*p.elements[x]}),r.invert();function l(c,h){h.set(0,0,0);for(let u=0;u<n.length;u++)h.addScaledVector(c[n[u]],Ne[n[u]]/i);return h}return{put(c,h,u){for(let f=0;f<n.length;f++)c[n[f]].copy(o[f]).add(s).applyQuaternion(h).add(u)},position(c,h,u){return l(c,u).sub(lr.copy(s).applyQuaternion(h))},project(c,h){l(c,pn),so.set(0,0,0);for(let u=0;u<n.length;u++){let f=n[u],d=a[u].copy(o[u]).applyQuaternion(h);oo.subVectors(c[f],pn),so.addScaledVector(lr.crossVectors(d,oo),Ne[f])}of.copy(h).conjugate(),so.applyQuaternion(of).applyMatrix3(r).applyQuaternion(h),nf.set(so.x*.5,so.y*.5,so.z*.5,1).normalize(),h.premultiply(nf).normalize();for(let u=0;u<n.length;u++)c[n[u]].copy(a[u]).applyQuaternion(nf).add(pn)}}}var Jc=cm([...ar,...Yc,ro],[[-.149,-.015,0],[.149,-.015,0],[-.216,.377,0],[.216,.377,0],[0,.197,0]]),ya=cm([...ki,...Kc,...nr],[[-.324,.203,-.023],[.324,.203,-.023],[-.842,.123,0],[.842,.123,0],[0,.064,-.14],[0,.064,.14]]),lf=[],mn=[],sr=[];function ce(n,t,e,i=e,s=lf){s.push({a:n,b:t,lo:e,hi:i,share:Ne[t]/(Ne[n]+Ne[t])})}for(let n=0;n<2;n++){let t=ar[n],e=Yc[n],i=On[n],s=ki[n],r=$c[n],o=xa[n];ce(t,s,.345,.776),ce(e,o,.205,.681),ce(t,rn,.656,.739),ce(e,rn,.341,.428),ce(i,Kc[n],.542,.786,mn),ce(i,nr[0],.536,.808,mn),ce(i,nr[1],.406,.666,mn),ce(t,nr[0],.4,1.04,mn),ce(t,nr[1],.4,1.04,mn),ce(i,ki[1-n],.61,.93,mn),ce(i,ki[1-n],.275,1.13,sr),ce(s,ro,.37,1.08,sr),ce(s,rn,.39,1.55,sr),ce(s,ar[1-n],.35,1,sr),ce(i,ro,.352,.635),ce(i,rn,.39,1.17),ce(r,ro,.29,.64),ce(r,t,.245,.75),ce(o,ro,.302,1),ce(o,rn,.296,1.14),ce(o,t,.245,1.08),ce(o,i,.235,1.47),ce(t,i,.404),ce(i,s,.388),ce(e,r,.342),ce(r,o,.342)}ce(On[0],On[1],.326,.776);ce(ro,rn,.445,.54);ce(rn,nr[1],.48,1.68,mn);ce(rn,nr[0],.48,1.68,mn);ce(ki[0],ki[1],.32,1.24,sr);mn.push(...lf);sr.push(...lf);var da=new Je;function hm(n){let t=n.p,e=n.loose?sr:mn;if(n.loose){da.set(0,0,1).applyQuaternion(n.body);for(let i=0;i<2;i++){let s=t[On[i]],r=t[ki[i]],o=t[ar[i]],a=lr.addVectors(o,r).multiplyScalar(.5).sub(s).dot(da),l=Math.max(0,a+.015)*.21;s.addScaledVector(da,l),o.addScaledVector(da,-l*.5*Ne[On[i]]/Ne[ar[i]]),r.addScaledVector(da,-l*.5*Ne[On[i]]/Ne[ki[i]])}}for(let i=0;i<e.length;i++){let{a:s,b:r,lo:o,hi:a,share:l}=e[i],c=oo.subVectors(t[r],t[s]),h=c.length();if(!h||h>=o&&h<=a)continue;let u=1-(h<o?o:a)/h;t[s].addScaledVector(c,u*l),t[r].addScaledVector(c,u*(l-1))}Jc.project(t,n.body),n.loose?n.deck.multiplyQuaternions(n.body,n.rigOffset):ya.project(t,n.deck)}function um(n,t,e=0){let{course:i,x:s,s:r,pipe:o}=n,a=o?0:Math.atan((i.center(r+1)-i.center(r-1))*.5),l=o?n.h:i.bank(s,r),c=n.gradeAt(r),h=o?o.angle:Math.atan((i.bank(s+.13,r)-i.bank(s-.13,r))/.26);if(!o)for(let d=n.first;d<i.objects.length;d++){let p=i.objects[d];if(p.s-r>36)break;if(p.type!=="ramp"||r>p.s||p.s-r>p.len||Math.abs(s-p.x)>p.w*.5+Ki)continue;let x=ai(p,r,s);x<=l||(c+=(x-ai(p,r-.12,s))/.12,h=Math.atan((ai(p,r,s+.12)-ai(p,r,s-.12))/.24),l=x)}let u=Math.atan(c),f=e&&!o?4*e:1/0;return t.bank=Y(h,(t.bank||0)-f,(t.bank||0)+f),t.pitch=Y(u,(t.pitch||0)-f,(t.pitch||0)+f),t.surface.setFromEuler(X_.set(t.pitch,-a,t.bank,"YXZ")),l}var rr;function Y_(n,t){let e=rr??(rr=new no);e.update(n,2),e.root.updateMatrixWorld(!0);let i=new Je(n.course.center(n.s)+n.x,n.course.slope(n.s)+n.h,-n.s),s=t.surface.clone().conjugate(),r=(l,c)=>l.applyMatrix4(c.matrixWorld).sub(i).applyQuaternion(s);e.rig.getWorldQuaternion(t.deck).premultiply(s),e.body.getWorldQuaternion(t.body).premultiply(s),ya.put(t.p,t.deck,r(new Je,e.rig)),Jc.put(t.p,t.body,r(new Je,e.body)),r(t.p[rn].set(0,.155,.024),e.head),e.limbs.forEach((l,c)=>{r(t.p[$c[c]].copy(l.elbow),e.rig),r(t.p[xa[c]].copy(l.wrist),e.rig),r(t.p[On[c]].copy(l.knee),e.rig)});for(let l=0;l<12;l++)hm(t);let o=-1/0,a=0;for(let l=0;l<Ne.length;l++){let c=ga[l]-t.p[l].y;c>o&&(o=c,a=l)}for(let l of t.p)l.y+=o;return a}function or(n,t){t.set(0,0,0);let e=n.length===Zc?Xc:lm;for(let i=0;i<n.length;i++)t.addScaledVector(n[i],Ne[i]/e);return t}function am(n){let t=0;for(let e=0;e<n.length;e++)t+=Ne[e]*n[e].lengthSq();return t}function fm(n,t,e,i,s=!1){let r=t.p[e].clone();return r.y=-t.clearance,r.applyQuaternion(t.surface),r.add(lr.set(n.course.center(n.s)+n.x,n.course.slope(n.s)+n.h,-n.s)),{time:t.age,position:r,surface:t.surface,power:i,board:!t.loose&&e>=ki[0],rail:s}}function dm(n,t){let e=n.air,i=n.pipe,s=e?.approach?.rail,r=Math.max(0,-n.vh),o=n.speed,a=e?.flip.duration?e.flip.sign:0,l=e?.spin.duration?e.spin.sign:0,c=Math.sign(t?n.x-t.x:s?-s.dir:n.vx||n.turn||e?.spin.sign||1)||1,h=a?.12+.13*(1-Math.cos(e.flip.angle)):l?.06+.12*Math.sin(e.spin.angle)**2:e?.special?.17:0,u=Y(.016*(o-8)+.023*(r-4)+.098*(e?.edge||0)+h+(t?.31:s?.15:0),.08,1),f=.98+u*2.04,d=Math.abs(n.x)>10?-Math.sign(n.x):c,p={p:om(),v:om(),body:new Ae,deck:new Ae,surface:new Ae,cameraSide:d,severity:u,side:c,duration:f,age:0,distance:0,bounces:0,clearance:0},x=um(n,p);i||(n.h=Math.max(x,n.h),p.clearance=n.h-x);let g=Y_(n,p);p.contacts=[fm(n,p,g,.55+.45*u,!!s)];let m=i&&!s,v=t?Y((n.x-t.x)*3,-4,4)+c*.74:n.vx*.72+c*.72,_=m?-Math.sign(i.angle)*Y(r*.63,6,18):s?-s.dir*5.5:Y(v,-7,7),y=Math.max(6,o*(t?.38:.79));if(u+.018*Math.max(0,o-25)>=.67){let M=ya.position(p.p,p.deck,new Je);p.loose=nm(n,p,M,y,_,rr),p.contacts[0].detached=!0,p.rigOffset=p.body.clone().invert().multiply(p.deck),p.p.length=p.v.length=Zc}p.impacts=p.contacts,p.entrySpeed=Math.hypot(y,_);let S=1.12+4.68*u,A=e?.flip.count&&e.edge?e.flip.sign:0,T=(a||A||-1)*(5.35+u*7.3),C=(m?Math.sign(i.angle):c)*(2.15+u*4.3),b=new Je(T,(l||c)*(l?5.4:1.6+u*2.2),C);p.centroid=or(p.p,new Je),p.loose&&b.multiplyScalar(1.16);for(let M=0;M<p.p.length;M++){let P=p.v[M].crossVectors(b,oo.subVectors(p.p[M],p.centroid));P.x+=_,P.y+=S,P.z-=y}for(let M=0;M<2;M++){let P=M?1:-1;p.v[xa[M]].addScaledVector(lr.set(P*2.8,1.65-P*c,c*2.5),.55+u),p.loose&&p.v[ki[M]].add(lr.set(P*3.3,1.2+P*c*2.1,P*c*3.4).applyQuaternion(p.deck))}return n.fall=p,n.crash=f,n.speed=y,n.vx=m?0:_,n.vh=0,p}function $_(n,t,e,i){let{p:s,v:r}=t,o=t.loose?af:ga,a=am(r),l=-1,c=0;for(let x=0;x<8;x++){for(let g=0;g<s.length;g++){let m=s[g],v=o[g]-m.y-t.clearance;if(v<=0)continue;let _=-r[g].y;_>c&&(c=_,l=g),m.y+=v;let y=e.p[g].x-m.x,S=e.p[g].z-m.z,A=Math.min(1,v*(g>=Kc[0]?.68:.29)/Math.max(1e-5,Math.sqrt(y*y+S*S)));m.x+=y*A,m.z+=S*A}hm(t)}let h=-or(r,pn).y,u=0;for(let x=0;x<s.length;x++)u=Math.max(u,o[x]-s[x].y-t.clearance),r[x].subVectors(s[x],e.p[x]).multiplyScalar(1/i);if(u>0)for(let x of s)x.y+=u;let f=t.contacts.at(-1).time,d=l>=0&&c>2.55&&t.age-f>=.125;if(t.grounded=l>=0&&!t.clearance,l>=0){let x=Y((c-1)*.086,.18,1),g=or(r,pn).y,m=d&&h>1?h*(.26+.23*t.severity)+.47*x:g,v=Math.max(-h,Math.min(4.3,1.22+.58*Math.max(0,h))),_=Math.min(v,Math.max(m,g))-g;for(let y of r)y.y+=_;d&&(t.contacts=[...e.contacts,fm(n,t,l,x)],t.bounces++)}let p=am(r);if(p>a){or(r,pn);let x=(t.loose?Xc:lm)*pn.lengthSq(),g=Math.sqrt(Math.max(0,a-x)/Math.max(1e-6,p-x));for(let m of r)m.sub(pn).multiplyScalar(g).add(pn)}}function K_(n,t,e){let i=n.pipe;if(i.skidFrom!=null){i.slideToWall(n);return}let s=i.direction,r=t*s;i.q+=t*e,i.speed=r;let{x:o,h:a,angle:l}=bi(i.q);i.angle=l,i.energy=r*r/(2*Te)+a-Ut.radius,n.x=o+i.offset,n.h=a,n.vx=s*r*Math.cos(l),n.vh=s*r*Math.sin(l)}var sf=new Je,pa=new Je,rf=new Je;function Z_(n,t,e,i){if(!n.loose||!i||e<1)return;sf.set(t.z/e,0,-t.x/e),or(n.p,rf);let s=0,r=0;for(let h=0;h<n.p.length;h++)pa.crossVectors(sf,oo.subVectors(n.p[h],rf)),s+=Ne[h]*pa.lengthSq(),r+=Ne[h]*pa.dot(n.v[h]);let o=r/s,a=(.4+.32*n.severity)*Xc*i/s,l=Math.sqrt(o*o+Xc*i*(2*e-i)/s),c=Math.min(a,Math.min(l,12,e*1.36)-o);if(!(c<=0))for(let h=0;h<n.p.length;h++)pa.crossVectors(sf,oo.subVectors(n.p[h],rf)),n.v[h].addScaledVector(pa,c)}function J_(n,t,e){let i=n.fall,s=or(t.v,pn),r=Math.hypot(s.x,s.z),o=t.grounded?Math.max(0,Math.cos(t.bank)):0,a=o*(5.4+.11*r),l=r?Math.max(0,1-a*e/r):0;Z_(t,s,r,r*(1-l));let c=s.x*l,h=Y(-s.z*l,0,32);if(n.pipe&&n.pipe.skidFrom==null){let v=n.pipe.direction,_=(n.pipe.ending?-1.1:Ut.flat)-n.pipe.q*v;c=v*Y(c*v,0,Math.max(0,_/e))}if(!n.pipe&&n.course.megaPark)for(let v of n.course.gaps)v.s>=n.s&&(h=Math.min(h,Math.sqrt(18*Math.max(0,v.s-n.s-.55))));let u=o*(1+12/(1+r*r*.12)),f=Math.exp(-e*(.23+u)),d=h*e,p=c*e;for(let v=0;v<t.p.length;v++){let _=t.p[v],y=t.v[v];_.x-=s.x*e,_.z-=s.z*e,y.x=(y.x-s.x)*f+c,y.y=(y.y-s.y)*f+s.y,y.z=(y.z-s.z)*f-h,y.clampLength(0,46)}let x=n.x,g=n.h;if(n.speed=h,n.s+=d,n.pipe)K_(n,c,e);else{let v=n.x+p*Math.cos(t.bank);if(n.x=Y(v,-n.course.half+.05,n.course.half-.05),Math.abs(v)>n.course.half-.05)for(let _ of t.v)_.x-=c*1.25;n.vx=(n.x-x)/e}let m=um(n,t,e);if(!n.pipe){if(i.clearance>0){let v=0,_=t.loose?af:ga;for(let y=0;y<t.p.length;y++)v=Math.max(v,_[y]-t.p[y].y);n.h-=v;for(let y of t.p)y.y+=v}t.clearance=n.h-m>(i.clearance?.08:.18)?n.h-m:0,n.h=m+t.clearance}t.distance=i.distance+Math.hypot(n.x-x,n.h-g,d),t.centroid=or(t.p,new Je)}var ma=.55;function j_(n,t,e){let i=(.55*e)**2,s=t.grounded&&!t.clearance&&n.pipe?.skidFrom==null&&n.speed<.18&&Math.hypot(n.vx,n.vh)<.18&&t.p.every((r,o)=>r.distanceToSquared(n.fall.p[o])<i);if(t.quiet=s?(t.quiet||0)+e:0,t.quiet>=.1){t.stoppedAt=t.age,t.duration=t.age+ma+.24+.17*t.severity;for(let r of t.v)r.set(0,0,0);n.speed=n.vx=n.vh=0,n.pipe&&(n.pipe.speed=0)}else t.duration=Math.max(t.duration,t.age+ma+.42)}function Q_(n,t){let e=n.fall;if(!e.stoppedAt||n.crash>=ma||!n.crash)return;let i=Ft(n.crash/ma),s=i/(t.recovery?.weight??1);rr.update(n,2);let r=rr.rig.getWorldQuaternion(new Ae).premultiply(of.copy(e.surface).invert()),o=(t.recovery?.deck||e.deck).clone().slerp(r,1-s),a=t.recovery?.body.clone()||e.deck.clone().invert().multiply(e.body);if(a.slerp(rr.body.quaternion,1-s),e.recovery={weight:i,deck:o,body:a},e.loose){let l=t.recovery?.from||t.loose;e.recovery.from=l,e.loose=rm(l,t.loose,rr.deck,i,s)}}function tv(n,t,e){let i={...t,age:t.age+e,p:t.p.map(l=>l.clone()),v:t.v.map(l=>l.clone()),deck:t.deck.clone(),body:t.body.clone(),surface:t.surface.clone()},s=Te*Math.cos(i.pitch),r=n.pipe&&Math.abs(i.bank)>.001&&n.pipe.skidFrom==null?n.pipe.speed**2/Ut.radius:0,o=lr.set(-s*Math.sin(i.bank),-s*Math.cos(i.bank)-r,Te*Math.sin(i.pitch)),a=Math.exp(-.36*e);for(let l=0;l<i.p.length;l++)i.v[l].multiplyScalar(a).addScaledVector(o,e),i.p[l].addScaledVector(i.v[l],e);return $_(n,i,t,e),J_(n,i,e),j_(n,i,e),i}function pm(n,t){let e=n.fall,i=e.stoppedAt?{...e,age:e.age+t}:tv(n,e,t);n.fall=i,n.crash=Math.max(0,i.duration-i.age),e.loose&&n.crash>=ma&&(i.loose=sm(n,e.loose,i.age,t)),n.shield=Math.max(n.shield,n.crash+.75),n.turn=Yt(n.turn,0,6,t),n.squat=.78*Ft(Y((.62-n.crash)/.32,0,1)),n.rebound=0,Q_(n,e),i.bounces>e.bounces&&(i.impacts=i.loose?[...i.impacts,i.contacts.at(-1)]:i.contacts),i.loose&&i.loose.contacts!==e.loose.contacts&&(i.impacts=[...i.impacts,i.loose.contacts.at(-1)]);for(let s=e.impacts.length;s<i.impacts.length;s++)n.emit("tumble",i.impacts[s]);n.crash||(n.fall=null,n.vh=n.pipe?n.vh:0,n.impact=.19)}var mm=5.8,cf=6,gm=8,Ei=1/120,ao=class{constructor(t,e=()=>{},i="chill"){this.course=t,this.difficulty=Sn.includes(i)?i:"chill",this.pipe=t.pipe?new Er(t):null,this.flow=t.city?hd():null,this.emit=e,this.time=0,this.x=this.s=this.h=this.vx=this.vh=0,this.speed=this.boardSpeed=11,this.steer=this.tuck=this.brake=this.turn=this.pump=0,this.tour=0,this.squat=0,this.rebound=0,this.air=this.grind=this.rail=this.ramp=null,this.crash=this.shield=this.impact=this.boost=0,this.fall=null,this.fallReason="",this.energy=this.rush=this.combo=this.chain=this.score=0,this.stats={best:0,jumps:0,tricks:0,spins:0,flips:0,grabs:0,airTime:0,rails:0,railTricks:0,rings:0,bolts:0,crashes:0,perfectLandings:0,specials:0,rushes:0,bestName:"",bestMove:0,bestList:[],combo:0,boosts:0,topSpeed:0},this.parkStats=t.megaPark?{loops:0,spirals:0,gold:0,gaps:0,perfect:0}:null,this.finished=!1,this.tail=0,this.taps=Object.fromEntries(["jump",...Ds].map(s=>[s,0])),this.collected=new Set,this.first=0,this.bankLock=0,this.bank={pool:0,links:0,queued:!1,best:0,total:0,count:0},this.lastName="",this.stale=0,this.spent=Object.fromEntries(Ds.map(s=>[s,!1])),this.lastBolt=-50,this.boltStreak=0}get endless(){return!!this.flow||!!this.pipe?.endless}get bankMultiplier(){return Math.min(gm,this.bank.links)}get atStake(){return this.bank.pool*this.bankMultiplier}settleBank(t="manual"){let e=this.bank,i=this.atStake,s=e.links;e.pool=e.links=0,e.queued=!1,i&&(t==="miss"?this.emit("bankLost",{pts:i,links:s}):(this.score+=i,e.total+=i,e.best=Math.max(e.best,i),e.count++,this.emit("banked",{pts:i,links:s,reason:t})))}press(t,e){if(!(this.finished||this.crash)){if(this.air&&Xn(this)&&(t==="down"&&Yf(this,Ds.some(i=>e?.[i])),Ds.includes(t)&&Uh(this.air,this.remainingAir)),t==="bank"){this.air||this.rail?this.bank.queued=!this.bank.queued:this.settleBank();return}if(t==="grind"){this.pipe?.multi?this.pipe.requestRail(this):this.flow&&(this.flow.armed=!this.flow.armed);return}if(t==="jump"&&this.rail?.bridge&&(this.grind.hopOnJump=e&&!!e.grind),t==="jump"&&this.air?.approach){this.air.charged||this.emit("railCharge"),this.air.charged=!0;return}if(this.pipe&&(t==="left"||t==="right")&&this.pipe.steer(this,t==="left"?-1:1),t in this.spent&&(this.spent[t]=!1),!(t==="jump"&&this.air&&(this.air.boosted||this.remainingAir<.065))){if(this.air&&($n[t]||t==="wild")){if(this.difficulty==="pro"&&this.air.special)return;this.air.queue.length<(Xn(this)?1:4)&&this.air.queue.push(t)}else if(t in this.taps){let i=this.air&&["front","flip","spin"].includes(t),s=this.pipe&&!this.air&&!this.rail&&this.pipe.sweetSpot;this.taps[t]=t==="jump"?.16:s?1.45:i?this.difficulty==="pro"?.12:.83:.37}}}}gradeAt(t){let e=this.course;return .5*(e.slope(t+1)-e.slope(t-1))}get velocity(){return Math.round(this.boardSpeed*3.6)}get timer(){return this.chain/mm}get multiplier(){return Math.max(1,this.combo)*(this.rush?2:1)}get remainingAir(){let t=this.pipe?Ut.radius:this.air?.surface??this.course.bank(this.x,this.s),e=this.vh-(this.air?.rise||0),i=this.pipe?this.h-t:Math.max(0,this.h-t);return(e+Math.sqrt(Math.max(0,e*e+2*Te*i)))/Te}gain(t){this.rush>0||this.finished||(this.energy=Math.min(1,this.energy+t),this.energy>=1&&(this.rush=cf,this.stats.rushes++,this.energy=0,this.emit("rush")))}award(t,e,i={}){i.plain||(this.combo=Math.min(this.pipe||this.flow?10:5,this.combo+1),this.chain=mm),this.stats.best=Math.max(this.stats.best,this.combo);let s=Math.round(e*this.multiplier);if(this.score+=s,i.wall&&i.moves&&(this.pipe.points+=s,this.pipe.bestPoints=Math.max(this.pipe.bestPoints,this.pipe.points)),s>this.stats.bestMove&&(this.stats.bestMove=s,this.stats.bestName=t,this.stats.bestList=i.parts||[t]),this.emit("score",{name:t,pts:s,multiplier:this.multiplier,...i}),i.wall&&i.moves){let r=i.wall.count;(r===3||r%5===0||r===this.pipe.walls)&&this.emit("linked",i.wall)}}launch(t,e,i=!1,s=null){this.rail=this.grind=this.ramp=null,this.air=Ya(t,i),kh(this.air),this.pipe||(this.air.s=this.s,this.air.gradeSpeed=this.speed*this.gradeAt(this.s)),this.air.velocity=e,this.vh=e,this.taps.jump=0,this.impact=0,s?this.emit("railPop",s):(this.stats.jumps++,this.emit("jump",{kind:t,pop:i}))}airBoost(){let t=this.air;if(!t||t.approach||t.boosted||t.t<.1||this.remainingAir<.065)return;t.boosted=!0,t.kickTime=t.t,this.pipe&&this.vh<0&&(t.recoveryAngle=this.pipe.angle),this.taps.jump=0;let e=this.pipe?Ut.radius+Ut.boostedMax:t.gap?47:t.kind==="xl"?21:14.8,i=Math.sqrt(Math.max(0,2*Te*(e-this.h))),s=this.vh;this.vh=Math.max(this.vh,Math.min(i,Math.max(7.35,this.vh+4.25))),this.vh>s&&kh(t),this.stats.boosts++,this.emit("airBoost")}countTricks(t){this.stats.spins+=t.spin.count,this.stats.flips+=t.flip.count,this.stats.grabs+=t.grabs.length,this.stats.specials+=t.tricks.length}land(){let t=this.air,e=t.spin.count,i=t.flip.count,s=t.combo;if(this.flow&&!s&&!t.pop&&t.t<.48&&!this.pipe&&!t.gap){this.air=null,this.vh=0;return}let r=Xa(this);if(Ls(r)){this.wipeout(r);return}let o=r==="perfect";o&&this.stats.perfectLandings++;let a=Eo(t),l=a.join(" + "),c=Bh(t);this.countTricks(t),this.stats.railTricks+=t.entry?.railMoves??t.entry?.count??0,this.stats.tricks+=s,this.stats.combo=Math.max(this.stats.combo,s);let h=Math.abs(this.vx)<4.5&&!t.flip.duration&&!t.spin.duration&&!t.special,u=s>0&&l!==this.lastName;t.entry?.stunt&&(this.stats.rails++,this.parkStats[t.entry.stunt.loop?"loops":"spirals"]++,t.entry.sweet&&this.parkStats.gold++),t.gap&&(this.parkStats.gaps++,t.rings===3&&this.parkStats.perfect++);let f=this.pipe?.link(this,t,h,u);if(this.flow&&ud(this,t),!f&&!this.parkStats&&(e&&(this.spent.spin=!0),i&&(this.spent.flip=this.spent.front=!0),t.grip&&(this.spent.grab=!0),t.tricks.length)){this.spent.wild=!0;for(let m of t.tricks)this.spent[m.id]=!0}this.stale=s&&!u?Math.min(3,this.stale+1):0;let d=f?f.scale:t.kind==="ollie"?.36:t.kind==="bank"?.78:1,p=t.gap?t.rings*350+(t.rings===3?1250:0):t.hoop?350:0,x=Math.round(d*(t.t*62+(f?f.bonus:t.pop?140:0)+p+$a(t))*(u?1.28:1-this.stale*.17)*(h?1.13:1)*(o?1+.25:1)),g=f?0:Math.max(0,-this.vh);this.rebound=f?.18:Y(g*.096,.12,1.24),!f&&!h&&(this.speed*=1-Y(g*.006,.018,.12)),this.vx*=h?.82:.66,h&&s>0&&(this.pump=Math.min(3.1,1.2+s*.31)),this.impact=f?.21:Y(g*.083,.18,1),this.vh=0,this.air=null,this.emit("land",{clean:h,big:t.t>1.4,perfect:o}),(f||s||t.pop||t.kind==="ramp"||t.kind==="mega"||t.kind==="xl"||t.hoop)&&(this.award(c,x,{parts:a,moves:s,style:u,clean:h,perfect:o,wall:f,plain:!s&&(!!this.flow||!!f||!t.hoop&&!t.pop),ring:t.hoop,gap:t.gap,rings:t.rings,stunt:t.entry?.stunt,gold:t.entry?.sweet,time:t.t+(t.entry?.airTime||0),pop:t.pop}),this.gain(d*(.035+Math.min(4,s)*.043+(u?.04:0)+(t.hoop?.05:0))),this.lastName=l),s>0?(this.bank.pool+=Math.round(x/gm),this.bank.links++,this.bank.queued&&this.settleBank("landing")):this.settleBank("miss")}exitRail(t){let e=this.rail,i=this.grind;this.award(e.curve?"Rainbow slide":"Boardslide",155+24*(this.s-e.s)),this.gain(.2),this.stats.rails++;let s=(ln(e,this.s+.15)-ln(e,this.s-.15))/.3,r=t?Y(this.speed*s*.42,-1.2,1.45):0;this.launch("rail",(t?7.9:4.5)+r,t),Tr(this.air,i)}slam(t){this.wipeout("obstacle",t)}wipeout(t,e=null){let i=this.pipe,s=this.flow?.moves||i?.moves||this.combo,r=!!this.air?.approach,o=this.atStake,a=dm(this,e);this.settleBank("miss"),this.flow&&(this.flow.moves=0,this.flow.armed=!1,this.flow.next=null,i&&this.flow.walls++),i&&(i.moves=i.points=i.streak=i.buffered=i.pop=0,i.pumped=i.armed=i.autoRail=!1,i.target=3.5),this.fallReason=t,this.shield=a.duration+.75,this.grind=this.rail=this.ramp=this.air=null,this.pump=this.rush=this.combo=this.chain=this.boost=0,this.bankLock=0;for(let l in this.taps)this.taps[l]=0;this.energy*=.6,this.stats.crashes++,a.info={reason:t,lost:s,rail:r,bonus:o,severity:a.severity,duration:a.duration,detached:!!a.loose},this.emit("crash",a.info)}pickup(t){this.collected.add(t.key),t.type==="bolt"?(this.boltStreak=this.time-this.lastBolt<.62?this.boltStreak+1:0,this.lastBolt=this.time,this.stats.bolts++,this.score+=65*this.multiplier,this.emit("bolt",{seq:this.boltStreak%6,object:t,pts:65*this.multiplier}),this.gain(.047)):t.type==="hoop"?(this.air&&(this.air.hoop=!0,this.air.gap&&this.air.rings++),this.stats.rings++,this.emit("hoop",{object:t}),this.gain(.1)):t.type==="boost"&&(this.boost=2.8,this.score+=120*this.multiplier,this.emit("boost"),this.gain(.13))}step(t,e={}){if(this.finished){if(this.tail>2)return;this.tail+=t,this.s+=this.speed*t,this.speed=Yt(this.speed,0,1.7,t),this.vx=Yt(this.vx,0,7,t),this.pipe&&(this.pipe.speed=Math.abs(this.vx),this.turn=Yt(this.turn,0,7,t),this.pipe.angle=Yt(this.pipe.angle,0,7,t),this.pipe.crouch=Yt(this.pipe.crouch,0,7,t),this.x+=this.vx*t),this.h=Yt(this.h,this.course.bank(this.x,this.s),7,t),this.brake=Yt(this.brake,1,7,t);return}let i=this.course;this.time+=t;for(let f of Ds)e[f]||(this.spent[f]=!1);this.air&&this.taps.jump&&this.airBoost(),this.pump*=Math.exp(-t*1.42),this.rebound-=(this.squat*12+this.rebound*8)*t,this.squat+=this.rebound*t*11;let s=(this.pipe||this.parkStats)&&(this.air||this.rail)&&this.rush>0;this.rush=Math.max(s?.01:0,this.rush-t);for(let f of["boost","impact","bankLock","shield"])this[f]=Math.max(0,this[f]-t);!this.flow&&!this.pipe&&!this.air&&!this.rail&&(this.chain=Math.max(0,this.chain-t),this.chain||(this.combo=0,this.bank.links&&this.settleBank("coast")));let r=this.crash?0:+!!e.right-+!!e.left,o=this.bankLock>0?-Math.sign(this.x)*.78:r;this.steer=Yt(this.steer,o,16,t),this.tuck=Yt(this.tuck,e.up&&!this.crash?1:0,10,t),this.brake=Yt(this.brake,e.down&&!this.crash?1:0,10,t),this.fall||this.advanceSpeed(e,t);let a=this.flow?So(this):0,l=this.s,c=i.center(this.s)+this.x,h=i.slope(this.s)+this.h;this.fall?pm(this,t):this.rail?.stunt?td(this,e,t):(this.air?.approach?ad(this,this.air.approach,t):this.rail?.bridge?this.s=Math.min(this.rail.s+this.rail.len,this.s+this.speed*t):this.s+=this.speed*t,this.score+=(this.s-l)*1.5,this.pipe?this.pipe.step(this,e,t):this.park(e,t,l,o,r));let u=Math.hypot(i.center(this.s)+this.x-c,i.slope(this.s)+this.h-h,this.s-l);this.boardSpeed=this.fall?.stoppedAt?0:Yt(this.boardSpeed,u/t,16,t),this.stats.topSpeed=Math.max(this.velocity,this.stats.topSpeed);for(let f in this.taps)this.taps[f]=Math.max(0,this.taps[f]-t);this.flow?(this.flow.distance+=So(this)-a,this.fall||dd(this,e,t)):!this.fall&&(this.pipe?this.pipe.done:this.s>=i.length&&!this.air)&&(this.settleBank("finish"),this.finished=!0,this.score=Math.round(this.score),this.emit("finish"))}advanceSpeed(t,e){if(this.rail?.bridge||this.rail?.stunt||this.air?.approach)return;let i=this.course;if(this.pipe&&!(this.flow&&this.pipe.ending)){let s=(i.city?.speed??i.speed)+this.tuck*2.5-this.brake*4+(this.rush?2:0);this.speed=Yt(this.speed,s,this.air?.24:1.3,e)}else if(this.air)this.speed/=1+e*46e-5*this.speed;else{let s=-this.gradeAt(this.s),r=this.turn*this.turn*(1.5+this.speed*.05),o=i.speed+this.tuck*4-this.brake*10+(this.rush?6:this.boost?5:0)+(s-.218)*21+this.pump-r,a=this.rush||this.boost||t.down?3.3:1.18;this.speed+=Y((o-this.speed)*a,-18,12)*e}}park(t,e,i,s,r){let o=this.course;if(this.rail)this.x=Yt(this.x,this.rail.x,23,e),this.vx=0,this.h=Math.min(this.h+17*e,ln(this.rail,this.s)),wr(this,t,e),(this.taps.jump||this.s>this.rail.s+this.rail.len)&&this.exitRail(!!this.taps.jump);else{if(this.air){let f=s?1.46:.32;this.vx=Yt(this.vx,s*8.3,f,e)}else{let f=Y(this.speed*.58,7.5,13.4)*(1-.24*this.brake),d=o.megaPark&&!s&&Math.abs(this.x)<7&&o.tracks.some(m=>m.s>=i&&m.s-this.s<23),p=d?Y(-this.x*6.5,-f,f):s*f,x=d?12:r?8.8:7.6,g=Y((p-this.vx)*x,-46,46);this.vx+=g*e}this.x=Y(this.x+this.vx*e,-o.half,o.half)}let a=Y(this.vx/13,-1,1);this.turn=Yt(this.turn,this.air?a:a*.68+this.steer*.32,10,e);let l=o.objects;for(;l[this.first]?.s<this.s-32;)this.first++;let c=null,h=o.bank(this.x,this.s),u=0;for(let f=this.first;f<l.length;f++){let d=l[f],p=d.s-this.s,x=Math.abs(d.x-this.x);if(p>(o.megaPark?34:25))break;if(!this.collected.has(d.key)){if(d.type==="stunt"&&!this.rail&&p<=19&&i<=d.s){if(p<=0&&Math.abs(this.x)<4.5&&this.h<=.25){Qf(this,d);return}}else if(d.gap&&d.type==="ramp"&&p<=0&&i<=d.s){if(ed(this,d,this.ramp?.pop||this.taps.jump>0),this.fall)return;c=null}else if(d.type==="ramp"&&!this.rail&&x<=d.w/2+Ki&&p<=d.len&&i<=d.s){c=d;let g=ai(d,this.s,this.x);if(p<=0&&g>(o.city?h+.2:.2)&&(!this.air||this.h<=g+.16)){if(this.air&&this.land(),this.crash)return;this.h=g;let m=this.ramp?.pop||this.taps.jump>0,v=1.75*g/d.len,_=(d.xl?3.4:d.mega?1.28:1.06)+(m?1.38:0);this.speed/=Math.hypot(1,v);let y=this.speed*v+_;this.launch(d.xl?"xl":d.mega?"mega":"ramp",y,m),c=null}else p>0&&(h=Math.max(h,g))}else if(d.type==="rail"&&!this.rail&&this.vh<=0&&x<1.5&&p<3.6&&p>-d.len+2){let g=ln(d,this.s);if(p<=-.68&&(!this.air||this.h<g-.23))continue;if(this.h>g+.18){u=g+.18;continue}if(this.air&&this.land(),this.crash)return;this.rail=d,this.grind=Kn(),this.ramp=null,this.h=Math.min(this.h+17*e,g),this.collected.add(d.key),this.emit("rail")}else if(d.type==="bolt"&&x<1.52&&Math.abs(p)<1.05&&Math.abs(this.h+.95-d.h)<1.85)this.pickup(d);else if(d.type==="hoop"&&this.air&&Math.abs(p)<.72&&Math.hypot(x,this.h+.9-d.h)<d.radius+.55)this.pickup(d);else if(d.type==="boost"&&p<=0&&p>-d.len&&x<=d.w/2&&this.h<.5)this.pickup(d);else if((d.type==="pine"||d.type==="log")&&!this.shield&&!this.rush&&Math.abs(p)<1&&x<d.radius&&this.h<d.height){this.slam(d),this.collected.add(d.key);return}}}if(this.air){let f=this.air;if(f.s!==this.s){let d=this.vh+f.gradeSpeed;this.h+=d*e-.5*Te*e*e+o.slope(f.s)-o.slope(this.s),f.s=this.s,f.gradeSpeed=this.speed*this.gradeAt(this.s),this.vh=d-Te*e-f.gradeSpeed}if(Xn(this)){let d=Math.max(h,u),p=(d-(f.surface??d))/e;f.rise=p>0&&p<12?p*Y(-this.vh/2,0,1):0,f.surface=d}if(Ka(this,t,e),this.h<=h&&(this.h=h,this.land(),this.fall))return}if(!this.air&&!this.rail){if(this.s>=o.length&&!this.flow)return;if(o.city&&this.s>=o.pipeStart){this.h=h,this.ramp=null;return}this.h>h+.28?this.launch("bank",3.7):(this.h=h,c?(this.ramp?.id!==c.key&&(this.ramp={id:c.key,pop:!1}),this.taps.jump&&(this.ramp.pop=!0),this.taps.jump=0):(this.ramp=null,Math.abs(this.x)>=o.half-.05?(this.vx=-Math.sign(this.x)*10.8,this.bankLock=.77,this.launch("bank",7.45)):this.taps.jump&&this.launch("ollie",6.1)))}}};var jc=new Uint8Array(4096);for(let n=0;n<jc.length;n++){let t=n/(jc.length-1);jc[n]=Math.round(255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055))}var lo=n=>jc[Math.min(4095,n*4095|0)],xs=(n,t,e)=>4278190080|e<<16|t<<8|n,co=(n,t,e)=>n+((t-n)*e>>8)&255,hf=(n,t,e)=>{let i=document.createElement("canvas");i.width=t,i.height=e;let s=i.getContext("2d",{willReadFrequently:!0});return s.imageSmoothingQuality="high",s.drawImage(n,0,0,t,e),new Uint32Array(s.getImageData(0,0,t,e).data.buffer)},uf=new ue,xm=new ue,ym=new ue,ev=new Ht,_m=new k,_a=new k,vm=new qt,ho=class{constructor(t){this.ctx=t.getContext("2d",{alpha:!1}),this.canvas=t,this.cache=new WeakMap,this.indexed=new WeakMap,this.info={render:{calls:0,triangles:0,frame:0}},this.translucent=[],this.frustum=new hs,this.bounds=new Wi,this.draw=e=>{if(e.isMesh)if(e.isInstancedMesh)for(let i=0;i<e.count;i++)e.getMatrixAt(i,uf),xm.multiplyMatrices(e.matrixWorld,uf),e.instanceColor&&e.getColorAt(i,vm),this.mesh(e,xm,e.instanceColor?vm:e.material.color);else this.mesh(e,e.matrixWorld,e.material.color)}}setSize(t,e){this.width===t&&this.height===e||(this.canvas.width=this.width=t,this.canvas.height=this.height=e,this.image=this.ctx.createImageData(t,e),this.buffer=new Uint32Array(this.image.data.buffer),this.depth=new Float32Array(t*e),this.sky=null)}backdrop(t){let e=this.width,i=this.height,s=Math.ceil(e/t.repeat.x),r=Math.ceil(i/t.repeat.y);(this.sky!==t.image||this.sw!==s||this.sh!==r)&&(this.sky=t.image,this.skyData=hf(this.sky,s,r),this.sw=s,this.sh=r);let o=Y(Math.round(s*t.offset.x),0,s-e),a=Math.round(r*(1-t.offset.y-t.repeat.y));this.skyStart=o+a*s;let l=Math.min(i,r-a);for(let c=0;c<l;c++){let h=o+Math.max(0,c+a)*s;this.buffer.set(this.skyData.subarray(h,h+e),c*e)}this.buffer.fill(xs(this.fr,this.fg,this.fb),l*e)}horizon(t,e){let{width:i,height:s,buffer:r,depth:o,focal:a,sw:l,sh:c,skyData:h,skyStart:u}=this,f=Math.hypot(1,.5*i/a,.5*s/a)/t;for(let d=0;d<s;d++){let p=u+d*l;if(p<0||p+i>l*c)continue;let x=1+((d-s*.5)/a)**2;for(let g=0,m=i*d;g<i;g++,m++){let v=o[m];if(!v||v>=f)continue;let _=Math.sqrt(x+((g-i*.5)/a)**2)/v;if(_<=t)continue;let y=h[p+g];if(_>=e){r[m]=y;continue}let S=(_-t)/(e-t),A=Math.round(256*S*S*(3-2*S)),T=r[m];r[m]=xs(co(T&255,y&255,A),co(T>>8&255,y>>8&255,A),co(T>>16&255,y>>16&255,A))}}}render(t,e){t.updateMatrixWorld(),e.updateMatrixWorld(),this.info.render.frame++,this.info.render.calls=0,this.info.render.triangles=0,this.camera=e,this.frustum.setFromProjectionMatrix(uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.focal=e.projectionMatrix.elements[5]*.5*this.height,this.fr=lo(t.fog.color.r),this.fg=lo(t.fog.color.g),this.fb=lo(t.fog.color.b),this.near=t.fog.near,this.span=t.fog.far-t.fog.near,this.backdrop(t.background),this.depth.fill(0);let i=t.children.find(r=>r.isDirectionalLight);_m.copy(i.position).normalize().transformDirection(e.matrixWorldInverse);let s=t.userData.horizon;this.translucent.length=0,t.traverseVisible(r=>{if(!(!r.isMesh||r.frustumCulled&&!this.frustum.intersectsObject(r))){if(s&&r.frustumCulled&&!r.isInstancedMesh&&r.geometry.attributes.position.count>600){r.geometry.boundingBox||r.geometry.computeBoundingBox();let o=this.bounds.copy(r.geometry.boundingBox).applyMatrix4(r.matrixWorld);if(o.distanceToPoint(e.position)>s.y||!this.frustum.intersectsBox(o))return}r.material.transparent?this.translucent.push(r):this.draw(r)}}),s&&this.horizon(s.x,s.y);for(let r of this.translucent)this.draw(r);this.ctx.putImageData(this.image,0,0)}mesh(t,e,i){let s=t.geometry,r=t.material;this.additive=r.blending===qs,s.index&&(this.indexed.has(s)||this.indexed.set(s,s.toNonIndexed()),s=this.indexed.get(s));let o=s.attributes.position.array,a=s.attributes.color?.array,l=s.attributes.uv?.array,c=s.attributes.normal?.array,h=ym.multiplyMatrices(this.camera.matrixWorldInverse,e).elements,u=!!(c&&r.isMeshLambertMaterial),f=u?ev.getNormalMatrix(ym).elements:null;if(this.info.render.calls++,this.info.render.triangles+=o.length/9,this.texture=null,this.opacity=r.opacity,this.depthWrite=r.depthWrite,this.alphaTest=r.alphaTest*255,this.snow=!1,this.mipScale=0,r.map&&l){let T=r.map.image;this.snow=r.map.wrapS===rs,this.mipScale=r.userData.mipScale||0;let C=this.snow?512:T.width,b=this.snow?512:T.height;if(!this.cache.has(T)){let M=this.snow||this.mipScale?[512,256,128].map(P=>hf(T,P,P)):hf(T,C,b);if(this.snow)for(let P of M)for(let L=0;L<P.length;L++){let U=Y(((P[L]&255)-217)*.61|0,-53,10);P[L]=U+(U>>1)*256+(U>>2)*65536}this.cache.set(T,M)}(this.snow||this.mipScale)&&(this.mips=this.cache.get(T)),this.texture=this.snow||this.mipScale?this.mips[0]:this.cache.get(T),this.tw=C,this.th=b}let d=i.r,p=i.g,x=i.b,g=this.width,m=this.height,v=g*.5,_=m*.5,y=this.focal,S=v/y,A=_/y;for(let T=0,C=0;T<o.length;T+=9,C+=6){let b=o[T],M=o[T+1],P=o[T+2],L=o[T+3],U=o[T+4],H=o[T+5],X=o[T+6],O=o[T+7],J=o[T+8],z=-h[2]*b-h[6]*M-h[10]*P-h[14],Q=-h[2]*L-h[6]*U-h[10]*H-h[14],et=-h[2]*X-h[6]*O-h[10]*J-h[14];if(z<=.08&&Q<=.08&&et<=.08||z>238&&Q>238&&et>238)continue;let ft=h[0]*b+h[4]*M+h[8]*P+h[12],yt=h[0]*L+h[4]*U+h[8]*H+h[12],Xt=h[0]*X+h[4]*O+h[8]*J+h[12];if(ft<-S*z&&yt<-S*Q&&Xt<-S*et||ft>S*z&&yt>S*Q&&Xt>S*et)continue;let Kt=h[1]*b+h[5]*M+h[9]*P+h[13],Bt=h[1]*L+h[5]*U+h[9]*H+h[13],$=h[1]*X+h[5]*O+h[9]*J+h[13];if(Kt<-A*z&&Bt<-A*Q&&$<-A*et||Kt>A*z&&Bt>A*Q&&$>A*et)continue;let q=z<=.08||Q<=.08||et<=.08,nt=1/z,Et=1/Q,gt=1/et,Ot=v+ft*y*nt,be=_-Kt*y*nt,I=v+yt*y*Et,se=_-Bt*y*Et,kt=v+Xt*y*gt,It=_-$*y*gt,St=(I-Ot)*(It-be)-(kt-Ot)*(se-be);if(!q&&Math.abs(St)<.23)continue;let le=1;if(u){let V=c[T]+c[T+3]+c[T+6],xt=c[T+1]+c[T+4]+c[T+7],tt=c[T+2]+c[T+5]+c[T+8];_a.set(f[0]*V+f[3]*xt+f[6]*tt,f[1]*V+f[4]*xt+f[7]*tt,f[2]*V+f[5]*xt+f[8]*tt).normalize(),St>0&&_a.negate(),le=.48+.22*_a.y+.82*Math.max(0,_a.dot(_m))+.2*Math.max(0,-_a.z)}let vt=d*le,Vt=p*le,me=x*le;a&&(this.snow?(vt*=(a[T]+a[T+3]+a[T+6])/3,Vt*=(a[T+1]+a[T+4]+a[T+7])/3,me*=(a[T+2]+a[T+5]+a[T+8])/3):(vt*=a[T],Vt*=a[T+1],me*=a[T+2]));let re=(z+Q+et)/3,R=Y((re-this.near)/this.span,0,1),w=R*R*(3-2*R),B=Math.round(lo(vt)*(1-w)+this.fr*w),K=Math.round(lo(Vt)*(1-w)+this.fg*w),Z=Math.round(lo(me)*(1-w)+this.fb*w);if(this.red=B,this.green=K,this.blue=Z,this.fill=this.snow?xs(Math.min(B,245),Math.min(K,250),Math.min(Z,253)):xs(B,K,Z),this.useTex=!!this.texture&&(!this.snow||re<53),this.useTex&&this.snow){let V=re>28?2:re>14?1:0;this.tw=512>>V,this.texture=this.mips[V]}if(this.mipScale){let V=re/this.mipScale,xt=V>47?2:V>24?1:0;this.tw=512>>xt,this.texture=this.mips[xt]}if(this.texFog=this.useTex&&!this.snow?w:0,q){let V=[[ft,Kt,z,l?.[C]||0,l?.[C+1]||0],[yt,Bt,Q,l?.[C+2]||0,l?.[C+3]||0],[Xt,$,et,l?.[C+4]||0,l?.[C+5]||0]];this.clip(V);continue}this.useTex?this.tri(Ot,be,nt,I,se,Et,kt,It,gt,l[C]*nt,l[C+1]*nt,l[C+2]*Et,l[C+3]*Et,l[C+4]*gt,l[C+5]*gt):this.tri(Ot,be,nt,I,se,Et,kt,It,gt,0,0,0,0,0,0)}}clip(t){let e=[],i=t[2];for(let o of t){if(o[2]>.08!=i[2]>.08){let a=(.08-i[2])/(o[2]-i[2]);e.push(o.map((l,c)=>i[c]+a*(l-i[c])))}o[2]>.08&&e.push(o),i=o}let s=[],r=e.map(([o,a,l,c,h])=>(s.push(c/l,h/l),[this.width*.5+this.focal*o/l,this.height*.5-this.focal*a/l,1/l]));for(let o=2;o<r.length;o++)this.tri(...r[0],...r[o-1],...r[o],s[0],s[1],...s.slice(2*o-2,2*o+2))}tri(t,e,i,s,r,o,a,l,c,h,u,f,d,p,x){let g=s-t,m=r-e,v=a-t,_=l-e,y=g*_-v*m;if(Math.abs(y)<.23)return;let S=Math.max(0,Math.ceil(Math.min(e,r,l)-.5)),A=Math.min(this.height,Math.ceil(Math.max(e,r,l)-.5));if(S>=A)return;let T=((o-i)*_-(c-i)*m)/y,C=(g*(c-i)-v*(o-i))/y,b=t,M=e,P=this.width,L=0,U=0,H=0,X=0,O=this.useTex?this.texture:null,J=this.fr*this.texFog,z=this.fg*this.texFog,Q=this.fb*this.texFog;O&&(L=((f-h)*_-(p-h)*m)/y,U=((d-u)*_-(x-u)*m)/y,H=(g*(p-h)-v*(f-h))/y,X=(g*(x-u)-v*(d-u))/y);let et;e>r&&(et=t,t=s,s=et,et=e,e=r,r=et),r>l&&(et=s,s=a,a=et,et=r,r=l,l=et),e>r&&(et=t,t=s,s=et,et=e,e=r,r=et);let ft=(a-t)/(l-e),yt=(s-t)/(r-e||1),Xt=(a-s)/(l-r||1),Kt=this.fill,Bt=this.depth,$=this.buffer,q=this.tw,nt=this.th,Et=this.snow,gt=this.opacity,Ot=this.alphaTest,be=this.depthWrite,I=this.red,se=this.green,kt=this.blue,It=this.mipScale,St=I-J|0,le=se-z|0,vt=kt-Q|0,Vt=xs(J|0,z|0,Q|0);for(let me=S;me<A;me++){let re=me+.5,R=t+(re-e)*ft,w=re<r?t+(re-e)*yt:s+(re-r)*Xt,B=Math.max(0,Math.ceil(Math.min(R,w)-.5)),K=Math.min(P,Math.ceil(Math.max(R,w)-.5));if(K<=B)continue;let Z=B+.5-b,V=re-M,xt=me*P+K,tt=i+Z*T+V*C,ht=me*P+B;if(!O&&gt===1)for(;ht<xt;ht++,tt+=T)Bt[ht]<tt&&($[ht]=Kt,Bt[ht]=tt);else if(O&&It){let _t=h+Z*L+V*H,it=u+Z*U+V*X,lt=q-1;for(;ht<xt;ht++,tt+=T,_t+=L,it+=U){if(Bt[ht]>=tt)continue;let bt=q/tt,mt=O[(_t*bt&lt)+(~(it*bt)&lt)*q];mt>>>24<100||($[ht]=Vt+((mt&255)*St>>8)+((mt>>>8&255)*le&65280)+(((mt>>>16&255)*vt&65280)<<8),Bt[ht]=tt)}}else if(O&&Et){let _t=h+Z*L+V*H,it=u+Z*U+V*X;for(;ht<xt;ht++,tt+=T,_t+=L,it+=U){if(Bt[ht]>=tt)continue;let lt=q/tt,bt=q-1;$[ht]=Kt+O[(_t*lt&bt)+(-it*lt&bt)*q],Bt[ht]=tt}}else{let _t=h+Z*L+V*H,it=u+Z*U+V*X;for(;ht<xt;ht++,tt+=T,_t+=L,it+=U){if(Bt[ht]>=tt)continue;let lt=255,bt=Kt;if(O){let mt=Y(q*_t/tt|0,0,q-1),ct=Y(nt*(1-it/tt)|0,0,nt-1),Gt=O[ct*q+mt];if(lt=Gt>>>24,!lt||lt<Ot)continue;bt=xs((Gt&255)*(I-J)/255+J|0,(Gt>>8&255)*(se-z)/255+z|0,(Gt>>16&255)*(kt-Q)/255+Q|0)}if(gt!==1||lt!==255){let mt=$[ht],ct=lt*gt|0;this.additive?bt=xs(Math.min(255,(mt&255)+((bt&255)*ct>>8)),Math.min(255,(mt>>8&255)+((bt>>8&255)*ct>>8)),Math.min(255,(mt>>16&255)+((bt>>16&255)*ct>>8))):bt=xs(co(mt&255,bt&255,ct),co(mt>>8&255,bt>>8&255,ct),co(mt>>16&255,bt>>16&255,ct))}$[ht]=bt,be&&(Bt[ht]=tt)}}}}};var xi="#101722",Ni="#171f34",_s="#25344a",bm="#374762",ur="#070e1a",Fi="#f86610",Ma="#ff8019",Mm="#ffac42",hr="#d8450a",fr="#fbfcff",Sa="#c2d7e5",ff="#16f4ff";function iv(){return ui(1024,192,(n,t,e)=>{n.fillStyle="#0bd3cf",n.fillRect(0,0,t,e),Ze(n,"#018abb",[0,128,500,65,368,120,1024,4,1024,192,0,192]),Ze(n,"#063464",[0,190,192,48,225,77,310,20,376,67,437,43,534,112,678,51,708,74,819,15,930,116,1024,90,1024,192]),Ze(n,fr,[0,190,192,48,225,77,310,20,376,67,437,43,534,112,432,64,455,91,393,74,307,32,276,95,284,55,190,108,201,87]),Ze(n,fr,[427,170,678,51,708,74,819,15,930,116,812,49,818,67,770,56,733,99,693,87,644,88]),Ze(n,Fi,[0,146,533,12,213,128,355,92,94,192,0,192]),Ze(n,Fi,[552,192,939,37,883,80,1024,15,1024,114,779,192]),Ze(n,fr,[379,176,612,77,535,142,835,71,614,162,632,145,509,172,548,127])})}function nv(n,t,e){let i=new fe,s=new fe,r=(l,c,h)=>{let u=Y((Math.abs(l)-.755)/.245,0,1),f=Math.sqrt(Math.max(0,1-Math.max(0,(u-.46)/.54)**2));return[l*.932,.045+u*u*.119+h,c*(.152+l*l*.036)*f]};for(let l=0;l<48;l++){let c=l/24-1,h=(l+1)/24-1,u=f=>[r(c,1,f),r(h,1,f),r(h,-1,f),r(c,-1,f)];for(let f of[.012,-.031]){let d=u(f),p=d.map(([x,,g])=>[.5+x/1.87,.5-g/.38]);s.panel(...d,"#ffffff",...p)}for(let f of[-1,1])i.quad(r(c,f,-.03),r(h,f,-.03),r(h,f,.012),r(c,f,.012),Math.abs(c)<.72?ur:ff),i.quad(r(c,f,.014),r(h,f,.014),r(h,f*.94,.014),r(c,f*.94,.014),fr)}let o=iv(),a=new _e({map:o,side:pe});s.mesh(a,n);for(let{s:l,boot:c}of e){let h=l*.235;i.box(l*.324,.067,0,.232,.034,.333,ur,h),i.box(l*.324-.14*Math.sin(h),.2,-.14*Math.cos(h),.177,.219,.054,xi,h),i.box(l*.324-.14*Math.sin(h),.318,-.14*Math.cos(h),.156,.046,.034,ff,h);let u=Ti(c,0,-.132,.023);u.rotation.y=l*.235;let f=new fe;f.box(0,.013,0,.219,.036,.394,ff),f.box(0,.04,.01,.199,.049,.392,xi),f.rings([[.038,.102,.194,0,.02],[.096,.1,.189,0,.024],[.116,.097,.163,0,.009],[.173,.095,.113,0,-.02],[.294,.109,.1,0,-.027]],(d,p)=>d===0?ur:p===1||p===8?_s:Ni,10),f.box(0,.11,.128,.218,.07,.068,xi),f.box(0,.153,.123,.174,.017,.044,Sa),f.box(0,.181,0,.233,.065,.143,ur);for(let d of[-1,1])f.box(d*.112,.19,0,.022,.046,.12,Sa),f.box(d*.124,.19,.018,.012,.026,.057,xi),f.box(d*.091,.119,-.127,.024,.185,.063,Ni);f.mesh(t,u)}return i.mesh(t,n)}function sv(n,t){let e=new fe;e.rings([[-.13,.2,.155],[-.052,.24,.171],[0,.248,.178],[.017,.256,.184],[.081,.27,.193],[.116,.247,.182],[.18,.257,.177],[.335,.251,.18],[.41,.272,.174],[.47,.184,.137],[.51,.146,.12]],(i,s)=>i===0?Ni:i===1?ur:i===2?hr:i===4?s%3===0?Fi:hr:i===7&&s>3&&s<10?hr:i===3||i===5?s%4===2?"#e45509":Fi:i===8?Ma:Fi,14),e.box(0,.222,.18,.019,.424,.017,xi),e.box(.009,.316,.191,.011,.085,.011,Sa);for(let i of[-1,1])e.pipe([i*.165,.223,.133],[i*.106,.103,.172],.009,xi),e.pipe([i*.174,.223,.128],[i*.115,.103,.17],.006,Mm),e.pipe([i*.178,.275,-.134],[i*.211,.196,-.11],.006,hr);e.tri([.132,.183,-.187],[-.132,.183,-.187],[.04,.324,-.186],fr),e.tri([-.022,.183,-.19],[-.159,.183,-.19],[-.079,.284,-.19],fr),e.tri([.074,.18,-.192],[-.04,.18,-.192],[.033,.243,-.192],Fi),e.rings([[.375,.133,.112,0,-.128],[.436,.216,.16,0,-.104],[.511,.224,.135,0,-.129],[.54,.179,.141,0,-.084]],(i,s)=>i===0?hr:i===2?Mm:s>6?Ma:Fi,14),e.rings([[.477,.137,.123],[.559,.151,.133],[.581,.131,.126]],xi,12),e.mesh(t,n)}function rv(n,t){let e=new fe;e.rings([[-.04,.121,.135,0,.034],[.028,.153,.164,0,.026],[.118,.17,.17,0,.01],[.17,.168,.175]],(o,a)=>a===0?Ni:xi,16),e.rings([[.056,.178,.187,0,-.02],[.07,.205,.214,0,-.013],[.157,.216,.224],[.206,.214,.231],[.267,.19,.212],[.313,.144,.154],[.337,.078,.086],[.342,.043,.046]],(o,a)=>o===0?ur:o===1?xi:o===2?a===4?Ni:xi:fr,18);for(let o of[-1,1])e.ball(o*.161,.057,-.018,.037,.078,.075,xi,10,4),e.box(o*.108,.14,-.184,.042,.09,.03,Ni,-o*.6),e.pipe([.062*o,.317,.039],[.088*o,.28,-.116],.012,xi,5),e.pipe([.037*o,.254,-.203],[.091*o,.249,-.181],.009,xi,5),e.pipe([.219*o,.132,-.02],[.219*o,.132,.066],.015,Sa,4);let i=new fe;function s(o,a,l){let c=o/8*1.21;return[(.203+l)*Math.sin(c),.151+a+(a<0&&Math.abs(o)<2?.022*(2-Math.abs(o)):0),.035+(.21+l)*Math.cos(c)]}let r=["#003971","#0077a2","#0da4c5","#21cadc","#168ebb","#056ea0","#014879","#042449"];for(let o=-8;o<8;o++){let a=(l,c,h,u,f)=>l.quad(s(o,h,u),s(o+1,h,u),s(o+1,c,u),s(o,c,u),f);a(e,.078,-.081,.008,ur),a(e,.069,-.073,.014,Sa),a(i,.057,-.057,.018,r[Math.abs(o+1)%8]),a(i,.054,.032,.019,o===-3||o===4?"#fffbd5":"#69e0ed"),a(i,-.018,-.051,.019,o%3===0?"#13628b":"#0c4768")}e.mesh(t,n),i.mesh(new _e({vertexColors:!0,side:pe}),n)}function Qc(n,t,e,i){let s=new fe;return s.rings(e,(r,o)=>typeof i[r]=="function"?i[r](o):i[r],10),s.mesh(t,n)}var ba=new k(0,1,0),Xi=new k;function th(n,t,e){n.position.copy(t),Xi.subVectors(e,t),n.scale.y=Xi.length(),n.quaternion.setFromUnitVectors(ba,Xi.normalize())}function ov(n,t,e){let i=Qc(n,t,[[-.1,.123,.123],[.18,.145,.152],[.48,.144,.144],[.58,.14,.146],[.85,.126,.128],[1.15,.097,.119]],[Ni,_s,_s,_s,Ni]),s=Qc(n,t,[[-.13,.109,.112],[.1,.13,.14],[.29,.122,.118],[.45,.137,.135],[.56,.126,.134],[.85,.134,.125],[1.07,.12,.119]],[_s,c=>c===0?bm:_s,Ni,_s,_s,Ni]),r=Qc(n,t,[[-.25,.075,.075],[-.06,.125,.128],[.22,.123,.126],[.4,.117,.115],[.53,.117,.125],[.72,.103,.111],[1.18,.093,.085]],[Ma,Fi,Fi,e===1?Ni:Ma,Fi,hr]),o=Qc(n,t,[[-.15,.078,.086],[.12,.107,.109],[.23,.101,.101],[.5,.103,.105],[.78,.094,.093],[.88,.089,.091],[1,.082,.08]],[Fi,hr,Fi,Ma,Fi,xi]),a=new fe;a.ball(0,.071,0,.084,.119,.07,xi,9,5),a.ball(-.06,.047,.043,.041,.065,.043,Ni,7,4),a.rings([[-.04,.081,.081],[.006,.087,.088],[.021,.077,.073]],c=>c?Ni:bm,9);let l=a.mesh(t,n);return{top:i,calf:s,upper:r,lower:o,glove:l}}var va=new k,eh=new k,cr=new k,ih=new k,uo=new Ae,fo=new Ae,ys=new Ae;function av(n,t){let{frame:e,spin:i,body:s,head:r,limbs:o}=n,a=t.fall,l=a.p,c=a.recovery?.weight??1;a.loose?va.copy(a.centroid):ya.position(l,a.deck,va),Jc.position(l,a.body,eh),i.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(i.matrixWorld),cr.x-=t.course.center(t.s)+t.x,cr.y-=t.course.slope(t.s)+t.h,cr.z+=t.s,fo.setFromRotationMatrix(i.matrixWorld).invert(),cr.applyQuaternion(fo),fo.multiply(a.surface),e.quaternion.multiplyQuaternions(fo,a.recovery?.deck||a.deck),e.position.lerp(Xi.copy(va).applyQuaternion(fo).sub(cr),c),uo.copy(a.deck).invert(),s.position.lerp(Xi.subVectors(eh,va).applyQuaternion(uo),c),a.recovery?s.quaternion.copy(a.recovery.body):s.quaternion.multiplyQuaternions(uo,a.body),Xi.subVectors(l[rn],eh).applyQuaternion(ys.copy(a.body).invert()),Xi.sub(r.position).normalize(),ys.setFromUnitVectors(ba,Xi),ys.multiply(uo.setFromAxisAngle(ba,.48)),r.quaternion.slerp(ys,c),uo.copy(a.deck).invert();function h(u,f){u.lerp(Xi.subVectors(l[f],va).applyQuaternion(uo),c)}for(let u=0;u<2;u++){let f=o[u];h(f.hip,ar[u]),h(f.knee,On[u]),a.loose&&(h(f.ankle,ki[u]),f.boot.position.copy(f.ankle),ys.setFromUnitVectors(ba,Xi.subVectors(f.knee,f.ankle).normalize()),f.boot.quaternion.slerp(ys,c)),h(f.shoulder,Yc[u]),h(f.elbow,$c[u]),h(f.wrist,xa[u])}if(c<1){ih.copy(ba).applyQuaternion(fo);let u=cr.add(e.position).dot(ih),f=Xi.copy(ih).applyQuaternion(ys.copy(e.quaternion).invert()),d=eh.set(0,.133,.02).applyQuaternion(r.quaternion).add(r.position).applyQuaternion(s.quaternion).add(s.position),p=Math.min(s.position.dot(f)-.14,d.dot(f)-.18);a.loose||(p=Math.min(p,.104*f.y-.916*Math.abs(f.x)-.15*Math.abs(f.z)-.029,.048*f.y-.73*Math.abs(f.x)-.15*Math.abs(f.z)-.03));for(let x of o)p=Math.min(p,x.ankle.dot(f)-.15,x.knee.dot(f)-.13,x.wrist.dot(f)-.1,x.elbow.dot(f)-.1,x.shoulder.dot(f)-.15);u+p<0&&e.position.addScaledVector(ih,-u-p)}if(a.loose){let{position:u,orientation:f}=a.loose,{deck:d}=n;d.position.copy(u).sub(Xi.set(0,fa,0).applyQuaternion(f)),e.worldToLocal(d.position),d.quaternion.copy(e.getWorldQuaternion(ys).invert()).multiply(f)}}var po=class extends no{constructor(t){super(t);let e=new Jo({side:pe,vertexColors:!0,flatShading:!1});nv(this.deck,e,this.limbs),sv(this.body,e),rv(this.head,e);for(let i of this.limbs)Object.assign(i,ov(this.rig,e,i.s))}update(t,e){super.update(t,e),t.fall&&av(this,t);for(let i of this.limbs)th(i.top,i.hip,i.knee),th(i.calf,i.knee,i.ankle),th(i.upper,i.shoulder,i.elbow),th(i.lower,i.elbow,i.wrist),i.glove.position.copy(i.wrist),i.glove.quaternion.copy(i.lower.quaternion)}};var lv={Spin:"Tap Z for one full turn. Steer left to spin the other way.",Backflip:"Tap X to flip backwards. Tap again after one turn for a double.",Frontflip:"Tap V for each frontflip. Leave enough airtime to finish.",Cork:"Tap both together. Wait for the rotation to finish before repeating.","Orbit spin":"Spin while the board circles you. Finish before starting another special.","Rail 360":"Tap Z for one rotation on the rail. You can finish it on the way out."},cv=[["Spin","Z","Hold for more rotations. Steer left to spin the other way.",{spin:1}],["Backflip","X","Tuck and flip backwards. Hold X for doubles and triples.",{flip:1}],["Frontflip","V","Tip over the nose. Hold V to keep flipping forward.",{flip:-1}],["Indy","C","Reach between your boots. Hold the grab for more points.",{grab:"Indy"}],["Tail grab","\u2190 C","Steer left and reach back for the tail.",{grab:"Tail grab"}],["Nose grab","\u2192 C","Steer right and reach for the nose of the board.",{grab:"Nose grab"}],["Melon","\u2191 C","Tuck and use your front hand to grab the heel edge.",{grab:"Melon"}],["Stalefish","\u2193 C","Brake and grab the heel edge with your back hand.",{grab:"Stalefish"}]],hv=Yn.map((n,t)=>[n.name,String(t+1),n.hint,{special:n.id}]),uv=[["Cork","Z X","Spin and backflip together. Hold both to add more turns.",{spin:1,flip:1}],["Misty","Z V","Combine a spin and a frontflip to pitch forward off axis.",{spin:1,flip:-1}],["Rodeo","\u2190 Z X","Steer left, spin and backflip together for a reverse cork.",{spin:-1,flip:1}],["McTwist","\u2190 Z V","Steer left and mix a reverse spin with a frontflip.",{spin:-1,flip:-1}],["Rewind flip","X \u2192 V","Tap X, then tap V in the same jump to reverse your rotation.",{rewind:!0}],["Grabbed cork","Z X C","Hold a grab during a cork. Change direction to switch grabs.",{spin:1,flip:1,grab:"Indy"}],["Orbit spin","Z 4","Spin while your board circles you. Tap another number to queue a move.",{spin:1,special:"orbit"}],["Vortex misty","Z V 8","Stack a forward flip, a spin and a vortex. Tap Space in the air to go higher.",{spin:1,flip:-1,special:"vortex"}]],pf=[["Boardslide","Auto","Ride straight onto the rail. The board turns sideways and lines up for you.",{}],["Rail 360","Z","Spin a full turn without leaving the rail. Hold for a second rotation.",{spin:1}],["Tail press","X","Balance on the tail and lift the nose. Hold X to flip as you leave.",{press:1}],["Nose press","V","Shift your weight forward to press the nose. Try switching to X halfway.",{press:-1}],["Grab slide","C","Crouch low to grab the edge of your board while sliding.",{grab:"Indy"}],["Handplant","B","Kick up onto your hands. Pop off early to finish the move in the air.",{special:"hand"}],["Inverted 360","Z B","Spin while upside down on a rail. The rotation carries into your jump.",{special:"hand",spin:1}],["Press to flip","X Space","Hold a tail press and tap Space to pop into a backflip.",{press:1,pop:!0}]],Sm=[["Basics",cv,"Tap once or hold to repeat. Your board levels out to land."],["Wild",hv,"Hold B to chain wild tricks or tap the numbers in any order."],["Combos",uv,"Mix moves on one jump. Tap Space in the air for a second boost."],["Rails",pf,"Steer onto a rail to slide. Use Space to launch and finish your combo in the air."]],fv=[...Sm.slice(0,3),["Rails",[["Gap grind","G","Tap G on the wall to catch the lit rail. Ride off for a backflip into the next pipe.",{gap:!0,pop:!0}],["Rail hop","G","Tap G on a rail to flip onto the pink line. Aim with \u2190 or \u2192. A gold hop clears an extra crossing.",{gap:!0,hop:!0,pop:!0}],...pf.slice(1,3),...pf.slice(4,-1),["Nose to flip","V Space","Press V on the rail, then hit Space on gold to launch a frontflip.",{gap:!0,press:-1,pop:!0,flip:-1}]],"Holding G? Tap Space to hop. Release G and tap Space to drop into the next pipe."]],dv={center:()=>0,slope:()=>0,bank:()=>0},pv={s:-5,len:10,curve:!1};function df(n=!1,t=!1){let e=new ei;function i(s,r,o,a,l=0,c=6.5,h=0){let u=new Le(new ls(r,o,c),new _e({color:s}));u.position.set(l,a,h),e.add(u)}i(t?"#bb1b81":n?"#15617d":"#6639d8",1.26,.35,-.24),i("#091832",1.28,.1,-.05);for(let s of[-1,1])i(t?"#ff69cb":n?"#47ffdb":"#ffe31e",.14,.021,.004,s*.57);return n&&!t&&i("#ffd610",1.29,.18,-.07,0,1.82,-2.34),e}var wa=n=>oi*(n*.55+Ft(n)*.45),mf=class{constructor(t){this.canvas=document.createElement("canvas"),this.canvas.setAttribute("aria-hidden","true"),this.draw=new ho(this.canvas),this.draw.setSize(560,346),this.scene=new Gs,this.scene.fog=new Vs("#b5ddf8",32,120);let e=new ds(16777215,1);e.position.set(5,8,-4),this.scene.add(e),this.sky=new Image,this.sky.src=t;let i=new ke(this.sky);i.repeat.set(.69,.93),i.offset.set(.14,.055),this.scene.background=i,this.camera=new ti(36,560/346,.05,28),this.camera.position.set(.5,1.22,-4.91),this.camera.lookAt(0,.81,0),this.rider=new po(this.scene),this.ride=new ao(dv),this.flight=Ya("xl",!1),this.grind=Kn(),this.rail=df(),this.gap=df(!0),this.target=df(!0,!0),this.scene.add(this.rail,this.gap,this.target)}render(t,e,i){if(!this.sky.naturalWidth)return;let s=Y((e-.105)/.79,0,1),r=t.hop?0:t.gap?.21:0,o=t.hop?.23:t.gap?.55:.29,a=t.hop?.77:1,l=s<r,c=!!t.pop&&s>o&&(s<a||!t.hop),h=i&&!c&&!l,u=this.ride;if(u.rail=h?pv:null,u.grind=h?this.grind:null,u.air=h?null:this.flight,this.rider.slide=h?1:0,this.rider.rise=h?0:1,this.rail.visible=i&&!t.gap,this.gap.visible=!!t.gap,this.target.visible=!!t.hop,this.gap.position.set(0,0,0),this.gap.rotation.y=0,t.hop){let p=Ft(Y((s-o)/(a-o),0,1)),x=(s-.5)*7.4;this.gap.rotation.y=.42,this.target.rotation.y=-.42,this.gap.position.set(Math.tan(.42)*(x+3.8)-p*3.4,0,x+3.8),this.target.position.set(-Math.tan(.42)*(x-3.8)+(1-p)*3.4,0,x-3.8)}else t.gap&&(this.gap.position.z=6.5*((s-r)/(o-r)-.5));l?s/=r:c?s=(s-o)/(a-o):t.gap&&(s=Y((s-r)/(o-r),0,1)),this.rail.position.z=c?6.9*s:0,u.h=l||c?Math.sin(s*Math.PI)*(t.gap?1:.7):0,this.camera.position.set(t.gap?3.65:i?1.92:.5,(i?1.72:1.22)+u.h,t.gap?-3.86:-4.91),this.camera.lookAt(0,(i?.75:.81)+u.h,0);let f=h?u.grind:u.air;h?f.press=(t.press||0)*Ft(Math.min(1,s*(t.pop?6:4),t.pop?1:(1-s)*4)):f.entryPress=c&&t.press||0;let d=t.rewind?s<.5?wa(s*2):-wa(s*2-1):(t.flip||0)*wa(s);f.spin.angle=(t.spin||0)*wa(s),f.spin.duration=t.spin?1:0,h||(f.flip.angle=l?0:c?(t.flip||1)*wa(s):d,f.flip.duration=f.flip.angle?1:0),f.grip=t.grab,f.gripPose=t.grab?Ft(Math.min(1,s*4,(1-s)*4)):0,f.special=$n[t.special],f.specialTime=s,f.specialLength=1,f.t=c?s:e*oi/4,u.time=e*oi/4,this.rider.update(this.ride,1/30),this.draw.render(this.scene,this.camera)}},mo;function wm(n,t,e=!1){let i=e?fv:Sm;mo??(mo=new mf(n("clouds.webp")));let s=S=>document.getElementById(S),r=s("bookTabs"),o=s("bookList"),a=s("screen"),l=s("bookMotion"),c=s("previewTime");a.prepend(mo.canvas);let h=1,u=0,f,d,p,x=!t.lowMotion;function g(){mo.render(i[h][1][u][3],f,h===3),c.style.transform="scaleX("+f+")"}function m(S){x&&S-d>=1e3/40&&(f=(f+Math.min(S-d,100)/(h===2||h===3?2640:2150))%1,d=S,g()),x&&(p=requestAnimationFrame(m))}function v(S){u=S;let[A,T,C]=i[h][1][u];s("previewName").textContent=A,s("previewKeys").textContent=T,s("previewDesc").textContent=t.difficulty==="pro"&&lv[A]||C,[...o.children].forEach((b,M)=>b.setAttribute("aria-pressed",M===u)),f=x?0:.45,d=performance.now(),g()}function _(S,A=0){h=S;let[,T,C]=i[h];[...r.children].forEach((b,M)=>b.setAttribute("aria-pressed",S===M)),s("bookHint").textContent=t.difficulty==="pro"?"Tap once per move. Finish, release, then land on green. A boost can save a late trick.":t.difficulty==="sport"&&S===0?"Hold to repeat. Release before landing. Gold earns 25% extra.":C,o.innerHTML=T.map(([b,M])=>`<button><span>${b}</span><kbd>${M}</kbd></button>`).join(""),[...o.children].forEach((b,M)=>b.onclick=()=>v(M)),v(A)}function y(){l.setAttribute("aria-label",x?"Pause demo":"Play demo"),l.innerHTML=`<svg><use href="#i-${x?"pause":"play"}"/></svg>`,cancelAnimationFrame(p),d=performance.now(),x&&(p=requestAnimationFrame(m))}return l.onclick=()=>{x=!x,y()},r.innerHTML=i.map(([S])=>"<button>"+S+"</button>").join(""),[...r.children].forEach((S,A)=>S.onclick=()=>_(A)),mo.sky.onload=g,e?_(3):_(1,3),y(),{stop(){cancelAnimationFrame(p),mo.sky.onload=null},key(S){let A=Number(S.match(/^(?:Digit|Numpad)([1-8])$/)?.[1]),T=["KeyZ","KeyX","KeyV","KeyC"].indexOf(S);if(e&&S==="KeyG")_(3);else if(A)_(1,A-1);else if(T!==-1)_(0,T);else if(S==="KeyB")_(1,h===1?(u+1)%8:3);else if(S==="ArrowDown"||S==="ArrowUp")v((u+(S==="ArrowDown"?1:7))%8);else if(S==="ArrowLeft"||S==="ArrowRight")_((h+(S==="ArrowRight"?1:i.length-1))%i.length);else return!1;return!0}}}var Am=Math.round(5/Ei),dr=3*Am+1,Tm=(n,t)=>Object.assign(Object.create(Object.getPrototypeOf(n)),n,t),Em=(n,t)=>t?.size===n.size?t:new Set(n);function nh(n,t){let{air:e,grind:i,pipe:s}=n;return Tm(n,{collected:Em(n.collected,t?.course===n.course?t.collected:null),flow:n.flow&&{...n.flow},taps:{...n.taps},spent:{...n.spent},stats:{...n.stats},bank:{...n.bank},parkStats:n.parkStats&&{...n.parkStats},ramp:n.ramp&&{...n.ramp},air:e&&{...e,spin:{...e.spin},flip:{...e.flip},grabs:e.grabs.slice(),tricks:e.tricks.slice(),queue:e.queue.slice(),...e.approach&&{approach:{...e.approach}}},grind:i&&{...i,spin:{...i.spin},moves:i.moves.slice(),...i.incoming&&{incoming:{...i.incoming,queue:i.incoming.queue.slice()}}},pipe:s&&Tm(s,{visited:Em(s.visited,t?.pipe?.visited)})})}var sh=class{constructor(t,e){this.buffer=new Array(dr),this.head=-1,this.size=0,this.record(t,e)}get steps(){return Math.min(Am,this.size-1)}at(t){return this.buffer[(this.head-Math.min(this.size-1,Math.max(0,t))+dr)%dr]}record(t,e){if(t.finished)return;let i=nh(t,this.buffer[this.head]?.ride);this.head=(this.head+1)%dr,this.size=Math.min(dr,this.size+1),this.buffer[this.head]={ride:i,start:e.start.slice(),flight:e.flight,flightEnd:e.flight?.length,last:e.last,lastEnd:e.last?.frames.length,best:e.best,bestEnd:e.best?.frames.length,longest:e.longest,remaining:e.remaining}}restore(t,e){let i=this.steps;if(!i)return 0;let s=this.at(i);Object.assign(t,nh(s.ride)),e.start=s.start.slice(),e.flight=s.flight,e.last=s.last,e.best=s.best,e.longest=s.longest,e.remaining=s.remaining,e.flight&&(e.flight.length=s.flightEnd),e.last&&(e.last.frames.length=s.lastEnd),e.best&&(e.best.frames.length=s.bestEnd);for(let r=0;r<i;r++)this.buffer[this.head]=void 0,this.head=(this.head+dr-1)%dr;return this.size-=i,i*Ei}};function gf(n){let{course:t,s:e,x:i,h:s,vh:r,time:o,turn:a,squat:l,brake:c,tuck:h,rail:u,air:f}=n,d=n.ramp?{...n.ramp}:null,p=f&&{t:f.t,hop:f.approach?.hop,railYaw:f.railYaw,kickTime:f.kickTime,grip:f.grip,gripPose:f.gripPose,spin:{...f.spin},flip:{...f.flip},special:f.special,specialTime:f.specialTime,specialLength:f.specialLength,boosted:f.boosted,transfer:f.transfer,alley:f.alley,combo:f.combo,move:f.move,entryPress:f.entryPress,edge:f.edge},x=n.grind&&{...n.grind,moves:[...n.grind.moves],spin:{...n.grind.spin}},g=n.pipe&&{angle:n.pipe.angle,crouch:n.pipe.crouch,height:n.pipe.height,direction:n.pipe.direction,lane:n.pipe.lane};return{course:t,s:e,x:i,h:s,vh:r,time:o,turn:a,squat:l,brake:c,tuck:h,rail:u,air:p,grind:x,ramp:d,pipe:g,preview:n.flow?.next,crash:n.crash,fall:n.fall}}var oh=class{constructor(){this.start=[],this.flight=null,this.last=this.best=this.longest=null,this.remaining=0}event(t,e){if(t==="jump"||t==="stunt")this.flight=this.start,this.start=[],this.remaining=0;else if(t==="crash"){let i=(this.flight||this.start).slice(-Math.round(1.85/Ei)),s=i.at(-1);s&&(this.last={frames:i,fall:e,wall:s.pipe?{side:s.pipe.direction,transfer:s.air?.transfer}:null}),this.start=[],this.flight=null,this.remaining=0}else t==="score"&&e.moves&&this.flight?.length&&(this.last={frames:this.flight,...e},(!this.best||this.last.pts>this.best.pts)&&(this.best=this.last),this.flight=null,this.remaining=e.wall?85:34)}playable(t){if(!t.fall||!this.last?.fall)return this.last;let e=nh(t);e.emit=()=>{};let i=this.last.frames.slice();for(;e.fall;)e.step(Ei),e.fall&&i.push(gf(e));return{...this.last,frames:i}}rememberFall(t){(!this.longest||t.frames.at(-1).fall.distance>this.longest.frames.at(-1).fall.distance||t.fall===this.longest.fall&&t.frames.length>this.longest.frames.length)&&(this.longest=t)}record(t){if(t.crash){this.last?.fall&&(this.last.frames.push(gf(t)),this.longest!==this.last&&this.rememberFall(this.last));return}if(t.finished&&!this.remaining)return;let e=gf(t);(t.air||t.rail?.bridge||t.rail?.stunt)&&this.flight?this.flight.push(e):(this.flight=null,this.start.push(e),!t.rail&&this.start.length>(t.pipe?100:28)&&this.start.shift(),this.remaining>0&&(this.last.frames.push(e),this.remaining--))}},Be=n=>document.getElementById(n),Rm=["Orbit","Side","Chase"],rh=[.25,.5,1],mv=["\xBC\xD7","\xBD\xD7","1\xD7"],Cm=(n,t)=>{n.textContent!==t&&(n.textContent=t)},ah=class{constructor(t,e,i,s,r){this.mountain=t,this.clip=e,this.side=e.stunt?.hand||(e.wall?-e.wall.side:e.frames[0].x>0?-1:1),this.fallSide=e.fall&&e.frames.at(-1).pipe?.direction,this.exit=s,this.onImpact=r,this.camera=t.settings.lowMotion?1:0,this.speed=1,this.time=0,this.duration=(e.frames.length-1)*Ei,this.scrub=Be("timeline"),this.scrub.max=e.frames.length-1,this.scrub.oninput=()=>{this.pause(),this.seek(this.scrub.valueAsNumber*Ei)};let o=Be("filmParts");if(e.fall){let{reason:a,rail:l,bonus:c}=e.fall;Be("filmName").textContent=l?"Rail wipeout":"Wipeout",Be("filmStats").textContent=wo[a],Be("filmPoints").textContent=c?"\u2212"+c.toLocaleString("en-US")+" bonus":"Combo broken";let h=e.frames.at(-1).fall,u=h?.stoppedAt?"  \xB7  "+h.stoppedAt.toFixed(2)+" s to stop":"";o.textContent=h?Math.round(h.distance)+" m tumble  \xB7  "+h.contacts.length+(h.contacts.length===1?" impact":" impacts")+u:"Rewind five seconds to try again"}else{let a=e.wall?.transfer,l=e.wall?.rail?.rails;Be("filmName").textContent=e.stunt?e.stunt.name:e.gap?e.gap.name+" \xB7 "+e.gap.width+" m":a?"Pipe "+(a.from+1)+" \u2192 "+(a.to+1)+" \xB7 "+(l>1?l+" rails":a.rail?a.rail.name:a.distance+" m"):i?"Best trick":"Last trick",Be("filmPoints").textContent="+"+e.pts.toLocaleString("en-US"),o.textContent=Ao(e.parts).join(" + "),Be("filmStats").textContent=e.moves+(e.moves===1?" move":" moves")+"  \xB7  "+e.time.toFixed(2)+" s air"+(e.wall?"  \xB7  "+e.wall.above.toFixed(1)+" m":"")}o.classList.toggle("long",o.textContent.length>130),o.scrollTop=0,Be("exitReplay").onclick=s,Be("replayPlay").onclick=()=>this.toggle(),Be("angle").onclick=()=>this.view(),Be("rate").onclick=()=>this.rate(),this.mountain.beginReplay(),this.buttons(),this.seek(0),this.play(),Be("replayPlay").focus({preventScroll:!0})}buttons(){let t=this.playing?"Pause replay":"Play replay";Be("replayPlay").setAttribute("aria-label",t),Be("replayPlay").innerHTML=`<svg><use href="#i-${this.playing?"pause":"play"}"/></svg>`,Be("angleName").textContent=Rm[this.camera],Be("rate").textContent=mv[this.speed],Be("rate").setAttribute("aria-label","Playback speed, "+rh[this.speed]+" times")}seek(t){this.time=Y(t,0,this.duration);let e=Math.round(this.time/Ei);this.scrub.value=e,this.scrub.style.setProperty("--progress",this.time/this.duration*100+"%"),this.scrub.setAttribute("aria-valuetext",this.time.toFixed(2)+" seconds");let i=this.clip.frames[e],s=i.air,r=i.grind?Ro(i.grind,!0).join(" + ")||"Boardslide":"";i.rail?.stunt&&(r=i.rail.name+" \xB7 "+Math.floor(i.grind.distance)+" m"+(r==="Boardslide"?"":" \xB7 "+r)),i.rail?.bridge&&(r=i.rail.name+" \xB7 "+Math.floor(i.grind.distance)+" m \xB7 "+r),s&&(r=[Sr(s,!0),s.gripPose>.26?s.grip:"",s.special?.name].filter(Boolean).join(" + "),s.hop&&(r=(r?r+" \u2192 ":"Hop to ")+s.transfer.rail.name),!r&&s.transfer&&(r=s.transfer.steps===2?"Double transfer":"Transfer"),r||(r=s.combo?"Landing":"Takeoff")),i.crash&&(r=i.fall.loose&&!i.fall.stoppedAt?"Board off!":"Wipeout!"),Cm(Be("filmMove"),r),Cm(Be("filmClock"),this.time.toFixed(2)+" s"),this.mountain.renderReplay(i,this.time/this.duration,this.camera,this.side,this.clip.wall?.transfer,this.clip.stunt,this.fallSide)}view(){this.camera=(this.camera+1)%Rm.length,this.buttons(),this.seek(this.time)}rate(){this.speed=(this.speed+1)%rh.length,this.buttons()}play(){if(this.playing)return;this.time>=this.duration&&(this.time=0),this.playing=!0,this.buttons();let t=performance.now(),e=i=>{if(!this.playing)return;let s=this.time+Y(i-t,0,100)*.001*rh[this.speed];if(t=i,this.clip.fall){let r=this.clip.frames.at(-1).fall;for(let o of r.impacts){let a=this.duration-r.age+o.time;this.time<a&&s>=a&&this.onImpact?.(o,rh[this.speed])}}this.seek(s),s>=this.duration?this.pause():this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}pause(){this.playing=!1,cancelAnimationFrame(this.raf),this.buttons()}toggle(){this.playing?this.pause():this.play()}key(t){let e=t.code;if(!(e==="Tab"||e==="Enter"||e==="NumpadEnter")){if(t.preventDefault(),e==="ArrowLeft"||e==="ArrowRight"){this.pause(),this.seek(this.time+(e==="ArrowLeft"?-.075:.075));return}t.repeat||((e==="Escape"||e==="KeyY")&&this.exit(),(e==="Space"||e==="KeyP")&&this.toggle(),e==="KeyC"&&this.view(),e==="KeyS"&&this.rate(),(e==="Home"||e==="End")&&(this.pause(),this.seek(e==="Home"?0:this.duration)))}}close(){this.pause();for(let t of["exitReplay","replayPlay","angle","rate"])Be(t).onclick=null;this.scrub.oninput=null,this.mountain.endReplay()}};var go="#263448",gv="#c4d4e7",lh="#ffbf0b",xv="#62ffdc",Pm={front:"#63758a",side:"#3f4856",top:"#d2dfed"},vs=25;function Ta(n,t,e){let{x:i,s,h:r}=Ci(t,e),{dx:o}=Ja(t,e),a=1/Math.hypot(1,o);return(l,c=0)=>[i+l*a,n.slope(s)+r+c,-s+l*o*a]}function yv(n,t,e){let i=Ta(t,e,0),s=Re(e.color,go,.34),r=t.bank(e.mid),o=Ut.gap/2-(Ut.radius-r)/1.75-.04,a=(c,h)=>{let{x:u,h:f,s:d}=Ci(e,c),p=u-e.mid+(f-r)*.49+h*.49,x=Math.max(-o,Math.min(p,o));return[e.mid+x,r+t.slope(d)+.034,-d]},l=Re(t.shadeDeep,"#647b99",.75);for(let c=1;c<=vs;c++){let h=c/vs,u=(c-1)/vs,f=Ta(t,e,h),d=u>=Pi,p=.23+.23*Math.cos((h-.5)*8+e.dir);n.quad(i(-.34),i(.34),f(.34),f(-.34),d?"#fbae16":Re(go,"#9fb5c5",p));for(let x of[-1,1]){let g=x*.34,m=x*.44,v=x===1?gv:"#f4f7ff";n.quad(i(g),i(m,-.075),f(m,-.075),f(g),d?"#ffec8b":v),n.quad(i(m,-.075),i(g,-.42),f(g,-.42),f(m,-.075),d?lh:s)}if(c===1||c===vs){let x=c===1?i:f;n.quad(x(-.44),x(.44),x(.34,-.42),x(-.34,-.42),d?lh:go)}n.quad(a(u,-1),a(u,1),a(h,1),a(h,-1),l),i=f}for(let c of[.04,.28,.5,.72,.96]){if(e.dir<0&&c===.5)continue;let{x:h,s:u,h:f}=Ci(e,c),d=t.slope(u)+t.bank(h),p=t.slope(u)+f-.31;n.box(h,(p+d)*.5,-u,.28,p-d,.3,Pm),n.box(h,d+.08,-u,.83,.34,.82,go);let x=p-.24;n.quad([h-.3,x,-u+.18],[h+.3,x,-u+.18],[h+.39,p,-u+.18],[h-.39,p,-u+.18],Pm.side)}}function Im(n,t,e,i,s){for(let r=0;r<n.pipes-1;r++){let o=new fe;for(let a=t/Vi;a<(t+e)/Vi;a++)for(let l of[-1,1])yv(o,n,Za(n,r,a,l));o.mesh(i,s)}}function Lm(n,t,e,i=!1){let s=i?"#ff52c6":xv,r=new fe,o=Ta(n,t,0);for(let a=1;a<=vs;a++){let l=Ta(n,t,a/vs),c=!i&&(a-1)/vs>=Pi,h=c?lh:s;r.quad(o(-.33,.018),o(.33,.018),l(.33,.018),l(-.33,.018),c?"#ffaf00":i?"#b40a85":"#075d99");for(let u of[-1,1]){let f=u*.34,d=u*.47;r.quad(o(f,.028),o(d,.01),l(d,.01),l(f,.028),h),r.quad(o(d,.01),o(d,-.24),l(d,-.24),l(d,.01),c?"#fffdbc":s)}if(a%2===0){let u=Ta(n,t,(a-.5)/vs),f=c?go:"#f7ffff";r.tri(o(-.31,.051),o(.31,.051),u(0,.051),f)}o=l}if(i){let a=n.slope(t.s)+Ci(t,0).h;for(let l=0;l<2;l++){let c=(h,u)=>[t.x+h,a+2.42+l*.89+u,-t.s];for(let h of[-1,1])r.quad(c(0,0),c(h*1.18,.55),c(h*1.18,.96),c(0,.42),l?"#fff1fb":s)}}for(let[a,l]of i?[[0,s]]:[[0,s],[Pi,lh]]){let{x:c,h,s:u}=Ci(t,a);for(let f of[-1,1]){let d=n.slope(u)+h,p=c+f*1.49;r.box(p,d+.35,-u,.18,1.65,.18,go),r.box(p,d+1.06,-u,.23,.99,.22,l),r.box(p,d+1.57,-u,.23,.12,.23,"#ffffff")}}return r.mesh(e)}var{radius:Aa,flat:gn,rim:zn,arc:Yi}=Ut,fi="#0c1b49",Ea="#3065db",_v="#c9edff",ch="#ffdd09",xf=(n,t)=>t>0?n.flags:n.second;function Um(){return ui(1024,128,(n,t,e)=>{n.fillStyle="#0e1947",n.fillRect(0,0,t,e),n.font="italic 900 112px Race,sans-serif",n.textAlign="right",n.fillStyle="white",n.fillText("POWDER",535,103),n.textAlign="left",n.fillStyle=ch,n.fillText("RUSH",545,103);for(let i of[-1,1])for(let s=0;s<3;s++){let r=t*.5+i*(321+s*49);Ze(n,s===0?ch:"#7eb8ff",[r-16,0,r+14,0,r-11,128,r-41,128])}})}function vv(n,t,e,i,s){let r=[0,4,gn],o=t.colors?24:32;for(let l=1;l<=o;l++)r.push(gn+(Yi-gn)*l/o);let a=r.map(l=>({...bi(l),q:l}));for(let l of[-1,1]){let c=[...a];if(s.includes(l))for(let u of[2,6,12,25,45,72,130,240])c.push({x:zn+u,h:t.bank(zn+u),q:Yi+u,angle:0});let h;for(let u=e;u<=e+i;u+=t.colors?10:5){let f=c.map(({x:d,h:p,q:x,angle:g})=>{let m=Math.sin(g),v=.042*Math.sin(u*.45+x*.18)+.051*Math.cos(u*.103-x*.38),_=t.colors?l:-l,y=d>zn?.19:.32+m*(_<0?.49:-.25)+.13*m**6,S=Y((d-zn-5)/20,0,1),A=S*(Math.cos(u*.14+x)*.57-.15),T=Re(t.snow,t.shade,Y(y+v+S*.37,0,1));return[[l*d,t.slope(u)+p+A,-u],T,[x*l/16,u/16]]});if(h)for(let d=1;d<f.length;d++)for(let p of[h[d-1],h[d],f[d],f[d],f[d-1],h[d-1]])n.vertex(...p);h=f}}}function bv(n,t,e,i,s){let r=xf(t,s),o=(l,c,h=.038)=>{let{x:u,h:f,angle:d}=bi(l);return[s*(u-h*Math.sin(d)),t.slope(c)+f+h*Math.cos(d),-c]};function a(l,c,h,u=e,f=e+i){n.quad(o(l,u),o(l+c,u),o(l+c,f),o(l,f),h)}a(gn-.14,.19,"#7ab5f3"),a(gn+.22,.07,"#a6d0ff"),a(Yi-1.05,.15,Ea),a(Yi-.64,.63,r),a(Yi-.68,.06,fi),t.colors&&(a(Yi-2.45,1.24,Re(r,t.shade,.14)),a(Yi-2.65,.21,fi),a(gn+.39,.14,r)),a(Ut.popLine-.28,.45,"#368fff"),a(Ut.popLine+.21,.13,"#f0fcff");for(let l=e;l<e+i;l+=20){let c=t.colors?2:1;for(let h=gn;h<Yi-.9;h+=c){let u=Math.min(Yi-.9,h+c),d=h<=gn+1||h>=Yi-4?"#498af8":"#91c1ff";n.quad(o(h,l),o(h,l+.32),o(u,l+.32),o(u,l),d)}for(let h=0;h<5;h++){let u=l+h*4;a(Yi-1.52,.46,fi,u,u+.17),a(gn-(h?.47:1.12),h?.3:.94,Ea,u,u+.16)}for(let h=0;h<3;h++){let u=gn+13.3+h*2.32,f=Re(h===2?r:Ea,t.shade,h===2?.12:.38),d=t.colors?3:8;for(let p=0;p<d;p++){let x=p/d,g=(p+1)/d,m=u-2.5*x,v=u-2.5*g;for(let _ of[-1,1]){let y=l+10+_*x*3.54,S=l+10+_*g*3.54;n.quad(o(m,y,.062),o(v,S,.062),o(v+1.02,S,.062),o(m+1.02,y,.062),f)}}}if(!t.colors)for(let h=0;h<4;h++)a(.03,.15,"#87baf9",l+h*5,l+h*5+1.75)}}function Mv(n,t,e,i,s,r){let o=xf(e,r),a=(l,c,h)=>[r*(zn+l),e.slope(h)+Aa+c,-h];n.quad(a(0,.02,i),a(.7,.02,i),a(.7,.02,i+s),a(0,.02,i+s),o);for(let l=i;l<i+s;l+=10){let h=r>0?l+10:l,u=r>0?l:l+10;if(n.quad(a(4.45,-.09,h),a(4.45,-.09,u),a(4.45,1.29,u),a(4.45,1.29,h),fi),n.quad(a(4.4,1.29,h),a(4.4,1.29,u),a(4.4,1.29+.12,u),a(4.4,1.29+.12,h),o),l/10%2===0)t.panel(a(4.4,.09,h),a(4.4,.09,u),a(4.4,1.24,u),a(4.4,1.24,h));else for(let f=0;f<7;f++){let d=l+f*1.36+.24;n.quad(a(4.39,.12,d),a(4.39,.12,d+.6),a(4.39,1.18,d+1.2),a(4.39,1.18,d+.6),f===3?ch:o)}if(n.pipe(a(4.36,0,l),a(4.36,1.41,l),.081,fi,4),l/10%4===0){n.pipe(a(4.95,-.1,l),a(4.95,7.42,l),.062,fi,4);let d=(p,x)=>a(4.95+p*.67,x,l+p*.81);n.quad(d(0,1.7),d(1.48,2.3),d(1.48,7.4),d(0,7.4),o);for(let p=0;p<3;p++){let x=p*.68+2.42;n.quad(d(.038,x),d(1.45,x+.69),d(1.45,x+.97),d(.038,x+.28),_v)}}}}function Sv(n,t,e,i){let s=i*(zn+10.7),r=t.slope(e)+Aa,o=13.8,a=(c,h,u=0)=>[s+c,r+h,-e+u];n.pipe(a(0,-.9),a(0,o),.145,fi,6),n.pipe(a(0,-.1),a(0,2.15),.43,xf(t,i),6);for(let c of[-1,1])n.pipe(a(0,o-2.5),a(-.29*i,o,c*1.65),.072,fi,5);let l=(c,h,u=0)=>a(c*.48-i*u,o+h,-i*c*.88+u*.5);n.quad(l(-2.29,-1.32),l(2.29,-1.32),l(2.29,1.32),l(-2.29,1.32),fi);for(let c=0;c<5;c++)for(let h=0;h<3;h++){let u=(c-2)*.86,f=(h-1)*.8;for(let d of[0,1]){let p=d?.28:.39,x=(g,m)=>l(u+p*g,f+p*m,d?.09:.045);n.quad(x(-1,-1),x(1,-1),x(1,1),x(-1,1),d?"#fffbd3":"#a4ecff")}}}function wv(n,t,e,i,s){let r=(a,l,c)=>[i*(zn+a),t.slope(e+c)+Aa+l,-e-c],o=["#263072","#19c7fd","#ee306a","#3b4dab","#ff9039","#fff6ee","#6241cf"];for(let a=0;a<4;a++){let l=5.4+a*1.42,c=.75*a;n.quad(r(l,-.34,0),r(l,c,0),r(l,c,25),r(l,-.34,25),fi),n.quad(r(l,c,0),r(l+1.43,c,0),r(l+1.43,c,25),r(l,c,25),"#687eb8");for(let h=0;h<23;h++){if(s()<.16)continue;let u=h*1.05+s()*.42+.35,f=c+.91+.28*s(),d=o[Math.floor(s()*o.length)],p=(x,g)=>r(l+.72,f+g,u+x);n.quad(p(-.26,-.73),p(.26,-.73),p(.32,.05),p(-.31,.05),d),n.quad(p(-.19,.05),p(.2,.05),p(.16,.44),p(-.16,.44),fi),n.quad(p(-.19,.29),p(.18,.29),p(.16,.49),p(-.16,.49),s()>.5?ch:d),s()>.66&&n.quad(p(.18,0),p(.31,-.2),p(.57,.54),p(.46,.58),d)}}}function Tv(n,t,e,i,s,r){let o=(a,l,c)=>[s*a,t.slope(l)+Aa+c,-l];for(let a of[0,1]){let l=86+a*46,c=h=>{let u=h*.066+a*4+s,f=-6+a*6+Math.sin(u*.58)*3+Math.sin(u*1.31)*4.3+Math.sin(u*3.4)*1.76;return o(l+6*Math.sin(u),h,f)};for(let h=e;h<e+i;h+=5){let u=c(h),f=c(h+5),d=u[1]<f[1],p=o(l-24,h,-12-a*10),x=o(l-24,h+5,-12-a*10),g=d?.23:.09,m=.11+r()*.3,v=(S,A,T)=>S.map((C,b)=>C+(A[b]-C)*T),_=v(u,p,m),y=v(f,x,g);n.quad(p,_,y,x,d?"#5579c4":"#2654ac"),n.quad(u,f,y,_,d?"#d3e9ff":"#789eff")}}for(let a=0;a<i*86/80;a++){let l=65+r()*15,c=e+i*r(),h=t.bank(l)-Aa-1.62,u=6+r()*9+Math.cos(c*.19)*2,f=u*(.21+r()*.08),d=o(l,c,h+u),p=o(l,c-f,h),x=o(l,c+f,h),g=r()>.5?"#274087":"#183071";n.tri(p,d,x,g),n.tri(p,o(l-f,c,h+.3),d,"#496dc0")}}function Ev(n,t,e,i,s,r){let o=(u,f,d=0)=>[r*(zn+u),e.slope(f)+e.bank(r*(zn+u))+d,-f],a=Re(e.flags,fi,.08),l=5.5/1.75,c=(u,f,d,p=0)=>n.quad(o(u,i,p),o(f,i,p),o(f,i+s,p),o(u,i+s,p),d);c(0,.26,a),c(.26,l,r===1?"#657992":"#45596f"),c(.32,.56,"#d5e4f4",.045),c(l,l+.38,fi);let h=Re(e.shade,"#9daec4",.63);for(let u=i;u<i+s;u+=10){let f=l+.38,d=10;t.panel(o(f,u),o(d,u),o(d,u+10),o(f,u+10),h,[f*r/16,u/16],[d*r/16,u/16],[d*r/16,(u+10)/16],[f*r/16,(u+10)/16]),n.quad(o(.56,u,.055),o(.56,u+.14,.055),o(l,u+.14,.055),o(l,u,.055),"#34455d"),n.quad(o(.59,u,.06),o(.59,u+2.7,.06),o(.79,u+2.7,.06),o(.79,u,.06),a)}c(9.86,10,"#849ab5",.024)}var yf=n=>n.colors.map((t,e)=>Av(e+1,t));function Av(n,t){let e=ui(512,384,(i,s,r)=>{i.fillStyle=fi,Ze(i,fi,[52,0,510,0,460,384,2,384]),Ze(i,t,[64,13,495,13,448,370,17,370]);for(let o=0;o<4;o++){let a=44+o*40;Ze(i,fi,[a,370,a+13,370,a+63,309,a+50,309])}i.fillStyle="#fff",i.font="italic 900 363px Race,sans-serif",i.textAlign="center",i.fillText(String(n).padStart(2,"0"),261,285);for(let o=0;o<3;o++){let a=248+o*52;Ze(i,"#ffec6b",[a,349,a+24,349,a+56,303,a+32,303])}});return new _e({map:e,side:pe,alphaTest:.42})}function Rv(n,t,e,i,s,r,o){let a=new fe,l=(h,u,f=.042)=>[h,n.slope(u)+f,-u],c=(h,u,f,d,p)=>r.quad(l(h,f),l(h+u,f),l(h+u,d),l(h,d),p);for(let h=t;h<t+e;h+=40){a.panel(l(-3.32,h+12),l(3.32,h+12),l(3.32,h+20),l(-3.32,h+20));for(let u of[-1,1]){c(u*4.67,.17,h+4,h+28,n.flags),c(u*4.99,.07,h+8,h+24,Ea),c(u*1.4,.19,h+26,h+36,n.flags);for(let m=0;m<3;m++)c(u*5.48,.33,h+10+m*4,h+11+m*4,Ea);let f=(m,v)=>{let{x:_,h:y,angle:S}=bi(m);return[u*(_-.068*Math.sin(S)),n.slope(v)+y+.068*Math.cos(S),-v]},d=h+15,p=u>0?d+4:d,x=p-u*4,g=Yi-8.17;for(let m=0;m<5;m++){let v=m/5,_=(m+1)/5,y=g+4*v,S=g+4*_;a.panel(f(y,p),f(y,x),f(S,x),f(S,p),"#fff",[0,v],[1,v],[1,_],[0,_])}}}o.lanes??(o.lanes=yf(n)),a.mesh(o.lanes[i],s)}function Dm(n,t,e,i,s,r,o,a,l){let c=new fe,h=new fe,u=new fe,f=t*i,d=Hi(n.seed+t*6793);vv(h,n,f,i,a),n.colors&&Rv(n,f,i,o,l,c,e);for(let p of[-1,1]){if(bv(c,n,f,i,p),!a.includes(p)){Ev(c,h,n,f,i,p);continue}Mv(c,u,n,f,i,p),Tv(c,n,f,i,p,Hi(n.seed+t*413+p*13));let x=p===1?0:13;for(let m=7;m<i;m+=40)Sv(c,n,f+m+x,p);let g=i<80;(t+p)%3!==0?wv(c,n,f+(g?6:14+x),p,d):r(c,n,p*45,f+(g?21:29+x),p);for(let m=0;m<i*18/80;m++){let v=f+i*d(),_=p*(43+d()*24);s(c,n,d,_,v,6+d()*13,!1)}}h.mesh(e.piste,l),c.mesh(e.static,l),c.forest?.mesh(e.pines,l),u.p.length&&u.mesh(e.banner,l)}function km(n,t,e,i,s,r){let o=new ei;return n.pipes===1?(Dm(n,t,e,i,s,r,0,[-1,1],o),o):(n.centers.forEach((a,l)=>{let c=new ei;c.position.x=a,o.add(c);let h=l===0?[-1]:l===n.pipes-1?[1]:[],u=d=>n.bank(a+d),f={...n,bank:u,floor:(d,p)=>n.slope(p)+u(d),flags:n.colors[l],second:n.colors[l]};Dm(f,t,e,i,s,r,l,h,c)}),Im(n,t*i,i,e.static,o),o)}var Ra="#12224b",_f="#faffff",Nm="#16e6fb",Fm="#ffdf11";function Bm(){return ui(1024,384,(n,t)=>{for(let[e,i]of["PIPE CITY","MEGA PARK"].entries()){n.save(),n.translate(0,192*e),n.fillStyle=Ra,n.fillRect(0,0,t,192),n.font="italic 900 152px Race,sans-serif",n.textAlign="center",n.fillStyle=_f,n.fillText(i,t/2,148,631);for(let s of[-1,1]){n.save(),n.translate(s<0?0:t,0),n.scale(-s,1);for(let r=0;r<3;r++){let o=r*48;Ze(n,r===2?Fm:e?"#ff4081":Nm,[o,0,o+32,0,o+70,96,o+32,192,o,192,o+38,96])}n.restore()}n.restore()}})}function Om(n,t,e,i,s,r){let o=s>0,a=o?0:i.tail.x,l=o?2:i.tail.lane,c=i.colors[l],{arc:h,flat:u,rim:f}=Ut,d=(y,S,A=0)=>[y,i.floor(y,S)+A,-S],p=[0,4,u];for(let y=1;y<=24;y++)p.push(bi(u+(h-u)*y/24).x);let x=[];for(let y of i.centers)for(let S of[-1,1]){let T=y*S===i.centers.at(-1)?[2,6,12,25,45,72,130]:[.26,5.5/1.75,6,10];for(let C of[...p,...T.map(b=>b+f)]){let b=y-a+S*C,M=C>f?.41:.32+Y((C-u)/Ut.radius,0,1)*(S<0?.5:-.16);x.push({x:b,face:M})}}x.sort((y,S)=>y.x-S.x);let g;for(let y=s;y<=s+r;y+=4){let S=i.blend(y),A=[];for(let{x:T,face:C}of x){let b=Y(T,-32,32),M=Qt(b,T,S),P=b===T?i.bank(T,y):Qt(i.bank(b,o?s:s+r),i.city.bank(T+a),S),L=.045*Math.cos(y*.24+M*.34)+.04*Math.sin(y*.11-M*.16),U=Qt(.19+Y((Math.abs(T)-12)/6,0,1)*(T>0?.55:.09),C,S);A.push([[M,i.slope(y)+P,-y],Re(i.snow,i.shade,Y(U+L,0,1)),[T/16,y/16]])}if(g)for(let T=1;T<A.length;T++)for(let C of[g[T-1],g[T],A[T],A[T],A[T-1],g[T-1]])t.vertex(...C);g=A}for(let y of[-1,1]){for(let S=0;S<r;S+=4){let A=s+S,T=(b,M,P=.095)=>d(y*(Qt(15.6,7.86,i.blend(A+b))+M),A+b,P);n.quad(T(0,0),T(0,.33),T(4,.33),T(4,0),c),n.quad(T(0,.51),T(0,.63),T(4,.63),T(4,.51),Ra),S%12===0&&n.quad(T(0,-.45),T(0,-1),T(3,-1),T(3,-.45),Nm);let C=(b,M)=>{let{x:P,angle:L}=bi(M);return d(y*(P-.09*Math.sin(L)),A+b,.1)};for(let[b,M,P]of[[h-2.7,1.42,c],[h-.64,.63,Ra],[Ut.popLine-.25,.39,"#428aff"]])n.quad(C(0,b),C(0,b+M),C(4,b+M),C(4,b),P)}for(let S=0;S<4;S++){let A=s+11+18*S,T=y*20.8,C=i.floor(T,A),b=(L,U,H=0)=>[T+y*L,C+U,-A+H],M=L=>L*.115,P=1.64;n.pipe(b(0,-1),b(M(9),9),.117,Ra,5),n.quad(b(M(1),1),b(M(1)+P,1.4),b(M(9)+P,9.4),b(M(9),9),Ra);for(let L=0;L<5;L++){let U=2.05+1.26*L;n.quad(b(M(U),U,.034),b(M(U)+P,U+.4,.034),b(M(U)+P,U+1.08,.034),b(M(U),U+.68,.034),L===4?Fm:L%2?_f:c)}}for(let S=0;S<3;S++){let A=s+54+S*6,T=(C,b)=>d(y*C,A+b,.065);n.quad(T(.12,1.62),T(3.4,0),T(3.4,1.04),T(.12,2.68),S===2?c:"#2680ed")}}let m=s+31,v=m+12,_=o?.5:0;e.panel(d(-6.1,m,.072),d(6.1,m,.072),d(6.1,v,.072),d(-6.1,v,.072),_f,[0,_],[1,_],[1,_+.5],[0,_+.5])}var Hn="#132450",vf="#425f8c",uh="#f8fcff",Cv="#ffbc08",zm="#fff25a",Pv=n=>n.loop?["#f92c62","#940863","#ff7c3e"]:["#15ffe3","#1851e8","#91fcff"],mr=(n,t,e=0)=>[n,t*vi+e,-t],hh=(n,t,e)=>[n.x+t*n.side[0]+e*n.up[0],vi*n.s+n.h+t*n.side[1]+e*n.up[1],-n.s+t*n.side[2]+e*n.up[2]];function Vm(n,t,e){let{path:i,loop:s}=e,[r,o,a]=Pv(e),l=s?2.54:.69,c=s?.63:.43,h=i.length-1,u=p=>(4.5-l)*Is(p.at),f=(p,x,g)=>hh(p,x+Math.sign(x)*Math.min(Math.abs(x)/l,1)*u(p),g);for(let p=0;p<h;p++){let x=i[p],g=i[p+1],m=(b,M=0)=>f(x,b,M),v=(b,M=0)=>f(g,b,M),_=(b,M,P,L,U)=>n.quad(m(b,M),m(P,L),v(P,L),v(b,M),U),y=x.at/e.length>=qn,S=y?Cv:r,A=Math.min(1,Math.max(0,.46+.46*x.up[1]-.22*x.up[0])),T=y?"#ffc417":s?Re("#839bcb","#fbffff",A):Re("#122058","#3b78af",A);if(s&&!y){let b=x.at/12,M=g.at/12;t.panel(m(-l),m(l),v(l),v(-l),T,[0,b],[.44,b],[.44,M],[0,M])}else _(-l,0,l,0,T);_(l,-c,-l,-c,p%9===0?vf:Hn);for(let b of[-1,1]){let M=b*l,P=M+b*(s?.38:.165);if(_(M,0,P,.045,S),_(P,.045,P,-.095,p%7===0?uh:y?zm:a),_(P,-.095,P,-c,y?"#ff8209":p%9===0?S:o),_(P,-c,M,-c,Hn),s&&_(M,-.64,b*(l-.47),-.99,p%9===0?r:"#213970"),p%8<3&&_(M-b*.15,.014,M-b*.28,.014,y?Hn:r),s&&p%4===0){let L=Math.min(p+4,h);n.quad(m(b*1.65,-.65),m(b*1.78,-.65),hh(i[L],b*.12,-1.19),hh(i[L],0,-1.19),vf)}}if(p%6===0||p===h-1){let b=s?l+.38:l+.165;n.quad(m(-b,-.12),m(b,-.12),m(b,-c),m(-b,-c),Hn)}if(p%7===1&&p+2<=h){let b=y?Hn:s?"#3263ce":uh,M=(P,L)=>f(i[p+2],P,L);for(let P of[-1,1]){let L=P*l*.51;n.quad(m(L,.041),v(L,.041),M(0,.041),v(0,.041),b)}}let C=(b,M)=>mr(b.x+b.h*.29+M*(l+u(b)),b.s-b.h*.12,.067);n.quad(C(x,-1),C(x,1),C(g,1),C(g,-1),"#94b4e4")}let d=s?[.082,.123,.88,.92]:e.turns===2?[.115,.5,.885]:[.154,.846];for(let p of d){let x=i[Math.round(h*p)];if(!(x.h<.35))for(let g of[-1,1]){let m=x.x+g*(s?2:1.4);n.pipe(mr(m,x.s,-.06),hh(x,g*l*.77,-c*.68),.17,vf,5),n.box(m,vi*x.s+.13,-x.s,.69,.27,.95,Hn)}}for(let p of[-1,1]){let x=p*4.9,g=(m,v,_=0)=>mr(x+p*m,e.s+_,v);n.pipe(g(0,0),g(.58,6.5),.17,Hn,5),n.pipe(g(.08,.3),g(.58,6.1),.117,r,5),n.quad(g(.12,1.1),g(1.35,1.76),g(1.76,6.4),g(.53,5.9),o);for(let m=0;m<4;m++){let v=1.68+m*.95,_=.2+m*.077;n.quad(g(_,v,-.05),g(_+1,.5+v,-.05),g(_+1,.85+v,-.05),g(_,.35+v,-.05),m===3?zm:uh)}n.quad(g(0,.12,-18),g(-.28,.12,-18),g(-1.8,.12),g(-1.4,.12),r)}}var Ca=[0,3.5,11,26,50,85,152],bs=[1,.956,.86,.715,.51,.27,0];function pr(n,t,e){let i=Ca[e],s=n+t*351,r=Math.sin(s*.177)+.7*Math.sin(s*.097)+.45*Math.sin(s*.438),a=(1.6+Math.max(0,r+.7)**2*2.4)*(1-e/Ca.length)**3-i,l=41+r*3.8+i*(.56+.13*r);return mr(t*l,n,a)}function Hm(n,t,e,i){let s=i?e.end:e.s,r=i?-1:1,o=i?"#3edcfc":"#fa4070",a=(h,u,f)=>mr(h,s+f*r,u);function l(h,u){if(h<0||h>20)return pr(s,Math.sign(h),u);let f=(h-10)/10,d=Math.cos(h*.78)*.67+Math.sin(h*1.7+.6),p=Math.sin(s*.12+h*2+u)*.6+d,x=Ca[u],g=Math.sqrt(x),m=f*(32+.33*x)+.52*g*p,v=g*(1.25+.86*p)+x*.12;return a(m,-x+g*d*.43,v)}for(let h=-1;h<=20;h++)for(let u=0;u<Ca.length-1;u++){let f=l(h,u),d=l(h+1,u),p=l(h+1,u+1),x=l(h,u+1),g=(h+1)/22,m=g+1/22,v=Math.sin(h*.7)>.36,_=u===0?"#fbf6ff":u>=4?"#b1a8cc":v?"#dcedff":"#b1cbf9";t.panel(f,d,p,x,_,[g,bs[u]],[m,bs[u]],[m,bs[u+1]],[g,bs[u+1]])}if(n.quad(a(-18,-.04,.035),a(18,-.04,.035),a(18,-.82,.89),a(-18,-.82,.89),o),!i)return;let c=(h,u,f)=>mr(h,s+u,f);for(let h=-8;h<8;h++){let u=h*2;n.quad(c(u,0,.09),c(u+2,0,.09),c(u+2,1.3,.09),c(u,1.3,.09),h%2?Hn:o)}for(let h of[-1,1]){let u=h*14;n.pipe(c(u,1,-.2),c(u,1,7),.22,Hn,6);for(let f=0;f<3;f++)n.box(u,s*vi+3+f*1.23,-s-1,.69,.84,.68,f===1?uh:o);for(let f=0;f<5;f++){let d=8+f*5;n.quad(c(h*11,d,.1),c(h*8,d+2,.1),c(h*8,d+3,.1),c(h*11,d+1,.1),"#258dd9")}}}function Gm(n,t,e,i,s,r,o,a,l,c){let h=i+s;for(let f of e.gaps)f.s>=i&&f.s<h&&Hm(n,t,f,!1),f.end>=i&&f.end<h&&Hm(n,t,f,!0);let u=(f,d)=>e.gaps.every(p=>f+d<p.s||f-d>p.end);for(let f of[-1,1]){let d=p=>mr(f*32,p,e.bank(f*32,p));for(let p=i;p<h;p+=2){if(e.inGap(p+1))continue;let x=(p-i)/s,g=x+2/s;t.panel(d(p),d(p+2),pr(p+2,f,0),pr(p,f,0),"#f8faff",[x,1],[g,1],[g,.88],[x,.88]);for(let m=0;m<Ca.length-1;m++)t.panel(pr(p,f,m),pr(p+2,f,m),pr(p+2,f,m+1),pr(p,f,m+1),f>0?"#dbe4ff":"#a9bce8",[x,bs[m]],[g,bs[m]],[g,bs[m+1]],[x,bs[m+1]])}for(let p=0;p<17;p++){let x=i+(p+r())*s/17,g=f*(20.5+r()*9);u(x,6)&&(p%4===0?a(n,e,r,g,x,1.7+r()*1.7,3+r()*4.7):o(n,e,r,g,x,4+r()*9.5))}for(let p=0;p<4;p++){let x=i+p*20;!u(x,4)||e.gaps.some(g=>g.s>x&&g.s-x<32)||(l(n,e,f*17.65,x,-f,p%2?e.flags:e.second,p%2===1),u(x+8,9)&&c(n,e,f*16.5,f*16.69,x+1,14,e.second,.13))}}}var Ms="#fffef6",Ve="#0b2343",Iv="#ff4e16",xo="#ffdf00";var ie=(n,t,e,i=0)=>[n.center(e)+t,n.slope(e)+i,-e],yi=(n,t,e,i=0)=>[n.center(e)+t,n.floor(t,e)+i,-e];function Xm(){let n=new ke;return n.colorSpace=Xe,n.wrapS=n.wrapT=rs,n.anisotropy=4,n}function Ym(){return ui(1024,128,(n,t,e)=>{n.fillStyle=Ve,n.fillRect(0,0,t,e);for(let i=0;i<32;i++)for(let s=0;s<4;s++)(i<9||i>22)&&(i+s)%2&&(n.fillStyle=Ms,n.fillRect(i*32,s*32,32,32));n.fillStyle=xo,n.textAlign="center",n.textBaseline="middle",n.font="italic 900 124px Race, sans-serif",n.fillText("FINISH",t/2,e/2-5,420)})}function Lv(n,t,e){let i=t.megaPark?[-32,-27,-22,-20,-18,-17,-16,-15,-14,-13,-10,-5,0,5,10,13,14,15,16,17,18,20,22,27,32]:[-100,-60,-44,-32,-27,-22,-20,-19,-18,-17,-16,-15,-14,-13,-11,-8,-5,-2,1,4,7,10,12,13,14,15,16,17,18,19,20,22,27,32,44,60,100],s;for(let r=e;r<=e+Ue;r+=2){let o=i.map(a=>{let l=Math.abs(a),c=Y((l-19)/8,0,1),h=Y((l-12)/6,0,1),u=.052*Math.sin(a*.25+r*.09)+.04*Math.sin(a*.47-r*.26)+.036*Math.cos(r*.33+a*.06),f=t.megaPark?0:c*(Math.sin(a*.33+r*.071)*.86+.54*Math.cos(a*.36-r*.193)),d=.19+u*1.47+h*(a>0?.53:.06)+c*.17;t.index===1&&(d+=h*(a<0?.54:-.4));let p=Re(t.snow,t.shade,Y(d,0,1));return[yi(t,a,r,f),p,[a/16,r/16]]});t.megaPark&&t.inGap(r-1)&&(s=null);for(let a=1;s&&a<i.length;a++)for(let l of[s[a-1],s[a],o[a],o[a],o[a-1],s[a-1]])n.vertex(...l);s=o}}function Ia(n,t,e,i,s,r,o,a=.065){let l=Math.ceil(r/2);for(let c=0;c<l;c++){let h=s+c*r/l,u=s+(c+1)*r/l;n.quad(yi(t,e,h,a),yi(t,i,h,a),yi(t,i,u,a),yi(t,e,u,a),o)}}function Pa(n,t,e,i,s,r,o=!0){let[a,l,c]=yi(t,i,s,o?-.55:-1.35),h=r*(.188+e()*.068),u=e()<.5?.002:.502,f=u+.496,d=Math.sign(i)*(.37+e()*.51),p=Re(t.snow,t.shade,o?.035:e()*.51),x=n.forest??(n.forest=new fe),g=(y,S,A)=>{let T=(C,b)=>[a+C*y,l+b*r,c+C*S];x.panel(T(-1,0),T(1,0),T(1,1),T(-1,1),A,[u,0],[f,0],[f,1],[u,1])};if(g(h,h*d,p),Math.abs(i)<t.half&&!t.pipe&&g(-h*d,h,p),!o||Math.abs(i)>25)return;let m=Re(t.shade,t.snow,.46),v=r*(t.index===1?1.07:-.76),_=(y,S)=>yi(t,i+v*S,s-r*.36*S+h*y,.055);for(let y=0;y<4;y++){let S=y/4,A=S+.25;(n.details??(n.details=new fe)).panel(_(-1,S),_(1,S),_(1,A),_(-1,A),m,[u,S*.48],[f,S*.48],[f,A*.48],[u,A*.48])}}function bf(n,t,e,i,s,r,o){let[a,l,c]=yi(t,i,s,-1.42),h=e()>.46,u=h?.522:.002,f=h?.999:.517,d=n.details??(n.details=new fe),p=Re(t.snow,t.shade,.095),x=(g,m)=>[a+g*r,l+m*o,c+Math.sign(i)*g*r*.48];d.panel(x(-1,0),x(1,0),x(1,1),x(-1,1),p,[u,.51],[f,.51],[f,1],[u,1])}function fh(n,t,e,i,s,r,o=!1){let[a,l,c]=yi(t,e,i),h=o?4.8:2.17;n.pipe([a,l-.12,c],[a,l+h,c],o?.055:.035,Ve,4);let u=a+s*(o?.9:.88);if(o){let f=(d,p,x=.04)=>[a+s*d,l+p,c+x];n.quad(f(0,1.01),f(.82,1.36),f(.82,h-.03),f(0,h),r);for(let d=0;d<3;d++){let p=1.4+.61*d;n.quad(f(.02,p,.062),f(.82,p+.44,.062),f(.82,p+.64,.062),f(.02,p+.2,.062),Ms)}}else n.tri([a,l+h,c],[u,l+h-.32,c-.16],[a,l+h-.63,c],r)}function Wm(n,t,e,i,s){let[r,o,a]=yi(t,e,i,-1),l=(h,u,f)=>[r+h,o+u,a+f],c={front:"#87432a",side:"#602e29",top:"#af6a35"};n.box(...l(0,2,0),8,5.5,6,c);for(let h=0;h<7;h++)n.box(...l(0,.4+h*.7,0),8.1,.07,6.1,"#452733");n.box(...l(0,4.75,0),8.65,.25,6.42,Ve);for(let h of[1,-1])n.tri(l(0,7.23,3*h),l(-4,4.75,3*h),l(4,4.75,3*h),c.side),n.quad(l(0,7.45,4),l(0,7.45,-4),l(4.83*h,4.92,-4),l(4.83*h,4.92,4),h>0?t.snow:t.shade),n.quad(l(4.83*h,4.92,4),l(4.83*h,4.92,-4),l(4.83*h,4.51,-4),l(4.83*h,4.51,4),t.shade),n.quad(l(4.83*h,4.92,4),l(0,7.45,4),l(0,7.11,4),l(4.83*h,4.51,4),t.snow);n.box(...l(-2.2,6.8,-1),.82,2.6,.87,c),n.box(...l(-2.2,8.1,-1),1.04,.18,1.04,Ms);for(let h=-1;h<2;h++){let u=t.index===0?"#ffed98":"#ffc733";n.box(...l(h*2.6,3.35,3.1),1.36,1.36,.15,Ve),n.box(...l(h*2.6,3.35,3.19),1.15,1.14,.14,u),n.box(...l(h*2.6,3.35,3.28),.074,1.23,.096,Ve),n.box(...l(-4.12*s,2.9,h*1.7),.21,1.67,.97,u)}}function $m(n,t,e,i,s,r,o){let a=(l,c)=>t(e+l*s,i+c*r);for(let l of[-1,1])n.quad(a(0,.95),a(.5*l,.5),a(.5*l,.12),a(0,.57),o)}function Dv(n,t,e,i){let{x:s,s:r,w:o,len:a,mega:l}=e,c=r-a,h=e.gap?"#ff2861":e.xl?"#6521d1":l?t.flags:t.second,u=(d,p,x=0)=>ie(t,d,p,ai(e,p)+x);for(let d=0;d<12;d++){let p=c+a*d/12,x=c+a*(d+1)/12,g=s-o*.5,m=s+o*.5,v=Re(t.snow,t.shade,.16+.2*d/12);i.panel(u(g,p,.04),u(m,p,.04),u(m,x,.04),u(g,x,.04),v,[g/16,p/16],[m/16,p/16],[m/16,x/16],[g/16,x/16]),d===11&&n.quad(u(g,x-.32,.058),u(m,x-.32,.058),u(m,x,.058),u(g,x,.058),h);for(let _ of[-1,1]){let y=s+_*o*.5;n.quad(u(y,p,.055),u(y,x,.055),ie(t,y+_*Ki,x,.005),ie(t,y+_*Ki,p,.005),d===11?h:t.shadeDeep),n.quad(u(y,p,.064),u(y-_*.27,p,.064),u(y-_*.27,x,.064),u(y,x,.064),h),n.quad(u(y-_*.31,p,.065),u(y-_*.43,p,.065),u(y-_*.43,x,.065),u(y-_*.31,x,.065),Ms),(d===2||d===6||d===9)&&n.quad(u(y-_*.02,p,.077),u(y-_*.27,p,.077),u(y-_*.27,p+.36,.077),u(y-_*.02,p+.36,.077),Ms)}}let f=(d,p)=>u(d,p,.093);for(let d=0;d<(e.xl?4:l?3:2);d++)$m(n,f,s,r-5.56-2.52*d,o*.4,2.63,Re(h,t.shade,.15));for(let d of[-1,1])fh(n,t,s+d*(o/2+.28),r-.35,d,h,!0);for(let d of[-1,1]){let p=s+d*o*.5;n.tri(ie(t,p,r),u(p,r,.055),ie(t,p+d*Ki,r),t.shadeDeep)}n.quad(u(s-o/2,r,.04),u(s+o/2,r,.04),ie(t,s+o/2,r),ie(t,s-o/2,r),t.shadeDeep)}function Uv(n,t,e){let{x:i,s,len:r}=e,o=(a,l,c)=>ie(t,i+a,l,ln(e,l)+c);for(let a=0;a<16;a++){let l=s+r*a/16,c=s+r*(a+1)/16,h=a===0||a===15?xo:t.rail;(a%4===0||a===15)&&(n.pipe(ie(t,i,l,-.22),o(0,l,-.1),.115,Ve,5),n.pipe(ie(t,i-.58,l,.04),ie(t,i+.58,l,.04),.103,Ve,5));for(let u of[-1,1])n.quad(o(.64*u,l,-.025),o(.64*u,c,-.025),o(.64*u,c,-.42),o(.64*u,l,-.42),h),n.quad(o(.64*u,l,0),o(.64*u,c,0),o(.64*u,c,-.08),o(.64*u,l,-.08),Ms),n.quad(o(.44*u,l,.029),o(.44*u,c,.029),o(.64*u,c,.029),o(.64*u,l,.029),xo);n.quad(o(-.64,l,0),o(.64,l,0),o(.64,c,0),o(-.64,c,0),a===0?xo:Ve)}n.quad(o(-.64,s,0),o(.64,s,0),o(.64,s,-.42),o(-.64,s,-.42),t.rail),Ia(n,t,i-.87,i+.7,s,r,t.shade);for(let a of[-1,1])n.quad(ie(t,i+a*1.73,s-3.6,.08),ie(t,i+a*1.73,s,.08),ie(t,i+a*1.13,s,1.06),ie(t,i+a*1.13,s-3.6,.07),t.shade);n.quad(ie(t,i-1.16,s-3.6,.08),ie(t,i+1.16,s-3.6,.08),ie(t,i+1.16,s,1.06),ie(t,i-1.16,s,1.06),t.rail)}function kv(n,t,e){let{x:i,s,len:r,w:o}=e,a=(l,c)=>ie(t,l,c,.124);Ia(n,t,i-o/2,i+o/2,s,r,"#0070db");for(let l=0;l<3;l++)$m(n,a,i,s+r*l/3,o*.73,3.7,xo);for(let l of[-1,1])Ia(n,t,i+o*l/2,i+o*l*.43,s,r,"#2df7ff",.13)}function qm(n,t,e,i){let{x:s,s:r,type:o}=i;o==="pine"?(Pa(n,t,e,s,r,i.height),n.pipe(ie(t,s,r,.04),ie(t,s,r,1.35),.44,Iv,8)):(n.pipe(ie(t,s-3.5,r,.49),ie(t,s+3.5,r,.49),.54,"#783b28",8),n.pipe(ie(t,s-3.42,r,.89),ie(t,s+3.42,r,.89),.27,t.snow,8));let a=s,l=o==="pine"?1.15:.64,c=(h,u)=>ie(t,a+h,r-(o==="pine"?1.72:.59),u+l);n.quad(c(-1,-.52),c(1,-.52),c(1,.52),c(-1,.52),"#ff4e24");for(let h=-1;h<=1;h++)n.quad(c(h*.6-.25,-.37),c(h*.6,-.37),c(h*.6+.27,.37),c(h*.6+.02,.37),Ve)}function Nv(n,t,e){let i=t.length,s=(r,o,a=0)=>ie(t,r,i+a,o);for(let r of[-1,1]){n.box(...s(19*r,8.1),1.12,14,1.3,Ve),n.box(...s(19*r,5.1),1.44,8.25,1.46,t.flags);for(let o=0;o<4;o++)n.box(...s(19*r,4.2+o*1.28),1.5,.46,1.55,Ms);for(let o=0;o<7;o++)fh(n,t,(16+o*.55)*r,i+12-o*5,r,o%2?t.flags:t.second,!0)}for(let r=0;r<38;r++)for(let o=0;o<3;o++){let a=r-19,l=i+o;n.quad(yi(t,a,l,.19),yi(t,a+1,l,.19),yi(t,a+1,l+1,.19),yi(t,a,l+1,.19),(r+o)%2?Ve:Ms)}e.panel(s(-19,11,-.8),s(19,11,-.8),s(19,15,-.8),s(-19,15,-.8)),n.box(...s(0,13),39.3,4.24,1.16,xo)}function Fv(n,t,e){let i=t.center(e),s=(o,a=0,l=0)=>[i+o,t.slope(e)+16+2*(o/47)**2+a,-e-o*.26+l],r=o=>{let a=(l,c,h)=>s(o).map((u,f)=>u+[l,c,h][f]);n.pipe(a(0,0,0),a(0,-1.42,0),.095,Ve),n.box(...a(0,-1.23,0),2.87,.34,2.16,Ve),n.box(...a(0,-1.52,0),3.21,.48,2.46,"#f32820"),n.box(...a(0,-2.39,0),3.18,1.48,2.4,{front:"#09284c",side:"#164367",top:Ve}),n.box(...a(0,-3.4,0),3.22,.86,2.46,{front:"#ff391d",side:"#a21235",top:Ve}),n.box(...a(0,-3.94,0),2.99,.26,2.23,Ve);for(let l of[-1,0,1])n.box(...a(l*1,-2.37,1.225),.84,1.03,.09,l===0?"#185987":"#3c92bb"),n.box(...a(l*1,-2.64,1.28),.84,.3,.06,"#113963")};for(let o of[-42,42])n.pipe(s(o,-26),s(o,.64),.38,Ve),n.box(...s(o,.29),1.45,.43,4.7,Ve);for(let o=-90;o<90;o+=9)n.pipe(s(o,0,0),s(o+9,0,0),.087,Ve,3),n.pipe(s(o,.34,0),s(o+9,.34,0),.063,Ve,3);for(let o=-66;o<65;o+=22)r(o)}function Km(n,t,e,i=Ue){var f;if(n.pipe)return km(n,t,e,i,Pa,Wm);let s=t*Ue,r=n.city&&(s===n.pipeStart-Ue||n.tail&&t===0),o=Hi(n.seed+6394349*(t+5)),a=new ei,l=new fe,c=new fe,h=new fe,u=n.megaPark?new fe:null;if(r||Lv(c,n,s),r)Om(l,c,h,n,s,Ue);else if(u)Gm(l,u,n,s,Ue,o,Pa,bf,fh,Ia);else for(let d of[-1,1]){for(let p=0;p<(n.index===3?5:13);p++){let x=s+(p+o())*Ue/13,g=d*(19.8+o()*9.8),m=3.75+o()*8;p%5===2?bf(l,n,o,g,x,1.3+o()*2,2.6+o()*3):Pa(l,n,o,g,x,m)}for(let p=0;p<(n.index===3?11:36);p++){let x=s+o()*Ue,g=d*(30+o()*34);Pa(l,n,o,g,x,4+o()*11,!1)}n.index!==3&&(t+d)%4===0&&Wm(l,n,d*24,s+36,d),(t+d)%3===0&&bf(l,n,o,d*31,s+64,8.3,11.3);for(let p=0;p<4;p++){let x=s+20*p;fh(l,n,d*17.65,x,-d,p%2?n.flags:n.second,p===0),Ia(l,n,d*16.5,d*16.64,x+1,15,Re(n.second,n.shade,.42),.13)}if((t+d)%3===0)for(let p=0;p<7;p++){let x=s+6*p,g=d*18.15,m=(v,_)=>yi(n,g,x+v,_);l.pipe(m(0,-.2),m(0,1.52),.069,n.flags,5);for(let v=0;v<4;v++)l.quad(m(0,.18+v*.34),m(6,.18+v*.34),m(6,.27+v*.34),m(0,.27+v*.34),n.flags)}}!n.megaPark&&n.index!==3&&t>=0&&(t===0||t%5===0)&&s<n.length-130&&Fv(l,n,s+73);for(let d of n.objects)if(!(d.s<s||d.s>=s+Ue)){if(d.type==="stunt"&&Vm(l,c,d),d.type==="ramp"&&Dv(l,n,d,c),d.type==="rail"&&Uv(l,n,d),d.type==="boost"&&kv(l,n,d),d.type==="log"&&qm(l,n,o,d),d.type==="pine"){let p=new fe;qm(p,n,o,d);let x=p.forest.mesh(e.pines,a);((f=a.userData).canopies??(f.canopies=[])).push({tree:x,s:d.s}),p.mesh(e.static,a),p.details?.mesh(e.details,a)}d.type==="finish"&&Nv(l,n,h)}return c.mesh(e.piste,a),l.mesh(e.static,a),l.forest?.mesh(e.pines,a),l.details?.mesh(e.details,a),h.p.length&&h.mesh(r?e.junction:e.sign,a),u?.p.length&&u.mesh(e.cliff,a),a}function Bv(){return ui(160,160,n=>{for(let[t,e]of[[79,"#ff8e03"],[75,"#fff9b8"],[66,"#ffcb05"],[58,"#ffad0a"]])n.beginPath(),n.arc(80,80,t,0,oi),n.fillStyle=e,n.fill();Ze(n,"#ca5900",[84,26,35,90,67,90,51,142,130,70,94,70,118,26]),Ze(n,"#ffffba",[81,23,33,85,69,85,53,137,125,65,89,65,111,23])})}function Ov(){let n=new fe,t=(e,i,s)=>[Math.sin(e)*i,Math.cos(e)*i,s];for(let e=0;e<64;e++){let i=e*oi/64,s=(e+1)*oi/64,r=(o,a,l,c)=>n.quad(t(i,o,l),t(s,o,l),t(s,a,l),t(i,a,l),c);if(r(2.61,2.97,0,e%16<2?"#fffbee":e%16<4?"#ff6d00":"#ffba03"),r(2.61,2.69,.02,"#fffbc1"),r(2.9,2.97,.02,"#ed6800"),r(3.095,3.15,0,"#fff5b2"),n.quad(t(i,2.61,0),t(s,2.61,0),t(s,2.61,-.36),t(i,2.61,-.36),"#ff7800"),e%16===0){let o=t(i,2.6,.1),a=Math.sin(i),l=Math.cos(i);n.tri(t(i-.1,2.69,.1),t(i+.1,2.69,.1),[o[0]-a*.39,o[1]-l*.39,.1],"#fffde5")}}return n}var dh=class{constructor(t,e){this.count=48;let i=new Zo(.53,20),s=new _e({map:Bv(),side:pe,alphaTest:.4});this.tokens=new cs(i,s,this.count),this.tokens.frustumCulled=!1,this.tmp=new Ye,t.add(this.tokens);let r=Ov().geometry();this.hoops=Array.from({length:7},()=>{let a=new Le(r,e);return t.add(a),a});let o=ui(64,64,a=>{let l=a.createRadialGradient(32,32,0,32,32,31);l.addColorStop(0,"#fffcd3"),l.addColorStop(.24,"#ffed6999"),l.addColorStop(1,"#ffed5900"),a.fillStyle=l,a.fillRect(0,0,64,64)});this.glow=new cs(new Un(2.15,2.15),new _e({map:o,depthWrite:!1,opacity:.38,transparent:!0,blending:qs}),this.count),this.glow.frustumCulled=!1,t.add(this.glow)}update(t){let e=0,i=0,s=t.course,r=t.fall?Math.min(6,t.crash*14,t.fall.age*14)-1.2:-1.2;for(let o=t.first;o<s.objects.length;o++){let a=s.objects[o];if(a.s-t.s>145)break;if(!(a.s-t.s<r||a.type!=="bolt"&&a.type!=="hoop"||t.collected.has(a.key))){if(a.type==="bolt"&&e<this.count){let l=t.time*4.5+a.key*.47,c=this.tmp;c.position.set(...ie(s,a.x,a.s,a.h+Math.sin(l)*.104)),c.rotation.set(-.3,.51*Math.sin(l),.03*Math.cos(l)),c.updateMatrix(),this.tokens.setMatrixAt(e,c.matrix),c.position.z-=.12,c.updateMatrix(),this.glow.setMatrixAt(e,c.matrix),e++}if(a.type==="hoop"&&i<this.hoops.length){let l=this.hoops[i++];l.position.set(...ie(s,a.x,a.s,a.h)),l.visible=!0,l.scale.setScalar(a.radius/2.85),l.rotation.set(-.18,-Math.atan((s.center(a.s+2)-s.center(a.s-2))*.25),t.time*.83,"YXZ")}}}for(;i<this.hoops.length;i++)this.hoops[i].visible=!1;this.tokens.count=this.glow.count=e,this.tokens.instanceMatrix.needsUpdate=this.glow.instanceMatrix.needsUpdate=!0}},ph=class{constructor(t){this.max=350,this.seed=Hi(97),this.at=0,this.dust=[],this.tmp=new Ye;let e=ui(64,64,s=>{let r=Hi(721),o=s.createRadialGradient(32,32,1,32,32,31);o.addColorStop(0,"#fffffff0"),o.addColorStop(.31,"#ffffffaa"),o.addColorStop(.7,"#ffffff30"),o.addColorStop(1,"#ffffff00"),s.fillStyle=o,s.fillRect(0,0,64,64);for(let a=0;a<85;a++){let l=r()*oi,c=r()*29,h=r()*1.9;s.fillStyle="rgba(255,255,255,"+(.12+r()*.7)+")",s.fillRect(32+Math.sin(l)*c,32+Math.cos(l)*c,h,h)}});this.puffs=new cs(new Un(2,2),new _e({map:e,transparent:!0,depthWrite:!1}),this.max),this.puffs.frustumCulled=!1,this.puffs.renderOrder=2,t.add(this.puffs),this.impacts=new cs(this.puffs.geometry,this.puffs.material,240),this.impacts.frustumCulled=this.impacts.visible=!1,this.impacts.renderOrder=2,t.add(this.impacts);let i=new wi;this.trails=new Float32Array(1944),i.setAttribute("position",new si(this.trails,3).setUsage(Fc)),this.track=new Le(i,new _e({color:"#5479a3",transparent:!0,opacity:.28,side:pe,depthWrite:!1})),this.track.frustumCulled=!1,t.add(this.track),this.last=null,this.pos=0,this.freq=0}reset(){this.dust.length=0,this.at=0,this.freq=0,this.last=null,this.impacts.visible=!1,this.trails.fill(0),this.track.geometry.attributes.position.needsUpdate=!0}rebase({city:t,x:e,s:i}){let s=t.slope(i);for(let o of this.dust)o.x-=e,o.y-=s,o.z+=i;this.last=null;let r=this.trails;for(let o=0;o<r.length;o+=3)r[o]-=e,r[o+1]-=s,r[o+2]+=i;this.track.geometry.attributes.position.needsUpdate=!0}spray(t,e,i,s="snow"){let r=this.seed,o=Math.sign(-t.vx||1),a=t.course,l=a.center(t.s)+t.x,c=a.slope(t.s)+t.h,h=-t.s,u=t.pipe?.angle||0,f=-Math.sin(u),d=Math.cos(u);for(let p=0;p<e;p++){let x=s==="snow",g=x?(.054+r()**2*.21)*i:.043+r()*.051,m=(x?.33:.52)+r()*.31,v=r()-.5,_=this.dust[this.at];_||(this.dust[this.at]=_={});let y=s==="rail",S=x?0:y?.06:1.1;if(Object.assign(_,{x:l+v*.5-t.turn*.48-.1,y:c+S+.09+r()*.16,z:h+.32+r()*.43,dx:(v*7+(x?o*Math.abs(t.turn)*3.1:0))*i,dy:(.62+r()*(y?2.62:4.1))*i,dz:-r()*2.6-(x?t.speed*.12:0),rot:r()*6.2,life:m,left:m,initial:g,color:x?Re(a.snow,a.shade,r()*.75):r()>.6?"#fffad0":s==="rush"?"#08edff":"#ffcb00",rail:y}),t.pipe){let A=_.y-c,T=v*.44;_.x=l+f*A+d*T,_.y=c+d*A-f*T;let C=_.dy,b=_.dx;_.dx=d*b+f*C,_.dy=d*C-f*b}this.at=(this.at+1)%this.max}}drawImpacts(t,e,i){let{impacts:s,tmp:r}=this,o=t.fall;if(s.visible=!1,!o)return;let a=0,l=o.impacts;for(let c=l.length-1;c>=0;c--){let h=l[c],u=o.age-h.time;if(u>.65)break;let f=Hi(273+c*73),d=h.power,p=(36+68*d)*(i?.36:1);for(let x=0;x<p&&a<s.instanceMatrix.count;x++){let g=h.rail&&x%3!==0,m=g||x%4===0,v=.24+f()*.4,_=f()-.5,y=f(),S=f(),A=f(),T=f()*oi;if(u>v)continue;let C=.57+d*.82;r.position.set(_*(.45+u*C*11),.09+u*(.8+y*C*(m?7:4)),-u*(1+S*10)),r.position.applyQuaternion(h.surface).add(h.position),r.position.y-=Te*.5*u*u,r.quaternion.copy(e.quaternion),r.rotateZ(T+u*3);let b=(1-u/v)*C*(m?.038+A*.06:.1+A**2*.25+u*.45);r.scale.set(b,g?b*4:b,1),r.updateMatrix(),s.setMatrixAt(a,r.matrix),g?La.set(x%2?"#ffae21":"#fff7b3"):La.setRGB(.49+.51*A,.65+.35*A,1),s.setColorAt(a++,La)}}s.visible=a>0,s.count=a,s.instanceMatrix.needsUpdate=!0,a&&(s.instanceColor.needsUpdate=!0)}update(t,e,i,s){let r=t.course;this.drawImpacts(t,s,i);let o=!t.air&&!t.rail&&!t.ramp&&(!t.fall||!t.fall.stoppedAt&&t.fall.centroid.y+t.fall.clearance<.5),a=t.fall?Math.min(120,15*t.boardSpeed):55+Math.abs(t.turn)*55+t.brake*64;this.freq+=e*(t.rail?67:o?a:t.rush?22:0)*(i?.48:1),this.freq>1&&(this.spray(t,Math.floor(this.freq),t.rail?.69:.57+.3*Math.abs(t.turn),t.rail?"rail":t.rush?"rush":"snow"),this.freq%=1);let l=t.fall?.245:.054+.067*Math.abs(t.turn);if(!o)this.last=null;else if(!this.last||this.last.s<t.s-.24){let h={s:t.s};if(t.pipe){let u=t.pipe.speed*t.pipe.direction,f=Math.hypot(u,t.speed)||1,d=p=>{let{x,h:g,angle:m}=bi(t.pipe.q+p*t.speed/f);return ie(r,t.pipe.offset+x-.048*Math.sin(m),t.s-p*u/f,g+.048*Math.cos(m))};h.a=d(-l),h.b=d(l)}else h.a=ie(r,t.x-l,t.s,t.h+.045),h.b=ie(r,t.x+l,t.s,t.h+.045);this.last&&(this.trails.set([...this.last.a,...this.last.b,...h.a,...h.a,...this.last.b,...h.b],this.pos),this.pos=(this.pos+18)%this.trails.length,this.track.geometry.attributes.position.needsUpdate=!0),this.last=h}let c=0;for(let h of this.dust){if(h.left<=0)continue;if(h.left-=e,h.x+=e*h.dx,h.y+=e*h.dy,h.z+=e*h.dz,h.dy-=Te*e,h.y<r.slope(-h.z)-.12){h.left=0;continue}let u=h.initial*Math.max(0,h.left/h.life),f=this.tmp;f.position.set(h.x,h.y,h.z),s?f.quaternion.copy(s.quaternion):f.quaternion.identity(),f.rotateZ(h.rot+h.left*(h.rail?.6:2.2)),h.rail?f.scale.set(u*.62,u*3.45,1):f.scale.set(u,u,1),f.updateMatrix(),this.puffs.setMatrixAt(c,f.matrix),this.puffs.setColorAt(c,Array.isArray(h.color)?La.fromArray(h.color):La.set(h.color)),c++}this.puffs.count=c,this.puffs.instanceMatrix.needsUpdate=!0,c&&(this.puffs.instanceColor.needsUpdate=!0)}},La=new qt;function Zm(n){let t=ui(128,128,i=>{let s=i.createRadialGradient(64,64,0,64,64,62);s.addColorStop(0,"#fff"),s.addColorStop(.33,"#ffffffb5"),s.addColorStop(.76,"#ffffff2a"),s.addColorStop(1,"#fff0"),i.fillStyle=s,i.fillRect(0,0,128,128),i.filter="blur(5px)",i.fillStyle="#ffffffd8",i.beginPath(),i.ellipse(64,64,11,45,0,0,oi),i.fill()}),e=new Le(new Un(1.65,2.68),new _e({map:t,transparent:!0,opacity:.52,color:"#142c58",depthWrite:!1,side:pe}));return n.add(e),e}var mh=class{constructor(t){this.verts=14,this.sides=[-1,1].map((e,i)=>{let s=new wi,r=new Float32Array((this.verts-1)*18),o=new si(r,3).setUsage(Fc);s.setAttribute("position",o);let a=new _e({color:i?"#ffde29":"#27f9fb",opacity:.83,transparent:!0,side:pe,depthWrite:!1}),l=new Le(s,a);return l.frustumCulled=!1,t.add(l),{side:e,pos:o,array:r,mesh:l,mat:a,dots:[]}}),this.clock=0}reset(){for(let t of this.sides)t.mesh.visible=!1,t.dots.length=0}update(t,e,i,s){let r=e.air,o=e.fall?.loose&&e.fall.age<.85,a=o||e.rail?.stunt||r&&(r.special||r.spin.duration||r.flip.duration||r.boosted);if(s||!a&&!e.rush){this.reset();return}this.clock+=i,t.deck.updateWorldMatrix(!0,!1);for(let{pos:l,array:c,mesh:h,mat:u,dots:f,side:d}of this.sides){let p=new k(d*.949,.12,0).applyMatrix4(t.deck.matrixWorld),x=f.at(-1);for((!x||this.clock-x.t>.009)&&f.push({p,t:this.clock});f.length>this.verts||this.clock-f[0].t>.163;)f.shift();if(h.visible=f.length>=2,!h.visible)continue;u.color.set(d<0?"#00eaff":r?.special?.color||"#ffbd0c"),u.opacity=.83*(o?Y((.85-e.fall.age)/.36,0,1):1);let g=0;for(let m=1;m<f.length;m++){let v=f[m].p,_=f[m-1].p,y=.065*(m-1)/f.length,S=.065*m/f.length;c.set([_.x,_.y+y,_.z,v.x,v.y+S,v.z,v.x,v.y-S,v.z,v.x,v.y-S,v.z,_.x,_.y-y,_.z,_.x,_.y+y,_.z],g),g+=18}c.fill(0,g),l.needsUpdate=!0}}};var Da=new k,gh=new k;function Jm(n){let t=n.fall;return Da.copy(t.centroid).applyQuaternion(t.surface),Da.x+=n.course.center(n.s)+n.x,Da.y+=n.course.slope(n.s)+n.h,Da.z-=n.s,Da}function jm(n,t){let e=n.fall;if(!e.loose||e.age>=2.4)return 0;let i=Ft(Y((2.4-e.age)/1.05,0,1))*Ft(Y(e.age/.28,0,1));return gh.subVectors(e.loose.position,t).clampLength(0,5.8),t.addScaledVector(gh,(n.pipe?.145:.34)*i),gh.length()*.54*i}function Qm(n,t,e){for(let i=12;i>0;i--){let s=i/12,r=-Qt(e.z,t.z,s),o=Qt(e.x,t.x,s)-n.center(r),a=n.floor(o,r);t.y=Math.max(t.y,e.y+(a+.1-e.y)/s+.95)}}function zv(n,t,e,i){for(let s of Object.values(n).flat())s.onBeforeCompile=r=>{r.uniforms.parkSky={value:t},r.uniforms.parkUV={value:t.matrix},r.uniforms.parkSize={value:e},r.uniforms.horizon={value:i},r.vertexShader=`varying vec3 parkView;
`+r.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 parkView=mvPosition.xyz;`),r.fragmentShader=`varying vec3 parkView;
        uniform sampler2D parkSky;
        uniform mat3 parkUV;
        uniform vec2 parkSize;
        uniform vec2 horizon;
      `+r.fragmentShader.replace("#include <fog_fragment>",`#include <fog_fragment>
        float fade=smoothstep(horizon.x,horizon.y,length(parkView));
        if (fade > 0.) {
          vec2 skyUV=(parkUV*vec3(gl_FragCoord.xy/parkSize,1.)).xy;
          vec3 backdrop=linearToOutputTexel(texture2D(parkSky,skyUV)).rgb;
          gl_FragColor.rgb=mix(gl_FragColor.rgb,backdrop,fade);
        }
      `)}}var xh=class{constructor(t,e,i){this.settings=e,this.media=i,this.canvas=t;let r=document.createElement("canvas").getContext("webgl2",{powerPreference:"high-performance"}),o=r?.getExtension("WEBGL_debug_renderer_info");this.software=!r||!!(o&&/swiftshader|llvmpipe|software renderer/i.test(r.getParameter(o.UNMASKED_RENDERER_WEBGL))),r?.getExtension("WEBGL_lose_context")?.loseContext(),this.software?this.renderer=new ho(t):this.renderer=new Vc({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.camera=new ti(60,1,.06,265),this.aim=new k,this.scene=new Gs,this.materials={banner:new _e({map:Um(),side:pe}),cliff:new _e({vertexColors:!0,side:pe}),static:new _e({vertexColors:!0,side:pe}),piste:new _e({vertexColors:!0,side:pe,map:Xm()}),pines:new _e({vertexColors:!0,side:pe,alphaTest:.39}),sign:new _e({map:Ym(),side:pe})},this.materials.pines.userData.mipScale=1,this.materials.cliff.userData.mipScale=4,this.materials.details=this.materials.pines.clone(),this.ambient=new ea("#fffaf1","#bccaf7",1.9),this.key=new ds("#fff2d0",2.2),this.back=new ds("#d1f4ff",.89),this.back.position.set(-4,3,-3),this.scene.add(this.ambient,this.key,this.back),this.sections=new Map,this.backgrounds=new Map,this.rider=new po(this.scene),this.shadow=Zm(this.scene),this.boardShadow=this.shadow.clone(),this.boardShadow.material=this.shadow.material.clone(),this.boardShadow.visible=!1,this.scene.add(this.boardShadow),this.collect=new dh(this.scene,this.materials.static),this.spray=new ph(this.scene),this.trails=new mh(this.scene),this.limit=this.software?1190:1920,this.count=0,this.average=0,this.cameraState={},this.size=new Jt,this.horizon=new Jt(105,171),this.resize()}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight,i=this.settings.quality,s=i==="High"?2560:i==="Low"?950:this.limit,r=Math.min(devicePixelRatio||1,1.65,s/t,s*.78/e);this.renderer.setSize(Math.round(t*r),Math.round(e*r),!1),this.size.set(this.canvas.width,this.canvas.height),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.aspect=t/e}performance(t){if(!(this.settings.quality!=="Auto"||t>.24)&&(this.count++,this.average+=t,this.count>33)){let e=this.average/this.count,i=e>1/39?Math.max(640,Math.round(this.limit*.8)):e<1/58&&!this.software?Math.min(1920,this.limit+112):this.limit;this.limit!==i&&(this.limit=i,this.resize()),this.count=0,this.average=0}}async prepare(t,e){let i=async a=>{let l=await e?.get(a),c=l?new ke(l):await new Qo().loadAsync(this.media(a+".webp"));return l&&(c.needsUpdate=!0),c.colorSpace=Xe,c};this.surfaces||(this.surfaces=Promise.all([i("snow"),i("pines")]).then(([a,l])=>{let{piste:c,pines:h}=this.materials;c.map.image=a.image,c.map.needsUpdate=!0,this.software||c.color.setRGB(1.36,1.2,1.07),h.map=l})),!t.pipe&&!this.details&&(this.details=Promise.all([i("rocks"),this.surfaces]).then(([a])=>{let{pines:l,details:c}=this.materials;c.map=ui(1024,1024,h=>{h.drawImage(l.map.image,0,532,1024,492),h.globalCompositeOperation="source-in",h.fillStyle="#e1edff",h.fillRect(0,532,1024,492),h.globalCompositeOperation="source-over",h.drawImage(a.image,0,0,1024,502)})})),t.megaPark&&!this.cliff&&(this.cliff=i("cliff").then(a=>{this.materials.cliff.map=a})),this.backgrounds.has(t.id)||this.backgrounds.set(t.id,i(t.id));try{[this.sky]=await Promise.all([this.backgrounds.get(t.id),this.surfaces,this.details,t.megaPark?this.cliff:null])}catch(a){throw this.backgrounds.delete(t.id),this.surfaces=this.details=null,t.megaPark&&(this.cliff=null),a}this.scene.background=this.sky,this.scene.fog=new Vs(t.fog,47,190),this.key.color.set(t.sun);let s=t.id==="sunset"||t.id==="pipe-city"||t.megaPark;this.key.position.set(s?-6:5,s?4:7,-2),this.back.position.set(s?3:-4,3,4),this.back.color.set(s?"#f9e6ef":"#d5ecff"),this.ambient.color.set(t.index===2?"#d5eaff":"#fffdf8"),this.key.intensity=t.index===2?1.78:2.25,this.rider.tilt=this.rider.lean=this.rider.slide=this.rider.rise=0,this.spray.reset(),this.trails.reset(),this.cameraState={};let r=t.pipes>1;this.scene.userData.horizon=r?this.horizon:null,this.horizon.set(105,171);let o=t.city?"mixed":"park";if(r&&!this[o]){let{piste:a,banner:l,pines:c,static:h,details:u,cliff:f}=this.materials,d=this[o]={piste:a.clone(),static:h.clone(),banner:l.clone(),pines:c.clone(),lanes:yf(t)};t.city&&Object.assign(d,{cliff:f.clone(),details:u.clone(),junction:new _e({map:Bm(),side:pe})}),this.software||zv(d,this.sky,this.size,this.horizon)}this.track(t,0),this.resize()}removeSection(t){let e=this.sections.get(t);this.scene.remove(e),e.traverse(i=>{i.geometry&&i.geometry.dispose()}),this.sections.delete(t)}range(t,e,i,s,r=Ue,o=0,a=0){if(e>=i)return;let l=t.megaPark&&(t.city||t.pipe)?t:t.id;for(let c=Math.floor(e/r);c*r<i;c++){let h=(t.pipe?"wall":"slope")+c,u=this.sections.get(h);u&&u.userData.source!==l&&(this.removeSection(h),u=null),u||(u=Km(t,c,s,r),u.userData.source=l,this.sections.set(h,u),this.scene.add(u)),u.userData.active=!0,u.position.set(o,t.slope(a)-t.slope(0),-a)}}track(t,e,i=!1,s=null){s&&(t=s,e-=t.tail.s);let r=t.pipes>1,o=t.megaPark&&t.tracks.find(h=>e>=h.s&&e<=h.s+h.len+16),a=e-(t.city&&!i?34:r?182:i||t.pipe?156:16),l=o?Math.min(a,o.s):a,c=e+(i&&!r?150:182);if(t.city){let h=t.tail,u=s?h.x:0,f=s?h.s:0;h&&l<0&&this.range(h.city,l+h.s,Math.min(0,c)+h.s,this.mixed,Vi,u-h.x,f-h.s),this.range(t,h?Math.max(0,l):l,Math.min(t.pipeStart,c),this.mixed,Ue,u,f),this.range(t.city,Math.max(t.pipeStart,l),c,this.mixed,Vi,u,f)}else this.range(t,l,c,r?this.park:this.materials);for(let[h,u]of this.sections){if(!u.userData.active){this.removeSection(h);continue}u.userData.active=!1;let f=u.userData.canopies;if(f)for(let d of f)d.tree.visible=e<d.s+.2||e>d.s+11}}pose(t,e){if(!t.flow)return this.follow(t,e);let i=this.camera,s=this.cameraState,r=!!t.pipe,o=t.x,a=t.h+t.course.slope(t.s),l=-t.s;s.wasPipe!==r&&(s.boom&&(s.change={boom:s.boom.clone(),rotation:i.quaternion.clone(),fov:i.fov,t:0}),s.y=s.lead=s.yaw=s.follow=s.lift=s.span=s.fly=void 0,s.wasPipe=r),this.follow(t,e);let c=s.change;if(c){c.t=Math.min(1,c.t+e/.66);let f=Ft(c.t),d=i.position;d.set(Qt(o+c.boom.x,d.x,f),Qt(a+c.boom.y,d.y,f),Qt(l+c.boom.z,d.z,f)),i.quaternion.slerp(c.rotation,1-f),i.fov=Qt(c.fov,i.fov,f),i.updateProjectionMatrix(),f>=1&&(s.change=null)}(s.boom??(s.boom=new k)).set(i.position.x-o,i.position.y-a,i.position.z-l);let h=Y(.89*this.aspect/1.68,.33,.92),u=Y(-i.rotation.y*.14,-(1-h)*.48,(1-h)*.48);this.sky.repeat.set(h,.824),this.sky.offset.set((1-h)*.5+u,Y(.099+(i.rotation.x+.39)*.36,.002,.176))}follow(t,e){let i=this.camera,s=t.course,r=this.cameraState,o=(M,P,L=8)=>r[M]=r[M]===void 0?P:Yt(r[M],P,L,e);if(t.pipe)return this.pipeCamera(t,o);let a=this.settings.lowMotion?0:1,l=t.s,c=t.turn,h=o("fast",t.rush?1:t.boost?.6:0,3),u=Math.atan((s.center(l+9)-s.center(l-6))/15),f=o("head",u,9),d=Math.min(1,t.h/5),p=4.87+d*.48+Math.max(0,1.2-this.aspect)*1.4,x=-.398+((s.slope(l+9)-s.slope(l-7))/16+.218)*.5-.025*d,g=o("roll",.05*c*a,6),m=s.slope(l)+4.46+o("y",t.h*.885+Math.max(0,t.h-6)*.099,22)-.25*h*a,v=s.center(l)+t.x,_=o("lead",c*.53,10);i.position.set(v-p*Math.sin(f)-_,m,-l+p*Math.cos(f));let y=o("pitch",x,6);i.rotation.set(y,-f-c*.066+Y(t.x*.0045,-.07,.07),g,"YXZ"),i.fov=60+Math.max(0,1-this.aspect)*9+a*(h*5.25+t.tuck*1.8+d*1.75),s.megaPark&&this.parkCamera(t),t.fall&&this.tumbleCamera(t,u),i.updateProjectionMatrix();let S=this.sky,A=Y(.89*(this.aspect/1.68),.33,.92),T=s.megaPark?.824:1.99+Math.max(0,1.5-this.aspect)*.19;S.repeat.set(A,T);let C=s.megaPark?-i.rotation.y*.14:-i.rotation.y*.105,b=s.megaPark?Y(.099+(i.rotation.x+.39)*.36,.002,1-T):1-T-.131+(i.rotation.x+.397)*.63;S.offset.set((1-A)*.5+Y(C,-(1-A)*.48,(1-A)*.48),b),this.placeShadow(t,u)}tumbleCamera(t,e){let{camera:i,aspect:s}=this,{fall:r,course:o}=t,a=Ft(Y(r.age/.42,0,1))*Ft(Y(t.crash/.57,0,1)),l=(t.pipe?t.pipe.direction:r.cameraSide)*(.7+.32*r.age/r.duration)-e,c=Jm(t),h=jm(t,c),u=(4.36+.32*r.severity+h)*Math.max(1,.86/s),f=i.position,d=i.getWorldDirection(this.aim).multiplyScalar(6).add(f);if(this.settings.lowMotion){c.y+=.58,i.lookAt(d.lerp(c,.65*a));return}let p=i.rotation.z;f.x=Qt(f.x,c.x+u*Math.sin(l),a),f.z=Qt(f.z,c.z+u*Math.cos(l),a),f.y=Qt(f.y,c.y+u*.47-(r.centroid.y-.75)*.55,a),Qm(o,f,c),c.y+=.43,d.lerp(c,a),i.lookAt(d);let x=r.contacts.at(-1),g=(r.age-x.time)*28,m=Math.sin(g)*Math.exp(-g*.43)*x.power;i.rotateZ(p*(1-a)+r.side*(.036*a+.105*m)),i.fov=Qt(i.fov,54+Math.max(0,1-s)*8,a)+m*4}parkCamera(t,e=null){let{camera:i,aspect:s}=this,{s:r,x:o,h:a,rail:l}=t;if(e===null&&(i.position.z+=.46),e===null&&!this.settings.lowMotion&&t.time<2.2){let Q=1-Ft(Y((t.time-.2)/2,0,1));i.position.z+=Q*3.4,i.position.y+=Q*1.45,i.rotation.x+=Q*.145,i.fov+=Q*9}if(t.air?.gap&&e===null){let Q=Ft(Y(t.air.t/.85,0,1))*Ft(Y(a/12,0,1));i.position.z+=Q*3.5,i.position.y+=Q*2.8,i.rotation.x-=Q*.152,i.fov+=Q*5}if(!l?.stunt)return;let c=t.grind,h=Ft(Y(Math.min(c.progress,1-c.progress)/.175,0,1)),{lo:u,t:f}=Mr(l,c.distance),d=l.path[u].up,p=l.path[u+1].up,x=Qt(d[0],p[0],f),g=Qt(d[1],p[1],f),m=Qt(d[2],p[2],f),v=e!==null,_=(v?.82:1)*Math.max(1,.79/s),y=t.course.slope(r)+a,S=l.hand,A=v?e===0?Math.sin(c.progress*Math.PI*2)*.28:e===2?-.21:.1:0,T=l.loop?1.47+A:.13+A,C=_*(l.loop?7.2:6.6),b=Math.sin(T)*S*C,M=Math.cos(T)*C,P=b*x+.45*g+M*m,L=l.loop?2.68-P*.81:Math.max(2.53,2.28-P),U=b+x*L,H=.45+g*L,X=M+m*L,O=i.position,J=v?this.aim.set(o,y+.79,-r):i.getWorldDirection(this.aim).multiplyScalar(6.1).add(O),z=i.rotation.z;O.x=Qt(O.x,o+U,h),O.y=Qt(O.y,y+H,h),O.z=Qt(O.z,-r+X,h),J.x=Qt(J.x,o+x*.78,h),J.y=Qt(J.y,y+g*.78+.45,h),J.z=Qt(J.z,-r+m*.78,h),i.lookAt(J),i.rotateZ(z*(1-h)),i.fov=Qt(i.fov,(v?49:62)+Math.max(0,1-s)*9,h)}syncRail(t){let e=t.rail?.bridge?t.rail:t.air?.transfer?.rail,i=t.grind?.next;e!==this.litRail&&(this.litRail=e,this.line=this.changeGuide(this.line,t.course,e,!1)),i!==this.previewRail&&(this.previewRail=i,this.preview=this.changeGuide(this.preview,t.course,i,!0))}changeGuide(t,e,i,s){if(t&&(this.scene.remove(t),t.geometry.dispose()),!i)return null;let r=Lm(e,i,(e.city?this.mixed:this.park).static,s);return this.scene.add(r),r}pipeCamera(t,e){let{camera:i,sky:s,aspect:r}=this,{course:o,s:a,x:l,pipe:c}=t,h=Math.sin(c.angle),u=this.settings.lowMotion?0:1,f=Ft(Y(c.height/19,0,1)),d=t.rail?.bridge,p=d?t.grind.incoming.transfer:t.air?.transfer,x=e("onLine",d?1:0,10),g=t.air?.approach?.hop,m=this.cameraState.drop=d||g?.44:p&&!t.air.approach?Math.max(this.cameraState.drop||0,1-Ft(Y((t.remainingAir-.065)/.86,0,1))):0,v=p?c.direction*(1-2*m):Y((l-c.offset)/Ut.rim,-1,1),_=v*v,y=u*(1-Ft(Y((t.time-.32)/1.45,0,1))),S=e("fast",t.rush?1:0,4),A=e("span",f,7),T=u?A:0,C=c.multi&&u?1-Ft(Y((t.time-.25)/1.03,0,1)):0;c.multi&&this.horizon.set(105+70*C,171+62*C);let b=e("fly",p?1:0,7)*u,M=6.45-_*.91+y*3.9+Math.max(0,1.25-r)*2.3+62*C**1.6-b*.24-x*.69,P=p?c.direction*Qt(-.52-.45*T,.39,m):v*(-.45*_+T*1.22);if(d){let yt=Ci(t.rail,t.grind.progress+8/t.rail.len);P=Math.atan2(l-yt.x,10)*(.34+u*.57)}else if(g){let yt=t.air.approach.rail;P=Math.atan2(l-yt.x,Math.max(17,yt.s-a))*(.4+u*.6)}let L=e("yaw",P-t.turn*.091*u,d||g?5:8),U=l-h*.61,H=o.slope(a)+t.h+.68*Math.cos(c.angle),X=[1,3,7].includes(p?.rail?.shape),O=.615+A*(u?.219:.08)-_*.037+C*.16+b*.062+x*(X?.174:-.114),J=e("lift",O,10),z=e("follow",t.turn*.119-.075*v*_,6)*u;i.position.set(U+Math.sin(L)*M,H+Math.tan(J)*M,-a+Math.cos(L)*M);let Q=.156+y*.065-A*.081+C*.037;i.rotation.set(-J+Q,L-z,e("roll",t.turn*.052*u,6),"YXZ"),i.fov=64+Math.max(0,1-r)*8+u*(y*1.5+S*3.1+_*1.5+A*3+C*10+b),t.fall&&this.tumbleCamera(t,0),i.updateProjectionMatrix();let et=Y(.91*r/1.75,.29,.94),ft=c.multi?1.66:1.75;s.repeat.set(et,ft),s.offset.set((1-et)*.5+Y(i.rotation.y*-.17,-(1-et)*.49,(1-et)*.49),1-ft-.165-A*.081),this.placeShadow(t,0)}looseShadow(t){let{boardShadow:e}=this;e.visible=!1;let i=t.fall?.loose;if(!i)return;let{x:s,y:r,z:o}=i.position,a=(d,p)=>ir(t.course,t.first||0,d,p),l=a(s,o),c=Math.max(0,r-l);if(c>7||r<l-.22)return;let h=Math.atan((a(s,o-.1)-a(s,o+.1))/.2),u=Math.atan((a(s+.1,o)-a(s-.1,o))/.2);if(!Number.isFinite(h+u))return;e.visible=!0,e.position.set(s,l+.065,o),e.rotation.set(h,0,u,"XYZ"),e.rotateX(-Math.PI/2);let f=gh.set(1,0,0).applyQuaternion(i.orientation);e.rotateZ(Math.atan2(f.x,f.z)),e.scale.set(.48+.08*c,.4+.55*Math.hypot(f.x,f.z),1),e.material.opacity=.47/(1+c)*(t.fall.recovery?.weight??1)}placeShadow(t,e){let{course:i,s}=t,r=i.center(s)+t.x;if(this.looseShadow(t),t.rail?.stunt||i.inGap?.(s)){this.shadow.visible=!1;return}if(t.fall){let{surface:u,centroid:f,clearance:d}=t.fall,p=Math.max(0,f.y+d-.47),x=1.23+p*.16;this.shadow.visible=!0,this.shadow.scale.set(x,x*.93,1),this.shadow.position.set(f.x,.063,f.z).applyQuaternion(u),this.shadow.position.add(this.aim.set(r,i.slope(s)+t.h-d,-s)),this.shadow.quaternion.copy(u),this.shadow.rotateX(-Math.PI/2),this.shadow.material.opacity=.56/(1+p*.8);return}if(t.pipe){if(this.shadow.visible=!t.air&&!t.rail,!this.shadow.visible)return;let u=t.pipe.angle,f=Math.atan((i.slope(s+1)-i.slope(s-1))*.5);this.shadow.position.set(r-Math.sin(u)*.055,i.slope(s)+t.h+Math.cos(u)*.06,-s),this.shadow.rotation.set(f,0,u,"XYZ"),this.shadow.rotateX(-Math.PI/2),this.shadow.rotateZ(-t.turn*1.12),this.shadow.scale.set(1,1,1),this.shadow.material.opacity=.51;return}let o=t.air||t.rail?i.bank(t.x,s):t.h,a=Math.max(0,t.h-o);this.shadow.scale.set(1+a*.087,1+a*.032,1),this.shadow.position.set(r-this.key.position.x*(.019+a*.032),i.slope(s)+o+.072,-s+.081+a*.11);let l=i.bank(t.x+.5,s)-i.bank(t.x-.5,s),c=i.floor(t.x,s+.5)-i.floor(t.x,s-.5);if(t.ramp){let u=i.objects[t.ramp.id];l=ai(u,s,t.x+.5)-ai(u,s,t.x-.5),c+=ai(u,s+.5,t.x)-ai(u,s-.5,t.x)}c-=l*Math.tan(e);let h=new k(-l,1,c).normalize();this.shadow.quaternion.setFromUnitVectors(new k(0,0,1),h),this.shadow.rotateZ(e+.39-t.turn*.85),this.shadow.material.opacity=.56-Y(a*.054,0,.49),this.shadow.visible=!0}beginReplay(){let{tilt:t,rise:e,lean:i,slide:s}=this.rider;this.riderState={tilt:t,rise:e,lean:i,slide:s};let r=[this.spray.track,this.spray.puffs,this.collect.glow,this.collect.tokens,...this.collect.hoops,...this.trails.sides.map(o=>o.mesh)];this.filmHidden=r.filter(o=>o.visible);for(let o of this.filmHidden)o.visible=!1}endReplay(){for(let t of this.filmHidden)t.visible=!0;Object.assign(this.rider,this.riderState),this.filmHidden=this.riderState=null}renderReplay(t,e,i,s,r,o,a){let{course:l,s:c}=t;this.track(l,c,!0,t.preview),this.syncRail(t);let h=Math.atan((l.center(c+2)-l.center(c-2))*.25);this.placeShadow(t,h),this.rider.update(t,2);let u=this.camera,f=i===0?(.68+3.22*e)*s:i===1?1.24*s:.12;if(o&&i===0&&(f=s*(.36+1.52*e+1.93*Ft(Y((e-.74)/.26,0,1)))),t.pipe&&(f=i===0?(.28+2.55*e)*s:i===1?1.45*s:.52*s),r){let C=r.rail?Y((e-.095)/.81,0,1):Y(1+(r.target-t.x)*s/r.distance,0,1),b=Ft(C);i===0&&(f=(1.4+(Math.PI*2-2.8)*b)*s),i===1&&(f=1.38*(1-2*Ft(Y((C-.52)/.44,0,1)))*s),i===2&&(f=.36*(1-2*b)*s)}a&&(f=(i===0?.54+2.03*e:i===1?1.44:.58)*a);let d=f-h,p=t.pipe?.angle||0,x=this.aim.set(l.center(c)+t.x-.78*Math.sin(p),l.slope(c)+t.h+.85*Math.cos(p),-c),g=t.fall?Ft(Y(t.fall.age/.18,0,1))*Ft(Y(t.crash/.52,0,1)):0,m=0;if(g){let C=Jm(t);m=jm(t,C),x.lerp(C,g)}let v=((i===2?5.5:5.1)+m)*Math.max(1,.79/this.aspect),_=(i===2?2.52:.7+.78*Math.cos(f))+(t.pipe?1.15*t.pipe.height/(t.pipe.height+9):0),y=v,S=_;if(r?.rail){let C=t.rail||t.air?.transfer?.rail||r.rail,b=Ft(Y(1+Math.min(c-C.s,C.s+C.len-c)/11,0,1))*(t.fall?1-Ft(Y(t.fall.age/.65,0,1)):1),M=Ft(Y((Ut.radius+.85-t.h)/3.6,0,1)),P=[1,3,7].includes(C.shape),L=Qt(Math.atan2(_,v),P?.71+.28*M:.38+.28*M,b),U=Math.hypot(v,_);y=U*Math.cos(L),S=U*Math.sin(L)}u.position.set(x.x+Math.sin(d)*y,x.y+S,x.z+Math.cos(d)*y),(t.fall||a)&&Qm(l,u.position,x),u.lookAt(x.x,x.y-.06,x.z),u.fov=(i===2?51:47)+g*3,t.rail?.stunt&&this.parkCamera(t,i),u.updateProjectionMatrix();let A=Y(this.aspect*.42,.26,.87),T=l.megaPark?.69:i===2?1.85:1.3;this.sky.repeat.set(A,T),this.sky.offset.set((1-A)*(.5-.43*Math.sin(d)),l.megaPark?.25:1-T-.095),this.spray?.drawImpacts(t,u,this.settings.lowMotion),this.renderer.render(this.scene,u)}event(t,e,i){let s=this.spray;e==="rebase"&&(s.rebase(i),this.trails.reset()),e==="rail"&&t.rail?.bridge&&s.spray(t,43,1.26,"rail"),e==="railPop"&&s.spray(t,i.sweet?69:33,1.25,"rail"),e==="land"&&s.spray(t,i.big?89:55,i.big?1.42:1.04),e==="jump"&&s.spray(t,29,.97),e==="airBoost"&&s.spray(t,68,1.22,"rush"),e==="linked"&&!this.settings.lowMotion&&s.spray(t,62,1.92,"gold"),e==="transfer"&&s.spray(t,i.steps===2?65:32,1.3,"rush"),e==="alley"&&s.spray(t,15,.99,"rush"),e==="specialDone"&&s.spray(t,12,.74,"gold"),e==="hoop"&&s.spray(t,37,1.69,"gold"),e==="bolt"&&s.spray(t,14,.75,"gold"),e==="rush"&&s.spray(t,40,1.33,"rush")}scrub(t){this.cameraState={},this.track(t.course,t.s,!1,t.flow?.next),this.syncRail(t),this.pose(t,2),this.rider.update(t,2),this.collect.update(t),this.spray.puffs.count=0,this.spray.drawImpacts(t,this.camera,this.settings.lowMotion),this.renderer.render(this.scene,this.camera)}render(t,e){this.track(t.course,t.s,!1,t.flow?.next),this.syncRail(t),this.pose(t,e),this.rider.update(t,e),this.collect.update(t),this.spray.update(t,e,this.settings.lowMotion,this.camera),this.trails.update(this.rider,t,e,this.settings.lowMotion),this.renderer.render(this.scene,this.camera)}};var ot=n=>document.getElementById(n),xn=n=>Math.round(n).toLocaleString("en-US"),Ss=(n,t)=>n.style.setProperty("--fill",t.toFixed(3)),ee=(n,t)=>{n.textContent!==t&&(n.textContent=t)},Oe=(n,t)=>{n.hidden===!!t&&(n.hidden=!t)},Ge=n=>"<kbd>"+n+"</kbd>";function Ua(n,t="pop"){n.classList.remove(t),n.offsetWidth,n.classList.add(t)}function Wv(n,t,e){let i=n.difficulty==="pro"?"Tap ":"Hold ";if(n.flow){if(n.pipe)return"";let s=n.course;return n.s<43&&s.lap===1?e?i+"Wild + Spin":i+Ge("B")+" + "+Ge("Z")+" to link tricks":n.s>s.pipeStart-110?n.flow.armed||t.grind?"Rail lined up":e?"First rail lined up":"First rail automatic  \xB7  "+Ge("G")+" to hop":n.ramp&&s.objects[n.ramp.id].gap?"Aim through all three rings":s.tail&&n.s<Ue?s.gaps[0]?.s<s.tracks[0].s?"Canyon ahead  \xB7  Hit all three rings":"Straight ahead  \xB7  "+s.tracks[0].name:s.tracks.some(r=>r.s>n.s&&r.s-n.s<55)?"Ride through the centre gate":s.gaps.some(r=>r.s>n.s&&r.s-n.s<88)?"Canyon ahead  \xB7  Aim for the rings":""}return n.course.megaPark?n.s<43?"Go straight for the loop":n.ramp&&n.course.objects[n.ramp.id].gap?"Aim through all three rings":n.s>176&&n.s<222?e?i+"Wild + Spin":i+Ge("B")+" + "+Ge("Z")+" through the jump":n.s>380&&n.s<443?e?"Tap Bank or keep linking":Ge("E")+" Bank bonus  \xB7  "+Ge("Q")+" Rewind 5s":n.s>817&&n.s<866?"Try a side jump or rail":"":n.course.id==="clouds"?n.s<38?e?i+"Wild as you take off":i+Ge("B")+" as you take off":n.s>131&&n.s<158?e?"Try Backflip and Spin together":"Try "+Ge("Z")+" + "+Ge("X")+" together":n.s>226&&n.s<267?e?"Tap Jump in the air to boost":Ge("Space")+" Boost again in the air":n.s>339&&n.s<377&&!e?Ge("1")+" \u2013 "+Ge("8")+" Pick your tricks":"":n.course.index!==0?"":n.s<39&&!e?Ge("\u2190")+Ge("\u2192")+" Carve  \xB7  "+Ge("Space")+" Jump":n.s<39&&e?"Steer with the arrows":n.s<56?"Ramps launch you automatically":n.s>92&&n.s<132&&!n.rail?"Line up with the rail to slide":n.s>158&&n.s<195?e?"Tap Jump anywhere":Ge("Space")+" Jump anywhere":n.s>250&&n.s<287?"Ride up either bank for a wall air":n.s>390&&n.s<427?"Try a grab and a spin together":n.s>736&&n.s<772?e?"Tap Jump on a ramp for extra air":Ge("Space")+" On the ramp for extra air":""}var yh=class{constructor(t,e){this.touch=e,this.settings=t;let i=e?"Land":"\u2193";this.landingLabels={ride:"Release on green",prepare:"Release tricks",release:"Release tricks!",safe:"Board level",late:"Too late!",early:"Too early!",held:"Release first!",short:"Unfinished trick",finishing:"Finishing trick",rescue:e?"Boost now!":"Space \xB7 Boost!",ready:"Tap "+i+" on green",stomp:"Tap "+i+" now!",good:"Landing set",perfect:"Perfect!"},this.releaseAndTap="Let go, then "+i,this.progress=ot("distance").querySelector(".progress"),this.bar=ot("meter"),ot("railTrack").style.setProperty("--gold",Pi*100+"%"),this.grindButton=document.querySelector("[data-hold=grind]"),this.jumpButton=document.querySelector("[data-hold=jump]"),this.railButtons=["flip","front","wild"].map(r=>document.querySelector("[data-hold="+r+"]")),this.spans=[...ot("keyline").children],this.arrows=["left","right"].map(r=>document.querySelector("[data-hold="+r+"]")),this.reset();let s="";for(let r=0;r<52;r++){let o=Math.random()*52-26+r%2*180;s+=' <i style="--dir:'+o+"deg;--t:"+(Math.random()*.35+.32)+"s;--d:-"+Math.random()+'s"></i>'}ot("rushFlash").innerHTML=s}reset(){this.holdUntil=0,this.pickupEnd=0,this.tipText="",this.flashUntil=this.noteEnd=0,this.pipeMode=null,this.cue="",this.mapState="";for(let t of this.arrows)t.classList.remove("aim");this.fallUntil=0,ot("landing").dataset.cue="";for(let t of["pipeHud","pumpCue","pipeCombo","landing","stomp"])ot(t).hidden=!0;ot("hud").classList.remove("fallen"),ot("trick").classList.remove("wipeout");for(let t of["tip","pickup","trick","chain","rushLabel","bank","bankNote"])ot(t).hidden=!0;ot("rushFlash").classList.remove("active"),ot("keyline").style.opacity="1"}popup(t,e,i,s=!1){let r=ot("trick");r.hidden=!1,r.classList.toggle("air",!!s);let o=t.length>19?"true":"false";r.dataset.wide!==o&&(r.dataset.wide=o),ee(ot("trickInfo"),e||""),ee(ot("trickName"),t),ee(ot("points"),i||""),s||Ua(r)}pickup(t,e){this.pickupEnd=e+.8;let i=ot("pickup");i.hidden=!1,ee(i,t),Ua(i)}event(t,e,i){let s=t.time;if(e==="score"){this.holdUntil=s+(i.moves>=3?1.55:1.22);let r=i.ring?"Ring bonus":i.pop?"Super pop":i.style?"Fresh trick":i.clean?"Clean landing":"Landed",o=i.moves>=2?i.moves+" moves  \xB7  "+(i.clean?"Clean landing":"Landed"):r,a=i.name;if(i.stunt&&(o=(i.gold?"Gold exit":i.stunt.name)+"  \xB7  "+i.moves+" moves"),i.gap&&(o=i.gap.width+" m gap  \xB7  "+(i.rings===3?"Perfect rings":i.rings+"/3 rings")),i.wall){let l=i.wall.transfer;o=i.wall.complete?"All 5 pipes!":l?l.distance+" m gap":i.wall.above.toFixed(1)+" m air",i.wall.rail&&!i.wall.complete&&(o=Math.round(i.wall.rail.distance)+" m grind"),i.wall.complete&&this.pickup("Park bonus!",s),i.moves?(o+="  \xB7  "+i.moves+(i.moves===1?" move":" moves"),Ua(ot("pipeCombo"),"linked")):i.wall.perfect&&(a="Perfect pop")}if(t.flow&&i.moves){let l=t.flow.moves;Math.floor(l/50)>Math.floor((l-i.moves)/50)&&(this.pickup(xn(l)+" moves linked!",s),Ua(ot("pipeCombo"),"linked"))}i.perfect&&(o="Perfect +"+.25*100+"%"+(i.moves?"  \xB7  "+i.moves+(i.moves===1?" move":" moves"):"")),this.popup(a,o+(i.multiplier>1?"  \xD7"+i.multiplier:""),"+"+xn(i.pts))}else if(e==="banked"||e==="bankLost"){let r=e==="bankLost",o=ot("bankNote");this.noteEnd=s+1.78,o.classList.toggle("lost",r),ee(o,r?this.touch?"Bonus lost \xB7 Rewind?":"Bonus lost \xB7 Q to retry":"Banked +"+xn(i.pts)),Oe(o,!0),Ua(o)}else if(e==="lap")this.pickup("Lap "+xn(i)+"!",s);else if(e==="stuntCharge")this.pickup(i.sweet?"Gold exit!":"Pop loaded!",s);else if(e==="gap")this.pickup(i.width+" m gap!",s);else if(e==="perfectCatch")this.pickup("Perfect rail +"+.25*100+"%!",s);else if(e==="crash"){this.pickupEnd=this.flashUntil=0,this.holdUntil=this.fallUntil=s+Math.max(1.6,i.duration+.1);let r=i.reason==="missed"?this.touch?"Tap Land on green":"Tap \u2193 on green":wo[i.reason],o=i.lost&&(t.flow||t.pipe)?"  \xB7  "+xn(i.lost)+(i.lost===1?" move":" moves")+" lost":"";i.bonus&&ee(ot("bankNote"),"Lost "+xn(i.bonus)+" bonus");let a=i.detached?"Board off!  \xB7  ":"";this.popup(i.rail?"Rail wipeout!":"Wipeout!",a+r+o,this.touch?"Tap rewind to retry":"Q  Rewind   \xB7   Y  Replay")}else e==="pump"&&this.pickupEnd<=s?this.pickup("Pumped!",s):e==="alley"?this.pickup("Alley-oop!",s):e==="railAim"?this.pickup(i.name+"!",s):e==="railCharge"?this.pickup("Kicker charged!",s):e==="rail"&&i?.bridge?this.pickup(t.grind.number>1?"Rail "+t.grind.number+" linked!":"Locked on!",s):e==="railPop"?this.pickup(i.hop?i.sweet?"Gold hop!":"Rail hop!":i.sweet?"Perfect pop!":"Kick out!",s):e==="transfer"?this.pickup(i.steps===2?"Double transfer!":i.distance+" m transfer!",s):e==="linked"&&!i.complete&&(!t.flow||this.pickupEnd<=s)?this.pickup(i.count+" walls linked!",s):e==="pipePop"&&i.perfect?this.pickup("Perfect pop!",s):e==="bolt"?this.pickup("+"+i.pts,s):e==="airBoost"?this.pickup("Air boost!",s):e==="boost"?this.pickup("Boost!",s):e==="hoop"?this.pickup(t.air?.gap?t.air.rings===3?"Perfect rings!":t.air.rings+"/3 rings":"Ring +350",s):e==="rush"&&(this.pickup("Rush!",s),this.flashUntil=s+1.35)}setupMap(t){let e=ot("cityMap").querySelector("svg");e.innerHTML=t.centers.map((i,s)=>`<g transform="translate(${90+i/2},0)">
      <path d="M-13 21Q-13 34 -4 34H4Q13 34 13 21" stroke="${t.colors[s]}"/>
      <text y="54">${s+1}</text><path class="tick" d="M7 47l2.5 2.5L14 44"/>
    </g>`).join("")+'<circle id="cityDot" r="5" fill="#ffdf00" stroke="#071938" />',this.mapLanes=[...e.querySelectorAll("g")]}cityMap(t){let e=t.pipe,i=t.air?.transfer||t.grind?.incoming?.transfer,s=[e.lane,i?.to,e.visited.size,e.direction,e.hits].join(",");if(this.mapState!==s){this.mapState=s,this.mapLanes.forEach((l,c)=>{l.classList.toggle("active",c===e.lane),l.classList.toggle("target",c===i?.to),l.classList.toggle("visited",e.visited.has(c))});let o=i?"Pipe "+(i.from+1)+" \u2192 "+(i.to+1)+" \xB7 "+i.distance+" m":"Pipe "+(e.lane+1)+" \xB7 "+e.visited.size+"/5 visited",a=e.ending?"Next lap":"Wall "+(e.hits+1)+" / "+e.walls;ee(ot("cityRoute"),t.flow&&!i?a+" \xB7 Pipe "+(e.lane+1):o),ot("pipeHud").dataset.direction=e.direction>0?"right":e.direction<0?"left":""}let r=ot("cityDot");r.setAttribute("cx",(90+(t.x+(e.ending&&t.flow?t.course.tail.x:0))/2).toFixed(2)),r.setAttribute("cy",(34-13*Math.min(1,t.h/Ut.radius)-15*Math.sqrt(e.height/Ut.boostedMax)).toFixed(2))}pipe(t,e){let i=t.pipe,s=i.hits,r=!!t.air,o=Math.min(s+1,i.walls);if(!i.endless&&!t.flow&&Ss(this.progress,s/i.walls),t.flow||ee(ot("distanceText"),i.endless?"Endless  \xB7  Wall "+o:"Wall "+o+" / "+i.walls),i.multi)this.cityMap(t);else{let O=ot("pipeDot");O.setAttribute("cx",(42+32*t.x/Ut.rim).toFixed(2)),O.setAttribute("cy",(60-22*Math.min(1,t.h/Ut.radius)-31*Math.sqrt(i.height/Ut.boostedMax)).toFixed(2)),ot("pipeGuide").style.transform=i.direction>0?"translateX(64px)":"",ot("pipeGuide").style.opacity=i.direction?"1":"0"}let a=r&&t.vh>0&&i.height===i.peak,l=t.rail?.bridge&&t.grind,c=t.air?.approach,h=i.armed||i.autoRail&&!e.left&&!e.right||!!(e.grind&&(!i.direction||i.hasLane())),u=l&&l.progress>=Pi,f=l?.next,d=f&&e.grind,p=f?.dir===1?"left":"right";ee(this.grindButton,l?f?"Hop":"Drop":"Grind");let x=this.spans[7].lastChild,g=l?f?" Hop":" Drop":" Grind";x.textContent!==g&&(x.textContent=g);let m=this.spans[0].lastChild,v=l?" Aim":" Transfer";i.multi&&m.textContent!==v&&(m.textContent=v),ee(ot("heightLabel"),l?"Grind":a?"Above lip":r?"Peak air":s?"Last air":"Above lip"),ee(ot("heightValue"),(l?l.distance:r?i.peak:i.lastPeak).toFixed(1));let _=i.moves+(l?l.incoming.combo+1+l.moves.length+l.spin.count:t.air?.combo||0);t.flow||Oe(ot("pipeCombo"),_>0),_&&!t.flow&&(ee(ot("linkCount"),i.streak?i.streak+(i.streak===1?" wall":" walls"):"Combo"),ee(ot("linkMoves"),_+(_===1?" move":" moves")));let y=ot("pumpCue"),S=r?i.transferOption(t):0,A=i.multi&&(!i.direction||i.canCatch(t)),T=A&&!c&&!l&&!h&&(r?S>0:!i.sweetSpot),C=this.settings.hints&&!t.crash&&!i.ending&&(l||(r?S>0||c||A:i.pop!==2));Oe(y,C);let b=ot("grindOffer");if(Oe(b,(T||!!(f&&!d))&&!this.touch),!b.hidden){ee(b.firstElementChild,l?"Space":"G");let O=l?" Drop":" Grind";b.lastChild.textContent!==O&&(b.lastChild.textContent=O)}if(Oe(ot("railTrack"),!!l),l&&Ss(ot("railTrack"),l.progress),this.grindButton.classList.toggle("aim",!!(A&&C&&!h)),this.grindButton.classList.toggle("active",!!(l||c||h&&!r)),this.spans[7].classList.toggle("ready",!!(l||c||h&&!r)),this.touch&&this.arrows.forEach((O,J)=>O.classList.toggle("aim",!!(C&&(f?f.dir===1-J*2:!l&&!c&&(S||(i.multi?i.hasLane():!i.pumped))&&i.direction===J*2-1)))),!C)return;let M=i.direction>0?"right":"left",P=i.direction>0?"\u2192":"\u2190",L=this.touch?"Pop":"Space",U,H,X;l?(U=u?"gold":"grinding",f?(H=this.touch?"Hop":d?"Space":"G",X=this.touch?(u?"Gold \xB7 ":"To the ")+p:(u?"Big hop ":"Hop ")+p):(H=this.touch?"Drop":"Space",X=u?"Gold drop!":(this.touch?"Into pipe ":"Drop into pipe ")+(l.incoming.transfer.to+1))):c?(U=t.air.charged?"charged":"charge",H=t.air.charged?"\u2713":this.touch?"Charge":"Space",X=t.air.charged?"Kicker ready":"Charge kicker"):i.multi&&r&&A&&!S?(U="grind",H=this.touch?"Grind":"G",X="Catch rail"):i.multi&&r?(U=S===2?"skip":M,H=P,X=(S===2?"Tap again \xB7 Skip to ":"Tap to pipe ")+(i.lane+1+i.direction*S)):i.multi&&h&&!i.sweetSpot?(U="armed",H="\u2713",X=i.direction?"Rail to pipe "+(i.lane+1+i.direction):"Rail lined up"):i.multi&&!i.direction?(U="start",H="\u2190 \u2192",X="Hold to transfer"):i.multi&&!i.sweetSpot&&i.hasLane()?(U=M,H=P,X="Hold to pipe "+(i.lane+1+i.direction)):i.multi&&!i.sweetSpot?(U="outer",H=this.touch?"Wild":"B",X="Outer wall \xB7 Trick"):(U=i.direction?i.sweetSpot?"pop":i.pumped?i.pop?"loaded":"pumped":M:"start",[H,X]={start:["\u2190 \u2192","Choose a wall"],left:["\u2190","Pump left"],right:["\u2192","Pump right"],pumped:[L,this.touch?"At blue line":"Pop at blue line"],loaded:["\u2713","Pop ready"],pop:[L,this.touch?"Now!":"Pop now!"]}[U]),this.cue!==U&&(this.cue=y.dataset.cue=U),ee(y.firstElementChild,H),ee(ot("cueText"),X)}endlessPark(t){let e=t.grind,i=t.pipe,s=t.flow.moves+(t.air?.combo||0);e&&(s+=(e.incoming?.combo||0)+e.moves.length+e.spin.count),Oe(ot("pipeCombo"),s>0),s&&(ee(ot("linkCount"),"Combo"),ee(ot("linkMoves"),xn(s)+(s===1?" move":" moves")));let r=t.course.lap-+!!i?.ending,o=t.flow.distance,a=o<1e3?Math.floor(o)+" m":(o/1e3).toFixed(2)+" km";ee(ot("distanceText"),"Lap "+xn(r)+"  \xB7  "+a)}stunt(t){let e=ot("pumpCue");if(Oe(e,t.rail?.stunt&&this.settings.hints),e.hidden)return;let i=t.grind,s=i.progress>=qn;Oe(ot("grindOffer"),!1),Oe(ot("railTrack"),!0),Ss(ot("railTrack"),i.progress);let r=s?"gold":"grinding";this.cue!==r&&(this.cue=e.dataset.cue=r),ee(e.firstElementChild,i.sweet?"\u2713":this.touch?"Pop":"Space"),ee(ot("cueText"),i.sweet?"Gold exit!":s?"Pop now!":i.pop?"Tap again on gold":"Pop on gold")}bank(t){let e=t.bank,i=ot("bank"),s=!e.links&&!e.queued,r=t.rail?.stunt||t.rail?.bridge||t.air?.combo>0;if(Oe(ot("bankNote"),this.noteEnd>t.time&&s),Oe(i,!t.finished&&(!s||r&&this.noteEnd<=t.time)),i.hidden)return;let o=e.queued?"true":"false";i.getAttribute("aria-pressed")!==o&&i.setAttribute("aria-pressed",o),ee(ot("bankLabel"),e.queued?"On landing":s?"Bank on landing":"Bank"),ee(ot("stake"),t.atStake?"+"+xn(t.atStake):""),ee(ot("factor"),e.links?"\xD7"+t.bankMultiplier:"")}landing(t){let e=Zf(t),i=ot("landing"),s=ot("stomp"),r=t.difficulty==="pro";if(Oe(i,e||t.fall),Oe(s,this.touch&&r&&e),t.fall){let{contacts:a,distance:l,entrySpeed:c,stoppedAt:h}=t.fall;return i.dataset.cue!=="tumble"&&(i.dataset.cue="tumble"),ee(ot("landAction"),Math.round(l)+" m tumble"),ee(ot("landTime"),h?"Stopped":a.length+(a.length===1?" impact":" impacts")),Ss(i,h?1:Math.min(.97,Math.max(0,1-t.boardSpeed/c))),Oe(ot("pumpCue"),!1),!0}if(!e)return!1;i.dataset.cue!==e&&(i.dataset.cue=e,ee(ot("landAction"),r&&e==="release"?this.releaseAndTap:this.landingLabels[e]),s.classList.toggle("now",e==="stomp"),ee(s,Ls(e)?"Miss":t.air.stomp?"Set":"Land"));let o=t.remainingAir;return Ss(i,1-o/1.3),ee(ot("landTime"),o.toFixed(2)+" s"),Oe(ot("pumpCue"),!1),!0}update(t,e){let i=t.time;if(t.fall&&(this.fallUntil||this.event(t,"crash",t.fall.info),this.fallUntil=this.holdUntil=i+t.crash+.1),ot("hud").classList.toggle("fallen",t.fall?.age<.45),ot("trick").classList.toggle("wipeout",i<this.fallUntil&&!t.air&&!t.rail),ee(ot("score"),xn(t.score)),this.bank(t),ee(ot("speed"),String(t.velocity)),Oe(ot("chain"),!t.finished&&t.combo>=2),t.combo>=2&&(ee(ot("combo"),"\xD7"+t.multiplier),Ss(ot("comboTime"),t.timer)),Oe(ot("rushLabel"),t.rush),Ss(this.bar,t.rush?t.rush/cf:t.energy),this.pipeMode!==!!t.pipe){this.pipeMode=!!t.pipe;let x=t.difficulty==="pro",g=_=>(100*(1-_/1.3)).toFixed(2)+"%",m=ot("landing");m.style.setProperty("--green",g(x?.46:.72)),m.style.setProperty("--gold",g(x?.2:.46)),m.style.setProperty("--end",g(x?0:.16)),ot("railTrack").style.setProperty("--gold",(!t.pipe&&t.course.megaPark?qn:Pi)*100+"%"),ot("hud").classList.toggle("mega",!!t.course.megaPark),ot("hud").classList.toggle("mixed",!!t.flow),Oe(ot("pipeHud"),this.pipeMode||!!t.flow),Oe(ot("pipeHeight"),this.pipeMode);for(let _ of this.arrows)_.classList.remove("aim");this.mapState="";let v=!!t.pipe?.multi;Oe(ot("cityMap"),v),ot("soloMap").toggleAttribute("hidden",v),v&&this.setupMap(t.course),ot("hud").classList.toggle("city",v),ot("hud").classList.toggle("pipe",this.pipeMode),ot("distance").classList.toggle("endless",t.endless),ot("distance").querySelector("use").setAttribute("href",t.endless?"#i-infinity":v?"#i-city":t.pipe?"#i-pipe":t.course.megaPark?"#i-loop":"#i-peak"),this.spans[7].hidden=!v,this.spans[0].lastChild.textContent=v?" Transfer":t.pipe?" Pump":" Carve"}if(t.pipe)this.pipe(t,e);else if(t.course.megaPark&&this.stunt(t),!t.flow){let x=So(t);Ss(this.progress,Math.min(1,x/t.course.length)),ee(ot("distanceText"),Math.max(0,Math.ceil((t.course.length-x)/10)*10).toLocaleString("en-US")+" m")}t.flow&&this.endlessPark(t),ot("rushFlash").classList.toggle("active",!this.settings.lowMotion&&!!(t.rush||t.boost)),Oe(ot("pickup"),this.pickupEnd>i);let s=t.air,r=this.settings.hints&&(this.settings.plays<3||t.course.id==="clouds"||t.course.megaPark),o="";if(s&&!t.finished){let x=Sr(s,!0);if(x||s.grip||s.tricks.length||s.special||s.entry?.count){let m=s.combo+(s.spin.duration?1:0)+(s.flip.duration?1:0)+(s.special?1:0),v=s.approach?.hop?"To rail "+(s.entry.rails+1)+"  \xB7  ":m>1?m+" moves  \xB7  ":s.pop?"Super pop  \xB7  ":"",_="",y=s.special?.name||(s.gripPose>.25?s.grip:"");if(y&&x?_=x:y&&s.gripPose>.25&&y!==s.grip&&(_=s.grip),s.queue.length){let A=s.queue[0]==="wild"?To[t.tour%To.length]:s.queue[0];_+=(_?"   \xB7   ":"")+"Next  "+$n[A].name}let S=s.gap?s.gap.width+" m gap  \xB7  "+s.rings+"/3 rings":s.t.toFixed(1)+" s airtime";this.popup(y||s.move,v+S,_,!0)}else ot("trick").hidden=!0,this.settings.hints&&(t.difficulty==="chill"||t.remainingAir>1.3)&&(o=this.touch?"Tap Wild for tricks":Ge("B")+" Wild tricks",s.gap&&s.rings<3?o+="  \xB7  "+s.rings+"/3 rings":!s.boosted&&!s.approach&&(o+=this.touch?"  \xB7  Tap Boost":"  \xB7  "+Ge("Space")+" Air boost"));this.holdUntil=0}else if(t.rail){let x=t.rail.stunt?t.rail.name:t.rail.bridge?"Rail "+t.grind.number+"/"+Oh+" \xB7 "+t.rail.name:t.rail.curve?"Rainbow slide":"Boardslide",g=Ro(t.grind,!0),m=Math.floor(t.grind.distance??Math.max(0,t.s-t.rail.s))+" m",v=g.length?g.slice(-2).join(" + "):t.rail.bridge?"Boardslide":x,_=t.rail.bridge||t.rail.stunt?(t.grind.outFlip==="front"?"Frontflip":"Backflip")+" ready":"",y=g.length||t.rail.bridge?x+"  \xB7  "+m:m;this.popup(v,y,_,!0)}else this.holdUntil<=i&&(ot("trick").hidden=!0,this.flashUntil>i?this.popup("Rush!","Double points","",!0):r&&(o=Wv(t,e,this.touch)));(this.landing(t)||t.crash)&&(o=""),this.tipText!==o&&(this.tipText=o,ot("tip").innerHTML=o,ot("tip").hidden=!o);let a=this.settings.hints&&(!!s||!!t.rail||!!t.pipe||i<(this.settings.plays===0?30:10));ot("keyline").style.opacity=a?"1":"0";let l=!!s?.approach,c=!!s&&(l?!s.charged:!s.boosted),h=this.jumpButton,u=!!t.rail;if(this.grinding!==u){this.grinding=u;let x=u?["Tail press","Nose press","Handplant"]:["Backflip","Frontflip","Wild"];[3,5,6].forEach((g,m)=>{this.spans[g].lastChild.textContent=" "+x[m],this.railButtons[m].textContent=x[m]})}let f=u||!!t.pipe,d=c||(t.rail?.stunt?t.grind.progress>=qn:t.rail?.bridge?t.grind.progress>=Pi:!s&&t.pipe?.sweetSpot&&t.pipe.pop!==2),p=t.rail?.bridge?t.grind.next&&e.grind?"Hop":"Drop":l?c?"Charge":"Ready":c?this.touch?"Boost":"Air boost":s?"Used":f?"Pop":"Jump";if(this.touch)ee(h,p),h.classList.toggle("ready",!!d);else{ee(ot("spaceLabel"),p),this.spans[1].classList.toggle("ready",!!d);let x=[e.left||e.right,e.jump,e.spin,e.flip,e.grab,e.front,e.wild,e.grind];this.spans.forEach((g,m)=>g.classList.toggle("held",!!x[m]))}}};var _h=class{constructor(t,e){this.settings=t,this.url=e,this.playing=!1,this.windLevel=0,this.surfLevel=0,this.grindLevel=0}async unlock(){let t=window.AudioContext||window.webkitAudioContext;if(t){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{let e=this.ctx=new t;this.master=e.createGain(),this.master.connect(e.destination),this.music=e.createGain(),this.music.connect(this.master),this.fx=e.createGain(),this.fx.connect(this.master),this.music.gain.value=0,this.noise=e.createBuffer(1,2*e.sampleRate,e.sampleRate);let i=this.noise.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;this.wind=this.loop("lowpass",490,.2),this.surf=this.loop("bandpass",2600,.65),this.grind=this.loop("bandpass",5100,5.1),this.volume(),e.state==="suspended"&&await e.resume()}catch{this.ctx=null}}}loop(t,e,i){let s=this.ctx,r=s.createBufferSource();r.buffer=this.noise,r.loop=!0;let o=s.createBiquadFilter();o.type=t,o.frequency.value=e,o.Q.value=i;let a=s.createGain();return a.gain.value=0,r.connect(o).connect(a).connect(this.fx),r.start(0,Math.random()),{source:r,filter:o,level:a}}async load(){if(!(this.loading||!this.ctx)){this.loading=!0;try{let t=await(await fetch(this.url)).arrayBuffer();this.buffer=await this.ctx.decodeAudioData(t),this.musicStart()}catch{this.loading=!1}}}musicStart(){if(!this.ctx||!this.buffer||!this.playing||this.track)return;let t=this.ctx.createBufferSource();t.buffer=this.buffer,t.loop=!0,t.loopEnd=Math.min(72,this.buffer.duration),t.connect(this.music),this.track=t,this.offset=this.offset||0,t.start(0,this.offset%t.loopEnd),this.began=this.ctx.currentTime-this.offset,this.volume()}run(t,e=!1){this.playing=t,this.ctx&&((!t||e)&&(this.track&&(this.offset=this.ctx.currentTime-this.began,this.track.stop(this.ctx.currentTime+.04),this.track=null),e&&(this.offset=0),this.activity(0,0,0)),t&&(this.load(),this.musicStart()),this.volume())}volume(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this.settings;this.master.gain.setTargetAtTime(e.sound?.86:0,t,.012),this.fx.gain.setTargetAtTime(e.effects,t,.013),this.music.gain.setTargetAtTime(this.playing?e.music*.86:0,t,.023)}beep(t,e,i,s=.1,r=0,o="sine"){if(!this.ctx||!this.settings.sound)return;let a=this.ctx,l=a.currentTime+r,c=a.createOscillator(),h=a.createGain();c.type=o,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(e,l+i),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(s,l+.007),h.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h).connect(this.fx),c.start(l),c.stop(l+i+.02)}swish(t,e,i,s=.22,r=0){if(!this.ctx||!this.settings.sound)return;let o=this.ctx,a=o.currentTime+r,l=o.createBufferSource();l.buffer=this.noise;let c=o.createBiquadFilter(),h=o.createGain();c.type="bandpass",c.Q.value=1.3,c.frequency.setValueAtTime(t,a),c.frequency.exponentialRampToValueAtTime(e,a+i),h.gain.setValueAtTime(0,a),h.gain.linearRampToValueAtTime(s,a+.02),h.gain.exponentialRampToValueAtTime(1e-4,a+i),l.connect(c).connect(h).connect(this.fx),l.start(a,Math.random()),l.stop(a+i+.04)}play(t,e){if(e?.detached&&(t==="crash"||t==="tumble")){let i=1/Math.sqrt(e.rate||1);this.beep(1430/i,208,.076*i,.18,.032,"triangle"),this.swish(6100/i,820,.147*i,.41,.055),this.beep(971/i,165,.092*i,.13,.086,"triangle")}switch(t){case"ui":this.beep(590,850,.09,.096,0,"triangle");break;case"rewind":this.swish(6200,190,.4,.27),this.beep(1300,130,.35,.08,0,"triangle");break;case"banked":this.beep(530,1740,.22,.083),this.beep(950,2020,.24,.063,.081);break;case"bankLost":this.beep(280,92,.27,.077,0,"triangle");break;case"landNow":this.beep(570,920,.11,.072,0,"triangle");break;case"perfectCatch":this.beep(1400,2050,.22,.072,.04);break;case"stunt":this.swish(170,4100,.56,.31);break;case"stuntCharge":this.beep(340,e.sweet?1480:740,.23,.078);break;case"go":this.swish(250,4900,.42,.29),this.beep(127,560,.32,.13,0,"triangle");break;case"pump":this.swish(170,1400,.38,.23),this.beep(112,250,.24,.086,0,"triangle");break;case"transfer":this.swish(320,e.steps===2?6100:3100,.68,.22),this.beep(165,e.steps===2?1430:880,.39,.072,.06,"triangle");break;case"pipePop":this.swish(530,3700,.25,.23),this.beep(320,e.perfect?1300:650,.22,.085,0,"triangle"),e.perfect&&this.beep(580,1750,.27,.06,.049);break;case"jump":this.swish(800,6700,.45,.28),this.beep(149,76,.139,.093);break;case"linked":this.swish(175,2350,.63,.26,.12),this.beep(276,938,.29,.071,.16,"triangle"),this.beep(375,1550,.4,.053,.25,"triangle");break;case"alley":this.swish(400,3500,.45,.18);break;case"trick":this.swish(400,1850,.5,.12);break;case"special":this.swish(190,3800,e.duration*.8,.19),this.beep(355,1255,.27,.042,0,"triangle");break;case"specialDone":this.swish(2100,710,.2,.13),this.beep(1345,870,.147,.067);break;case"airBoost":this.swish(818,6110,.52,.33),this.beep(134,890,.31,.13,0,"triangle"),this.beep(369,960,.43,.064,.048);break;case"railAim":this.swish(260,2900,.41,.21),this.beep(320,980,.18,.07,0,"triangle");break;case"railCharge":this.swish(500,6300,.55,.24),this.beep(190,1200,.43,.064);break;case"railPop":this.beep(1890,440,.13,.093),this.swish(320,e.sweet?7100:4e3,.48,.34),e.hop&&this.swish(290,4650,.51,.22,.1),e.sweet&&this.beep(170,1330,.29,.078,.039,"triangle");break;case"rail":this.beep(1870,890,.23,.1),this.swish(6410,3025,.18,.18);break;case"land":this.swish(2800,180,.46,.4),this.beep(134,46,.21,e.big?.24:.16),e.perfect&&this.beep(1400,2050,.22,.072,.04);break;case"score":this.beep(720,1100,.22,.04,.024),this.beep(980,1400,.23,.04,.09);break;case"bolt":{let i=710+e.seq*132;this.beep(i,i*1.24,.17,.098),this.beep(i*1.5,i*1.63,.26,.055,.031);break}case"hoop":this.beep(661,1490,.37,.11),this.swish(1200,5200,.51,.21);break;case"rush":case"boost":this.swish(185,1070,.74,.48),this.beep(92,439,.56,.135,0,"triangle"),this.beep(868,1710,.42,.038,.1);break;case"crash":this.swish(2750,91,.52+.38*e.severity,.37+.21*e.severity),this.swish(2940,164,.63,.21,.15),this.beep(e.rail?520:231,42,.29,.16+.1*e.severity,0,"triangle");break;case"tumble":{let i=e.power,s=1/Math.sqrt(e.rate||1);this.swish((e.board?3100:1780)/s,120,(.18+.29*i)*s,.13+.32*i),this.beep((e.rail?520:e.board?184:117)/s,41,(.084+.143*i)*s,.07+.15*i,0,"triangle");break}case"finish":this.swish(400,3100,.78,.29),this.beep(598,1350,.27,.1),this.beep(970,1810,.47,.07,.12),this.beep(1302,1783,.6,.058,.21);break}}activity(t,e,i){if(!this.ctx)return;let s=this.ctx.currentTime;this.wind.level.gain.setTargetAtTime(t*.195,s,.12),this.wind.filter.frequency.setTargetAtTime(370+464*t,s,.094),this.surf.level.gain.setTargetAtTime(e*.071,s,.04),this.surf.filter.frequency.setTargetAtTime(1800+1100*e,s,.04),this.grind.level.gain.setTargetAtTime(i*.13,s,.015),this.grind.filter.frequency.setTargetAtTime(3590+Math.random()*1307,s,.025)}update(t){if(!this.playing||!this.ctx)return;let e=t.pipe?Math.min(1.58,t.velocity/106):t.speed/22,i=t.air||t.fall&&t.fall.centroid.y+t.fall.clearance>.55;this.activity(e*(i?1.12:.82),i||t.rail?0:e*(.44+Math.abs(t.turn)+t.brake),t.rail?1:0),this.music.gain.setTargetAtTime(this.settings.music*(t.air?.67:.86),this.ctx.currentTime,.14)}};var wt=n=>document.getElementById(n),je=n=>Math.round(n).toLocaleString("en-US"),Oa=n=>window.embeddedMedia?.[n]||"media/"+n,xe=n=>'<svg aria-hidden="true"><use href="#i-'+n+'"/></svg>',ve=window.matchMedia("(pointer: coarse)").matches,qv=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Pt={sound:!0,music:.32,effects:.72,hints:!0,lowMotion:qv,quality:"Auto",trail:0,best:[],endlessBest:0,cityBest:0,megaBest:0,megaCombo:0,plays:0};try{let n=JSON.parse(localStorage.getItem("powder.rush.v1"));n&&Array.isArray(n.best)&&Fe[n.trail]&&Object.assign(Pt,n)}catch{}function Sf(n){let t={best:Fe.map((e,i)=>Number(n?.best?.[i])||0)};for(let e of["endlessBest","cityBest","megaBest","megaCombo"])t[e]=Number(n?.[e])||0;return t}Object.assign(Pt,Sf(Pt));Pt.records={sport:Sf(Pt.records?.sport),pro:Sf(Pt.records?.pro)};Sn.includes(Pt.difficulty)||(Pt.difficulty="sport");var wh=()=>Pt.difficulty==="chill"?Pt:Pt.records[Pt.difficulty],Ts=n=>n[0].toUpperCase()+n.slice(1),Xv={chill:"Automatic landings",sport:"Release tricks before landing",pro:ve?"Release tricks, tap Land on green":"Release tricks, tap \u2193 on green"},Tf={chill:"Land tricks automatically. Trees and logs can still take you out.",sport:"Let go of all trick buttons before touchdown. Release in the gold zone for a 25% bonus.",pro:"Tap once per rotation and let it finish. Release tricks, then "+(ve?"tap Land":"tap \u2193 or S")+" on green. Your first tap counts."},ng=Fe.findIndex(n=>n.id==="clouds"),Ef=Fe.findIndex(n=>n.id==="halfpipe"),gr=Fe.findIndex(n=>n.id==="pipe-city"),Es=Fe.findIndex(n=>n.id==="mega-park"),vh=n=>n===Es?"megaBest":n===gr?"cityBest":"endlessBest",Yv=["#mega-endless","#endless-mega-park","#mega-park-endless"].includes(location.hash),ze=Yv||!location.hash&&Pt.trail===Es&&!!Pt.endlessMega,ne="home",jt=location.hash==="#big-air"?ng:location.hash==="#halfpipe"?Ef:location.hash==="#pipe-city"?gr:ze||location.hash==="#mega-park"?Es:Pt.trail,sg=n=>n.pipe?n.walls+" walls":n.length.toLocaleString("en-US")+" m",xr=()=>{try{localStorage.setItem("powder.rush.v1",JSON.stringify(Pt))}catch{}};function Th(){let n=Fe[jt],t=wh();for(let[i,s]of Sn.entries())wt(s).setAttribute("aria-pressed",s===Pt.difficulty),wt(s).title=Ts(s)+" ("+(i+1)+") \xB7 "+Tf[s];wt("app").dataset.level=Pt.difficulty,wt("rule").textContent=Xv[Pt.difficulty],wt("modeLabel").textContent=Ts(Pt.difficulty),wt("trailName").textContent=ze?"Endless Mega Park":n.name,wt("app").classList.toggle("endlessMega",ze),wt("trailIcon").innerHTML='<use href="#i-'+(ze?"infinity":n.icon)+'"/>',wt("level").textContent=ze?t.megaCombo?"Best combo":"5 pipes":n.level;for(let[i,s]of[["quickPipe",Ef],["quickCity",gr]]){let r=s===jt,o=Fe[s],a=wt(i);a.innerHTML=r?xe("infinity")+"Endless":xe(o.icon)+o.name,a.title=r?"Endless "+o.name+" \xB7 Best "+je(t[vh(s)]):s===gr?"Grind or jump between five giant halfpipes":"Ride the 18-wall halfpipe",a.setAttribute("aria-label",r?"Endless "+o.name:"Ride "+o.name)}let e=t.megaCombo?je(t.megaCombo):"Loops + gaps";wt("length").textContent=ze?e:n.pipe?sg(n):Number(n.length/1e3).toFixed(2).replace(/0$/,"")+" km",wt("best").textContent=je(ze?t.megaBest:t.best[jt]),wt("best").classList.toggle("long",wt("best").textContent.length>9),wt("app").dataset.trail=jt}function $v(){let n=Hi(782);for(let t=0;t<83;t++){let e=document.createElement("i"),i=n()**3;e.style.cssText="left:"+n()*121+"%;width:"+(2+5*i)+"px;height:"+(2+3*i)+"px;--a:"+(.25+n()*.65)+";animation-duration:"+(5+(1-i)*10+n()*3)+"s;animation-delay:-"+n()*18+"s",wt("drift").append(e)}}$v();Th();var Se=new _h(Pt,Oa("first-chair.mp3")),ws=new yh(Pt,ve),yo=new Set,bh=new Map,Bi={},$i=wt("panel"),Kv=wt("panelTitle"),Zv=wt("panelBody"),We=(n,t,e="primary",i="")=>`<button id="${n}" class="slab ${e}">${i?xe(i):""}${t}</button>`,Jv=n=>"<kbd>"+n+"</kbd>",di="",Na,ni,Rt,qe,_n,Vn,Fa=0,ka=0,vn,Mh,eg,wf;window.addEventListener("load",()=>{let n=navigator.connection;if(!location.protocol.startsWith("http")||!Image.prototype.decode||n?.saveData||n?.effectiveType?.includes("2g"))return;let t=()=>{if(ne!=="home"||document.hidden||ni)return;let e=Fe[jt],i=["snow","pines",e.id];e.pipe||i.push("rocks"),e.megaPark&&i.push("cliff"),wf=new Map(i.map(s=>{let r=new Image;return r.fetchPriority="low",r.src=Oa(s+".webp"),[s,r.decode().then(()=>r,()=>null)]}))};window.requestIdleCallback?window.requestIdleCallback(t):setTimeout(t,100)},{once:!0});var bn={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"jump",KeyG:"grind",KeyZ:"spin",KeyJ:"spin",KeyX:"flip",KeyK:"flip",KeyC:"grab",KeyL:"grab",KeyV:"front",KeyI:"front",KeyB:"wild",KeyO:"wild"};Yn.forEach(({id:n},t)=>{bn["Digit"+(t+1)]=bn["Numpad"+(t+1)]=n});function on(n){ne=n,wt("app").dataset.state=n,wt("home").hidden=!["home","loading"].includes(n),wt("replay").hidden=n!=="replay",wt("hud").hidden=!["playing","finishing"].includes(n),wt("mountain").hidden=n==="home",wt("pause").hidden=wt("rewind").hidden=n!=="playing",wt("rewindFx").hidden=n!=="rewinding",wt("toolbar").hidden=n!=="playing"&&n!=="home",wt("loading").hidden=n!=="loading"}function Af(){wt("app").classList.toggle("reduced",!!Pt.lowMotion),wt("drift").hidden=Pt.lowMotion;let n=Pt.sound?"Mute sound":"Turn sound on";wt("sound").setAttribute("aria-label",n),wt("sound").title=n+" (M)",wt("sound").innerHTML=xe(Pt.sound?"sound":"mute"),wt("fullscreen").hidden=!document.fullscreenEnabled}Af();function Rf(n){Pt.difficulty=n,Th(),xr()}for(let n of Sn)wt(n).onclick=()=>Rf(n);function rg(){let n=ne==="paused";As("difficulty","Difficulty",`
    <p class="intro">${n?"Changing difficulty restarts this ride.":"Each difficulty has its own personal bests. Original scores are saved in Chill."}</p>
    ${Sn.map(t=>`<button id="pick-${t}" class="difficultyChoice" aria-pressed="${t===Pt.difficulty}">
      <strong>${Ts(t)}</strong><span>${Tf[t]}</span>${t===Pt.difficulty?xe("check"):""}
    </button>`).join("")}
    ${We("doneLevel",n?"Back":"Done","dark")}`,{doneLevel:Gn},"pick-"+Pt.difficulty);for(let t of Sn)wt("pick-"+t).onclick=()=>{if(t===Pt.difficulty){Gn();return}Rf(t),n?_o():Gn()}}function yn(n){ze=Pt.endlessMega=!1,jt=Pt.trail=(Fe.length+jt+n)%Fe.length,Th(),xr();let t=wt("trailInfo");t.classList.remove("switch"),t.offsetWidth,t.classList.add("switch"),Se.play("ui")}function Sh(n){clearTimeout(eg),wt("toast").textContent=n,wt("toast").hidden=!1,eg=setTimeout(()=>wt("toast").hidden=!0,2e3)}function Wn(n=!1){n||yo.clear(),bh.clear();for(let t in Bi)Bi[t]=!1;if(n)for(let t of yo)Bi[bn[t]]=!0;if(Rt)for(let t in Rt.taps)Rt.taps[t]=0;document.querySelectorAll("[data-hold]").forEach(t=>t.classList.remove("down"))}function og(){Na?.stop(),Na=null}function vo(){og(),$i.open&&$i.close(),di=""}function As(n,t,e,i,s){og(),di=n,Kv.textContent=t,Zv.innerHTML=e,$i.dataset.mode=n,wt("close").hidden=n==="pause"||n==="results";for(let[r,o]of Object.entries(i))o&&(wt(r).onclick=o);$i.open||$i.showModal(),s?wt(s).focus({preventScroll:!0}):wt("close").focus({preventScroll:!0}),$i.scrollTop=0}function Gn(){ne==="paused"?di==="pause"?yr():Lf():ne==="results"?di==="results"?Eh():Rh():(vo(),wt("play").focus({preventScroll:!0}))}function Eh(){cancelAnimationFrame(vn),vo(),Wn(),Se.run(!1,!0),Vn=null,Th(),on("home"),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function Ah(){ne==="playing"&&vr();let n=ne==="home",t=Fe[jt].pipe||jt===Es?jt:ng;As("book","Trick book",`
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
      ${We("bookPlay",n?ze?"Ride endless":"Ride "+Fe[t].name:"Resume","primary",n?"bolt":"play")}
    </div>`,{bookPlay:n?()=>{jt!==t&&yn(t-jt),_r()}:yr},"bookPlay"),Na=wm(Oa,Pt,jt===gr||ze)}function Cf(){let n=(h,u)=>`<div><span>${h.map(Jv).join("")}</span>${u}</div>`,t=Fe[jt].pipe,e=jt===gr||ze,i=jt===Es,s=Pt.difficulty==="pro",r=s?"Tap":"Hold",o=ze?`${r} ${ve?"Wild + Spin":"B + Z"} in the air. Link tricks over canyons, on rails and across five giant halfpipes.`:i?"Ride straight through the pink gates for giant loops and the blue gates for corkscrews. Steer wide for side jumps and rails.":e?`Start in pipe 3. Tap ${ve?"Grind":"G"} to catch a rail. On the rail, aim with \u2190 \u2192 and tap ${ve?"Hop":"G again"} to flip onto the pink line. Chain up to five rails in one jump.`:t?"Pick a wall with an arrow. The board carries you across after each landing. Press the arrow toward the next wall to pump for more height.":"You ride downhill automatically. Steer onto a ramp to take off or jump anywhere.",a=ze?`<p>${xe("loop")}<span><b>Stay centered.</b> The gates lead into loops and corkscrews. ${ve?"Tap Pop":"Press Space"} on gold for a bigger exit.</span></p>
      <p>${xe("city")}<span><b>Chain the rails.</b> Ride straight for the first grind. ${ve?"Tap Hop":"Tap G"} on a rail to flip to the next one. ${ve?"Hold Grind":"Hold G"} to catch more as you cross the pipes.</span></p>
      <p>${xe("pipe")}<span><b>Pick a line.</b> Hold an arrow off the lip to transfer. The last wall sends you into the next lap.</span></p>`:i?`<p>${xe("loop")}<span><b>Time your exit.</b> Tap ${ve?"Pop":"Space"} when the track turns gold for extra air. Hold ${ve?"Nose press":"V"} to exit with a frontflip.</span></p>
      <p>${xe("bolt")}<span><b>Cross the canyon.</b> Stay centered to hit all three rings. ${r} ${ve?"Wild and Spin":"B + Z"} to stack tricks, then boost after the last ring.</span></p>`:e?`<p>${xe("bolt")}<span><b>Jump farther.</b> ${ve?"Tap Hop":"Tap G"} on gold to clear an extra crossing. ${ve?"Charge":"Space"} in the air powers up your next jump.</span></p>
      <p>${xe("pipe")}<span><b>Flip into the pipe.</b> Ride off the end, or ${ve?"tap Drop":"release G and tap Space"}. Press ${ve?"Nose press":"V"} for a frontflip. ${r} ${ve?"Spin + Wild":"Z + B"} to stack tricks.</span></p>
      <p>${xe("city")}<span><b>Keep going.</b> ${ve?"Hold Grind to take every rail.":"Hold G to catch each rail and tap Space to hop."} To fly straight across, hold just an arrow off the lip. Tap again to skip a pipe.</span></p>`:t?`<p>${xe("pipe")}<span><b>Go higher.</b> Tap ${ve?"Pop":"Space"} as you cross the blue line. Tap ${ve?"Boost":"Space again"} in the air for extra lift.</span></p>
      <p>${xe("bolt")}<span><b>Link walls.</b> ${r} ${ve?"Wild":"B"} on takeoff and add ${ve?"a spin or flip":"Z + X"} in the air. Land a trick on every wall to keep your streak. Rush doubles your points.</span></p>
      <p>${xe("pipe")}<span><b>Alley-oop.</b> Hold the arrow toward the opposite wall and tap ${ve?"Spin":"Z"} to spin uphill.</span></p>`:`<p>${xe("peak")}<span><b>Stack tricks.</b> ${r} ${ve?"Wild":"B"} to start a wild move. Add a flip or a spin. Release the buttons and try a new combination on the next jump.</span></p>
    <p>${xe("bolt")}<span><b>Build Rush.</b> Collect bolts, hit rings and mix up tricks for double points and a burst of speed. Try the same keys on rails.</span></p>`,l=ve,c=l?`<div class="controls">
    <div><h3>On the snow</h3>${n(["\u2190","\u2192"],ze?"Carve / transfer":e?"Transfer":t?"Pump":"Carve")}${e?n(["Grind"],"Catch / hop"):t||i?n(["Pop"],"Extra height"):n(["Jump"],"Ollie")}</div>
    <div><h3>In the air</h3>${n(["Wild"],"Tricks")}${n(["Boost"],"More air")}${s?n(["Land"],"Touchdown"):""}</div>
  </div>`:`<div class="controls">
    <div><h3>On the snow</h3>
    ${n(["\u2190","\u2192"],ze?"Carve / transfer":e?"Pump / transfer":t?"Pump left / right":"Carve")}
    ${e?n(["G"],"Catch / hop"):n(["\u2191","\u2193"],"Tuck / brake")}
    ${n(["Space"],t?"Pop off lip":i?"Pop on gold":"Jump")}
    ${n(["T"],"Trick book")}</div>
    <div><h3>In the air</h3>
    ${n(["X","V"],"Backflip / frontflip")}
    ${n(["Z","C"],"Spin / grab")}
    ${n(["B"],"Wild tricks")}
    ${n(["Space"],"Air boost")}${s?n(["\u2193","S"],"Land on green"):""}</div>
    </div>`;As("help",ze?"Endless Mega Park":i?"Ride Mega Park":e?"Ride Pipe City":t?"Ride the pipe":"How to play",`
    <p class="intro"><b>${Ts(Pt.difficulty)} \xB7 ${Tf[Pt.difficulty]}</b> ${o}</p>
    ${c}
    <div class="advice">${a}
      <p>${xe("rewind")}<span><b>${ve?"Tap Bank":"Press E"} to save your bonus.</b> ${ze?"Banking keeps your combo going.":"Land more tricks to grow it up to 8\xD7."} Miss a trick and lose the bonus. ${ve?"Tap the rewind button":"Press Q"} to retry the last five seconds.</span></p>
    </div>
    <p class="aliases">${l?"Pause to replay tricks or finish an endless ride.":"WASD to ride &nbsp; \xB7 &nbsp; 1\u20138 for specials &nbsp; \xB7 &nbsp; Y to replay &nbsp; \xB7 &nbsp; Esc to pause &nbsp; \xB7 &nbsp; R to restart"}</p>
    <div class="helpButtons">${We("helpBook","Trick book","light","book")}${We("okHow",ne==="home"?"Drop in":"Resume","primary","play")}</div>
  `,{okHow:ne==="home"?_r:yr,helpBook:Ah},"okHow")}function ag(n,t){return'<div class="medals">'+n.medals.map((e,i)=>`<span class="${t>=e?"achieved":""}">${xe("cup")}<strong>${je(e)}</strong>${t>=e?xe("check"):""}</span>`).join("")+"</div>"}function Pf(){let n=Fe[jt],t=n.pipe||n.megaPark,e=Fe.map((i,s)=>`<button class="choice ${s===jt?"selected":""}" id="course${s}" aria-pressed="${s===jt}">
   <img src="${Oa(i.id+".webp")}" alt="">
   <span>${i.name}<small>${i.level} &nbsp; \xB7 &nbsp; ${sg(i)}</small></span>
   ${s===jt?xe("check"):""}</button>`).join("");As("trails","Choose a trail",`<div class="courses">${e}</div>
    <h3>${Ts(Pt.difficulty)} \xB7 Medal targets</h3>${ag(n,wh().best[jt])}
    <div class="trailActions">${We("goTrail","Drop in","primary","play")}${t?We("goEndless","Endless","light","infinity"):""}</div>`,{goTrail:()=>za(!1),goEndless:t&&Ph},ze?"goEndless":"goTrail"),Fe.forEach((i,s)=>wt("course"+s).onclick=()=>{yn(s-jt),Pf()})}function lg(){let n=(e,i)=>`<label class="setting">${e}<input type="checkbox" id="opt-${i}" ${Pt[i]?"checked":""}></label>`,t=(e,i)=>`<label class="setting">${e}<input id="opt-${i}" type="range" min="0" max="100" value="${Math.round(Pt[i]*100)}"></label>`;As("options","Settings",`
    <button class="setting" id="changeDifficulty">Difficulty<span>${Ts(Pt.difficulty)} ${xe("next")}</span></button>
    ${n("Sound","sound")}
    ${t("Music","music")}
    ${t("Riding sounds","effects")}
    ${n("Control hints","hints")}
    ${n("Reduce motion","lowMotion")}
    <label class="setting">Graphics<select id="quality">${["Auto","Low","High"].map(e=>"<option "+(Pt.quality===e?"selected":"")+">"+e+"</option>").join("")}</select></label>
    ${We("saveOptions","Done")}
  `,{saveOptions:Gn,changeDifficulty:rg},"saveOptions");for(let e of["sound","music","effects","hints","lowMotion"]){let i=wt("opt-"+e);i.oninput=()=>{let s=i.type==="range";Pt[e]=s?i.valueAsNumber/100:i.checked,s&&Pt[e]>0&&(Pt.sound=wt("opt-sound").checked=!0),Se.volume(),Af(),xr()},e==="effects"&&(i.onchange=()=>Se.play("ui"))}wt("quality").onchange=()=>{Pt.quality=wt("quality").value,xr(),ni?.resize()}}function If(){cg(ne==="results"?qe.best||qe.longest:qe.playable(Rt))}function cg(n){let t=ne==="results";if(!n){Sh("Land a trick to watch the replay");return}let e=ne;e==="playing"&&(cancelAnimationFrame(vn),Wn(),Se.run(!1)),vo(),on("replay"),_n=new ah(ni,n,t,()=>{_n.close(),_n=null,on(t?"results":"paused"),ni.render(Rt,0),e==="playing"?yr():t?Rh():Lf()},(i,s)=>Se.play("tumble",{...i,rate:s}))}function Lf(){let n=Rt.endless;As("pause","Paused",`
  <p class="runInfo"><button class="pauseLevel" id="pauseLevel" title="Change difficulty">${Ts(Rt.difficulty)}${xe("next")}</button>${xe(Rt.course.icon)} ${(n?"Endless ":"")+Rt.course.name} <b>\xB7</b> ${je(Rt.score)} pts</p>
  <div class="menuButtons">
   ${We("resume","Resume","primary","play")}
   <div>${We("rewindPaused","Rewind 5s","dark","rewind")}${qe.last?We("seeLast",qe.last.fall?"View wipeout":"Replay trick","dark","film"):""}</div>
   <div>${We("restart","Restart","dark","restart")}${We("pauseBook","Trick book","dark","book")}</div>
   <div>${We("pauseHelp","Controls","dark","keyboard")}${We("pauseSettings","Settings","dark","gear")}</div>
  </div>
  <button class="textBtn" id="quit">${n?"End ride & save score":"Back to main menu"}</button>`,{resume:yr,pauseLevel:rg,rewindPaused:Df,seeLast:qe.last&&If,restart:_o,pauseHelp:Cf,pauseBook:Ah,pauseSettings:lg,quit:n?jv:Eh},"resume")}function hg(){let n=Rt.endless,t=wh();Mh=Rt.score>(n?t[vh(jt)]:t.best[jt]),Mh&&(n?t[vh(jt)]=Rt.score:t.best[jt]=Rt.score),Rt.flow&&(t.megaCombo=Math.max(t.megaCombo,Rt.flow.best)),Pt.plays++,xr()}function jv(){Rt.settleBank("finish"),Rt.fall&&qe.last?.fall&&qe.rememberFall(qe.playable(Rt)),Vn=null,Rt.score=Math.round(Rt.score),hg(),on("results"),Se.run(!1,!0),Se.play("finish"),Rh()}function Rh(){let n=Rt.course,t=Rt.stats,e=Rt.pipe,{endless:i,flow:s}=Rt,r=wh(),o=i?r[vh(jt)]:r.best[jt],a=qe.best,l=qe.longest?.frames.at(-1).fall,c=l?`<button id="seeFall">${xe("film")} Replay ${je(l.distance)} m tumble</button>`:"",h=Ao(a?.parts||t.bestList).join(" + "),u=i?"Endless ride":["Run complete","Bronze run","Silver run","Gold run"][Xf(n,Rt.score)],f=Math.round(Rt.time*10),d=Math.floor(f/600),p=(f%600/10).toFixed(1).padStart(4,"0"),x=s?[[je(s.best),"Best combo"],[je(t.tricks),"Tricks"],[je(s.walls),"Walls"],[je(s.hops),"Rail hops"]]:e?[[e.highest.toFixed(1)+" m","Peak air"],[e.bestWalls,"Walls linked"],[e.bestMoves,"Combo moves"],e.multi?[e.transfers,"Transfers"]:[e.perfect,"Perfect pops"]]:[[t.tricks,"Tricks"],[t.combo,"In one jump"],[t.airTime.toFixed(1)+"s","Air time"],[t.best+"\xD7","Best chain"]],g=n.megaPark?We("otherTrail",s?"Classic park":"Ride endless","dark",s?"loop":"infinity"):e?We("otherTrail",e.endless?Fe[jt].walls+" walls":"Ride endless","dark",e.endless?n.icon:"infinity"):We("otherTrail","Next trail","dark","next"),m=!s&&e?.multi?[`${e.visited.size} / ${e.centers.length} pipes visited`,t.rails&&`${t.rails} grind${t.rails===1?"":"s"} (${je(e.railDistance)} m)`,e.hops&&`${e.longestLine} rails in one jump`,e.railPops&&`${e.railPops} gold pop${e.railPops===1?"":"s"}`,(e.doubles||!t.rails)&&`${e.doubles} double transfer${e.doubles===1?"":"s"}`].filter(Boolean).join(" &nbsp; \xB7 &nbsp; "):"",v=Rt.parkStats,_=(T,C)=>je(T)+" "+C+(T===1?"":"s"),y=s?[_(v.loops+v.spirals,"stunt"),_(v.gaps,"gap"),_(s.rails,"crossing rail"),_(s.transfers,"transfer")].join(" &nbsp; \xB7 &nbsp; "):v?`${v.loops+v.spirals} / 6 stunts &nbsp; \xB7 &nbsp; ${v.gold} gold exits &nbsp; \xB7 &nbsp; ${v.gaps} / 4 gaps &nbsp; \xB7 &nbsp; ${v.perfect} perfect`:"",S=Rt.bank,A=s&&r.megaCombo?"Combo record &nbsp; "+_(r.megaCombo,"move")+" &nbsp; \xB7 &nbsp; ":!s&&e?.bestPoints?"Best combo &nbsp; "+je(e.bestPoints)+" &nbsp; \xB7 &nbsp; ":"";As("results",u,`
    <p class="runInfo">${xe(n.icon)} ${n.name} <b>\xB7</b> ${s?(s.distance/1e3).toFixed(2)+" km <b>\xB7</b> ":e?e.hits+(e.hits===1?" wall":" walls")+" <b>\xB7</b> ":""}${d}:${p}</p>
    <div class="bigScore">${je(Rt.score)}</div>
    <span class="newBest">${Ts(Rt.difficulty)} &nbsp; \xB7 &nbsp; ${Mh?"New personal best!":"Best  "+je(o)}</span>
    ${i?"":ag(n,Rt.score)}
    <div class="stats">${x.map(([T,C])=>`<span><b>${T}</b>${C}</span>`).join("")}</div>
    <p class="landingStats">${Rt.difficulty!=="chill"?_(t.perfectLandings,"perfect landing")+" &nbsp; \xB7 &nbsp; ":""}${_(t.crashes,"wipeout")}${c}</p>
    ${m||y?`<p class="cityStats">${m||y}</p>`:""}
    ${S.total?`<p class="bankStats">Banked bonus &nbsp; <strong>+${je(S.total)}</strong>${S.count>1?" &nbsp; \xB7 &nbsp; Best bank "+je(S.best):""}</p>`:""}
    ${t.bestMove?'<p class="bestMove">'+A+"Best move &nbsp; +"+je(a?.pts||t.bestMove)+"<b>"+h+"</b></p>":""}
    <div class="menuButtons">${We("retry","Ride again","primary","restart")}
      <div>${qe.best?We("seeBest","Replay best","dark","film"):""}${g}</div>
    </div>
    <button id="homeResults" class="textBtn">Main menu</button>`,{retry:_o,seeBest:qe.best&&If,seeFall:l&&(()=>cg(qe.longest)),otherTrail:n.megaPark||e?i?()=>za(!1):Ph:()=>{yn(1),_r()},homeResults:Eh},"retry")}function vr(){ne==="playing"&&(cancelAnimationFrame(vn),Wn(),on("paused"),Se.run(!1),Lf())}function yr(){ne==="paused"&&(vo(),Wn(),on("playing"),Se.run(!0),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Fa=performance.now(),vn=requestAnimationFrame(Ch))}function Df(){if(ne!=="playing"&&di!=="pause")return;if(!Vn.steps){Sh("At the start of the run");return}cancelAnimationFrame(vn),vo(),Wn(!0),on("rewinding"),Se.run(!1),Se.play("rewind"),ni.spray.reset(),ni.trails.reset();let n=performance.now(),t=Vn.steps,e=!1,i=()=>{e=!0};window.addEventListener("blur",i);function s(r){let o=Pt.lowMotion?1:Math.max(0,Math.min(1,(r-n)/435));if(o<1){let l=Math.round(t*o);wt("rewindTime").textContent="\u2212"+(l*Ei).toFixed(1)+" s",ni.scrub(Vn.at(l).ride),vn=requestAnimationFrame(s);return}window.removeEventListener("blur",i);let a=Vn.restore(Rt,qe);ka=0,ws.reset(),on("playing"),ni.scrub(Rt),ws.update(Rt,Bi),Se.run(!0),Pt.lowMotion&&Sh("Rewound "+a.toFixed(1)+" s"),Fa=performance.now(),vn=requestAnimationFrame(Ch),(document.hidden||e)&&vr()}s(n)}function Qv(n,t){qe.event(n,t),Se.play(n,t),ni.event(Rt,n,t),ws.event(Rt,n,t),n==="finish"&&(ne="finishing",hg(),Wn(),ws.update(Rt,Bi),wt("pumpCue").hidden=!0,wt("toolbar").hidden=!0,wt("tip").hidden=!0,ws.popup("Finish!",Mh?"New personal best":Rt.course.name,je(Rt.score)))}function Ch(n){if(ne!=="playing"&&ne!=="finishing")return;let t=Math.max(0,(n-Fa)*.001),e=Math.min(.12,t);for(Fa=n,ka+=e;ka>=Ei;)Rt.step(Ei,Bi),qe.record(Rt),Rt.finished?Vn=null:Vn.record(Rt,qe),ka-=Ei;if(ne==="playing"&&ni.performance(t),ni.render(Rt,e),Se.update(Rt),ne==="playing")ws.update(Rt,Bi);else if(Rt.tail>=1.15){on("results"),Se.run(!1,!0),Rh();return}vn=requestAnimationFrame(Ch)}function _r(){return za(ze)}function _o(){return za(!!Rt?.endless)}function Ph(){return za(!0)}function ig(n){if(jt===n)return Ph();yn(n-jt),_r()}async function za(n){if(ne==="loading")return;cancelAnimationFrame(vn),vo(),Wn(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Se.unlock(),Se.run(!1,!0),Se.play("go"),on("loading"),ze=Pt.endlessMega=jt===Es&&n,Pt.trail=jt,xr();let t=qa(jt,{lap:ze?1:0});t.pipe&&n&&(t.walls=1/0),wt("mountain").style.setProperty("--sky",t.sky),qe=new oh,Rt=new ao(t,Qv,Pt.difficulty),Vn=new sh(Rt,qe),ws.reset();try{await document.fonts.ready,ni||(ni=new xh(wt("world"),Pt,Oa));let e=wf;wf=null,await ni.prepare(t,e),ni.render(Rt,.18)}catch(e){console.error("Unable to start the run",e),Eh(),As("error","Lift stopped",`<p class="intro">The mountain couldn\u2019t load. Check your connection and make sure your browser has hardware acceleration enabled.</p>${We("tryAgain","Try again")}`,{tryAgain:_o},"tryAgain");return}on("playing"),ws.update(Rt,Bi),Se.run(!0,!0),ka=0,Fa=performance.now(),vn=requestAnimationFrame(Ch),document.hidden&&vr()}function ug(){Pt.sound=!Pt.sound,xr(),Se.volume(),Af(),Se.play("ui"),wt("opt-sound")&&(wt("opt-sound").checked=Pt.sound)}async function fg(){if(document.fullscreenEnabled)try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Sh("Full screen is unavailable here.")}}document.addEventListener("fullscreenchange",()=>{let n=!!document.fullscreenElement;wt("fullscreen").innerHTML=xe(n?"reduce":"full");let t=n?"Exit full screen":"Full screen";wt("fullscreen").title=t+" (F)",wt("fullscreen").setAttribute("aria-label",t)});function Ba(n){Bi[n]=[...yo].some(t=>bn[t]===n)||[...bh.values()].includes(n),document.querySelector('[data-hold="'+n+'"]')?.classList.toggle("down",Bi[n])}function tb(n,t){let e=bn[n];e&&(yo.add(n),Ba(e),t.repeat||Rt.press(e,Bi))}document.addEventListener("pointerdown",()=>Se.unlock(),{capture:!0});document.addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey||n.isComposing)return;let t=n.code;n.repeat||Se.unlock();let e=t==="Enter"||t==="NumpadEnter";if(t==="KeyM"){n.repeat||ug();return}if(t==="KeyF"&&!$i.open){n.repeat||fg();return}if(_n){_n.key(n);return}if(t==="KeyQ"&&(ne==="playing"||di==="pause")){n.preventDefault(),n.repeat||Df();return}if(t==="KeyY"&&(ne==="playing"||di==="pause"||di==="results")){n.preventDefault(),n.repeat||If();return}if(t==="KeyT"&&(di==="book"||di==="pause"||di==="help"||!$i.open&&["home","playing"].includes(ne))){n.preventDefault(),n.repeat||(di==="book"?ne==="paused"?yr():Gn():Ah());return}if($i.open){if(Na&&Na.key(t)){n.preventDefault();return}if(t==="Escape"){n.preventDefault(),n.repeat||Gn();return}if(n.repeat&&(e||t==="Space")){n.preventDefault();return}!n.repeat&&di==="trails"&&["ArrowLeft","ArrowRight"].includes(t)?(n.preventDefault(),yn(t==="ArrowLeft"?-1:1),Pf()):!n.repeat&&di==="pause"&&t==="KeyP"?yr():!n.repeat&&["pause","results"].includes(di)&&t==="KeyR"&&_o();return}if(ne==="home"){if(n.repeat)return;if(e||t==="Space"){if(n.target instanceof HTMLButtonElement&&n.target.matches(":focus-visible"))return;n.preventDefault(),_r()}else t==="ArrowLeft"||t==="ArrowRight"?(n.preventDefault(),yn(t==="ArrowLeft"?-1:1),document.activeElement.blur()):t==="KeyH"?Cf():/^(Digit|Numpad)[1-3]$/.test(t)&&(n.preventDefault(),Rf(Sn[Number(t.at(-1))-1]),Se.play("ui"),document.activeElement.blur())}else if(ne==="rewinding"&&bn[t])n.preventDefault(),yo.add(t),Ba(bn[t]);else if(ne==="playing"){if(t==="Escape"||t==="KeyP"){n.preventDefault(),n.repeat||vr();return}if(t==="KeyE"){n.preventDefault(),n.repeat||Rt.press("bank");return}if(t==="KeyR"){n.repeat||_o();return}bn[t]&&(n.preventDefault(),n.repeat||tb(t,n))}});document.addEventListener("keyup",n=>{yo.delete(n.code),bn[n.code]&&Ba(bn[n.code])});wt("stomp").onpointerdown=n=>{ne==="playing"&&(n.preventDefault(),Rt.press("down",Bi))};for(let n of document.querySelectorAll("[data-hold]")){n.addEventListener("pointerdown",e=>{if(ne!=="playing")return;e.preventDefault(),n.setPointerCapture(e.pointerId);let i=n.dataset.hold;bh.set(e.pointerId,i),Ba(i),Rt.press(i,Bi)});let t=e=>{bh.delete(e.pointerId),Ba(n.dataset.hold)};n.addEventListener("pointerup",t),n.addEventListener("pointercancel",t),n.addEventListener("lostpointercapture",t),n.oncontextmenu=e=>e.preventDefault()}for(let[n,t]of Object.entries({bank:()=>{ne==="playing"&&Rt.press("bank")},rewind:Df,play:_r,quickMega:()=>{yn(Es-jt),_r()},quickEndless:()=>{yn(Es-jt),Ph()},quickPipe:()=>ig(Ef),quickCity:()=>ig(gr),help:Cf,guide:Ah,previous:()=>yn(-1),next:()=>yn(1),trailInfo:Pf,settings:lg,fullscreen:fg,sound:ug,close:Gn,pause:vr}))wt(n).onclick=t;document.addEventListener("click",n=>{n.target.closest("button:not(#play,#sound,#previous,#next)")&&Se.play("ui"),n.detail&&n.target.closest("button:focus")&&n.target.closest("button").blur()});$i.addEventListener("cancel",n=>{n.preventDefault(),Gn()});$i.addEventListener("click",n=>{n.target===$i&&!["pause","results"].includes(di)&&Gn()});window.addEventListener("blur",()=>{Wn(),_n?.pause(),ne==="playing"&&vr()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Wn(),_n?.pause(),vr())});window.addEventListener("resize",()=>{ni?.resize(),_n&&_n.seek(_n.time),ni&&Rt&&(ne==="paused"||ne==="results")&&ni.render(Rt,0)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
