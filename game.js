(()=>{var _h=2*Math.PI,ho=n=>n*n*(3-2*n),Tf=(n,t,e)=>{let i=Math.hypot(n,t,e);return[n/i,t/i,e/i]},Mf=(n,t)=>Tf(n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]),Vn=.79,yi=-.19,De=80,Cs=n=>1-ho(Math.min(1,n/18));function Rs(n,t,e,i,s,r=1){let o=[],a=n==="loop",l=a?72:r===2?128:98,c=(u,f,d,m)=>o.push({x:s*u,s:e+f,h:d,up:m});if(a){let f=l-56,d=-i*.42,m=d/(i+f/_h),x=g=>-6*ho(g)+m*28*g*g*(g-1);for(let g=0;g<24;g++){let p=g/24;c(x(p),p*28,1.85*ho(p),[0,1,yi*Cs(p*28)])}for(let g=0;g<=128;g++){let p=g/128,_=_h*p;c(-6*Math.cos(Math.PI*p)+d*Math.sin(_),28+f*p+i*Math.sin(_),1.85+i*(1-Math.cos(_)),[0,Math.cos(_),Math.sin(_)])}for(let g=1;g<=24;g++){let p=1-g/24;c(-x(p),l-p*28,1.85*ho(p),[0,1,yi*Cs(p*28)])}}else{let u=128*r;for(let f=0;f<=u;f++){let d=f/u,m=_h*r*ho(d),x=i*(1-Math.cos(m))+4.85*Math.sin(d*Math.PI)**2,g=Cs(l*Math.min(d,1-d));c(i*Math.sin(m),l*d,x,[-s*Math.sin(m)*(1-g),g+Math.cos(m)*(1-g),yi*g])}o[u].x=o[u].h=0}let h=0;for(let u=0;u<o.length;u++){let f=o[u],d=o[u-1]||f,m=o[u+1]||f;h+=Math.hypot(f.x-d.x,f.h-d.h+yi*(f.s-d.s),f.s-d.s),f.at=h,f.tangent=Tf(m.x-d.x,m.h-d.h+yi*(m.s-d.s),d.s-m.s),f.side=Mf(f.tangent,f.up),f.up=Mf(f.side,f.tangent)}return{type:"stunt",kind:n,name:t,x:0,s:e,len:l,hand:s,turns:r,path:o,length:h,loop:a,stunt:!0}}function cr(n,t,e=0){let i=n.path,s=0,r=i.length-1;for(;r-s>1;){let u=r+s>>1;i[u].at<=t?s=u:r=u}let o=i[s],a=i[r],l=Math.max(0,Math.min(1,(t-o.at)/(a.at-o.at))),c=(u,f)=>u+(f-u)*l,h={x:c(o.x,a.x),s:c(o.s,a.s),h:c(o.h,a.h),lo:s,t:l};if(e&&t<18){let u=d=>e*c(Cs(o.at)*o.side[d],Cs(a.at)*a.side[d]),f=-u(2);h.x+=u(0),h.h=Math.max(0,h.h+u(1)-f*yi),h.s+=f}return h}function uo(n){return n.rail?.stunt?n.rail.s+n.rail.len*n.grind.progress:n.s}function Qm(){return{tracks:[Rs("loop","Sky loop",44,17,1),Rs("twist","Corkscrew",458,6.6,1),Rs("loop","Switch loop",896,21,-1),Rs("twist","Double helix",1112,6.3,-1,2),Rs("loop","Summit loop",1588,23,1),Rs("twist","Twin spiral",1800,7,1,2)],jumps:[[256,76,"First light"],[692,84,"Glacier gap"],[1376,94,"Cloud nine"],[2064,100,"Last flight"]]}}var Sf=[["loop","gap"],["twist","loop"],["gap","double"],["loop","gap","twist"],["gap","loop"],["double","gap"],["loop","twist","gap"],["gap","loop","double"]],wf=["First light","Glacier gap","Cloud nine","Skyfall","Split peak","Whiteout"];function tg(n,t){let e=n===1,i=[],s=[],r=Sf[(n-1)%Sf.length],o=e?44:r[0]==="gap"?136:108,a=n%2?1:-1;for(let l of r)if(l==="gap"){let c=e?80:76+2*Math.floor(t()*13);s.push([o,c,wf[(n-1)%wf.length]]),o+=224}else{let c=l==="loop",h=l==="double",u=c?e?17:17+Math.floor(t()*7):6+t()*1.25,f=c?e?"Sky loop":a>0?"Summit loop":"Switch loop":h?a>0?"Twin spiral":"Double helix":"Corkscrew",d=Rs(c?"loop":"twist",f,o,u,a,h?2:1);i.push(d),o+=d.len+140,a=-a}return{tracks:i,jumps:s,pipeStart:Math.ceil(o/De)*De,walls:e?3:2+Math.floor(t()*3)}}function Ef(n,t,e,i){let{tracks:s,jumps:r,...o}=e?tg(e,i):Qm(),a=[];e>1&&n("boost",0,12,{len:11,w:8});let l=(c,h,u,f)=>{for(let d=0;d<u;d++)n("bolt",h,c+d*f,{h:1.14})};for(let c of s){t.push(c),l(c.s-29,0,5,5.2);for(let h of[-1,1]){let u=h*12.6;if(h===c.hand){let f=c.s+(c.loop?61:14);n("ramp",u,f,{w:6.85,len:16,mega:!0,height:4.5}),n("hoop",u,f+26,{radius:2.85,h:13.1})}else n("rail",u,c.s+5,{len:c.len*.68,curve:!0});l(c.s-19,u,3,5.5)}}for(let[c,h,u]of r){let f={s:c,width:h,end:c+h,name:u};a.push(f),n("ramp",0,c,{gap:f,xl:!0,mega:!0,w:37,len:32,height:10.6}),l(c-60,0,5,5.5);for(let[d,m]of[[24,27.35],[54,36.15],[86,30.35]])n("hoop",0,c+d,{h:m,radius:4.15,gap:f})}return{...o,tracks:s,gaps:a,inGap:c=>a.some(h=>c>h.s&&c<h.end)}}var K=(n,t,e)=>Math.max(t,Math.min(e,n)),Qt=(n,t,e)=>n+(t-n)*e,zt=n=>n*n*(3-2*n),Yt=(n,t,e,i)=>Qt(n,t,1-Math.exp(-e*i)),oi=Math.PI*2;function Oi(n){return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}var ke=[{name:"Bluebird Peak",id:"peak",level:"Easy",icon:"sun",seed:176,speed:21,length:1600,medals:[15e3,45e3,95e3],snow:"#fbfdff",shade:"#a6c8f5",shadeDeep:"#6284c8",fog:"#accff4",tree:"#13486a",rock:"#4d7198",flags:"#ff4d19",second:"#0071ed",sky:"#0060ce",rail:"#0758cf",sun:"#fff5dd",lines:[[57,"K0"],[133,"B-7 R5"],[208,"P-10 K0 K10"],[292,"R-8 K5"],[362,"K-4 P8"],[440,"K-11 R0 B10"],[525,"B0"],[615,"R-7 K6"],[692,"K-10 P0 K10"],[778,"R-11 K-1 R9"],[847,"K-10 T-2 B7"],[927,"B-5 R9"],[1015,"K-9 R0 K9"],[1092,"P-6 K5"],[1160,"B0"],[1250,"K-10 L0 R9"],[1318,"R-7 B6"],[1400,"B-7 K6"],[1500,"K-11 B0 K11"]]},{name:"Ember Pass",id:"sunset",level:"Medium",icon:"sunset",seed:214,speed:23,length:1950,medals:[25e3,65e3,14e4],snow:"#fff1e4",shade:"#c3b5e8",shadeDeep:"#806cb6",fog:"#efbdc7",tree:"#382d67",rock:"#644f77",flags:"#fc3075",second:"#5435bf",sky:"#6350b2",rail:"#602392",sun:"#ffce88",lines:[[60,"R-11 B0 R11"],[150,"B-8 T0 K9"],[230,"P-9 R0 K10"],[295,"K-10 K0 R10"],[370,"R-12 B-2 P10"],[458,"K-10 L0 K8"],[530,"K-8 R1 K10"],[600,"R-9 K1 T10"],[678,"B-9 B8"],[767,"R-11 K-1 R9"],[842,"K-9 R0 K10"],[914,"P-10 K-1 T9"],[990,"B-8 R6"],[1080,"T-9 R0 B10"],[1164,"K-11 R-1 K9"],[1239,"R-9 B1 P12"],[1324,"B-10 R2 K12"],[1419,"P-10 K0 R10"],[1489,"K-9 T-2 K8"],[1564,"B-8 R6"],[1656,"R-9 L1 B10"],[1746,"P-11 K-2 K8"],[1836,"B-9 B8"]]},{name:"Aurora Ridge",id:"aurora",level:"Expert",icon:"moon",seed:537,speed:25,length:2300,medals:[4e4,9e4,18e4],snow:"#b1cefc",shade:"#778ad8",shadeDeep:"#4647a0",fog:"#445098",tree:"#121746",rock:"#302862",flags:"#fb3182",second:"#20f3ff",sky:"#171951",rail:"#fd357b",sun:"#cacfff",lines:[[59,"K-10 R0 B10"],[146,"K-10 B1 R11"],[236,"B-9 T0 K8"],[324,"R-11 K-1 L9"],[398,"K-10 T0 R9"],[474,"P-9 B0 K11"],[562,"R-10 T-1 B9"],[653,"B-9 R1 K11"],[741,"K-10 R0 K10"],[816,"P-10 K-1 R9"],[892,"K-10 R0 T9"],[966,"T-9 B1 R11"],[1050,"R-12 K-2 B10"],[1146,"B-10 R2 T10"],[1234,"K-11 L0 K9"],[1312,"R-10 B0 K11"],[1400,"P-9 K0 R9"],[1479,"K-11 T-1 B8"],[1569,"B-9 R4"],[1659,"R-10 K-1 T9"],[1734,"K-9 R1 K10"],[1811,"R-11 L-2 B9"],[1902,"B-10 R1 K11"],[1996,"T-9 K0 R9"],[2070,"P-10 R0 K9"],[2175,"K-11 B0 K11"]]},{name:"Big Air",id:"clouds",level:"Freestyle",icon:"bolt",seed:1442,speed:22,length:1850,medals:[1e5,225e3,45e4],snow:"#fafbff",shade:"#9ec9ff",shadeDeep:"#5368c7",fog:"#c1dafe",tree:"#17508a",rock:"#5567a3",flags:"#e33285",second:"#5838cf",sky:"#008bff",rail:"#5d32d8",sun:"#fff4d9",lines:[[48,"R-11 X0 R11"],[158,"K-11 X0 K11"],[268,"R-10 X0 B11"],[378,"B-11 X0 R11"],[488,"P-10 X0 K11"],[598,"R-11 X0 P10"],[708,"K-11 X0 K11"],[818,"R-11 X0 R11"],[928,"B-11 X0 P11"],[1038,"P-10 X0 K11"],[1148,"R-10 X0 R10"],[1258,"B-11 X0 K11"],[1368,"K-11 X0 B11"],[1478,"R-11 X0 P10"],[1588,"B-11 X0 R10"],[1698,"B-11 X0 B11"]]},{name:"Halfpipe",id:"halfpipe",level:"Freestyle",icon:"pipe",pipe:!0,seed:3917,speed:18,walls:18,medals:[1e5,6e5,15e5],snow:"#f6fbff",shade:"#7bafff",shadeDeep:"#3950ad",fog:"#445fb8",tree:"#132960",rock:"#485d9e",flags:"#ff2675",second:"#06e5ff",sky:"#282bb5",rail:"#3153c3",sun:"#ffe5fb"},{name:"Pipe City",id:"pipe-city",level:"5 pipes",icon:"city",pipe:!0,seed:6238,speed:19,walls:20,medals:[175e3,9e5,25e5],snow:"#fff9f8",shade:"#81acff",shadeDeep:"#4a60c8",fog:"#acace9",tree:"#192c68",rock:"#3f528c",flags:"#ff3066",second:"#993eff",sky:"#3650bf",rail:"#4b4dcb",sun:"#ffe0bd",colors:["#963cff","#00cbcf","#ff6729","#0088ff","#ff266a"]},{name:"Mega Park",id:"mega-park",level:"Stunts",icon:"loop",megaPark:!0,seed:76476,speed:28.8,length:2290,medals:[195e3,405e3,68e4],snow:"#fffbff",shade:"#95b7ed",shadeDeep:"#535ea4",fog:"#d3c4e4",tree:"#284675",rock:"#394977",flags:"#fc3067",second:"#0b9add",sky:"#3167aa",rail:"#16357e",sun:"#ffdebd",lines:[]}],Pa=18,Ia=8,Ce=9.81,Ut={radius:Pa,flat:Ia,rim:Ia+Pa,arc:Ia+Math.PI*Pa/2,popLine:Ia+Pa*.65,maxAir:56,boostedMax:66,gap:20};function _i(n){let{radius:t,flat:e,arc:i}=Ut,s=Math.sign(n);if(Math.abs(n)<=e)return{x:n,h:0,angle:0};let r=(Math.min(Math.abs(n),i)-e)/t;return{x:s*(e+t*Math.sin(r)),h:t*(1-Math.cos(r)),angle:r*s}}function Af(n,t){let{flat:e,radius:i,rim:s}=Ut,r=n.colors?.length||1,o=2*s+Ut.gap,a=Array.from({length:r},(f,d)=>(d-(r-1)/2)*o),l=a.at(-1)+s,c=()=>0,h=f=>(n.megaPark?yi:-.165)*f,u=f=>{if(Math.abs(f)>l)return i-Math.max(0,Math.abs(f)-l-26)*.27;let d=Math.abs(f-Math.round(f/o)*o);if(d>s)return i-Math.min(5.5,(d-s)*1.75);let m=Math.max(0,d-e);return i-Math.sqrt(Math.max(0,i*i-m*m))};return{...n,index:t,pipes:r,centers:a,spacing:o,half:l,center:c,slope:h,bank:u,floor:(f,d)=>h(d)+u(f),objects:[]}}function La(n=0,{lap:t=0,tail:e=null}={}){let i=ke[n];if(i.pipe)return Af(i,n);let s=[],r=(_,v,y,M)=>s.push({type:_,x:v,s:y,...M}),o=t?i.seed+Math.imul(t,2654435761)>>>0:i.seed,a=Oi(o),l=18,c=i.megaPark?()=>0:_=>{let v=n===3?.73:1+n*.24;return(14*Math.sin(_*.0104)-9.5*Math.sin(_*.016+.3)+7.1*Math.sin(_*.025-.6))*v},h=i.megaPark?_=>yi*_:_=>-.218*_+2.9*Math.cos(_/47)+1.1*Math.sin((_-20)/19)+(n===3?.85:n)*1.12*Math.sin(_/31),u=i.megaPark?Ef(r,s,t,a):null,f=t&&i.megaPark?Af({...i,pipe:!0,seed:o,speed:19,colors:ke.find(_=>_.id==="pipe-city").colors,walls:u.walls},n):null,d=(_,v)=>{let y=Math.max(0,Math.abs(_)-13.5);if(!y)return 0;let M=1+.23*Math.sin(.017*v);if(u)for(let T of u.gaps)M*=zt(K(Math.max(T.s-v,v-T.end)/18,0,1));if(y<5)return y*y*.132*M;let A=(y-5)*(.036+.095*Math.sin(v*.034+Math.sign(_)*.9));return 3.3*M+A*(u?M:1)},m=_=>zt(K(Math.max((_-u.pipeStart+De)/De,e?1-_/De:0),0,1)),x=f?(_,v)=>{let y=m(v);if(y===0)return d(_,v);let M=f.bank(_+(v<De&&e?e.x:0));return y===1?M:Qt(d(_,v),M,y)}:d,g=(_,v)=>h(v)+x(_,v);for(let _=0;_<i.lines.length;_++){let[v,y]=i.lines[_],M=y.split(" ");for(let[A,T]of M.entries()){let C=T[0],b=Number(T.slice(1));if(["K","B","X"].includes(C)){let L=C==="X",U=C==="B"||L;r("ramp",b,v,{xl:L,mega:U,w:L?11.5:_===0&&!n?10.4:U?8.6:7.3,height:L?5.2:U?3.5:2.25,len:L?18.5:U?14.5:11}),(U||_===0||(_+A+n)%4===0)&&r("hoop",b,v+(L?25:U?22:16)*(i.speed/21),{h:L?15.1:U?9.55:6.9,radius:2.85})}if(C==="R"&&r("rail",b,v-6,{len:18+a()*7,curve:_%3===0}),C==="P"&&r("boost",b,v-9,{len:11,w:6}),C==="T"&&r("pine",b,v,{radius:1.35,height:6.6}),C==="L"&&r("log",b,v,{radius:3.5,height:1.1}),C==="L"||C==="T"||(n===3?C!=="X":A>0&&(A+_)%2)||_===0&&b!==0&&n===0)continue;let S=C==="X"?23:C==="B"?19:16,P=_===0||n===3?0:(a()-.5)*7;for(let L=0;L<4;L++)r("bolt",b+P*L/3,v-S-L*6,{h:1.15})}}if(!u)for(let _=115;_<i.length-80;_+=112){let v=a()>.5?1:-1;for(let y=0;y<5;y++){let M=v*(14+y*.7),A=_+y*5;r("bolt",M,A,{h:1.25+x(M,A)})}}f||r("finish",0,i.length,{}),s.sort((_,v)=>_.s-v.s),s.forEach((_,v)=>_.key=v);let p={...i,...u,index:n,seed:o,half:l,center:c,slope:h,floor:g,bank:x,objects:s};return f&&Object.assign(p,{lap:t,city:f,tail:e,blend:m,length:1/0,centers:f.centers,colors:f.colors,pipes:f.pipes}),p}var yn=1.65;function vi(n,t,e=n.x){let i=K(1+(t-n.s)/n.len,0,1),s=K((Math.abs(e-n.x)-n.w*.5)/yn,0,1);return n.height*i*(.25+.75*i)*(1-s)}function nn(n,t){return t<n.s?1.06*K(1+(t-n.s)/3.6,0,1):1.06+(n.curve?Math.sin(K((t-n.s)/n.len,0,1)*Math.PI)*1.24:0)}function Rf(n,t){return n.medals.reduce((e,i)=>e+(t>=i?1:0),0)}var _n=["chill","sport","pro"];var Gn=n=>n.difficulty!=="chill";function vh(n,t){n.lastTrick=n.t,n.inputLeft=t,n.stomp&&n.stomp!=="early"&&(n.stomp="held")}function Cf(n,t){let e=n.air;if(n.difficulty!=="pro"||!e||e.stomp||n.crash)return;let i=n.remainingAir;i>1.3||e.t+i<.75||(e.stomp=i>.46?"early":t?"held":i<=.2?"perfect":"good")}function bh(n){n.stomp="",n.window=0,n.edge=0,n.inputLeft=void 0}function Pf(n){return Math.max(n.flip.duration-n.flip.t,n.spin.duration-n.spin.t,n.special?n.specialLength-n.specialTime:0)}function If(n,t,e,i){let s=n.air;t&&vh(s,e);let r=n.difficulty==="pro";e<=(r?.46:.72)&&s.t+e>=.75&&(!s.window&&(r||t)&&n.emit("landNow"),s.window+=i);let o=s.t-(s.lastTrick??-1),a=Math.min(1,Math.max(0,1-e/.72));s.edge=a*Math.max(0,1-o/(r?.1:.16))}function Da(n){let t=n.air;if(!Gn(n)||t.t<.75||t.window<.23)return"safe";if(n.difficulty==="pro")return!t.stomp&&n.remainingAir>.2*.5?"safe":Pf(t)>0?"short":t.stomp||(t.lastTrick===t.t?"held":"missed");let e=t.t-(t.lastTrick??-1);return e?t.inputLeft>=.16?t.inputLeft<=.46?"perfect":"safe":e<.16?"late":"safe":"late"}var Ps=n=>Object.hasOwn(fo,n),fo={late:"Release tricks sooner",early:"Wait for green",held:"Release tricks first",short:"Unfinished trick",missed:"Missed the landing",obstacle:"Clipped an obstacle"};function Lf(n){let t=n.air;if(!Gn(n)||!t||n.crash)return"";let e=n.remainingAir;if(e>1.3||t.t+e<.75)return"";let i=t.lastTrick===t.t;if(n.difficulty==="pro"){let s=Pf(t);return s>e+.006?!t.approach&&!t.boosted&&e>.065?"rescue":"short":t.stomp?s>0&&!Ps(t.stomp)?"finishing":t.stomp:i?e>.46?"prepare":"release":e>.46?"ready":"stomp"}return t.lastTrick===void 0?"":i?e<.16?"late":e<=.72?"release":"ride":Math.max(t.inputLeft??0,e+t.t-t.lastTrick)<.16?"late":"safe"}var Wn=[{id:"barrel",name:"Barrel roll",duration:.71,points:340,color:"#37e8ff",hint:"Roll a full turn sideways, like a stunt plane."},{id:"kick",name:"Kickflip",duration:.68,points:380,color:"#ffce18",hint:"Kick the board loose and flip it twice under your boots."},{id:"heli",name:"Helicopter",duration:.76,points:410,color:"#65fbd5",hint:"Float above your board while it spins three times."},{id:"orbit",name:"Orbit",duration:1.05,points:560,color:"#ff4f9b",hint:"Send a free-spinning board on a full orbit around you."},{id:"super",name:"Superman",duration:.96,points:500,color:"#ff9633",hint:"Stretch out in flight and tow your board by one hand."},{id:"hand",name:"Handstand",duration:1.06,points:600,color:"#40ecff",hint:"Plant both hands on the board and kick your feet into the sky."},{id:"rocket",name:"Rocket ride",duration:.9,points:470,color:"#ff7c3e",hint:"Stand the board on its tail and launch upright like a rocket."},{id:"vortex",name:"Vortex",duration:1.04,points:660,color:"#d389ff",hint:"Whip around a tilted axis as the board spins the other way."}],qn=Object.fromEntries(Wn.map(n=>[n.id,n])),po=["orbit","kick","barrel","hand","vortex","super","heli","rocket"],Is=["spin","flip","front","grab","wild",...Wn.map(n=>n.id)],Mh=()=>({count:0,positive:0,t:0,duration:0,angle:0,sign:1});function Ua(n,t){return{kind:n,pop:t,t:0,spin:Mh(),flip:Mh(),grip:"",gripTime:0,gripPose:0,grabs:[],hoop:!1,move:"",boosted:!1,kickTime:-5,special:null,specialTime:0,specialLength:0,queue:[],tricks:[],specialPoints:0,combo:0,gripLock:0}}var Df=n=>["","","Double ","Triple ","Quad ","Quintuple "][n]??n+"\xD7 ";function hr(n,t=!1){let{spin:e,flip:i}=n,s=i.count+(t&&i.duration?1:0),r=e.count+(t&&e.duration?1:0),o=i.positive+(t&&i.duration&&i.sign>0?1:0),a=e.positive+(t&&e.duration&&e.sign>0?1:0),l=s>o&&o>0,c=r*360;if(s&&r){if(l)return"Rewind cork "+c;let h=o?a?"Cork":"Rodeo":a?"Misty":"McTwist";return Df(s)+h+" "+c}return s?l?"Rewind flip":Df(s)+(o?"Backflip":"Frontflip"):r?(a===0?"BS ":a===r?"FS ":"Revert ")+c:""}function ka(n){let t=n.spin.count,e=n.flip.count,i=+(t>0)+ +(e>0)+ +(n.grabs.length>0)+ +(n.tricks.length>0),r=(n.entry?.points||0)+(n.entry?.count&&i?165:0)+Math.max(0,i-1)*130+Math.max(0,n.grabs.length-1)*100,o=e>n.flip.positive&&n.flip.positive>0;return t*155+e*215+n.specialPoints+n.gripTime*108+(n.grip?90:0)+r+(o?280:0)}function mo(n,t=!1){let e=n.transfer?.rail&&n.entry?[...n.entry.parts]:[],i=hr(n,t);return i&&e.push(i),n.transfer&&!n.approach&&e.push(n.transfer.steps===2?"Double transfer":"Transfer"),n.alley&&e.push("Alley-oop"),n.entry&&!n.transfer?.rail&&e.push(...n.entry.parts),e.push(...n.grabs,...n.tricks.map(s=>s.name)),t&&n.special&&e.push(n.special.name),!e.length&&!n.approach&&e.push({canyon:"Canyon jump",stunt:"Kick out",pipe:"Wall air",rail:"Rail pop",bank:"Wall air",mega:"Big air",xl:"Sky high",ramp:"Air",ollie:"Ollie"}[n.kind]||"Air"),e}function go(n){let t=[];for(let e=0;e<n.length;){let i=n[e],s=1;for(;e+s<n.length&&n[e+s]===i;)s++;t.push((s===1?"":s+"\xD7 ")+i),e+=s}return t}function wh(n,t=!1){let e=go(mo(n,t));if(n.entry&&n.transfer?.rail){let a=hr(n,t)||n.special?.name||n.tricks.at(-1)?.name,l=n.approach?"Hop to "+n.transfer.rail.name:n.entry.rails>1?n.entry.rails+" rails":n.transfer.rail.name;return a?l+" + "+a:l+" transfer"}let i=e.join(" + ");if(i.length<=29||e.length===2)return i;let s=e[e.length-1],r=e[0].length+s.length<=21;return(r?e[0]+" + "+s:e[0])+" + "+(e.length-(r?2:1))+" more"}function Sh(n,t,e,i,s,r,o,a){if(!t.duration&&(a||n.taps[e])){let c=n.difficulty==="pro",h=n.taps[e]?.29:t.count?s*.83:.4;(c||r>h+.07)&&(t.sign=i,t.t=0,t.duration=c?s:Math.min(r-.065,s),c&&(n.spent[e]=!0),n.taps[e]=0,n.emit("trick",e))}if(!t.duration)return;t.t+=o;let l=Math.min(1,t.t/t.duration);if(t.angle=t.sign*(l*.55+zt(l)*.45)*oi,l>=1){t.count++,t.sign>0&&t.positive++;let c=n.air;e==="spin"&&c?.wall&&t.sign===-c.wall&&!c.alley&&(c.alley=!0,n.emit("alley")),t.t=t.duration=t.angle=0,n.emit("rotation",e)}}function eg(n,t,e,i,s){if(!t.special){let r=t.queue[0];if(r||(r=Wn.find(h=>n.taps[h.id])?.id),!r&&(n.taps.wild||e("wild"))&&(r="wild"),r||(r=Wn.find(h=>e(h.id))?.id),!r)return;let o=r==="wild",a=qn[o?po[n.tour%po.length]:r],l=n.taps[r]||t.queue.length,c=n.difficulty==="pro";if(!c&&s<a.duration*(l?.55:.79)+.08)return;t.queue.length&&t.queue.shift(),o&&n.tour++,n.taps[r]=0,t.special=a,t.specialTime=0,t.specialLength=c?a.duration:Math.min(s-.07,a.duration),c&&(n.spent[r]=!0),n.emit("special",a)}if(t.specialTime+=i,t.specialTime>=t.specialLength){let r=t.special;t.specialPoints+=r.points*(t.tricks.includes(r)?.45:1),t.tricks.push(r),t.special=null,t.specialTime=0,t.specialLength=0,n.emit("specialDone",r)}}function Na(n,t,e){let i=n.air;i.t+=e,n.stats.airTime+=e;let s=n.remainingAir,r=l=>t[l]&&!n.spent[l];Gn(n)&&If(n,Is.some(l=>t[l]),s,e);let o=n.taps.front>0||!n.taps.flip&&r("front")&&(!r("flip")||i.flip.sign>0);Sh(n,i.spin,"spin",t.left?-1:1,.71,s,e,r("spin")),Sh(n,i.flip,o?"front":"flip",o?-1:1,.78,s,e,r(o?"front":"flip"));let a=s>.115&&(n.taps.grab>0||r("grab"));if(a){let l=t.left?"Tail grab":t.right?"Nose grab":t.down?"Stalefish":t.up?"Melon":"Indy";i.gripLock=Math.max(0,i.gripLock-e),(!i.grip||!i.gripLock&&l!==i.grip)&&(i.grip=l,i.gripLock=.22,i.grabs.includes(l)||(i.grabs.push(l),n.emit("trick","grab"))),i.gripTime+=e}i.gripPose=Yt(i.gripPose,a?1:0,16,e),eg(n,i,r,e,s),i.combo=i.spin.count+i.flip.count+i.grabs.length+i.tricks.length+(i.entry?.count||0)+ +!!i.transfer,i.move=wh(i,!0)}function Uf(n){if(!n?.special)return null;let t=K(n.specialTime/n.specialLength,0,1),e=zt(K(Math.min(t,1-t)*4.35,0,1)),i=oi*(.3*t+.7*zt(t));return{id:n.special.id,weight:e,theta:i,t}}function Xn(){return{t:0,spin:Mh(),gripPose:0,press:0,pressHold:0,pressDir:0,moves:[],special:null,specialTime:0,specialLength:0,handDone:!1}}function xo(n,t=!1){let e=[...n.moves],i=n.spin.count+(t&&n.spin.duration?1:0);return i&&e.unshift("Rail "+i*360),t&&n.special&&e.push("Handplant"),e}function ur(n,t,e){let i=n.grind;i.t+=e;let s=l=>t[l]&&!n.spent[l];Sh(n,i.spin,"spin",t.left?-1:1,.56,1/0,e,s("spin")),!i.special&&!i.handDone&&(s("wild")||n.taps.wild||s("hand")||n.taps.hand)&&(i.special=qn.hand,i.specialTime=0,i.specialLength=.83,n.taps.wild=n.taps.hand=0,n.emit("special",i.special)),i.special&&(i.specialTime+=e,i.specialTime>=i.specialLength&&(i.moves.push("Handplant"),i.handDone=!0,n.emit("specialDone",i.special),i.special=null)),(n.taps.flip||n.taps.front)&&(i.pressHold=.36,i.pressDir=n.taps.front?-1:1,n.taps.flip=n.taps.front=0),i.pressHold=Math.max(0,i.pressHold-e);let r=s("front")?-1:s("flip")?1:i.pressHold?i.pressDir:0;i.press=Yt(i.press,r,14,e);let o=!i.special&&(s("grab")||n.taps.grab>0);i.gripPose=Yt(i.gripPose,o?1:0,16,e);let a=l=>{i.moves.includes(l)||(i.moves.push(l),n.emit("trick","grind"))};Math.abs(i.press)>.74&&a(i.press>0?"Tail press":"Nose press"),i.gripPose>.78&&a("Grab slide")}function fr(n,t){let e=xo(t),i=t.moves.length+t.spin.count,s=t.moves.length*180+(t.handDone?285:0)+t.spin.count*210;n.entry={parts:e,count:i,points:s},n.entryPress=t.press,t.spin.duration&&(n.spin={...t.spin,count:0,positive:0}),t.special&&(n.special=t.special,n.specialTime=t.specialTime,n.specialLength=t.specialLength)}function kf(n,t){if(n.air&&n.land(),n.crash)return;n.ramp=null,n.rail=t;let e=n.grind=Xn();e.distance=e.progress=0,e.offset=n.x,e.startSpeed=Math.max(t.loop?36:29,n.speed+3.5),n.vh=n.vx=0,n.h=0,n.s=t.s,n.collected.add(t.key),n.taps.jump=0,n.emit("stunt",t)}function Nf(n,t,e){let i=n.rail,s=n.grind,r=n.course.slope(i.s)-n.course.slope(n.s)-n.h;n.speed=Math.sqrt(Math.max(1,s.startSpeed**2+2*Ce*(r-.038*s.distance)));let o=Math.min(i.length-s.distance,n.speed*e);s.distance+=o,s.progress=s.distance/i.length,n.score+=o*1.5;let a=cr(i,s.distance,s.offset);if(n.vx=(a.x-n.x)/e,n.vh=(a.h-n.h)/e,n.s=a.s,n.x=a.x,n.h=a.h,n.turn=Yt(n.turn,n.steer*.32,8,e),t.front||n.taps.front?s.outFlip="front":(t.flip||n.taps.flip)&&(s.outFlip="flip"),ur(n,t,e),n.taps.jump){let c=s.progress>=Vn;(!s.pop||c&&!s.sweet)&&n.emit("stuntCharge",{sweet:c}),s.pop=!0,s.sweet=c,n.taps.jump=0}if(s.distance<i.length)return;n.speed=K(n.speed*.89,25,31),n.vx=0,n.stats.jumps++,n.launch("stunt",s.sweet?14.2:s.pop?12.2:10.1,!0,{sweet:s.sweet,stunt:i});let l=n.air;fr(l,s),l.entry.stunt=i,l.entry.sweet=!!s.sweet,l.entry.parts.unshift(i.name),l.entry.count+=i.turns,l.entry.points+=Math.round(s.distance*5)+(s.sweet?1150:s.pop?380:0),l.combo=l.entry.count,n.taps[s.outFlip||"flip"]=.32}function Ff(n,t,e){if(n.air){let o=n.s;if(n.s=t.s,n.land(),n.crash)return;n.s=o}let i=1.75*t.height/t.len,s=n.speed/Math.hypot(1,i);n.speed=K(s,24.6,28.3);let r=22+(e?1.65:0)+K((s-25)*.125,0,.65);n.h=Math.max(n.h,t.height),n.launch("canyon",r,e),n.air.gap=t.gap,n.air.rings=0,n.emit("gap",t.gap)}var zi=40,ig=33,vn=18,Ri=.72,Th=5,Bf=2.4,ng=[{name:"Sky arch",color:"#02f6ff"},{name:"Riptide",color:"#ff429a"},{name:"Switchback",color:"#ad74ff"},{name:"Double dip",color:"#ff9930"},{name:"Scissors",color:"#fa3d85"},{name:"High wire",color:"#4ad9ff"},{name:"Sidewinder",color:"#994cfd"},{name:"Roller",color:"#ff7951"}];function Fa(n,t,e,i){let s=(2+2*Math.abs(e%2)+t*3)%4+(Math.floor(e/2)%2?0:4),r=(n.centers[t]+n.centers[t+1])*.5;return{bridge:!0,dir:i,mid:r,gap:t,slot:e,shape:s,...ng[s],s:e*zi+4,len:ig,x:r-i*(Ut.gap/2-Bf)}}function Ai(n,t){let e=K(t,0,1),i=Math.sin(Math.PI*e),s=2*e-1,r=Ut.gap/2-Bf,o=r*(2*zt(e)-1),a=0;switch(n.shape){case 0:a=1.78*i*i;break;case 1:a=1.26*i*i-4.42*i**8;break;case 2:a=1.18*i*i,o=Math.sign(s)*r*zt(Math.abs(s))+4.1*Math.sin(4*Math.PI*e)*i*i;break;case 3:a=1.69*i*i-3.66*Math.sin(2*Math.PI*e)**2;break;case 4:o+=8.25*Math.sin(2*Math.PI*e)*i*i,a=.85*i*i+1.6*Math.sin(2*Math.PI*e)**2;break;case 5:a=3.85*i*i;break;case 6:o-=3.55*Math.sin(6*Math.PI*e)*i**4,a=1.33*Math.sin(3*Math.PI*e)**2;break;case 7:a=2.26*Math.sin(3*Math.PI*e)*i*i;break}let l=K((e-.82)/.18,0,1);return{x:n.mid+o*n.dir,h:Ut.radius+a+1.39*l*l,s:n.s+n.len*e}}function Ba(n,t){let e=Ai(n,t-.001),i=Ai(n,t+.001),s=i.s-e.s;return{dx:(i.x-e.x)/s,dh:(i.h-e.h)/s}}function Of(n,t,e){let i=n.remainingAir,s=n.speed,r=(s+vn)*.5,o=r*i,a=Math.round((n.s+o-4)/zi),l=Math.ceil((n.s+o*.56-4)/zi),c=Fa(n.course,t>0?e:e-1,Math.max(a,l),t),h=c.s-n.s,u=r+Math.max(0,38-Math.max(vn,s))/1.5,f=Math.max(i,h/u);return f>i&&(n.vh=.5*Ce*f-(n.h-Ut.radius)/f),{rail:c,start:n.s,speed:s,duration:f,adjust:h-r*f,elapsed:0}}function Oa(n,t){let e=n.rail,i=n.grind;if(i.number>=Th)return null;let s=i.progress>=Ri,r=t?-t:s?e.dir:-e.dir,o=e.slot+(s?2:1);return i.next?.dir===r&&i.next.slot===o?i.next:Fa(n.course,e.gap,o,r)}function zf(n,t,e){let i=t.s-n.s,s=.5*(n.speed+vn),r=K(i/s,1.29,3.07),o=()=>{let a=Math.min(n.speed,1.19*i/r),l=i-.5*(a+vn)*r;return{rail:t,start:n.s,speed:a,duration:r,adjust:l,elapsed:0,hop:!0}};for(let a=0;a<3;a++){let l=o(),c=r;for(let h=1;h<32;h++){let u=h/32,f=(Vf(l,u)-n.rail.s)/n.rail.len;if(f>=1)break;let x=2*((Ai(n.rail,f).h-n.h-(Ut.radius-n.h)*u)/(u*(1-u))+1.35)/Ce;x>c*c&&(c=Math.sqrt(x))}if(c<=r+.001)break;r=Math.min(3.12,c)}return e&&(r+=.21),o()}function Hf(n){let t=n.rail,e=n.grind,i=n.course.slope(t.s)+Ut.radius-n.course.slope(n.s)-n.h,s=e.entrySpeed2+2*Ce*(i-.059*e.distance);return Math.sqrt(Math.max(0,s))*Math.cos(e.pitch)*Math.cos(e.yaw)}function Vf({duration:n,start:t,speed:e,adjust:i},s){return t+n*s*(e+.5*(vn-e)*s)+i*zt(s)}function Gf(n,t,e){let{duration:i,speed:s,adjust:r}=t;t.elapsed=Math.min(i,t.elapsed+e);let o=t.elapsed/i,a=(vn-s)*o;n.s=Vf(t,o),n.speed=s+a+6*o*(1-o)*r/i}var{radius:bn,arc:yo,flat:Wf,popLine:sg,maxAir:qf}=Ut,za=Math.PI*.5,dr=class{constructor(t){this.walls=t.walls,this.centers=t.centers,this.lane=Math.floor(this.centers.length/2),this.visited=new Set([this.lane]),this.transfers=this.doubles=0,this.armed=!1,this.railDistance=this.railPops=this.hops=this.longestLine=0,this.hits=0,this.q=0,this.angle=0,this.direction=0,this.speed=0,this.target=this.energy=4.25,this.pumped=!1,this.pop=0,this.height=this.peak=this.lastPeak=0,this.streak=this.moves=this.points=0,this.pumps=this.perfect=0,this.bestWalls=this.bestMoves=this.bestPoints=this.highest=0,this.done=!1,this.crouch=0,this.lastDirection=0,this.buffered=0}get offset(){return this.centers[this.lane]}get multi(){return this.centers.length>1}hasLane(t=1){let e=this.lane+t*this.direction;return!!this.direction&&e>=0&&e<this.centers.length}get ending(){return this.hits>=this.walls}get sweetSpot(){return this.q*this.direction>=sg}get endless(){return this.walls===1/0}addEnergy(t){this.target=K(this.target+t*(1-this.target/qf),2.2,qf)}steer(t,e){if(!(!e||this.ending)){if(t.rail){t.grind.side=e,t.grind.next=Oa(t,e);return}if(t.air){this.multi&&e===this.direction&&this.transfer(t);let i=t.air.transfer?this.direction:-this.direction;e===i&&t.remainingAir<.46&&(this.buffered=e);return}this.direction||(this.direction=e),e===this.direction&&!this.pumped&&(this.pumped=!0,this.pumps++,this.addEnergy(3.35),t.emit("pump",{side:e}))}}transferOption(t){let e=t.air;return!this.multi||!e||e.transfer?.rail||t.vh<0||!this.hasLane()?0:e.transfer?e.transfer.steps===1&&this.hasLane(2)&&e.skipReady&&t.remainingAir>=2.2?2:0:t.remainingAir>=.88?1:0}canCatch(t){let e=t.air;return!this.multi||this.ending||!this.hasLane()||t.rail?!1:e?e.transfer?.rail||e.transfer?.steps===2||t.vh<0||t.remainingAir<.88?!1:(t.x-this.offset)*this.direction<Ut.rim+2.2:!0}requestRail(t){if(!(!this.multi||this.ending)){if(this.autoRail=!1,t.rail){t.grind.pop=!0,t.grind.hop=!!t.grind.next;return}if(t.air?.approach&&t.remainingAir<.27&&(t.air.hopQueued=!0),!t.air){(!this.direction||this.hasLane())&&(this.armed=!this.armed);return}this.canCatch(t)&&this.transfer(t,!0)}}transfer(t,e=!1){let i=e&&this.hasLane()?1:this.transferOption(t);if(!i)return;let s=this.lane,r=s+i*this.direction,o=this.centers[r]-this.direction*Ut.rim,a=Math.abs(o-(this.offset+this.direction*Ut.rim));if(t.air.transfer={steps:i,from:s,to:r,target:o,distance:a},e){let l=Of(t,this.direction,this.lane);t.air.approach=l,t.air.transfer.rail=l.rail,t.emit("railAim",l.rail)}else t.emit("transfer",t.air.transfer)}flyAcross(t,e){let i=t.air.approach?.rail.x??t.air.transfer.target,s=t.remainingAir;if(s<=e||Math.abs(i-t.x)<1e-8){t.x=i,t.vx=0;return}let r=e/s,o=i-t.x,a=t.vx;if(a*s/o>3){let l=a*s/o,c=(1-r)**(l-1);t.x+=o*(1-(1-r)*c),t.vx*=c}else t.x+=o*zt(r)+a*e*(1-r)**2,t.vx=(1-r)*(6*r*o/s+a*(1-3*r))}popOff(t){let e=this.sweetSpot?2:1;e>this.pop&&(this.addEnergy((e===2?3.6:1.45)-(this.pop?1.45:0)),this.pop=e,e===2&&this.perfect++,t.emit("pipePop",{perfect:e===2})),t.taps.jump=0}onSnow(t,e,i,s){let r=+!!e.right-+!!e.left;this.steer(t,this.buffered||r),this.buffered=0;let o=this.multi&&(this.armed||e.grind||this.autoRail&&!r);if(!this.direction&&t.time>=(o?.21:.88)&&(this.direction=1),o&&this.hasLane()&&!this.pumped&&this.steer(t,this.direction),t.taps.jump&&!this.ending&&this.popOff(t),!this.direction)return;let a=this.direction;this.target=Math.max(2.2,this.target-t.brake*i*5),this.energy=Yt(this.energy,this.target,this.q*a<0?3.3:10,i);let l=Math.max(0,bn+this.energy-t.h),c=Math.sqrt(2*s*l),h=_i(this.q+a*c*i*.5),u=Math.sqrt(2*s*Math.max(0,bn+this.energy-h.h));this.speed=this.hits||this.q*a>Wf?u:Yt(this.speed,u,4.2,i);let f=this.ending&&t.flow;f&&(this.speed*=Math.sqrt(K(-this.q*a/Wf,0,1))),this.q=K(this.q+a*this.speed*i,-yo,yo),f&&this.q*a>=-.01?(this.q=this.speed=0,this.done=!0):!f&&this.ending&&this.q*a>=-1&&(this.q=-a,this.done=!0);let{x:d,h:m,angle:x}=_i(this.q);this.angle=x,t.x=this.offset+d,t.h=m,t.vx=a*this.speed*Math.cos(x),t.vh=a*this.speed*Math.sin(x),t.turn=Yt(t.turn,a*K(this.speed/34,.53,.95),9,i);let g=this.pop?.55:this.pumped?.34:.12;this.crouch=Yt(this.crouch,g*(1-.55*Math.abs(x)/za),12,i),!(this.q*a<yo||this.ending)&&(this.energy=this.target,t.vx=0,this.peak=this.height=0,t.h=bn,t.launch("pipe",Math.sqrt(2*s*this.energy),!!this.pop),t.air.wall=a,t.air.perfect=this.pop===2,t.air.pumped=this.pumped,o&&this.hasLane()?this.transfer(t,!0):this.multi&&r===a&&this.transfer(t),this.autoRail=!1,this.armed=!1)}catchRail(t){let e=t.air,i=e.approach.rail,s=Da(t);if(Ps(s)){t.wipeout(s),this.lane=i.gap+ +(i.dir<0),this.direction=-i.dir,this.q=i.dir*yo,this.lastPeak=this.peak,this.skidFrom=t.x,t.vx=0;return}e.cleanCatch=s==="perfect",e.cleanCatch&&t.stats.perfectLandings++;let r=t.grind=Xn();r.incoming=e,r.number=(e.entry?.rails||0)+1,r.progress=r.distance=0;let o=t.gradeAt(i.s);r.yaw=0,r.pitch=Math.atan(o),r.entrySpeed2=vn**2*(1+o*o),this.angle=0,t.rail=i,r.next=Oa(t,0),e.hopQueued&&r.next&&(r.pop=r.hop=!0),t.air=null,t.s=i.s,t.x=i.x,t.speed=vn,t.vx=t.vh=0,t.squat=.42,t.emit("rail",i),e.cleanCatch&&t.emit("perfectCatch")}slideToWall(t){let e=K(t.fall.age/.48,0,1),i=-this.direction;t.x=this.skidFrom+(this.offset+i*Ut.rim-this.skidFrom)*zt(e),this.angle=i*za*zt(e),e>=1&&(this.skidFrom=null,this.hits++,this.speed=0,this.energy=0)}onRail(t,e,i){let s=t.rail,r=t.grind,o=r.progress=K((t.s-s.s)/s.len,0,1),a=Ai(s,o),l=Ba(s,o),c=a.s-(r.s??s.s),h=t.course.slope(a.s+1)-t.course.slope(a.s);r.distance+=Math.hypot(a.x-t.x,a.h-t.h+c*h,c),r.s=a.s,t.x=a.x,t.h=a.h,r.yaw=-Math.atan(l.dx),r.pitch=Math.atan((l.dh+h)*Math.cos(r.yaw)),t.speed=Hf(t),t.vx=l.dx*t.speed,t.vh=l.dh*t.speed,this.height=Math.max(0,t.h-bn),this.crouch=Yt(this.crouch,o>=Ri?.4:.12,12,i),t.turn=Yt(t.turn,K(l.dx*1.3,-.8,.8),9,i);let u=+!!e.right-+!!e.left;u&&(r.side=u),r.next=Oa(t,r.side),e.front||t.taps.front?r.outFlip="front":(e.flip||t.taps.flip)&&(r.outFlip="flip"),ur(t,e,i),t.taps.jump&&(r.pop=!0,r.next&&(r.hopOnJump??e.grind)&&(r.hop=!0),t.taps.jump=0),(o>=1||r.pop&&o>=.15)&&this.kickOut(t)}kickOut(t){let e=t.grind,i=e.incoming,s=!!e.pop&&e.progress>=Ri,r=e.hop?zf(t,e.next,i.charged):null,o=r?.duration?.5*Ce*r.duration+(bn-t.h)/r.duration:10.6+(e.pop?1.35:0)+(s?2.4:0)+(i.charged?1.85:0)+K(t.vh*.18,-.85,1.65);t.launch("pipe",o,!0,{sweet:s,rail:i.transfer.rail,hop:!!r});let a=t.air;a.transfer=r?{...i.transfer,rail:r.rail}:i.transfer,r&&(a.approach=r),a.railYaw=e.yaw,a.wall=i.wall,a.pumped=i.pumped,a.perfect=i.perfect,a.queue=i.queue,fr(a,e);let l=a.entry,c=i.entry;l.rails=e.number,l.airTime=i.t+(c?.airTime||0),l.railTime=e.t+(c?.railTime||0),l.distance=e.distance+(c?.distance||0),l.railMoves=l.count+1+(c?.railMoves||0),l.sweet=s,l.gold=(c?.gold||0)+Number(s),l.parts=[...mo(i),i.transfer.rail.name,...l.parts],l.count+=i.combo;let h=410+e.distance*24+(s?620:0)+(e.number-1)*375;l.points+=ka(i)+i.t*62+h*(i.cleanCatch?1+.25:1),a.combo=l.count+1,t.countTricks(i),t.taps[e.outFlip||"flip"]=.32}inAir(t,e,i,s){let r=t.air,o=this.direction;r.transfer&&this.flyAcross(t,i),t.h+=t.vh*i-s*i*i*.5,t.vh-=s*i,this.height=Math.max(0,t.h-bn),this.peak=Math.max(this.peak,this.height),this.highest=Math.max(this.highest,this.peak),this.crouch=Yt(this.crouch,0,12,i);let a=t.remainingAir;r.transfer?.steps===1&&r.t>.08&&a>=2.65&&(r.skipReady=!0);let l=r.approach?0:r.transfer?-o:o,c=zt(K(Math.min(r.t,a)/.36,0,1)),h=r.entry?0:o;this.angle=(r.t<a?h:l)*za*(1-c),r.recoveryAngle&&(this.angle+=r.recoveryAngle*(1-zt(K((r.t-r.kickTime)/.36,0,1))));let u=r.transfer?.58+Math.min(.36,Math.abs(t.vx)/80):.75*K(t.vh/7,-1,1);if(t.turn=Yt(t.turn,o*u,11,i),Na(t,e,i),t.vh>0||t.h>bn)return;let f=Math.sqrt(Math.max(0,t.vh*t.vh+2*s*(t.h-bn)));if(t.h=bn,r.approach){this.catchRail(t);return}r.transfer&&(this.lane=r.transfer.to,this.q=l*yo,t.x=r.transfer.target,t.vx=0),this.angle=l*za,this.height=0,this.lastPeak=this.peak,this.hits++,t.land(),this.direction=-l,this.pumped=!1,this.pop=0,this.speed=t.crash?f*.34:f,this.energy=this.speed*this.speed/(2*s),t.vh=-this.speed}link(t,e,i,s){e.combo?(this.streak=this.lastDirection===-e.wall?this.streak+1:1,this.moves+=e.combo,this.bestMoves=Math.max(this.bestMoves,this.moves),this.bestWalls=Math.max(this.bestWalls,this.streak)):(this.streak=this.moves=this.points=0,t.chain=t.combo=0),this.lastDirection=e.transfer?-e.wall:e.wall;let r=0,o=!1;if(e.entry&&(this.railDistance+=e.entry.distance,this.railPops+=e.entry.gold,this.hops+=e.entry.rails-1,this.longestLine=Math.max(this.longestLine,e.entry.rails),t.stats.rails+=e.entry.rails),e.transfer){this.transfers++;let l=e.transfer.steps===2;l&&this.doubles++;let c=!this.visited.has(this.lane);this.visited.add(this.lane),o=c&&this.visited.size===this.centers.length,r=(l?2100:660)+(c?500:0)+(o?4500:0)}this.addEnergy(.55+(e.transfer?1.1:0)+(e.combo?1.45:0)+(i&&s?.85:0)+(e.boosted?.9:0));let a=Math.round(this.peak*10)/10;return{count:this.streak,moves:this.moves,above:a,transfer:e.transfer,complete:o,rail:e.entry,perfect:e.perfect,pumped:e.pumped,side:e.wall,scale:1+(e.pumped?.14:0)+(e.perfect?.16:0),bonus:Math.round(r+a*12+(e.perfect?340:e.pop?90:0)+(e.pumped?140:0)+(e.alley?330:0))}}step(t,e,i){this.done||(t.rail?this.onRail(t,e,i):t.air?this.inAir(t,e,i,Ce):this.onSnow(t,e,i,Ce))}};function Xf(){return{distance:0,moves:0,best:0,walls:0,transfers:0,hops:0,rails:0,armed:!1,next:null}}function Yf(n,t){let e=n.flow;t.combo?(e.moves+=t.combo,e.best=Math.max(e.best,e.moves)):e.moves=n.chain=n.combo=0,n.pipe&&(e.walls++,t.transfer&&e.transfers++,t.entry&&(e.rails+=t.entry.rails,e.hops+=t.entry.rails-1))}function rg(n,t){let e=n.course,i=n.pipe=new dr(e.city),s=Math.max(0,Math.abs(n.x)-Ut.flat);i.q=s?Math.sign(n.x)*(Ut.flat+Ut.radius*Math.asin(s/Ut.radius)):n.x,i.angle=Math.sign(n.x)*Math.asin(s/Ut.radius);let r=+!!t.right-+!!t.left;i.direction=r||(Math.abs(n.x)>4?-Math.sign(n.x):e.lap%2?1:-1),i.speed=Math.max(0,i.direction*n.vx),i.target=i.energy=K(8+n.speed*.22+(n.rush?2:0),11,19),i.autoRail=!0,i.armed=n.flow.armed,n.flow.armed=!1,n.bankLock=0}function $f(n){let{course:t,pipe:e,air:i,flow:s}=n,r=i?.transfer?.to??e.lane,o=i?n.remainingAir:0,a=t.city.speed+n.tuck*2.5-n.brake*4+(n.rush?2:0),l=n.s+a*o+(n.speed-a)*(1-Math.exp(-.24*o))/.24,c=s.next?.tail.s-l;if(s.next&&r===s.next.tail.lane&&c>=28&&c<=86)return;let h=Math.ceil((l+38)/zi)*zi,u={city:t.city,s:h,x:e.centers[r],lane:r};s.next=La(t.index,{lap:t.lap+1,tail:u})}function og(n){$f(n);let t=n.pipe,e=n.flow.next.tail,{x:i,s}=e;n.course=n.flow.next,n.flow.next=null,n.x-=i,n.s-=s,t.centers=t.centers.map(r=>r-i),n.first=0,n.collected=new Set,n.emit("rebase",e)}function Kf(n,t,e){let i=n.pipe;if(!i){n.s>=n.course.pipeStart&&!n.air&&!n.rail&&rg(n,t);return}if(!i.ending){i.hits===i.walls-1&&(n.air&&!n.air.approach?$f(n):n.flow.next=null);return}n.s>=n.course.pipeStart&&og(n),i.done&&(n.turn=Yt(n.turn,0,9,e),i.crouch=Yt(i.crouch,0,9,e),n.s>=0&&(n.pipe=null,n.emit("lap",n.course.lap)))}var xd=0,su=1,yd=2;var ru=1,_d=2,on=3,Rn=0,pi=1,de=2,In=0,Fs=1,Gs=2,ou=3,au=4,vd=5,es=100,bd=101,Md=102,Sd=103,wd=104,Td=200,Ed=201,Ad=202,Rd=203,ll=204,cl=205,Cd=206,Pd=207,Id=208,Ld=209,Dd=210,Ud=211,kd=212,Nd=213,Fd=214,Ll=0,Dl=1,Ul=2,Bs=3,kl=4,Nl=5,Fl=6,Bl=7,Ol=0,Bd=1,Od=2,Ln=0,zd=1,Hd=2,Vd=3,Gd=4,Wd=5,qd=6,Xd=7;var lu=300,Ws=301,qs=302,zl=303,Hl=304,Xo=306,is=1e3,ts=1001,hl=1002,Mi=1003,Yd=1004;var Yo=1005;var Zi=1006,Vl=1007;var us=1008;var ji=1009,cu=1010,hu=1011,Nr=1012,Gl=1013,fs=1014,Qi=1015,Fr=1016,Wl=1017,ql=1018,Br=1020,uu=35902,fu=35899,du=1021,pu=1022,Gi=1023,Pr=1026,Or=1027,Xl=1028,Yl=1029,mu=1030,$l=1031;var Kl=1033,$o=33776,Ko=33777,Zo=33778,Jo=33779,Zl=35840,Jl=35841,jl=35842,Ql=35843,tc=36196,ec=37492,ic=37496,nc=37808,sc=37809,rc=37810,oc=37811,ac=37812,lc=37813,cc=37814,hc=37815,uc=37816,fc=37817,dc=37818,pc=37819,mc=37820,gc=37821,xc=36492,yc=36494,_c=36495,vc=36283,bc=36284,Mc=36285,Sc=36286;var Eo=2300,ul=2301,ol=2302,Zh=2400,Jh=2401,jh=2402;var $d=3200,Kd=3201;var gu=0,Zd=1,Dn="",Xe="srgb",Os="srgb-linear",Ao="linear",fe="srgb";var Ns=7680;var Qh=519,Jd=512,jd=513,Qd=514,xu=515,tp=516,ep=517,ip=518,np=519,tu=35044,wc=35048;var yu="300 es",Ki=2e3,Ro=2001;var Cn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eh=Math.PI/180,fl=180/Math.PI;function jo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[n&255]+ai[n>>8&255]+ai[n>>16&255]+ai[n>>24&255]+"-"+ai[t&255]+ai[t>>8&255]+"-"+ai[t>>16&15|64]+ai[t>>24&255]+"-"+ai[e&63|128]+ai[e>>8&255]+"-"+ai[e>>16&255]+ai[e>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function te(n,t,e){return Math.max(t,Math.min(e,n))}function ag(n,t){return(n%t+t)%t}function Ah(n,t,e){return(1-e)*n+e*t}function _o(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function bi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),A=Math.atan2(M,p*_);g=Math.sin(g*A)/M,a=Math.sin(a*A)/M}let y=a*_;if(l=l*g+f*y,c=c*g+d*y,h=h*g+m*y,u=u*g+x*y,g===1-a){let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Rh.copy(this).projectOnVector(t),this.sub(Rh)}reflect(t){return this.sub(Rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(te(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rh=new k,Zf=new He,Ht=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],_=s[1],v=s[4],y=s[7],M=s[2],A=s[5],T=s[8];return r[0]=o*x+a*_+l*M,r[3]=o*g+a*v+l*A,r[6]=o*p+a*y+l*T,r[1]=c*x+h*_+u*M,r[4]=c*g+h*v+u*A,r[7]=c*p+h*y+u*T,r[2]=f*x+d*_+m*M,r[5]=f*g+d*v+m*A,r[8]=f*p+d*y+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ch.makeScale(t,e)),this}rotate(t){return this.premultiply(Ch.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ch.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ch=new Ht;function _u(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ir(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sp(){let n=Ir("canvas");return n.style.display="block",n}var Jf={};function Lr(n){n in Jf||(Jf[n]=!0,console.warn(n))}function rp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var jf=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qf=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lg(){let n={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=An(s.r),s.g=An(s.g),s.b=An(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=Cr(s.r),s.g=Cr(s.g),s.b=Cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?Ao:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Lr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Lr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Os]:{primaries:t,whitePoint:i,transfer:Ao,toXYZ:jf,fromXYZ:Qf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:fe,toXYZ:jf,fromXYZ:Qf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}var oe=lg();function An(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Cr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var mr,dl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{mr===void 0&&(mr=Ir("canvas")),mr.width=t.width,mr.height=t.height;let s=mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=mr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ir("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=An(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(An(e[i]/255)*255):e[i]=An(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cg=0,Dr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=jo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ph(s[o].image)):r.push(Ph(s[o]))}else r=Ph(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ph(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hg=0,Ih=new k,Ue=class n extends Cn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ts,s=ts,r=Zi,o=us,a=Gi,l=ji,c=n.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=jo(),this.name="",this.source=new Dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ih).x}get height(){return this.source.getSize(Ih).y}get depth(){return this.source.getSize(Ih).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case is:t.x=t.x-Math.floor(t.x);break;case ts:t.x=t.x<0?0:1;break;case hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case is:t.y=t.y-Math.floor(t.y);break;case ts:t.y=t.y<0?0:1;break;case hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ue.DEFAULT_IMAGE=null;Ue.DEFAULT_MAPPING=lu;Ue.DEFAULT_ANISOTROPY=1;var Pe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,y=(d+1)/2,M=(p+1)/2,A=(h+f)/4,T=(u+x)/4,C=(m+g)/4;return v>y&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=A/i,r=T/i):y>M?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=C/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=T/r,s=C/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(te(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends Cn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Ue(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Zi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Dr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends pl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Co=class extends Ue{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends Ue{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Mi,this.minFilter=Mi,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Xi):Xi.fromBufferAttribute(r,o),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ha.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ha.copy(i.boundingBox)),Ha.applyMatrix4(t.matrixWorld),this.union(Ha)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vo),Va.subVectors(this.max,vo),gr.subVectors(t.a,vo),xr.subVectors(t.b,vo),yr.subVectors(t.c,vo),Yn.subVectors(xr,gr),$n.subVectors(yr,xr),Ls.subVectors(gr,yr);let e=[0,-Yn.z,Yn.y,0,-$n.z,$n.y,0,-Ls.z,Ls.y,Yn.z,0,-Yn.x,$n.z,0,-$n.x,Ls.z,0,-Ls.x,-Yn.y,Yn.x,0,-$n.y,$n.x,0,-Ls.y,Ls.x,0];return!Lh(e,gr,xr,yr,Va)||(e=[1,0,0,0,1,0,0,0,1],!Lh(e,gr,xr,yr,Va))?!1:(Ga.crossVectors(Yn,$n),e=[Ga.x,Ga.y,Ga.z],Lh(e,gr,xr,yr,Va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mn=[new k,new k,new k,new k,new k,new k,new k,new k],Xi=new k,Ha=new Vi,gr=new k,xr=new k,yr=new k,Yn=new k,$n=new k,Ls=new k,vo=new k,Va=new k,Ga=new k,Ds=new k;function Lh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ds.fromArray(n,r);let a=s.x*Math.abs(Ds.x)+s.y*Math.abs(Ds.y)+s.z*Math.abs(Ds.z),l=t.dot(Ds),c=e.dot(Ds),h=i.dot(Ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ug=new Vi,bo=new k,Dh=new k,ns=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ug.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bo.subVectors(t,this.center);let e=bo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(bo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bo.copy(t.center).add(Dh)),this.expandByPoint(bo.copy(t.center).sub(Dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sn=new k,Uh=new k,Wa=new k,Kn=new k,kh=new k,qa=new k,Nh=new k,gl=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Sn.copy(this.origin).addScaledVector(this.direction,e),Sn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Uh.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(Uh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wa),a=Kn.dot(this.direction),l=-Kn.dot(Wa),c=Kn.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Uh).addScaledVector(Wa,f),d}intersectSphere(t,e){Sn.subVectors(t.center,this.origin);let i=Sn.dot(this.direction),s=Sn.dot(Sn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Sn)!==null}intersectTriangle(t,e,i,s,r){kh.subVectors(e,t),qa.subVectors(i,t),Nh.crossVectors(kh,qa);let o=this.direction.dot(Nh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Kn.subVectors(this.origin,t);let l=a*this.direction.dot(qa.crossVectors(Kn,qa));if(l<0)return null;let c=a*this.direction.dot(kh.cross(Kn));if(c<0||l+c>o)return null;let h=-a*Kn.dot(Nh);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},he=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/_r.setFromMatrixColumn(t,0).length(),r=1/_r.setFromMatrixColumn(t,1).length(),o=1/_r.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fg,t,dg)}lookAt(t,e,i){let s=this.elements;return Ci.subVectors(t,e),Ci.lengthSq()===0&&(Ci.z=1),Ci.normalize(),Zn.crossVectors(i,Ci),Zn.lengthSq()===0&&(Math.abs(i.z)===1?Ci.x+=1e-4:Ci.z+=1e-4,Ci.normalize(),Zn.crossVectors(i,Ci)),Zn.normalize(),Xa.crossVectors(Ci,Zn),s[0]=Zn.x,s[4]=Xa.x,s[8]=Ci.x,s[1]=Zn.y,s[5]=Xa.y,s[9]=Ci.y,s[2]=Zn.z,s[6]=Xa.z,s[10]=Ci.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],_=i[3],v=i[7],y=i[11],M=i[15],A=s[0],T=s[4],C=s[8],b=s[12],S=s[1],P=s[5],L=s[9],U=s[13],H=s[2],q=s[6],O=s[10],J=s[14],z=s[3],Q=s[7],et=s[11],ft=s[15];return r[0]=o*A+a*S+l*H+c*z,r[4]=o*T+a*P+l*q+c*Q,r[8]=o*C+a*L+l*O+c*et,r[12]=o*b+a*U+l*J+c*ft,r[1]=h*A+u*S+f*H+d*z,r[5]=h*T+u*P+f*q+d*Q,r[9]=h*C+u*L+f*O+d*et,r[13]=h*b+u*U+f*J+d*ft,r[2]=m*A+x*S+g*H+p*z,r[6]=m*T+x*P+g*q+p*Q,r[10]=m*C+x*L+g*O+p*et,r[14]=m*b+x*U+g*J+p*ft,r[3]=_*A+v*S+y*H+M*z,r[7]=_*T+v*P+y*q+M*Q,r[11]=_*C+v*L+y*O+M*et,r[15]=_*b+v*U+y*J+M*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],_=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,v=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,y=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,M=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,A=e*_+i*v+s*y+r*M;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return t[0]=_*T,t[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*p-i*f*p)*T,t[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*T,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*T,t[4]=v*T,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*T,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*T,t[8]=y*T,t[9]=(m*u*r-h*x*r-m*i*d+e*x*d+h*i*p-e*u*p)*T,t[10]=(o*x*r-m*a*r+m*i*c-e*x*c-o*i*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*T,t[12]=M*T,t[13]=(h*x*s-m*u*s+m*i*f-e*x*f-h*i*g+e*u*g)*T,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*g-e*a*g)*T,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,_=l*c,v=l*h,y=l*u,M=i.x,A=i.y,T=i.z;return s[0]=(1-(x+p))*M,s[1]=(d+y)*M,s[2]=(m-v)*M,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(f+p))*A,s[6]=(g+_)*A,s[7]=0,s[8]=(m+v)*T,s[9]=(g-_)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=_r.set(s[0],s[1],s[2]).length(),o=_r.set(s[4],s[5],s[6]).length(),a=_r.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yi.copy(this);let c=1/r,h=1/o,u=1/a;return Yi.elements[0]*=c,Yi.elements[1]*=c,Yi.elements[2]*=c,Yi.elements[4]*=h,Yi.elements[5]*=h,Yi.elements[6]*=h,Yi.elements[8]*=u,Yi.elements[9]*=u,Yi.elements[10]*=u,e.setFromRotationMatrix(Yi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Ki,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Ki)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ro)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Ki,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Ki)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ro)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},_r=new k,Yi=new he,fg=new k(0,0,0),dg=new k(1,1,1),Zn=new k,Xa=new k,Ci=new k,td=new he,ed=new He,Ii=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(te(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return td.makeRotationFromQuaternion(t),this.setFromRotationMatrix(td,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ed.setFromEuler(this),this.setFromQuaternion(ed,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ii.DEFAULT_ORDER="XYZ";var Po=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pg=0,id=new k,vr=new He,wn=new he,Ya=new k,Mo=new k,mg=new k,gg=new He,nd=new k(1,0,0),sd=new k(0,1,0),rd=new k(0,0,1),od={type:"added"},xg={type:"removed"},br={type:"childadded",child:null},Fh={type:"childremoved",child:null},Ye=class n extends Cn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new Ii,i=new He,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Ht}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(nd,t)}rotateY(t){return this.rotateOnAxis(sd,t)}rotateZ(t){return this.rotateOnAxis(rd,t)}translateOnAxis(t,e){return id.copy(t).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nd,t)}translateY(t){return this.translateOnAxis(sd,t)}translateZ(t){return this.translateOnAxis(rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ya.copy(t):Ya.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(Mo,Ya,this.up):wn.lookAt(Ya,Mo,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),vr.setFromRotationMatrix(wn),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(od),br.child=t,this.dispatchEvent(br),br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xg),Fh.child=t,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(od),br.child=t,this.dispatchEvent(br),br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,mg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,gg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ye.DEFAULT_UP=new k(0,1,0);Ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $i=new k,Tn=new k,Bh=new k,En=new k,Mr=new k,Sr=new k,ad=new k,Oh=new k,zh=new k,Hh=new k,Vh=new Pe,Gh=new Pe,Wh=new Pe,Qn=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),$i.subVectors(t,e),s.cross($i);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){$i.subVectors(s,e),Tn.subVectors(i,e),Bh.subVectors(t,e);let o=$i.dot($i),a=$i.dot(Tn),l=$i.dot(Bh),c=Tn.dot(Tn),h=Tn.dot(Bh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,En.x),l.addScaledVector(o,En.y),l.addScaledVector(a,En.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Vh.setScalar(0),Gh.setScalar(0),Wh.setScalar(0),Vh.fromBufferAttribute(t,e),Gh.fromBufferAttribute(t,i),Wh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Vh,r.x),o.addScaledVector(Gh,r.y),o.addScaledVector(Wh,r.z),o}static isFrontFacing(t,e,i,s){return $i.subVectors(i,e),Tn.subVectors(t,e),$i.cross(Tn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $i.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),$i.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Mr.subVectors(s,i),Sr.subVectors(r,i),Oh.subVectors(t,i);let l=Mr.dot(Oh),c=Sr.dot(Oh);if(l<=0&&c<=0)return e.copy(i);zh.subVectors(t,s);let h=Mr.dot(zh),u=Sr.dot(zh);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(Mr,o);Hh.subVectors(t,r);let d=Mr.dot(Hh),m=Sr.dot(Hh);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Sr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return ad.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(ad,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(Mr,o).addScaledVector(Sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},$a={h:0,s:0,l:0};function qh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=i,oe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=oe.workingColorSpace){if(t=ag(t,1),e=te(e,0,1),i=te(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=qh(o,r,t+1/3),this.g=qh(o,r,t),this.b=qh(o,r,t-1/3)}return oe.colorSpaceToWorking(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=op[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}copyLinearToSRGB(t){return this.r=Cr(t.r),this.g=Cr(t.g),this.b=Cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return oe.workingToColorSpace(li.copy(this),t),Math.round(te(li.r*255,0,255))*65536+Math.round(te(li.g*255,0,255))*256+Math.round(te(li.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.workingToColorSpace(li.copy(this),e);let i=li.r,s=li.g,r=li.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.workingToColorSpace(li.copy(this),e),t.r=li.r,t.g=li.g,t.b=li.b,t}getStyle(t=Xe){oe.workingToColorSpace(li.copy(this),t);let e=li.r,i=li.g,s=li.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL($a);let i=Ah(Jn.h,$a.h,e),s=Ah(Jn.s,$a.s,e),r=Ah(Jn.l,$a.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},li=new qt;qt.NAMES=op;var yg=0,ss=class extends Cn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=jo(),this.name="",this.type="Material",this.blending=Fs,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Fs&&(i.blending=this.blending),this.side!==Rn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ll&&(i.blendSrc=this.blendSrc),this.blendDst!==cl&&(i.blendDst=this.blendDst),this.blendEquation!==es&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ye=class extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ze=new k,Ka=new Jt,_g=0,ni=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=tu,this.updateRanges=[],this.gpuType=Qi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ka.fromBufferAttribute(this,e),Ka.applyMatrix3(t),this.setXY(e,Ka.x,Ka.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=_o(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=bi(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_o(e,this.array)),e}setX(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_o(e,this.array)),e}setY(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_o(e,this.array)),e}setZ(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_o(e,this.array)),e}setW(t,e){return this.normalized&&(e=bi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=bi(e,this.array),i=bi(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=bi(e,this.array),i=bi(i,this.array),s=bi(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=bi(e,this.array),i=bi(i,this.array),s=bi(s,this.array),r=bi(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tu&&(t.usage=this.usage),t}};var Io=class extends ni{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Lo=class extends ni{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var si=class extends ni{constructor(t,e,i){super(new Float32Array(t),e,i)}},vg=0,Hi=new he,Xh=new Ye,wr=new k,Pi=new Vi,So=new Vi,je=new k,Si=class n extends Cn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_u(t)?Lo:Io)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hi.makeRotationFromQuaternion(t),this.applyMatrix4(Hi),this}rotateX(t){return Hi.makeRotationX(t),this.applyMatrix4(Hi),this}rotateY(t){return Hi.makeRotationY(t),this.applyMatrix4(Hi),this}rotateZ(t){return Hi.makeRotationZ(t),this.applyMatrix4(Hi),this}translate(t,e,i){return Hi.makeTranslation(t,e,i),this.applyMatrix4(Hi),this}scale(t,e,i){return Hi.makeScale(t,e,i),this.applyMatrix4(Hi),this}lookAt(t){return Xh.lookAt(t),Xh.updateMatrix(),this.applyMatrix4(Xh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new si(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(je.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(je),je.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(je)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Pi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];So.setFromBufferAttribute(a),this.morphTargetsRelative?(je.addVectors(Pi.min,So.min),Pi.expandByPoint(je),je.addVectors(Pi.max,So.max),Pi.expandByPoint(je)):(Pi.expandByPoint(So.min),Pi.expandByPoint(So.max))}Pi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(je));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)je.fromBufferAttribute(a,c),l&&(wr.fromBufferAttribute(t,c),je.add(wr)),s=Math.max(s,i.distanceToSquared(je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ni(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<i.count;C++)a[C]=new k,l[C]=new k;let c=new k,h=new k,u=new k,f=new Jt,d=new Jt,m=new Jt,x=new k,g=new k;function p(C,b,S){c.fromBufferAttribute(i,C),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,b),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(P),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),a[C].add(x),a[b].add(x),a[S].add(x),l[C].add(g),l[b].add(g),l[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let C=0,b=_.length;C<b;++C){let S=_[C],P=S.start,L=S.count;for(let U=P,H=P+L;U<H;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let v=new k,y=new k,M=new k,A=new k;function T(C){M.fromBufferAttribute(s,C),A.copy(M);let b=a[C];v.copy(b),v.sub(M.multiplyScalar(M.dot(b))).normalize(),y.crossVectors(A,b);let P=y.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,P)}for(let C=0,b=_.length;C<b;++C){let S=_[C],P=S.start,L=S.count;for(let U=P,H=P+L;U<H;U+=3)T(t.getX(U+0)),T(t.getX(U+1)),T(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ni(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)je.fromBufferAttribute(t,e),je.normalize(),t.setXYZ(e,je.x,je.y,je.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new ni(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ld=new he,Us=new gl,Za=new ns,cd=new k,Ja=new k,ja=new k,Qa=new k,Yh=new k,tl=new k,hd=new k,el=new k,Ie=class extends Ye{constructor(t=new Si,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){tl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Yh.fromBufferAttribute(u,t),o?tl.addScaledVector(Yh,h):tl.addScaledVector(Yh.sub(e),h))}e.add(tl)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(Za.containsPoint(Us.origin)===!1&&(Us.intersectSphere(Za,cd)===null||Us.origin.distanceToSquared(cd)>(t.far-t.near)**2))&&(ld.copy(r).invert(),Us.copy(t.ray).applyMatrix4(ld),!(i.boundingBox!==null&&Us.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,M=v;y<M;y+=3){let A=a.getX(y),T=a.getX(y+1),C=a.getX(y+2);s=il(this,p,t,i,c,h,u,A,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=il(this,o,t,i,c,h,u,_,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),v=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=_,M=v;y<M;y+=3){let A=y,T=y+1,C=y+2;s=il(this,p,t,i,c,h,u,A,T,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let _=g,v=g+1,y=g+2;s=il(this,o,t,i,c,h,u,_,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function bg(n,t,e,i,s,r,o,a){let l;if(t.side===pi?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Rn,a),l===null)return null;el.copy(a),el.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(el);return c<e.near||c>e.far?null:{distance:c,point:el.clone(),object:n}}function il(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ja),n.getVertexPosition(l,ja),n.getVertexPosition(c,Qa);let h=bg(n,t,e,i,Ja,ja,Qa,hd);if(h){let u=new k;Qn.getBarycoord(hd,Ja,ja,Qa,u),s&&(h.uv=Qn.getInterpolatedAttribute(s,a,l,c,u,new Jt)),r&&(h.uv1=Qn.getInterpolatedAttribute(r,a,l,c,u,new Jt)),o&&(h.normal=Qn.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};Qn.getNormal(Ja,ja,Qa,f.normal),h.face=f,h.barycoord=u}return h}var rs=class n extends Si{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new si(c,3)),this.setAttribute("normal",new si(h,3)),this.setAttribute("uv",new si(u,2));function m(x,g,p,_,v,y,M,A,T,C,b){let S=y/T,P=M/C,L=y/2,U=M/2,H=A/2,q=T+1,O=C+1,J=0,z=0,Q=new k;for(let et=0;et<O;et++){let ft=et*P-U;for(let yt=0;yt<q;yt++){let Xt=yt*S-L;Q[x]=Xt*_,Q[g]=ft*v,Q[p]=H,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[p]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(yt/T),u.push(1-et/C),J+=1}}for(let et=0;et<C;et++)for(let ft=0;ft<T;ft++){let yt=f+ft+q*et,Xt=f+ft+q*(et+1),Kt=f+(ft+1)+q*(et+1),Ft=f+(ft+1)+q*et;l.push(yt,Xt,Ft),l.push(Xt,Kt,Ft),z+=6}a.addGroup(d,z,b),d+=z,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ci(n){let t={};for(let e=0;e<n.length;e++){let i=Xs(n[e]);for(let s in i)t[s]=i[s]}return t}function Mg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function vu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var ap={clone:Xs,merge:ci},Sg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ji=class extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sg,this.fragmentShader=wg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=Mg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Do=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},jn=new k,ud=new Jt,fd=new Jt,Qe=class extends Do{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Eh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fl*2*Math.atan(Math.tan(Eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(jn.x,jn.y).multiplyScalar(-t/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-t/jn.z)}getViewSize(t,e){return this.getViewBounds(t,ud,fd),e.subVectors(fd,ud)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Eh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Tr=-90,Er=1,xl=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(Tr,Er,t,e);s.layers=this.layers,this.add(s);let r=new Qe(Tr,Er,t,e);r.layers=this.layers,this.add(r);let o=new Qe(Tr,Er,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Tr,Er,t,e);a.layers=this.layers,this.add(a);let l=new Qe(Tr,Er,t,e);l.layers=this.layers,this.add(l);let c=new Qe(Tr,Er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ro)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Uo=class extends Ue{constructor(t=[],e=Ws,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yl=class extends rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Uo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rs(5,5,5),r=new Ji({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pi,blending:In});r.uniforms.tEquirect.value=e;let o=new Ie(s,r),a=e.minFilter;return e.minFilter===us&&(e.minFilter=Zi),new xl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ti=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tg={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Tg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ti;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var zs=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hs=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var _l=class extends Ue{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Mi,h=Mi,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ko=class extends ni{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ar=new he,dd=new he,nl=[],pd=new Vi,Eg=new he,wo=new Ie,To=new ns,os=class extends Ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ko(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Eg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ar),pd.copy(t.boundingBox).applyMatrix4(Ar),this.boundingBox.union(pd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ar),To.copy(t.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(To)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(i),t.ray.intersectsSphere(To)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ar),dd.multiplyMatrices(i,Ar),wo.matrixWorld=dd,wo.raycast(t,nl);for(let o=0,a=nl.length;o<a;o++){let l=nl[o];l.instanceId=r,l.object=this,e.push(l)}nl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ko(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new _l(new Float32Array(s*this.count),s,this.count,Xl,Qi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$h=new k,Ag=new k,Rg=new Ht,sn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$h.subVectors(i,e).cross(Ag.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta($h),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Rg.getNormalMatrix(t),s=this.coplanarPoint($h).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ks=new ns,Cg=new Jt(.5,.5),sl=new k,as=class{constructor(t=new sn,e=new sn,i=new sn,s=new sn,r=new sn,o=new sn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ki,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],v=r[13],y=r[14],M=r[15];if(s[0].setComponents(c-o,d-h,p-m,M-_).normalize(),s[1].setComponents(c+o,d+h,p+m,M+_).normalize(),s[2].setComponents(c+a,d+u,p+x,M+v).normalize(),s[3].setComponents(c-a,d-u,p-x,M-v).normalize(),i)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,d-f,p-g,M-y).normalize();else if(s[4].setComponents(c-l,d-f,p-g,M-y).normalize(),e===Ki)s[5].setComponents(c+l,d+f,p+g,M+y).normalize();else if(e===Ro)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=Cg.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(sl.x=s.normal.x>0?t.max.x:t.min.x,sl.y=s.normal.y>0?t.max.y:t.min.y,sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var No=class extends Ue{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fo=class extends Ue{constructor(t,e,i=fs,s,r,o,a=Mi,l=Mi,c,h=Pr,u=1){if(h!==Pr&&h!==Or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Bo=class extends Ue{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Oo=class n extends Si{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new k,h=new Jt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new si(o,3)),this.setAttribute("normal",new si(a,3)),this.setAttribute("uv",new si(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Pn=class n extends Si{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*f-o;for(let v=0;v<c;v++){let y=v*u-r;m.push(y,-_,0),x.push(0,0,1),g.push(v/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let v=_+c*p,y=_+c*(p+1),M=_+1+c*(p+1),A=_+1+c*p;d.push(v,y,A),d.push(y,M,A)}this.setIndex(d),this.setAttribute("position",new si(m,3)),this.setAttribute("normal",new si(x,3)),this.setAttribute("uv",new si(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var zo=class extends ss{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gu,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=Ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vl=class extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rl(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Pg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Vs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ml=class extends Vs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jh:r=t,a=2*e-i;break;case jh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jh:o=t,l=2*i-e;break;case jh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,_=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,v=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+_*o[c+M]+v*o[l+M]+y*o[u+M];return r}},Sl=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},wl=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Li=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rl(e,this.TimeBufferType),this.values=rl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:rl(t.times,Array),values:rl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ml(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Eo:e=this.InterpolantFactoryMethodDiscrete;break;case ul:e=this.InterpolantFactoryMethodLinear;break;case ol:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Eo;case this.InterpolantFactoryMethodLinear:return ul;case this.InterpolantFactoryMethodSmooth:return ol}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Pg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ol,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=ul;var ls=class extends Li{constructor(t,e,i){super(t,e,i)}};ls.prototype.ValueTypeName="bool";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Eo;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};Tl.prototype.ValueTypeName="color";var El=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};El.prototype.ValueTypeName="number";var Al=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)He.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ho=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}};Ho.prototype.ValueTypeName="quaternion";Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Li{constructor(t,e,i){super(t,e,i)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=Eo;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};Rl.prototype.ValueTypeName="vector";var al={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Cl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},lp=new Cl,kr=class{constructor(t){this.manager=t!==void 0?t:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};kr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=new WeakMap,Pl=class extends kr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=al.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Rr.get(o);u===void 0&&(u=[],Rr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Ir("img");function l(){h(),e&&e(this);let u=Rr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Rr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),al.remove(`image:${t}`);let f=Rr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Rr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),al.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Vo=class extends kr{constructor(t){super(t)}load(t,e,i,s){let r=new Ue,o=new Pl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},Go=class extends Ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Wo=class extends Go{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Kh=new he,md=new k,gd=new k,eu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=ji,this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;md.setFromMatrixPosition(t.matrixWorld),e.position.copy(md),gd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gd),e.updateMatrixWorld(),Kh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var qo=class extends Do{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},iu=class extends eu{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends Go{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new iu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Il=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var bu="\\[\\]\\.:\\/",Ig=new RegExp("["+bu+"]","g"),Mu="[^"+bu+"]",Lg="[^"+bu.replace("\\.","")+"]",Dg=/((?:WC+[\/:])*)/.source.replace("WC",Mu),Ug=/(WCOD+)?/.source.replace("WCOD",Lg),kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),Ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),Fg=new RegExp("^"+Dg+Ug+kg+Ng+"$"),Bg=["material","materials","bones","map"],nu=class{constructor(t,e,i){let s=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ig,"")}static parseTrackName(t){let e=Fg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Bg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=nu;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zv=new Float32Array(1);function Su(n,t,e,i){let s=Og(i);switch(e){case du:return n*t;case Xl:return n*t/s.components*s.byteLength;case Yl:return n*t/s.components*s.byteLength;case mu:return n*t*2/s.components*s.byteLength;case $l:return n*t*2/s.components*s.byteLength;case pu:return n*t*3/s.components*s.byteLength;case Gi:return n*t*4/s.components*s.byteLength;case Kl:return n*t*4/s.components*s.byteLength;case $o:case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zo:case Jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jl:case Ql:return Math.max(n,16)*Math.max(t,8)/4;case Zl:case jl:return Math.max(n,8)*Math.max(t,8)/2;case tc:case ec:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case xc:case yc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16;case vc:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Mc:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Og(n){switch(n){case ji:case cu:return{byteLength:1,components:1};case Nr:case hu:case Fr:return{byteLength:2,components:1};case Wl:case ql:return{byteLength:2,components:4};case fs:case Gl:case Qi:return{byteLength:4,components:1};case uu:case fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Lp(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Hg(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Vg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gg=`#ifdef USE_ALPHAHASH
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
#endif`,Wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$g=`#ifdef USE_AOMAP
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
#endif`,Kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zg=`#ifdef USE_BATCHING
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
#endif`,Jg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,t0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,e0=`#ifdef USE_IRIDESCENCE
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
#endif`,i0=`#ifdef USE_BUMPMAP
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,u0=`#define PI 3.141592653589793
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
} // validated`,f0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,d0=`vec3 transformedNormal = objectNormal;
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
#endif`,p0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y0="gl_FragColor = linearToOutputTexel( gl_FragColor );",_0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w0=`#ifdef USE_ENVMAP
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
#endif`,T0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,C0=`#ifdef USE_GRADIENTMAP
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
}`,P0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D0=`uniform bool receiveShadow;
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
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,k0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O0=`PhysicalMaterial material;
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
#endif`,z0=`struct PhysicalMaterial {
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
}`,H0=`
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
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
#endif`,G0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,W0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J0=`#if defined( USE_POINTS_UV )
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
#endif`,j0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ex=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ix=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nx=`#ifdef USE_MORPHTARGETS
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
#endif`,sx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ox=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hx=`#ifdef USE_NORMALMAP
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
#endif`,ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,px=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_x=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ex=`float getShadowMask() {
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
}`,Ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Cx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Px=`#ifdef USE_SKINNING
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
#endif`,Ix=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ux=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vx=`uniform sampler2D t2D;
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yx=`#include <common>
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
}`,$x=`#if DEPTH_PACKING == 3200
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
}`,Kx=`#define DISTANCE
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
}`,Zx=`#define DISTANCE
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`uniform float scale;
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,i1=`uniform vec3 diffuse;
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
}`,n1=`#define LAMBERT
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
}`,s1=`#define LAMBERT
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
}`,r1=`#define MATCAP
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
}`,o1=`#define MATCAP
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
}`,a1=`#define NORMAL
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
}`,l1=`#define NORMAL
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
}`,c1=`#define PHONG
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
}`,h1=`#define PHONG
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
}`,u1=`#define STANDARD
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
}`,f1=`#define STANDARD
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
}`,d1=`#define TOON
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
}`,p1=`#define TOON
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
}`,m1=`uniform float size;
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
}`,g1=`uniform vec3 diffuse;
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
}`,x1=`#include <common>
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
}`,y1=`uniform vec3 color;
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
}`,_1=`uniform float rotation;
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
}`,v1=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Vg,alphahash_pars_fragment:Gg,alphamap_fragment:Wg,alphamap_pars_fragment:qg,alphatest_fragment:Xg,alphatest_pars_fragment:Yg,aomap_fragment:$g,aomap_pars_fragment:Kg,batching_pars_vertex:Zg,batching_vertex:Jg,begin_vertex:jg,beginnormal_vertex:Qg,bsdfs:t0,iridescence_fragment:e0,bumpmap_pars_fragment:i0,clipping_planes_fragment:n0,clipping_planes_pars_fragment:s0,clipping_planes_pars_vertex:r0,clipping_planes_vertex:o0,color_fragment:a0,color_pars_fragment:l0,color_pars_vertex:c0,color_vertex:h0,common:u0,cube_uv_reflection_fragment:f0,defaultnormal_vertex:d0,displacementmap_pars_vertex:p0,displacementmap_vertex:m0,emissivemap_fragment:g0,emissivemap_pars_fragment:x0,colorspace_fragment:y0,colorspace_pars_fragment:_0,envmap_fragment:v0,envmap_common_pars_fragment:b0,envmap_pars_fragment:M0,envmap_pars_vertex:S0,envmap_physical_pars_fragment:U0,envmap_vertex:w0,fog_vertex:T0,fog_pars_vertex:E0,fog_fragment:A0,fog_pars_fragment:R0,gradientmap_pars_fragment:C0,lightmap_pars_fragment:P0,lights_lambert_fragment:I0,lights_lambert_pars_fragment:L0,lights_pars_begin:D0,lights_toon_fragment:k0,lights_toon_pars_fragment:N0,lights_phong_fragment:F0,lights_phong_pars_fragment:B0,lights_physical_fragment:O0,lights_physical_pars_fragment:z0,lights_fragment_begin:H0,lights_fragment_maps:V0,lights_fragment_end:G0,logdepthbuf_fragment:W0,logdepthbuf_pars_fragment:q0,logdepthbuf_pars_vertex:X0,logdepthbuf_vertex:Y0,map_fragment:$0,map_pars_fragment:K0,map_particle_fragment:Z0,map_particle_pars_fragment:J0,metalnessmap_fragment:j0,metalnessmap_pars_fragment:Q0,morphinstance_vertex:tx,morphcolor_vertex:ex,morphnormal_vertex:ix,morphtarget_pars_vertex:nx,morphtarget_vertex:sx,normal_fragment_begin:rx,normal_fragment_maps:ox,normal_pars_fragment:ax,normal_pars_vertex:lx,normal_vertex:cx,normalmap_pars_fragment:hx,clearcoat_normal_fragment_begin:ux,clearcoat_normal_fragment_maps:fx,clearcoat_pars_fragment:dx,iridescence_pars_fragment:px,opaque_fragment:mx,packing:gx,premultiplied_alpha_fragment:xx,project_vertex:yx,dithering_fragment:_x,dithering_pars_fragment:vx,roughnessmap_fragment:bx,roughnessmap_pars_fragment:Mx,shadowmap_pars_fragment:Sx,shadowmap_pars_vertex:wx,shadowmap_vertex:Tx,shadowmask_pars_fragment:Ex,skinbase_vertex:Ax,skinning_pars_vertex:Rx,skinning_vertex:Cx,skinnormal_vertex:Px,specularmap_fragment:Ix,specularmap_pars_fragment:Lx,tonemapping_fragment:Dx,tonemapping_pars_fragment:Ux,transmission_fragment:kx,transmission_pars_fragment:Nx,uv_pars_fragment:Fx,uv_pars_vertex:Bx,uv_vertex:Ox,worldpos_vertex:zx,background_vert:Hx,background_frag:Vx,backgroundCube_vert:Gx,backgroundCube_frag:Wx,cube_vert:qx,cube_frag:Xx,depth_vert:Yx,depth_frag:$x,distanceRGBA_vert:Kx,distanceRGBA_frag:Zx,equirect_vert:Jx,equirect_frag:jx,linedashed_vert:Qx,linedashed_frag:t1,meshbasic_vert:e1,meshbasic_frag:i1,meshlambert_vert:n1,meshlambert_frag:s1,meshmatcap_vert:r1,meshmatcap_frag:o1,meshnormal_vert:a1,meshnormal_frag:l1,meshphong_vert:c1,meshphong_frag:h1,meshphysical_vert:u1,meshphysical_frag:f1,meshtoon_vert:d1,meshtoon_frag:p1,points_vert:m1,points_frag:g1,shadow_vert:x1,shadow_frag:y1,sprite_vert:_1,sprite_frag:v1},dt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},an={basic:{uniforms:ci([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:ci([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new qt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:ci([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:ci([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:ci([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new qt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:ci([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:ci([dt.points,dt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:ci([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:ci([dt.common,dt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:ci([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:ci([dt.sprite,dt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:ci([dt.common,dt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:ci([dt.lights,dt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};an.physical={uniforms:ci([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Tc={r:0,b:0,g:0},Ys=new Ii,b1=new he;function M1(n,t,e,i,s,r,o){let a=new qt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,M=m(v);M===null?p(a,l):M&&M.isColor&&(p(M,1),y=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,y){let M=m(y);M&&(M.isCubeTexture||M.mapping===Xo)?(h===void 0&&(h=new Ie(new rs(1,1,1),new Ji({name:"BackgroundCubeMaterial",uniforms:Xs(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ys.copy(y.backgroundRotation),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(b1.makeRotationFromEuler(Ys)),h.material.toneMapped=oe.getTransfer(M.colorSpace)!==fe,(u!==M||f!==M.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ie(new Pn(2,2),new Ji({name:"BackgroundMaterial",uniforms:Xs(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=oe.getTransfer(M.colorSpace)!==fe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(Tc,vu(n)),i.buffers.color.setClear(Tc.r,Tc.g,Tc.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:x,addToRenderList:g,dispose:_}}function S1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,P,L,U,H){let q=!1,O=u(U,L,P);r!==O&&(r=O,c(r.object)),q=d(S,U,L,H),q&&m(S,U,L,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(S,P,L,U),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,P,L){let U=L.wireframe===!0,H=i[S.id];H===void 0&&(H={},i[S.id]=H);let q=H[P.id];q===void 0&&(q={},H[P.id]=q);let O=q[U];return O===void 0&&(O=f(l()),q[U]=O),O}function f(S){let P=[],L=[],U=[];for(let H=0;H<e;H++)P[H]=0,L[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:U,object:S,attributes:{},index:null}}function d(S,P,L,U){let H=r.attributes,q=P.attributes,O=0,J=L.getAttributes();for(let z in J)if(J[z].location>=0){let et=H[z],ft=q[z];if(ft===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(ft=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(ft=S.instanceColor)),et===void 0||et.attribute!==ft||ft&&et.data!==ft.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function m(S,P,L,U){let H={},q=P.attributes,O=0,J=L.getAttributes();for(let z in J)if(J[z].location>=0){let et=q[z];et===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(et=S.instanceColor));let ft={};ft.attribute=et,et&&et.data&&(ft.data=et.data),H[z]=ft,O++}r.attributes=H,r.attributesNum=O,r.index=U}function x(){let S=r.newAttributes;for(let P=0,L=S.length;P<L;P++)S[P]=0}function g(S){p(S,0)}function p(S,P){let L=r.newAttributes,U=r.enabledAttributes,H=r.attributeDivisors;L[S]=1,U[S]===0&&(n.enableVertexAttribArray(S),U[S]=1),H[S]!==P&&(n.vertexAttribDivisor(S,P),H[S]=P)}function _(){let S=r.newAttributes,P=r.enabledAttributes;for(let L=0,U=P.length;L<U;L++)P[L]!==S[L]&&(n.disableVertexAttribArray(L),P[L]=0)}function v(S,P,L,U,H,q,O){O===!0?n.vertexAttribIPointer(S,P,L,H,q):n.vertexAttribPointer(S,P,L,U,H,q)}function y(S,P,L,U){x();let H=U.attributes,q=L.getAttributes(),O=P.defaultAttributeValues;for(let J in q){let z=q[J];if(z.location>=0){let Q=H[J];if(Q===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),Q!==void 0){let et=Q.normalized,ft=Q.itemSize,yt=t.get(Q);if(yt===void 0)continue;let Xt=yt.buffer,Kt=yt.type,Ft=yt.bytesPerElement,Y=Kt===n.INT||Kt===n.UNSIGNED_INT||Q.gpuType===Gl;if(Q.isInterleavedBufferAttribute){let X=Q.data,nt=X.stride,Et=Q.offset;if(X.isInstancedInterleavedBuffer){for(let gt=0;gt<z.locationSize;gt++)p(z.location+gt,X.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let gt=0;gt<z.locationSize;gt++)g(z.location+gt);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let gt=0;gt<z.locationSize;gt++)v(z.location+gt,ft/z.locationSize,Kt,et,nt*Ft,(Et+ft/z.locationSize*gt)*Ft,Y)}else{if(Q.isInstancedBufferAttribute){for(let X=0;X<z.locationSize;X++)p(z.location+X,Q.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let X=0;X<z.locationSize;X++)g(z.location+X);n.bindBuffer(n.ARRAY_BUFFER,Xt);for(let X=0;X<z.locationSize;X++)v(z.location+X,ft/z.locationSize,Kt,et,ft*Ft,ft/z.locationSize*X*Ft,Y)}}else if(O!==void 0){let et=O[J];if(et!==void 0)switch(et.length){case 2:n.vertexAttrib2fv(z.location,et);break;case 3:n.vertexAttrib3fv(z.location,et);break;case 4:n.vertexAttrib4fv(z.location,et);break;default:n.vertexAttrib1fv(z.location,et)}}}}_()}function M(){C();for(let S in i){let P=i[S];for(let L in P){let U=P[L];for(let H in U)h(U[H].object),delete U[H];delete P[L]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let P=i[S.id];for(let L in P){let U=P[L];for(let H in U)h(U[H].object),delete U[H];delete P[L]}delete i[S.id]}function T(S){for(let P in i){let L=i[P];if(L[S.id]===void 0)continue;let U=L[S.id];for(let H in U)h(U[H].object),delete U[H];delete L[S.id]}}function C(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:M,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function w1(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function T1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Gi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let C=T===Fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==ji&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Qi&&!C)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:M,maxSamples:A}}function E1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new sn,a=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,v=_*4,y=p.clippingState||null;l.value=y,y=h(m,f,v,d);for(let M=0;M!==v;++M)y[M]=e[M];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=d;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function A1(n){let t=new WeakMap;function e(o,a){return a===zl?o.mapping=Ws:a===Hl&&(o.mapping=qs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===zl||a===Hl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new yl(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Hr=4,cp=[.125,.215,.35,.446,.526,.582],Zs=20,wu=new qo,hp=new qt,Tu=null,Eu=0,Au=0,Ru=!1,Ks=(1+Math.sqrt(5))/2,zr=1/Ks,up=[new k(-Ks,zr,0),new k(Ks,zr,0),new k(-zr,0,Ks),new k(zr,0,Ks),new k(0,Ks,-zr),new k(0,Ks,zr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],R1=new k,Rc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=R1}=r;Tu=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Tu,Eu,Au),this._renderer.xr.enabled=Ru,t.scissorTest=!1,Ec(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ws||t.mapping===qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Tu=this._renderer.getRenderTarget(),Eu=this._renderer.getActiveCubeFace(),Au=this._renderer.getActiveMipmapLevel(),Ru=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:Fr,format:Gi,colorSpace:Os,depthBuffer:!1},s=fp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C1(r)),this._blurMaterial=P1(r,t,e)}return s}_compileMaterial(t){let e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,wu)}_sceneToCubeUV(t,e,i,s,r){let l=new Qe(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(hp),u.toneMapping=Ln,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new ye({name:"PMREM.Background",side:pi,depthWrite:!1,depthTest:!1}),g=new Ie(new rs,x),p=!1,_=t.background;_?_.isColor&&(x.color.copy(_),t.background=null,p=!0):(x.color.copy(hp),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let M=this._cubeSize;Ec(s,y*M,v>2?M:0,M,M),u.setRenderTarget(s),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=_}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ws||t.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dp());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ec(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,wu)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=up[(s-r-1)%up.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ie(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Zs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Zs;g>Zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zs}`);let p=[],_=0;for(let T=0;T<Zs;++T){let C=T/x,b=Math.exp(-C*C/2);p.push(b),T===0?_+=b:T<g&&(_+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:v}=this;f.dTheta.value=m,f.mipInt.value=v-i;let y=this._sizeLods[s],M=3*y*(s>v-Hr?s-v+Hr:0),A=4*(this._cubeSize-y);Ec(e,M,A,3*y,2*y),l.setRenderTarget(e),l.render(u,wu)}};function C1(n){let t=[],e=[],i=[],s=n,r=n-Hr+1+cp.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Hr?l=cp[o-n+Hr-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,_=new Float32Array(x*m*d),v=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let A=0;A<d;A++){let T=A%3*2/3-1,C=A>2?0:-1,b=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];_.set(b,x*m*A),v.set(f,g*m*A);let S=[A,A,A,A,A,A];y.set(S,p*m*A)}let M=new Si;M.setAttribute("position",new ni(_,x)),M.setAttribute("uv",new ni(v,g)),M.setAttribute("faceIndex",new ni(y,p)),t.push(M),s>Hr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function fp(n,t,e){let i=new rn(n,t,e);return i.texture.mapping=Xo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ec(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function P1(n,t,e){let i=new Float32Array(Zs),s=new k(0,1,0);return new Ji({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function dp(){return new Ji({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bu(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function pp(){return new Ji({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function Bu(){return`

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
	`}function I1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===zl||l===Hl,h=l===Ws||l===qs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Rc(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Rc(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function L1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Lr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function D1(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let _=d.array;x=d.version;for(let v=0,y=_.length;v<y;v+=3){let M=_[v+0],A=_[v+1],T=_[v+2];f.push(M,A,A,T,T,M)}}else if(m!==void 0){let _=m.array;x=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){let M=v+0,A=v+1,T=v+2;f.push(M,A,A,T,T,M)}}else return;let g=new(_u(f)?Lo:Io)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function U1(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),e.update(d,i,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*x[_];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function k1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function N1(n,t,e){let i=new WeakMap,s=new Pe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let b=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;d===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*M*4*u),T=new Co(A,y,M,u);T.type=Qi,T.needsUpdate=!0;let C=v*4;for(let S=0;S<u;S++){let P=g[S],L=p[S],U=_[S],H=y*M*4*S;for(let q=0;q<P.count;q++){let O=q*C;d===!0&&(s.fromBufferAttribute(P,q),A[H+O+0]=s.x,A[H+O+1]=s.y,A[H+O+2]=s.z,A[H+O+3]=0),m===!0&&(s.fromBufferAttribute(L,q),A[H+O+4]=s.x,A[H+O+5]=s.y,A[H+O+6]=s.z,A[H+O+7]=0),x===!0&&(s.fromBufferAttribute(U,q),A[H+O+8]=s.x,A[H+O+9]=s.y,A[H+O+10]=s.z,A[H+O+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new Jt(y,M)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function F1(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Dp=new Ue,mp=new Fo(1,1),Up=new Co,kp=new ml,Np=new Uo,gp=[],xp=[],yp=new Float32Array(16),_p=new Float32Array(9),vp=new Float32Array(4);function Gr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=gp[s];if(r===void 0&&(r=new Float32Array(s),gp[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function $e(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Pc(n,t){let e=xp[t];e===void 0&&(e=new Int32Array(t),xp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function B1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function O1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if($e(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function H1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function V1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,i))return;vp.set(i),n.uniformMatrix2fv(this.addr,!1,vp),Ke(e,i)}}function G1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,i))return;_p.set(i),n.uniformMatrix3fv(this.addr,!1,_p),Ke(e,i)}}function W1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if($e(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if($e(e,i))return;yp.set(i),n.uniformMatrix4fv(this.addr,!1,yp),Ke(e,i)}}function q1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function X1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function Y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function $1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function K1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if($e(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function J1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if($e(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function j1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if($e(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function Q1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(mp.compareFunction=xu,r=mp):r=Dp,e.setTexture2D(t||r,s)}function ty(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||kp,s)}function ey(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Np,s)}function iy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Up,s)}function ny(n){switch(n){case 5126:return B1;case 35664:return O1;case 35665:return z1;case 35666:return H1;case 35674:return V1;case 35675:return G1;case 35676:return W1;case 5124:case 35670:return q1;case 35667:case 35671:return X1;case 35668:case 35672:return Y1;case 35669:case 35673:return $1;case 5125:return K1;case 36294:return Z1;case 36295:return J1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return iy}}function sy(n,t){n.uniform1fv(this.addr,t)}function ry(n,t){let e=Gr(t,this.size,2);n.uniform2fv(this.addr,e)}function oy(n,t){let e=Gr(t,this.size,3);n.uniform3fv(this.addr,e)}function ay(n,t){let e=Gr(t,this.size,4);n.uniform4fv(this.addr,e)}function ly(n,t){let e=Gr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function cy(n,t){let e=Gr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function hy(n,t){let e=Gr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function uy(n,t){n.uniform1iv(this.addr,t)}function fy(n,t){n.uniform2iv(this.addr,t)}function dy(n,t){n.uniform3iv(this.addr,t)}function py(n,t){n.uniform4iv(this.addr,t)}function my(n,t){n.uniform1uiv(this.addr,t)}function gy(n,t){n.uniform2uiv(this.addr,t)}function xy(n,t){n.uniform3uiv(this.addr,t)}function yy(n,t){n.uniform4uiv(this.addr,t)}function _y(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Dp,r[o])}function vy(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||kp,r[o])}function by(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Np,r[o])}function My(n,t,e){let i=this.cache,s=t.length,r=Pc(e,s);$e(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Up,r[o])}function Sy(n){switch(n){case 5126:return sy;case 35664:return ry;case 35665:return oy;case 35666:return ay;case 35674:return ly;case 35675:return cy;case 35676:return hy;case 5124:case 35670:return uy;case 35667:case 35671:return fy;case 35668:case 35672:return dy;case 35669:case 35673:return py;case 5125:return my;case 36294:return gy;case 36295:return xy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return vy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return My}}var Pu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ny(e.type)}},Iu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sy(e.type)}},Lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function bp(n,t){n.seq.push(t),n.map[t.id]=t}function wy(n,t,e){let i=n.name,s=i.length;for(Cu.lastIndex=0;;){let r=Cu.exec(i),o=Cu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){bp(e,c===void 0?new Pu(a,n,t):new Iu(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Lu(a),bp(e,u)),e=u}}}var Vr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);wy(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Mp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Ty=37297,Ey=0;function Ay(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Sp=new Ht;function Ry(n){oe._getMatrix(Sp,oe.workingColorSpace,n);let t=`mat3( ${Sp.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(n)){case Ao:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function wp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Ay(n.getShaderSource(t),a)}else return r}function Cy(n,t){let e=Ry(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Py(n,t){let e;switch(t){case zd:e="Linear";break;case Hd:e="Reinhard";break;case Vd:e="Cineon";break;case Gd:e="ACESFilmic";break;case qd:e="AgX";break;case Xd:e="Neutral";break;case Wd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ac=new k;function Iy(){oe.getLuminanceCoefficients(Ac);let n=Ac.x.toFixed(4),t=Ac.y.toFixed(4),e=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ly(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function Dy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Uy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Qo(n){return n!==""}function Tp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ep(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(n){return n.replace(ky,Fy)}var Ny=new Map;function Fy(n,t){let e=$t[t];if(e===void 0){let i=Ny.get(t);if(i!==void 0)e=$t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Du(e)}var By=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ap(n){return n.replace(By,Oy)}function Oy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function zy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ru?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===_d?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===on&&(t="SHADOWMAP_TYPE_VSM"),t}function Hy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ws:case qs:t="ENVMAP_TYPE_CUBE";break;case Xo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vy(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===qs&&(t="ENVMAP_MODE_REFRACTION"),t}function Gy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ol:t="ENVMAP_BLENDING_MULTIPLY";break;case Bd:t="ENVMAP_BLENDING_MIX";break;case Od:t="ENVMAP_BLENDING_ADD";break}return t}function Wy(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function qy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=zy(e),c=Hy(e),h=Vy(e),u=Gy(e),f=Wy(e),d=Ly(e),m=Dy(r),x=s.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qo).join(`
`),p.length>0&&(p+=`
`)):(g=[Rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),p=[Rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?$t.tonemapping_pars_fragment:"",e.toneMapping!==Ln?Py("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Cy("linearToOutputTexel",e.outputColorSpace),Iy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qo).join(`
`)),o=Du(o),o=Tp(o,e),o=Ep(o,e),a=Du(a),a=Tp(a,e),a=Ep(a,e),o=Ap(o),a=Ap(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+g+o,y=_+p+a,M=Mp(s,s.VERTEX_SHADER,v),A=Mp(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(P){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(M)||"",H=s.getShaderInfoLog(A)||"",q=L.trim(),O=U.trim(),J=H.trim(),z=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,A);else{let et=wp(s,M,"vertex"),ft=wp(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+q+`
`+et+`
`+ft)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(O===""||J==="")&&(Q=!1);Q&&(P.diagnostics={runnable:z,programLog:q,vertexShader:{log:O,prefix:g},fragmentShader:{log:J,prefix:p}})}s.deleteShader(M),s.deleteShader(A),C=new Vr(s,x),b=Uy(s,x)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,Ty)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ey++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=A,this}var Xy=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ku(t),e.set(t,i)),i}},ku=class{constructor(t){this.id=Xy++,this.code=t,this.usedTimes=0}};function Yy(n,t,e,i,s,r,o){let a=new Po,l=new Uu,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,S,P,L,U){let H=L.fog,q=U.geometry,O=b.isMeshStandardMaterial?L.environment:null,J=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),z=J&&J.mapping===Xo?J.image.height:null,Q=m[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let et=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ft=et!==void 0?et.length:0,yt=0;q.morphAttributes.position!==void 0&&(yt=1),q.morphAttributes.normal!==void 0&&(yt=2),q.morphAttributes.color!==void 0&&(yt=3);let Xt,Kt,Ft,Y;if(Q){let ce=an[Q];Xt=ce.vertexShader,Kt=ce.fragmentShader}else Xt=b.vertexShader,Kt=b.fragmentShader,l.update(b),Ft=l.getVertexShaderID(b),Y=l.getFragmentShaderID(b);let X=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),Et=U.isInstancedMesh===!0,gt=U.isBatchedMesh===!0,Bt=!!b.map,ve=!!b.matcap,I=!!J,se=!!b.aoMap,kt=!!b.lightMap,It=!!b.bumpMap,St=!!b.normalMap,le=!!b.displacementMap,vt=!!b.emissiveMap,Vt=!!b.metalnessMap,pe=!!b.roughnessMap,re=b.anisotropy>0,R=b.clearcoat>0,w=b.dispersion>0,B=b.iridescence>0,$=b.sheen>0,Z=b.transmission>0,V=re&&!!b.anisotropyMap,xt=R&&!!b.clearcoatMap,tt=R&&!!b.clearcoatNormalMap,ht=R&&!!b.clearcoatRoughnessMap,_t=B&&!!b.iridescenceMap,it=B&&!!b.iridescenceThicknessMap,lt=$&&!!b.sheenColorMap,bt=$&&!!b.sheenRoughnessMap,mt=!!b.specularMap,ct=!!b.specularColorMap,Gt=!!b.specularIntensityMap,D=Z&&!!b.transmissionMap,at=Z&&!!b.thicknessMap,ut=!!b.gradientMap,Tt=!!b.alphaMap,st=b.alphaTest>0,j=!!b.alphaHash,Ct=!!b.extensions,Wt=Ln;b.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Wt=n.toneMapping);let be={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:Xt,fragmentShader:Kt,defines:b.defines,customVertexShaderID:Ft,customFragmentShaderID:Y,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:gt,batchingColor:gt&&U._colorsTexture!==null,instancing:Et,instancingColor:Et&&U.instanceColor!==null,instancingMorph:Et&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:X===null?n.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Os,alphaToCoverage:!!b.alphaToCoverage,map:Bt,matcap:ve,envMap:I,envMapMode:I&&J.mapping,envMapCubeUVHeight:z,aoMap:se,lightMap:kt,bumpMap:It,normalMap:St,displacementMap:f&&le,emissiveMap:vt,normalMapObjectSpace:St&&b.normalMapType===Zd,normalMapTangentSpace:St&&b.normalMapType===gu,metalnessMap:Vt,roughnessMap:pe,anisotropy:re,anisotropyMap:V,clearcoat:R,clearcoatMap:xt,clearcoatNormalMap:tt,clearcoatRoughnessMap:ht,dispersion:w,iridescence:B,iridescenceMap:_t,iridescenceThicknessMap:it,sheen:$,sheenColorMap:lt,sheenRoughnessMap:bt,specularMap:mt,specularColorMap:ct,specularIntensityMap:Gt,transmission:Z,transmissionMap:D,thicknessMap:at,gradientMap:ut,opaque:b.transparent===!1&&b.blending===Fs&&b.alphaToCoverage===!1,alphaMap:Tt,alphaTest:st,alphaHash:j,combine:b.combine,mapUv:Bt&&x(b.map.channel),aoMapUv:se&&x(b.aoMap.channel),lightMapUv:kt&&x(b.lightMap.channel),bumpMapUv:It&&x(b.bumpMap.channel),normalMapUv:St&&x(b.normalMap.channel),displacementMapUv:le&&x(b.displacementMap.channel),emissiveMapUv:vt&&x(b.emissiveMap.channel),metalnessMapUv:Vt&&x(b.metalnessMap.channel),roughnessMapUv:pe&&x(b.roughnessMap.channel),anisotropyMapUv:V&&x(b.anisotropyMap.channel),clearcoatMapUv:xt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:tt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:bt&&x(b.sheenRoughnessMap.channel),specularMapUv:mt&&x(b.specularMap.channel),specularColorMapUv:ct&&x(b.specularColorMap.channel),specularIntensityMapUv:Gt&&x(b.specularIntensityMap.channel),transmissionMapUv:D&&x(b.transmissionMap.channel),thicknessMapUv:at&&x(b.thicknessMap.channel),alphaMapUv:Tt&&x(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(St||re),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(Bt||Tt),fog:!!H,useFog:b.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:U.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:yt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Bt&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===fe,decodeVideoTextureEmissive:vt&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===fe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===de,flipSided:b.side===pi,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ct&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&b.extensions.multiDraw===!0||gt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let P in b.defines)S.push(P),S.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(S,b),v(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function _(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function v(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let S=m[b.type],P;if(S){let L=an[S];P=ap.clone(L.uniforms)}else P=b.uniforms;return P}function M(b,S){let P;for(let L=0,U=h.length;L<U;L++){let H=h[L];if(H.cacheKey===S){P=H,++P.usedTimes;break}}return P===void 0&&(P=new qy(n,S,b,r),h.push(P)),P}function A(b){if(--b.usedTimes===0){let S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function T(b){l.remove(b)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:C}}function $y(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ky(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Cp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Pp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,m,x,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Ky),i.length>1&&i.sort(f||Cp),s.length>1&&s.sort(f||Cp)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Zy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Pp,n.set(i,[o])):s>=r.length?(o=new Pp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Jy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new qt};break;case"SpotLight":e={position:new k,direction:new k,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function jy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Qy=0;function t_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function e_(n){let t=new Jy,e=jy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new he,o=new he;function a(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,_=0,v=0,y=0,M=0,A=0,T=0;c.sort(t_);for(let b=0,S=c.length;b<S;b++){let P=c[b],L=P.color,U=P.intensity,H=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=L.r*U,u+=L.g*U,f+=L.b*U;else if(P.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(P.sh.coefficients[O],U);T++}else if(P.isDirectionalLight){let O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let J=P.shadow,z=e.get(P);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=q,i.directionalShadowMatrix[d]=P.shadow.matrix,_++}i.directional[d]=O,d++}else if(P.isSpotLight){let O=t.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(L).multiplyScalar(U),O.distance=H,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,i.spot[x]=O;let J=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,J.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[x]=J.matrix,P.castShadow){let z=e.get(P);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=q,y++}x++}else if(P.isRectAreaLight){let O=t.get(P);O.color.copy(L).multiplyScalar(U),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=O,g++}else if(P.isPointLight){let O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let J=P.shadow,z=e.get(P);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,z.shadowCameraNear=J.camera.near,z.shadowCameraFar=J.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=q,i.pointShadowMatrix[m]=P.shadow.matrix,v++}i.point[m]=O,m++}else if(P.isHemisphereLight){let O=t.get(P);O.skyColor.copy(P.color).multiplyScalar(U),O.groundColor.copy(P.groundColor).multiplyScalar(U),i.hemi[p]=O,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,C.directionalLength=d,C.pointLength=m,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=T,i.version=Qy++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,_=c.length;p<_;p++){let v=c[p];if(v.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Ip(n){let t=new e_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function i_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ip(n),t.set(s,[a])):r>=o.length?(a=new Ip(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s_=`uniform sampler2D shadow_pass;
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
}`;function r_(n,t,e){let i=new as,s=new Jt,r=new Jt,o=new Pe,a=new vl({depthPacking:Kd}),l=new bl,c={},h=e.maxTextureSize,u={[Rn]:pi,[pi]:Rn,[de]:de},f=new Ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:n_,fragmentShader:s_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Si;m.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ie(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ru;let p=this.type;this.render=function(A,T,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let b=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),L=n.state;L.setBlending(In),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=p!==on&&this.type===on,H=p===on&&this.type!==on;for(let q=0,O=A.length;q<O;q++){let J=A[q],z=J.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();if(s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y)),z.map===null||U===!0||H===!0){let ft=this.type!==on?{minFilter:Mi,magFilter:Mi}:{};z.map!==null&&z.map.dispose(),z.map=new rn(s.x,s.y,ft),z.map.texture.name=J.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let et=z.getViewportCount();for(let ft=0;ft<et;ft++){let yt=z.getViewport(ft);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),L.viewport(o),z.updateMatrices(J,ft),i=z.getFrustum(),y(T,C,z.camera,J,this.type)}z.isPointLightShadow!==!0&&this.type===on&&_(z,C),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,S,P)};function _(A,T){let C=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new rn(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,C,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,C,d,x,null)}function v(A,T,C,b){let S=null,P=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)S=P;else if(S=C.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let L=S.uuid,U=T.uuid,H=c[L];H===void 0&&(H={},c[L]=H);let q=H[U];q===void 0&&(q=S.clone(),H[U]=q,T.addEventListener("dispose",M)),S=q}if(S.visible=T.visible,S.wireframe=T.wireframe,b===on?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let L=n.properties.get(S);L.light=C}return S}function y(A,T,C,b,S){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===on)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let U=t.update(A),H=A.material;if(Array.isArray(H)){let q=U.groups;for(let O=0,J=q.length;O<J;O++){let z=q[O],Q=H[z.materialIndex];if(Q&&Q.visible){let et=v(A,Q,b,S);A.onBeforeShadow(n,A,T,C,U,et,z),n.renderBufferDirect(C,null,U,et,A,z),A.onAfterShadow(n,A,T,C,U,et,z)}}}else if(H.visible){let q=v(A,H,b,S);A.onBeforeShadow(n,A,T,C,U,q,null),n.renderBufferDirect(C,null,U,q,A,null),A.onAfterShadow(n,A,T,C,U,q,null)}}let L=A.children;for(let U=0,H=L.length;U<H;U++)y(L[U],T,C,b,S)}function M(A){A.target.removeEventListener("dispose",M);for(let C in c){let b=c[C],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var o_={[Ll]:Dl,[Ul]:Fl,[kl]:Bl,[Bs]:Nl,[Dl]:Ll,[Fl]:Ul,[Bl]:kl,[Nl]:Bs};function a_(n,t){function e(){let D=!1,at=new Pe,ut=null,Tt=new Pe(0,0,0,0);return{setMask:function(st){ut!==st&&!D&&(n.colorMask(st,st,st,st),ut=st)},setLocked:function(st){D=st},setClear:function(st,j,Ct,Wt,be){be===!0&&(st*=Wt,j*=Wt,Ct*=Wt),at.set(st,j,Ct,Wt),Tt.equals(at)===!1&&(n.clearColor(st,j,Ct,Wt),Tt.copy(at))},reset:function(){D=!1,ut=null,Tt.set(-1,0,0,0)}}}function i(){let D=!1,at=!1,ut=null,Tt=null,st=null;return{setReversed:function(j){if(at!==j){let Ct=t.get("EXT_clip_control");j?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),at=j;let Wt=st;st=null,this.setClear(Wt)}},getReversed:function(){return at},setTest:function(j){j?X(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(j){ut!==j&&!D&&(n.depthMask(j),ut=j)},setFunc:function(j){if(at&&(j=o_[j]),Tt!==j){switch(j){case Ll:n.depthFunc(n.NEVER);break;case Dl:n.depthFunc(n.ALWAYS);break;case Ul:n.depthFunc(n.LESS);break;case Bs:n.depthFunc(n.LEQUAL);break;case kl:n.depthFunc(n.EQUAL);break;case Nl:n.depthFunc(n.GEQUAL);break;case Fl:n.depthFunc(n.GREATER);break;case Bl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Tt=j}},setLocked:function(j){D=j},setClear:function(j){st!==j&&(at&&(j=1-j),n.clearDepth(j),st=j)},reset:function(){D=!1,ut=null,Tt=null,st=null,at=!1}}}function s(){let D=!1,at=null,ut=null,Tt=null,st=null,j=null,Ct=null,Wt=null,be=null;return{setTest:function(ce){D||(ce?X(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(ce){at!==ce&&!D&&(n.stencilMask(ce),at=ce)},setFunc:function(ce,xn,en){(ut!==ce||Tt!==xn||st!==en)&&(n.stencilFunc(ce,xn,en),ut=ce,Tt=xn,st=en)},setOp:function(ce,xn,en){(j!==ce||Ct!==xn||Wt!==en)&&(n.stencilOp(ce,xn,en),j=ce,Ct=xn,Wt=en)},setLocked:function(ce){D=ce},setClear:function(ce){be!==ce&&(n.clearStencil(ce),be=ce)},reset:function(){D=!1,at=null,ut=null,Tt=null,st=null,j=null,Ct=null,Wt=null,be=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,M=null,A=null,T=new qt(0,0,0),C=0,b=!1,S=null,P=null,L=null,U=null,H=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,J=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=J>=1):z.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=J>=2);let Q=null,et={},ft=n.getParameter(n.SCISSOR_BOX),yt=n.getParameter(n.VIEWPORT),Xt=new Pe().fromArray(ft),Kt=new Pe().fromArray(yt);function Ft(D,at,ut,Tt){let st=new Uint8Array(4),j=n.createTexture();n.bindTexture(D,j),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ct=0;Ct<ut;Ct++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,Tt,0,n.RGBA,n.UNSIGNED_BYTE,st):n.texImage2D(at+Ct,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,st);return j}let Y={};Y[n.TEXTURE_2D]=Ft(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=Ft(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=Ft(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=Ft(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),X(n.DEPTH_TEST),o.setFunc(Bs),It(!1),St(su),X(n.CULL_FACE),se(In);function X(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function nt(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function Et(D,at){return u[D]!==at?(n.bindFramebuffer(D,at),u[D]=at,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=at),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=at),!0):!1}function gt(D,at){let ut=d,Tt=!1;if(D){ut=f.get(at),ut===void 0&&(ut=[],f.set(at,ut));let st=D.textures;if(ut.length!==st.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let j=0,Ct=st.length;j<Ct;j++)ut[j]=n.COLOR_ATTACHMENT0+j;ut.length=st.length,Tt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,Tt=!0);Tt&&n.drawBuffers(ut)}function Bt(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let ve={[es]:n.FUNC_ADD,[bd]:n.FUNC_SUBTRACT,[Md]:n.FUNC_REVERSE_SUBTRACT};ve[Sd]=n.MIN,ve[wd]=n.MAX;let I={[Td]:n.ZERO,[Ed]:n.ONE,[Ad]:n.SRC_COLOR,[ll]:n.SRC_ALPHA,[Dd]:n.SRC_ALPHA_SATURATE,[Id]:n.DST_COLOR,[Cd]:n.DST_ALPHA,[Rd]:n.ONE_MINUS_SRC_COLOR,[cl]:n.ONE_MINUS_SRC_ALPHA,[Ld]:n.ONE_MINUS_DST_COLOR,[Pd]:n.ONE_MINUS_DST_ALPHA,[Ud]:n.CONSTANT_COLOR,[kd]:n.ONE_MINUS_CONSTANT_COLOR,[Nd]:n.CONSTANT_ALPHA,[Fd]:n.ONE_MINUS_CONSTANT_ALPHA};function se(D,at,ut,Tt,st,j,Ct,Wt,be,ce){if(D===In){x===!0&&(nt(n.BLEND),x=!1);return}if(x===!1&&(X(n.BLEND),x=!0),D!==vd){if(D!==g||ce!==b){if((p!==es||y!==es)&&(n.blendEquation(n.FUNC_ADD),p=es,y=es),ce)switch(D){case Fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gs:n.blendFunc(n.ONE,n.ONE);break;case ou:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case au:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ou:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,v=null,M=null,A=null,T.set(0,0,0),C=0,g=D,b=ce}return}st=st||at,j=j||ut,Ct=Ct||Tt,(at!==p||st!==y)&&(n.blendEquationSeparate(ve[at],ve[st]),p=at,y=st),(ut!==_||Tt!==v||j!==M||Ct!==A)&&(n.blendFuncSeparate(I[ut],I[Tt],I[j],I[Ct]),_=ut,v=Tt,M=j,A=Ct),(Wt.equals(T)===!1||be!==C)&&(n.blendColor(Wt.r,Wt.g,Wt.b,be),T.copy(Wt),C=be),g=D,b=!1}function kt(D,at){D.side===de?nt(n.CULL_FACE):X(n.CULL_FACE);let ut=D.side===pi;at&&(ut=!ut),It(ut),D.blending===Fs&&D.transparent===!1?se(In):se(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Tt=D.stencilWrite;a.setTest(Tt),Tt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),vt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(D){S!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),S=D)}function St(D){D!==xd?(X(n.CULL_FACE),D!==P&&(D===su?n.cullFace(n.BACK):D===yd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),P=D}function le(D){D!==L&&(O&&n.lineWidth(D),L=D)}function vt(D,at,ut){D?(X(n.POLYGON_OFFSET_FILL),(U!==at||H!==ut)&&(n.polygonOffset(at,ut),U=at,H=ut)):nt(n.POLYGON_OFFSET_FILL)}function Vt(D){D?X(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function pe(D){D===void 0&&(D=n.TEXTURE0+q-1),Q!==D&&(n.activeTexture(D),Q=D)}function re(D,at,ut){ut===void 0&&(Q===null?ut=n.TEXTURE0+q-1:ut=Q);let Tt=et[ut];Tt===void 0&&(Tt={type:void 0,texture:void 0},et[ut]=Tt),(Tt.type!==D||Tt.texture!==at)&&(Q!==ut&&(n.activeTexture(ut),Q=ut),n.bindTexture(D,at||Y[D]),Tt.type=D,Tt.texture=at)}function R(){let D=et[Q];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function lt(D){Xt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Xt.copy(D))}function bt(D){Kt.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Kt.copy(D))}function mt(D,at){let ut=c.get(at);ut===void 0&&(ut=new WeakMap,c.set(at,ut));let Tt=ut.get(D);Tt===void 0&&(Tt=n.getUniformBlockIndex(at,D.name),ut.set(D,Tt))}function ct(D,at){let Tt=c.get(at).get(D);l.get(at)!==Tt&&(n.uniformBlockBinding(at,Tt,D.__bindingPointIndex),l.set(at,Tt))}function Gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,et={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,_=null,v=null,y=null,M=null,A=null,T=new qt(0,0,0),C=0,b=!1,S=null,P=null,L=null,U=null,H=null,Xt.set(0,0,n.canvas.width,n.canvas.height),Kt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:X,disable:nt,bindFramebuffer:Et,drawBuffers:gt,useProgram:Bt,setBlending:se,setMaterial:kt,setFlipSided:It,setCullFace:St,setLineWidth:le,setPolygonOffset:vt,setScissorTest:Vt,activeTexture:pe,bindTexture:re,unbindTexture:R,compressedTexImage2D:w,compressedTexImage3D:B,texImage2D:_t,texImage3D:it,updateUBOMapping:mt,uniformBlockBinding:ct,texStorage2D:tt,texStorage3D:ht,texSubImage2D:$,texSubImage3D:Z,compressedTexSubImage2D:V,compressedTexSubImage3D:xt,scissor:lt,viewport:bt,reset:Gt}}function l_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return d?new OffscreenCanvas(R,w):Ir("canvas")}function x(R,w,B){let $=1,Z=re(R);if((Z.width>B||Z.height>B)&&($=B/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let V=Math.floor($*Z.width),xt=Math.floor($*Z.height);u===void 0&&(u=m(V,xt));let tt=w?m(V,xt):u;return tt.width=V,tt.height=xt,tt.getContext("2d").drawImage(R,0,0,V,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+V+"x"+xt+")."),tt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(R,w,B,$,Z=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let V=w;if(w===n.RED&&(B===n.FLOAT&&(V=n.R32F),B===n.HALF_FLOAT&&(V=n.R16F),B===n.UNSIGNED_BYTE&&(V=n.R8)),w===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(V=n.R8UI),B===n.UNSIGNED_SHORT&&(V=n.R16UI),B===n.UNSIGNED_INT&&(V=n.R32UI),B===n.BYTE&&(V=n.R8I),B===n.SHORT&&(V=n.R16I),B===n.INT&&(V=n.R32I)),w===n.RG&&(B===n.FLOAT&&(V=n.RG32F),B===n.HALF_FLOAT&&(V=n.RG16F),B===n.UNSIGNED_BYTE&&(V=n.RG8)),w===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(V=n.RG8UI),B===n.UNSIGNED_SHORT&&(V=n.RG16UI),B===n.UNSIGNED_INT&&(V=n.RG32UI),B===n.BYTE&&(V=n.RG8I),B===n.SHORT&&(V=n.RG16I),B===n.INT&&(V=n.RG32I)),w===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(V=n.RGB8UI),B===n.UNSIGNED_SHORT&&(V=n.RGB16UI),B===n.UNSIGNED_INT&&(V=n.RGB32UI),B===n.BYTE&&(V=n.RGB8I),B===n.SHORT&&(V=n.RGB16I),B===n.INT&&(V=n.RGB32I)),w===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(V=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(V=n.RGBA16UI),B===n.UNSIGNED_INT&&(V=n.RGBA32UI),B===n.BYTE&&(V=n.RGBA8I),B===n.SHORT&&(V=n.RGBA16I),B===n.INT&&(V=n.RGBA32I)),w===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(V=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(V=n.R11F_G11F_B10F)),w===n.RGBA){let xt=Z?Ao:oe.getTransfer($);B===n.FLOAT&&(V=n.RGBA32F),B===n.HALF_FLOAT&&(V=n.RGBA16F),B===n.UNSIGNED_BYTE&&(V=xt===fe?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(V=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(V=n.RGB5_A1)}return(V===n.R16F||V===n.R32F||V===n.RG16F||V===n.RG32F||V===n.RGBA16F||V===n.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function y(R,w){let B;return R?w===null||w===fs||w===Br?B=n.DEPTH24_STENCIL8:w===Qi?B=n.DEPTH32F_STENCIL8:w===Nr&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===fs||w===Br?B=n.DEPTH_COMPONENT24:w===Qi?B=n.DEPTH_COMPONENT32F:w===Nr&&(B=n.DEPTH_COMPONENT16),B}function M(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Mi&&R.minFilter!==Zi?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function A(R){let w=R.target;w.removeEventListener("dispose",A),C(w),w.isVideoTexture&&h.delete(w)}function T(R){let w=R.target;w.removeEventListener("dispose",T),S(w)}function C(R){let w=i.get(R);if(w.__webglInit===void 0)return;let B=R.source,$=f.get(B);if($){let Z=$[w.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&b(R),Object.keys($).length===0&&f.delete(B)}i.remove(R)}function b(R){let w=i.get(R);n.deleteTexture(w.__webglTexture);let B=R.source,$=f.get(B);delete $[w.__cacheKey],o.memory.textures--}function S(R){let w=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(w.__webglFramebuffer[$]))for(let Z=0;Z<w.__webglFramebuffer[$].length;Z++)n.deleteFramebuffer(w.__webglFramebuffer[$][Z]);else n.deleteFramebuffer(w.__webglFramebuffer[$]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[$])}else{if(Array.isArray(w.__webglFramebuffer))for(let $=0;$<w.__webglFramebuffer.length;$++)n.deleteFramebuffer(w.__webglFramebuffer[$]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let $=0;$<w.__webglColorRenderbuffer.length;$++)w.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[$]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let B=R.textures;for(let $=0,Z=B.length;$<Z;$++){let V=i.get(B[$]);V.__webglTexture&&(n.deleteTexture(V.__webglTexture),o.memory.textures--),i.remove(B[$])}i.remove(R)}let P=0;function L(){P=0}function U(){let R=P;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),P+=1,R}function H(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function q(R,w){let B=i.get(R);if(R.isVideoTexture&&Vt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(B,R,w);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+w)}function O(R,w){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Y(B,R,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+w)}function J(R,w){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){Y(B,R,w);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+w)}function z(R,w){let B=i.get(R);if(R.version>0&&B.__version!==R.version){X(B,R,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+w)}let Q={[is]:n.REPEAT,[ts]:n.CLAMP_TO_EDGE,[hl]:n.MIRRORED_REPEAT},et={[Mi]:n.NEAREST,[Yd]:n.NEAREST_MIPMAP_NEAREST,[Yo]:n.NEAREST_MIPMAP_LINEAR,[Zi]:n.LINEAR,[Vl]:n.LINEAR_MIPMAP_NEAREST,[us]:n.LINEAR_MIPMAP_LINEAR},ft={[Jd]:n.NEVER,[np]:n.ALWAYS,[jd]:n.LESS,[xu]:n.LEQUAL,[Qd]:n.EQUAL,[ip]:n.GEQUAL,[tp]:n.GREATER,[ep]:n.NOTEQUAL};function yt(R,w){if(w.type===Qi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Zi||w.magFilter===Vl||w.magFilter===Yo||w.magFilter===us||w.minFilter===Zi||w.minFilter===Vl||w.minFilter===Yo||w.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Q[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Q[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Q[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,et[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,et[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ft[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Mi||w.minFilter!==Yo&&w.minFilter!==us||w.type===Qi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Xt(R,w){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",A));let $=w.source,Z=f.get($);Z===void 0&&(Z={},f.set($,Z));let V=H(w);if(V!==R.__cacheKey){Z[V]===void 0&&(Z[V]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Z[V].usedTimes++;let xt=Z[R.__cacheKey];xt!==void 0&&(Z[R.__cacheKey].usedTimes--,xt.usedTimes===0&&b(w)),R.__cacheKey=V,R.__webglTexture=Z[V].texture}return B}function Kt(R,w,B){return Math.floor(Math.floor(R/B)/w)}function Ft(R,w,B,$){let V=R.updateRanges;if(V.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,B,$,w.data);else{V.sort((it,lt)=>it.start-lt.start);let xt=0;for(let it=1;it<V.length;it++){let lt=V[xt],bt=V[it],mt=lt.start+lt.count,ct=Kt(bt.start,w.width,4),Gt=Kt(lt.start,w.width,4);bt.start<=mt+1&&ct===Gt&&Kt(bt.start+bt.count-1,w.width,4)===ct?lt.count=Math.max(lt.count,bt.start+bt.count-lt.start):(++xt,V[xt]=bt)}V.length=xt+1;let tt=n.getParameter(n.UNPACK_ROW_LENGTH),ht=n.getParameter(n.UNPACK_SKIP_PIXELS),_t=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let it=0,lt=V.length;it<lt;it++){let bt=V[it],mt=Math.floor(bt.start/4),ct=Math.ceil(bt.count/4),Gt=mt%w.width,D=Math.floor(mt/w.width),at=ct,ut=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Gt),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,Gt,D,at,ut,B,$,w.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,tt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),n.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function Y(R,w,B){let $=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&($=n.TEXTURE_3D);let Z=Xt(R,w),V=w.source;e.bindTexture($,R.__webglTexture,n.TEXTURE0+B);let xt=i.get(V);if(V.version!==xt.__version||Z===!0){e.activeTexture(n.TEXTURE0+B);let tt=oe.getPrimaries(oe.workingColorSpace),ht=w.colorSpace===Dn?null:oe.getPrimaries(w.colorSpace),_t=w.colorSpace===Dn||tt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let it=x(w.image,!1,s.maxTextureSize);it=pe(w,it);let lt=r.convert(w.format,w.colorSpace),bt=r.convert(w.type),mt=v(w.internalFormat,lt,bt,w.colorSpace,w.isVideoTexture);yt($,w);let ct,Gt=w.mipmaps,D=w.isVideoTexture!==!0,at=xt.__version===void 0||Z===!0,ut=V.dataReady,Tt=M(w,it);if(w.isDepthTexture)mt=y(w.format===Or,w.type),at&&(D?e.texStorage2D(n.TEXTURE_2D,1,mt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,mt,it.width,it.height,0,lt,bt,null));else if(w.isDataTexture)if(Gt.length>0){D&&at&&e.texStorage2D(n.TEXTURE_2D,Tt,mt,Gt[0].width,Gt[0].height);for(let st=0,j=Gt.length;st<j;st++)ct=Gt[st],D?ut&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,ct.width,ct.height,lt,bt,ct.data):e.texImage2D(n.TEXTURE_2D,st,mt,ct.width,ct.height,0,lt,bt,ct.data);w.generateMipmaps=!1}else D?(at&&e.texStorage2D(n.TEXTURE_2D,Tt,mt,it.width,it.height),ut&&Ft(w,it,lt,bt)):e.texImage2D(n.TEXTURE_2D,0,mt,it.width,it.height,0,lt,bt,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){D&&at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,mt,Gt[0].width,Gt[0].height,it.depth);for(let st=0,j=Gt.length;st<j;st++)if(ct=Gt[st],w.format!==Gi)if(lt!==null)if(D){if(ut)if(w.layerUpdates.size>0){let Ct=Su(ct.width,ct.height,w.format,w.type);for(let Wt of w.layerUpdates){let be=ct.data.subarray(Wt*Ct/ct.data.BYTES_PER_ELEMENT,(Wt+1)*Ct/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,Wt,ct.width,ct.height,1,lt,be)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,ct.width,ct.height,it.depth,lt,ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,st,mt,ct.width,ct.height,it.depth,0,ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,st,0,0,0,ct.width,ct.height,it.depth,lt,bt,ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,st,mt,ct.width,ct.height,it.depth,0,lt,bt,ct.data)}else{D&&at&&e.texStorage2D(n.TEXTURE_2D,Tt,mt,Gt[0].width,Gt[0].height);for(let st=0,j=Gt.length;st<j;st++)ct=Gt[st],w.format!==Gi?lt!==null?D?ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,st,0,0,ct.width,ct.height,lt,ct.data):e.compressedTexImage2D(n.TEXTURE_2D,st,mt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ut&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,ct.width,ct.height,lt,bt,ct.data):e.texImage2D(n.TEXTURE_2D,st,mt,ct.width,ct.height,0,lt,bt,ct.data)}else if(w.isDataArrayTexture)if(D){if(at&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Tt,mt,it.width,it.height,it.depth),ut)if(w.layerUpdates.size>0){let st=Su(it.width,it.height,w.format,w.type);for(let j of w.layerUpdates){let Ct=it.data.subarray(j*st/it.data.BYTES_PER_ELEMENT,(j+1)*st/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,it.width,it.height,1,lt,bt,Ct)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,lt,bt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,mt,it.width,it.height,it.depth,0,lt,bt,it.data);else if(w.isData3DTexture)D?(at&&e.texStorage3D(n.TEXTURE_3D,Tt,mt,it.width,it.height,it.depth),ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,lt,bt,it.data)):e.texImage3D(n.TEXTURE_3D,0,mt,it.width,it.height,it.depth,0,lt,bt,it.data);else if(w.isFramebufferTexture){if(at)if(D)e.texStorage2D(n.TEXTURE_2D,Tt,mt,it.width,it.height);else{let st=it.width,j=it.height;for(let Ct=0;Ct<Tt;Ct++)e.texImage2D(n.TEXTURE_2D,Ct,mt,st,j,0,lt,bt,null),st>>=1,j>>=1}}else if(Gt.length>0){if(D&&at){let st=re(Gt[0]);e.texStorage2D(n.TEXTURE_2D,Tt,mt,st.width,st.height)}for(let st=0,j=Gt.length;st<j;st++)ct=Gt[st],D?ut&&e.texSubImage2D(n.TEXTURE_2D,st,0,0,lt,bt,ct):e.texImage2D(n.TEXTURE_2D,st,mt,lt,bt,ct);w.generateMipmaps=!1}else if(D){if(at){let st=re(it);e.texStorage2D(n.TEXTURE_2D,Tt,mt,st.width,st.height)}ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,lt,bt,it)}else e.texImage2D(n.TEXTURE_2D,0,mt,lt,bt,it);g(w)&&p($),xt.__version=V.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function X(R,w,B){if(w.image.length!==6)return;let $=Xt(R,w),Z=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+B);let V=i.get(Z);if(Z.version!==V.__version||$===!0){e.activeTexture(n.TEXTURE0+B);let xt=oe.getPrimaries(oe.workingColorSpace),tt=w.colorSpace===Dn?null:oe.getPrimaries(w.colorSpace),ht=w.colorSpace===Dn||xt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let _t=w.isCompressedTexture||w.image[0].isCompressedTexture,it=w.image[0]&&w.image[0].isDataTexture,lt=[];for(let j=0;j<6;j++)!_t&&!it?lt[j]=x(w.image[j],!0,s.maxCubemapSize):lt[j]=it?w.image[j].image:w.image[j],lt[j]=pe(w,lt[j]);let bt=lt[0],mt=r.convert(w.format,w.colorSpace),ct=r.convert(w.type),Gt=v(w.internalFormat,mt,ct,w.colorSpace),D=w.isVideoTexture!==!0,at=V.__version===void 0||$===!0,ut=Z.dataReady,Tt=M(w,bt);yt(n.TEXTURE_CUBE_MAP,w);let st;if(_t){D&&at&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Gt,bt.width,bt.height);for(let j=0;j<6;j++){st=lt[j].mipmaps;for(let Ct=0;Ct<st.length;Ct++){let Wt=st[Ct];w.format!==Gi?mt!==null?D?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct,0,0,Wt.width,Wt.height,mt,Wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct,Gt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct,0,0,Wt.width,Wt.height,mt,ct,Wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct,Gt,Wt.width,Wt.height,0,mt,ct,Wt.data)}}}else{if(st=w.mipmaps,D&&at){st.length>0&&Tt++;let j=re(lt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Gt,j.width,j.height)}for(let j=0;j<6;j++)if(it){D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,lt[j].width,lt[j].height,mt,ct,lt[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Gt,lt[j].width,lt[j].height,0,mt,ct,lt[j].data);for(let Ct=0;Ct<st.length;Ct++){let be=st[Ct].image[j].image;D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct+1,0,0,be.width,be.height,mt,ct,be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct+1,Gt,be.width,be.height,0,mt,ct,be.data)}}else{D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,mt,ct,lt[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Gt,mt,ct,lt[j]);for(let Ct=0;Ct<st.length;Ct++){let Wt=st[Ct];D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct+1,0,0,mt,ct,Wt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ct+1,Gt,mt,ct,Wt.image[j])}}}g(w)&&p(n.TEXTURE_CUBE_MAP),V.__version=Z.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function nt(R,w,B,$,Z,V){let xt=r.convert(B.format,B.colorSpace),tt=r.convert(B.type),ht=v(B.internalFormat,xt,tt,B.colorSpace),_t=i.get(w),it=i.get(B);if(it.__renderTarget=w,!_t.__hasExternalTextures){let lt=Math.max(1,w.width>>V),bt=Math.max(1,w.height>>V);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,V,ht,lt,bt,w.depth,0,xt,tt,null):e.texImage2D(Z,V,ht,lt,bt,0,xt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),vt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,Z,it.__webglTexture,0,le(w)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,Z,it.__webglTexture,V),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(R,w,B){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){let $=w.depthTexture,Z=$&&$.isDepthTexture?$.type:null,V=y(w.stencilBuffer,Z),xt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=le(w);vt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,V,w.width,w.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,V,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,V,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,R)}else{let $=w.textures;for(let Z=0;Z<$.length;Z++){let V=$[Z],xt=r.convert(V.format,V.colorSpace),tt=r.convert(V.type),ht=v(V.internalFormat,xt,tt,V.colorSpace),_t=le(w);B&&vt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,ht,w.width,w.height):vt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,ht,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ht,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function gt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(w.depthTexture);$.__renderTarget=w,(!$.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),q(w.depthTexture,0);let Z=$.__webglTexture,V=le(w);if(w.depthTexture.format===Pr)vt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(w.depthTexture.format===Or)vt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,V):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Bt(R){let w=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let $=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),$){let Z=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),w.__depthDisposeCallback=Z}w.__boundDepthTexture=$}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let $=R.texture.mipmaps;$&&$.length>0?gt(w.__webglFramebuffer[0],R):gt(w.__webglFramebuffer,R)}else if(B){w.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[$]),w.__webglDepthbuffer[$]===void 0)w.__webglDepthbuffer[$]=n.createRenderbuffer(),Et(w.__webglDepthbuffer[$],R,!1);else{let Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=w.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,V)}}else{let $=R.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),Et(w.__webglDepthbuffer,R,!1);else{let Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,V),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,V)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(R,w,B){let $=i.get(R);w!==void 0&&nt($.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Bt(R)}function I(R){let w=R.texture,B=i.get(R),$=i.get(w);R.addEventListener("dispose",T);let Z=R.textures,V=R.isWebGLCubeRenderTarget===!0,xt=Z.length>1;if(xt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=w.version,o.memory.textures++),V){B.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[tt]=[];for(let ht=0;ht<w.mipmaps.length;ht++)B.__webglFramebuffer[tt][ht]=n.createFramebuffer()}else B.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)B.__webglFramebuffer[tt]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(xt)for(let tt=0,ht=Z.length;tt<ht;tt++){let _t=i.get(Z[tt]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&vt(R)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let tt=0;tt<Z.length;tt++){let ht=Z[tt];B.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[tt]);let _t=r.convert(ht.format,ht.colorSpace),it=r.convert(ht.type),lt=v(ht.internalFormat,_t,it,ht.colorSpace,R.isXRRenderTarget===!0),bt=le(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,lt,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,B.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Et(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(V){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),yt(n.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps&&w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)nt(B.__webglFramebuffer[tt][ht],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ht);else nt(B.__webglFramebuffer[tt],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);g(w)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let tt=0,ht=Z.length;tt<ht;tt++){let _t=Z[tt],it=i.get(_t),lt=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(lt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,it.__webglTexture),yt(lt,_t),nt(B.__webglFramebuffer,R,_t,n.COLOR_ATTACHMENT0+tt,lt,0),g(_t)&&p(lt)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,$.__webglTexture),yt(tt,w),w.mipmaps&&w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)nt(B.__webglFramebuffer[ht],R,w,n.COLOR_ATTACHMENT0,tt,ht);else nt(B.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,tt,0);g(w)&&p(tt),e.unbindTexture()}R.depthBuffer&&Bt(R)}function se(R){let w=R.textures;for(let B=0,$=w.length;B<$;B++){let Z=w[B];if(g(Z)){let V=_(R),xt=i.get(Z).__webglTexture;e.bindTexture(V,xt),p(V),e.unbindTexture()}}}let kt=[],It=[];function St(R){if(R.samples>0){if(vt(R)===!1){let w=R.textures,B=R.width,$=R.height,Z=n.COLOR_BUFFER_BIT,V=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(R),tt=w.length>1;if(tt)for(let _t=0;_t<w.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer);let ht=R.texture.mipmaps;ht&&ht.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let _t=0;_t<w.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[_t]);let it=i.get(w[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,B,$,0,0,B,$,Z,n.NEAREST),l===!0&&(kt.length=0,It.length=0,kt.push(n.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.resolveDepthBuffer===!1&&(kt.push(V),It.push(V),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,It)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,kt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let _t=0;_t<w.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,xt.__webglColorRenderbuffer[_t]);let it=i.get(w[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function le(R){return Math.min(s.maxSamples,R.samples)}function vt(R){let w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Vt(R){let w=o.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function pe(R,w){let B=R.colorSpace,$=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Os&&B!==Dn&&(oe.getTransfer(B)===fe?($!==Gi||Z!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=O,this.setTexture3D=J,this.setTextureCube=z,this.rebindTextures=ve,this.setupRenderTarget=I,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=vt}function c_(n,t){function e(i,s=Dn){let r,o=oe.getTransfer(s);if(i===ji)return n.UNSIGNED_BYTE;if(i===Wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===uu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===fu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cu)return n.BYTE;if(i===hu)return n.SHORT;if(i===Nr)return n.UNSIGNED_SHORT;if(i===Gl)return n.INT;if(i===fs)return n.UNSIGNED_INT;if(i===Qi)return n.FLOAT;if(i===Fr)return n.HALF_FLOAT;if(i===du)return n.ALPHA;if(i===pu)return n.RGB;if(i===Gi)return n.RGBA;if(i===Pr)return n.DEPTH_COMPONENT;if(i===Or)return n.DEPTH_STENCIL;if(i===Xl)return n.RED;if(i===Yl)return n.RED_INTEGER;if(i===mu)return n.RG;if(i===$l)return n.RG_INTEGER;if(i===Kl)return n.RGBA_INTEGER;if(i===$o||i===Ko||i===Zo||i===Jo)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zl||i===Jl||i===jl||i===Ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===jl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tc||i===ec||i===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tc||i===ec)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ic)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===nc||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===sc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===rc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ac)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===lc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===cc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===fc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xc||i===yc||i===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===xc)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vc||i===bc||i===Mc||i===Sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===vc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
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

}`,Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Bo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ji({vertexShader:h_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Pn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends Cn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Nu,p={},_=e.getContextAttributes(),v=null,y=null,M=[],A=[],T=new Jt,C=null,b=new Qe;b.viewport=new Pe;let S=new Qe;S.viewport=new Pe;let P=[b,S],L=new Il,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let X=M[Y];return X===void 0&&(X=new Ur,M[Y]=X),X.getTargetRaySpace()},this.getControllerGrip=function(Y){let X=M[Y];return X===void 0&&(X=new Ur,M[Y]=X),X.getGripSpace()},this.getHand=function(Y){let X=M[Y];return X===void 0&&(X=new Ur,M[Y]=X),X.getHandSpace()};function q(Y){let X=A.indexOf(Y.inputSource);if(X===-1)return;let nt=M[X];nt!==void 0&&(nt.update(Y.inputSource,Y.frame,c||o),nt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",J);for(let Y=0;Y<M.length;Y++){let X=A[Y];X!==null&&(A[Y]=null,M[Y].disconnect(X))}U=null,H=null,g.reset();for(let Y in p)delete p[Y];t.setRenderTarget(v),d=null,f=null,u=null,s=null,y=null,Ft.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",O),s.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let nt=null,Et=null,gt=null;_.depth&&(gt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=_.stencil?Or:Pr,Et=_.stencil?Br:fs);let Bt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new rn(f.textureWidth,f.textureHeight,{format:Gi,type:ji,depthTexture:new Fo(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let nt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new rn(d.framebufferWidth,d.framebufferHeight,{format:Gi,type:ji,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ft.setContext(s),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(Y){for(let X=0;X<Y.removed.length;X++){let nt=Y.removed[X],Et=A.indexOf(nt);Et>=0&&(A[Et]=null,M[Et].disconnect(nt))}for(let X=0;X<Y.added.length;X++){let nt=Y.added[X],Et=A.indexOf(nt);if(Et===-1){for(let Bt=0;Bt<M.length;Bt++)if(Bt>=A.length){A.push(nt),Et=Bt;break}else if(A[Bt]===null){A[Bt]=nt,Et=Bt;break}if(Et===-1)break}let gt=M[Et];gt&&gt.connect(nt)}}let z=new k,Q=new k;function et(Y,X,nt){z.setFromMatrixPosition(X.matrixWorld),Q.setFromMatrixPosition(nt.matrixWorld);let Et=z.distanceTo(Q),gt=X.projectionMatrix.elements,Bt=nt.projectionMatrix.elements,ve=gt[14]/(gt[10]-1),I=gt[14]/(gt[10]+1),se=(gt[9]+1)/gt[5],kt=(gt[9]-1)/gt[5],It=(gt[8]-1)/gt[0],St=(Bt[8]+1)/Bt[0],le=ve*It,vt=ve*St,Vt=Et/(-It+St),pe=Vt*-It;if(X.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(pe),Y.translateZ(Vt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),gt[10]===-1)Y.projectionMatrix.copy(X.projectionMatrix),Y.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{let re=ve+Vt,R=I+Vt,w=le-pe,B=vt+(Et-pe),$=se*I/R*re,Z=kt*I/R*re;Y.projectionMatrix.makePerspective(w,B,$,Z,re,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ft(Y,X){X===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(X.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let X=Y.near,nt=Y.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(nt=g.depthFar)),L.near=S.near=b.near=X,L.far=S.far=b.far=nt,(U!==L.near||H!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,H=L.far),L.layers.mask=Y.layers.mask|6,b.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;let Et=Y.parent,gt=L.cameras;ft(L,Et);for(let Bt=0;Bt<gt.length;Bt++)ft(gt[Bt],Et);gt.length===2?et(L,b,S):L.projectionMatrix.copy(b.projectionMatrix),yt(Y,L,Et)};function yt(Y,X,nt){nt===null?Y.matrix.copy(X.matrixWorld):(Y.matrix.copy(nt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(X.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(X.projectionMatrix),Y.projectionMatrixInverse.copy(X.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=fl*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(Y){return p[Y]};let Xt=null;function Kt(Y,X){if(h=X.getViewerPose(c||o),m=X,h!==null){let nt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Et=!1;nt.length!==L.cameras.length&&(L.cameras.length=0,Et=!0);for(let I=0;I<nt.length;I++){let se=nt[I],kt=null;if(d!==null)kt=d.getViewport(se);else{let St=u.getViewSubImage(f,se);kt=St.viewport,I===0&&(t.setRenderTargetTextures(y,St.colorTexture,St.depthStencilTexture),t.setRenderTarget(y))}let It=P[I];It===void 0&&(It=new Qe,It.layers.enable(I),It.viewport=new Pe,P[I]=It),It.matrix.fromArray(se.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(se.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(kt.x,kt.y,kt.width,kt.height),I===0&&(L.matrix.copy(It.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Et===!0&&L.cameras.push(It)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let I=u.getDepthInformation(nt[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let I=0;I<nt.length;I++){let se=nt[I].camera;if(se){let kt=p[se];kt||(kt=new Bo,p[se]=kt);let It=u.getCameraImage(se);kt.sourceTexture=It}}}}for(let nt=0;nt<M.length;nt++){let Et=A[nt],gt=M[nt];Et!==null&&gt!==void 0&&gt.update(Et,X,c||o)}Xt&&Xt(Y,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),m=null}let Ft=new Lp;Ft.setAnimationLoop(Kt),this.setAnimationLoop=function(Y){Xt=Y},this.dispose=function(){}}},$s=new Ii,f_=new he;function d_(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,vu(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,v):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===pi&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===pi&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=t.get(p),v=_.envMap,y=_.envMapRotation;v&&(g.envMap.value=v,$s.copy(y),$s.x*=-1,$s.y*=-1,$s.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),g.envMapRotation.value.setFromMatrix4(f_.makeRotationFromEuler($s)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pi&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function p_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,v){let y=v.program;i.uniformBlockBinding(_,y)}function c(_,v){let y=s[_.id];y===void 0&&(m(_),y=h(_),s[_.id]=y,_.addEventListener("dispose",g));let M=v.program;i.updateUBOMapping(_,M);let A=t.render.frame;r[_.id]!==A&&(f(_),r[_.id]=A)}function h(_){let v=u();_.__bindingPointIndex=v;let y=n.createBuffer(),M=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let v=s[_.id],y=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,T=y.length;A<T;A++){let C=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,S=C.length;b<S;b++){let P=C[b];if(d(P,A,b,M)===!0){let L=P.__offset,U=Array.isArray(P.value)?P.value:[P.value],H=0;for(let q=0;q<U.length;q++){let O=U[q],J=x(O);typeof O=="number"||typeof O=="boolean"?(P.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,L+H,P.__data)):O.isMatrix3?(P.__data[0]=O.elements[0],P.__data[1]=O.elements[1],P.__data[2]=O.elements[2],P.__data[3]=0,P.__data[4]=O.elements[3],P.__data[5]=O.elements[4],P.__data[6]=O.elements[5],P.__data[7]=0,P.__data[8]=O.elements[6],P.__data[9]=O.elements[7],P.__data[10]=O.elements[8],P.__data[11]=0):(O.toArray(P.__data,H),H+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(_,v,y,M){let A=_.value,T=v+"_"+y;if(M[T]===void 0)return typeof A=="number"||typeof A=="boolean"?M[T]=A:M[T]=A.clone(),!0;{let C=M[T];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return M[T]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function m(_){let v=_.uniforms,y=0,M=16;for(let T=0,C=v.length;T<C;T++){let b=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,P=b.length;S<P;S++){let L=b[S],U=Array.isArray(L.value)?L.value:[L.value];for(let H=0,q=U.length;H<q;H++){let O=U[H],J=x(O),z=y%M,Q=z%J.boundary,et=z+Q;y+=Q,et!==0&&M-et<J.storage&&(y+=M-et),L.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=J.storage}}}let A=y%M;return A>0&&(y+=M-A),_.__size=y,_.__cache={},this}function x(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let _ in s)n.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Cc=class{constructor(t={}){let{canvas:e=sp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=Xe;let A=0,T=0,C=null,b=-1,S=null,P=new Pe,L=new Pe,U=null,H=new qt(0),q=0,O=e.width,J=e.height,z=1,Q=null,et=null,ft=new Pe(0,0,O,J),yt=new Pe(0,0,O,J),Xt=!1,Kt=new as,Ft=!1,Y=!1,X=new he,nt=new k,Et=new Pe,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function ve(){return C===null?z:1}let I=i;function se(E,N){return e.getContext(E,N)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",st,!1),I===null){let N="webgl2";if(I=se(N,E),I===null)throw se(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let kt,It,St,le,vt,Vt,pe,re,R,w,B,$,Z,V,xt,tt,ht,_t,it,lt,bt,mt,ct,Gt;function D(){kt=new L1(I),kt.init(),mt=new c_(I,kt),It=new T1(I,kt,t,mt),St=new a_(I,kt),It.reversedDepthBuffer&&f&&St.buffers.depth.setReversed(!0),le=new k1(I),vt=new $y,Vt=new l_(I,kt,St,vt,It,mt,le),pe=new A1(y),re=new I1(y),R=new Hg(I),ct=new S1(I,R),w=new D1(I,R,le,ct),B=new F1(I,w,R,le),it=new N1(I,It,Vt),tt=new E1(vt),$=new Yy(y,pe,re,kt,It,ct,tt),Z=new d_(y,vt),V=new Zy,xt=new i_(kt),_t=new M1(y,pe,re,St,B,d,l),ht=new r_(y,B,It),Gt=new p_(I,le,It,St),lt=new w1(I,kt,le),bt=new U1(I,kt,le),le.programs=$.programs,y.capabilities=It,y.extensions=kt,y.properties=vt,y.renderLists=V,y.shadowMap=ht,y.state=St,y.info=le}D();let at=new Fu(y,I);this.xr=at,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=kt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=kt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(O,J,!1))},this.getSize=function(E){return E.set(O,J)},this.setSize=function(E,N,G=!0){if(at.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=E,J=N,e.width=Math.floor(E*z),e.height=Math.floor(N*z),G===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(O*z,J*z).floor()},this.setDrawingBufferSize=function(E,N,G){O=E,J=N,z=G,e.width=Math.floor(E*G),e.height=Math.floor(N*G),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(ft)},this.setViewport=function(E,N,G,W){E.isVector4?ft.set(E.x,E.y,E.z,E.w):ft.set(E,N,G,W),St.viewport(P.copy(ft).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(yt)},this.setScissor=function(E,N,G,W){E.isVector4?yt.set(E.x,E.y,E.z,E.w):yt.set(E,N,G,W),St.scissor(L.copy(yt).multiplyScalar(z).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(E){St.setScissorTest(Xt=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){et=E},this.getClearColor=function(E){return E.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,G=!0){let W=0;if(E){let F=!1;if(C!==null){let rt=C.texture.format;F=rt===Kl||rt===$l||rt===Yl}if(F){let rt=C.texture.type,pt=rt===ji||rt===fs||rt===Nr||rt===Br||rt===Wl||rt===ql,At=_t.getClearColor(),Mt=_t.getClearAlpha(),Nt=At.r,Ot=At.g,Lt=At.b;pt?(m[0]=Nt,m[1]=Ot,m[2]=Lt,m[3]=Mt,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=Nt,x[1]=Ot,x[2]=Lt,x[3]=Mt,I.clearBufferiv(I.COLOR,0,x))}else W|=I.COLOR_BUFFER_BIT}N&&(W|=I.DEPTH_BUFFER_BIT),G&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",st,!1),_t.dispose(),V.dispose(),xt.dispose(),vt.dispose(),pe.dispose(),re.dispose(),B.dispose(),ct.dispose(),Gt.dispose(),$.dispose(),at.dispose(),at.removeEventListener("sessionstart",en),at.removeEventListener("sessionend",gf),Es.stop()};function ut(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let E=le.autoReset,N=ht.enabled,G=ht.autoUpdate,W=ht.needsUpdate,F=ht.type;D(),le.autoReset=E,ht.enabled=N,ht.autoUpdate=G,ht.needsUpdate=W,ht.type=F}function st(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function j(E){let N=E.target;N.removeEventListener("dispose",j),Ct(N)}function Ct(E){Wt(E),vt.remove(E)}function Wt(E){let N=vt.get(E).programs;N!==void 0&&(N.forEach(function(G){$.releaseProgram(G)}),E.isShaderMaterial&&$.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,G,W,F,rt){N===null&&(N=gt);let pt=F.isMesh&&F.matrixWorld.determinant()<0,At=Ym(E,N,G,W,F);St.setMaterial(W,pt);let Mt=G.index,Nt=1;if(W.wireframe===!0){if(Mt=w.getWireframeAttribute(G),Mt===void 0)return;Nt=2}let Ot=G.drawRange,Lt=G.attributes.position,Zt=Ot.start*Nt,me=(Ot.start+Ot.count)*Nt;rt!==null&&(Zt=Math.max(Zt,rt.start*Nt),me=Math.min(me,(rt.start+rt.count)*Nt)),Mt!==null?(Zt=Math.max(Zt,0),me=Math.min(me,Mt.count)):Lt!=null&&(Zt=Math.max(Zt,0),me=Math.min(me,Lt.count));let Le=me-Zt;if(Le<0||Le===1/0)return;ct.setup(F,W,At,G,Mt);let Se,xe=lt;if(Mt!==null&&(Se=R.get(Mt),xe=bt,xe.setIndex(Se)),F.isMesh)W.wireframe===!0?(St.setLineWidth(W.wireframeLinewidth*ve()),xe.setMode(I.LINES)):xe.setMode(I.TRIANGLES);else if(F.isLine){let Dt=W.linewidth;Dt===void 0&&(Dt=1),St.setLineWidth(Dt*ve()),F.isLineSegments?xe.setMode(I.LINES):F.isLineLoop?xe.setMode(I.LINE_LOOP):xe.setMode(I.LINE_STRIP)}else F.isPoints?xe.setMode(I.POINTS):F.isSprite&&xe.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Lr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(kt.get("WEBGL_multi_draw"))xe.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Dt=F._multiDrawStarts,Ae=F._multiDrawCounts,ae=F._multiDrawCount,Ti=Mt?R.get(Mt).bytesPerElement:1,lr=vt.get(W).currentProgram.getUniforms();for(let Ei=0;Ei<ae;Ei++)lr.setValue(I,"_gl_DrawID",Ei),xe.render(Dt[Ei]/Ti,Ae[Ei])}else if(F.isInstancedMesh)xe.renderInstances(Zt,Le,F.count);else if(G.isInstancedBufferGeometry){let Dt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ae=Math.min(G.instanceCount,Dt);xe.renderInstances(Zt,Le,Ae)}else xe.render(Zt,Le)};function be(E,N,G){E.transparent===!0&&E.side===de&&E.forceSinglePass===!1?(E.side=pi,E.needsUpdate=!0,Ca(E,N,G),E.side=Rn,E.needsUpdate=!0,Ca(E,N,G),E.side=de):Ca(E,N,G)}this.compile=function(E,N,G=null){G===null&&(G=E),p=xt.get(G),p.init(N),v.push(p),G.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==G&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let W=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let rt=F.material;if(rt)if(Array.isArray(rt))for(let pt=0;pt<rt.length;pt++){let At=rt[pt];be(At,G,F),W.add(At)}else be(rt,G,F),W.add(rt)}),p=v.pop(),W},this.compileAsync=function(E,N,G=null){let W=this.compile(E,N,G);return new Promise(F=>{function rt(){if(W.forEach(function(pt){vt.get(pt).currentProgram.isReady()&&W.delete(pt)}),W.size===0){F(E);return}setTimeout(rt,10)}kt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let ce=null;function xn(E){ce&&ce(E)}function en(){Es.stop()}function gf(){Es.start()}let Es=new Lp;Es.setAnimationLoop(xn),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(E){ce=E,at.setAnimationLoop(E),E===null?Es.stop():Es.start()},at.addEventListener("sessionstart",en),at.addEventListener("sessionend",gf),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,N,C),p=xt.get(E,v.length),p.init(N),v.push(p),X.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Kt.setFromProjectionMatrix(X,Ki,N.reversedDepth),Y=this.localClippingEnabled,Ft=tt.init(this.clippingPlanes,Y),g=V.get(E,_.length),g.init(),_.push(g),at.enabled===!0&&at.isPresenting===!0){let rt=y.xr.getDepthSensingMesh();rt!==null&&xh(rt,N,-1/0,y.sortObjects)}xh(E,N,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Q,et),Bt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Bt&&_t.addToRenderList(g,E),this.info.render.frame++,Ft===!0&&tt.beginShadows();let G=p.state.shadowsArray;ht.render(G,E,N),Ft===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,F=g.transmissive;if(p.setupLights(),N.isArrayCamera){let rt=N.cameras;if(F.length>0)for(let pt=0,At=rt.length;pt<At;pt++){let Mt=rt[pt];yf(W,F,E,Mt)}Bt&&_t.render(E);for(let pt=0,At=rt.length;pt<At;pt++){let Mt=rt[pt];xf(g,E,Mt,Mt.viewport)}}else F.length>0&&yf(W,F,E,N),Bt&&_t.render(E),xf(g,E,N);C!==null&&T===0&&(Vt.updateMultisampleRenderTarget(C),Vt.updateRenderTargetMipmap(C)),E.isScene===!0&&E.onAfterRender(y,E,N),ct.resetDefaultState(),b=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],Ft===!0&&tt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function xh(E,N,G,W){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Kt.intersectsSprite(E)){W&&Et.setFromMatrixPosition(E.matrixWorld).applyMatrix4(X);let pt=B.update(E),At=E.material;At.visible&&g.push(E,pt,At,G,Et.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Kt.intersectsObject(E))){let pt=B.update(E),At=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Et.copy(E.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Et.copy(pt.boundingSphere.center)),Et.applyMatrix4(E.matrixWorld).applyMatrix4(X)),Array.isArray(At)){let Mt=pt.groups;for(let Nt=0,Ot=Mt.length;Nt<Ot;Nt++){let Lt=Mt[Nt],Zt=At[Lt.materialIndex];Zt&&Zt.visible&&g.push(E,pt,Zt,G,Et.z,Lt)}}else At.visible&&g.push(E,pt,At,G,Et.z,null)}}let rt=E.children;for(let pt=0,At=rt.length;pt<At;pt++)xh(rt[pt],N,G,W)}function xf(E,N,G,W){let F=E.opaque,rt=E.transmissive,pt=E.transparent;p.setupLightsView(G),Ft===!0&&tt.setGlobalState(y.clippingPlanes,G),W&&St.viewport(P.copy(W)),F.length>0&&Ra(F,N,G),rt.length>0&&Ra(rt,N,G),pt.length>0&&Ra(pt,N,G),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function yf(E,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new rn(1,1,{generateMipmaps:!0,type:kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float")?Fr:ji,minFilter:us,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let rt=p.state.transmissionRenderTarget[W.id],pt=W.viewport||P;rt.setSize(pt.z*y.transmissionResolutionScale,pt.w*y.transmissionResolutionScale);let At=y.getRenderTarget(),Mt=y.getActiveCubeFace(),Nt=y.getActiveMipmapLevel();y.setRenderTarget(rt),y.getClearColor(H),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),Bt&&_t.render(G);let Ot=y.toneMapping;y.toneMapping=Ln;let Lt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),Ft===!0&&tt.setGlobalState(y.clippingPlanes,W),Ra(E,G,W),Vt.updateMultisampleRenderTarget(rt),Vt.updateRenderTargetMipmap(rt),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let me=0,Le=N.length;me<Le;me++){let Se=N[me],xe=Se.object,Dt=Se.geometry,Ae=Se.material,ae=Se.group;if(Ae.side===de&&xe.layers.test(W.layers)){let Ti=Ae.side;Ae.side=pi,Ae.needsUpdate=!0,_f(xe,G,W,Dt,Ae,ae),Ae.side=Ti,Ae.needsUpdate=!0,Zt=!0}}Zt===!0&&(Vt.updateMultisampleRenderTarget(rt),Vt.updateRenderTargetMipmap(rt))}y.setRenderTarget(At,Mt,Nt),y.setClearColor(H,q),Lt!==void 0&&(W.viewport=Lt),y.toneMapping=Ot}function Ra(E,N,G){let W=N.isScene===!0?N.overrideMaterial:null;for(let F=0,rt=E.length;F<rt;F++){let pt=E[F],At=pt.object,Mt=pt.geometry,Nt=pt.group,Ot=pt.material;Ot.allowOverride===!0&&W!==null&&(Ot=W),At.layers.test(G.layers)&&_f(At,N,G,Mt,Ot,Nt)}}function _f(E,N,G,W,F,rt){E.onBeforeRender(y,N,G,W,F,rt),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(y,N,G,W,E,rt),F.transparent===!0&&F.side===de&&F.forceSinglePass===!1?(F.side=pi,F.needsUpdate=!0,y.renderBufferDirect(G,N,W,F,E,rt),F.side=Rn,F.needsUpdate=!0,y.renderBufferDirect(G,N,W,F,E,rt),F.side=de):y.renderBufferDirect(G,N,W,F,E,rt),E.onAfterRender(y,N,G,W,F,rt)}function Ca(E,N,G){N.isScene!==!0&&(N=gt);let W=vt.get(E),F=p.state.lights,rt=p.state.shadowsArray,pt=F.state.version,At=$.getParameters(E,F.state,rt,N,G),Mt=$.getProgramCacheKey(At),Nt=W.programs;W.environment=E.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(E.isMeshStandardMaterial?re:pe).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Nt===void 0&&(E.addEventListener("dispose",j),Nt=new Map,W.programs=Nt);let Ot=Nt.get(Mt);if(Ot!==void 0){if(W.currentProgram===Ot&&W.lightsStateVersion===pt)return bf(E,At),Ot}else At.uniforms=$.getUniforms(E),E.onBeforeCompile(At,y),Ot=$.acquireProgram(At,Mt),Nt.set(Mt,Ot),W.uniforms=At.uniforms;let Lt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=tt.uniform),bf(E,At),W.needsLights=Km(E),W.lightsStateVersion=pt,W.needsLights&&(Lt.ambientLightColor.value=F.state.ambient,Lt.lightProbe.value=F.state.probe,Lt.directionalLights.value=F.state.directional,Lt.directionalLightShadows.value=F.state.directionalShadow,Lt.spotLights.value=F.state.spot,Lt.spotLightShadows.value=F.state.spotShadow,Lt.rectAreaLights.value=F.state.rectArea,Lt.ltc_1.value=F.state.rectAreaLTC1,Lt.ltc_2.value=F.state.rectAreaLTC2,Lt.pointLights.value=F.state.point,Lt.pointLightShadows.value=F.state.pointShadow,Lt.hemisphereLights.value=F.state.hemi,Lt.directionalShadowMap.value=F.state.directionalShadowMap,Lt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Lt.spotShadowMap.value=F.state.spotShadowMap,Lt.spotLightMatrix.value=F.state.spotLightMatrix,Lt.spotLightMap.value=F.state.spotLightMap,Lt.pointShadowMap.value=F.state.pointShadowMap,Lt.pointShadowMatrix.value=F.state.pointShadowMatrix),W.currentProgram=Ot,W.uniformsList=null,Ot}function vf(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=Vr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function bf(E,N){let G=vt.get(E);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Ym(E,N,G,W,F){N.isScene!==!0&&(N=gt),Vt.resetTextureUnits();let rt=N.fog,pt=W.isMeshStandardMaterial?N.environment:null,At=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Os,Mt=(W.isMeshStandardMaterial?re:pe).get(W.envMap||pt),Nt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ot=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Lt=!!G.morphAttributes.position,Zt=!!G.morphAttributes.normal,me=!!G.morphAttributes.color,Le=Ln;W.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Le=y.toneMapping);let Se=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xe=Se!==void 0?Se.length:0,Dt=vt.get(W),Ae=p.state.lights;if(Ft===!0&&(Y===!0||E!==S)){let di=E===S&&W.id===b;tt.setState(W,E,di)}let ae=!1;W.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Ae.state.version||Dt.outputColorSpace!==At||F.isBatchedMesh&&Dt.batching===!1||!F.isBatchedMesh&&Dt.batching===!0||F.isBatchedMesh&&Dt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Dt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Dt.instancing===!1||!F.isInstancedMesh&&Dt.instancing===!0||F.isSkinnedMesh&&Dt.skinning===!1||!F.isSkinnedMesh&&Dt.skinning===!0||F.isInstancedMesh&&Dt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Dt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Dt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Dt.instancingMorph===!1&&F.morphTexture!==null||Dt.envMap!==Mt||W.fog===!0&&Dt.fog!==rt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==tt.numPlanes||Dt.numIntersection!==tt.numIntersection)||Dt.vertexAlphas!==Nt||Dt.vertexTangents!==Ot||Dt.morphTargets!==Lt||Dt.morphNormals!==Zt||Dt.morphColors!==me||Dt.toneMapping!==Le||Dt.morphTargetsCount!==xe)&&(ae=!0):(ae=!0,Dt.__version=W.version);let Ti=Dt.currentProgram;ae===!0&&(Ti=Ca(W,N,F));let lr=!1,Ei=!1,co=!1,Re=Ti.getUniforms(),Fi=Dt.uniforms;if(St.useProgram(Ti.program)&&(lr=!0,Ei=!0,co=!0),W.id!==b&&(b=W.id,Ei=!0),lr||S!==E){St.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Re.setValue(I,"projectionMatrix",E.projectionMatrix),Re.setValue(I,"viewMatrix",E.matrixWorldInverse);let xi=Re.map.cameraPosition;xi!==void 0&&xi.setValue(I,nt.setFromMatrixPosition(E.matrixWorld)),It.logarithmicDepthBuffer&&Re.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Re.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,Ei=!0,co=!0)}if(F.isSkinnedMesh){Re.setOptional(I,F,"bindMatrix"),Re.setOptional(I,F,"bindMatrixInverse");let di=F.skeleton;di&&(di.boneTexture===null&&di.computeBoneTexture(),Re.setValue(I,"boneTexture",di.boneTexture,Vt))}F.isBatchedMesh&&(Re.setOptional(I,F,"batchingTexture"),Re.setValue(I,"batchingTexture",F._matricesTexture,Vt),Re.setOptional(I,F,"batchingIdTexture"),Re.setValue(I,"batchingIdTexture",F._indirectTexture,Vt),Re.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&Re.setValue(I,"batchingColorTexture",F._colorsTexture,Vt));let Bi=G.morphAttributes;if((Bi.position!==void 0||Bi.normal!==void 0||Bi.color!==void 0)&&it.update(F,G,Ti),(Ei||Dt.receiveShadow!==F.receiveShadow)&&(Dt.receiveShadow=F.receiveShadow,Re.setValue(I,"receiveShadow",F.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Fi.envMap.value=Mt,Fi.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null&&(Fi.envMapIntensity.value=N.environmentIntensity),Ei&&(Re.setValue(I,"toneMappingExposure",y.toneMappingExposure),Dt.needsLights&&$m(Fi,co),rt&&W.fog===!0&&Z.refreshFogUniforms(Fi,rt),Z.refreshMaterialUniforms(Fi,W,z,J,p.state.transmissionRenderTarget[E.id]),Vr.upload(I,vf(Dt),Fi,Vt)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Vr.upload(I,vf(Dt),Fi,Vt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Re.setValue(I,"center",F.center),Re.setValue(I,"modelViewMatrix",F.modelViewMatrix),Re.setValue(I,"normalMatrix",F.normalMatrix),Re.setValue(I,"modelMatrix",F.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let di=W.uniformsGroups;for(let xi=0,yh=di.length;xi<yh;xi++){let As=di[xi];Gt.update(As,Ti),Gt.bind(As,Ti)}}return Ti}function $m(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Km(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(E,N,G){let W=vt.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),vt.get(E.texture).__webglTexture=N,vt.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let G=vt.get(E);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};let Zm=I.createFramebuffer();this.setRenderTarget=function(E,N=0,G=0){C=E,A=N,T=G;let W=!0,F=null,rt=!1,pt=!1;if(E){let Mt=vt.get(E);if(Mt.__useDefaultFramebuffer!==void 0)St.bindFramebuffer(I.FRAMEBUFFER,null),W=!1;else if(Mt.__webglFramebuffer===void 0)Vt.setupRenderTarget(E);else if(Mt.__hasExternalTextures)Vt.rebindTextures(E,vt.get(E.texture).__webglTexture,vt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Lt=E.depthTexture;if(Mt.__boundDepthTexture!==Lt){if(Lt!==null&&vt.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(E)}}let Nt=E.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(pt=!0);let Ot=vt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ot[N])?F=Ot[N][G]:F=Ot[N],rt=!0):E.samples>0&&Vt.useMultisampledRTT(E)===!1?F=vt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ot)?F=Ot[G]:F=Ot,P.copy(E.viewport),L.copy(E.scissor),U=E.scissorTest}else P.copy(ft).multiplyScalar(z).floor(),L.copy(yt).multiplyScalar(z).floor(),U=Xt;if(G!==0&&(F=Zm),St.bindFramebuffer(I.FRAMEBUFFER,F)&&W&&St.drawBuffers(E,F),St.viewport(P),St.scissor(L),St.setScissorTest(U),rt){let Mt=vt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,Mt.__webglTexture,G)}else if(pt){let Mt=N;for(let Nt=0;Nt<E.textures.length;Nt++){let Ot=vt.get(E.textures[Nt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Nt,Ot.__webglTexture,G,Mt)}}else if(E!==null&&G!==0){let Mt=vt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Mt.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(E,N,G,W,F,rt,pt,At=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt){St.bindFramebuffer(I.FRAMEBUFFER,Mt);try{let Nt=E.textures[At],Ot=Nt.format,Lt=Nt.type;if(!It.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-W&&G>=0&&G<=E.height-F&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+At),I.readPixels(N,G,W,F,mt.convert(Ot),mt.convert(Lt),rt))}finally{let Nt=C!==null?vt.get(C).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(E,N,G,W,F,rt,pt,At=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=vt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&pt!==void 0&&(Mt=Mt[pt]),Mt)if(N>=0&&N<=E.width-W&&G>=0&&G<=E.height-F){St.bindFramebuffer(I.FRAMEBUFFER,Mt);let Nt=E.textures[At],Ot=Nt.format,Lt=Nt.type;if(!It.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Zt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Zt),I.bufferData(I.PIXEL_PACK_BUFFER,rt.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+At),I.readPixels(N,G,W,F,mt.convert(Ot),mt.convert(Lt),0);let me=C!==null?vt.get(C).__webglFramebuffer:null;St.bindFramebuffer(I.FRAMEBUFFER,me);let Le=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await rp(I,Le,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Zt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,rt),I.deleteBuffer(Zt),I.deleteSync(Le),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,G=0){let W=Math.pow(2,-G),F=Math.floor(E.image.width*W),rt=Math.floor(E.image.height*W),pt=N!==null?N.x:0,At=N!==null?N.y:0;Vt.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,pt,At,F,rt),St.unbindTexture()};let Jm=I.createFramebuffer(),jm=I.createFramebuffer();this.copyTextureToTexture=function(E,N,G=null,W=null,F=0,rt=null){rt===null&&(F!==0?(Lr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=F,F=0):rt=0);let pt,At,Mt,Nt,Ot,Lt,Zt,me,Le,Se=E.isCompressedTexture?E.mipmaps[rt]:E.image;if(G!==null)pt=G.max.x-G.min.x,At=G.max.y-G.min.y,Mt=G.isBox3?G.max.z-G.min.z:1,Nt=G.min.x,Ot=G.min.y,Lt=G.isBox3?G.min.z:0;else{let Bi=Math.pow(2,-F);pt=Math.floor(Se.width*Bi),At=Math.floor(Se.height*Bi),E.isDataArrayTexture?Mt=Se.depth:E.isData3DTexture?Mt=Math.floor(Se.depth*Bi):Mt=1,Nt=0,Ot=0,Lt=0}W!==null?(Zt=W.x,me=W.y,Le=W.z):(Zt=0,me=0,Le=0);let xe=mt.convert(N.format),Dt=mt.convert(N.type),Ae;N.isData3DTexture?(Vt.setTexture3D(N,0),Ae=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Vt.setTexture2DArray(N,0),Ae=I.TEXTURE_2D_ARRAY):(Vt.setTexture2D(N,0),Ae=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let ae=I.getParameter(I.UNPACK_ROW_LENGTH),Ti=I.getParameter(I.UNPACK_IMAGE_HEIGHT),lr=I.getParameter(I.UNPACK_SKIP_PIXELS),Ei=I.getParameter(I.UNPACK_SKIP_ROWS),co=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Se.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Se.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Nt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ot),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Lt);let Re=E.isDataArrayTexture||E.isData3DTexture,Fi=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let Bi=vt.get(E),di=vt.get(N),xi=vt.get(Bi.__renderTarget),yh=vt.get(di.__renderTarget);St.bindFramebuffer(I.READ_FRAMEBUFFER,xi.__webglFramebuffer),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,yh.__webglFramebuffer);for(let As=0;As<Mt;As++)Re&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.get(E).__webglTexture,F,Lt+As),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.get(N).__webglTexture,rt,Le+As)),I.blitFramebuffer(Nt,Ot,pt,At,Zt,me,pt,At,I.DEPTH_BUFFER_BIT,I.NEAREST);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||vt.has(E)){let Bi=vt.get(E),di=vt.get(N);St.bindFramebuffer(I.READ_FRAMEBUFFER,Jm),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,jm);for(let xi=0;xi<Mt;xi++)Re?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Bi.__webglTexture,F,Lt+xi):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Bi.__webglTexture,F),Fi?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,di.__webglTexture,rt,Le+xi):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,di.__webglTexture,rt),F!==0?I.blitFramebuffer(Nt,Ot,pt,At,Zt,me,pt,At,I.COLOR_BUFFER_BIT,I.NEAREST):Fi?I.copyTexSubImage3D(Ae,rt,Zt,me,Le+xi,Nt,Ot,pt,At):I.copyTexSubImage2D(Ae,rt,Zt,me,Nt,Ot,pt,At);St.bindFramebuffer(I.READ_FRAMEBUFFER,null),St.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Fi?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ae,rt,Zt,me,Le,pt,At,Mt,xe,Dt,Se.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Ae,rt,Zt,me,Le,pt,At,Mt,xe,Se.data):I.texSubImage3D(Ae,rt,Zt,me,Le,pt,At,Mt,xe,Dt,Se):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,rt,Zt,me,pt,At,xe,Dt,Se.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,rt,Zt,me,Se.width,Se.height,xe,Se.data):I.texSubImage2D(I.TEXTURE_2D,rt,Zt,me,pt,At,xe,Dt,Se);I.pixelStorei(I.UNPACK_ROW_LENGTH,ae),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ti),I.pixelStorei(I.UNPACK_SKIP_PIXELS,lr),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ei),I.pixelStorei(I.UNPACK_SKIP_IMAGES,co),rt===0&&N.generateMipmaps&&I.generateMipmap(Ae),St.unbindTexture()},this.initRenderTarget=function(E){vt.get(E).__webglFramebuffer===void 0&&Vt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Vt.setTextureCube(E,0):E.isData3DTexture?Vt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Vt.setTexture2DArray(E,0):Vt.setTexture2D(E,0),St.unbindTexture()},this.resetState=function(){A=0,T=0,C=null,St.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var Ou=new Map;function Ic(n){return Array.isArray(n)?n:(Ou.has(n)||Ou.set(n,new qt(n).toArray()),Ou.get(n))}function Te(n,t,e){return n=Ic(n),t=Ic(t),[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e]}var zu=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],m_=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],ta=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],Fp=n=>ta(n,1/(Math.hypot(...n)||1)),Bp=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],g_=[0,0],x_=[1,0],y_=[1,1],__=[0,1],ue=class{constructor(){this.p=[],this.c=[],this.tex=null}vertex(t,e,i){this.p.push(...t),this.c.push(...Ic(e)),i&&(this.tex||(this.tex=[]),this.tex.push(...i))}tri(t,e,i,s){let r=Ic(s);this.p.push(...t,...e,...i),this.c.push(...r,...r,...r)}quad(t,e,i,s,r){this.tri(t,e,i,r),this.tri(i,s,t,r)}panel(t,e,i,s,r="#ffffff",o=g_,a=x_,l=y_,c=__){this.vertex(t,r,o),this.vertex(e,r,a),this.vertex(i,r,l),this.vertex(i,r,l),this.vertex(s,r,c),this.vertex(t,r,o)}box(t,e,i,s,r,o,a,l=0){let c=Math.cos(l),h=Math.sin(l),u=(T,C,b)=>[t+(c*T*s+h*b*o)*.5,e+C*r*.5,i+(c*b*o-h*T*s)*.5],f=u(-1,-1,1),d=u(1,-1,1),m=u(1,1,1),x=u(-1,1,1),g=u(-1,-1,-1),p=u(1,-1,-1),_=u(1,1,-1),v=u(-1,1,-1),y=typeof a=="object"&&a.top,M=y?a.front:a,A=y?a.side:a;this.quad(f,d,m,x,M),this.quad(p,g,v,_,M),this.quad(d,p,_,m,A),this.quad(g,f,x,v,A),this.quad(x,m,_,v,y?a.top:a),this.quad(g,p,d,f,A)}rings(t,e,i=12,s=Math.PI/i){let r;for(let o=0;o<t.length;o++){let[a,l,c=l,h=0,u=0]=t[o],f=[];for(let d=0;d<i;d++){let m=d*2*Math.PI/i+s;f.push([h+l*Math.sin(m),a,u+c*Math.cos(m)])}if(r)for(let d=0;d<i;d++){let m=(d+1)%i,x=typeof e=="function"?e(o-1,d):e;x&&this.quad(r[d],r[m],f[m],f[d],x)}if(o===0||o===t.length-1)for(let d=2;d<i;d++){let m=typeof e=="function"?e(o===0?0:o-1,d):e;m&&this.tri(f[0],f[o?d-1:d],f[o?d:d-1],m)}r=f}}ball(t,e,i,s,r,o,a,l=10,c=6){let h=[];for(let u=0;u<=c;u++){let f=(u/c-.5)*Math.PI;h.push([e+r*Math.sin(f),s*Math.cos(f),o*Math.cos(f),t,i])}this.rings(h,a,l)}pipe(t,e,i,s,r=6,o=i){let a=Fp(m_(e,t)),l=Fp(Bp(a,Math.abs(a[2])>.92?[1,0,0]:[0,0,1])),c=Bp(l,a),h,u;for(let f=0;f<=r;f++){let d=f*Math.PI*2/r,m=zu(ta(l,Math.cos(d)),ta(c,Math.sin(d))),x=zu(t,ta(m,i)),g=zu(e,ta(m,o)),p=typeof s=="function"?s(f,m):s;f&&(this.quad(h,x,g,u,p),this.tri(t,x,h,p),this.tri(e,u,g,p)),h=x,u=g}}geometry(t=!1){let e=new Si;if(e.setAttribute("position",new si(this.p,3)),e.setAttribute("color",new si(this.c,3)),this.tex&&e.setAttribute("uv",new si(this.tex,2)),t){e.computeVertexNormals();let i=new Map,s=e.attributes.normal,r=s.array.slice();for(let o=0;o<this.p.length;o+=3){let a=this.p.slice(o,o+3).map(l=>Math.round(l*1e5)).join(",");i.has(a)||i.set(a,[]),i.get(a).push(o)}for(let o of i.values())for(let a of o){let l=0,c=0,h=0;for(let f of o)r[a]*r[f]+r[a+1]*r[f+1]+r[a+2]*r[f+2]<.48||(l+=r[f],c+=r[f+1],h+=r[f+2]);let u=Math.sqrt(l*l+c*c+h*h)||1;s.setXYZ(a/3,l/u,c/u,h/u)}}return e.computeBoundingSphere(),e}mesh(t,e){let i=new Ie(this.geometry(!t.isMeshBasicMaterial),t);return e&&e.add(i),i}};function Di(n,t=0,e=0,i=0){let s=new ti;return n.add(s),s.position.set(t,e,i),s}function hi(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new No(i);return s.colorSpace=Xe,s}function Ze(n,t,e){n.beginPath();for(let i=0;i<e.length;i+=2)n.lineTo(e[i],e[i+1]);n.closePath(),n.fillStyle=t,n.fill()}var ds=new k,v_=(n,t)=>t,Wr=class{constructor(t){this.root=t?Di(t):new ti,this.mount={side:new k,up:new k,back:new k,work:new k,axes:new he},this.slope=Di(this.root),this.roll=Di(this.slope),this.center=Di(this.roll,0,.84),this.spin=Di(this.center),this.frame=Di(this.spin,0,-.84),this.deck=Di(this.frame),this.rig=Di(this.frame),this.body=Di(this.rig),this.head=Di(this.body,0,.556,.02),this.head.scale.set(.82,.86,.84),this.limbs=[-1,1].map(e=>({s:e,hip:new k,knee:new k,ankle:new k(e*.324,.203,-.023),shoulder:new k,elbow:new k,wrist:new k})),this.slide=this.tilt=this.lean=this.rise=0}onTrack(t){let{side:e,up:i,back:s,work:r,axes:o}=this.mount,{lo:a,t:l}=cr(t.rail,t.grind.distance),c=t.rail.path[a],h=t.rail.path[a+1];e.fromArray(c.side).lerp(r.fromArray(h.side),l).normalize(),i.fromArray(c.up).lerp(r.fromArray(h.up),l),s.crossVectors(e,i).normalize(),i.crossVectors(s,e),this.root.quaternion.setFromRotationMatrix(o.makeBasis(e,i,s)),this.root.position.set(t.x,t.course.slope(t.s)+t.h,-t.s).addScaledVector(i,.056)}update(t,e){let i=e>=2?v_:Yt,s=t.course,r=t.air,o=t.grind,a=t.pipe,l=Math.atan((s.center(t.s+1)-s.center(t.s-1))/2),c=t.ramp?s.objects[t.ramp.id]:null,h=(s.slope(t.s+1)-s.slope(t.s-1))*.5,u=0;c&&(u=c.height*(1.75+1.5*(t.s-c.s)/c.len)/c.len),t.rail&&!a&&!t.rail.stunt&&(u=(nn(t.rail,t.s+.16)-nn(t.rail,t.s-.16))/.32);let f=t.rail?.bridge?o.pitch:a?Math.atan(h)+(r?Math.cos(a.angle)*K(t.vh*.013,-.1,.39):0):r?K(t.vh*.023,-.24,.32):Math.atan(h+u);this.slide=i(this.slide,t.rail?1:0,19,e),this.rise=i(this.rise,r?1:0,14,e),this.tilt=i(this.tilt,f,18,e);let d=(s.bank(t.x+.1,t.s)-s.bank(t.x-.1,t.s))*5;this.lean=a?a.angle-.045*t.turn*Math.cos(a.angle):i(this.lean,r?t.turn*.09:Math.atan(d)-t.turn*.215,11,e);let m=Math.sin(t.time*5.3),x=Math.abs(t.turn),g=(1-this.rise)*(1-this.slide),p=t.turn*g,_=o?.yaw?K(o.yaw,-.68,.68):0,v=Uf(r||o),y=v?.id,M=v?.weight||0,A=v?.theta||0,T=y&&y!=="barrel"?M:0,C=(r?.gripPose||o?.gripPose||0)*(1-T),b=o?.press||(r?.entryPress||0)*Math.exp(-13*(r?.t||0)),S=a?a.crouch:t.ramp?.pop?.32:0,P=r?Math.max(0,1-(r.t-r.kickTime)*2.8):0,L=y==="hand"||y==="super"||y==="rocket",U=Number.isFinite(t.squat)?t.squat:0,H=K(.13+t.tuck*.41+x*.21+.42*this.rise+.37*C+.63*U+S+Math.abs(b)*.22+P*.18-(L?.49:.11)*M,0,1),q=r?.edge||0,O=this.slide,J=(a?1.78-t.turn*1.29:2.01-t.turn*.97)+.085*Math.sin(t.time*1.6)+t.brake*.78,z=a?.angle||0;if(this.root.position.set(s.center(t.s)+t.x-.066*Math.sin(z),s.slope(t.s)+t.h+.056*Math.cos(z),-t.s),t.rail?.stunt)this.onTrack(t),this.slope.rotation.x=this.roll.rotation.z=0;else{let X=-l+(o?.yaw||(r?.railYaw?r.railYaw*Math.exp(-10*r.t):0));this.root.rotation.set(0,X,0),this.slope.rotation.x=this.tilt,this.roll.rotation.z=this.lean}let Q=y==="barrel"?A:y==="vortex"?A*2:0,et=r?.spin.duration&&r?.flip.duration?Math.sin(r.flip.angle*.5)*.53:0;this.center.rotation.set((r?.flip.angle||0)+q*.38+(y==="vortex"?.82*M:0),0,C*.34*(1-O)+this.rise*.13*Math.sin((r?.t||0)*4)+Q+et,"ZXY"),this.frame.rotation.set(0,0,b*.45),this.frame.position.set(b*.26,-.84+Math.abs(Math.sin(b*.45))*.65,0),this.spin.rotation.y=Qt(J,Math.PI-.08,t.rail?.loop?O*.21:O)+(r?.spin.angle||o?.spin.angle||0)+this.rise*(.35+C*.31)+q*.84+(y==="vortex"?A:0);let{rig:ft,deck:yt}=this;yt.position.set(0,0,0),yt.rotation.set(0,0,0,"YXZ"),ft.position.set(0,0,0),ft.rotation.set(0,0,0,"ZXY");let Xt=0;if(y==="barrel")this.spin.rotation.y+=.42*M;else if(y==="kick")yt.position.y=-.32*M,yt.rotation.x=A*2,yt.rotation.z=.19*M,ft.position.y=.19*M;else if(y==="heli")yt.position.y=-.31*M,yt.rotation.y=A*3,ft.position.y=.21*M;else if(y==="orbit")yt.position.set(Math.sin(A)*1.17*M,(.63+.23*Math.sin(A*2))*M,Math.cos(A)*1.19*M),yt.rotation.set(A*2,A,.59*Math.sin(A),"YXZ"),ft.position.y=.17*M;else if(y==="super")ft.rotation.z=-1.49*M,ft.position.set(-1.08*M,1.11*M,0),yt.position.set(.99*M,.54*M,.1*M),yt.rotation.z=.1*M;else if(y==="hand"){let X=v.t,nt=zt(K(Math.min(X,1-X)*3.13,0,1)),Et=X<.5?nt*Math.PI:oi-nt*Math.PI;ft.rotation.z=Et,ft.position.set(.924*Math.sin(Et),.924*(1-Math.cos(Et))+.25*Math.sin(Et)**2,0),Xt=nt}else y==="rocket"?(ft.position.set(-.26*M,.21*M,0),ft.rotation.z=.15*M,yt.position.set(.59*M,.76*M,.15*M),yt.rotation.z=1.51*M):y==="vortex"&&(yt.position.y=-.26*M,yt.rotation.y=-A*2,yt.rotation.x=A*2,ft.position.y=.18*M);let Kt=.88-.31*H+.009*m,Ft=-.075-.115*H+t.turn*.046,Y=-.012-p*.079-t.brake*.09;this.body.position.set(Y,Kt,Ft),this.body.rotation.set(.24+.46*H+t.turn*.073-.28*Xt,.53-.22*C-.46*Xt+p*.13,-.09-p*.16+_*.18,"YXZ"),this.head.rotation.set(-.19-.34*H,.74-t.turn*.29+_*.34,.04-t.turn*.075,"YXZ"),this.body.updateMatrix();for(let X of this.limbs){let nt=X.s;X.hip.set(Y+.138*nt,Kt-.015,Ft-.061*nt),X.knee.set(.292*nt+Y*.44,Kt*.45+.164,.114+.168*H-.09*nt);let Et=r?.grip==="Melon"||r?.grip==="Stalefish",gt=r?.grip==="Tail grab"||r?.grip==="Nose grab",Bt=(r?.grip==="Tail grab"||r?.grip==="Melon"?-1:1)===nt?C:0,ve=.154*O+.14*this.rise;X.shoulder.set(.216*nt,.377,0).applyMatrix4(this.body.matrix),X.wrist.set(Qt(nt*(.59+ve-t.tuck*.28)-.15*t.tuck-.105*x,(gt?.8:.06)*nt,Bt),Qt(Kt+.017+.069*m*nt+.14*t.turn*nt+ve*1.93+_*nt*.21+(nt<0?.21*C:0)-.09*t.tuck,.08,Bt),Qt(nt<0?.087:.25,Et?-.174:.185,Bt)),Xt&&X.wrist.lerp(ds.set(.31*nt,1.672,0),Xt),y==="super"&&nt===1&&X.wrist.lerp(ds.set(.6,1.78,.16),M),y==="rocket"&&nt===1&&X.wrist.lerp(ds.set(.723,1.19,.16),M),ds.subVectors(X.wrist,X.shoulder);let I=ds.length();ds.normalize(),X.elbow.set(nt*(.47+.27*Bt),-.61+t.tuck*.34+Xt,.42*Bt-.72),X.elbow.addScaledVector(ds,-ds.dot(X.elbow)).normalize();let se=Math.sqrt(Math.max(4e-4,.342**2-(I*.5)**2));X.elbow.multiplyScalar(se).addScaledVector(X.shoulder,.49).addScaledVector(X.wrist,.51)}}};var ri=k,Ee=[],ra=[];function ei(n,t){return Ee.push(n),ra.push(t),Ee.length-1}var $r=[ei(9,.15),ei(9,.15)],Dc=[ei(7,.145),ei(7,.145)],ea=ei(6,.211),cn=ei(5,.19),Uc=[ei(1.9,.101),ei(1.9,.101)],oa=[ei(1.1,.107),ei(1.1,.107)],ms=[ei(5.7,.136),ei(5.7,.136)],ps=[ei(3.2,.102),ei(3.2,.102)],Vp=[ei(1,.085),ei(1,.085)],Gu=[ei(.8,.056),ei(.8,.056)],Gp=Ee.reduce((n,t)=>n+t,0),Op=()=>Ee.map(()=>new ri),Nn=new ri,kn=new ri,ln=new ri,qr=new ri,ia=new He,na=new He,M_=new Ii;function Wp(n,t){let e=t.map(c=>new ri(...c)),i=n.reduce((c,h)=>c+Ee[h],0),s=new ri;n.forEach((c,h)=>s.addScaledVector(e[h],Ee[c]/i));let r=new Ht().set(0,0,0,0,0,0,0,0,0),o=e.map(c=>c.sub(s)),a=o.map(()=>new ri);o.forEach(({x:c,y:h,z:u},f)=>{let d=Ee[n[f]],m=new Ht().set(h*h+u*u,-c*h,-c*u,-c*h,c*c+u*u,-h*u,-c*u,-h*u,c*c+h*h);for(let x=0;x<9;x++)r.elements[x]+=d*m.elements[x]}),r.invert();function l(c,h){h.set(0,0,0);for(let u=0;u<n.length;u++)h.addScaledVector(c[n[u]],Ee[n[u]]/i);return h}return{put(c,h,u){for(let f=0;f<n.length;f++)c[n[f]].copy(o[f]).add(s).applyQuaternion(h).add(u)},position(c,h,u){return l(c,u).sub(Nn.copy(s).applyQuaternion(h))},project(c,h){l(c,ln),qr.set(0,0,0);for(let u=0;u<n.length;u++){let f=n[u],d=a[u].copy(o[u]).applyQuaternion(h);kn.subVectors(c[f],ln),qr.addScaledVector(Nn.crossVectors(d,kn),Ee[f])}ia.copy(h).conjugate(),qr.applyQuaternion(ia).applyMatrix3(r).applyQuaternion(h),na.set(qr.x*.5,qr.y*.5,qr.z*.5,1).normalize(),h.premultiply(na).normalize();for(let u=0;u<n.length;u++)c[n[u]].copy(a[u]).applyQuaternion(na).add(ln)}}}var kc=Wp([...$r,...Dc,ea],[[-.149,-.015,0],[.149,-.015,0],[-.216,.377,0],[.216,.377,0],[0,.197,0]]),Nc=Wp([...ps,...Vp,...Gu],[[-.324,.203,-.023],[.324,.203,-.023],[-.842,.123,0],[.842,.123,0],[0,.064,-.14],[0,.064,.14]]),Vu=[];function Ne(n,t,e,i=e,s=1){Vu.push({a:n,b:t,lo:e,hi:i,stiffness:s,share:Ee[t]/(Ee[n]+Ee[t])})}for(let n=0;n<2;n++){let t=$r[n],e=Dc[n],i=ms[n],s=ps[n],r=Uc[n],o=oa[n];Ne(t,s,.345,.776),Ne(e,o,.205,.681),Ne(t,cn,.656,.739),Ne(e,cn,.341,.428),Ne(i,ps[1-n],.61,.93),Ne(i,ea,.352,.635),Ne(i,cn,.39,1.17),Ne(r,ea,.29,.64),Ne(r,t,.245,.75),Ne(o,ea,.302,1),Ne(o,cn,.296,1.14),Ne(o,t,.245,1.08),Ne(o,i,.235,1.47),Ne(t,i,.404),Ne(i,s,.388),Ne(e,r,.342),Ne(r,o,.342)}Ne(ms[0],ms[1],.326,.776);Ne(ea,cn,.445,.54);Ne(cn,Gu[1],.48,1.68);Ne(cn,Gu[0],.48,1.68);var Xr=new ri,Hu=new ri,Lc=new ri;function qp(n){let t=n.p;Xr.set(0,1,0).applyQuaternion(n.deck),Hu.set(0,0,1).applyQuaternion(n.deck),Lc.set(1,0,0).applyQuaternion(n.deck);for(let e=0;e<2;e++){let i=t[ms[e]],s=t[ps[e]],r=t[$r[e]];kn.subVectors(i,s);let o=Nn.addVectors(r,s).multiplyScalar(.5).sub(i).dot(Hu);Nn.copy(Xr).multiplyScalar(Math.max(0,.16-kn.dot(Xr))*.56).addScaledVector(Lc,K(kn.dot(Lc),-.145,.145)-kn.dot(Lc)).addScaledVector(Hu,Math.max(0,o+.056)*.52);let a=Ee[ps[e]]/(Ee[ps[e]]+Ee[ms[e]]);i.addScaledVector(Nn,a),s.addScaledVector(Nn,a-1);let l=kn.subVectors(r,s).dot(Xr);if(l<.17){let c=(.17-l)*.093;r.addScaledVector(Xr,c),s.addScaledVector(Xr,-c*Ee[$r[e]]/Ee[ps[e]])}}for(let e=0;e<Vu.length;e++){let{a:i,b:s,lo:r,hi:o,share:a,stiffness:l}=Vu[e],c=kn.subVectors(t[s],t[i]),h=c.length();if(!h||h>=r&&h<=o)continue;let u=(1-(h<r?r:o)/h)*l;t[i].addScaledVector(c,u*a),t[s].addScaledVector(c,u*(a-1))}kc.project(t,n.body),Nc.project(t,n.deck)}function Xp(n,t,e=0){let{course:i,x:s,s:r,pipe:o}=n,a=o?0:Math.atan((i.center(r+1)-i.center(r-1))*.5),l=o?n.h:i.bank(s,r),c=n.gradeAt(r),h=o?o.angle:Math.atan((i.bank(s+.13,r)-i.bank(s-.13,r))/.26);if(!o)for(let d=n.first;d<i.objects.length;d++){let m=i.objects[d];if(m.s-r>36)break;if(m.type!=="ramp"||r>m.s||m.s-r>m.len||Math.abs(s-m.x)>m.w*.5+yn)continue;let x=vi(m,r,s);x<=l||(c+=(x-vi(m,r-.12,s))/.12,h=Math.atan((vi(m,r,s+.12)-vi(m,r,s-.12))/.24),l=x)}let u=Math.atan(c),f=e&&!o?4*e:1/0;return t.bank=K(h,(t.bank||0)-f,(t.bank||0)+f),t.pitch=K(u,(t.pitch||0)-f,(t.pitch||0)+f),t.surface.setFromEuler(M_.set(t.pitch,-a,t.bank,"YXZ")),l}var sa;function S_(n,t){let e=sa??(sa=new Wr);e.update(n,2),e.root.updateMatrixWorld(!0);let i=new ri(n.course.center(n.s)+n.x,n.course.slope(n.s)+n.h,-n.s),s=t.surface.clone().conjugate(),r=(l,c)=>l.applyMatrix4(c.matrixWorld).sub(i).applyQuaternion(s);e.rig.getWorldQuaternion(t.deck).premultiply(s),e.body.getWorldQuaternion(t.body).premultiply(s),Nc.put(t.p,t.deck,r(new ri,e.rig)),kc.put(t.p,t.body,r(new ri,e.body)),r(t.p[cn].set(0,.155,.024),e.head),e.limbs.forEach((l,c)=>{r(t.p[Uc[c]].copy(l.elbow),e.rig),r(t.p[oa[c]].copy(l.wrist),e.rig),r(t.p[ms[c]].copy(l.knee),e.rig)});for(let l=0;l<12;l++)qp(t);let o=-1/0,a=0;for(let l=0;l<Ee.length;l++){let c=ra[l]-t.p[l].y;c>o&&(o=c,a=l)}for(let l of t.p)l.y+=o;return a}function Yr(n,t){t.set(0,0,0);for(let e=0;e<Ee.length;e++)t.addScaledVector(n[e],Ee[e]/Gp);return t}function zp(n){let t=0;for(let e=0;e<Ee.length;e++)t+=Ee[e]*n[e].lengthSq();return t}function Yp(n,t,e,i,s=!1){let r=t.p[e].clone();return r.y=-t.clearance,r.applyQuaternion(t.surface),r.add(Nn.set(n.course.center(n.s)+n.x,n.course.slope(n.s)+n.h,-n.s)),{time:t.age,position:r,surface:t.surface,power:i,board:e>=ps[0],rail:s}}function $p(n,t){let e=n.air,i=n.pipe,s=e?.approach?.rail,r=Math.max(0,-n.vh),o=n.speed,a=e?.flip.duration?e.flip.sign:0,l=e?.spin.duration?e.spin.sign:0,c=Math.sign(t?n.x-t.x:s?-s.dir:n.vx||n.turn||e?.spin.sign||1)||1,h=a?.12+.13*(1-Math.cos(e.flip.angle)):l?.06+.12*Math.sin(e.spin.angle)**2:e?.special?.17:0,u=K(.016*(o-8)+.023*(r-4)+.098*(e?.edge||0)+h+(t?.31:s?.15:0),.08,1),f=.98+u*2.04,d=Math.abs(n.x)>10?-Math.sign(n.x):c,m={p:Op(),v:Op(),body:new He,deck:new He,surface:new He,cameraSide:d,severity:u,side:c,duration:f,age:0,distance:0,bounces:0,clearance:0},x=Xp(n,m);i||(n.h=Math.max(x,n.h),m.clearance=n.h-x);let g=S_(n,m);m.contacts=[Yp(n,m,g,.55+.45*u,!!s)];let p=i&&!s,_=t?K((n.x-t.x)*3,-4,4)+c*.74:n.vx*.72+c*.72,v=p?-Math.sign(i.angle)*K(r*.63,6,18):s?-s.dir*5.5:K(_,-7,7),y=Math.max(6,o*(t?.38:.79)),M=1.12+4.68*u,A=e?.flip.count&&e.edge?e.flip.sign:0,T=(a||A||-1)*(5.35+u*7.3),C=(p?Math.sign(i.angle):c)*(2.15+u*4.3),b=new ri(T,(l||c)*(l?5.4:1.6+u*2.2),C);m.centroid=Yr(m.p,new ri);for(let S=0;S<Ee.length;S++){let P=m.v[S].crossVectors(b,kn.subVectors(m.p[S],m.centroid));P.x+=v,P.y+=M,P.z-=y}for(let S=0;S<2;S++){let P=S?1:-1;m.v[oa[S]].addScaledVector(Nn.set(P*2.8,1.65-P*c,c*2.5),.55+u)}return n.fall=m,n.crash=f,n.speed=y,n.vx=p?0:v,n.vh=0,m}function w_(n,t,e,i){let{p:s,v:r}=t,o=zp(r),a=-1,l=0;for(let x=0;x<8;x++){for(let g=0;g<s.length;g++){let p=s[g],_=ra[g]-p.y-t.clearance;if(_<=0)continue;let v=-r[g].y;v>l&&(l=v,a=g),p.y+=_;let y=e.p[g].x-p.x,M=e.p[g].z-p.z,A=Math.min(1,_*(g>=Vp[0]?.68:.29)/Math.max(1e-5,Math.sqrt(y*y+M*M)));p.x+=y*A,p.z+=M*A}qp(t)}let c=-Yr(r,ln).y,h=0;for(let x=0;x<s.length;x++)h=Math.max(h,ra[x]-s[x].y-t.clearance),r[x].subVectors(s[x],e.p[x]).multiplyScalar(1/i);if(h>0)for(let x of s)x.y+=h;let u=t.contacts.at(-1).time,f=t.duration-t.age,d=a>=0&&l>2.55&&t.age-u>=.125&&f>.32;if(a>=0){let x=K((l-1)*.086,.18,1),g=Yr(r,ln).y,p=d&&c>1?c*(.26+.23*t.severity)+.47*x:g,_=Math.max(-c,Math.min(4.3,1.22+.58*Math.max(0,c),Math.max(.2,(f-.43)*4.1))),v=Math.min(_,Math.max(p,g))-g;for(let y of r)y.y+=v;d&&(t.contacts=[...e.contacts,Yp(n,t,a,x)],t.bounces++)}let m=zp(r);if(m>o){Yr(r,ln);let x=Gp*ln.lengthSq(),g=Math.sqrt(Math.max(0,o-x)/Math.max(1e-6,m-x));for(let p of r)p.sub(ln).multiplyScalar(g).add(ln)}}function T_(n,t,e,i){let s=n.pipe;if(s.skidFrom!=null){s.slideToWall(n);return}let r=s.direction,o=(s.ending?-1.1:Ut.flat)-s.q*r,a=Math.min(Math.max(1,e*r),Math.max(0,o/.25));s.q+=r*a*i,s.speed=a;let{x:l,h:c,angle:h}=_i(s.q);s.angle=h,s.energy=a*a/(2*Ce)+c-Ut.radius,n.x=l+s.offset,n.h=c,n.vx=r*a*Math.cos(h),n.vh=r*a*Math.sin(h)}function E_(n,t,e){let i=n.fall,s=Yr(t.v,ln),r=s.x,o=s.y,a=K(-s.z,5.8,32);if(!n.pipe&&n.course.megaPark)for(let g of n.course.gaps)g.s>=n.s&&(a=Math.min(a,Math.max(0,g.s-n.s-.6)/Math.max(e,t.duration-t.age+.055)));let l=zt(K((t.age-t.duration+.63)/.63,0,1)),c=l*.18,h=Math.exp(-e*(.23+3.7*l)),u=a*e,f=r*e;for(let g=0;g<t.p.length;g++){let p=t.p[g],_=t.v[g];p.x-=f,p.z+=-s.z*e,_.x=(_.x-r)*h+r*(1-c),_.y=(_.y-o)*h+o,_.z=(_.z-s.z)*h-a,_.clampLength(0,46)}let d=n.x,m=n.h;if(n.speed=a,n.s+=u,n.pipe)T_(n,t,r,e);else{let g=n.x+f*Math.cos(t.bank);if(n.x=K(g,-n.course.half+.05,n.course.half-.05),Math.abs(g)>n.course.half-.05)for(let p of t.v)p.x-=r*1.25;n.vx=(n.x-d)/e}let x=Xp(n,t,e);if(!n.pipe){if(i.clearance>0){let g=0;for(let p=0;p<t.p.length;p++)g=Math.max(g,ra[p]-t.p[p].y);n.h-=g;for(let p of t.p)p.y+=g}t.clearance=n.h-x>(i.clearance?.08:.18)?n.h-x:0,n.h=x+t.clearance,t.clearance&&t.duration-i.age<.57&&(t.duration+=e)}t.distance=i.distance+Math.hypot(n.x-d,n.h-m,u),t.centroid=Yr(t.p,new ri)}var Hp=.55;function A_(n,t){let e=n.fall;if(n.crash>=Hp||!n.crash)return;let i=zt(n.crash/Hp),s=1-i/(t.recovery?.weight??1),r=K((n.crash-.3)/.25,0,1);function o(f,d,m,x){return na.copy(d).invert().premultiply(m),ia.identity().slerp(na,r),f.clone().premultiply(ia).slerp(x,s)}sa.update(n,2);let a=sa.rig.getWorldQuaternion(new He).premultiply(ia.copy(e.surface).invert()),l=o(t.recovery?.deck||t.deck,t.deck,e.deck,a),c=t.deck.clone().invert().multiply(t.body),h=e.deck.clone().invert().multiply(e.body),u=o(t.recovery?.body||c,c,h,sa.body.quaternion);e.recovery={weight:i,deck:l,body:u}}function Kp(n,t){let e=n.fall,i={...e,age:e.age+t,p:e.p.map(l=>l.clone()),v:e.v.map(l=>l.clone()),deck:e.deck.clone(),body:e.body.clone(),surface:e.surface.clone()},s=Ce*Math.cos(i.pitch),r=n.pipe&&Math.abs(i.bank)>.001&&n.pipe.skidFrom==null?n.pipe.speed**2/Ut.radius:0,o=Nn.set(-s*Math.sin(i.bank),-s*Math.cos(i.bank)-r,Ce*Math.sin(i.pitch)),a=Math.exp(-.36*t);for(let l=0;l<Ee.length;l++)i.v[l].multiplyScalar(a).addScaledVector(o,t),i.p[l].addScaledVector(i.v[l],t);w_(n,i,e,t),E_(n,i,t),n.fall=i,n.crash=Math.max(0,i.duration-i.age),n.shield=Math.max(n.shield,n.crash+.75),n.turn=Yt(n.turn,0,6,t),n.squat=.78*zt(K((.62-n.crash)/.32,0,1)),n.rebound=0,A_(n,e),i.bounces>e.bounces&&n.emit("tumble",i.contacts.at(-1)),n.crash||(n.fall=null,n.vh=n.pipe?n.vh:0,n.impact=.19)}var Zp=5.8,Wu=6,Jp=8,wi=1/120,Kr=class{constructor(t,e=()=>{},i="chill"){this.course=t,this.difficulty=_n.includes(i)?i:"chill",this.pipe=t.pipe?new dr(t):null,this.flow=t.city?Xf():null,this.emit=e,this.time=0,this.x=this.s=this.h=this.vx=this.vh=0,this.speed=this.boardSpeed=11,this.steer=this.tuck=this.brake=this.turn=this.pump=0,this.tour=0,this.squat=0,this.rebound=0,this.air=this.grind=this.rail=this.ramp=null,this.crash=this.shield=this.impact=this.boost=0,this.fall=null,this.fallReason="",this.energy=this.rush=this.combo=this.chain=this.score=0,this.stats={best:0,jumps:0,tricks:0,spins:0,flips:0,grabs:0,airTime:0,rails:0,railTricks:0,rings:0,bolts:0,crashes:0,perfectLandings:0,specials:0,rushes:0,bestName:"",bestMove:0,bestList:[],combo:0,boosts:0,topSpeed:0},this.parkStats=t.megaPark?{loops:0,spirals:0,gold:0,gaps:0,perfect:0}:null,this.finished=!1,this.tail=0,this.taps=Object.fromEntries(["jump",...Is].map(s=>[s,0])),this.collected=new Set,this.first=0,this.bankLock=0,this.bank={pool:0,links:0,queued:!1,best:0,total:0,count:0},this.lastName="",this.stale=0,this.spent=Object.fromEntries(Is.map(s=>[s,!1])),this.lastBolt=-50,this.boltStreak=0}get endless(){return!!this.flow||!!this.pipe?.endless}get bankMultiplier(){return Math.min(Jp,this.bank.links)}get atStake(){return this.bank.pool*this.bankMultiplier}settleBank(t="manual"){let e=this.bank,i=this.atStake,s=e.links;e.pool=e.links=0,e.queued=!1,i&&(t==="miss"?this.emit("bankLost",{pts:i,links:s}):(this.score+=i,e.total+=i,e.best=Math.max(e.best,i),e.count++,this.emit("banked",{pts:i,links:s,reason:t})))}press(t,e){if(!(this.finished||this.crash)){if(this.air&&Gn(this)&&(t==="down"&&Cf(this,Is.some(i=>e?.[i])),Is.includes(t)&&vh(this.air,this.remainingAir)),t==="bank"){this.air||this.rail?this.bank.queued=!this.bank.queued:this.settleBank();return}if(t==="grind"){this.pipe?.multi?this.pipe.requestRail(this):this.flow&&(this.flow.armed=!this.flow.armed);return}if(t==="jump"&&this.rail?.bridge&&(this.grind.hopOnJump=e&&!!e.grind),t==="jump"&&this.air?.approach){this.air.charged||this.emit("railCharge"),this.air.charged=!0;return}if(this.pipe&&(t==="left"||t==="right")&&this.pipe.steer(this,t==="left"?-1:1),t in this.spent&&(this.spent[t]=!1),!(t==="jump"&&this.air&&(this.air.boosted||this.remainingAir<.065))){if(this.air&&(qn[t]||t==="wild")){if(this.difficulty==="pro"&&this.air.special)return;this.air.queue.length<(Gn(this)?1:4)&&this.air.queue.push(t)}else if(t in this.taps){let i=this.air&&["front","flip","spin"].includes(t),s=this.pipe&&!this.air&&!this.rail&&this.pipe.sweetSpot;this.taps[t]=t==="jump"?.16:s?1.45:i?this.difficulty==="pro"?.12:.83:.37}}}}gradeAt(t){let e=this.course;return .5*(e.slope(t+1)-e.slope(t-1))}get velocity(){return Math.round(this.boardSpeed*3.6)}get timer(){return this.chain/Zp}get multiplier(){return Math.max(1,this.combo)*(this.rush?2:1)}get remainingAir(){let t=this.pipe?Ut.radius:this.air?.surface??this.course.bank(this.x,this.s),e=this.vh-(this.air?.rise||0),i=this.pipe?this.h-t:Math.max(0,this.h-t);return(e+Math.sqrt(Math.max(0,e*e+2*Ce*i)))/Ce}gain(t){this.rush>0||this.finished||(this.energy=Math.min(1,this.energy+t),this.energy>=1&&(this.rush=Wu,this.stats.rushes++,this.energy=0,this.emit("rush")))}award(t,e,i={}){i.plain||(this.combo=Math.min(this.pipe||this.flow?10:5,this.combo+1),this.chain=Zp),this.stats.best=Math.max(this.stats.best,this.combo);let s=Math.round(e*this.multiplier);if(this.score+=s,i.wall&&i.moves&&(this.pipe.points+=s,this.pipe.bestPoints=Math.max(this.pipe.bestPoints,this.pipe.points)),s>this.stats.bestMove&&(this.stats.bestMove=s,this.stats.bestName=t,this.stats.bestList=i.parts||[t]),this.emit("score",{name:t,pts:s,multiplier:this.multiplier,...i}),i.wall&&i.moves){let r=i.wall.count;(r===3||r%5===0||r===this.pipe.walls)&&this.emit("linked",i.wall)}}launch(t,e,i=!1,s=null){this.rail=this.grind=this.ramp=null,this.air=Ua(t,i),bh(this.air),this.pipe||(this.air.s=this.s,this.air.gradeSpeed=this.speed*this.gradeAt(this.s)),this.air.velocity=e,this.vh=e,this.taps.jump=0,this.impact=0,s?this.emit("railPop",s):(this.stats.jumps++,this.emit("jump",{kind:t,pop:i}))}airBoost(){let t=this.air;if(!t||t.approach||t.boosted||t.t<.1||this.remainingAir<.065)return;t.boosted=!0,t.kickTime=t.t,this.pipe&&this.vh<0&&(t.recoveryAngle=this.pipe.angle),this.taps.jump=0;let e=this.pipe?Ut.radius+Ut.boostedMax:t.gap?47:t.kind==="xl"?21:14.8,i=Math.sqrt(Math.max(0,2*Ce*(e-this.h))),s=this.vh;this.vh=Math.max(this.vh,Math.min(i,Math.max(7.35,this.vh+4.25))),this.vh>s&&bh(t),this.stats.boosts++,this.emit("airBoost")}countTricks(t){this.stats.spins+=t.spin.count,this.stats.flips+=t.flip.count,this.stats.grabs+=t.grabs.length,this.stats.specials+=t.tricks.length}land(){let t=this.air,e=t.spin.count,i=t.flip.count,s=t.combo;if(this.flow&&!s&&!t.pop&&t.t<.48&&!this.pipe&&!t.gap){this.air=null,this.vh=0;return}let r=Da(this);if(Ps(r)){this.wipeout(r);return}let o=r==="perfect";o&&this.stats.perfectLandings++;let a=mo(t),l=a.join(" + "),c=wh(t);this.countTricks(t),this.stats.railTricks+=t.entry?.railMoves??t.entry?.count??0,this.stats.tricks+=s,this.stats.combo=Math.max(this.stats.combo,s);let h=Math.abs(this.vx)<4.5&&!t.flip.duration&&!t.spin.duration&&!t.special,u=s>0&&l!==this.lastName;t.entry?.stunt&&(this.stats.rails++,this.parkStats[t.entry.stunt.loop?"loops":"spirals"]++,t.entry.sweet&&this.parkStats.gold++),t.gap&&(this.parkStats.gaps++,t.rings===3&&this.parkStats.perfect++);let f=this.pipe?.link(this,t,h,u);if(this.flow&&Yf(this,t),!f&&!this.parkStats&&(e&&(this.spent.spin=!0),i&&(this.spent.flip=this.spent.front=!0),t.grip&&(this.spent.grab=!0),t.tricks.length)){this.spent.wild=!0;for(let p of t.tricks)this.spent[p.id]=!0}this.stale=s&&!u?Math.min(3,this.stale+1):0;let d=f?f.scale:t.kind==="ollie"?.36:t.kind==="bank"?.78:1,m=t.gap?t.rings*350+(t.rings===3?1250:0):t.hoop?350:0,x=Math.round(d*(t.t*62+(f?f.bonus:t.pop?140:0)+m+ka(t))*(u?1.28:1-this.stale*.17)*(h?1.13:1)*(o?1+.25:1)),g=f?0:Math.max(0,-this.vh);this.rebound=f?.18:K(g*.096,.12,1.24),!f&&!h&&(this.speed*=1-K(g*.006,.018,.12)),this.vx*=h?.82:.66,h&&s>0&&(this.pump=Math.min(3.1,1.2+s*.31)),this.impact=f?.21:K(g*.083,.18,1),this.vh=0,this.air=null,this.emit("land",{clean:h,big:t.t>1.4,perfect:o}),(f||s||t.pop||t.kind==="ramp"||t.kind==="mega"||t.kind==="xl"||t.hoop)&&(this.award(c,x,{parts:a,moves:s,style:u,clean:h,perfect:o,wall:f,plain:!s&&(!!this.flow||!!f||!t.hoop&&!t.pop),ring:t.hoop,gap:t.gap,rings:t.rings,stunt:t.entry?.stunt,gold:t.entry?.sweet,time:t.t+(t.entry?.airTime||0),pop:t.pop}),this.gain(d*(.035+Math.min(4,s)*.043+(u?.04:0)+(t.hoop?.05:0))),this.lastName=l),s>0?(this.bank.pool+=Math.round(x/Jp),this.bank.links++,this.bank.queued&&this.settleBank("landing")):this.settleBank("miss")}exitRail(t){let e=this.rail,i=this.grind;this.award(e.curve?"Rainbow slide":"Boardslide",155+24*(this.s-e.s)),this.gain(.2),this.stats.rails++;let s=(nn(e,this.s+.15)-nn(e,this.s-.15))/.3,r=t?K(this.speed*s*.42,-1.2,1.45):0;this.launch("rail",(t?7.9:4.5)+r,t),fr(this.air,i)}slam(t){this.wipeout("obstacle",t)}wipeout(t,e=null){let i=this.pipe,s=this.flow?.moves||i?.moves||this.combo,r=!!this.air?.approach,o=this.atStake,a=$p(this,e);this.settleBank("miss"),this.flow&&(this.flow.moves=0,this.flow.armed=!1,this.flow.next=null,i&&this.flow.walls++),i&&(i.moves=i.points=i.streak=i.buffered=i.pop=0,i.pumped=i.armed=i.autoRail=!1,i.target=3.5),this.fallReason=t,this.shield=a.duration+.75,this.grind=this.rail=this.ramp=this.air=null,this.pump=this.rush=this.combo=this.chain=this.boost=0,this.bankLock=0;for(let l in this.taps)this.taps[l]=0;this.energy*=.6,this.stats.crashes++,a.info={reason:t,lost:s,rail:r,bonus:o,severity:a.severity,duration:a.duration},this.emit("crash",a.info)}pickup(t){this.collected.add(t.key),t.type==="bolt"?(this.boltStreak=this.time-this.lastBolt<.62?this.boltStreak+1:0,this.lastBolt=this.time,this.stats.bolts++,this.score+=65*this.multiplier,this.emit("bolt",{seq:this.boltStreak%6,object:t,pts:65*this.multiplier}),this.gain(.047)):t.type==="hoop"?(this.air&&(this.air.hoop=!0,this.air.gap&&this.air.rings++),this.stats.rings++,this.emit("hoop",{object:t}),this.gain(.1)):t.type==="boost"&&(this.boost=2.8,this.score+=120*this.multiplier,this.emit("boost"),this.gain(.13))}step(t,e={}){if(this.finished){if(this.tail>2)return;this.tail+=t,this.s+=this.speed*t,this.speed=Yt(this.speed,0,1.7,t),this.vx=Yt(this.vx,0,7,t),this.pipe&&(this.pipe.speed=Math.abs(this.vx),this.turn=Yt(this.turn,0,7,t),this.pipe.angle=Yt(this.pipe.angle,0,7,t),this.pipe.crouch=Yt(this.pipe.crouch,0,7,t),this.x+=this.vx*t),this.h=Yt(this.h,this.course.bank(this.x,this.s),7,t),this.brake=Yt(this.brake,1,7,t);return}let i=this.course;this.time+=t;for(let f of Is)e[f]||(this.spent[f]=!1);this.air&&this.taps.jump&&this.airBoost(),this.pump*=Math.exp(-t*1.42),this.rebound-=(this.squat*12+this.rebound*8)*t,this.squat+=this.rebound*t*11;let s=(this.pipe||this.parkStats)&&(this.air||this.rail)&&this.rush>0;this.rush=Math.max(s?.01:0,this.rush-t);for(let f of["boost","impact","bankLock","shield"])this[f]=Math.max(0,this[f]-t);!this.flow&&!this.pipe&&!this.air&&!this.rail&&(this.chain=Math.max(0,this.chain-t),this.chain||(this.combo=0,this.bank.links&&this.settleBank("coast")));let r=this.crash?0:+!!e.right-+!!e.left,o=this.bankLock>0?-Math.sign(this.x)*.78:r;this.steer=Yt(this.steer,o,16,t),this.tuck=Yt(this.tuck,e.up&&!this.crash?1:0,10,t),this.brake=Yt(this.brake,e.down&&!this.crash?1:0,10,t),this.fall||this.advanceSpeed(e,t);let a=this.flow?uo(this):0,l=this.s,c=i.center(this.s)+this.x,h=i.slope(this.s)+this.h;this.fall?Kp(this,t):this.rail?.stunt?Nf(this,e,t):(this.air?.approach?Gf(this,this.air.approach,t):this.rail?.bridge?this.s=Math.min(this.rail.s+this.rail.len,this.s+this.speed*t):this.s+=this.speed*t,this.score+=(this.s-l)*1.5,this.pipe?this.pipe.step(this,e,t):this.park(e,t,l,o,r));let u=Math.hypot(i.center(this.s)+this.x-c,i.slope(this.s)+this.h-h,this.s-l);this.boardSpeed=Yt(this.boardSpeed,u/t,16,t),this.stats.topSpeed=Math.max(this.velocity,this.stats.topSpeed);for(let f in this.taps)this.taps[f]=Math.max(0,this.taps[f]-t);this.flow?(this.flow.distance+=uo(this)-a,this.fall||Kf(this,e,t)):!this.fall&&(this.pipe?this.pipe.done:this.s>=i.length&&!this.air)&&(this.settleBank("finish"),this.finished=!0,this.score=Math.round(this.score),this.emit("finish"))}advanceSpeed(t,e){if(this.rail?.bridge||this.rail?.stunt||this.air?.approach)return;let i=this.course;if(this.pipe&&!(this.flow&&this.pipe.ending)){let s=(i.city?.speed??i.speed)+this.tuck*2.5-this.brake*4+(this.rush?2:0);this.speed=Yt(this.speed,s,this.air?.24:1.3,e)}else if(this.air)this.speed/=1+e*46e-5*this.speed;else{let s=-this.gradeAt(this.s),r=this.turn*this.turn*(1.5+this.speed*.05),o=i.speed+this.tuck*4-this.brake*10+(this.rush?6:this.boost?5:0)+(s-.218)*21+this.pump-r,a=this.rush||this.boost||t.down?3.3:1.18;this.speed+=K((o-this.speed)*a,-18,12)*e}}park(t,e,i,s,r){let o=this.course;if(this.rail)this.x=Yt(this.x,this.rail.x,23,e),this.vx=0,this.h=Math.min(this.h+17*e,nn(this.rail,this.s)),ur(this,t,e),(this.taps.jump||this.s>this.rail.s+this.rail.len)&&this.exitRail(!!this.taps.jump);else{if(this.air){let f=s?1.46:.32;this.vx=Yt(this.vx,s*8.3,f,e)}else{let f=K(this.speed*.58,7.5,13.4)*(1-.24*this.brake),d=o.megaPark&&!s&&Math.abs(this.x)<7&&o.tracks.some(p=>p.s>=i&&p.s-this.s<23),m=d?K(-this.x*6.5,-f,f):s*f,x=d?12:r?8.8:7.6,g=K((m-this.vx)*x,-46,46);this.vx+=g*e}this.x=K(this.x+this.vx*e,-o.half,o.half)}let a=K(this.vx/13,-1,1);this.turn=Yt(this.turn,this.air?a:a*.68+this.steer*.32,10,e);let l=o.objects;for(;l[this.first]?.s<this.s-32;)this.first++;let c=null,h=o.bank(this.x,this.s),u=0;for(let f=this.first;f<l.length;f++){let d=l[f],m=d.s-this.s,x=Math.abs(d.x-this.x);if(m>(o.megaPark?34:25))break;if(!this.collected.has(d.key)){if(d.type==="stunt"&&!this.rail&&m<=19&&i<=d.s){if(m<=0&&Math.abs(this.x)<4.5&&this.h<=.25){kf(this,d);return}}else if(d.gap&&d.type==="ramp"&&m<=0&&i<=d.s){if(Ff(this,d,this.ramp?.pop||this.taps.jump>0),this.fall)return;c=null}else if(d.type==="ramp"&&!this.rail&&x<=d.w/2+yn&&m<=d.len&&i<=d.s){c=d;let g=vi(d,this.s,this.x);if(m<=0&&g>(o.city?h+.2:.2)&&(!this.air||this.h<=g+.16)){if(this.air&&this.land(),this.crash)return;this.h=g;let p=this.ramp?.pop||this.taps.jump>0,_=1.75*g/d.len,v=(d.xl?3.4:d.mega?1.28:1.06)+(p?1.38:0);this.speed/=Math.hypot(1,_);let y=this.speed*_+v;this.launch(d.xl?"xl":d.mega?"mega":"ramp",y,p),c=null}else m>0&&(h=Math.max(h,g))}else if(d.type==="rail"&&!this.rail&&this.vh<=0&&x<1.5&&m<3.6&&m>-d.len+2){let g=nn(d,this.s);if(m<=-.68&&(!this.air||this.h<g-.23))continue;if(this.h>g+.18){u=g+.18;continue}if(this.air&&this.land(),this.crash)return;this.rail=d,this.grind=Xn(),this.ramp=null,this.h=Math.min(this.h+17*e,g),this.collected.add(d.key),this.emit("rail")}else if(d.type==="bolt"&&x<1.52&&Math.abs(m)<1.05&&Math.abs(this.h+.95-d.h)<1.85)this.pickup(d);else if(d.type==="hoop"&&this.air&&Math.abs(m)<.72&&Math.hypot(x,this.h+.9-d.h)<d.radius+.55)this.pickup(d);else if(d.type==="boost"&&m<=0&&m>-d.len&&x<=d.w/2&&this.h<.5)this.pickup(d);else if((d.type==="pine"||d.type==="log")&&!this.shield&&!this.rush&&Math.abs(m)<1&&x<d.radius&&this.h<d.height){this.slam(d),this.collected.add(d.key);return}}}if(this.air){let f=this.air;if(f.s!==this.s){let d=this.vh+f.gradeSpeed;this.h+=d*e-.5*Ce*e*e+o.slope(f.s)-o.slope(this.s),f.s=this.s,f.gradeSpeed=this.speed*this.gradeAt(this.s),this.vh=d-Ce*e-f.gradeSpeed}if(Gn(this)){let d=Math.max(h,u),m=(d-(f.surface??d))/e;f.rise=m>0&&m<12?m*K(-this.vh/2,0,1):0,f.surface=d}if(Na(this,t,e),this.h<=h&&(this.h=h,this.land(),this.fall))return}if(!this.air&&!this.rail){if(this.s>=o.length&&!this.flow)return;if(o.city&&this.s>=o.pipeStart){this.h=h,this.ramp=null;return}this.h>h+.28?this.launch("bank",3.7):(this.h=h,c?(this.ramp?.id!==c.key&&(this.ramp={id:c.key,pop:!1}),this.taps.jump&&(this.ramp.pop=!0),this.taps.jump=0):(this.ramp=null,Math.abs(this.x)>=o.half-.05?(this.vx=-Math.sign(this.x)*10.8,this.bankLock=.77,this.launch("bank",7.45)):this.taps.jump&&this.launch("ollie",6.1)))}}};var Fc=new Uint8Array(4096);for(let n=0;n<Fc.length;n++){let t=n/(Fc.length-1);Fc[n]=Math.round(255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055))}var Zr=n=>Fc[Math.min(4095,n*4095|0)],gs=(n,t,e)=>4278190080|e<<16|t<<8|n,Jr=(n,t,e)=>n+((t-n)*e>>8)&255,qu=(n,t,e)=>{let i=document.createElement("canvas");i.width=t,i.height=e;let s=i.getContext("2d",{willReadFrequently:!0});return s.imageSmoothingQuality="high",s.drawImage(n,0,0,t,e),new Uint32Array(s.getImageData(0,0,t,e).data.buffer)},Xu=new he,jp=new he,Qp=new he,R_=new Ht,tm=new k,aa=new k,em=new qt,jr=class{constructor(t){this.ctx=t.getContext("2d",{alpha:!1}),this.canvas=t,this.cache=new WeakMap,this.indexed=new WeakMap,this.info={render:{calls:0,triangles:0,frame:0}},this.translucent=[],this.frustum=new as,this.bounds=new Vi,this.draw=e=>{if(e.isMesh)if(e.isInstancedMesh)for(let i=0;i<e.count;i++)e.getMatrixAt(i,Xu),jp.multiplyMatrices(e.matrixWorld,Xu),e.instanceColor&&e.getColorAt(i,em),this.mesh(e,jp,e.instanceColor?em:e.material.color);else this.mesh(e,e.matrixWorld,e.material.color)}}setSize(t,e){this.width===t&&this.height===e||(this.canvas.width=this.width=t,this.canvas.height=this.height=e,this.image=this.ctx.createImageData(t,e),this.buffer=new Uint32Array(this.image.data.buffer),this.depth=new Float32Array(t*e),this.sky=null)}backdrop(t){let e=this.width,i=this.height,s=Math.ceil(e/t.repeat.x),r=Math.ceil(i/t.repeat.y);(this.sky!==t.image||this.sw!==s||this.sh!==r)&&(this.sky=t.image,this.skyData=qu(this.sky,s,r),this.sw=s,this.sh=r);let o=K(Math.round(s*t.offset.x),0,s-e),a=Math.round(r*(1-t.offset.y-t.repeat.y));this.skyStart=o+a*s;let l=Math.min(i,r-a);for(let c=0;c<l;c++){let h=o+Math.max(0,c+a)*s;this.buffer.set(this.skyData.subarray(h,h+e),c*e)}this.buffer.fill(gs(this.fr,this.fg,this.fb),l*e)}horizon(t,e){let{width:i,height:s,buffer:r,depth:o,focal:a,sw:l,sh:c,skyData:h,skyStart:u}=this,f=Math.hypot(1,.5*i/a,.5*s/a)/t;for(let d=0;d<s;d++){let m=u+d*l;if(m<0||m+i>l*c)continue;let x=1+((d-s*.5)/a)**2;for(let g=0,p=i*d;g<i;g++,p++){let _=o[p];if(!_||_>=f)continue;let v=Math.sqrt(x+((g-i*.5)/a)**2)/_;if(v<=t)continue;let y=h[m+g];if(v>=e){r[p]=y;continue}let M=(v-t)/(e-t),A=Math.round(256*M*M*(3-2*M)),T=r[p];r[p]=gs(Jr(T&255,y&255,A),Jr(T>>8&255,y>>8&255,A),Jr(T>>16&255,y>>16&255,A))}}}render(t,e){t.updateMatrixWorld(),e.updateMatrixWorld(),this.info.render.frame++,this.info.render.calls=0,this.info.render.triangles=0,this.camera=e,this.frustum.setFromProjectionMatrix(Xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.focal=e.projectionMatrix.elements[5]*.5*this.height,this.fr=Zr(t.fog.color.r),this.fg=Zr(t.fog.color.g),this.fb=Zr(t.fog.color.b),this.near=t.fog.near,this.span=t.fog.far-t.fog.near,this.backdrop(t.background),this.depth.fill(0);let i=t.children.find(r=>r.isDirectionalLight);tm.copy(i.position).normalize().transformDirection(e.matrixWorldInverse);let s=t.userData.horizon;this.translucent.length=0,t.traverseVisible(r=>{if(!(!r.isMesh||r.frustumCulled&&!this.frustum.intersectsObject(r))){if(s&&r.frustumCulled&&!r.isInstancedMesh&&r.geometry.attributes.position.count>600){r.geometry.boundingBox||r.geometry.computeBoundingBox();let o=this.bounds.copy(r.geometry.boundingBox).applyMatrix4(r.matrixWorld);if(o.distanceToPoint(e.position)>s.y||!this.frustum.intersectsBox(o))return}r.material.transparent?this.translucent.push(r):this.draw(r)}}),s&&this.horizon(s.x,s.y);for(let r of this.translucent)this.draw(r);this.ctx.putImageData(this.image,0,0)}mesh(t,e,i){let s=t.geometry,r=t.material;this.additive=r.blending===Gs,s.index&&(this.indexed.has(s)||this.indexed.set(s,s.toNonIndexed()),s=this.indexed.get(s));let o=s.attributes.position.array,a=s.attributes.color?.array,l=s.attributes.uv?.array,c=s.attributes.normal?.array,h=Qp.multiplyMatrices(this.camera.matrixWorldInverse,e).elements,u=!!(c&&r.isMeshLambertMaterial),f=u?R_.getNormalMatrix(Qp).elements:null;if(this.info.render.calls++,this.info.render.triangles+=o.length/9,this.texture=null,this.opacity=r.opacity,this.depthWrite=r.depthWrite,this.alphaTest=r.alphaTest*255,this.snow=!1,this.mipScale=0,r.map&&l){let T=r.map.image;this.snow=r.map.wrapS===is,this.mipScale=r.userData.mipScale||0;let C=this.snow?512:T.width,b=this.snow?512:T.height;if(!this.cache.has(T)){let S=this.snow||this.mipScale?[512,256,128].map(P=>qu(T,P,P)):qu(T,C,b);if(this.snow)for(let P of S)for(let L=0;L<P.length;L++){let U=K(((P[L]&255)-217)*.61|0,-53,10);P[L]=U+(U>>1)*256+(U>>2)*65536}this.cache.set(T,S)}(this.snow||this.mipScale)&&(this.mips=this.cache.get(T)),this.texture=this.snow||this.mipScale?this.mips[0]:this.cache.get(T),this.tw=C,this.th=b}let d=i.r,m=i.g,x=i.b,g=this.width,p=this.height,_=g*.5,v=p*.5,y=this.focal,M=_/y,A=v/y;for(let T=0,C=0;T<o.length;T+=9,C+=6){let b=o[T],S=o[T+1],P=o[T+2],L=o[T+3],U=o[T+4],H=o[T+5],q=o[T+6],O=o[T+7],J=o[T+8],z=-h[2]*b-h[6]*S-h[10]*P-h[14],Q=-h[2]*L-h[6]*U-h[10]*H-h[14],et=-h[2]*q-h[6]*O-h[10]*J-h[14];if(z<=.08&&Q<=.08&&et<=.08||z>238&&Q>238&&et>238)continue;let ft=h[0]*b+h[4]*S+h[8]*P+h[12],yt=h[0]*L+h[4]*U+h[8]*H+h[12],Xt=h[0]*q+h[4]*O+h[8]*J+h[12];if(ft<-M*z&&yt<-M*Q&&Xt<-M*et||ft>M*z&&yt>M*Q&&Xt>M*et)continue;let Kt=h[1]*b+h[5]*S+h[9]*P+h[13],Ft=h[1]*L+h[5]*U+h[9]*H+h[13],Y=h[1]*q+h[5]*O+h[9]*J+h[13];if(Kt<-A*z&&Ft<-A*Q&&Y<-A*et||Kt>A*z&&Ft>A*Q&&Y>A*et)continue;let X=z<=.08||Q<=.08||et<=.08,nt=1/z,Et=1/Q,gt=1/et,Bt=_+ft*y*nt,ve=v-Kt*y*nt,I=_+yt*y*Et,se=v-Ft*y*Et,kt=_+Xt*y*gt,It=v-Y*y*gt,St=(I-Bt)*(It-ve)-(kt-Bt)*(se-ve);if(!X&&Math.abs(St)<.23)continue;let le=1;if(u){let V=c[T]+c[T+3]+c[T+6],xt=c[T+1]+c[T+4]+c[T+7],tt=c[T+2]+c[T+5]+c[T+8];aa.set(f[0]*V+f[3]*xt+f[6]*tt,f[1]*V+f[4]*xt+f[7]*tt,f[2]*V+f[5]*xt+f[8]*tt).normalize(),St>0&&aa.negate(),le=.48+.22*aa.y+.82*Math.max(0,aa.dot(tm))+.2*Math.max(0,-aa.z)}let vt=d*le,Vt=m*le,pe=x*le;a&&(this.snow?(vt*=(a[T]+a[T+3]+a[T+6])/3,Vt*=(a[T+1]+a[T+4]+a[T+7])/3,pe*=(a[T+2]+a[T+5]+a[T+8])/3):(vt*=a[T],Vt*=a[T+1],pe*=a[T+2]));let re=(z+Q+et)/3,R=K((re-this.near)/this.span,0,1),w=R*R*(3-2*R),B=Math.round(Zr(vt)*(1-w)+this.fr*w),$=Math.round(Zr(Vt)*(1-w)+this.fg*w),Z=Math.round(Zr(pe)*(1-w)+this.fb*w);if(this.red=B,this.green=$,this.blue=Z,this.fill=this.snow?gs(Math.min(B,245),Math.min($,250),Math.min(Z,253)):gs(B,$,Z),this.useTex=!!this.texture&&(!this.snow||re<53),this.useTex&&this.snow){let V=re>28?2:re>14?1:0;this.tw=512>>V,this.texture=this.mips[V]}if(this.mipScale){let V=re/this.mipScale,xt=V>47?2:V>24?1:0;this.tw=512>>xt,this.texture=this.mips[xt]}if(this.texFog=this.useTex&&!this.snow?w:0,X){let V=[[ft,Kt,z,l?.[C]||0,l?.[C+1]||0],[yt,Ft,Q,l?.[C+2]||0,l?.[C+3]||0],[Xt,Y,et,l?.[C+4]||0,l?.[C+5]||0]];this.clip(V);continue}this.useTex?this.tri(Bt,ve,nt,I,se,Et,kt,It,gt,l[C]*nt,l[C+1]*nt,l[C+2]*Et,l[C+3]*Et,l[C+4]*gt,l[C+5]*gt):this.tri(Bt,ve,nt,I,se,Et,kt,It,gt,0,0,0,0,0,0)}}clip(t){let e=[],i=t[2];for(let o of t){if(o[2]>.08!=i[2]>.08){let a=(.08-i[2])/(o[2]-i[2]);e.push(o.map((l,c)=>i[c]+a*(l-i[c])))}o[2]>.08&&e.push(o),i=o}let s=[],r=e.map(([o,a,l,c,h])=>(s.push(c/l,h/l),[this.width*.5+this.focal*o/l,this.height*.5-this.focal*a/l,1/l]));for(let o=2;o<r.length;o++)this.tri(...r[0],...r[o-1],...r[o],s[0],s[1],...s.slice(2*o-2,2*o+2))}tri(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x){let g=s-t,p=r-e,_=a-t,v=l-e,y=g*v-_*p;if(Math.abs(y)<.23)return;let M=Math.max(0,Math.ceil(Math.min(e,r,l)-.5)),A=Math.min(this.height,Math.ceil(Math.max(e,r,l)-.5));if(M>=A)return;let T=((o-i)*v-(c-i)*p)/y,C=(g*(c-i)-_*(o-i))/y,b=t,S=e,P=this.width,L=0,U=0,H=0,q=0,O=this.useTex?this.texture:null,J=this.fr*this.texFog,z=this.fg*this.texFog,Q=this.fb*this.texFog;O&&(L=((f-h)*v-(m-h)*p)/y,U=((d-u)*v-(x-u)*p)/y,H=(g*(m-h)-_*(f-h))/y,q=(g*(x-u)-_*(d-u))/y);let et;e>r&&(et=t,t=s,s=et,et=e,e=r,r=et),r>l&&(et=s,s=a,a=et,et=r,r=l,l=et),e>r&&(et=t,t=s,s=et,et=e,e=r,r=et);let ft=(a-t)/(l-e),yt=(s-t)/(r-e||1),Xt=(a-s)/(l-r||1),Kt=this.fill,Ft=this.depth,Y=this.buffer,X=this.tw,nt=this.th,Et=this.snow,gt=this.opacity,Bt=this.alphaTest,ve=this.depthWrite,I=this.red,se=this.green,kt=this.blue,It=this.mipScale,St=I-J|0,le=se-z|0,vt=kt-Q|0,Vt=gs(J|0,z|0,Q|0);for(let pe=M;pe<A;pe++){let re=pe+.5,R=t+(re-e)*ft,w=re<r?t+(re-e)*yt:s+(re-r)*Xt,B=Math.max(0,Math.ceil(Math.min(R,w)-.5)),$=Math.min(P,Math.ceil(Math.max(R,w)-.5));if($<=B)continue;let Z=B+.5-b,V=re-S,xt=pe*P+$,tt=i+Z*T+V*C,ht=pe*P+B;if(!O&&gt===1)for(;ht<xt;ht++,tt+=T)Ft[ht]<tt&&(Y[ht]=Kt,Ft[ht]=tt);else if(O&&It){let _t=h+Z*L+V*H,it=u+Z*U+V*q,lt=X-1;for(;ht<xt;ht++,tt+=T,_t+=L,it+=U){if(Ft[ht]>=tt)continue;let bt=X/tt,mt=O[(_t*bt&lt)+(~(it*bt)&lt)*X];mt>>>24<100||(Y[ht]=Vt+((mt&255)*St>>8)+((mt>>>8&255)*le&65280)+(((mt>>>16&255)*vt&65280)<<8),Ft[ht]=tt)}}else if(O&&Et){let _t=h+Z*L+V*H,it=u+Z*U+V*q;for(;ht<xt;ht++,tt+=T,_t+=L,it+=U){if(Ft[ht]>=tt)continue;let lt=X/tt,bt=X-1;Y[ht]=Kt+O[(_t*lt&bt)+(-it*lt&bt)*X],Ft[ht]=tt}}else{let _t=h+Z*L+V*H,it=u+Z*U+V*q;for(;ht<xt;ht++,tt+=T,_t+=L,it+=U){if(Ft[ht]>=tt)continue;let lt=255,bt=Kt;if(O){let mt=K(X*_t/tt|0,0,X-1),ct=K(nt*(1-it/tt)|0,0,nt-1),Gt=O[ct*X+mt];if(lt=Gt>>>24,!lt||lt<Bt)continue;bt=gs((Gt&255)*(I-J)/255+J|0,(Gt>>8&255)*(se-z)/255+z|0,(Gt>>16&255)*(kt-Q)/255+Q|0)}if(gt!==1||lt!==255){let mt=Y[ht],ct=lt*gt|0;this.additive?bt=gs(Math.min(255,(mt&255)+((bt&255)*ct>>8)),Math.min(255,(mt>>8&255)+((bt>>8&255)*ct>>8)),Math.min(255,(mt>>16&255)+((bt>>16&255)*ct>>8))):bt=gs(Jr(mt&255,bt&255,ct),Jr(mt>>8&255,bt>>8&255,ct),Jr(mt>>16&255,bt>>16&255,ct))}Y[ht]=bt,ve&&(Ft[ht]=tt)}}}}};var mi="#101722",Ui="#171f34",xs="#25344a",im="#374762",eo="#070e1a",ki="#f86610",ca="#ff8019",nm="#ffac42",js="#d8450a",Qs="#fbfcff",ha="#c2d7e5",Yu="#16f4ff";function C_(){return hi(1024,192,(n,t,e)=>{n.fillStyle="#0bd3cf",n.fillRect(0,0,t,e),Ze(n,"#018abb",[0,128,500,65,368,120,1024,4,1024,192,0,192]),Ze(n,"#063464",[0,190,192,48,225,77,310,20,376,67,437,43,534,112,678,51,708,74,819,15,930,116,1024,90,1024,192]),Ze(n,Qs,[0,190,192,48,225,77,310,20,376,67,437,43,534,112,432,64,455,91,393,74,307,32,276,95,284,55,190,108,201,87]),Ze(n,Qs,[427,170,678,51,708,74,819,15,930,116,812,49,818,67,770,56,733,99,693,87,644,88]),Ze(n,ki,[0,146,533,12,213,128,355,92,94,192,0,192]),Ze(n,ki,[552,192,939,37,883,80,1024,15,1024,114,779,192]),Ze(n,Qs,[379,176,612,77,535,142,835,71,614,162,632,145,509,172,548,127])})}function P_(n,t,e){let i=new ue,s=new ue,r=(l,c,h)=>{let u=K((Math.abs(l)-.755)/.245,0,1),f=Math.sqrt(Math.max(0,1-Math.max(0,(u-.46)/.54)**2));return[l*.932,.045+u*u*.119+h,c*(.152+l*l*.036)*f]};for(let l=0;l<48;l++){let c=l/24-1,h=(l+1)/24-1,u=f=>[r(c,1,f),r(h,1,f),r(h,-1,f),r(c,-1,f)];for(let f of[.012,-.031]){let d=u(f),m=d.map(([x,,g])=>[.5+x/1.87,.5-g/.38]);s.panel(...d,"#ffffff",...m)}for(let f of[-1,1])i.quad(r(c,f,-.03),r(h,f,-.03),r(h,f,.012),r(c,f,.012),Math.abs(c)<.72?eo:Yu),i.quad(r(c,f,.014),r(h,f,.014),r(h,f*.94,.014),r(c,f*.94,.014),Qs)}let o=C_(),a=new ye({map:o,side:de});s.mesh(a,n);for(let l of[-1,1]){let c=Di(e,l*.324,.071,0);c.rotation.y=l*.235;let h=new ue;h.box(0,.013,0,.219,.036,.394,Yu),h.box(0,.04,.01,.199,.049,.392,mi),h.rings([[.038,.102,.194,0,.02],[.096,.1,.189,0,.024],[.116,.097,.163,0,.009],[.173,.095,.113,0,-.02],[.294,.109,.1,0,-.027]],(u,f)=>u===0?eo:f===1||f===8?xs:Ui,10),h.box(0,.11,.128,.218,.07,.068,mi),h.box(0,.153,.123,.174,.017,.044,ha),h.box(0,.181,0,.233,.065,.143,eo);for(let u of[-1,1])h.box(u*.112,.19,0,.022,.046,.12,ha),h.box(u*.124,.19,.018,.012,.026,.057,mi),h.box(u*.091,.119,-.127,.024,.185,.063,Ui);h.box(0,.18,-.129,.177,.219,.054,mi),h.box(0,.29,-.132,.156,.046,.034,Yu),h.mesh(t,c)}return i.mesh(t,n)}function I_(n,t){let e=new ue;e.rings([[-.13,.2,.155],[-.052,.24,.171],[0,.248,.178],[.017,.256,.184],[.081,.27,.193],[.116,.247,.182],[.18,.257,.177],[.335,.251,.18],[.41,.272,.174],[.47,.184,.137],[.51,.146,.12]],(i,s)=>i===0?Ui:i===1?eo:i===2?js:i===4?s%3===0?ki:js:i===7&&s>3&&s<10?js:i===3||i===5?s%4===2?"#e45509":ki:i===8?ca:ki,14),e.box(0,.222,.18,.019,.424,.017,mi),e.box(.009,.316,.191,.011,.085,.011,ha);for(let i of[-1,1])e.pipe([i*.165,.223,.133],[i*.106,.103,.172],.009,mi),e.pipe([i*.174,.223,.128],[i*.115,.103,.17],.006,nm),e.pipe([i*.178,.275,-.134],[i*.211,.196,-.11],.006,js);e.tri([.132,.183,-.187],[-.132,.183,-.187],[.04,.324,-.186],Qs),e.tri([-.022,.183,-.19],[-.159,.183,-.19],[-.079,.284,-.19],Qs),e.tri([.074,.18,-.192],[-.04,.18,-.192],[.033,.243,-.192],ki),e.rings([[.375,.133,.112,0,-.128],[.436,.216,.16,0,-.104],[.511,.224,.135,0,-.129],[.54,.179,.141,0,-.084]],(i,s)=>i===0?js:i===2?nm:s>6?ca:ki,14),e.rings([[.477,.137,.123],[.559,.151,.133],[.581,.131,.126]],mi,12),e.mesh(t,n)}function L_(n,t){let e=new ue;e.rings([[-.04,.121,.135,0,.034],[.028,.153,.164,0,.026],[.118,.17,.17,0,.01],[.17,.168,.175]],(o,a)=>a===0?Ui:mi,16),e.rings([[.056,.178,.187,0,-.02],[.07,.205,.214,0,-.013],[.157,.216,.224],[.206,.214,.231],[.267,.19,.212],[.313,.144,.154],[.337,.078,.086],[.342,.043,.046]],(o,a)=>o===0?eo:o===1?mi:o===2?a===4?Ui:mi:Qs,18);for(let o of[-1,1])e.ball(o*.161,.057,-.018,.037,.078,.075,mi,10,4),e.box(o*.108,.14,-.184,.042,.09,.03,Ui,-o*.6),e.pipe([.062*o,.317,.039],[.088*o,.28,-.116],.012,mi,5),e.pipe([.037*o,.254,-.203],[.091*o,.249,-.181],.009,mi,5),e.pipe([.219*o,.132,-.02],[.219*o,.132,.066],.015,ha,4);let i=new ue;function s(o,a,l){let c=o/8*1.21;return[(.203+l)*Math.sin(c),.151+a+(a<0&&Math.abs(o)<2?.022*(2-Math.abs(o)):0),.035+(.21+l)*Math.cos(c)]}let r=["#003971","#0077a2","#0da4c5","#21cadc","#168ebb","#056ea0","#014879","#042449"];for(let o=-8;o<8;o++){let a=(l,c,h,u,f)=>l.quad(s(o,h,u),s(o+1,h,u),s(o+1,c,u),s(o,c,u),f);a(e,.078,-.081,.008,eo),a(e,.069,-.073,.014,ha),a(i,.057,-.057,.018,r[Math.abs(o+1)%8]),a(i,.054,.032,.019,o===-3||o===4?"#fffbd5":"#69e0ed"),a(i,-.018,-.051,.019,o%3===0?"#13628b":"#0c4768")}e.mesh(t,n),i.mesh(new ye({vertexColors:!0,side:de}),n)}function Bc(n,t,e,i){let s=new ue;return s.rings(e,(r,o)=>typeof i[r]=="function"?i[r](o):i[r],10),s.mesh(t,n)}var Gc=new k(0,1,0),hn=new k;function Oc(n,t,e){n.position.copy(t),hn.subVectors(e,t),n.scale.y=hn.length(),n.quaternion.setFromUnitVectors(Gc,hn.normalize())}function D_(n,t,e){let i=Bc(n,t,[[-.1,.123,.123],[.18,.145,.152],[.48,.144,.144],[.58,.14,.146],[.85,.126,.128],[1.15,.097,.119]],[Ui,xs,xs,xs,Ui]),s=Bc(n,t,[[-.13,.109,.112],[.1,.13,.14],[.29,.122,.118],[.45,.137,.135],[.56,.126,.134],[.85,.134,.125],[1.07,.12,.119]],[xs,c=>c===0?im:xs,Ui,xs,xs,Ui]),r=Bc(n,t,[[-.25,.075,.075],[-.06,.125,.128],[.22,.123,.126],[.4,.117,.115],[.53,.117,.125],[.72,.103,.111],[1.18,.093,.085]],[ca,ki,ki,e===1?Ui:ca,ki,js]),o=Bc(n,t,[[-.15,.078,.086],[.12,.107,.109],[.23,.101,.101],[.5,.103,.105],[.78,.094,.093],[.88,.089,.091],[1,.082,.08]],[ki,js,ki,ca,ki,mi]),a=new ue;a.ball(0,.071,0,.084,.119,.07,mi,9,5),a.ball(-.06,.047,.043,.041,.065,.043,Ui,7,4),a.rings([[-.04,.081,.081],[.006,.087,.088],[.021,.077,.073]],c=>c?Ui:im,9);let l=a.mesh(t,n);return{top:i,calf:s,upper:r,lower:o,glove:l}}var zc=new k,Hc=new k,Js=new k,Vc=new k,Qr=new He,to=new He,la=new He;function U_(n,t){let{frame:e,spin:i,body:s,head:r,limbs:o}=n,a=t.fall,l=a.p,c=a.recovery?.weight??1;Nc.position(l,a.deck,zc),kc.position(l,a.body,Hc),i.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(i.matrixWorld),Js.x-=t.course.center(t.s)+t.x,Js.y-=t.course.slope(t.s)+t.h,Js.z+=t.s,to.setFromRotationMatrix(i.matrixWorld).invert(),Js.applyQuaternion(to),to.multiply(a.surface),e.quaternion.multiplyQuaternions(to,a.recovery?.deck||a.deck),e.position.lerp(hn.copy(zc).applyQuaternion(to).sub(Js),c),Qr.copy(a.deck).invert(),s.position.lerp(hn.subVectors(Hc,zc).applyQuaternion(Qr),c),a.recovery?s.quaternion.copy(a.recovery.body):s.quaternion.multiplyQuaternions(Qr,a.body),hn.subVectors(l[cn],Hc).applyQuaternion(la.copy(a.body).invert()),hn.sub(r.position).normalize(),la.setFromUnitVectors(Gc,hn),la.multiply(Qr.setFromAxisAngle(Gc,.48)),r.quaternion.slerp(la,c),Qr.copy(a.deck).invert();function h(u,f){u.lerp(hn.subVectors(l[f],zc).applyQuaternion(Qr),c)}for(let u=0;u<2;u++){let f=o[u];h(f.hip,$r[u]),h(f.knee,ms[u]),h(f.shoulder,Dc[u]),h(f.elbow,Uc[u]),h(f.wrist,oa[u])}if(c<1){Vc.copy(Gc).applyQuaternion(to);let u=Js.add(e.position).dot(Vc),f=hn.copy(Vc).applyQuaternion(la.copy(e.quaternion).invert()),d=Hc.set(0,.133,.02).applyQuaternion(r.quaternion).add(r.position).applyQuaternion(s.quaternion).add(s.position),m=Math.min(.104*f.y-.916*Math.abs(f.x)-.15*Math.abs(f.z)-.029,.048*f.y-.73*Math.abs(f.x)-.15*Math.abs(f.z)-.03,s.position.dot(f)-.14,d.dot(f)-.18);for(let x of o)m=Math.min(m,x.knee.dot(f)-.13,x.wrist.dot(f)-.1,x.elbow.dot(f)-.1,x.shoulder.dot(f)-.15);u+m<0&&e.position.addScaledVector(Vc,-u-m)}}var io=class extends Wr{constructor(t){super(t);let e=new zo({side:de,vertexColors:!0,flatShading:!1});P_(this.deck,e,this.rig),I_(this.body,e),L_(this.head,e);for(let i of this.limbs)Object.assign(i,D_(this.rig,e,i.s))}update(t,e){super.update(t,e),t.fall&&U_(this,t);for(let i of this.limbs)Oc(i.top,i.hip,i.knee),Oc(i.calf,i.knee,i.ankle),Oc(i.upper,i.shoulder,i.elbow),Oc(i.lower,i.elbow,i.wrist),i.glove.position.copy(i.wrist),i.glove.quaternion.copy(i.lower.quaternion)}};var k_={Spin:"Tap Z for one full turn. Steer left to spin the other way.",Backflip:"Tap X to flip backwards. Tap again after one turn for a double.",Frontflip:"Tap V for each frontflip. Leave enough airtime to finish.",Cork:"Tap both together. Wait for the rotation to finish before repeating.","Orbit spin":"Spin while the board circles you. Finish before starting another special.","Rail 360":"Tap Z for one rotation on the rail. You can finish it on the way out."},N_=[["Spin","Z","Hold for more rotations. Steer left to spin the other way.",{spin:1}],["Backflip","X","Tuck and flip backwards. Hold X for doubles and triples.",{flip:1}],["Frontflip","V","Tip over the nose. Hold V to keep flipping forward.",{flip:-1}],["Indy","C","Reach between your boots. Hold the grab for more points.",{grab:"Indy"}],["Tail grab","\u2190 C","Steer left and reach back for the tail.",{grab:"Tail grab"}],["Nose grab","\u2192 C","Steer right and reach for the nose of the board.",{grab:"Nose grab"}],["Melon","\u2191 C","Tuck and use your front hand to grab the heel edge.",{grab:"Melon"}],["Stalefish","\u2193 C","Brake and grab the heel edge with your back hand.",{grab:"Stalefish"}]],F_=Wn.map((n,t)=>[n.name,String(t+1),n.hint,{special:n.id}]),B_=[["Cork","Z X","Spin and backflip together. Hold both to add more turns.",{spin:1,flip:1}],["Misty","Z V","Combine a spin and a frontflip to pitch forward off axis.",{spin:1,flip:-1}],["Rodeo","\u2190 Z X","Steer left, spin and backflip together for a reverse cork.",{spin:-1,flip:1}],["McTwist","\u2190 Z V","Steer left and mix a reverse spin with a frontflip.",{spin:-1,flip:-1}],["Rewind flip","X \u2192 V","Tap X, then tap V in the same jump to reverse your rotation.",{rewind:!0}],["Grabbed cork","Z X C","Hold a grab during a cork. Change direction to switch grabs.",{spin:1,flip:1,grab:"Indy"}],["Orbit spin","Z 4","Spin while your board circles you. Tap another number to queue a move.",{spin:1,special:"orbit"}],["Vortex misty","Z V 8","Stack a forward flip, a spin and a vortex. Tap Space in the air to go higher.",{spin:1,flip:-1,special:"vortex"}]],Ku=[["Boardslide","Auto","Ride straight onto the rail. The board turns sideways and lines up for you.",{}],["Rail 360","Z","Spin a full turn without leaving the rail. Hold for a second rotation.",{spin:1}],["Tail press","X","Balance on the tail and lift the nose. Hold X to flip as you leave.",{press:1}],["Nose press","V","Shift your weight forward to press the nose. Try switching to X halfway.",{press:-1}],["Grab slide","C","Crouch low to grab the edge of your board while sliding.",{grab:"Indy"}],["Handplant","B","Kick up onto your hands. Pop off early to finish the move in the air.",{special:"hand"}],["Inverted 360","Z B","Spin while upside down on a rail. The rotation carries into your jump.",{special:"hand",spin:1}],["Press to flip","X Space","Hold a tail press and tap Space to pop into a backflip.",{press:1,pop:!0}]],sm=[["Basics",N_,"Tap once or hold to repeat. Your board levels out to land."],["Wild",F_,"Hold B to chain wild tricks or tap the numbers in any order."],["Combos",B_,"Mix moves on one jump. Tap Space in the air for a second boost."],["Rails",Ku,"Steer onto a rail to slide. Use Space to launch and finish your combo in the air."]],O_=[...sm.slice(0,3),["Rails",[["Gap grind","G","Tap G on the wall to catch the lit rail. Ride off for a backflip into the next pipe.",{gap:!0,pop:!0}],["Rail hop","G","Tap G on a rail to flip onto the pink line. Aim with \u2190 or \u2192. A gold hop clears an extra crossing.",{gap:!0,hop:!0,pop:!0}],...Ku.slice(1,3),...Ku.slice(4,-1),["Nose to flip","V Space","Press V on the rail, then hit Space on gold to launch a frontflip.",{gap:!0,press:-1,pop:!0,flip:-1}]],"Holding G? Tap Space to hop. Release G and tap Space to drop into the next pipe."]],z_={center:()=>0,slope:()=>0,bank:()=>0},H_={s:-5,len:10,curve:!1};function $u(n=!1,t=!1){let e=new ti;function i(s,r,o,a,l=0,c=6.5,h=0){let u=new Ie(new rs(r,o,c),new ye({color:s}));u.position.set(l,a,h),e.add(u)}i(t?"#bb1b81":n?"#15617d":"#6639d8",1.26,.35,-.24),i("#091832",1.28,.1,-.05);for(let s of[-1,1])i(t?"#ff69cb":n?"#47ffdb":"#ffe31e",.14,.021,.004,s*.57);return n&&!t&&i("#ffd610",1.29,.18,-.07,0,1.82,-2.34),e}var ua=n=>oi*(n*.55+zt(n)*.45),Zu=class{constructor(t){this.canvas=document.createElement("canvas"),this.canvas.setAttribute("aria-hidden","true"),this.draw=new jr(this.canvas),this.draw.setSize(560,346),this.scene=new Hs,this.scene.fog=new zs("#b5ddf8",32,120);let e=new hs(16777215,1);e.position.set(5,8,-4),this.scene.add(e),this.sky=new Image,this.sky.src=t;let i=new Ue(this.sky);i.repeat.set(.69,.93),i.offset.set(.14,.055),this.scene.background=i,this.camera=new Qe(36,560/346,.05,28),this.camera.position.set(.5,1.22,-4.91),this.camera.lookAt(0,.81,0),this.rider=new io(this.scene),this.ride=new Kr(z_),this.flight=Ua("xl",!1),this.grind=Xn(),this.rail=$u(),this.gap=$u(!0),this.target=$u(!0,!0),this.scene.add(this.rail,this.gap,this.target)}render(t,e,i){if(!this.sky.naturalWidth)return;let s=K((e-.105)/.79,0,1),r=t.hop?0:t.gap?.21:0,o=t.hop?.23:t.gap?.55:.29,a=t.hop?.77:1,l=s<r,c=!!t.pop&&s>o&&(s<a||!t.hop),h=i&&!c&&!l,u=this.ride;if(u.rail=h?H_:null,u.grind=h?this.grind:null,u.air=h?null:this.flight,this.rider.slide=h?1:0,this.rider.rise=h?0:1,this.rail.visible=i&&!t.gap,this.gap.visible=!!t.gap,this.target.visible=!!t.hop,this.gap.position.set(0,0,0),this.gap.rotation.y=0,t.hop){let m=zt(K((s-o)/(a-o),0,1)),x=(s-.5)*7.4;this.gap.rotation.y=.42,this.target.rotation.y=-.42,this.gap.position.set(Math.tan(.42)*(x+3.8)-m*3.4,0,x+3.8),this.target.position.set(-Math.tan(.42)*(x-3.8)+(1-m)*3.4,0,x-3.8)}else t.gap&&(this.gap.position.z=6.5*((s-r)/(o-r)-.5));l?s/=r:c?s=(s-o)/(a-o):t.gap&&(s=K((s-r)/(o-r),0,1)),this.rail.position.z=c?6.9*s:0,u.h=l||c?Math.sin(s*Math.PI)*(t.gap?1:.7):0,this.camera.position.set(t.gap?3.65:i?1.92:.5,(i?1.72:1.22)+u.h,t.gap?-3.86:-4.91),this.camera.lookAt(0,(i?.75:.81)+u.h,0);let f=h?u.grind:u.air;h?f.press=(t.press||0)*zt(Math.min(1,s*(t.pop?6:4),t.pop?1:(1-s)*4)):f.entryPress=c&&t.press||0;let d=t.rewind?s<.5?ua(s*2):-ua(s*2-1):(t.flip||0)*ua(s);f.spin.angle=(t.spin||0)*ua(s),f.spin.duration=t.spin?1:0,h||(f.flip.angle=l?0:c?(t.flip||1)*ua(s):d,f.flip.duration=f.flip.angle?1:0),f.grip=t.grab,f.gripPose=t.grab?zt(Math.min(1,s*4,(1-s)*4)):0,f.special=qn[t.special],f.specialTime=s,f.specialLength=1,f.t=c?s:e*oi/4,u.time=e*oi/4,this.rider.update(this.ride,1/30),this.draw.render(this.scene,this.camera)}},no;function rm(n,t,e=!1){let i=e?O_:sm;no??(no=new Zu(n("clouds.webp")));let s=M=>document.getElementById(M),r=s("bookTabs"),o=s("bookList"),a=s("screen"),l=s("bookMotion"),c=s("previewTime");a.prepend(no.canvas);let h=1,u=0,f,d,m,x=!t.lowMotion;function g(){no.render(i[h][1][u][3],f,h===3),c.style.transform="scaleX("+f+")"}function p(M){x&&M-d>=1e3/40&&(f=(f+Math.min(M-d,100)/(h===2||h===3?2640:2150))%1,d=M,g()),x&&(m=requestAnimationFrame(p))}function _(M){u=M;let[A,T,C]=i[h][1][u];s("previewName").textContent=A,s("previewKeys").textContent=T,s("previewDesc").textContent=t.difficulty==="pro"&&k_[A]||C,[...o.children].forEach((b,S)=>b.setAttribute("aria-pressed",S===u)),f=x?0:.45,d=performance.now(),g()}function v(M,A=0){h=M;let[,T,C]=i[h];[...r.children].forEach((b,S)=>b.setAttribute("aria-pressed",M===S)),s("bookHint").textContent=t.difficulty==="pro"?"Tap once per move. Finish, release, then land on green. A boost can save a late trick.":t.difficulty==="sport"&&M===0?"Hold to repeat. Release before landing. Gold earns 25% extra.":C,o.innerHTML=T.map(([b,S])=>`<button><span>${b}</span><kbd>${S}</kbd></button>`).join(""),[...o.children].forEach((b,S)=>b.onclick=()=>_(S)),_(A)}function y(){l.setAttribute("aria-label",x?"Pause demo":"Play demo"),l.innerHTML=`<svg><use href="#i-${x?"pause":"play"}"/></svg>`,cancelAnimationFrame(m),d=performance.now(),x&&(m=requestAnimationFrame(p))}return l.onclick=()=>{x=!x,y()},r.innerHTML=i.map(([M])=>"<button>"+M+"</button>").join(""),[...r.children].forEach((M,A)=>M.onclick=()=>v(A)),no.sky.onload=g,e?v(3):v(1,3),y(),{stop(){cancelAnimationFrame(m),no.sky.onload=null},key(M){let A=Number(M.match(/^(?:Digit|Numpad)([1-8])$/)?.[1]),T=["KeyZ","KeyX","KeyV","KeyC"].indexOf(M);if(e&&M==="KeyG")v(3);else if(A)v(1,A-1);else if(T!==-1)v(0,T);else if(M==="KeyB")v(1,h===1?(u+1)%8:3);else if(M==="ArrowDown"||M==="ArrowUp")_((u+(M==="ArrowDown"?1:7))%8);else if(M==="ArrowLeft"||M==="ArrowRight")v((h+(M==="ArrowRight"?1:i.length-1))%i.length);else return!1;return!0}}}var lm=Math.round(5/wi),tr=3*lm+1,om=(n,t)=>Object.assign(Object.create(Object.getPrototypeOf(n)),n,t),am=(n,t)=>t?.size===n.size?t:new Set(n);function Wc(n,t){let{air:e,grind:i,pipe:s}=n;return om(n,{collected:am(n.collected,t?.course===n.course?t.collected:null),flow:n.flow&&{...n.flow},taps:{...n.taps},spent:{...n.spent},stats:{...n.stats},bank:{...n.bank},parkStats:n.parkStats&&{...n.parkStats},ramp:n.ramp&&{...n.ramp},air:e&&{...e,spin:{...e.spin},flip:{...e.flip},grabs:e.grabs.slice(),tricks:e.tricks.slice(),queue:e.queue.slice(),...e.approach&&{approach:{...e.approach}}},grind:i&&{...i,spin:{...i.spin},moves:i.moves.slice(),...i.incoming&&{incoming:{...i.incoming,queue:i.incoming.queue.slice()}}},pipe:s&&om(s,{visited:am(s.visited,t?.pipe?.visited)})})}var qc=class{constructor(t,e){this.buffer=new Array(tr),this.head=-1,this.size=0,this.record(t,e)}get steps(){return Math.min(lm,this.size-1)}at(t){return this.buffer[(this.head-Math.min(this.size-1,Math.max(0,t))+tr)%tr]}record(t,e){if(t.finished)return;let i=Wc(t,this.buffer[this.head]?.ride);this.head=(this.head+1)%tr,this.size=Math.min(tr,this.size+1),this.buffer[this.head]={ride:i,start:e.start.slice(),flight:e.flight,flightEnd:e.flight?.length,last:e.last,lastEnd:e.last?.frames.length,best:e.best,bestEnd:e.best?.frames.length,longest:e.longest,remaining:e.remaining}}restore(t,e){let i=this.steps;if(!i)return 0;let s=this.at(i);Object.assign(t,Wc(s.ride)),e.start=s.start.slice(),e.flight=s.flight,e.last=s.last,e.best=s.best,e.longest=s.longest,e.remaining=s.remaining,e.flight&&(e.flight.length=s.flightEnd),e.last&&(e.last.frames.length=s.lastEnd),e.best&&(e.best.frames.length=s.bestEnd);for(let r=0;r<i;r++)this.buffer[this.head]=void 0,this.head=(this.head+tr-1)%tr;return this.size-=i,i*wi}};function Ju(n){let{course:t,s:e,x:i,h:s,vh:r,time:o,turn:a,squat:l,brake:c,tuck:h,rail:u,air:f}=n,d=n.ramp?{...n.ramp}:null,m=f&&{t:f.t,hop:f.approach?.hop,railYaw:f.railYaw,kickTime:f.kickTime,grip:f.grip,gripPose:f.gripPose,spin:{...f.spin},flip:{...f.flip},special:f.special,specialTime:f.specialTime,specialLength:f.specialLength,boosted:f.boosted,transfer:f.transfer,alley:f.alley,combo:f.combo,move:f.move,entryPress:f.entryPress,edge:f.edge},x=n.grind&&{...n.grind,moves:[...n.grind.moves],spin:{...n.grind.spin}},g=n.pipe&&{angle:n.pipe.angle,crouch:n.pipe.crouch,height:n.pipe.height,direction:n.pipe.direction,lane:n.pipe.lane};return{course:t,s:e,x:i,h:s,vh:r,time:o,turn:a,squat:l,brake:c,tuck:h,rail:u,air:m,grind:x,ramp:d,pipe:g,preview:n.flow?.next,crash:n.crash,fall:n.fall}}var Yc=class{constructor(){this.start=[],this.flight=null,this.last=this.best=this.longest=null,this.remaining=0}event(t,e){if(t==="jump"||t==="stunt")this.flight=this.start,this.start=[],this.remaining=0;else if(t==="crash"){let i=(this.flight||this.start).slice(-Math.round(1.85/wi)),s=i.at(-1);s&&(this.last={frames:i,fall:e,wall:s.pipe?{side:s.pipe.direction,transfer:s.air?.transfer}:null}),this.start=[],this.flight=null,this.remaining=0}else t==="score"&&e.moves&&this.flight?.length&&(this.last={frames:this.flight,...e},(!this.best||this.last.pts>this.best.pts)&&(this.best=this.last),this.flight=null,this.remaining=e.wall?85:34)}playable(t){if(!t.fall||!this.last?.fall)return this.last;let e=Wc(t);e.emit=()=>{};let i=this.last.frames.slice();for(;e.fall;)e.step(wi),e.fall&&i.push(Ju(e));return{...this.last,frames:i}}rememberFall(t){(!this.longest||t.frames.at(-1).fall.distance>this.longest.frames.at(-1).fall.distance)&&(this.longest=t)}record(t){if(t.crash){this.last?.fall&&(this.last.frames.push(Ju(t)),this.longest!==this.last&&this.rememberFall(this.last));return}if(t.finished&&!this.remaining)return;let e=Ju(t);(t.air||t.rail?.bridge||t.rail?.stunt)&&this.flight?this.flight.push(e):(this.flight=null,this.start.push(e),!t.rail&&this.start.length>(t.pipe?100:28)&&this.start.shift(),this.remaining>0&&(this.last.frames.push(e),this.remaining--))}},Fe=n=>document.getElementById(n),cm=["Orbit","Side","Chase"],Xc=[.25,.5,1],V_=["\xBC\xD7","\xBD\xD7","1\xD7"],hm=(n,t)=>{n.textContent!==t&&(n.textContent=t)},$c=class{constructor(t,e,i,s,r){this.mountain=t,this.clip=e,this.side=e.stunt?.hand||(e.wall?-e.wall.side:e.frames[0].x>0?-1:1),this.fallSide=e.fall&&e.frames.at(-1).pipe?.direction,this.exit=s,this.onImpact=r,this.camera=t.settings.lowMotion?1:0,this.speed=1,this.time=0,this.duration=(e.frames.length-1)*wi,this.scrub=Fe("timeline"),this.scrub.max=e.frames.length-1,this.scrub.oninput=()=>{this.pause(),this.seek(this.scrub.valueAsNumber*wi)};let o=Fe("filmParts");if(e.fall){let{reason:a,rail:l,bonus:c}=e.fall;Fe("filmName").textContent=l?"Rail wipeout":"Wipeout",Fe("filmStats").textContent=fo[a],Fe("filmPoints").textContent=c?"\u2212"+c.toLocaleString("en-US")+" bonus":"Combo broken";let h=e.frames.at(-1).fall;o.textContent=h?Math.round(h.distance)+" m tumble  \xB7  "+h.contacts.length+(h.contacts.length===1?" impact":" impacts")+"  \xB7  "+h.duration.toFixed(2)+" s":"Rewind five seconds to try again"}else{let a=e.wall?.transfer,l=e.wall?.rail?.rails;Fe("filmName").textContent=e.stunt?e.stunt.name:e.gap?e.gap.name+" \xB7 "+e.gap.width+" m":a?"Pipe "+(a.from+1)+" \u2192 "+(a.to+1)+" \xB7 "+(l>1?l+" rails":a.rail?a.rail.name:a.distance+" m"):i?"Best trick":"Last trick",Fe("filmPoints").textContent="+"+e.pts.toLocaleString("en-US"),o.textContent=go(e.parts).join(" + "),Fe("filmStats").textContent=e.moves+(e.moves===1?" move":" moves")+"  \xB7  "+e.time.toFixed(2)+" s air"+(e.wall?"  \xB7  "+e.wall.above.toFixed(1)+" m":"")}o.classList.toggle("long",o.textContent.length>130),o.scrollTop=0,Fe("exitReplay").onclick=s,Fe("replayPlay").onclick=()=>this.toggle(),Fe("angle").onclick=()=>this.view(),Fe("rate").onclick=()=>this.rate(),this.mountain.beginReplay(),this.buttons(),this.seek(0),this.play(),Fe("replayPlay").focus({preventScroll:!0})}buttons(){let t=this.playing?"Pause replay":"Play replay";Fe("replayPlay").setAttribute("aria-label",t),Fe("replayPlay").innerHTML=`<svg><use href="#i-${this.playing?"pause":"play"}"/></svg>`,Fe("angleName").textContent=cm[this.camera],Fe("rate").textContent=V_[this.speed],Fe("rate").setAttribute("aria-label","Playback speed, "+Xc[this.speed]+" times")}seek(t){this.time=K(t,0,this.duration);let e=Math.round(this.time/wi);this.scrub.value=e,this.scrub.style.setProperty("--progress",this.time/this.duration*100+"%"),this.scrub.setAttribute("aria-valuetext",this.time.toFixed(2)+" seconds");let i=this.clip.frames[e],s=i.air,r=i.grind?xo(i.grind,!0).join(" + ")||"Boardslide":"";i.rail?.stunt&&(r=i.rail.name+" \xB7 "+Math.floor(i.grind.distance)+" m"+(r==="Boardslide"?"":" \xB7 "+r)),i.rail?.bridge&&(r=i.rail.name+" \xB7 "+Math.floor(i.grind.distance)+" m \xB7 "+r),s&&(r=[hr(s,!0),s.gripPose>.26?s.grip:"",s.special?.name].filter(Boolean).join(" + "),s.hop&&(r=(r?r+" \u2192 ":"Hop to ")+s.transfer.rail.name),!r&&s.transfer&&(r=s.transfer.steps===2?"Double transfer":"Transfer"),r||(r=s.combo?"Landing":"Takeoff")),hm(Fe("filmMove"),i.crash?"Wipeout!":r),hm(Fe("filmClock"),this.time.toFixed(2)+" s"),this.mountain.renderReplay(i,this.time/this.duration,this.camera,this.side,this.clip.wall?.transfer,this.clip.stunt,this.fallSide)}view(){this.camera=(this.camera+1)%cm.length,this.buttons(),this.seek(this.time)}rate(){this.speed=(this.speed+1)%Xc.length,this.buttons()}play(){if(this.playing)return;this.time>=this.duration&&(this.time=0),this.playing=!0,this.buttons();let t=performance.now(),e=i=>{if(!this.playing)return;let s=this.time+K(i-t,0,100)*.001*Xc[this.speed];if(t=i,this.clip.fall){let r=this.clip.frames.at(-1).fall;for(let o of r.contacts){let a=this.duration-r.age+o.time;this.time<a&&s>=a&&this.onImpact?.(o,Xc[this.speed])}}this.seek(s),s>=this.duration?this.pause():this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}pause(){this.playing=!1,cancelAnimationFrame(this.raf),this.buttons()}toggle(){this.playing?this.pause():this.play()}key(t){let e=t.code;if(!(e==="Tab"||e==="Enter"||e==="NumpadEnter")){if(t.preventDefault(),e==="ArrowLeft"||e==="ArrowRight"){this.pause(),this.seek(this.time+(e==="ArrowLeft"?-.075:.075));return}t.repeat||((e==="Escape"||e==="KeyY")&&this.exit(),(e==="Space"||e==="KeyP")&&this.toggle(),e==="KeyC"&&this.view(),e==="KeyS"&&this.rate(),(e==="Home"||e==="End")&&(this.pause(),this.seek(e==="Home"?0:this.duration)))}}close(){this.pause();for(let t of["exitReplay","replayPlay","angle","rate"])Fe(t).onclick=null;this.scrub.oninput=null,this.mountain.endReplay()}};var so="#263448",G_="#c4d4e7",Kc="#ffbf0b",W_="#62ffdc",um={front:"#63758a",side:"#3f4856",top:"#d2dfed"},ys=25;function fa(n,t,e){let{x:i,s,h:r}=Ai(t,e),{dx:o}=Ba(t,e),a=1/Math.hypot(1,o);return(l,c=0)=>[i+l*a,n.slope(s)+r+c,-s+l*o*a]}function q_(n,t,e){let i=fa(t,e,0),s=Te(e.color,so,.34),r=t.bank(e.mid),o=Ut.gap/2-(Ut.radius-r)/1.75-.04,a=(c,h)=>{let{x:u,h:f,s:d}=Ai(e,c),m=u-e.mid+(f-r)*.49+h*.49,x=Math.max(-o,Math.min(m,o));return[e.mid+x,r+t.slope(d)+.034,-d]},l=Te(t.shadeDeep,"#647b99",.75);for(let c=1;c<=ys;c++){let h=c/ys,u=(c-1)/ys,f=fa(t,e,h),d=u>=Ri,m=.23+.23*Math.cos((h-.5)*8+e.dir);n.quad(i(-.34),i(.34),f(.34),f(-.34),d?"#fbae16":Te(so,"#9fb5c5",m));for(let x of[-1,1]){let g=x*.34,p=x*.44,_=x===1?G_:"#f4f7ff";n.quad(i(g),i(p,-.075),f(p,-.075),f(g),d?"#ffec8b":_),n.quad(i(p,-.075),i(g,-.42),f(g,-.42),f(p,-.075),d?Kc:s)}if(c===1||c===ys){let x=c===1?i:f;n.quad(x(-.44),x(.44),x(.34,-.42),x(-.34,-.42),d?Kc:so)}n.quad(a(u,-1),a(u,1),a(h,1),a(h,-1),l),i=f}for(let c of[.04,.28,.5,.72,.96]){if(e.dir<0&&c===.5)continue;let{x:h,s:u,h:f}=Ai(e,c),d=t.slope(u)+t.bank(h),m=t.slope(u)+f-.31;n.box(h,(m+d)*.5,-u,.28,m-d,.3,um),n.box(h,d+.08,-u,.83,.34,.82,so);let x=m-.24;n.quad([h-.3,x,-u+.18],[h+.3,x,-u+.18],[h+.39,m,-u+.18],[h-.39,m,-u+.18],um.side)}}function fm(n,t,e,i,s){for(let r=0;r<n.pipes-1;r++){let o=new ue;for(let a=t/zi;a<(t+e)/zi;a++)for(let l of[-1,1])q_(o,n,Fa(n,r,a,l));o.mesh(i,s)}}function dm(n,t,e,i=!1){let s=i?"#ff52c6":W_,r=new ue,o=fa(n,t,0);for(let a=1;a<=ys;a++){let l=fa(n,t,a/ys),c=!i&&(a-1)/ys>=Ri,h=c?Kc:s;r.quad(o(-.33,.018),o(.33,.018),l(.33,.018),l(-.33,.018),c?"#ffaf00":i?"#b40a85":"#075d99");for(let u of[-1,1]){let f=u*.34,d=u*.47;r.quad(o(f,.028),o(d,.01),l(d,.01),l(f,.028),h),r.quad(o(d,.01),o(d,-.24),l(d,-.24),l(d,.01),c?"#fffdbc":s)}if(a%2===0){let u=fa(n,t,(a-.5)/ys),f=c?so:"#f7ffff";r.tri(o(-.31,.051),o(.31,.051),u(0,.051),f)}o=l}if(i){let a=n.slope(t.s)+Ai(t,0).h;for(let l=0;l<2;l++){let c=(h,u)=>[t.x+h,a+2.42+l*.89+u,-t.s];for(let h of[-1,1])r.quad(c(0,0),c(h*1.18,.55),c(h*1.18,.96),c(0,.42),l?"#fff1fb":s)}}for(let[a,l]of i?[[0,s]]:[[0,s],[Ri,Kc]]){let{x:c,h,s:u}=Ai(t,a);for(let f of[-1,1]){let d=n.slope(u)+h,m=c+f*1.49;r.box(m,d+.35,-u,.18,1.65,.18,so),r.box(m,d+1.06,-u,.23,.99,.22,l),r.box(m,d+1.57,-u,.23,.12,.23,"#ffffff")}}return r.mesh(e)}var{radius:pa,flat:un,rim:Fn,arc:Wi}=Ut,ui="#0c1b49",da="#3065db",X_="#c9edff",Zc="#ffdd09",ju=(n,t)=>t>0?n.flags:n.second;function mm(){return hi(1024,128,(n,t,e)=>{n.fillStyle="#0e1947",n.fillRect(0,0,t,e),n.font="italic 900 112px Race,sans-serif",n.textAlign="right",n.fillStyle="white",n.fillText("POWDER",535,103),n.textAlign="left",n.fillStyle=Zc,n.fillText("RUSH",545,103);for(let i of[-1,1])for(let s=0;s<3;s++){let r=t*.5+i*(321+s*49);Ze(n,s===0?Zc:"#7eb8ff",[r-16,0,r+14,0,r-11,128,r-41,128])}})}function Y_(n,t,e,i,s){let r=[0,4,un],o=t.colors?24:32;for(let l=1;l<=o;l++)r.push(un+(Wi-un)*l/o);let a=r.map(l=>({..._i(l),q:l}));for(let l of[-1,1]){let c=[...a];if(s.includes(l))for(let u of[2,6,12,25,45,72,130,240])c.push({x:Fn+u,h:t.bank(Fn+u),q:Wi+u,angle:0});let h;for(let u=e;u<=e+i;u+=t.colors?10:5){let f=c.map(({x:d,h:m,q:x,angle:g})=>{let p=Math.sin(g),_=.042*Math.sin(u*.45+x*.18)+.051*Math.cos(u*.103-x*.38),v=t.colors?l:-l,y=d>Fn?.19:.32+p*(v<0?.49:-.25)+.13*p**6,M=K((d-Fn-5)/20,0,1),A=M*(Math.cos(u*.14+x)*.57-.15),T=Te(t.snow,t.shade,K(y+_+M*.37,0,1));return[[l*d,t.slope(u)+m+A,-u],T,[x*l/16,u/16]]});if(h)for(let d=1;d<f.length;d++)for(let m of[h[d-1],h[d],f[d],f[d],f[d-1],h[d-1]])n.vertex(...m);h=f}}}function $_(n,t,e,i,s){let r=ju(t,s),o=(l,c,h=.038)=>{let{x:u,h:f,angle:d}=_i(l);return[s*(u-h*Math.sin(d)),t.slope(c)+f+h*Math.cos(d),-c]};function a(l,c,h,u=e,f=e+i){n.quad(o(l,u),o(l+c,u),o(l+c,f),o(l,f),h)}a(un-.14,.19,"#7ab5f3"),a(un+.22,.07,"#a6d0ff"),a(Wi-1.05,.15,da),a(Wi-.64,.63,r),a(Wi-.68,.06,ui),t.colors&&(a(Wi-2.45,1.24,Te(r,t.shade,.14)),a(Wi-2.65,.21,ui),a(un+.39,.14,r)),a(Ut.popLine-.28,.45,"#368fff"),a(Ut.popLine+.21,.13,"#f0fcff");for(let l=e;l<e+i;l+=20){let c=t.colors?2:1;for(let h=un;h<Wi-.9;h+=c){let u=Math.min(Wi-.9,h+c),d=h<=un+1||h>=Wi-4?"#498af8":"#91c1ff";n.quad(o(h,l),o(h,l+.32),o(u,l+.32),o(u,l),d)}for(let h=0;h<5;h++){let u=l+h*4;a(Wi-1.52,.46,ui,u,u+.17),a(un-(h?.47:1.12),h?.3:.94,da,u,u+.16)}for(let h=0;h<3;h++){let u=un+13.3+h*2.32,f=Te(h===2?r:da,t.shade,h===2?.12:.38),d=t.colors?3:8;for(let m=0;m<d;m++){let x=m/d,g=(m+1)/d,p=u-2.5*x,_=u-2.5*g;for(let v of[-1,1]){let y=l+10+v*x*3.54,M=l+10+v*g*3.54;n.quad(o(p,y,.062),o(_,M,.062),o(_+1.02,M,.062),o(p+1.02,y,.062),f)}}}if(!t.colors)for(let h=0;h<4;h++)a(.03,.15,"#87baf9",l+h*5,l+h*5+1.75)}}function K_(n,t,e,i,s,r){let o=ju(e,r),a=(l,c,h)=>[r*(Fn+l),e.slope(h)+pa+c,-h];n.quad(a(0,.02,i),a(.7,.02,i),a(.7,.02,i+s),a(0,.02,i+s),o);for(let l=i;l<i+s;l+=10){let h=r>0?l+10:l,u=r>0?l:l+10;if(n.quad(a(4.45,-.09,h),a(4.45,-.09,u),a(4.45,1.29,u),a(4.45,1.29,h),ui),n.quad(a(4.4,1.29,h),a(4.4,1.29,u),a(4.4,1.29+.12,u),a(4.4,1.29+.12,h),o),l/10%2===0)t.panel(a(4.4,.09,h),a(4.4,.09,u),a(4.4,1.24,u),a(4.4,1.24,h));else for(let f=0;f<7;f++){let d=l+f*1.36+.24;n.quad(a(4.39,.12,d),a(4.39,.12,d+.6),a(4.39,1.18,d+1.2),a(4.39,1.18,d+.6),f===3?Zc:o)}if(n.pipe(a(4.36,0,l),a(4.36,1.41,l),.081,ui,4),l/10%4===0){n.pipe(a(4.95,-.1,l),a(4.95,7.42,l),.062,ui,4);let d=(m,x)=>a(4.95+m*.67,x,l+m*.81);n.quad(d(0,1.7),d(1.48,2.3),d(1.48,7.4),d(0,7.4),o);for(let m=0;m<3;m++){let x=m*.68+2.42;n.quad(d(.038,x),d(1.45,x+.69),d(1.45,x+.97),d(.038,x+.28),X_)}}}}function Z_(n,t,e,i){let s=i*(Fn+10.7),r=t.slope(e)+pa,o=13.8,a=(c,h,u=0)=>[s+c,r+h,-e+u];n.pipe(a(0,-.9),a(0,o),.145,ui,6),n.pipe(a(0,-.1),a(0,2.15),.43,ju(t,i),6);for(let c of[-1,1])n.pipe(a(0,o-2.5),a(-.29*i,o,c*1.65),.072,ui,5);let l=(c,h,u=0)=>a(c*.48-i*u,o+h,-i*c*.88+u*.5);n.quad(l(-2.29,-1.32),l(2.29,-1.32),l(2.29,1.32),l(-2.29,1.32),ui);for(let c=0;c<5;c++)for(let h=0;h<3;h++){let u=(c-2)*.86,f=(h-1)*.8;for(let d of[0,1]){let m=d?.28:.39,x=(g,p)=>l(u+m*g,f+m*p,d?.09:.045);n.quad(x(-1,-1),x(1,-1),x(1,1),x(-1,1),d?"#fffbd3":"#a4ecff")}}}function J_(n,t,e,i,s){let r=(a,l,c)=>[i*(Fn+a),t.slope(e+c)+pa+l,-e-c],o=["#263072","#19c7fd","#ee306a","#3b4dab","#ff9039","#fff6ee","#6241cf"];for(let a=0;a<4;a++){let l=5.4+a*1.42,c=.75*a;n.quad(r(l,-.34,0),r(l,c,0),r(l,c,25),r(l,-.34,25),ui),n.quad(r(l,c,0),r(l+1.43,c,0),r(l+1.43,c,25),r(l,c,25),"#687eb8");for(let h=0;h<23;h++){if(s()<.16)continue;let u=h*1.05+s()*.42+.35,f=c+.91+.28*s(),d=o[Math.floor(s()*o.length)],m=(x,g)=>r(l+.72,f+g,u+x);n.quad(m(-.26,-.73),m(.26,-.73),m(.32,.05),m(-.31,.05),d),n.quad(m(-.19,.05),m(.2,.05),m(.16,.44),m(-.16,.44),ui),n.quad(m(-.19,.29),m(.18,.29),m(.16,.49),m(-.16,.49),s()>.5?Zc:d),s()>.66&&n.quad(m(.18,0),m(.31,-.2),m(.57,.54),m(.46,.58),d)}}}function j_(n,t,e,i,s,r){let o=(a,l,c)=>[s*a,t.slope(l)+pa+c,-l];for(let a of[0,1]){let l=86+a*46,c=h=>{let u=h*.066+a*4+s,f=-6+a*6+Math.sin(u*.58)*3+Math.sin(u*1.31)*4.3+Math.sin(u*3.4)*1.76;return o(l+6*Math.sin(u),h,f)};for(let h=e;h<e+i;h+=5){let u=c(h),f=c(h+5),d=u[1]<f[1],m=o(l-24,h,-12-a*10),x=o(l-24,h+5,-12-a*10),g=d?.23:.09,p=.11+r()*.3,_=(M,A,T)=>M.map((C,b)=>C+(A[b]-C)*T),v=_(u,m,p),y=_(f,x,g);n.quad(m,v,y,x,d?"#5579c4":"#2654ac"),n.quad(u,f,y,v,d?"#d3e9ff":"#789eff")}}for(let a=0;a<i*86/80;a++){let l=65+r()*15,c=e+i*r(),h=t.bank(l)-pa-1.62,u=6+r()*9+Math.cos(c*.19)*2,f=u*(.21+r()*.08),d=o(l,c,h+u),m=o(l,c-f,h),x=o(l,c+f,h),g=r()>.5?"#274087":"#183071";n.tri(m,d,x,g),n.tri(m,o(l-f,c,h+.3),d,"#496dc0")}}function Q_(n,t,e,i,s,r){let o=(u,f,d=0)=>[r*(Fn+u),e.slope(f)+e.bank(r*(Fn+u))+d,-f],a=Te(e.flags,ui,.08),l=5.5/1.75,c=(u,f,d,m=0)=>n.quad(o(u,i,m),o(f,i,m),o(f,i+s,m),o(u,i+s,m),d);c(0,.26,a),c(.26,l,r===1?"#657992":"#45596f"),c(.32,.56,"#d5e4f4",.045),c(l,l+.38,ui);let h=Te(e.shade,"#9daec4",.63);for(let u=i;u<i+s;u+=10){let f=l+.38,d=10;t.panel(o(f,u),o(d,u),o(d,u+10),o(f,u+10),h,[f*r/16,u/16],[d*r/16,u/16],[d*r/16,(u+10)/16],[f*r/16,(u+10)/16]),n.quad(o(.56,u,.055),o(.56,u+.14,.055),o(l,u+.14,.055),o(l,u,.055),"#34455d"),n.quad(o(.59,u,.06),o(.59,u+2.7,.06),o(.79,u+2.7,.06),o(.79,u,.06),a)}c(9.86,10,"#849ab5",.024)}var Qu=n=>n.colors.map((t,e)=>tv(e+1,t));function tv(n,t){let e=hi(512,384,(i,s,r)=>{i.fillStyle=ui,Ze(i,ui,[52,0,510,0,460,384,2,384]),Ze(i,t,[64,13,495,13,448,370,17,370]);for(let o=0;o<4;o++){let a=44+o*40;Ze(i,ui,[a,370,a+13,370,a+63,309,a+50,309])}i.fillStyle="#fff",i.font="italic 900 363px Race,sans-serif",i.textAlign="center",i.fillText(String(n).padStart(2,"0"),261,285);for(let o=0;o<3;o++){let a=248+o*52;Ze(i,"#ffec6b",[a,349,a+24,349,a+56,303,a+32,303])}});return new ye({map:e,side:de,alphaTest:.42})}function ev(n,t,e,i,s,r,o){let a=new ue,l=(h,u,f=.042)=>[h,n.slope(u)+f,-u],c=(h,u,f,d,m)=>r.quad(l(h,f),l(h+u,f),l(h+u,d),l(h,d),m);for(let h=t;h<t+e;h+=40){a.panel(l(-3.32,h+12),l(3.32,h+12),l(3.32,h+20),l(-3.32,h+20));for(let u of[-1,1]){c(u*4.67,.17,h+4,h+28,n.flags),c(u*4.99,.07,h+8,h+24,da),c(u*1.4,.19,h+26,h+36,n.flags);for(let p=0;p<3;p++)c(u*5.48,.33,h+10+p*4,h+11+p*4,da);let f=(p,_)=>{let{x:v,h:y,angle:M}=_i(p);return[u*(v-.068*Math.sin(M)),n.slope(_)+y+.068*Math.cos(M),-_]},d=h+15,m=u>0?d+4:d,x=m-u*4,g=Wi-8.17;for(let p=0;p<5;p++){let _=p/5,v=(p+1)/5,y=g+4*_,M=g+4*v;a.panel(f(y,m),f(y,x),f(M,x),f(M,m),"#fff",[0,_],[1,_],[1,v],[0,v])}}}o.lanes??(o.lanes=Qu(n)),a.mesh(o.lanes[i],s)}function pm(n,t,e,i,s,r,o,a,l){let c=new ue,h=new ue,u=new ue,f=t*i,d=Oi(n.seed+t*6793);Y_(h,n,f,i,a),n.colors&&ev(n,f,i,o,l,c,e);for(let m of[-1,1]){if($_(c,n,f,i,m),!a.includes(m)){Q_(c,h,n,f,i,m);continue}K_(c,u,n,f,i,m),j_(c,n,f,i,m,Oi(n.seed+t*413+m*13));let x=m===1?0:13;for(let p=7;p<i;p+=40)Z_(c,n,f+p+x,m);let g=i<80;(t+m)%3!==0?J_(c,n,f+(g?6:14+x),m,d):r(c,n,m*45,f+(g?21:29+x),m);for(let p=0;p<i*18/80;p++){let _=f+i*d(),v=m*(43+d()*24);s(c,n,d,v,_,6+d()*13,!1)}}h.mesh(e.piste,l),c.mesh(e.static,l),c.forest?.mesh(e.pines,l),u.p.length&&u.mesh(e.banner,l)}function gm(n,t,e,i,s,r){let o=new ti;return n.pipes===1?(pm(n,t,e,i,s,r,0,[-1,1],o),o):(n.centers.forEach((a,l)=>{let c=new ti;c.position.x=a,o.add(c);let h=l===0?[-1]:l===n.pipes-1?[1]:[],u=d=>n.bank(a+d),f={...n,bank:u,floor:(d,m)=>n.slope(m)+u(d),flags:n.colors[l],second:n.colors[l]};pm(f,t,e,i,s,r,l,h,c)}),fm(n,t*i,i,e.static,o),o)}var ma="#12224b",tf="#faffff",xm="#16e6fb",ym="#ffdf11";function _m(){return hi(1024,384,(n,t)=>{for(let[e,i]of["PIPE CITY","MEGA PARK"].entries()){n.save(),n.translate(0,192*e),n.fillStyle=ma,n.fillRect(0,0,t,192),n.font="italic 900 152px Race,sans-serif",n.textAlign="center",n.fillStyle=tf,n.fillText(i,t/2,148,631);for(let s of[-1,1]){n.save(),n.translate(s<0?0:t,0),n.scale(-s,1);for(let r=0;r<3;r++){let o=r*48;Ze(n,r===2?ym:e?"#ff4081":xm,[o,0,o+32,0,o+70,96,o+32,192,o,192,o+38,96])}n.restore()}n.restore()}})}function vm(n,t,e,i,s,r){let o=s>0,a=o?0:i.tail.x,l=o?2:i.tail.lane,c=i.colors[l],{arc:h,flat:u,rim:f}=Ut,d=(y,M,A=0)=>[y,i.floor(y,M)+A,-M],m=[0,4,u];for(let y=1;y<=24;y++)m.push(_i(u+(h-u)*y/24).x);let x=[];for(let y of i.centers)for(let M of[-1,1]){let T=y*M===i.centers.at(-1)?[2,6,12,25,45,72,130]:[.26,5.5/1.75,6,10];for(let C of[...m,...T.map(b=>b+f)]){let b=y-a+M*C,S=C>f?.41:.32+K((C-u)/Ut.radius,0,1)*(M<0?.5:-.16);x.push({x:b,face:S})}}x.sort((y,M)=>y.x-M.x);let g;for(let y=s;y<=s+r;y+=4){let M=i.blend(y),A=[];for(let{x:T,face:C}of x){let b=K(T,-32,32),S=Qt(b,T,M),P=b===T?i.bank(T,y):Qt(i.bank(b,o?s:s+r),i.city.bank(T+a),M),L=.045*Math.cos(y*.24+S*.34)+.04*Math.sin(y*.11-S*.16),U=Qt(.19+K((Math.abs(T)-12)/6,0,1)*(T>0?.55:.09),C,M);A.push([[S,i.slope(y)+P,-y],Te(i.snow,i.shade,K(U+L,0,1)),[T/16,y/16]])}if(g)for(let T=1;T<A.length;T++)for(let C of[g[T-1],g[T],A[T],A[T],A[T-1],g[T-1]])t.vertex(...C);g=A}for(let y of[-1,1]){for(let M=0;M<r;M+=4){let A=s+M,T=(b,S,P=.095)=>d(y*(Qt(15.6,7.86,i.blend(A+b))+S),A+b,P);n.quad(T(0,0),T(0,.33),T(4,.33),T(4,0),c),n.quad(T(0,.51),T(0,.63),T(4,.63),T(4,.51),ma),M%12===0&&n.quad(T(0,-.45),T(0,-1),T(3,-1),T(3,-.45),xm);let C=(b,S)=>{let{x:P,angle:L}=_i(S);return d(y*(P-.09*Math.sin(L)),A+b,.1)};for(let[b,S,P]of[[h-2.7,1.42,c],[h-.64,.63,ma],[Ut.popLine-.25,.39,"#428aff"]])n.quad(C(0,b),C(0,b+S),C(4,b+S),C(4,b),P)}for(let M=0;M<4;M++){let A=s+11+18*M,T=y*20.8,C=i.floor(T,A),b=(L,U,H=0)=>[T+y*L,C+U,-A+H],S=L=>L*.115,P=1.64;n.pipe(b(0,-1),b(S(9),9),.117,ma,5),n.quad(b(S(1),1),b(S(1)+P,1.4),b(S(9)+P,9.4),b(S(9),9),ma);for(let L=0;L<5;L++){let U=2.05+1.26*L;n.quad(b(S(U),U,.034),b(S(U)+P,U+.4,.034),b(S(U)+P,U+1.08,.034),b(S(U),U+.68,.034),L===4?ym:L%2?tf:c)}}for(let M=0;M<3;M++){let A=s+54+M*6,T=(C,b)=>d(y*C,A+b,.065);n.quad(T(.12,1.62),T(3.4,0),T(3.4,1.04),T(.12,2.68),M===2?c:"#2680ed")}}let p=s+31,_=p+12,v=o?.5:0;e.panel(d(-6.1,p,.072),d(6.1,p,.072),d(6.1,_,.072),d(-6.1,_,.072),tf,[0,v],[1,v],[1,v+.5],[0,v+.5])}var Bn="#132450",ef="#425f8c",jc="#f8fcff",iv="#ffbc08",bm="#fff25a",nv=n=>n.loop?["#f92c62","#940863","#ff7c3e"]:["#15ffe3","#1851e8","#91fcff"],ir=(n,t,e=0)=>[n,t*yi+e,-t],Jc=(n,t,e)=>[n.x+t*n.side[0]+e*n.up[0],yi*n.s+n.h+t*n.side[1]+e*n.up[1],-n.s+t*n.side[2]+e*n.up[2]];function Sm(n,t,e){let{path:i,loop:s}=e,[r,o,a]=nv(e),l=s?2.54:.69,c=s?.63:.43,h=i.length-1,u=m=>(4.5-l)*Cs(m.at),f=(m,x,g)=>Jc(m,x+Math.sign(x)*Math.min(Math.abs(x)/l,1)*u(m),g);for(let m=0;m<h;m++){let x=i[m],g=i[m+1],p=(b,S=0)=>f(x,b,S),_=(b,S=0)=>f(g,b,S),v=(b,S,P,L,U)=>n.quad(p(b,S),p(P,L),_(P,L),_(b,S),U),y=x.at/e.length>=Vn,M=y?iv:r,A=Math.min(1,Math.max(0,.46+.46*x.up[1]-.22*x.up[0])),T=y?"#ffc417":s?Te("#839bcb","#fbffff",A):Te("#122058","#3b78af",A);if(s&&!y){let b=x.at/12,S=g.at/12;t.panel(p(-l),p(l),_(l),_(-l),T,[0,b],[.44,b],[.44,S],[0,S])}else v(-l,0,l,0,T);v(l,-c,-l,-c,m%9===0?ef:Bn);for(let b of[-1,1]){let S=b*l,P=S+b*(s?.38:.165);if(v(S,0,P,.045,M),v(P,.045,P,-.095,m%7===0?jc:y?bm:a),v(P,-.095,P,-c,y?"#ff8209":m%9===0?M:o),v(P,-c,S,-c,Bn),s&&v(S,-.64,b*(l-.47),-.99,m%9===0?r:"#213970"),m%8<3&&v(S-b*.15,.014,S-b*.28,.014,y?Bn:r),s&&m%4===0){let L=Math.min(m+4,h);n.quad(p(b*1.65,-.65),p(b*1.78,-.65),Jc(i[L],b*.12,-1.19),Jc(i[L],0,-1.19),ef)}}if(m%6===0||m===h-1){let b=s?l+.38:l+.165;n.quad(p(-b,-.12),p(b,-.12),p(b,-c),p(-b,-c),Bn)}if(m%7===1&&m+2<=h){let b=y?Bn:s?"#3263ce":jc,S=(P,L)=>f(i[m+2],P,L);for(let P of[-1,1]){let L=P*l*.51;n.quad(p(L,.041),_(L,.041),S(0,.041),_(0,.041),b)}}let C=(b,S)=>ir(b.x+b.h*.29+S*(l+u(b)),b.s-b.h*.12,.067);n.quad(C(x,-1),C(x,1),C(g,1),C(g,-1),"#94b4e4")}let d=s?[.082,.123,.88,.92]:e.turns===2?[.115,.5,.885]:[.154,.846];for(let m of d){let x=i[Math.round(h*m)];if(!(x.h<.35))for(let g of[-1,1]){let p=x.x+g*(s?2:1.4);n.pipe(ir(p,x.s,-.06),Jc(x,g*l*.77,-c*.68),.17,ef,5),n.box(p,yi*x.s+.13,-x.s,.69,.27,.95,Bn)}}for(let m of[-1,1]){let x=m*4.9,g=(p,_,v=0)=>ir(x+m*p,e.s+v,_);n.pipe(g(0,0),g(.58,6.5),.17,Bn,5),n.pipe(g(.08,.3),g(.58,6.1),.117,r,5),n.quad(g(.12,1.1),g(1.35,1.76),g(1.76,6.4),g(.53,5.9),o);for(let p=0;p<4;p++){let _=1.68+p*.95,v=.2+p*.077;n.quad(g(v,_,-.05),g(v+1,.5+_,-.05),g(v+1,.85+_,-.05),g(v,.35+_,-.05),p===3?bm:jc)}n.quad(g(0,.12,-18),g(-.28,.12,-18),g(-1.8,.12),g(-1.4,.12),r)}}var ga=[0,3.5,11,26,50,85,152],_s=[1,.956,.86,.715,.51,.27,0];function er(n,t,e){let i=ga[e],s=n+t*351,r=Math.sin(s*.177)+.7*Math.sin(s*.097)+.45*Math.sin(s*.438),a=(1.6+Math.max(0,r+.7)**2*2.4)*(1-e/ga.length)**3-i,l=41+r*3.8+i*(.56+.13*r);return ir(t*l,n,a)}function Mm(n,t,e,i){let s=i?e.end:e.s,r=i?-1:1,o=i?"#3edcfc":"#fa4070",a=(h,u,f)=>ir(h,s+f*r,u);function l(h,u){if(h<0||h>20)return er(s,Math.sign(h),u);let f=(h-10)/10,d=Math.cos(h*.78)*.67+Math.sin(h*1.7+.6),m=Math.sin(s*.12+h*2+u)*.6+d,x=ga[u],g=Math.sqrt(x),p=f*(32+.33*x)+.52*g*m,_=g*(1.25+.86*m)+x*.12;return a(p,-x+g*d*.43,_)}for(let h=-1;h<=20;h++)for(let u=0;u<ga.length-1;u++){let f=l(h,u),d=l(h+1,u),m=l(h+1,u+1),x=l(h,u+1),g=(h+1)/22,p=g+1/22,_=Math.sin(h*.7)>.36,v=u===0?"#fbf6ff":u>=4?"#b1a8cc":_?"#dcedff":"#b1cbf9";t.panel(f,d,m,x,v,[g,_s[u]],[p,_s[u]],[p,_s[u+1]],[g,_s[u+1]])}if(n.quad(a(-18,-.04,.035),a(18,-.04,.035),a(18,-.82,.89),a(-18,-.82,.89),o),!i)return;let c=(h,u,f)=>ir(h,s+u,f);for(let h=-8;h<8;h++){let u=h*2;n.quad(c(u,0,.09),c(u+2,0,.09),c(u+2,1.3,.09),c(u,1.3,.09),h%2?Bn:o)}for(let h of[-1,1]){let u=h*14;n.pipe(c(u,1,-.2),c(u,1,7),.22,Bn,6);for(let f=0;f<3;f++)n.box(u,s*yi+3+f*1.23,-s-1,.69,.84,.68,f===1?jc:o);for(let f=0;f<5;f++){let d=8+f*5;n.quad(c(h*11,d,.1),c(h*8,d+2,.1),c(h*8,d+3,.1),c(h*11,d+1,.1),"#258dd9")}}}function wm(n,t,e,i,s,r,o,a,l,c){let h=i+s;for(let f of e.gaps)f.s>=i&&f.s<h&&Mm(n,t,f,!1),f.end>=i&&f.end<h&&Mm(n,t,f,!0);let u=(f,d)=>e.gaps.every(m=>f+d<m.s||f-d>m.end);for(let f of[-1,1]){let d=m=>ir(f*32,m,e.bank(f*32,m));for(let m=i;m<h;m+=2){if(e.inGap(m+1))continue;let x=(m-i)/s,g=x+2/s;t.panel(d(m),d(m+2),er(m+2,f,0),er(m,f,0),"#f8faff",[x,1],[g,1],[g,.88],[x,.88]);for(let p=0;p<ga.length-1;p++)t.panel(er(m,f,p),er(m+2,f,p),er(m+2,f,p+1),er(m,f,p+1),f>0?"#dbe4ff":"#a9bce8",[x,_s[p]],[g,_s[p]],[g,_s[p+1]],[x,_s[p+1]])}for(let m=0;m<17;m++){let x=i+(m+r())*s/17,g=f*(20.5+r()*9);u(x,6)&&(m%4===0?a(n,e,r,g,x,1.7+r()*1.7,3+r()*4.7):o(n,e,r,g,x,4+r()*9.5))}for(let m=0;m<4;m++){let x=i+m*20;!u(x,4)||e.gaps.some(g=>g.s>x&&g.s-x<32)||(l(n,e,f*17.65,x,-f,m%2?e.flags:e.second,m%2===1),u(x+8,9)&&c(n,e,f*16.5,f*16.69,x+1,14,e.second,.13))}}}var vs="#fffef6",Ve="#0b2343",sv="#ff4e16",ro="#ffdf00";var ie=(n,t,e,i=0)=>[n.center(e)+t,n.slope(e)+i,-e],gi=(n,t,e,i=0)=>[n.center(e)+t,n.floor(t,e)+i,-e];function Am(){let n=new Ue;return n.colorSpace=Xe,n.wrapS=n.wrapT=is,n.anisotropy=4,n}function Rm(){return hi(1024,128,(n,t,e)=>{n.fillStyle=Ve,n.fillRect(0,0,t,e);for(let i=0;i<32;i++)for(let s=0;s<4;s++)(i<9||i>22)&&(i+s)%2&&(n.fillStyle=vs,n.fillRect(i*32,s*32,32,32));n.fillStyle=ro,n.textAlign="center",n.textBaseline="middle",n.font="italic 900 124px Race, sans-serif",n.fillText("FINISH",t/2,e/2-5,420)})}function rv(n,t,e){let i=t.megaPark?[-32,-27,-22,-20,-18,-17,-16,-15,-14,-13,-10,-5,0,5,10,13,14,15,16,17,18,20,22,27,32]:[-100,-60,-44,-32,-27,-22,-20,-19,-18,-17,-16,-15,-14,-13,-11,-8,-5,-2,1,4,7,10,12,13,14,15,16,17,18,19,20,22,27,32,44,60,100],s;for(let r=e;r<=e+De;r+=2){let o=i.map(a=>{let l=Math.abs(a),c=K((l-19)/8,0,1),h=K((l-12)/6,0,1),u=.052*Math.sin(a*.25+r*.09)+.04*Math.sin(a*.47-r*.26)+.036*Math.cos(r*.33+a*.06),f=t.megaPark?0:c*(Math.sin(a*.33+r*.071)*.86+.54*Math.cos(a*.36-r*.193)),d=.19+u*1.47+h*(a>0?.53:.06)+c*.17;t.index===1&&(d+=h*(a<0?.54:-.4));let m=Te(t.snow,t.shade,K(d,0,1));return[gi(t,a,r,f),m,[a/16,r/16]]});t.megaPark&&t.inGap(r-1)&&(s=null);for(let a=1;s&&a<i.length;a++)for(let l of[s[a-1],s[a],o[a],o[a],o[a-1],s[a-1]])n.vertex(...l);s=o}}function ya(n,t,e,i,s,r,o,a=.065){let l=Math.ceil(r/2);for(let c=0;c<l;c++){let h=s+c*r/l,u=s+(c+1)*r/l;n.quad(gi(t,e,h,a),gi(t,i,h,a),gi(t,i,u,a),gi(t,e,u,a),o)}}function xa(n,t,e,i,s,r,o=!0){let[a,l,c]=gi(t,i,s,o?-.55:-1.35),h=r*(.188+e()*.068),u=e()<.5?.002:.502,f=u+.496,d=Math.sign(i)*(.37+e()*.51),m=Te(t.snow,t.shade,o?.035:e()*.51),x=n.forest??(n.forest=new ue),g=(y,M,A)=>{let T=(C,b)=>[a+C*y,l+b*r,c+C*M];x.panel(T(-1,0),T(1,0),T(1,1),T(-1,1),A,[u,0],[f,0],[f,1],[u,1])};if(g(h,h*d,m),Math.abs(i)<t.half&&!t.pipe&&g(-h*d,h,m),!o||Math.abs(i)>25)return;let p=Te(t.shade,t.snow,.46),_=r*(t.index===1?1.07:-.76),v=(y,M)=>gi(t,i+_*M,s-r*.36*M+h*y,.055);for(let y=0;y<4;y++){let M=y/4,A=M+.25;(n.details??(n.details=new ue)).panel(v(-1,M),v(1,M),v(1,A),v(-1,A),p,[u,M*.48],[f,M*.48],[f,A*.48],[u,A*.48])}}function nf(n,t,e,i,s,r,o){let[a,l,c]=gi(t,i,s,-1.42),h=e()>.46,u=h?.522:.002,f=h?.999:.517,d=n.details??(n.details=new ue),m=Te(t.snow,t.shade,.095),x=(g,p)=>[a+g*r,l+p*o,c+Math.sign(i)*g*r*.48];d.panel(x(-1,0),x(1,0),x(1,1),x(-1,1),m,[u,.51],[f,.51],[f,1],[u,1])}function Qc(n,t,e,i,s,r,o=!1){let[a,l,c]=gi(t,e,i),h=o?4.8:2.17;n.pipe([a,l-.12,c],[a,l+h,c],o?.055:.035,Ve,4);let u=a+s*(o?.9:.88);if(o){let f=(d,m,x=.04)=>[a+s*d,l+m,c+x];n.quad(f(0,1.01),f(.82,1.36),f(.82,h-.03),f(0,h),r);for(let d=0;d<3;d++){let m=1.4+.61*d;n.quad(f(.02,m,.062),f(.82,m+.44,.062),f(.82,m+.64,.062),f(.02,m+.2,.062),vs)}}else n.tri([a,l+h,c],[u,l+h-.32,c-.16],[a,l+h-.63,c],r)}function Tm(n,t,e,i,s){let[r,o,a]=gi(t,e,i,-1),l=(h,u,f)=>[r+h,o+u,a+f],c={front:"#87432a",side:"#602e29",top:"#af6a35"};n.box(...l(0,2,0),8,5.5,6,c);for(let h=0;h<7;h++)n.box(...l(0,.4+h*.7,0),8.1,.07,6.1,"#452733");n.box(...l(0,4.75,0),8.65,.25,6.42,Ve);for(let h of[1,-1])n.tri(l(0,7.23,3*h),l(-4,4.75,3*h),l(4,4.75,3*h),c.side),n.quad(l(0,7.45,4),l(0,7.45,-4),l(4.83*h,4.92,-4),l(4.83*h,4.92,4),h>0?t.snow:t.shade),n.quad(l(4.83*h,4.92,4),l(4.83*h,4.92,-4),l(4.83*h,4.51,-4),l(4.83*h,4.51,4),t.shade),n.quad(l(4.83*h,4.92,4),l(0,7.45,4),l(0,7.11,4),l(4.83*h,4.51,4),t.snow);n.box(...l(-2.2,6.8,-1),.82,2.6,.87,c),n.box(...l(-2.2,8.1,-1),1.04,.18,1.04,vs);for(let h=-1;h<2;h++){let u=t.index===0?"#ffed98":"#ffc733";n.box(...l(h*2.6,3.35,3.1),1.36,1.36,.15,Ve),n.box(...l(h*2.6,3.35,3.19),1.15,1.14,.14,u),n.box(...l(h*2.6,3.35,3.28),.074,1.23,.096,Ve),n.box(...l(-4.12*s,2.9,h*1.7),.21,1.67,.97,u)}}function Cm(n,t,e,i,s,r,o){let a=(l,c)=>t(e+l*s,i+c*r);for(let l of[-1,1])n.quad(a(0,.95),a(.5*l,.5),a(.5*l,.12),a(0,.57),o)}function ov(n,t,e,i){let{x:s,s:r,w:o,len:a,mega:l}=e,c=r-a,h=e.gap?"#ff2861":e.xl?"#6521d1":l?t.flags:t.second,u=(d,m,x=0)=>ie(t,d,m,vi(e,m)+x);for(let d=0;d<12;d++){let m=c+a*d/12,x=c+a*(d+1)/12,g=s-o*.5,p=s+o*.5,_=Te(t.snow,t.shade,.16+.2*d/12);i.panel(u(g,m,.04),u(p,m,.04),u(p,x,.04),u(g,x,.04),_,[g/16,m/16],[p/16,m/16],[p/16,x/16],[g/16,x/16]),d===11&&n.quad(u(g,x-.32,.058),u(p,x-.32,.058),u(p,x,.058),u(g,x,.058),h);for(let v of[-1,1]){let y=s+v*o*.5;n.quad(u(y,m,.055),u(y,x,.055),ie(t,y+v*yn,x,.005),ie(t,y+v*yn,m,.005),d===11?h:t.shadeDeep),n.quad(u(y,m,.064),u(y-v*.27,m,.064),u(y-v*.27,x,.064),u(y,x,.064),h),n.quad(u(y-v*.31,m,.065),u(y-v*.43,m,.065),u(y-v*.43,x,.065),u(y-v*.31,x,.065),vs),(d===2||d===6||d===9)&&n.quad(u(y-v*.02,m,.077),u(y-v*.27,m,.077),u(y-v*.27,m+.36,.077),u(y-v*.02,m+.36,.077),vs)}}let f=(d,m)=>u(d,m,.093);for(let d=0;d<(e.xl?4:l?3:2);d++)Cm(n,f,s,r-5.56-2.52*d,o*.4,2.63,Te(h,t.shade,.15));for(let d of[-1,1])Qc(n,t,s+d*(o/2+.28),r-.35,d,h,!0);for(let d of[-1,1]){let m=s+d*o*.5;n.tri(ie(t,m,r),u(m,r,.055),ie(t,m+d*yn,r),t.shadeDeep)}n.quad(u(s-o/2,r,.04),u(s+o/2,r,.04),ie(t,s+o/2,r),ie(t,s-o/2,r),t.shadeDeep)}function av(n,t,e){let{x:i,s,len:r}=e,o=(a,l,c)=>ie(t,i+a,l,nn(e,l)+c);for(let a=0;a<16;a++){let l=s+r*a/16,c=s+r*(a+1)/16,h=a===0||a===15?ro:t.rail;(a%4===0||a===15)&&(n.pipe(ie(t,i,l,-.22),o(0,l,-.1),.115,Ve,5),n.pipe(ie(t,i-.58,l,.04),ie(t,i+.58,l,.04),.103,Ve,5));for(let u of[-1,1])n.quad(o(.64*u,l,-.025),o(.64*u,c,-.025),o(.64*u,c,-.42),o(.64*u,l,-.42),h),n.quad(o(.64*u,l,0),o(.64*u,c,0),o(.64*u,c,-.08),o(.64*u,l,-.08),vs),n.quad(o(.44*u,l,.029),o(.44*u,c,.029),o(.64*u,c,.029),o(.64*u,l,.029),ro);n.quad(o(-.64,l,0),o(.64,l,0),o(.64,c,0),o(-.64,c,0),a===0?ro:Ve)}n.quad(o(-.64,s,0),o(.64,s,0),o(.64,s,-.42),o(-.64,s,-.42),t.rail),ya(n,t,i-.87,i+.7,s,r,t.shade);for(let a of[-1,1])n.quad(ie(t,i+a*1.73,s-3.6,.08),ie(t,i+a*1.73,s,.08),ie(t,i+a*1.13,s,1.06),ie(t,i+a*1.13,s-3.6,.07),t.shade);n.quad(ie(t,i-1.16,s-3.6,.08),ie(t,i+1.16,s-3.6,.08),ie(t,i+1.16,s,1.06),ie(t,i-1.16,s,1.06),t.rail)}function lv(n,t,e){let{x:i,s,len:r,w:o}=e,a=(l,c)=>ie(t,l,c,.124);ya(n,t,i-o/2,i+o/2,s,r,"#0070db");for(let l=0;l<3;l++)Cm(n,a,i,s+r*l/3,o*.73,3.7,ro);for(let l of[-1,1])ya(n,t,i+o*l/2,i+o*l*.43,s,r,"#2df7ff",.13)}function Em(n,t,e,i){let{x:s,s:r,type:o}=i;o==="pine"?(xa(n,t,e,s,r,i.height),n.pipe(ie(t,s,r,.04),ie(t,s,r,1.35),.44,sv,8)):(n.pipe(ie(t,s-3.5,r,.49),ie(t,s+3.5,r,.49),.54,"#783b28",8),n.pipe(ie(t,s-3.42,r,.89),ie(t,s+3.42,r,.89),.27,t.snow,8));let a=s,l=o==="pine"?1.15:.64,c=(h,u)=>ie(t,a+h,r-(o==="pine"?1.72:.59),u+l);n.quad(c(-1,-.52),c(1,-.52),c(1,.52),c(-1,.52),"#ff4e24");for(let h=-1;h<=1;h++)n.quad(c(h*.6-.25,-.37),c(h*.6,-.37),c(h*.6+.27,.37),c(h*.6+.02,.37),Ve)}function cv(n,t,e){let i=t.length,s=(r,o,a=0)=>ie(t,r,i+a,o);for(let r of[-1,1]){n.box(...s(19*r,8.1),1.12,14,1.3,Ve),n.box(...s(19*r,5.1),1.44,8.25,1.46,t.flags);for(let o=0;o<4;o++)n.box(...s(19*r,4.2+o*1.28),1.5,.46,1.55,vs);for(let o=0;o<7;o++)Qc(n,t,(16+o*.55)*r,i+12-o*5,r,o%2?t.flags:t.second,!0)}for(let r=0;r<38;r++)for(let o=0;o<3;o++){let a=r-19,l=i+o;n.quad(gi(t,a,l,.19),gi(t,a+1,l,.19),gi(t,a+1,l+1,.19),gi(t,a,l+1,.19),(r+o)%2?Ve:vs)}e.panel(s(-19,11,-.8),s(19,11,-.8),s(19,15,-.8),s(-19,15,-.8)),n.box(...s(0,13),39.3,4.24,1.16,ro)}function hv(n,t,e){let i=t.center(e),s=(o,a=0,l=0)=>[i+o,t.slope(e)+16+2*(o/47)**2+a,-e-o*.26+l],r=o=>{let a=(l,c,h)=>s(o).map((u,f)=>u+[l,c,h][f]);n.pipe(a(0,0,0),a(0,-1.42,0),.095,Ve),n.box(...a(0,-1.23,0),2.87,.34,2.16,Ve),n.box(...a(0,-1.52,0),3.21,.48,2.46,"#f32820"),n.box(...a(0,-2.39,0),3.18,1.48,2.4,{front:"#09284c",side:"#164367",top:Ve}),n.box(...a(0,-3.4,0),3.22,.86,2.46,{front:"#ff391d",side:"#a21235",top:Ve}),n.box(...a(0,-3.94,0),2.99,.26,2.23,Ve);for(let l of[-1,0,1])n.box(...a(l*1,-2.37,1.225),.84,1.03,.09,l===0?"#185987":"#3c92bb"),n.box(...a(l*1,-2.64,1.28),.84,.3,.06,"#113963")};for(let o of[-42,42])n.pipe(s(o,-26),s(o,.64),.38,Ve),n.box(...s(o,.29),1.45,.43,4.7,Ve);for(let o=-90;o<90;o+=9)n.pipe(s(o,0,0),s(o+9,0,0),.087,Ve,3),n.pipe(s(o,.34,0),s(o+9,.34,0),.063,Ve,3);for(let o=-66;o<65;o+=22)r(o)}function Pm(n,t,e,i=De){var f;if(n.pipe)return gm(n,t,e,i,xa,Tm);let s=t*De,r=n.city&&(s===n.pipeStart-De||n.tail&&t===0),o=Oi(n.seed+6394349*(t+5)),a=new ti,l=new ue,c=new ue,h=new ue,u=n.megaPark?new ue:null;if(r||rv(c,n,s),r)vm(l,c,h,n,s,De);else if(u)wm(l,u,n,s,De,o,xa,nf,Qc,ya);else for(let d of[-1,1]){for(let m=0;m<(n.index===3?5:13);m++){let x=s+(m+o())*De/13,g=d*(19.8+o()*9.8),p=3.75+o()*8;m%5===2?nf(l,n,o,g,x,1.3+o()*2,2.6+o()*3):xa(l,n,o,g,x,p)}for(let m=0;m<(n.index===3?11:36);m++){let x=s+o()*De,g=d*(30+o()*34);xa(l,n,o,g,x,4+o()*11,!1)}n.index!==3&&(t+d)%4===0&&Tm(l,n,d*24,s+36,d),(t+d)%3===0&&nf(l,n,o,d*31,s+64,8.3,11.3);for(let m=0;m<4;m++){let x=s+20*m;Qc(l,n,d*17.65,x,-d,m%2?n.flags:n.second,m===0),ya(l,n,d*16.5,d*16.64,x+1,15,Te(n.second,n.shade,.42),.13)}if((t+d)%3===0)for(let m=0;m<7;m++){let x=s+6*m,g=d*18.15,p=(_,v)=>gi(n,g,x+_,v);l.pipe(p(0,-.2),p(0,1.52),.069,n.flags,5);for(let _=0;_<4;_++)l.quad(p(0,.18+_*.34),p(6,.18+_*.34),p(6,.27+_*.34),p(0,.27+_*.34),n.flags)}}!n.megaPark&&n.index!==3&&t>=0&&(t===0||t%5===0)&&s<n.length-130&&hv(l,n,s+73);for(let d of n.objects)if(!(d.s<s||d.s>=s+De)){if(d.type==="stunt"&&Sm(l,c,d),d.type==="ramp"&&ov(l,n,d,c),d.type==="rail"&&av(l,n,d),d.type==="boost"&&lv(l,n,d),d.type==="log"&&Em(l,n,o,d),d.type==="pine"){let m=new ue;Em(m,n,o,d);let x=m.forest.mesh(e.pines,a);((f=a.userData).canopies??(f.canopies=[])).push({tree:x,s:d.s}),m.mesh(e.static,a),m.details?.mesh(e.details,a)}d.type==="finish"&&cv(l,n,h)}return c.mesh(e.piste,a),l.mesh(e.static,a),l.forest?.mesh(e.pines,a),l.details?.mesh(e.details,a),h.p.length&&h.mesh(r?e.junction:e.sign,a),u?.p.length&&u.mesh(e.cliff,a),a}function uv(){return hi(160,160,n=>{for(let[t,e]of[[79,"#ff8e03"],[75,"#fff9b8"],[66,"#ffcb05"],[58,"#ffad0a"]])n.beginPath(),n.arc(80,80,t,0,oi),n.fillStyle=e,n.fill();Ze(n,"#ca5900",[84,26,35,90,67,90,51,142,130,70,94,70,118,26]),Ze(n,"#ffffba",[81,23,33,85,69,85,53,137,125,65,89,65,111,23])})}function fv(){let n=new ue,t=(e,i,s)=>[Math.sin(e)*i,Math.cos(e)*i,s];for(let e=0;e<64;e++){let i=e*oi/64,s=(e+1)*oi/64,r=(o,a,l,c)=>n.quad(t(i,o,l),t(s,o,l),t(s,a,l),t(i,a,l),c);if(r(2.61,2.97,0,e%16<2?"#fffbee":e%16<4?"#ff6d00":"#ffba03"),r(2.61,2.69,.02,"#fffbc1"),r(2.9,2.97,.02,"#ed6800"),r(3.095,3.15,0,"#fff5b2"),n.quad(t(i,2.61,0),t(s,2.61,0),t(s,2.61,-.36),t(i,2.61,-.36),"#ff7800"),e%16===0){let o=t(i,2.6,.1),a=Math.sin(i),l=Math.cos(i);n.tri(t(i-.1,2.69,.1),t(i+.1,2.69,.1),[o[0]-a*.39,o[1]-l*.39,.1],"#fffde5")}}return n}var th=class{constructor(t,e){this.count=48;let i=new Oo(.53,20),s=new ye({map:uv(),side:de,alphaTest:.4});this.tokens=new os(i,s,this.count),this.tokens.frustumCulled=!1,this.tmp=new Ye,t.add(this.tokens);let r=fv().geometry();this.hoops=Array.from({length:7},()=>{let a=new Ie(r,e);return t.add(a),a});let o=hi(64,64,a=>{let l=a.createRadialGradient(32,32,0,32,32,31);l.addColorStop(0,"#fffcd3"),l.addColorStop(.24,"#ffed6999"),l.addColorStop(1,"#ffed5900"),a.fillStyle=l,a.fillRect(0,0,64,64)});this.glow=new os(new Pn(2.15,2.15),new ye({map:o,depthWrite:!1,opacity:.38,transparent:!0,blending:Gs}),this.count),this.glow.frustumCulled=!1,t.add(this.glow)}update(t){let e=0,i=0,s=t.course,r=t.fall?Math.min(6,t.crash*14,t.fall.age*14)-1.2:-1.2;for(let o=t.first;o<s.objects.length;o++){let a=s.objects[o];if(a.s-t.s>145)break;if(!(a.s-t.s<r||a.type!=="bolt"&&a.type!=="hoop"||t.collected.has(a.key))){if(a.type==="bolt"&&e<this.count){let l=t.time*4.5+a.key*.47,c=this.tmp;c.position.set(...ie(s,a.x,a.s,a.h+Math.sin(l)*.104)),c.rotation.set(-.3,.51*Math.sin(l),.03*Math.cos(l)),c.updateMatrix(),this.tokens.setMatrixAt(e,c.matrix),c.position.z-=.12,c.updateMatrix(),this.glow.setMatrixAt(e,c.matrix),e++}if(a.type==="hoop"&&i<this.hoops.length){let l=this.hoops[i++];l.position.set(...ie(s,a.x,a.s,a.h)),l.visible=!0,l.scale.setScalar(a.radius/2.85),l.rotation.set(-.18,-Math.atan((s.center(a.s+2)-s.center(a.s-2))*.25),t.time*.83,"YXZ")}}}for(;i<this.hoops.length;i++)this.hoops[i].visible=!1;this.tokens.count=this.glow.count=e,this.tokens.instanceMatrix.needsUpdate=this.glow.instanceMatrix.needsUpdate=!0}},eh=class{constructor(t){this.max=350,this.seed=Oi(97),this.at=0,this.dust=[],this.tmp=new Ye;let e=hi(64,64,s=>{let r=Oi(721),o=s.createRadialGradient(32,32,1,32,32,31);o.addColorStop(0,"#fffffff0"),o.addColorStop(.31,"#ffffffaa"),o.addColorStop(.7,"#ffffff30"),o.addColorStop(1,"#ffffff00"),s.fillStyle=o,s.fillRect(0,0,64,64);for(let a=0;a<85;a++){let l=r()*oi,c=r()*29,h=r()*1.9;s.fillStyle="rgba(255,255,255,"+(.12+r()*.7)+")",s.fillRect(32+Math.sin(l)*c,32+Math.cos(l)*c,h,h)}});this.puffs=new os(new Pn(2,2),new ye({map:e,transparent:!0,depthWrite:!1}),this.max),this.puffs.frustumCulled=!1,this.puffs.renderOrder=2,t.add(this.puffs),this.impacts=new os(this.puffs.geometry,this.puffs.material,240),this.impacts.frustumCulled=this.impacts.visible=!1,this.impacts.renderOrder=2,t.add(this.impacts);let i=new Si;this.trails=new Float32Array(1944),i.setAttribute("position",new ni(this.trails,3).setUsage(wc)),this.track=new Ie(i,new ye({color:"#5479a3",transparent:!0,opacity:.28,side:de,depthWrite:!1})),this.track.frustumCulled=!1,t.add(this.track),this.last=null,this.pos=0,this.freq=0}reset(){this.dust.length=0,this.at=0,this.freq=0,this.last=null,this.impacts.visible=!1,this.trails.fill(0),this.track.geometry.attributes.position.needsUpdate=!0}rebase({city:t,x:e,s:i}){let s=t.slope(i);for(let o of this.dust)o.x-=e,o.y-=s,o.z+=i;this.last=null;let r=this.trails;for(let o=0;o<r.length;o+=3)r[o]-=e,r[o+1]-=s,r[o+2]+=i;this.track.geometry.attributes.position.needsUpdate=!0}spray(t,e,i,s="snow"){let r=this.seed,o=Math.sign(-t.vx||1),a=t.course,l=a.center(t.s)+t.x,c=a.slope(t.s)+t.h,h=-t.s,u=t.pipe?.angle||0,f=-Math.sin(u),d=Math.cos(u);for(let m=0;m<e;m++){let x=s==="snow",g=x?(.054+r()**2*.21)*i:.043+r()*.051,p=(x?.33:.52)+r()*.31,_=r()-.5,v=this.dust[this.at];v||(this.dust[this.at]=v={});let y=s==="rail",M=x?0:y?.06:1.1;if(Object.assign(v,{x:l+_*.5-t.turn*.48-.1,y:c+M+.09+r()*.16,z:h+.32+r()*.43,dx:(_*7+(x?o*Math.abs(t.turn)*3.1:0))*i,dy:(.62+r()*(y?2.62:4.1))*i,dz:-r()*2.6-(x?t.speed*.12:0),rot:r()*6.2,life:p,left:p,initial:g,color:x?Te(a.snow,a.shade,r()*.75):r()>.6?"#fffad0":s==="rush"?"#08edff":"#ffcb00",rail:y}),t.pipe){let A=v.y-c,T=_*.44;v.x=l+f*A+d*T,v.y=c+d*A-f*T;let C=v.dy,b=v.dx;v.dx=d*b+f*C,v.dy=d*C-f*b}this.at=(this.at+1)%this.max}}drawImpacts(t,e,i){let{impacts:s,tmp:r}=this,o=t.fall;if(s.visible=!1,!o)return;let a=0;for(let l=o.contacts.length-1;l>=0;l--){let c=o.contacts[l],h=o.age-c.time;if(h>.65)break;let u=Oi(273+l*73),f=c.power,d=(36+68*f)*(i?.36:1);for(let m=0;m<d&&a<s.instanceMatrix.count;m++){let x=c.rail&&m%3!==0,g=x||m%4===0,p=.24+u()*.4,_=u()-.5,v=u(),y=u(),M=u(),A=u()*oi;if(h>p)continue;let T=.57+f*.82;r.position.set(_*(.45+h*T*11),.09+h*(.8+v*T*(g?7:4)),-h*(1+y*10)),r.position.applyQuaternion(c.surface).add(c.position),r.position.y-=Ce*.5*h*h,r.quaternion.copy(e.quaternion),r.rotateZ(A+h*3);let C=(1-h/p)*T*(g?.038+M*.06:.1+M**2*.25+h*.45);r.scale.set(C,x?C*4:C,1),r.updateMatrix(),s.setMatrixAt(a,r.matrix),x?_a.set(m%2?"#ffae21":"#fff7b3"):_a.setRGB(.49+.51*M,.65+.35*M,1),s.setColorAt(a++,_a)}}s.visible=a>0,s.count=a,s.instanceMatrix.needsUpdate=!0,a&&(s.instanceColor.needsUpdate=!0)}update(t,e,i,s){let r=t.course;this.drawImpacts(t,s,i);let o=!t.air&&!t.rail&&!t.ramp&&(!t.fall||t.fall.centroid.y+t.fall.clearance<.5);this.freq+=e*(t.rail?67:o?t.fall?120:55+Math.abs(t.turn)*55+t.brake*64:t.rush?22:0)*(i?.48:1),this.freq>1&&(this.spray(t,Math.floor(this.freq),t.rail?.69:.57+.3*Math.abs(t.turn),t.rail?"rail":t.rush?"rush":"snow"),this.freq%=1);let a=t.fall?.245:.054+.067*Math.abs(t.turn);if(!o)this.last=null;else if(!this.last||this.last.s<t.s-.24){let c={s:t.s};if(t.pipe){let h=t.pipe.speed*t.pipe.direction,u=Math.hypot(h,t.speed)||1,f=d=>{let{x:m,h:x,angle:g}=_i(t.pipe.q+d*t.speed/u);return ie(r,t.pipe.offset+m-.048*Math.sin(g),t.s-d*h/u,x+.048*Math.cos(g))};c.a=f(-a),c.b=f(a)}else c.a=ie(r,t.x-a,t.s,t.h+.045),c.b=ie(r,t.x+a,t.s,t.h+.045);this.last&&(this.trails.set([...this.last.a,...this.last.b,...c.a,...c.a,...this.last.b,...c.b],this.pos),this.pos=(this.pos+18)%this.trails.length,this.track.geometry.attributes.position.needsUpdate=!0),this.last=c}let l=0;for(let c of this.dust){if(c.left<=0)continue;if(c.left-=e,c.x+=e*c.dx,c.y+=e*c.dy,c.z+=e*c.dz,c.dy-=Ce*e,c.y<r.slope(-c.z)-.12){c.left=0;continue}let h=c.initial*Math.max(0,c.left/c.life),u=this.tmp;u.position.set(c.x,c.y,c.z),s?u.quaternion.copy(s.quaternion):u.quaternion.identity(),u.rotateZ(c.rot+c.left*(c.rail?.6:2.2)),c.rail?u.scale.set(h*.62,h*3.45,1):u.scale.set(h,h,1),u.updateMatrix(),this.puffs.setMatrixAt(l,u.matrix),this.puffs.setColorAt(l,Array.isArray(c.color)?_a.fromArray(c.color):_a.set(c.color)),l++}this.puffs.count=l,this.puffs.instanceMatrix.needsUpdate=!0,l&&(this.puffs.instanceColor.needsUpdate=!0)}},_a=new qt;function Im(n){let t=hi(128,128,i=>{let s=i.createRadialGradient(64,64,0,64,64,62);s.addColorStop(0,"#fff"),s.addColorStop(.33,"#ffffffb5"),s.addColorStop(.76,"#ffffff2a"),s.addColorStop(1,"#fff0"),i.fillStyle=s,i.fillRect(0,0,128,128),i.filter="blur(5px)",i.fillStyle="#ffffffd8",i.beginPath(),i.ellipse(64,64,11,45,0,0,oi),i.fill()}),e=new Ie(new Pn(1.65,2.68),new ye({map:t,transparent:!0,opacity:.52,color:"#142c58",depthWrite:!1,side:de}));return n.add(e),e}var ih=class{constructor(t){this.verts=14,this.sides=[-1,1].map((e,i)=>{let s=new Si,r=new Float32Array((this.verts-1)*18),o=new ni(r,3).setUsage(wc);s.setAttribute("position",o);let a=new ye({color:i?"#ffde29":"#27f9fb",opacity:.83,transparent:!0,side:de,depthWrite:!1}),l=new Ie(s,a);return l.frustumCulled=!1,t.add(l),{side:e,pos:o,array:r,mesh:l,mat:a,dots:[]}}),this.clock=0}reset(){for(let t of this.sides)t.mesh.visible=!1,t.dots.length=0}update(t,e,i,s){let r=e.air,o=e.rail?.stunt||r&&(r.special||r.spin.duration||r.flip.duration||r.boosted);if(s||!o&&!e.rush){this.reset();return}this.clock+=i,t.deck.updateWorldMatrix(!0,!1);for(let{pos:a,array:l,mesh:c,mat:h,dots:u,side:f}of this.sides){let d=new k(f*.949,.12,0).applyMatrix4(t.deck.matrixWorld),m=u.at(-1);for((!m||this.clock-m.t>.009)&&u.push({p:d,t:this.clock});u.length>this.verts||this.clock-u[0].t>.163;)u.shift();if(c.visible=u.length>=2,!c.visible)continue;h.color.set(f<0?"#00eaff":r?.special?.color||"#ffbd0c");let x=0;for(let g=1;g<u.length;g++){let p=u[g].p,_=u[g-1].p,v=.065*(g-1)/u.length,y=.065*g/u.length;l.set([_.x,_.y+v,_.z,p.x,p.y+y,p.z,p.x,p.y-y,p.z,p.x,p.y-y,p.z,_.x,_.y-v,_.z,_.x,_.y+v,_.z],x),x+=18}l.fill(0,x),a.needsUpdate=!0}}};var va=new k;function Lm(n){let t=n.fall;return va.copy(t.centroid).applyQuaternion(t.surface),va.x+=n.course.center(n.s)+n.x,va.y+=n.course.slope(n.s)+n.h,va.z-=n.s,va}function Dm(n,t,e){for(let i=12;i>0;i--){let s=i/12,r=-Qt(e.z,t.z,s),o=Qt(e.x,t.x,s)-n.center(r),a=n.floor(o,r);t.y=Math.max(t.y,e.y+(a+.1-e.y)/s+.95)}}function dv(n,t,e,i){for(let s of Object.values(n).flat())s.onBeforeCompile=r=>{r.uniforms.parkSky={value:t},r.uniforms.parkUV={value:t.matrix},r.uniforms.parkSize={value:e},r.uniforms.horizon={value:i},r.vertexShader=`varying vec3 parkView;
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
      `)}}var nh=class{constructor(t,e,i){this.settings=e,this.media=i,this.canvas=t;let r=document.createElement("canvas").getContext("webgl2",{powerPreference:"high-performance"}),o=r?.getExtension("WEBGL_debug_renderer_info");this.software=!r||!!(o&&/swiftshader|llvmpipe|software renderer/i.test(r.getParameter(o.UNMASKED_RENDERER_WEBGL))),r?.getExtension("WEBGL_lose_context")?.loseContext(),this.software?this.renderer=new jr(t):this.renderer=new Cc({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.camera=new Qe(60,1,.06,265),this.aim=new k,this.scene=new Hs,this.materials={banner:new ye({map:mm(),side:de}),cliff:new ye({vertexColors:!0,side:de}),static:new ye({vertexColors:!0,side:de}),piste:new ye({vertexColors:!0,side:de,map:Am()}),pines:new ye({vertexColors:!0,side:de,alphaTest:.39}),sign:new ye({map:Rm(),side:de})},this.materials.pines.userData.mipScale=1,this.materials.cliff.userData.mipScale=4,this.materials.details=this.materials.pines.clone(),this.ambient=new Wo("#fffaf1","#bccaf7",1.9),this.key=new hs("#fff2d0",2.2),this.back=new hs("#d1f4ff",.89),this.back.position.set(-4,3,-3),this.scene.add(this.ambient,this.key,this.back),this.sections=new Map,this.backgrounds=new Map,this.rider=new io(this.scene),this.shadow=Im(this.scene),this.collect=new th(this.scene,this.materials.static),this.spray=new eh(this.scene),this.trails=new ih(this.scene),this.limit=this.software?1190:1920,this.count=0,this.average=0,this.cameraState={},this.size=new Jt,this.horizon=new Jt(105,171),this.resize()}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight,i=this.settings.quality,s=i==="High"?2560:i==="Low"?950:this.limit,r=Math.min(devicePixelRatio||1,1.65,s/t,s*.78/e);this.renderer.setSize(Math.round(t*r),Math.round(e*r),!1),this.size.set(this.canvas.width,this.canvas.height),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.aspect=t/e}performance(t){if(!(this.settings.quality!=="Auto"||t>.24)&&(this.count++,this.average+=t,this.count>33)){let e=this.average/this.count,i=e>1/39?Math.max(640,Math.round(this.limit*.8)):e<1/58&&!this.software?Math.min(1920,this.limit+112):this.limit;this.limit!==i&&(this.limit=i,this.resize()),this.count=0,this.average=0}}async prepare(t,e){let i=async a=>{let l=await e?.get(a),c=l?new Ue(l):await new Vo().loadAsync(this.media(a+".webp"));return l&&(c.needsUpdate=!0),c.colorSpace=Xe,c};this.surfaces||(this.surfaces=Promise.all([i("snow"),i("pines")]).then(([a,l])=>{let{piste:c,pines:h}=this.materials;c.map.image=a.image,c.map.needsUpdate=!0,this.software||c.color.setRGB(1.36,1.2,1.07),h.map=l})),!t.pipe&&!this.details&&(this.details=Promise.all([i("rocks"),this.surfaces]).then(([a])=>{let{pines:l,details:c}=this.materials;c.map=hi(1024,1024,h=>{h.drawImage(l.map.image,0,532,1024,492),h.globalCompositeOperation="source-in",h.fillStyle="#e1edff",h.fillRect(0,532,1024,492),h.globalCompositeOperation="source-over",h.drawImage(a.image,0,0,1024,502)})})),t.megaPark&&!this.cliff&&(this.cliff=i("cliff").then(a=>{this.materials.cliff.map=a})),this.backgrounds.has(t.id)||this.backgrounds.set(t.id,i(t.id));try{[this.sky]=await Promise.all([this.backgrounds.get(t.id),this.surfaces,this.details,t.megaPark?this.cliff:null])}catch(a){throw this.backgrounds.delete(t.id),this.surfaces=this.details=null,t.megaPark&&(this.cliff=null),a}this.scene.background=this.sky,this.scene.fog=new zs(t.fog,47,190),this.key.color.set(t.sun);let s=t.id==="sunset"||t.id==="pipe-city"||t.megaPark;this.key.position.set(s?-6:5,s?4:7,-2),this.back.position.set(s?3:-4,3,4),this.back.color.set(s?"#f9e6ef":"#d5ecff"),this.ambient.color.set(t.index===2?"#d5eaff":"#fffdf8"),this.key.intensity=t.index===2?1.78:2.25,this.rider.tilt=this.rider.lean=this.rider.slide=this.rider.rise=0,this.spray.reset(),this.trails.reset(),this.cameraState={};let r=t.pipes>1;this.scene.userData.horizon=r?this.horizon:null,this.horizon.set(105,171);let o=t.city?"mixed":"park";if(r&&!this[o]){let{piste:a,banner:l,pines:c,static:h,details:u,cliff:f}=this.materials,d=this[o]={piste:a.clone(),static:h.clone(),banner:l.clone(),pines:c.clone(),lanes:Qu(t)};t.city&&Object.assign(d,{cliff:f.clone(),details:u.clone(),junction:new ye({map:_m(),side:de})}),this.software||dv(d,this.sky,this.size,this.horizon)}this.track(t,0),this.resize()}removeSection(t){let e=this.sections.get(t);this.scene.remove(e),e.traverse(i=>{i.geometry&&i.geometry.dispose()}),this.sections.delete(t)}range(t,e,i,s,r=De,o=0,a=0){if(e>=i)return;let l=t.megaPark&&(t.city||t.pipe)?t:t.id;for(let c=Math.floor(e/r);c*r<i;c++){let h=(t.pipe?"wall":"slope")+c,u=this.sections.get(h);u&&u.userData.source!==l&&(this.removeSection(h),u=null),u||(u=Pm(t,c,s,r),u.userData.source=l,this.sections.set(h,u),this.scene.add(u)),u.userData.active=!0,u.position.set(o,t.slope(a)-t.slope(0),-a)}}track(t,e,i=!1,s=null){s&&(t=s,e-=t.tail.s);let r=t.pipes>1,o=t.megaPark&&t.tracks.find(h=>e>=h.s&&e<=h.s+h.len+16),a=e-(t.city&&!i?34:r?182:i||t.pipe?156:16),l=o?Math.min(a,o.s):a,c=e+(i&&!r?150:182);if(t.city){let h=t.tail,u=s?h.x:0,f=s?h.s:0;h&&l<0&&this.range(h.city,l+h.s,Math.min(0,c)+h.s,this.mixed,zi,u-h.x,f-h.s),this.range(t,h?Math.max(0,l):l,Math.min(t.pipeStart,c),this.mixed,De,u,f),this.range(t.city,Math.max(t.pipeStart,l),c,this.mixed,zi,u,f)}else this.range(t,l,c,r?this.park:this.materials);for(let[h,u]of this.sections){if(!u.userData.active){this.removeSection(h);continue}u.userData.active=!1;let f=u.userData.canopies;if(f)for(let d of f)d.tree.visible=e<d.s+.2||e>d.s+11}}pose(t,e){if(!t.flow)return this.follow(t,e);let i=this.camera,s=this.cameraState,r=!!t.pipe,o=t.x,a=t.h+t.course.slope(t.s),l=-t.s;s.wasPipe!==r&&(s.boom&&(s.change={boom:s.boom.clone(),rotation:i.quaternion.clone(),fov:i.fov,t:0}),s.y=s.lead=s.yaw=s.follow=s.lift=s.span=s.fly=void 0,s.wasPipe=r),this.follow(t,e);let c=s.change;if(c){c.t=Math.min(1,c.t+e/.66);let f=zt(c.t),d=i.position;d.set(Qt(o+c.boom.x,d.x,f),Qt(a+c.boom.y,d.y,f),Qt(l+c.boom.z,d.z,f)),i.quaternion.slerp(c.rotation,1-f),i.fov=Qt(c.fov,i.fov,f),i.updateProjectionMatrix(),f>=1&&(s.change=null)}(s.boom??(s.boom=new k)).set(i.position.x-o,i.position.y-a,i.position.z-l);let h=K(.89*this.aspect/1.68,.33,.92),u=K(-i.rotation.y*.14,-(1-h)*.48,(1-h)*.48);this.sky.repeat.set(h,.824),this.sky.offset.set((1-h)*.5+u,K(.099+(i.rotation.x+.39)*.36,.002,.176))}follow(t,e){let i=this.camera,s=t.course,r=this.cameraState,o=(S,P,L=8)=>r[S]=r[S]===void 0?P:Yt(r[S],P,L,e);if(t.pipe)return this.pipeCamera(t,o);let a=this.settings.lowMotion?0:1,l=t.s,c=t.turn,h=o("fast",t.rush?1:t.boost?.6:0,3),u=Math.atan((s.center(l+9)-s.center(l-6))/15),f=o("head",u,9),d=Math.min(1,t.h/5),m=4.87+d*.48+Math.max(0,1.2-this.aspect)*1.4,x=-.398+((s.slope(l+9)-s.slope(l-7))/16+.218)*.5-.025*d,g=o("roll",.05*c*a,6),p=s.slope(l)+4.46+o("y",t.h*.885+Math.max(0,t.h-6)*.099,22)-.25*h*a,_=s.center(l)+t.x,v=o("lead",c*.53,10);i.position.set(_-m*Math.sin(f)-v,p,-l+m*Math.cos(f));let y=o("pitch",x,6);i.rotation.set(y,-f-c*.066+K(t.x*.0045,-.07,.07),g,"YXZ"),i.fov=60+Math.max(0,1-this.aspect)*9+a*(h*5.25+t.tuck*1.8+d*1.75),s.megaPark&&this.parkCamera(t),t.fall&&this.tumbleCamera(t,u),i.updateProjectionMatrix();let M=this.sky,A=K(.89*(this.aspect/1.68),.33,.92),T=s.megaPark?.824:1.99+Math.max(0,1.5-this.aspect)*.19;M.repeat.set(A,T);let C=s.megaPark?-i.rotation.y*.14:-i.rotation.y*.105,b=s.megaPark?K(.099+(i.rotation.x+.39)*.36,.002,1-T):1-T-.131+(i.rotation.x+.397)*.63;M.offset.set((1-A)*.5+K(C,-(1-A)*.48,(1-A)*.48),b),this.placeShadow(t,u)}tumbleCamera(t,e){let{camera:i,aspect:s}=this,{fall:r,course:o}=t,a=zt(K(r.age/.42,0,1))*zt(K(t.crash/.57,0,1)),l=(t.pipe?t.pipe.direction:r.cameraSide)*(.7+.32*r.age/r.duration)-e,c=(4.36+.32*r.severity)*Math.max(1,.86/s),h=Lm(t),u=i.position,f=i.getWorldDirection(this.aim).multiplyScalar(6).add(u);if(this.settings.lowMotion){h.y+=.58,i.lookAt(f.lerp(h,.65*a));return}let d=i.rotation.z;u.x=Qt(u.x,h.x+c*Math.sin(l),a),u.z=Qt(u.z,h.z+c*Math.cos(l),a),u.y=Qt(u.y,h.y+c*.47-(r.centroid.y-.75)*.55,a),Dm(o,u,h),h.y+=.43,f.lerp(h,a),i.lookAt(f);let m=r.contacts.at(-1),x=(r.age-m.time)*28,g=Math.sin(x)*Math.exp(-x*.43)*m.power;i.rotateZ(d*(1-a)+r.side*(.036*a+.105*g)),i.fov=Qt(i.fov,54+Math.max(0,1-s)*8,a)+g*4}parkCamera(t,e=null){let{camera:i,aspect:s}=this,{s:r,x:o,h:a,rail:l}=t;if(e===null&&(i.position.z+=.46),e===null&&!this.settings.lowMotion&&t.time<2.2){let Q=1-zt(K((t.time-.2)/2,0,1));i.position.z+=Q*3.4,i.position.y+=Q*1.45,i.rotation.x+=Q*.145,i.fov+=Q*9}if(t.air?.gap&&e===null){let Q=zt(K(t.air.t/.85,0,1))*zt(K(a/12,0,1));i.position.z+=Q*3.5,i.position.y+=Q*2.8,i.rotation.x-=Q*.152,i.fov+=Q*5}if(!l?.stunt)return;let c=t.grind,h=zt(K(Math.min(c.progress,1-c.progress)/.175,0,1)),{lo:u,t:f}=cr(l,c.distance),d=l.path[u].up,m=l.path[u+1].up,x=Qt(d[0],m[0],f),g=Qt(d[1],m[1],f),p=Qt(d[2],m[2],f),_=e!==null,v=(_?.82:1)*Math.max(1,.79/s),y=t.course.slope(r)+a,M=l.hand,A=_?e===0?Math.sin(c.progress*Math.PI*2)*.28:e===2?-.21:.1:0,T=l.loop?1.47+A:.13+A,C=v*(l.loop?7.2:6.6),b=Math.sin(T)*M*C,S=Math.cos(T)*C,P=b*x+.45*g+S*p,L=l.loop?2.68-P*.81:Math.max(2.53,2.28-P),U=b+x*L,H=.45+g*L,q=S+p*L,O=i.position,J=_?this.aim.set(o,y+.79,-r):i.getWorldDirection(this.aim).multiplyScalar(6.1).add(O),z=i.rotation.z;O.x=Qt(O.x,o+U,h),O.y=Qt(O.y,y+H,h),O.z=Qt(O.z,-r+q,h),J.x=Qt(J.x,o+x*.78,h),J.y=Qt(J.y,y+g*.78+.45,h),J.z=Qt(J.z,-r+p*.78,h),i.lookAt(J),i.rotateZ(z*(1-h)),i.fov=Qt(i.fov,(_?49:62)+Math.max(0,1-s)*9,h)}syncRail(t){let e=t.rail?.bridge?t.rail:t.air?.transfer?.rail,i=t.grind?.next;e!==this.litRail&&(this.litRail=e,this.line=this.changeGuide(this.line,t.course,e,!1)),i!==this.previewRail&&(this.previewRail=i,this.preview=this.changeGuide(this.preview,t.course,i,!0))}changeGuide(t,e,i,s){if(t&&(this.scene.remove(t),t.geometry.dispose()),!i)return null;let r=dm(e,i,(e.city?this.mixed:this.park).static,s);return this.scene.add(r),r}pipeCamera(t,e){let{camera:i,sky:s,aspect:r}=this,{course:o,s:a,x:l,pipe:c}=t,h=Math.sin(c.angle),u=this.settings.lowMotion?0:1,f=zt(K(c.height/19,0,1)),d=t.rail?.bridge,m=d?t.grind.incoming.transfer:t.air?.transfer,x=e("onLine",d?1:0,10),g=t.air?.approach?.hop,p=this.cameraState.drop=d||g?.44:m&&!t.air.approach?Math.max(this.cameraState.drop||0,1-zt(K((t.remainingAir-.065)/.86,0,1))):0,_=m?c.direction*(1-2*p):K((l-c.offset)/Ut.rim,-1,1),v=_*_,y=u*(1-zt(K((t.time-.32)/1.45,0,1))),M=e("fast",t.rush?1:0,4),A=e("span",f,7),T=u?A:0,C=c.multi&&u?1-zt(K((t.time-.25)/1.03,0,1)):0;c.multi&&this.horizon.set(105+70*C,171+62*C);let b=e("fly",m?1:0,7)*u,S=6.45-v*.91+y*3.9+Math.max(0,1.25-r)*2.3+62*C**1.6-b*.24-x*.69,P=m?c.direction*Qt(-.52-.45*T,.39,p):_*(-.45*v+T*1.22);if(d){let yt=Ai(t.rail,t.grind.progress+8/t.rail.len);P=Math.atan2(l-yt.x,10)*(.34+u*.57)}else if(g){let yt=t.air.approach.rail;P=Math.atan2(l-yt.x,Math.max(17,yt.s-a))*(.4+u*.6)}let L=e("yaw",P-t.turn*.091*u,d||g?5:8),U=l-h*.61,H=o.slope(a)+t.h+.68*Math.cos(c.angle),q=[1,3,7].includes(m?.rail?.shape),O=.615+A*(u?.219:.08)-v*.037+C*.16+b*.062+x*(q?.174:-.114),J=e("lift",O,10),z=e("follow",t.turn*.119-.075*_*v,6)*u;i.position.set(U+Math.sin(L)*S,H+Math.tan(J)*S,-a+Math.cos(L)*S);let Q=.156+y*.065-A*.081+C*.037;i.rotation.set(-J+Q,L-z,e("roll",t.turn*.052*u,6),"YXZ"),i.fov=64+Math.max(0,1-r)*8+u*(y*1.5+M*3.1+v*1.5+A*3+C*10+b),t.fall&&this.tumbleCamera(t,0),i.updateProjectionMatrix();let et=K(.91*r/1.75,.29,.94),ft=c.multi?1.66:1.75;s.repeat.set(et,ft),s.offset.set((1-et)*.5+K(i.rotation.y*-.17,-(1-et)*.49,(1-et)*.49),1-ft-.165-A*.081),this.placeShadow(t,0)}placeShadow(t,e){let{course:i,s}=t,r=i.center(s)+t.x;if(t.rail?.stunt||i.inGap?.(s)){this.shadow.visible=!1;return}if(t.fall){let{surface:u,centroid:f,clearance:d}=t.fall,m=Math.max(0,f.y+d-.47),x=1.23+m*.16;this.shadow.visible=!0,this.shadow.scale.set(x,x*.93,1),this.shadow.position.set(f.x,.063,f.z).applyQuaternion(u),this.shadow.position.add(this.aim.set(r,i.slope(s)+t.h-d,-s)),this.shadow.quaternion.copy(u),this.shadow.rotateX(-Math.PI/2),this.shadow.material.opacity=.56/(1+m*.8);return}if(t.pipe){if(this.shadow.visible=!t.air&&!t.rail,!this.shadow.visible)return;let u=t.pipe.angle,f=Math.atan((i.slope(s+1)-i.slope(s-1))*.5);this.shadow.position.set(r-Math.sin(u)*.055,i.slope(s)+t.h+Math.cos(u)*.06,-s),this.shadow.rotation.set(f,0,u,"XYZ"),this.shadow.rotateX(-Math.PI/2),this.shadow.rotateZ(-t.turn*1.12),this.shadow.scale.set(1,1,1),this.shadow.material.opacity=.51;return}let o=t.air||t.rail?i.bank(t.x,s):t.h,a=Math.max(0,t.h-o);this.shadow.scale.set(1+a*.087,1+a*.032,1),this.shadow.position.set(r-this.key.position.x*(.019+a*.032),i.slope(s)+o+.072,-s+.081+a*.11);let l=i.bank(t.x+.5,s)-i.bank(t.x-.5,s),c=i.floor(t.x,s+.5)-i.floor(t.x,s-.5);if(t.ramp){let u=i.objects[t.ramp.id];l=vi(u,s,t.x+.5)-vi(u,s,t.x-.5),c+=vi(u,s+.5,t.x)-vi(u,s-.5,t.x)}c-=l*Math.tan(e);let h=new k(-l,1,c).normalize();this.shadow.quaternion.setFromUnitVectors(new k(0,0,1),h),this.shadow.rotateZ(e+.39-t.turn*.85),this.shadow.material.opacity=.56-K(a*.054,0,.49),this.shadow.visible=!0}beginReplay(){let{tilt:t,rise:e,lean:i,slide:s}=this.rider;this.riderState={tilt:t,rise:e,lean:i,slide:s};let r=[this.spray.track,this.spray.puffs,this.collect.glow,this.collect.tokens,...this.collect.hoops,...this.trails.sides.map(o=>o.mesh)];this.filmHidden=r.filter(o=>o.visible);for(let o of this.filmHidden)o.visible=!1}endReplay(){for(let t of this.filmHidden)t.visible=!0;Object.assign(this.rider,this.riderState),this.filmHidden=this.riderState=null}renderReplay(t,e,i,s,r,o,a){let{course:l,s:c}=t;this.track(l,c,!0,t.preview),this.syncRail(t);let h=Math.atan((l.center(c+2)-l.center(c-2))*.25);this.placeShadow(t,h),this.rider.update(t,2);let u=this.camera,f=i===0?(.68+3.22*e)*s:i===1?1.24*s:.12;if(o&&i===0&&(f=s*(.36+1.52*e+1.93*zt(K((e-.74)/.26,0,1)))),t.pipe&&(f=i===0?(.28+2.55*e)*s:i===1?1.45*s:.52*s),r){let T=r.rail?K((e-.095)/.81,0,1):K(1+(r.target-t.x)*s/r.distance,0,1),C=zt(T);i===0&&(f=(1.4+(Math.PI*2-2.8)*C)*s),i===1&&(f=1.38*(1-2*zt(K((T-.52)/.44,0,1)))*s),i===2&&(f=.36*(1-2*C)*s)}a&&(f=(i===0?.54+2.03*e:i===1?1.44:.58)*a);let d=f-h,m=(i===2?5.5:5.1)*Math.max(1,.79/this.aspect),x=t.pipe?.angle||0,g=this.aim.set(l.center(c)+t.x-.78*Math.sin(x),l.slope(c)+t.h+.85*Math.cos(x),-c),p=t.fall?zt(K(t.fall.age/.18,0,1))*zt(K(t.crash/.52,0,1)):0;p&&g.lerp(Lm(t),p);let _=(i===2?2.52:.7+.78*Math.cos(f))+(t.pipe?1.15*t.pipe.height/(t.pipe.height+9):0),v=m,y=_;if(r?.rail){let T=t.rail||t.air?.transfer?.rail||r.rail,C=zt(K(1+Math.min(c-T.s,T.s+T.len-c)/11,0,1))*(t.fall?1-zt(K(t.fall.age/.65,0,1)):1),b=zt(K((Ut.radius+.85-t.h)/3.6,0,1)),S=[1,3,7].includes(T.shape),P=Qt(Math.atan2(_,m),S?.71+.28*b:.38+.28*b,C),L=Math.hypot(m,_);v=L*Math.cos(P),y=L*Math.sin(P)}u.position.set(g.x+Math.sin(d)*v,g.y+y,g.z+Math.cos(d)*v),(t.fall||a)&&Dm(l,u.position,g),u.lookAt(g.x,g.y-.06,g.z),u.fov=(i===2?51:47)+p*3,t.rail?.stunt&&this.parkCamera(t,i),u.updateProjectionMatrix();let M=K(this.aspect*.42,.26,.87),A=l.megaPark?.69:i===2?1.85:1.3;this.sky.repeat.set(M,A),this.sky.offset.set((1-M)*(.5-.43*Math.sin(d)),l.megaPark?.25:1-A-.095),this.spray?.drawImpacts(t,u,this.settings.lowMotion),this.renderer.render(this.scene,u)}event(t,e,i){let s=this.spray;e==="rebase"&&(s.rebase(i),this.trails.reset()),e==="rail"&&t.rail?.bridge&&s.spray(t,43,1.26,"rail"),e==="railPop"&&s.spray(t,i.sweet?69:33,1.25,"rail"),e==="land"&&s.spray(t,i.big?89:55,i.big?1.42:1.04),e==="jump"&&s.spray(t,29,.97),e==="airBoost"&&s.spray(t,68,1.22,"rush"),e==="linked"&&!this.settings.lowMotion&&s.spray(t,62,1.92,"gold"),e==="transfer"&&s.spray(t,i.steps===2?65:32,1.3,"rush"),e==="alley"&&s.spray(t,15,.99,"rush"),e==="specialDone"&&s.spray(t,12,.74,"gold"),e==="hoop"&&s.spray(t,37,1.69,"gold"),e==="bolt"&&s.spray(t,14,.75,"gold"),e==="rush"&&s.spray(t,40,1.33,"rush")}scrub(t){this.cameraState={},this.track(t.course,t.s,!1,t.flow?.next),this.syncRail(t),this.pose(t,2),this.rider.update(t,2),this.collect.update(t),this.spray.puffs.count=0,this.spray.drawImpacts(t,this.camera,this.settings.lowMotion),this.renderer.render(this.scene,this.camera)}render(t,e){this.track(t.course,t.s,!1,t.flow?.next),this.syncRail(t),this.pose(t,e),this.rider.update(t,e),this.collect.update(t),this.spray.update(t,e,this.settings.lowMotion,this.camera),this.trails.update(this.rider,t,e,this.settings.lowMotion),this.renderer.render(this.scene,this.camera)}};var ot=n=>document.getElementById(n),fn=n=>Math.round(n).toLocaleString("en-US"),bs=(n,t)=>n.style.setProperty("--fill",t.toFixed(3)),ee=(n,t)=>{n.textContent!==t&&(n.textContent=t)},Be=(n,t)=>{n.hidden===!!t&&(n.hidden=!t)},Ge=n=>"<kbd>"+n+"</kbd>";function ba(n,t="pop"){n.classList.remove(t),n.offsetWidth,n.classList.add(t)}function xv(n,t,e){let i=n.difficulty==="pro"?"Tap ":"Hold ";if(n.flow){if(n.pipe)return"";let s=n.course;return n.s<43&&s.lap===1?e?i+"Wild + Spin":i+Ge("B")+" + "+Ge("Z")+" to link tricks":n.s>s.pipeStart-110?n.flow.armed||t.grind?"Rail lined up":e?"First rail lined up":"First rail automatic  \xB7  "+Ge("G")+" to hop":n.ramp&&s.objects[n.ramp.id].gap?"Aim through all three rings":s.tail&&n.s<De?s.gaps[0]?.s<s.tracks[0].s?"Canyon ahead  \xB7  Hit all three rings":"Straight ahead  \xB7  "+s.tracks[0].name:s.tracks.some(r=>r.s>n.s&&r.s-n.s<55)?"Ride through the centre gate":s.gaps.some(r=>r.s>n.s&&r.s-n.s<88)?"Canyon ahead  \xB7  Aim for the rings":""}return n.course.megaPark?n.s<43?"Go straight for the loop":n.ramp&&n.course.objects[n.ramp.id].gap?"Aim through all three rings":n.s>176&&n.s<222?e?i+"Wild + Spin":i+Ge("B")+" + "+Ge("Z")+" through the jump":n.s>380&&n.s<443?e?"Tap Bank or keep linking":Ge("E")+" Bank bonus  \xB7  "+Ge("Q")+" Rewind 5s":n.s>817&&n.s<866?"Try a side jump or rail":"":n.course.id==="clouds"?n.s<38?e?i+"Wild as you take off":i+Ge("B")+" as you take off":n.s>131&&n.s<158?e?"Try Backflip and Spin together":"Try "+Ge("Z")+" + "+Ge("X")+" together":n.s>226&&n.s<267?e?"Tap Jump in the air to boost":Ge("Space")+" Boost again in the air":n.s>339&&n.s<377&&!e?Ge("1")+" \u2013 "+Ge("8")+" Pick your tricks":"":n.course.index!==0?"":n.s<39&&!e?Ge("\u2190")+Ge("\u2192")+" Carve  \xB7  "+Ge("Space")+" Jump":n.s<39&&e?"Steer with the arrows":n.s<56?"Ramps launch you automatically":n.s>92&&n.s<132&&!n.rail?"Line up with the rail to slide":n.s>158&&n.s<195?e?"Tap Jump anywhere":Ge("Space")+" Jump anywhere":n.s>250&&n.s<287?"Ride up either bank for a wall air":n.s>390&&n.s<427?"Try a grab and a spin together":n.s>736&&n.s<772?e?"Tap Jump on a ramp for extra air":Ge("Space")+" On the ramp for extra air":""}var sh=class{constructor(t,e){this.touch=e,this.settings=t;let i=e?"Land":"\u2193";this.landingLabels={ride:"Release on green",prepare:"Release tricks",release:"Release tricks!",safe:"Board level",late:"Too late!",early:"Too early!",held:"Release first!",short:"Unfinished trick",finishing:"Finishing trick",rescue:e?"Boost now!":"Space \xB7 Boost!",ready:"Tap "+i+" on green",stomp:"Tap "+i+" now!",good:"Landing set",perfect:"Perfect!"},this.releaseAndTap="Let go, then "+i,this.progress=ot("distance").querySelector(".progress"),this.bar=ot("meter"),ot("railTrack").style.setProperty("--gold",Ri*100+"%"),this.grindButton=document.querySelector("[data-hold=grind]"),this.jumpButton=document.querySelector("[data-hold=jump]"),this.railButtons=["flip","front","wild"].map(r=>document.querySelector("[data-hold="+r+"]")),this.spans=[...ot("keyline").children],this.arrows=["left","right"].map(r=>document.querySelector("[data-hold="+r+"]")),this.reset();let s="";for(let r=0;r<52;r++){let o=Math.random()*52-26+r%2*180;s+=' <i style="--dir:'+o+"deg;--t:"+(Math.random()*.35+.32)+"s;--d:-"+Math.random()+'s"></i>'}ot("rushFlash").innerHTML=s}reset(){this.holdUntil=0,this.pickupEnd=0,this.tipText="",this.flashUntil=this.noteEnd=0,this.pipeMode=null,this.cue="",this.mapState="";for(let t of this.arrows)t.classList.remove("aim");this.fallUntil=0,ot("landing").dataset.cue="";for(let t of["pipeHud","pumpCue","pipeCombo","landing","stomp"])ot(t).hidden=!0;ot("hud").classList.remove("fallen"),ot("trick").classList.remove("wipeout");for(let t of["tip","pickup","trick","chain","rushLabel","bank","bankNote"])ot(t).hidden=!0;ot("rushFlash").classList.remove("active"),ot("keyline").style.opacity="1"}popup(t,e,i,s=!1){let r=ot("trick");r.hidden=!1,r.classList.toggle("air",!!s);let o=t.length>19?"true":"false";r.dataset.wide!==o&&(r.dataset.wide=o),ee(ot("trickInfo"),e||""),ee(ot("trickName"),t),ee(ot("points"),i||""),s||ba(r)}pickup(t,e){this.pickupEnd=e+.8;let i=ot("pickup");i.hidden=!1,ee(i,t),ba(i)}event(t,e,i){let s=t.time;if(e==="score"){this.holdUntil=s+(i.moves>=3?1.55:1.22);let r=i.ring?"Ring bonus":i.pop?"Super pop":i.style?"Fresh trick":i.clean?"Clean landing":"Landed",o=i.moves>=2?i.moves+" moves  \xB7  "+(i.clean?"Clean landing":"Landed"):r,a=i.name;if(i.stunt&&(o=(i.gold?"Gold exit":i.stunt.name)+"  \xB7  "+i.moves+" moves"),i.gap&&(o=i.gap.width+" m gap  \xB7  "+(i.rings===3?"Perfect rings":i.rings+"/3 rings")),i.wall){let l=i.wall.transfer;o=i.wall.complete?"All 5 pipes!":l?l.distance+" m gap":i.wall.above.toFixed(1)+" m air",i.wall.rail&&!i.wall.complete&&(o=Math.round(i.wall.rail.distance)+" m grind"),i.wall.complete&&this.pickup("Park bonus!",s),i.moves?(o+="  \xB7  "+i.moves+(i.moves===1?" move":" moves"),ba(ot("pipeCombo"),"linked")):i.wall.perfect&&(a="Perfect pop")}if(t.flow&&i.moves){let l=t.flow.moves;Math.floor(l/50)>Math.floor((l-i.moves)/50)&&(this.pickup(fn(l)+" moves linked!",s),ba(ot("pipeCombo"),"linked"))}i.perfect&&(o="Perfect +"+.25*100+"%"+(i.moves?"  \xB7  "+i.moves+(i.moves===1?" move":" moves"):"")),this.popup(a,o+(i.multiplier>1?"  \xD7"+i.multiplier:""),"+"+fn(i.pts))}else if(e==="banked"||e==="bankLost"){let r=e==="bankLost",o=ot("bankNote");this.noteEnd=s+1.78,o.classList.toggle("lost",r),ee(o,r?this.touch?"Bonus lost \xB7 Rewind?":"Bonus lost \xB7 Q to retry":"Banked +"+fn(i.pts)),Be(o,!0),ba(o)}else if(e==="lap")this.pickup("Lap "+fn(i)+"!",s);else if(e==="stuntCharge")this.pickup(i.sweet?"Gold exit!":"Pop loaded!",s);else if(e==="gap")this.pickup(i.width+" m gap!",s);else if(e==="perfectCatch")this.pickup("Perfect rail +"+.25*100+"%!",s);else if(e==="crash"){this.pickupEnd=this.flashUntil=0,this.holdUntil=this.fallUntil=s+Math.max(1.6,i.duration+.1);let r=i.reason==="missed"?this.touch?"Tap Land on green":"Tap \u2193 on green":fo[i.reason],o=i.lost&&(t.flow||t.pipe)?"  \xB7  "+fn(i.lost)+(i.lost===1?" move":" moves")+" lost":"";i.bonus&&ee(ot("bankNote"),"Lost "+fn(i.bonus)+" bonus"),this.popup(i.rail?"Rail wipeout!":"Wipeout!",r+o,this.touch?"Tap rewind to retry":"Q  Rewind   \xB7   Y  Replay")}else e==="pump"&&this.pickupEnd<=s?this.pickup("Pumped!",s):e==="alley"?this.pickup("Alley-oop!",s):e==="railAim"?this.pickup(i.name+"!",s):e==="railCharge"?this.pickup("Kicker charged!",s):e==="rail"&&i?.bridge?this.pickup(t.grind.number>1?"Rail "+t.grind.number+" linked!":"Locked on!",s):e==="railPop"?this.pickup(i.hop?i.sweet?"Gold hop!":"Rail hop!":i.sweet?"Perfect pop!":"Kick out!",s):e==="transfer"?this.pickup(i.steps===2?"Double transfer!":i.distance+" m transfer!",s):e==="linked"&&!i.complete&&(!t.flow||this.pickupEnd<=s)?this.pickup(i.count+" walls linked!",s):e==="pipePop"&&i.perfect?this.pickup("Perfect pop!",s):e==="bolt"?this.pickup("+"+i.pts,s):e==="airBoost"?this.pickup("Air boost!",s):e==="boost"?this.pickup("Boost!",s):e==="hoop"?this.pickup(t.air?.gap?t.air.rings===3?"Perfect rings!":t.air.rings+"/3 rings":"Ring +350",s):e==="rush"&&(this.pickup("Rush!",s),this.flashUntil=s+1.35)}setupMap(t){let e=ot("cityMap").querySelector("svg");e.innerHTML=t.centers.map((i,s)=>`<g transform="translate(${90+i/2},0)">
      <path d="M-13 21Q-13 34 -4 34H4Q13 34 13 21" stroke="${t.colors[s]}"/>
      <text y="54">${s+1}</text><path class="tick" d="M7 47l2.5 2.5L14 44"/>
    </g>`).join("")+'<circle id="cityDot" r="5" fill="#ffdf00" stroke="#071938" />',this.mapLanes=[...e.querySelectorAll("g")]}cityMap(t){let e=t.pipe,i=t.air?.transfer||t.grind?.incoming?.transfer,s=[e.lane,i?.to,e.visited.size,e.direction,e.hits].join(",");if(this.mapState!==s){this.mapState=s,this.mapLanes.forEach((l,c)=>{l.classList.toggle("active",c===e.lane),l.classList.toggle("target",c===i?.to),l.classList.toggle("visited",e.visited.has(c))});let o=i?"Pipe "+(i.from+1)+" \u2192 "+(i.to+1)+" \xB7 "+i.distance+" m":"Pipe "+(e.lane+1)+" \xB7 "+e.visited.size+"/5 visited",a=e.ending?"Next lap":"Wall "+(e.hits+1)+" / "+e.walls;ee(ot("cityRoute"),t.flow&&!i?a+" \xB7 Pipe "+(e.lane+1):o),ot("pipeHud").dataset.direction=e.direction>0?"right":e.direction<0?"left":""}let r=ot("cityDot");r.setAttribute("cx",(90+(t.x+(e.ending&&t.flow?t.course.tail.x:0))/2).toFixed(2)),r.setAttribute("cy",(34-13*Math.min(1,t.h/Ut.radius)-15*Math.sqrt(e.height/Ut.boostedMax)).toFixed(2))}pipe(t,e){let i=t.pipe,s=i.hits,r=!!t.air,o=Math.min(s+1,i.walls);if(!i.endless&&!t.flow&&bs(this.progress,s/i.walls),t.flow||ee(ot("distanceText"),i.endless?"Endless  \xB7  Wall "+o:"Wall "+o+" / "+i.walls),i.multi)this.cityMap(t);else{let O=ot("pipeDot");O.setAttribute("cx",(42+32*t.x/Ut.rim).toFixed(2)),O.setAttribute("cy",(60-22*Math.min(1,t.h/Ut.radius)-31*Math.sqrt(i.height/Ut.boostedMax)).toFixed(2)),ot("pipeGuide").style.transform=i.direction>0?"translateX(64px)":"",ot("pipeGuide").style.opacity=i.direction?"1":"0"}let a=r&&t.vh>0&&i.height===i.peak,l=t.rail?.bridge&&t.grind,c=t.air?.approach,h=i.armed||i.autoRail&&!e.left&&!e.right||!!(e.grind&&(!i.direction||i.hasLane())),u=l&&l.progress>=Ri,f=l?.next,d=f&&e.grind,m=f?.dir===1?"left":"right";ee(this.grindButton,l?f?"Hop":"Drop":"Grind");let x=this.spans[7].lastChild,g=l?f?" Hop":" Drop":" Grind";x.textContent!==g&&(x.textContent=g);let p=this.spans[0].lastChild,_=l?" Aim":" Transfer";i.multi&&p.textContent!==_&&(p.textContent=_),ee(ot("heightLabel"),l?"Grind":a?"Above lip":r?"Peak air":s?"Last air":"Above lip"),ee(ot("heightValue"),(l?l.distance:r?i.peak:i.lastPeak).toFixed(1));let v=i.moves+(l?l.incoming.combo+1+l.moves.length+l.spin.count:t.air?.combo||0);t.flow||Be(ot("pipeCombo"),v>0),v&&!t.flow&&(ee(ot("linkCount"),i.streak?i.streak+(i.streak===1?" wall":" walls"):"Combo"),ee(ot("linkMoves"),v+(v===1?" move":" moves")));let y=ot("pumpCue"),M=r?i.transferOption(t):0,A=i.multi&&(!i.direction||i.canCatch(t)),T=A&&!c&&!l&&!h&&(r?M>0:!i.sweetSpot),C=this.settings.hints&&!t.crash&&!i.ending&&(l||(r?M>0||c||A:i.pop!==2));Be(y,C);let b=ot("grindOffer");if(Be(b,(T||!!(f&&!d))&&!this.touch),!b.hidden){ee(b.firstElementChild,l?"Space":"G");let O=l?" Drop":" Grind";b.lastChild.textContent!==O&&(b.lastChild.textContent=O)}if(Be(ot("railTrack"),!!l),l&&bs(ot("railTrack"),l.progress),this.grindButton.classList.toggle("aim",!!(A&&C&&!h)),this.grindButton.classList.toggle("active",!!(l||c||h&&!r)),this.spans[7].classList.toggle("ready",!!(l||c||h&&!r)),this.touch&&this.arrows.forEach((O,J)=>O.classList.toggle("aim",!!(C&&(f?f.dir===1-J*2:!l&&!c&&(M||(i.multi?i.hasLane():!i.pumped))&&i.direction===J*2-1)))),!C)return;let S=i.direction>0?"right":"left",P=i.direction>0?"\u2192":"\u2190",L=this.touch?"Pop":"Space",U,H,q;l?(U=u?"gold":"grinding",f?(H=this.touch?"Hop":d?"Space":"G",q=this.touch?(u?"Gold \xB7 ":"To the ")+m:(u?"Big hop ":"Hop ")+m):(H=this.touch?"Drop":"Space",q=u?"Gold drop!":(this.touch?"Into pipe ":"Drop into pipe ")+(l.incoming.transfer.to+1))):c?(U=t.air.charged?"charged":"charge",H=t.air.charged?"\u2713":this.touch?"Charge":"Space",q=t.air.charged?"Kicker ready":"Charge kicker"):i.multi&&r&&A&&!M?(U="grind",H=this.touch?"Grind":"G",q="Catch rail"):i.multi&&r?(U=M===2?"skip":S,H=P,q=(M===2?"Tap again \xB7 Skip to ":"Tap to pipe ")+(i.lane+1+i.direction*M)):i.multi&&h&&!i.sweetSpot?(U="armed",H="\u2713",q=i.direction?"Rail to pipe "+(i.lane+1+i.direction):"Rail lined up"):i.multi&&!i.direction?(U="start",H="\u2190 \u2192",q="Hold to transfer"):i.multi&&!i.sweetSpot&&i.hasLane()?(U=S,H=P,q="Hold to pipe "+(i.lane+1+i.direction)):i.multi&&!i.sweetSpot?(U="outer",H=this.touch?"Wild":"B",q="Outer wall \xB7 Trick"):(U=i.direction?i.sweetSpot?"pop":i.pumped?i.pop?"loaded":"pumped":S:"start",[H,q]={start:["\u2190 \u2192","Choose a wall"],left:["\u2190","Pump left"],right:["\u2192","Pump right"],pumped:[L,this.touch?"At blue line":"Pop at blue line"],loaded:["\u2713","Pop ready"],pop:[L,this.touch?"Now!":"Pop now!"]}[U]),this.cue!==U&&(this.cue=y.dataset.cue=U),ee(y.firstElementChild,H),ee(ot("cueText"),q)}endlessPark(t){let e=t.grind,i=t.pipe,s=t.flow.moves+(t.air?.combo||0);e&&(s+=(e.incoming?.combo||0)+e.moves.length+e.spin.count),Be(ot("pipeCombo"),s>0),s&&(ee(ot("linkCount"),"Combo"),ee(ot("linkMoves"),fn(s)+(s===1?" move":" moves")));let r=t.course.lap-+!!i?.ending,o=t.flow.distance,a=o<1e3?Math.floor(o)+" m":(o/1e3).toFixed(2)+" km";ee(ot("distanceText"),"Lap "+fn(r)+"  \xB7  "+a)}stunt(t){let e=ot("pumpCue");if(Be(e,t.rail?.stunt&&this.settings.hints),e.hidden)return;let i=t.grind,s=i.progress>=Vn;Be(ot("grindOffer"),!1),Be(ot("railTrack"),!0),bs(ot("railTrack"),i.progress);let r=s?"gold":"grinding";this.cue!==r&&(this.cue=e.dataset.cue=r),ee(e.firstElementChild,i.sweet?"\u2713":this.touch?"Pop":"Space"),ee(ot("cueText"),i.sweet?"Gold exit!":s?"Pop now!":i.pop?"Tap again on gold":"Pop on gold")}bank(t){let e=t.bank,i=ot("bank"),s=!e.links&&!e.queued,r=t.rail?.stunt||t.rail?.bridge||t.air?.combo>0;if(Be(ot("bankNote"),this.noteEnd>t.time&&s),Be(i,!t.finished&&(!s||r&&this.noteEnd<=t.time)),i.hidden)return;let o=e.queued?"true":"false";i.getAttribute("aria-pressed")!==o&&i.setAttribute("aria-pressed",o),ee(ot("bankLabel"),e.queued?"On landing":s?"Bank on landing":"Bank"),ee(ot("stake"),t.atStake?"+"+fn(t.atStake):""),ee(ot("factor"),e.links?"\xD7"+t.bankMultiplier:"")}landing(t){let e=Lf(t),i=ot("landing"),s=ot("stomp"),r=t.difficulty==="pro";if(Be(i,e||t.fall),Be(s,this.touch&&r&&e),t.fall){let{contacts:a,distance:l,age:c,duration:h}=t.fall;return i.dataset.cue!=="tumble"&&(i.dataset.cue="tumble"),ee(ot("landAction"),Math.round(l)+" m tumble"),ee(ot("landTime"),a.length+(a.length===1?" impact":" impacts")),bs(i,c/h),Be(ot("pumpCue"),!1),!0}if(!e)return!1;i.dataset.cue!==e&&(i.dataset.cue=e,ee(ot("landAction"),r&&e==="release"?this.releaseAndTap:this.landingLabels[e]),s.classList.toggle("now",e==="stomp"),ee(s,Ps(e)?"Miss":t.air.stomp?"Set":"Land"));let o=t.remainingAir;return bs(i,1-o/1.3),ee(ot("landTime"),o.toFixed(2)+" s"),Be(ot("pumpCue"),!1),!0}update(t,e){let i=t.time;if(t.fall&&(this.fallUntil||this.event(t,"crash",t.fall.info),this.fallUntil=this.holdUntil=i+t.crash+.1),ot("hud").classList.toggle("fallen",t.fall?.age<.45),ot("trick").classList.toggle("wipeout",i<this.fallUntil&&!t.air&&!t.rail),ee(ot("score"),fn(t.score)),this.bank(t),ee(ot("speed"),String(t.velocity)),Be(ot("chain"),!t.finished&&t.combo>=2),t.combo>=2&&(ee(ot("combo"),"\xD7"+t.multiplier),bs(ot("comboTime"),t.timer)),Be(ot("rushLabel"),t.rush),bs(this.bar,t.rush?t.rush/Wu:t.energy),this.pipeMode!==!!t.pipe){this.pipeMode=!!t.pipe;let x=t.difficulty==="pro",g=v=>(100*(1-v/1.3)).toFixed(2)+"%",p=ot("landing");p.style.setProperty("--green",g(x?.46:.72)),p.style.setProperty("--gold",g(x?.2:.46)),p.style.setProperty("--end",g(x?0:.16)),ot("railTrack").style.setProperty("--gold",(!t.pipe&&t.course.megaPark?Vn:Ri)*100+"%"),ot("hud").classList.toggle("mega",!!t.course.megaPark),ot("hud").classList.toggle("mixed",!!t.flow),Be(ot("pipeHud"),this.pipeMode||!!t.flow),Be(ot("pipeHeight"),this.pipeMode);for(let v of this.arrows)v.classList.remove("aim");this.mapState="";let _=!!t.pipe?.multi;Be(ot("cityMap"),_),ot("soloMap").toggleAttribute("hidden",_),_&&this.setupMap(t.course),ot("hud").classList.toggle("city",_),ot("hud").classList.toggle("pipe",this.pipeMode),ot("distance").classList.toggle("endless",t.endless),ot("distance").querySelector("use").setAttribute("href",t.endless?"#i-infinity":_?"#i-city":t.pipe?"#i-pipe":t.course.megaPark?"#i-loop":"#i-peak"),this.spans[7].hidden=!_,this.spans[0].lastChild.textContent=_?" Transfer":t.pipe?" Pump":" Carve"}if(t.pipe)this.pipe(t,e);else if(t.course.megaPark&&this.stunt(t),!t.flow){let x=uo(t);bs(this.progress,Math.min(1,x/t.course.length)),ee(ot("distanceText"),Math.max(0,Math.ceil((t.course.length-x)/10)*10).toLocaleString("en-US")+" m")}t.flow&&this.endlessPark(t),ot("rushFlash").classList.toggle("active",!this.settings.lowMotion&&!!(t.rush||t.boost)),Be(ot("pickup"),this.pickupEnd>i);let s=t.air,r=this.settings.hints&&(this.settings.plays<3||t.course.id==="clouds"||t.course.megaPark),o="";if(s&&!t.finished){let x=hr(s,!0);if(x||s.grip||s.tricks.length||s.special||s.entry?.count){let p=s.combo+(s.spin.duration?1:0)+(s.flip.duration?1:0)+(s.special?1:0),_=s.approach?.hop?"To rail "+(s.entry.rails+1)+"  \xB7  ":p>1?p+" moves  \xB7  ":s.pop?"Super pop  \xB7  ":"",v="",y=s.special?.name||(s.gripPose>.25?s.grip:"");if(y&&x?v=x:y&&s.gripPose>.25&&y!==s.grip&&(v=s.grip),s.queue.length){let A=s.queue[0]==="wild"?po[t.tour%po.length]:s.queue[0];v+=(v?"   \xB7   ":"")+"Next  "+qn[A].name}let M=s.gap?s.gap.width+" m gap  \xB7  "+s.rings+"/3 rings":s.t.toFixed(1)+" s airtime";this.popup(y||s.move,_+M,v,!0)}else ot("trick").hidden=!0,this.settings.hints&&(t.difficulty==="chill"||t.remainingAir>1.3)&&(o=this.touch?"Tap Wild for tricks":Ge("B")+" Wild tricks",s.gap&&s.rings<3?o+="  \xB7  "+s.rings+"/3 rings":!s.boosted&&!s.approach&&(o+=this.touch?"  \xB7  Tap Boost":"  \xB7  "+Ge("Space")+" Air boost"));this.holdUntil=0}else if(t.rail){let x=t.rail.stunt?t.rail.name:t.rail.bridge?"Rail "+t.grind.number+"/"+Th+" \xB7 "+t.rail.name:t.rail.curve?"Rainbow slide":"Boardslide",g=xo(t.grind,!0),p=Math.floor(t.grind.distance??Math.max(0,t.s-t.rail.s))+" m",_=g.length?g.slice(-2).join(" + "):t.rail.bridge?"Boardslide":x,v=t.rail.bridge||t.rail.stunt?(t.grind.outFlip==="front"?"Frontflip":"Backflip")+" ready":"",y=g.length||t.rail.bridge?x+"  \xB7  "+p:p;this.popup(_,y,v,!0)}else this.holdUntil<=i&&(ot("trick").hidden=!0,this.flashUntil>i?this.popup("Rush!","Double points","",!0):r&&(o=xv(t,e,this.touch)));(this.landing(t)||t.crash)&&(o=""),this.tipText!==o&&(this.tipText=o,ot("tip").innerHTML=o,ot("tip").hidden=!o);let a=this.settings.hints&&(!!s||!!t.rail||!!t.pipe||i<(this.settings.plays===0?30:10));ot("keyline").style.opacity=a?"1":"0";let l=!!s?.approach,c=!!s&&(l?!s.charged:!s.boosted),h=this.jumpButton,u=!!t.rail;if(this.grinding!==u){this.grinding=u;let x=u?["Tail press","Nose press","Handplant"]:["Backflip","Frontflip","Wild"];[3,5,6].forEach((g,p)=>{this.spans[g].lastChild.textContent=" "+x[p],this.railButtons[p].textContent=x[p]})}let f=u||!!t.pipe,d=c||(t.rail?.stunt?t.grind.progress>=Vn:t.rail?.bridge?t.grind.progress>=Ri:!s&&t.pipe?.sweetSpot&&t.pipe.pop!==2),m=t.rail?.bridge?t.grind.next&&e.grind?"Hop":"Drop":l?c?"Charge":"Ready":c?this.touch?"Boost":"Air boost":s?"Used":f?"Pop":"Jump";if(this.touch)ee(h,m),h.classList.toggle("ready",!!d);else{ee(ot("spaceLabel"),m),this.spans[1].classList.toggle("ready",!!d);let x=[e.left||e.right,e.jump,e.spin,e.flip,e.grab,e.front,e.wild,e.grind];this.spans.forEach((g,p)=>g.classList.toggle("held",!!x[p]))}}};var rh=class{constructor(t,e){this.settings=t,this.url=e,this.playing=!1,this.windLevel=0,this.surfLevel=0,this.grindLevel=0}async unlock(){let t=window.AudioContext||window.webkitAudioContext;if(t){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{let e=this.ctx=new t;this.master=e.createGain(),this.master.connect(e.destination),this.music=e.createGain(),this.music.connect(this.master),this.fx=e.createGain(),this.fx.connect(this.master),this.music.gain.value=0,this.noise=e.createBuffer(1,2*e.sampleRate,e.sampleRate);let i=this.noise.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;this.wind=this.loop("lowpass",490,.2),this.surf=this.loop("bandpass",2600,.65),this.grind=this.loop("bandpass",5100,5.1),this.volume(),e.state==="suspended"&&await e.resume()}catch{this.ctx=null}}}loop(t,e,i){let s=this.ctx,r=s.createBufferSource();r.buffer=this.noise,r.loop=!0;let o=s.createBiquadFilter();o.type=t,o.frequency.value=e,o.Q.value=i;let a=s.createGain();return a.gain.value=0,r.connect(o).connect(a).connect(this.fx),r.start(0,Math.random()),{source:r,filter:o,level:a}}async load(){if(!(this.loading||!this.ctx)){this.loading=!0;try{let t=await(await fetch(this.url)).arrayBuffer();this.buffer=await this.ctx.decodeAudioData(t),this.musicStart()}catch{this.loading=!1}}}musicStart(){if(!this.ctx||!this.buffer||!this.playing||this.track)return;let t=this.ctx.createBufferSource();t.buffer=this.buffer,t.loop=!0,t.loopEnd=Math.min(72,this.buffer.duration),t.connect(this.music),this.track=t,this.offset=this.offset||0,t.start(0,this.offset%t.loopEnd),this.began=this.ctx.currentTime-this.offset,this.volume()}run(t,e=!1){this.playing=t,this.ctx&&((!t||e)&&(this.track&&(this.offset=this.ctx.currentTime-this.began,this.track.stop(this.ctx.currentTime+.04),this.track=null),e&&(this.offset=0),this.activity(0,0,0)),t&&(this.load(),this.musicStart()),this.volume())}volume(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this.settings;this.master.gain.setTargetAtTime(e.sound?.86:0,t,.012),this.fx.gain.setTargetAtTime(e.effects,t,.013),this.music.gain.setTargetAtTime(this.playing?e.music*.86:0,t,.023)}beep(t,e,i,s=.1,r=0,o="sine"){if(!this.ctx||!this.settings.sound)return;let a=this.ctx,l=a.currentTime+r,c=a.createOscillator(),h=a.createGain();c.type=o,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(e,l+i),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(s,l+.007),h.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h).connect(this.fx),c.start(l),c.stop(l+i+.02)}swish(t,e,i,s=.22,r=0){if(!this.ctx||!this.settings.sound)return;let o=this.ctx,a=o.currentTime+r,l=o.createBufferSource();l.buffer=this.noise;let c=o.createBiquadFilter(),h=o.createGain();c.type="bandpass",c.Q.value=1.3,c.frequency.setValueAtTime(t,a),c.frequency.exponentialRampToValueAtTime(e,a+i),h.gain.setValueAtTime(0,a),h.gain.linearRampToValueAtTime(s,a+.02),h.gain.exponentialRampToValueAtTime(1e-4,a+i),l.connect(c).connect(h).connect(this.fx),l.start(a,Math.random()),l.stop(a+i+.04)}play(t,e){switch(t){case"ui":this.beep(590,850,.09,.096,0,"triangle");break;case"rewind":this.swish(6200,190,.4,.27),this.beep(1300,130,.35,.08,0,"triangle");break;case"banked":this.beep(530,1740,.22,.083),this.beep(950,2020,.24,.063,.081);break;case"bankLost":this.beep(280,92,.27,.077,0,"triangle");break;case"landNow":this.beep(570,920,.11,.072,0,"triangle");break;case"perfectCatch":this.beep(1400,2050,.22,.072,.04);break;case"stunt":this.swish(170,4100,.56,.31);break;case"stuntCharge":this.beep(340,e.sweet?1480:740,.23,.078);break;case"go":this.swish(250,4900,.42,.29),this.beep(127,560,.32,.13,0,"triangle");break;case"pump":this.swish(170,1400,.38,.23),this.beep(112,250,.24,.086,0,"triangle");break;case"transfer":this.swish(320,e.steps===2?6100:3100,.68,.22),this.beep(165,e.steps===2?1430:880,.39,.072,.06,"triangle");break;case"pipePop":this.swish(530,3700,.25,.23),this.beep(320,e.perfect?1300:650,.22,.085,0,"triangle"),e.perfect&&this.beep(580,1750,.27,.06,.049);break;case"jump":this.swish(800,6700,.45,.28),this.beep(149,76,.139,.093);break;case"linked":this.swish(175,2350,.63,.26,.12),this.beep(276,938,.29,.071,.16,"triangle"),this.beep(375,1550,.4,.053,.25,"triangle");break;case"alley":this.swish(400,3500,.45,.18);break;case"trick":this.swish(400,1850,.5,.12);break;case"special":this.swish(190,3800,e.duration*.8,.19),this.beep(355,1255,.27,.042,0,"triangle");break;case"specialDone":this.swish(2100,710,.2,.13),this.beep(1345,870,.147,.067);break;case"airBoost":this.swish(818,6110,.52,.33),this.beep(134,890,.31,.13,0,"triangle"),this.beep(369,960,.43,.064,.048);break;case"railAim":this.swish(260,2900,.41,.21),this.beep(320,980,.18,.07,0,"triangle");break;case"railCharge":this.swish(500,6300,.55,.24),this.beep(190,1200,.43,.064);break;case"railPop":this.beep(1890,440,.13,.093),this.swish(320,e.sweet?7100:4e3,.48,.34),e.hop&&this.swish(290,4650,.51,.22,.1),e.sweet&&this.beep(170,1330,.29,.078,.039,"triangle");break;case"rail":this.beep(1870,890,.23,.1),this.swish(6410,3025,.18,.18);break;case"land":this.swish(2800,180,.46,.4),this.beep(134,46,.21,e.big?.24:.16),e.perfect&&this.beep(1400,2050,.22,.072,.04);break;case"score":this.beep(720,1100,.22,.04,.024),this.beep(980,1400,.23,.04,.09);break;case"bolt":{let i=710+e.seq*132;this.beep(i,i*1.24,.17,.098),this.beep(i*1.5,i*1.63,.26,.055,.031);break}case"hoop":this.beep(661,1490,.37,.11),this.swish(1200,5200,.51,.21);break;case"rush":case"boost":this.swish(185,1070,.74,.48),this.beep(92,439,.56,.135,0,"triangle"),this.beep(868,1710,.42,.038,.1);break;case"crash":this.swish(2750,91,.52+.38*e.severity,.37+.21*e.severity),this.swish(2940,164,.63,.21,.15),this.beep(e.rail?520:231,42,.29,.16+.1*e.severity,0,"triangle");break;case"tumble":{let i=e.power,s=1/Math.sqrt(e.rate||1);this.swish((e.board?3100:1780)/s,120,(.18+.29*i)*s,.13+.32*i),this.beep((e.rail?520:e.board?184:117)/s,41,(.084+.143*i)*s,.07+.15*i,0,"triangle");break}case"finish":this.swish(400,3100,.78,.29),this.beep(598,1350,.27,.1),this.beep(970,1810,.47,.07,.12),this.beep(1302,1783,.6,.058,.21);break}}activity(t,e,i){if(!this.ctx)return;let s=this.ctx.currentTime;this.wind.level.gain.setTargetAtTime(t*.195,s,.12),this.wind.filter.frequency.setTargetAtTime(370+464*t,s,.094),this.surf.level.gain.setTargetAtTime(e*.071,s,.04),this.surf.filter.frequency.setTargetAtTime(1800+1100*e,s,.04),this.grind.level.gain.setTargetAtTime(i*.13,s,.015),this.grind.filter.frequency.setTargetAtTime(3590+Math.random()*1307,s,.025)}update(t){if(!this.playing||!this.ctx)return;let e=t.pipe?Math.min(1.58,t.velocity/106):t.speed/22,i=t.air||t.fall&&t.fall.centroid.y+t.fall.clearance>.55;this.activity(e*(i?1.12:.82),i||t.rail?0:e*(.44+Math.abs(t.turn)+t.brake),t.rail?1:0),this.music.gain.setTargetAtTime(this.settings.music*(t.air?.67:.86),this.ctx.currentTime,.14)}};var wt=n=>document.getElementById(n),Je=n=>Math.round(n).toLocaleString("en-US"),Ea=n=>window.embeddedMedia?.[n]||"media/"+n,ge=n=>'<svg aria-hidden="true"><use href="#i-'+n+'"/></svg>',_e=window.matchMedia("(pointer: coarse)").matches,yv=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Pt={sound:!0,music:.32,effects:.72,hints:!0,lowMotion:yv,quality:"Auto",trail:0,best:[],endlessBest:0,cityBest:0,megaBest:0,megaCombo:0,plays:0};try{let n=JSON.parse(localStorage.getItem("powder.rush.v1"));n&&Array.isArray(n.best)&&ke[n.trail]&&Object.assign(Pt,n)}catch{}function rf(n){let t={best:ke.map((e,i)=>Number(n?.best?.[i])||0)};for(let e of["endlessBest","cityBest","megaBest","megaCombo"])t[e]=Number(n?.[e])||0;return t}Object.assign(Pt,rf(Pt));Pt.records={sport:rf(Pt.records?.sport),pro:rf(Pt.records?.pro)};_n.includes(Pt.difficulty)||(Pt.difficulty="sport");var hh=()=>Pt.difficulty==="chill"?Pt:Pt.records[Pt.difficulty],Ss=n=>n[0].toUpperCase()+n.slice(1),_v={chill:"Automatic landings",sport:"Release tricks before landing",pro:_e?"Release tricks, tap Land on green":"Release tricks, tap \u2193 on green"},af={chill:"Land tricks automatically. Trees and logs can still take you out.",sport:"Let go of all trick buttons before touchdown. Release in the gold zone for a 25% bonus.",pro:"Tap once per rotation and let it finish. Release tricks, then "+(_e?"tap Land":"tap \u2193 or S")+" on green. Your first tap counts."},Fm=ke.findIndex(n=>n.id==="clouds"),lf=ke.findIndex(n=>n.id==="halfpipe"),nr=ke.findIndex(n=>n.id==="pipe-city"),ws=ke.findIndex(n=>n.id==="mega-park"),oh=n=>n===ws?"megaBest":n===nr?"cityBest":"endlessBest",vv=["#mega-endless","#endless-mega-park","#mega-park-endless"].includes(location.hash),Oe=vv||!location.hash&&Pt.trail===ws&&!!Pt.endlessMega,ne="home",jt=location.hash==="#big-air"?Fm:location.hash==="#halfpipe"?lf:location.hash==="#pipe-city"?nr:Oe||location.hash==="#mega-park"?ws:Pt.trail,Bm=n=>n.pipe?n.walls+" walls":n.length.toLocaleString("en-US")+" m",sr=()=>{try{localStorage.setItem("powder.rush.v1",JSON.stringify(Pt))}catch{}};function uh(){let n=ke[jt],t=hh();for(let[i,s]of _n.entries())wt(s).setAttribute("aria-pressed",s===Pt.difficulty),wt(s).title=Ss(s)+" ("+(i+1)+") \xB7 "+af[s];wt("app").dataset.level=Pt.difficulty,wt("rule").textContent=_v[Pt.difficulty],wt("modeLabel").textContent=Ss(Pt.difficulty),wt("trailName").textContent=Oe?"Endless Mega Park":n.name,wt("app").classList.toggle("endlessMega",Oe),wt("trailIcon").innerHTML='<use href="#i-'+(Oe?"infinity":n.icon)+'"/>',wt("level").textContent=Oe?t.megaCombo?"Best combo":"5 pipes":n.level;for(let[i,s]of[["quickPipe",lf],["quickCity",nr]]){let r=s===jt,o=ke[s],a=wt(i);a.innerHTML=r?ge("infinity")+"Endless":ge(o.icon)+o.name,a.title=r?"Endless "+o.name+" \xB7 Best "+Je(t[oh(s)]):s===nr?"Grind or jump between five giant halfpipes":"Ride the 18-wall halfpipe",a.setAttribute("aria-label",r?"Endless "+o.name:"Ride "+o.name)}let e=t.megaCombo?Je(t.megaCombo):"Loops + gaps";wt("length").textContent=Oe?e:n.pipe?Bm(n):Number(n.length/1e3).toFixed(2).replace(/0$/,"")+" km",wt("best").textContent=Je(Oe?t.megaBest:t.best[jt]),wt("best").classList.toggle("long",wt("best").textContent.length>9),wt("app").dataset.trail=jt}function bv(){let n=Oi(782);for(let t=0;t<83;t++){let e=document.createElement("i"),i=n()**3;e.style.cssText="left:"+n()*121+"%;width:"+(2+5*i)+"px;height:"+(2+3*i)+"px;--a:"+(.25+n()*.65)+";animation-duration:"+(5+(1-i)*10+n()*3)+"s;animation-delay:-"+n()*18+"s",wt("drift").append(e)}}bv();uh();var Me=new rh(Pt,Ea("first-chair.mp3")),Ms=new sh(Pt,_e),oo=new Set,ah=new Map,Ni={},qi=wt("panel"),Mv=wt("panelTitle"),Sv=wt("panelBody"),We=(n,t,e="primary",i="")=>`<button id="${n}" class="slab ${e}">${i?ge(i):""}${t}</button>`,wv=n=>"<kbd>"+n+"</kbd>",fi="",Sa,ii,Rt,qe,pn,On,wa=0,Ma=0,mn,lh,km,of;window.addEventListener("load",()=>{let n=navigator.connection;if(!location.protocol.startsWith("http")||!Image.prototype.decode||n?.saveData||n?.effectiveType?.includes("2g"))return;let t=()=>{if(ne!=="home"||document.hidden||ii)return;let e=ke[jt],i=["snow","pines",e.id];e.pipe||i.push("rocks"),e.megaPark&&i.push("cliff"),of=new Map(i.map(s=>{let r=new Image;return r.fetchPriority="low",r.src=Ea(s+".webp"),[s,r.decode().then(()=>r,()=>null)]}))};window.requestIdleCallback?window.requestIdleCallback(t):setTimeout(t,100)},{once:!0});var gn={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"jump",KeyG:"grind",KeyZ:"spin",KeyJ:"spin",KeyX:"flip",KeyK:"flip",KeyC:"grab",KeyL:"grab",KeyV:"front",KeyI:"front",KeyB:"wild",KeyO:"wild"};Wn.forEach(({id:n},t)=>{gn["Digit"+(t+1)]=gn["Numpad"+(t+1)]=n});function tn(n){ne=n,wt("app").dataset.state=n,wt("home").hidden=!["home","loading"].includes(n),wt("replay").hidden=n!=="replay",wt("hud").hidden=!["playing","finishing"].includes(n),wt("mountain").hidden=n==="home",wt("pause").hidden=wt("rewind").hidden=n!=="playing",wt("rewindFx").hidden=n!=="rewinding",wt("toolbar").hidden=n!=="playing"&&n!=="home",wt("loading").hidden=n!=="loading"}function cf(){wt("app").classList.toggle("reduced",!!Pt.lowMotion),wt("drift").hidden=Pt.lowMotion;let n=Pt.sound?"Mute sound":"Turn sound on";wt("sound").setAttribute("aria-label",n),wt("sound").title=n+" (M)",wt("sound").innerHTML=ge(Pt.sound?"sound":"mute"),wt("fullscreen").hidden=!document.fullscreenEnabled}cf();function hf(n){Pt.difficulty=n,uh(),sr()}for(let n of _n)wt(n).onclick=()=>hf(n);function Om(){let n=ne==="paused";Ts("difficulty","Difficulty",`
    <p class="intro">${n?"Changing difficulty restarts this ride.":"Each difficulty has its own personal bests. Original scores are saved in Chill."}</p>
    ${_n.map(t=>`<button id="pick-${t}" class="difficultyChoice" aria-pressed="${t===Pt.difficulty}">
      <strong>${Ss(t)}</strong><span>${af[t]}</span>${t===Pt.difficulty?ge("check"):""}
    </button>`).join("")}
    ${We("doneLevel",n?"Back":"Done","dark")}`,{doneLevel:zn},"pick-"+Pt.difficulty);for(let t of _n)wt("pick-"+t).onclick=()=>{if(t===Pt.difficulty){zn();return}hf(t),n?ao():zn()}}function dn(n){Oe=Pt.endlessMega=!1,jt=Pt.trail=(ke.length+jt+n)%ke.length,uh(),sr();let t=wt("trailInfo");t.classList.remove("switch"),t.offsetWidth,t.classList.add("switch"),Me.play("ui")}function ch(n){clearTimeout(km),wt("toast").textContent=n,wt("toast").hidden=!1,km=setTimeout(()=>wt("toast").hidden=!0,2e3)}function Hn(n=!1){n||oo.clear(),ah.clear();for(let t in Ni)Ni[t]=!1;if(n)for(let t of oo)Ni[gn[t]]=!0;if(Rt)for(let t in Rt.taps)Rt.taps[t]=0;document.querySelectorAll("[data-hold]").forEach(t=>t.classList.remove("down"))}function zm(){Sa?.stop(),Sa=null}function lo(){zm(),qi.open&&qi.close(),fi=""}function Ts(n,t,e,i,s){zm(),fi=n,Mv.textContent=t,Sv.innerHTML=e,qi.dataset.mode=n,wt("close").hidden=n==="pause"||n==="results";for(let[r,o]of Object.entries(i))o&&(wt(r).onclick=o);qi.open||qi.showModal(),s?wt(s).focus({preventScroll:!0}):wt("close").focus({preventScroll:!0}),qi.scrollTop=0}function zn(){ne==="paused"?fi==="pause"?rr():pf():ne==="results"?fi==="results"?fh():ph():(lo(),wt("play").focus({preventScroll:!0}))}function fh(){cancelAnimationFrame(mn),lo(),Hn(),Me.run(!1,!0),On=null,uh(),tn("home"),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function dh(){ne==="playing"&&ar();let n=ne==="home",t=ke[jt].pipe||jt===ws?jt:Fm;Ts("book","Trick book",`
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
      ${We("bookPlay",n?Oe?"Ride endless":"Ride "+ke[t].name:"Resume","primary",n?"bolt":"play")}
    </div>`,{bookPlay:n?()=>{jt!==t&&dn(t-jt),or()}:rr},"bookPlay"),Sa=rm(Ea,Pt,jt===nr||Oe)}function uf(){let n=(h,u)=>`<div><span>${h.map(wv).join("")}</span>${u}</div>`,t=ke[jt].pipe,e=jt===nr||Oe,i=jt===ws,s=Pt.difficulty==="pro",r=s?"Tap":"Hold",o=Oe?`${r} ${_e?"Wild + Spin":"B + Z"} in the air. Link tricks over canyons, on rails and across five giant halfpipes.`:i?"Ride straight through the pink gates for giant loops and the blue gates for corkscrews. Steer wide for side jumps and rails.":e?`Start in pipe 3. Tap ${_e?"Grind":"G"} to catch a rail. On the rail, aim with \u2190 \u2192 and tap ${_e?"Hop":"G again"} to flip onto the pink line. Chain up to five rails in one jump.`:t?"Pick a wall with an arrow. The board carries you across after each landing. Press the arrow toward the next wall to pump for more height.":"You ride downhill automatically. Steer onto a ramp to take off or jump anywhere.",a=Oe?`<p>${ge("loop")}<span><b>Stay centered.</b> The gates lead into loops and corkscrews. ${_e?"Tap Pop":"Press Space"} on gold for a bigger exit.</span></p>
      <p>${ge("city")}<span><b>Chain the rails.</b> Ride straight for the first grind. ${_e?"Tap Hop":"Tap G"} on a rail to flip to the next one. ${_e?"Hold Grind":"Hold G"} to catch more as you cross the pipes.</span></p>
      <p>${ge("pipe")}<span><b>Pick a line.</b> Hold an arrow off the lip to transfer. The last wall sends you into the next lap.</span></p>`:i?`<p>${ge("loop")}<span><b>Time your exit.</b> Tap ${_e?"Pop":"Space"} when the track turns gold for extra air. Hold ${_e?"Nose press":"V"} to exit with a frontflip.</span></p>
      <p>${ge("bolt")}<span><b>Cross the canyon.</b> Stay centered to hit all three rings. ${r} ${_e?"Wild and Spin":"B + Z"} to stack tricks, then boost after the last ring.</span></p>`:e?`<p>${ge("bolt")}<span><b>Jump farther.</b> ${_e?"Tap Hop":"Tap G"} on gold to clear an extra crossing. ${_e?"Charge":"Space"} in the air powers up your next jump.</span></p>
      <p>${ge("pipe")}<span><b>Flip into the pipe.</b> Ride off the end, or ${_e?"tap Drop":"release G and tap Space"}. Press ${_e?"Nose press":"V"} for a frontflip. ${r} ${_e?"Spin + Wild":"Z + B"} to stack tricks.</span></p>
      <p>${ge("city")}<span><b>Keep going.</b> ${_e?"Hold Grind to take every rail.":"Hold G to catch each rail and tap Space to hop."} To fly straight across, hold just an arrow off the lip. Tap again to skip a pipe.</span></p>`:t?`<p>${ge("pipe")}<span><b>Go higher.</b> Tap ${_e?"Pop":"Space"} as you cross the blue line. Tap ${_e?"Boost":"Space again"} in the air for extra lift.</span></p>
      <p>${ge("bolt")}<span><b>Link walls.</b> ${r} ${_e?"Wild":"B"} on takeoff and add ${_e?"a spin or flip":"Z + X"} in the air. Land a trick on every wall to keep your streak. Rush doubles your points.</span></p>
      <p>${ge("pipe")}<span><b>Alley-oop.</b> Hold the arrow toward the opposite wall and tap ${_e?"Spin":"Z"} to spin uphill.</span></p>`:`<p>${ge("peak")}<span><b>Stack tricks.</b> ${r} ${_e?"Wild":"B"} to start a wild move. Add a flip or a spin. Release the buttons and try a new combination on the next jump.</span></p>
    <p>${ge("bolt")}<span><b>Build Rush.</b> Collect bolts, hit rings and mix up tricks for double points and a burst of speed. Try the same keys on rails.</span></p>`,l=_e,c=l?`<div class="controls">
    <div><h3>On the snow</h3>${n(["\u2190","\u2192"],Oe?"Carve / transfer":e?"Transfer":t?"Pump":"Carve")}${e?n(["Grind"],"Catch / hop"):t||i?n(["Pop"],"Extra height"):n(["Jump"],"Ollie")}</div>
    <div><h3>In the air</h3>${n(["Wild"],"Tricks")}${n(["Boost"],"More air")}${s?n(["Land"],"Touchdown"):""}</div>
  </div>`:`<div class="controls">
    <div><h3>On the snow</h3>
    ${n(["\u2190","\u2192"],Oe?"Carve / transfer":e?"Pump / transfer":t?"Pump left / right":"Carve")}
    ${e?n(["G"],"Catch / hop"):n(["\u2191","\u2193"],"Tuck / brake")}
    ${n(["Space"],t?"Pop off lip":i?"Pop on gold":"Jump")}
    ${n(["T"],"Trick book")}</div>
    <div><h3>In the air</h3>
    ${n(["X","V"],"Backflip / frontflip")}
    ${n(["Z","C"],"Spin / grab")}
    ${n(["B"],"Wild tricks")}
    ${n(["Space"],"Air boost")}${s?n(["\u2193","S"],"Land on green"):""}</div>
    </div>`;Ts("help",Oe?"Endless Mega Park":i?"Ride Mega Park":e?"Ride Pipe City":t?"Ride the pipe":"How to play",`
    <p class="intro"><b>${Ss(Pt.difficulty)} \xB7 ${af[Pt.difficulty]}</b> ${o}</p>
    ${c}
    <div class="advice">${a}
      <p>${ge("rewind")}<span><b>${_e?"Tap Bank":"Press E"} to save your bonus.</b> ${Oe?"Banking keeps your combo going.":"Land more tricks to grow it up to 8\xD7."} Miss a trick and lose the bonus. ${_e?"Tap the rewind button":"Press Q"} to retry the last five seconds.</span></p>
    </div>
    <p class="aliases">${l?"Pause to replay tricks or finish an endless ride.":"WASD to ride &nbsp; \xB7 &nbsp; 1\u20138 for specials &nbsp; \xB7 &nbsp; Y to replay &nbsp; \xB7 &nbsp; Esc to pause &nbsp; \xB7 &nbsp; R to restart"}</p>
    <div class="helpButtons">${We("helpBook","Trick book","light","book")}${We("okHow",ne==="home"?"Drop in":"Resume","primary","play")}</div>
  `,{okHow:ne==="home"?or:rr,helpBook:dh},"okHow")}function Hm(n,t){return'<div class="medals">'+n.medals.map((e,i)=>`<span class="${t>=e?"achieved":""}">${ge("cup")}<strong>${Je(e)}</strong>${t>=e?ge("check"):""}</span>`).join("")+"</div>"}function ff(){let n=ke[jt],t=n.pipe||n.megaPark,e=ke.map((i,s)=>`<button class="choice ${s===jt?"selected":""}" id="course${s}" aria-pressed="${s===jt}">
   <img src="${Ea(i.id+".webp")}" alt="">
   <span>${i.name}<small>${i.level} &nbsp; \xB7 &nbsp; ${Bm(i)}</small></span>
   ${s===jt?ge("check"):""}</button>`).join("");Ts("trails","Choose a trail",`<div class="courses">${e}</div>
    <h3>${Ss(Pt.difficulty)} \xB7 Medal targets</h3>${Hm(n,hh().best[jt])}
    <div class="trailActions">${We("goTrail","Drop in","primary","play")}${t?We("goEndless","Endless","light","infinity"):""}</div>`,{goTrail:()=>Aa(!1),goEndless:t&&gh},Oe?"goEndless":"goTrail"),ke.forEach((i,s)=>wt("course"+s).onclick=()=>{dn(s-jt),ff()})}function Vm(){let n=(e,i)=>`<label class="setting">${e}<input type="checkbox" id="opt-${i}" ${Pt[i]?"checked":""}></label>`,t=(e,i)=>`<label class="setting">${e}<input id="opt-${i}" type="range" min="0" max="100" value="${Math.round(Pt[i]*100)}"></label>`;Ts("options","Settings",`
    <button class="setting" id="changeDifficulty">Difficulty<span>${Ss(Pt.difficulty)} ${ge("next")}</span></button>
    ${n("Sound","sound")}
    ${t("Music","music")}
    ${t("Riding sounds","effects")}
    ${n("Control hints","hints")}
    ${n("Reduce motion","lowMotion")}
    <label class="setting">Graphics<select id="quality">${["Auto","Low","High"].map(e=>"<option "+(Pt.quality===e?"selected":"")+">"+e+"</option>").join("")}</select></label>
    ${We("saveOptions","Done")}
  `,{saveOptions:zn,changeDifficulty:Om},"saveOptions");for(let e of["sound","music","effects","hints","lowMotion"]){let i=wt("opt-"+e);i.oninput=()=>{let s=i.type==="range";Pt[e]=s?i.valueAsNumber/100:i.checked,s&&Pt[e]>0&&(Pt.sound=wt("opt-sound").checked=!0),Me.volume(),cf(),sr()},e==="effects"&&(i.onchange=()=>Me.play("ui"))}wt("quality").onchange=()=>{Pt.quality=wt("quality").value,sr(),ii?.resize()}}function df(){Gm(ne==="results"?qe.best||qe.longest:qe.playable(Rt))}function Gm(n){let t=ne==="results";if(!n){ch("Land a trick to watch the replay");return}let e=ne;e==="playing"&&(cancelAnimationFrame(mn),Hn(),Me.run(!1)),lo(),tn("replay"),pn=new $c(ii,n,t,()=>{pn.close(),pn=null,tn(t?"results":"paused"),ii.render(Rt,0),e==="playing"?rr():t?ph():pf()},(i,s)=>Me.play("tumble",{...i,rate:s}))}function pf(){let n=Rt.endless;Ts("pause","Paused",`
  <p class="runInfo"><button class="pauseLevel" id="pauseLevel" title="Change difficulty">${Ss(Rt.difficulty)}${ge("next")}</button>${ge(Rt.course.icon)} ${(n?"Endless ":"")+Rt.course.name} <b>\xB7</b> ${Je(Rt.score)} pts</p>
  <div class="menuButtons">
   ${We("resume","Resume","primary","play")}
   <div>${We("rewindPaused","Rewind 5s","dark","rewind")}${qe.last?We("seeLast",qe.last.fall?"View wipeout":"Replay trick","dark","film"):""}</div>
   <div>${We("restart","Restart","dark","restart")}${We("pauseBook","Trick book","dark","book")}</div>
   <div>${We("pauseHelp","Controls","dark","keyboard")}${We("pauseSettings","Settings","dark","gear")}</div>
  </div>
  <button class="textBtn" id="quit">${n?"End ride & save score":"Back to main menu"}</button>`,{resume:rr,pauseLevel:Om,rewindPaused:mf,seeLast:qe.last&&df,restart:ao,pauseHelp:uf,pauseBook:dh,pauseSettings:Vm,quit:n?Tv:fh},"resume")}function Wm(){let n=Rt.endless,t=hh();lh=Rt.score>(n?t[oh(jt)]:t.best[jt]),lh&&(n?t[oh(jt)]=Rt.score:t.best[jt]=Rt.score),Rt.flow&&(t.megaCombo=Math.max(t.megaCombo,Rt.flow.best)),Pt.plays++,sr()}function Tv(){Rt.settleBank("finish"),Rt.fall&&qe.last?.fall&&qe.rememberFall(qe.playable(Rt)),On=null,Rt.score=Math.round(Rt.score),Wm(),tn("results"),Me.run(!1,!0),Me.play("finish"),ph()}function ph(){let n=Rt.course,t=Rt.stats,e=Rt.pipe,{endless:i,flow:s}=Rt,r=hh(),o=i?r[oh(jt)]:r.best[jt],a=qe.best,l=qe.longest?.frames.at(-1).fall,c=l?`<button id="seeFall">${ge("film")} Replay ${Je(l.distance)} m tumble</button>`:"",h=go(a?.parts||t.bestList).join(" + "),u=i?"Endless ride":["Run complete","Bronze run","Silver run","Gold run"][Rf(n,Rt.score)],f=Math.round(Rt.time*10),d=Math.floor(f/600),m=(f%600/10).toFixed(1).padStart(4,"0"),x=s?[[Je(s.best),"Best combo"],[Je(t.tricks),"Tricks"],[Je(s.walls),"Walls"],[Je(s.hops),"Rail hops"]]:e?[[e.highest.toFixed(1)+" m","Peak air"],[e.bestWalls,"Walls linked"],[e.bestMoves,"Combo moves"],e.multi?[e.transfers,"Transfers"]:[e.perfect,"Perfect pops"]]:[[t.tricks,"Tricks"],[t.combo,"In one jump"],[t.airTime.toFixed(1)+"s","Air time"],[t.best+"\xD7","Best chain"]],g=n.megaPark?We("otherTrail",s?"Classic park":"Ride endless","dark",s?"loop":"infinity"):e?We("otherTrail",e.endless?ke[jt].walls+" walls":"Ride endless","dark",e.endless?n.icon:"infinity"):We("otherTrail","Next trail","dark","next"),p=!s&&e?.multi?[`${e.visited.size} / ${e.centers.length} pipes visited`,t.rails&&`${t.rails} grind${t.rails===1?"":"s"} (${Je(e.railDistance)} m)`,e.hops&&`${e.longestLine} rails in one jump`,e.railPops&&`${e.railPops} gold pop${e.railPops===1?"":"s"}`,(e.doubles||!t.rails)&&`${e.doubles} double transfer${e.doubles===1?"":"s"}`].filter(Boolean).join(" &nbsp; \xB7 &nbsp; "):"",_=Rt.parkStats,v=(T,C)=>Je(T)+" "+C+(T===1?"":"s"),y=s?[v(_.loops+_.spirals,"stunt"),v(_.gaps,"gap"),v(s.rails,"crossing rail"),v(s.transfers,"transfer")].join(" &nbsp; \xB7 &nbsp; "):_?`${_.loops+_.spirals} / 6 stunts &nbsp; \xB7 &nbsp; ${_.gold} gold exits &nbsp; \xB7 &nbsp; ${_.gaps} / 4 gaps &nbsp; \xB7 &nbsp; ${_.perfect} perfect`:"",M=Rt.bank,A=s&&r.megaCombo?"Combo record &nbsp; "+v(r.megaCombo,"move")+" &nbsp; \xB7 &nbsp; ":!s&&e?.bestPoints?"Best combo &nbsp; "+Je(e.bestPoints)+" &nbsp; \xB7 &nbsp; ":"";Ts("results",u,`
    <p class="runInfo">${ge(n.icon)} ${n.name} <b>\xB7</b> ${s?(s.distance/1e3).toFixed(2)+" km <b>\xB7</b> ":e?e.hits+(e.hits===1?" wall":" walls")+" <b>\xB7</b> ":""}${d}:${m}</p>
    <div class="bigScore">${Je(Rt.score)}</div>
    <span class="newBest">${Ss(Rt.difficulty)} &nbsp; \xB7 &nbsp; ${lh?"New personal best!":"Best  "+Je(o)}</span>
    ${i?"":Hm(n,Rt.score)}
    <div class="stats">${x.map(([T,C])=>`<span><b>${T}</b>${C}</span>`).join("")}</div>
    <p class="landingStats">${Rt.difficulty!=="chill"?v(t.perfectLandings,"perfect landing")+" &nbsp; \xB7 &nbsp; ":""}${v(t.crashes,"wipeout")}${c}</p>
    ${p||y?`<p class="cityStats">${p||y}</p>`:""}
    ${M.total?`<p class="bankStats">Banked bonus &nbsp; <strong>+${Je(M.total)}</strong>${M.count>1?" &nbsp; \xB7 &nbsp; Best bank "+Je(M.best):""}</p>`:""}
    ${t.bestMove?'<p class="bestMove">'+A+"Best move &nbsp; +"+Je(a?.pts||t.bestMove)+"<b>"+h+"</b></p>":""}
    <div class="menuButtons">${We("retry","Ride again","primary","restart")}
      <div>${qe.best?We("seeBest","Replay best","dark","film"):""}${g}</div>
    </div>
    <button id="homeResults" class="textBtn">Main menu</button>`,{retry:ao,seeBest:qe.best&&df,seeFall:l&&(()=>Gm(qe.longest)),otherTrail:n.megaPark||e?i?()=>Aa(!1):gh:()=>{dn(1),or()},homeResults:fh},"retry")}function ar(){ne==="playing"&&(cancelAnimationFrame(mn),Hn(),tn("paused"),Me.run(!1),pf())}function rr(){ne==="paused"&&(lo(),Hn(),tn("playing"),Me.run(!0),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),wa=performance.now(),mn=requestAnimationFrame(mh))}function mf(){if(ne!=="playing"&&fi!=="pause")return;if(!On.steps){ch("At the start of the run");return}cancelAnimationFrame(mn),lo(),Hn(!0),tn("rewinding"),Me.run(!1),Me.play("rewind"),ii.spray.reset(),ii.trails.reset();let n=performance.now(),t=On.steps,e=!1,i=()=>{e=!0};window.addEventListener("blur",i);function s(r){let o=Pt.lowMotion?1:Math.max(0,Math.min(1,(r-n)/435));if(o<1){let l=Math.round(t*o);wt("rewindTime").textContent="\u2212"+(l*wi).toFixed(1)+" s",ii.scrub(On.at(l).ride),mn=requestAnimationFrame(s);return}window.removeEventListener("blur",i);let a=On.restore(Rt,qe);Ma=0,Ms.reset(),tn("playing"),ii.scrub(Rt),Ms.update(Rt,Ni),Me.run(!0),Pt.lowMotion&&ch("Rewound "+a.toFixed(1)+" s"),wa=performance.now(),mn=requestAnimationFrame(mh),(document.hidden||e)&&ar()}s(n)}function Ev(n,t){qe.event(n,t),Me.play(n,t),ii.event(Rt,n,t),Ms.event(Rt,n,t),n==="finish"&&(ne="finishing",Wm(),Hn(),Ms.update(Rt,Ni),wt("pumpCue").hidden=!0,wt("toolbar").hidden=!0,wt("tip").hidden=!0,Ms.popup("Finish!",lh?"New personal best":Rt.course.name,Je(Rt.score)))}function mh(n){if(ne!=="playing"&&ne!=="finishing")return;let t=Math.max(0,(n-wa)*.001),e=Math.min(.12,t);for(wa=n,Ma+=e;Ma>=wi;)Rt.step(wi,Ni),qe.record(Rt),Rt.finished?On=null:On.record(Rt,qe),Ma-=wi;if(ne==="playing"&&ii.performance(t),ii.render(Rt,e),Me.update(Rt),ne==="playing")Ms.update(Rt,Ni);else if(Rt.tail>=1.15){tn("results"),Me.run(!1,!0),ph();return}mn=requestAnimationFrame(mh)}function or(){return Aa(Oe)}function ao(){return Aa(!!Rt?.endless)}function gh(){return Aa(!0)}function Nm(n){if(jt===n)return gh();dn(n-jt),or()}async function Aa(n){if(ne==="loading")return;cancelAnimationFrame(mn),lo(),Hn(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Me.unlock(),Me.run(!1,!0),Me.play("go"),tn("loading"),Oe=Pt.endlessMega=jt===ws&&n,Pt.trail=jt,sr();let t=La(jt,{lap:Oe?1:0});t.pipe&&n&&(t.walls=1/0),wt("mountain").style.setProperty("--sky",t.sky),qe=new Yc,Rt=new Kr(t,Ev,Pt.difficulty),On=new qc(Rt,qe),Ms.reset();try{await document.fonts.ready,ii||(ii=new nh(wt("world"),Pt,Ea));let e=of;of=null,await ii.prepare(t,e),ii.render(Rt,.18)}catch(e){console.error("Unable to start the run",e),fh(),Ts("error","Lift stopped",`<p class="intro">The mountain couldn\u2019t load. Check your connection and make sure your browser has hardware acceleration enabled.</p>${We("tryAgain","Try again")}`,{tryAgain:ao},"tryAgain");return}tn("playing"),Ms.update(Rt,Ni),Me.run(!0,!0),Ma=0,wa=performance.now(),mn=requestAnimationFrame(mh),document.hidden&&ar()}function qm(){Pt.sound=!Pt.sound,sr(),Me.volume(),cf(),Me.play("ui"),wt("opt-sound")&&(wt("opt-sound").checked=Pt.sound)}async function Xm(){if(document.fullscreenEnabled)try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ch("Full screen is unavailable here.")}}document.addEventListener("fullscreenchange",()=>{let n=!!document.fullscreenElement;wt("fullscreen").innerHTML=ge(n?"reduce":"full");let t=n?"Exit full screen":"Full screen";wt("fullscreen").title=t+" (F)",wt("fullscreen").setAttribute("aria-label",t)});function Ta(n){Ni[n]=[...oo].some(t=>gn[t]===n)||[...ah.values()].includes(n),document.querySelector('[data-hold="'+n+'"]')?.classList.toggle("down",Ni[n])}function Av(n,t){let e=gn[n];e&&(oo.add(n),Ta(e),t.repeat||Rt.press(e,Ni))}document.addEventListener("pointerdown",()=>Me.unlock(),{capture:!0});document.addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey||n.isComposing)return;let t=n.code;n.repeat||Me.unlock();let e=t==="Enter"||t==="NumpadEnter";if(t==="KeyM"){n.repeat||qm();return}if(t==="KeyF"&&!qi.open){n.repeat||Xm();return}if(pn){pn.key(n);return}if(t==="KeyQ"&&(ne==="playing"||fi==="pause")){n.preventDefault(),n.repeat||mf();return}if(t==="KeyY"&&(ne==="playing"||fi==="pause"||fi==="results")){n.preventDefault(),n.repeat||df();return}if(t==="KeyT"&&(fi==="book"||fi==="pause"||fi==="help"||!qi.open&&["home","playing"].includes(ne))){n.preventDefault(),n.repeat||(fi==="book"?ne==="paused"?rr():zn():dh());return}if(qi.open){if(Sa&&Sa.key(t)){n.preventDefault();return}if(t==="Escape"){n.preventDefault(),n.repeat||zn();return}if(n.repeat&&(e||t==="Space")){n.preventDefault();return}!n.repeat&&fi==="trails"&&["ArrowLeft","ArrowRight"].includes(t)?(n.preventDefault(),dn(t==="ArrowLeft"?-1:1),ff()):!n.repeat&&fi==="pause"&&t==="KeyP"?rr():!n.repeat&&["pause","results"].includes(fi)&&t==="KeyR"&&ao();return}if(ne==="home"){if(n.repeat)return;if(e||t==="Space"){if(n.target instanceof HTMLButtonElement&&n.target.matches(":focus-visible"))return;n.preventDefault(),or()}else t==="ArrowLeft"||t==="ArrowRight"?(n.preventDefault(),dn(t==="ArrowLeft"?-1:1),document.activeElement.blur()):t==="KeyH"?uf():/^(Digit|Numpad)[1-3]$/.test(t)&&(n.preventDefault(),hf(_n[Number(t.at(-1))-1]),Me.play("ui"),document.activeElement.blur())}else if(ne==="rewinding"&&gn[t])n.preventDefault(),oo.add(t),Ta(gn[t]);else if(ne==="playing"){if(t==="Escape"||t==="KeyP"){n.preventDefault(),n.repeat||ar();return}if(t==="KeyE"){n.preventDefault(),n.repeat||Rt.press("bank");return}if(t==="KeyR"){n.repeat||ao();return}gn[t]&&(n.preventDefault(),n.repeat||Av(t,n))}});document.addEventListener("keyup",n=>{oo.delete(n.code),gn[n.code]&&Ta(gn[n.code])});wt("stomp").onpointerdown=n=>{ne==="playing"&&(n.preventDefault(),Rt.press("down",Ni))};for(let n of document.querySelectorAll("[data-hold]")){n.addEventListener("pointerdown",e=>{if(ne!=="playing")return;e.preventDefault(),n.setPointerCapture(e.pointerId);let i=n.dataset.hold;ah.set(e.pointerId,i),Ta(i),Rt.press(i,Ni)});let t=e=>{ah.delete(e.pointerId),Ta(n.dataset.hold)};n.addEventListener("pointerup",t),n.addEventListener("pointercancel",t),n.addEventListener("lostpointercapture",t),n.oncontextmenu=e=>e.preventDefault()}for(let[n,t]of Object.entries({bank:()=>{ne==="playing"&&Rt.press("bank")},rewind:mf,play:or,quickMega:()=>{dn(ws-jt),or()},quickEndless:()=>{dn(ws-jt),gh()},quickPipe:()=>Nm(lf),quickCity:()=>Nm(nr),help:uf,guide:dh,previous:()=>dn(-1),next:()=>dn(1),trailInfo:ff,settings:Vm,fullscreen:Xm,sound:qm,close:zn,pause:ar}))wt(n).onclick=t;document.addEventListener("click",n=>{n.target.closest("button:not(#play,#sound,#previous,#next)")&&Me.play("ui"),n.detail&&n.target.closest("button:focus")&&n.target.closest("button").blur()});qi.addEventListener("cancel",n=>{n.preventDefault(),zn()});qi.addEventListener("click",n=>{n.target===qi&&!["pause","results"].includes(fi)&&zn()});window.addEventListener("blur",()=>{Hn(),pn?.pause(),ne==="playing"&&ar()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Hn(),pn?.pause(),ar())});window.addEventListener("resize",()=>{ii?.resize(),pn&&pn.seek(pn.time),ii&&Rt&&(ne==="paused"||ne==="results")&&ii.render(Rt,0)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
