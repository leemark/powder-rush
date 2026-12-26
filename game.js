(()=>{var wc=2*Math.PI,Br=n=>n*n*(3-2*n),Mu=(n,t,e)=>{let i=Math.hypot(n,t,e);return[n/i,t/i,e/i]},yu=(n,t)=>Mu(n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]),Cn=.79,fi=-.19,Ie=80,hs=n=>1-Br(Math.min(1,n/18));function cs(n,t,e,i,s,r=1){let o=[],a=n==="loop",l=a?72:r===2?128:98,c=(u,f,d,m)=>o.push({x:s*u,s:e+f,h:d,up:m});if(a){let f=l-56,d=-i*.42,m=d/(i+f/wc),x=g=>-6*Br(g)+m*28*g*g*(g-1);for(let g=0;g<24;g++){let p=g/24;c(x(p),p*28,1.85*Br(p),[0,1,fi*hs(p*28)])}for(let g=0;g<=128;g++){let p=g/128,b=wc*p;c(-6*Math.cos(Math.PI*p)+d*Math.sin(b),28+f*p+i*Math.sin(b),1.85+i*(1-Math.cos(b)),[0,Math.cos(b),Math.sin(b)])}for(let g=1;g<=24;g++){let p=1-g/24;c(-x(p),l-p*28,1.85*Br(p),[0,1,fi*hs(p*28)])}}else{let u=128*r;for(let f=0;f<=u;f++){let d=f/u,m=wc*r*Br(d),x=i*(1-Math.cos(m))+4.85*Math.sin(d*Math.PI)**2,g=hs(l*Math.min(d,1-d));c(i*Math.sin(m),l*d,x,[-s*Math.sin(m)*(1-g),g+Math.cos(m)*(1-g),fi*g])}o[u].x=o[u].h=0}let h=0;for(let u=0;u<o.length;u++){let f=o[u],d=o[u-1]||f,m=o[u+1]||f;h+=Math.hypot(f.x-d.x,f.h-d.h+fi*(f.s-d.s),f.s-d.s),f.at=h,f.tangent=Mu(m.x-d.x,m.h-d.h+fi*(m.s-d.s),d.s-m.s),f.side=yu(f.tangent,f.up),f.up=yu(f.side,f.tangent)}return{type:"stunt",kind:n,name:t,x:0,s:e,len:l,hand:s,turns:r,path:o,length:h,loop:a,stunt:!0}}function Gs(n,t,e=0){let i=n.path,s=0,r=i.length-1;for(;r-s>1;){let u=r+s>>1;i[u].at<=t?s=u:r=u}let o=i[s],a=i[r],l=Math.max(0,Math.min(1,(t-o.at)/(a.at-o.at))),c=(u,f)=>u+(f-u)*l,h={x:c(o.x,a.x),s:c(o.s,a.s),h:c(o.h,a.h),lo:s,t:l};if(e&&t<18){let u=d=>e*c(hs(o.at)*o.side[d],hs(a.at)*a.side[d]),f=-u(2);h.x+=u(0),h.h=Math.max(0,h.h+u(1)-f*fi),h.s+=f}return h}function Or(n){return n.rail?.stunt?n.rail.s+n.rail.len*n.grind.progress:n.s}function Dp(){return{tracks:[cs("loop","Sky loop",44,17,1),cs("twist","Corkscrew",458,6.6,1),cs("loop","Switch loop",896,21,-1),cs("twist","Double helix",1112,6.3,-1,2),cs("loop","Summit loop",1588,23,1),cs("twist","Twin spiral",1800,7,1,2)],jumps:[[256,76,"First light"],[692,84,"Glacier gap"],[1376,94,"Cloud nine"],[2064,100,"Last flight"]]}}var vu=[["loop","gap"],["twist","loop"],["gap","double"],["loop","gap","twist"],["gap","loop"],["double","gap"],["loop","twist","gap"],["gap","loop","double"]],bu=["First light","Glacier gap","Cloud nine","Skyfall","Split peak","Whiteout"];function Up(n,t){let e=n===1,i=[],s=[],r=vu[(n-1)%vu.length],o=e?44:r[0]==="gap"?136:108,a=n%2?1:-1;for(let l of r)if(l==="gap"){let c=e?80:76+2*Math.floor(t()*13);s.push([o,c,bu[(n-1)%bu.length]]),o+=224}else{let c=l==="loop",h=l==="double",u=c?e?17:17+Math.floor(t()*7):6+t()*1.25,f=c?e?"Sky loop":a>0?"Summit loop":"Switch loop":h?a>0?"Twin spiral":"Double helix":"Corkscrew",d=cs(c?"loop":"twist",f,o,u,a,h?2:1);i.push(d),o+=d.len+140,a=-a}return{tracks:i,jumps:s,pipeStart:Math.ceil(o/Ie)*Ie,walls:e?3:2+Math.floor(t()*3)}}function Su(n,t,e,i){let{tracks:s,jumps:r,...o}=e?Up(e,i):Dp(),a=[];e>1&&n("boost",0,12,{len:11,w:8});let l=(c,h,u,f)=>{for(let d=0;d<u;d++)n("bolt",h,c+d*f,{h:1.14})};for(let c of s){t.push(c),l(c.s-29,0,5,5.2);for(let h of[-1,1]){let u=h*12.6;if(h===c.hand){let f=c.s+(c.loop?61:14);n("ramp",u,f,{w:6.85,len:16,mega:!0,height:4.5}),n("hoop",u,f+26,{radius:2.85,h:13.1})}else n("rail",u,c.s+5,{len:c.len*.68,curve:!0});l(c.s-19,u,3,5.5)}}for(let[c,h,u]of r){let f={s:c,width:h,end:c+h,name:u};a.push(f),n("ramp",0,c,{gap:f,xl:!0,mega:!0,w:37,len:32,height:10.6}),l(c-60,0,5,5.5);for(let[d,m]of[[24,27.35],[54,36.15],[86,30.35]])n("hoop",0,c+d,{h:m,radius:4.15,gap:f})}return{...o,tracks:s,gaps:a,inGap:c=>a.some(h=>c>h.s&&c<h.end)}}var et=(n,t,e)=>Math.max(t,Math.min(e,n)),he=(n,t,e)=>n+(t-n)*e,Zt=n=>n*n*(3-2*n),qt=(n,t,e,i)=>he(n,t,1-Math.exp(-e*i)),ai=Math.PI*2;function Oi(n){return()=>(n=Math.imul(n,1664525)+1013904223|0,(n>>>0)/4294967296)}var De=[{name:"Bluebird Peak",id:"peak",level:"Easy",icon:"sun",seed:176,speed:21,length:1600,medals:[15e3,45e3,95e3],snow:"#fbfdff",shade:"#a6c8f5",shadeDeep:"#6284c8",fog:"#accff4",tree:"#13486a",rock:"#4d7198",flags:"#ff4d19",second:"#0071ed",sky:"#0060ce",rail:"#0758cf",sun:"#fff5dd",lines:[[57,"K0"],[133,"B-7 R5"],[208,"P-10 K0 K10"],[292,"R-8 K5"],[362,"K-4 P8"],[440,"K-11 R0 B10"],[525,"B0"],[615,"R-7 K6"],[692,"K-10 P0 K10"],[778,"R-11 K-1 R9"],[847,"K-10 T-2 B7"],[927,"B-5 R9"],[1015,"K-9 R0 K9"],[1092,"P-6 K5"],[1160,"B0"],[1250,"K-10 L0 R9"],[1318,"R-7 B6"],[1400,"B-7 K6"],[1500,"K-11 B0 K11"]]},{name:"Ember Pass",id:"sunset",level:"Medium",icon:"sunset",seed:214,speed:23,length:1950,medals:[25e3,65e3,14e4],snow:"#fff1e4",shade:"#c3b5e8",shadeDeep:"#806cb6",fog:"#efbdc7",tree:"#382d67",rock:"#644f77",flags:"#fc3075",second:"#5435bf",sky:"#6350b2",rail:"#602392",sun:"#ffce88",lines:[[60,"R-11 B0 R11"],[150,"B-8 T0 K9"],[230,"P-9 R0 K10"],[295,"K-10 K0 R10"],[370,"R-12 B-2 P10"],[458,"K-10 L0 K8"],[530,"K-8 R1 K10"],[600,"R-9 K1 T10"],[678,"B-9 B8"],[767,"R-11 K-1 R9"],[842,"K-9 R0 K10"],[914,"P-10 K-1 T9"],[990,"B-8 R6"],[1080,"T-9 R0 B10"],[1164,"K-11 R-1 K9"],[1239,"R-9 B1 P12"],[1324,"B-10 R2 K12"],[1419,"P-10 K0 R10"],[1489,"K-9 T-2 K8"],[1564,"B-8 R6"],[1656,"R-9 L1 B10"],[1746,"P-11 K-2 K8"],[1836,"B-9 B8"]]},{name:"Aurora Ridge",id:"aurora",level:"Expert",icon:"moon",seed:537,speed:25,length:2300,medals:[4e4,9e4,18e4],snow:"#b1cefc",shade:"#778ad8",shadeDeep:"#4647a0",fog:"#445098",tree:"#121746",rock:"#302862",flags:"#fb3182",second:"#20f3ff",sky:"#171951",rail:"#fd357b",sun:"#cacfff",lines:[[59,"K-10 R0 B10"],[146,"K-10 B1 R11"],[236,"B-9 T0 K8"],[324,"R-11 K-1 L9"],[398,"K-10 T0 R9"],[474,"P-9 B0 K11"],[562,"R-10 T-1 B9"],[653,"B-9 R1 K11"],[741,"K-10 R0 K10"],[816,"P-10 K-1 R9"],[892,"K-10 R0 T9"],[966,"T-9 B1 R11"],[1050,"R-12 K-2 B10"],[1146,"B-10 R2 T10"],[1234,"K-11 L0 K9"],[1312,"R-10 B0 K11"],[1400,"P-9 K0 R9"],[1479,"K-11 T-1 B8"],[1569,"B-9 R4"],[1659,"R-10 K-1 T9"],[1734,"K-9 R1 K10"],[1811,"R-11 L-2 B9"],[1902,"B-10 R1 K11"],[1996,"T-9 K0 R9"],[2070,"P-10 R0 K9"],[2175,"K-11 B0 K11"]]},{name:"Big Air",id:"clouds",level:"Freestyle",icon:"bolt",seed:1442,speed:22,length:1850,medals:[1e5,225e3,45e4],snow:"#fafbff",shade:"#9ec9ff",shadeDeep:"#5368c7",fog:"#c1dafe",tree:"#17508a",rock:"#5567a3",flags:"#e33285",second:"#5838cf",sky:"#008bff",rail:"#5d32d8",sun:"#fff4d9",lines:[[48,"R-11 X0 R11"],[158,"K-11 X0 K11"],[268,"R-10 X0 B11"],[378,"B-11 X0 R11"],[488,"P-10 X0 K11"],[598,"R-11 X0 P10"],[708,"K-11 X0 K11"],[818,"R-11 X0 R11"],[928,"B-11 X0 P11"],[1038,"P-10 X0 K11"],[1148,"R-10 X0 R10"],[1258,"B-11 X0 K11"],[1368,"K-11 X0 B11"],[1478,"R-11 X0 P10"],[1588,"B-11 X0 R10"],[1698,"B-11 X0 B11"]]},{name:"Halfpipe",id:"halfpipe",level:"Freestyle",icon:"pipe",pipe:!0,seed:3917,speed:18,walls:18,medals:[1e5,6e5,15e5],snow:"#f6fbff",shade:"#7bafff",shadeDeep:"#3950ad",fog:"#445fb8",tree:"#132960",rock:"#485d9e",flags:"#ff2675",second:"#06e5ff",sky:"#282bb5",rail:"#3153c3",sun:"#ffe5fb"},{name:"Pipe City",id:"pipe-city",level:"5 pipes",icon:"city",pipe:!0,seed:6238,speed:19,walls:20,medals:[175e3,9e5,25e5],snow:"#fff9f8",shade:"#81acff",shadeDeep:"#4a60c8",fog:"#acace9",tree:"#192c68",rock:"#3f528c",flags:"#ff3066",second:"#993eff",sky:"#3650bf",rail:"#4b4dcb",sun:"#ffe0bd",colors:["#963cff","#00cbcf","#ff6729","#0088ff","#ff266a"]},{name:"Mega Park",id:"mega-park",level:"Stunts",icon:"loop",megaPark:!0,seed:76476,speed:28.8,length:2290,medals:[195e3,405e3,68e4],snow:"#fffbff",shade:"#95b7ed",shadeDeep:"#535ea4",fog:"#d3c4e4",tree:"#284675",rock:"#394977",flags:"#fc3067",second:"#0b9add",sky:"#3167aa",rail:"#16357e",sun:"#ffdebd",lines:[]}],$o=18,Ko=8,We=9.81,zt={radius:$o,flat:Ko,rim:Ko+$o,arc:Ko+Math.PI*$o/2,popLine:Ko+$o*.65,maxAir:56,boostedMax:66,gap:20};function Ri(n){let{radius:t,flat:e,arc:i}=zt,s=Math.sign(n);if(Math.abs(n)<=e)return{x:n,h:0,angle:0};let r=(Math.min(Math.abs(n),i)-e)/t;return{x:s*(e+t*Math.sin(r)),h:t*(1-Math.cos(r)),angle:r*s}}function wu(n,t){let{flat:e,radius:i,rim:s}=zt,r=n.colors?.length||1,o=2*s+zt.gap,a=Array.from({length:r},(f,d)=>(d-(r-1)/2)*o),l=a.at(-1)+s,c=()=>0,h=f=>(n.megaPark?fi:-.165)*f,u=f=>{if(Math.abs(f)>l)return i-Math.max(0,Math.abs(f)-l-26)*.27;let d=Math.abs(f-Math.round(f/o)*o);if(d>s)return i-Math.min(5.5,(d-s)*1.75);let m=Math.max(0,d-e);return i-Math.sqrt(Math.max(0,i*i-m*m))};return{...n,index:t,pipes:r,centers:a,spacing:o,half:l,center:c,slope:h,bank:u,floor:(f,d)=>h(d)+u(f),objects:[]}}function Zo(n=0,{lap:t=0,tail:e=null}={}){let i=De[n];if(i.pipe)return wu(i,n);let s=[],r=(b,y,_,w)=>s.push({type:b,x:y,s:_,...w}),o=t?i.seed+Math.imul(t,2654435761)>>>0:i.seed,a=Oi(o),l=18,c=i.megaPark?()=>0:b=>{let y=n===3?.73:1+n*.24;return(14*Math.sin(b*.0104)-9.5*Math.sin(b*.016+.3)+7.1*Math.sin(b*.025-.6))*y},h=i.megaPark?b=>fi*b:b=>-.218*b+2.9*Math.cos(b/47)+1.1*Math.sin((b-20)/19)+(n===3?.85:n)*1.12*Math.sin(b/31),u=i.megaPark?Su(r,s,t,a):null,f=t&&i.megaPark?wu({...i,pipe:!0,seed:o,speed:19,colors:De.find(b=>b.id==="pipe-city").colors,walls:u.walls},n):null,d=(b,y)=>{let _=Math.max(0,Math.abs(b)-13.5);if(!_)return 0;let w=1+.23*Math.sin(.017*y);if(u)for(let T of u.gaps)w*=Zt(et(Math.max(T.s-y,y-T.end)/18,0,1));if(_<5)return _*_*.132*w;let A=(_-5)*(.036+.095*Math.sin(y*.034+Math.sign(b)*.9));return 3.3*w+A*(u?w:1)},m=b=>Zt(et(Math.max((b-u.pipeStart+Ie)/Ie,e?1-b/Ie:0),0,1)),x=f?(b,y)=>{let _=m(y);if(_===0)return d(b,y);let w=f.bank(b+(y<Ie&&e?e.x:0));return _===1?w:he(d(b,y),w,_)}:d,g=(b,y)=>h(y)+x(b,y);for(let b=0;b<i.lines.length;b++){let[y,_]=i.lines[b],w=_.split(" ");for(let[A,T]of w.entries()){let P=T[0],v=Number(T.slice(1));if(["K","B","X"].includes(P)){let L=P==="X",U=P==="B"||L;r("ramp",v,y,{xl:L,mega:U,w:L?11.5:b===0&&!n?10.4:U?8.6:7.3,height:L?5.2:U?3.5:2.25,len:L?18.5:U?14.5:11}),(U||b===0||(b+A+n)%4===0)&&r("hoop",v,y+(L?25:U?22:16)*(i.speed/21),{h:L?15.1:U?9.55:6.9,radius:2.85})}if(P==="R"&&r("rail",v,y-6,{len:18+a()*7,curve:b%3===0}),P==="P"&&r("boost",v,y-9,{len:11,w:6}),P==="T"&&r("pine",v,y,{radius:1.35,height:6.6}),P==="L"&&r("log",v,y,{radius:3.5,height:1.1}),P==="L"||P==="T"||(n===3?P!=="X":A>0&&(A+b)%2)||b===0&&v!==0&&n===0)continue;let S=P==="X"?23:P==="B"?19:16,C=b===0||n===3?0:(a()-.5)*7;for(let L=0;L<4;L++)r("bolt",v+C*L/3,y-S-L*6,{h:1.15})}}if(!u)for(let b=115;b<i.length-80;b+=112){let y=a()>.5?1:-1;for(let _=0;_<5;_++){let w=y*(14+_*.7),A=b+_*5;r("bolt",w,A,{h:1.25+x(w,A)})}}f||r("finish",0,i.length,{}),s.sort((b,y)=>b.s-y.s),s.forEach((b,y)=>b.key=y);let p={...i,...u,index:n,seed:o,half:l,center:c,slope:h,floor:g,bank:x,objects:s};return f&&Object.assign(p,{lap:t,city:f,tail:e,blend:m,length:1/0,centers:f.centers,colors:f.colors,pipes:f.pipes}),p}var us=1.65;function cn(n,t,e=n.x){let i=et(1+(t-n.s)/n.len,0,1),s=et((Math.abs(e-n.x)-n.w*.5)/us,0,1);return n.height*i*(.25+.75*i)*(1-s)}function Ci(n,t){return t<n.s?1.06*et(1+(t-n.s)/3.6,0,1):1.06+(n.curve?Math.sin(et((t-n.s)/n.len,0,1)*Math.PI)*1.24:0)}function Tu(n,t){return n.medals.reduce((e,i)=>e+(t>=i?1:0),0)}var Pn=[{id:"barrel",name:"Barrel roll",duration:.71,points:340,color:"#37e8ff",hint:"Roll a full turn sideways, like a stunt plane."},{id:"kick",name:"Kickflip",duration:.68,points:380,color:"#ffce18",hint:"Kick the board loose and flip it twice under your boots."},{id:"heli",name:"Helicopter",duration:.76,points:410,color:"#65fbd5",hint:"Float above your board while it spins three times."},{id:"orbit",name:"Orbit",duration:1.05,points:560,color:"#ff4f9b",hint:"Send a free-spinning board on a full orbit around you."},{id:"super",name:"Superman",duration:.96,points:500,color:"#ff9633",hint:"Stretch out in flight and tow your board by one hand."},{id:"hand",name:"Handstand",duration:1.06,points:600,color:"#40ecff",hint:"Plant both hands on the board and kick your feet into the sky."},{id:"rocket",name:"Rocket ride",duration:.9,points:470,color:"#ff7c3e",hint:"Stand the board on its tail and launch upright like a rocket."},{id:"vortex",name:"Vortex",duration:1.04,points:660,color:"#d389ff",hint:"Whip around a tilted axis as the board spins the other way."}],In=Object.fromEntries(Pn.map(n=>[n.id,n])),zr=["orbit","kick","barrel","hand","vortex","super","heli","rocket"],Jo=["spin","flip","front","grab","wild",...Pn.map(n=>n.id)],Tc=()=>({count:0,positive:0,t:0,duration:0,angle:0,sign:1});function jo(n,t){return{kind:n,pop:t,t:0,spin:Tc(),flip:Tc(),grip:"",gripTime:0,gripPose:0,grabs:[],hoop:!1,move:"",boosted:!1,kickTime:-5,special:null,specialTime:0,specialLength:0,queue:[],tricks:[],specialPoints:0,combo:0,gripLock:0}}var Eu=n=>["","","Double ","Triple ","Quad ","Quintuple "][n]??n+"\xD7 ";function Ws(n,t=!1){let{spin:e,flip:i}=n,s=i.count+(t&&i.duration?1:0),r=e.count+(t&&e.duration?1:0),o=i.positive+(t&&i.duration&&i.sign>0?1:0),a=e.positive+(t&&e.duration&&e.sign>0?1:0),l=s>o&&o>0,c=r*360;if(s&&r){if(l)return"Rewind cork "+c;let h=o?a?"Cork":"Rodeo":a?"Misty":"McTwist";return Eu(s)+h+" "+c}return s?l?"Rewind flip":Eu(s)+(o?"Backflip":"Frontflip"):r?(a===0?"BS ":a===r?"FS ":"Revert ")+c:""}function Qo(n){let t=n.spin.count,e=n.flip.count,i=+(t>0)+ +(e>0)+ +(n.grabs.length>0)+ +(n.tricks.length>0),r=(n.entry?.points||0)+(n.entry?.count&&i?165:0)+Math.max(0,i-1)*130+Math.max(0,n.grabs.length-1)*100,o=e>n.flip.positive&&n.flip.positive>0;return t*155+e*215+n.specialPoints+n.gripTime*108+(n.grip?90:0)+r+(o?280:0)}function Hr(n,t=!1){let e=n.transfer?.rail&&n.entry?[...n.entry.parts]:[],i=Ws(n,t);return i&&e.push(i),n.transfer&&!n.approach&&e.push(n.transfer.steps===2?"Double transfer":"Transfer"),n.alley&&e.push("Alley-oop"),n.entry&&!n.transfer?.rail&&e.push(...n.entry.parts),e.push(...n.grabs,...n.tricks.map(s=>s.name)),t&&n.special&&e.push(n.special.name),!e.length&&!n.approach&&e.push({canyon:"Canyon jump",stunt:"Kick out",pipe:"Wall air",rail:"Rail pop",bank:"Wall air",mega:"Big air",xl:"Sky high",ramp:"Air",ollie:"Ollie"}[n.kind]||"Air"),e}function Vr(n){let t=[];for(let e=0;e<n.length;){let i=n[e],s=1;for(;e+s<n.length&&n[e+s]===i;)s++;t.push((s===1?"":s+"\xD7 ")+i),e+=s}return t}function Ac(n,t=!1){let e=Vr(Hr(n,t));if(n.entry&&n.transfer?.rail){let a=Ws(n,t)||n.special?.name||n.tricks.at(-1)?.name,l=n.approach?"Hop to "+n.transfer.rail.name:n.entry.rails>1?n.entry.rails+" rails":n.transfer.rail.name;return a?l+" + "+a:l+" transfer"}let i=e.join(" + ");if(i.length<=29||e.length===2)return i;let s=e[e.length-1],r=e[0].length+s.length<=21;return(r?e[0]+" + "+s:e[0])+" + "+(e.length-(r?2:1))+" more"}function Ec(n,t,e,i,s,r,o,a){if(!t.duration&&(a||n.taps[e])){let c=n.taps[e]?.29:t.count?s*.83:.4;r>c+.07&&(t.sign=i,t.t=0,t.duration=Math.min(r-.065,s),n.taps[e]=0,n.emit("trick",e))}if(!t.duration)return;t.t+=o;let l=Math.min(1,t.t/t.duration);if(t.angle=t.sign*(l*.55+Zt(l)*.45)*ai,l>=1){t.count++,t.sign>0&&t.positive++;let c=n.air;e==="spin"&&c?.wall&&t.sign===-c.wall&&!c.alley&&(c.alley=!0,n.emit("alley")),t.t=t.duration=t.angle=0,n.emit("rotation",e)}}function Np(n,t,e,i,s){if(!t.special){let r=t.queue[0];if(r||(r=Pn.find(c=>n.taps[c.id])?.id),!r&&(n.taps.wild||e("wild"))&&(r="wild"),r||(r=Pn.find(c=>e(c.id))?.id),!r)return;let o=r==="wild",a=In[o?zr[n.tour%zr.length]:r],l=n.taps[r]||t.queue.length;if(s<a.duration*(l?.55:.79)+.08)return;t.queue.length&&t.queue.shift(),o&&n.tour++,n.taps[r]=0,t.special=a,t.specialTime=0,t.specialLength=Math.min(s-.07,a.duration),n.emit("special",a)}if(t.specialTime+=i,t.specialTime>=t.specialLength){let r=t.special;t.specialPoints+=r.points*(t.tricks.includes(r)?.45:1),t.tricks.push(r),t.special=null,t.specialTime=0,t.specialLength=0,n.emit("specialDone",r)}}function ta(n,t,e){let i=n.air;i.t+=e,n.stats.airTime+=e;let s=n.remainingAir,r=l=>t[l]&&!n.spent[l],o=n.taps.front>0||!n.taps.flip&&r("front")&&(!r("flip")||i.flip.sign>0);Ec(n,i.spin,"spin",t.left?-1:1,.71,s,e,r("spin")),Ec(n,i.flip,o?"front":"flip",o?-1:1,.78,s,e,r(o?"front":"flip"));let a=s>.115&&(n.taps.grab>0||r("grab"));if(a){let l=t.left?"Tail grab":t.right?"Nose grab":t.down?"Stalefish":t.up?"Melon":"Indy";i.gripLock=Math.max(0,i.gripLock-e),(!i.grip||!i.gripLock&&l!==i.grip)&&(i.grip=l,i.gripLock=.22,i.grabs.includes(l)||(i.grabs.push(l),n.emit("trick","grab"))),i.gripTime+=e}i.gripPose=qt(i.gripPose,a?1:0,16,e),Np(n,i,r,e,s),i.combo=i.spin.count+i.flip.count+i.grabs.length+i.tricks.length+(i.entry?.count||0)+ +!!i.transfer,i.move=Ac(i,!0)}function Au(n){if(!n?.special)return null;let t=et(n.specialTime/n.specialLength,0,1),e=Zt(et(Math.min(t,1-t)*4.35,0,1)),i=ai*(.3*t+.7*Zt(t));return{id:n.special.id,weight:e,theta:i,t}}function Ln(){return{t:0,spin:Tc(),gripPose:0,press:0,pressHold:0,pressDir:0,moves:[],special:null,specialTime:0,specialLength:0,handDone:!1}}function Gr(n,t=!1){let e=[...n.moves],i=n.spin.count+(t&&n.spin.duration?1:0);return i&&e.unshift("Rail "+i*360),t&&n.special&&e.push("Handplant"),e}function qs(n,t,e){let i=n.grind;i.t+=e;let s=l=>t[l]&&!n.spent[l];Ec(n,i.spin,"spin",t.left?-1:1,.56,1/0,e,s("spin")),!i.special&&!i.handDone&&(s("wild")||n.taps.wild||s("hand")||n.taps.hand)&&(i.special=In.hand,i.specialTime=0,i.specialLength=.83,n.taps.wild=n.taps.hand=0,n.emit("special",i.special)),i.special&&(i.specialTime+=e,i.specialTime>=i.specialLength&&(i.moves.push("Handplant"),i.handDone=!0,n.emit("specialDone",i.special),i.special=null)),(n.taps.flip||n.taps.front)&&(i.pressHold=.36,i.pressDir=n.taps.front?-1:1,n.taps.flip=n.taps.front=0),i.pressHold=Math.max(0,i.pressHold-e);let r=s("front")?-1:s("flip")?1:i.pressHold?i.pressDir:0;i.press=qt(i.press,r,14,e);let o=!i.special&&(s("grab")||n.taps.grab>0);i.gripPose=qt(i.gripPose,o?1:0,16,e);let a=l=>{i.moves.includes(l)||(i.moves.push(l),n.emit("trick","grind"))};Math.abs(i.press)>.74&&a(i.press>0?"Tail press":"Nose press"),i.gripPose>.78&&a("Grab slide")}function Xs(n,t){let e=Gr(t),i=t.moves.length+t.spin.count,s=t.moves.length*180+(t.handDone?285:0)+t.spin.count*210;n.entry={parts:e,count:i,points:s},n.entryPress=t.press,t.spin.duration&&(n.spin={...t.spin,count:0,positive:0}),t.special&&(n.special=t.special,n.specialTime=t.specialTime,n.specialLength=t.specialLength)}function Ru(n,t){n.air&&n.land(),n.ramp=null,n.rail=t;let e=n.grind=Ln();e.distance=e.progress=0,e.offset=n.x,e.startSpeed=Math.max(t.loop?36:29,n.speed+3.5),n.vh=n.vx=0,n.h=0,n.s=t.s,n.collected.add(t.key),n.taps.jump=0,n.emit("stunt",t)}function Cu(n,t,e){let i=n.rail,s=n.grind,r=n.course.slope(i.s)-n.course.slope(n.s)-n.h;n.speed=Math.sqrt(Math.max(1,s.startSpeed**2+2*We*(r-.038*s.distance)));let o=Math.min(i.length-s.distance,n.speed*e);s.distance+=o,s.progress=s.distance/i.length,n.score+=o*1.5;let a=Gs(i,s.distance,s.offset);if(n.vx=(a.x-n.x)/e,n.vh=(a.h-n.h)/e,n.s=a.s,n.x=a.x,n.h=a.h,n.turn=qt(n.turn,n.steer*.32,8,e),t.front||n.taps.front?s.outFlip="front":(t.flip||n.taps.flip)&&(s.outFlip="flip"),qs(n,t,e),n.taps.jump){let c=s.progress>=Cn;(!s.pop||c&&!s.sweet)&&n.emit("stuntCharge",{sweet:c}),s.pop=!0,s.sweet=c,n.taps.jump=0}if(s.distance<i.length)return;n.speed=et(n.speed*.89,25,31),n.vx=0,n.stats.jumps++,n.launch("stunt",s.sweet?14.2:s.pop?12.2:10.1,!0,{sweet:s.sweet,stunt:i});let l=n.air;Xs(l,s),l.entry.stunt=i,l.entry.sweet=!!s.sweet,l.entry.parts.unshift(i.name),l.entry.count+=i.turns,l.entry.points+=Math.round(s.distance*5)+(s.sweet?1150:s.pop?380:0),l.combo=l.entry.count,n.taps[s.outFlip||"flip"]=.32}function Pu(n,t,e){n.air&&n.land();let i=1.75*t.height/t.len,s=n.speed/Math.hypot(1,i);n.speed=et(s,24.6,28.3);let r=22+(e?1.65:0)+et((s-25)*.125,0,.65);n.h=Math.max(n.h,t.height),n.launch("canyon",r,e),n.air.gap=t.gap,n.air.rings=0,n.emit("gap",t.gap)}var Pi=40,Fp=33,hn=18,yi=.72,Rc=5,Iu=2.4,kp=[{name:"Sky arch",color:"#02f6ff"},{name:"Riptide",color:"#ff429a"},{name:"Switchback",color:"#ad74ff"},{name:"Double dip",color:"#ff9930"},{name:"Scissors",color:"#fa3d85"},{name:"High wire",color:"#4ad9ff"},{name:"Sidewinder",color:"#994cfd"},{name:"Roller",color:"#ff7951"}];function ea(n,t,e,i){let s=(2+2*Math.abs(e%2)+t*3)%4+(Math.floor(e/2)%2?0:4),r=(n.centers[t]+n.centers[t+1])*.5;return{bridge:!0,dir:i,mid:r,gap:t,slot:e,shape:s,...kp[s],s:e*Pi+4,len:Fp,x:r-i*(zt.gap/2-Iu)}}function _i(n,t){let e=et(t,0,1),i=Math.sin(Math.PI*e),s=2*e-1,r=zt.gap/2-Iu,o=r*(2*Zt(e)-1),a=0;switch(n.shape){case 0:a=1.78*i*i;break;case 1:a=1.26*i*i-4.42*i**8;break;case 2:a=1.18*i*i,o=Math.sign(s)*r*Zt(Math.abs(s))+4.1*Math.sin(4*Math.PI*e)*i*i;break;case 3:a=1.69*i*i-3.66*Math.sin(2*Math.PI*e)**2;break;case 4:o+=8.25*Math.sin(2*Math.PI*e)*i*i,a=.85*i*i+1.6*Math.sin(2*Math.PI*e)**2;break;case 5:a=3.85*i*i;break;case 6:o-=3.55*Math.sin(6*Math.PI*e)*i**4,a=1.33*Math.sin(3*Math.PI*e)**2;break;case 7:a=2.26*Math.sin(3*Math.PI*e)*i*i;break}let l=et((e-.82)/.18,0,1);return{x:n.mid+o*n.dir,h:zt.radius+a+1.39*l*l,s:n.s+n.len*e}}function ia(n,t){let e=_i(n,t-.001),i=_i(n,t+.001),s=i.s-e.s;return{dx:(i.x-e.x)/s,dh:(i.h-e.h)/s}}function Lu(n,t,e){let i=n.remainingAir,s=n.speed,r=(s+hn)*.5,o=r*i,a=Math.round((n.s+o-4)/Pi),l=Math.ceil((n.s+o*.56-4)/Pi),c=ea(n.course,t>0?e:e-1,Math.max(a,l),t),h=c.s-n.s,u=r+Math.max(0,38-Math.max(hn,s))/1.5,f=Math.max(i,h/u);return f>i&&(n.vh=.5*We*f-(n.h-zt.radius)/f),{rail:c,start:n.s,speed:s,duration:f,adjust:h-r*f,elapsed:0}}function na(n,t){let e=n.rail,i=n.grind;if(i.number>=Rc)return null;let s=i.progress>=yi,r=t?-t:s?e.dir:-e.dir,o=e.slot+(s?2:1);return i.next?.dir===r&&i.next.slot===o?i.next:ea(n.course,e.gap,o,r)}function Du(n,t,e){let i=t.s-n.s,s=.5*(n.speed+hn),r=et(i/s,1.29,3.07),o=()=>{let a=Math.min(n.speed,1.19*i/r),l=i-.5*(a+hn)*r;return{rail:t,start:n.s,speed:a,duration:r,adjust:l,elapsed:0,hop:!0}};for(let a=0;a<3;a++){let l=o(),c=r;for(let h=1;h<32;h++){let u=h/32,f=(Nu(l,u)-n.rail.s)/n.rail.len;if(f>=1)break;let x=2*((_i(n.rail,f).h-n.h-(zt.radius-n.h)*u)/(u*(1-u))+1.35)/We;x>c*c&&(c=Math.sqrt(x))}if(c<=r+.001)break;r=Math.min(3.12,c)}return e&&(r+=.21),o()}function Uu(n){let t=n.rail,e=n.grind,i=n.course.slope(t.s)+zt.radius-n.course.slope(n.s)-n.h,s=e.entrySpeed2+2*We*(i-.059*e.distance);return Math.sqrt(Math.max(0,s))*Math.cos(e.pitch)*Math.cos(e.yaw)}function Nu({duration:n,start:t,speed:e,adjust:i},s){return t+n*s*(e+.5*(hn-e)*s)+i*Zt(s)}function Fu(n,t,e){let{duration:i,speed:s,adjust:r}=t;t.elapsed=Math.min(i,t.elapsed+e);let o=t.elapsed/i,a=(hn-s)*o;n.s=Nu(t,o),n.speed=s+a+6*o*(1-o)*r/i}var{radius:un,arc:sa,flat:ku,popLine:Bp,maxAir:Bu}=zt,Cc=Math.PI*.5,Ys=class{constructor(t){this.walls=t.walls,this.centers=t.centers,this.lane=Math.floor(this.centers.length/2),this.visited=new Set([this.lane]),this.transfers=this.doubles=0,this.armed=!1,this.railDistance=this.railPops=this.hops=this.longestLine=0,this.hits=0,this.q=0,this.angle=0,this.direction=0,this.speed=0,this.target=this.energy=4.25,this.pumped=!1,this.pop=0,this.height=this.peak=this.lastPeak=0,this.streak=this.moves=this.points=0,this.pumps=this.perfect=0,this.bestWalls=this.bestMoves=this.bestPoints=this.highest=0,this.done=!1,this.crouch=0,this.lastDirection=0,this.buffered=0}get offset(){return this.centers[this.lane]}get multi(){return this.centers.length>1}hasLane(t=1){let e=this.lane+t*this.direction;return!!this.direction&&e>=0&&e<this.centers.length}get ending(){return this.hits>=this.walls}get sweetSpot(){return this.q*this.direction>=Bp}get endless(){return this.walls===1/0}addEnergy(t){this.target=et(this.target+t*(1-this.target/Bu),2.2,Bu)}steer(t,e){if(!(!e||this.ending)){if(t.rail){t.grind.side=e,t.grind.next=na(t,e);return}if(t.air){this.multi&&e===this.direction&&this.transfer(t);let i=t.air.transfer?this.direction:-this.direction;e===i&&t.remainingAir<.46&&(this.buffered=e);return}this.direction||(this.direction=e),e===this.direction&&!this.pumped&&(this.pumped=!0,this.pumps++,this.addEnergy(3.35),t.emit("pump",{side:e}))}}transferOption(t){let e=t.air;return!this.multi||!e||e.transfer?.rail||t.vh<0||!this.hasLane()?0:e.transfer?e.transfer.steps===1&&this.hasLane(2)&&e.skipReady&&t.remainingAir>=2.2?2:0:t.remainingAir>=.88?1:0}canCatch(t){let e=t.air;return!this.multi||this.ending||!this.hasLane()||t.rail?!1:e?e.transfer?.rail||e.transfer?.steps===2||t.vh<0||t.remainingAir<.88?!1:(t.x-this.offset)*this.direction<zt.rim+2.2:!0}requestRail(t){if(!(!this.multi||this.ending)){if(this.autoRail=!1,t.rail){t.grind.pop=!0,t.grind.hop=!!t.grind.next;return}if(t.air?.approach&&t.remainingAir<.27&&(t.air.hopQueued=!0),!t.air){(!this.direction||this.hasLane())&&(this.armed=!this.armed);return}this.canCatch(t)&&this.transfer(t,!0)}}transfer(t,e=!1){let i=e&&this.hasLane()?1:this.transferOption(t);if(!i)return;let s=this.lane,r=s+i*this.direction,o=this.centers[r]-this.direction*zt.rim,a=Math.abs(o-(this.offset+this.direction*zt.rim));if(t.air.transfer={steps:i,from:s,to:r,target:o,distance:a},e){let l=Lu(t,this.direction,this.lane);t.air.approach=l,t.air.transfer.rail=l.rail,t.emit("railAim",l.rail)}else t.emit("transfer",t.air.transfer)}flyAcross(t,e){let i=t.air.approach?.rail.x??t.air.transfer.target,s=t.remainingAir;if(s<=e||Math.abs(i-t.x)<1e-8){t.x=i,t.vx=0;return}let r=e/s,o=i-t.x,a=t.vx;if(a*s/o>3){let l=a*s/o,c=(1-r)**(l-1);t.x+=o*(1-(1-r)*c),t.vx*=c}else t.x+=o*Zt(r)+a*e*(1-r)**2,t.vx=(1-r)*(6*r*o/s+a*(1-3*r))}popOff(t){let e=this.sweetSpot?2:1;e>this.pop&&(this.addEnergy((e===2?3.6:1.45)-(this.pop?1.45:0)),this.pop=e,e===2&&this.perfect++,t.emit("pipePop",{perfect:e===2})),t.taps.jump=0}onSnow(t,e,i,s){let r=+!!e.right-+!!e.left;this.steer(t,this.buffered||r),this.buffered=0;let o=this.multi&&(this.armed||e.grind||this.autoRail&&!r);if(!this.direction&&t.time>=(o?.21:.88)&&(this.direction=1),o&&this.hasLane()&&!this.pumped&&this.steer(t,this.direction),t.taps.jump&&!this.ending&&this.popOff(t),!this.direction)return;let a=this.direction;this.target=Math.max(2.2,this.target-t.brake*i*5),this.energy=qt(this.energy,this.target,this.q*a<0?3.3:10,i);let l=Math.max(0,un+this.energy-t.h),c=Math.sqrt(2*s*l),h=Ri(this.q+a*c*i*.5),u=Math.sqrt(2*s*Math.max(0,un+this.energy-h.h));this.speed=this.hits||this.q*a>ku?u:qt(this.speed,u,4.2,i);let f=this.ending&&t.flow;f&&(this.speed*=Math.sqrt(et(-this.q*a/ku,0,1))),this.q=et(this.q+a*this.speed*i,-sa,sa),f&&this.q*a>=-.01?(this.q=this.speed=0,this.done=!0):!f&&this.ending&&this.q*a>=-1&&(this.q=-a,this.done=!0);let{x:d,h:m,angle:x}=Ri(this.q);this.angle=x,t.x=this.offset+d,t.h=m,t.vx=a*this.speed*Math.cos(x),t.vh=a*this.speed*Math.sin(x),t.turn=qt(t.turn,a*et(this.speed/34,.53,.95),9,i);let g=this.pop?.55:this.pumped?.34:.12;this.crouch=qt(this.crouch,g*(1-.55*Math.abs(x)/Cc),12,i),!(this.q*a<sa||this.ending)&&(this.energy=this.target,t.vx=0,this.peak=this.height=0,t.h=un,t.launch("pipe",Math.sqrt(2*s*this.energy),!!this.pop),t.air.wall=a,t.air.perfect=this.pop===2,t.air.pumped=this.pumped,o&&this.hasLane()?this.transfer(t,!0):this.multi&&r===a&&this.transfer(t),this.autoRail=!1,this.armed=!1)}catchRail(t){let e=t.air,i=e.approach.rail,s=t.grind=Ln();s.incoming=e,s.number=(e.entry?.rails||0)+1,s.progress=s.distance=0;let r=t.gradeAt(i.s);s.yaw=0,s.pitch=Math.atan(r),s.entrySpeed2=hn**2*(1+r*r),this.angle=0,t.rail=i,s.next=na(t,0),e.hopQueued&&s.next&&(s.pop=s.hop=!0),t.air=null,t.s=i.s,t.x=i.x,t.speed=hn,t.vx=t.vh=0,t.squat=.42,t.emit("rail",i)}onRail(t,e,i){let s=t.rail,r=t.grind,o=r.progress=et((t.s-s.s)/s.len,0,1),a=_i(s,o),l=ia(s,o),c=a.s-(r.s??s.s),h=t.course.slope(a.s+1)-t.course.slope(a.s);r.distance+=Math.hypot(a.x-t.x,a.h-t.h+c*h,c),r.s=a.s,t.x=a.x,t.h=a.h,r.yaw=-Math.atan(l.dx),r.pitch=Math.atan((l.dh+h)*Math.cos(r.yaw)),t.speed=Uu(t),t.vx=l.dx*t.speed,t.vh=l.dh*t.speed,this.height=Math.max(0,t.h-un),this.crouch=qt(this.crouch,o>=yi?.4:.12,12,i),t.turn=qt(t.turn,et(l.dx*1.3,-.8,.8),9,i);let u=+!!e.right-+!!e.left;u&&(r.side=u),r.next=na(t,r.side),e.front||t.taps.front?r.outFlip="front":(e.flip||t.taps.flip)&&(r.outFlip="flip"),qs(t,e,i),t.taps.jump&&(r.pop=!0,r.next&&(r.hopOnJump??e.grind)&&(r.hop=!0),t.taps.jump=0),(o>=1||r.pop&&o>=.15)&&this.kickOut(t)}kickOut(t){let e=t.grind,i=e.incoming,s=!!e.pop&&e.progress>=yi,r=e.hop?Du(t,e.next,i.charged):null,o=r?.duration?.5*We*r.duration+(un-t.h)/r.duration:10.6+(e.pop?1.35:0)+(s?2.4:0)+(i.charged?1.85:0)+et(t.vh*.18,-.85,1.65);t.launch("pipe",o,!0,{sweet:s,rail:i.transfer.rail,hop:!!r});let a=t.air;a.transfer=r?{...i.transfer,rail:r.rail}:i.transfer,r&&(a.approach=r),a.railYaw=e.yaw,a.wall=i.wall,a.pumped=i.pumped,a.perfect=i.perfect,a.queue=i.queue,Xs(a,e);let l=a.entry,c=i.entry;l.rails=e.number,l.airTime=i.t+(c?.airTime||0),l.railTime=e.t+(c?.railTime||0),l.distance=e.distance+(c?.distance||0),l.railMoves=l.count+1+(c?.railMoves||0),l.sweet=s,l.gold=(c?.gold||0)+Number(s),l.parts=[...Hr(i),i.transfer.rail.name,...l.parts],l.count+=i.combo,l.points+=Qo(i)+i.t*62+410+e.distance*24+(s?620:0)+(e.number-1)*375,a.combo=l.count+1,t.countTricks(i),t.taps[e.outFlip||"flip"]=.32}inAir(t,e,i,s){let r=t.air,o=this.direction;r.transfer&&this.flyAcross(t,i),t.h+=t.vh*i-s*i*i*.5,t.vh-=s*i,this.height=Math.max(0,t.h-un),this.peak=Math.max(this.peak,this.height),this.highest=Math.max(this.highest,this.peak),this.crouch=qt(this.crouch,0,12,i);let a=t.remainingAir;r.transfer?.steps===1&&r.t>.08&&a>=2.65&&(r.skipReady=!0);let l=r.approach?0:r.transfer?-o:o,c=Zt(et(Math.min(r.t,a)/.36,0,1)),h=r.entry?0:o;this.angle=(r.t<a?h:l)*Cc*(1-c),r.recoveryAngle&&(this.angle+=r.recoveryAngle*(1-Zt(et((r.t-r.kickTime)/.36,0,1))));let u=r.transfer?.58+Math.min(.36,Math.abs(t.vx)/80):.75*et(t.vh/7,-1,1);if(t.turn=qt(t.turn,o*u,11,i),ta(t,e,i),t.vh>0||t.h>un)return;let f=Math.sqrt(Math.max(0,t.vh*t.vh+2*s*(t.h-un)));if(t.h=un,r.approach){this.catchRail(t);return}r.transfer&&(this.lane=r.transfer.to,this.q=l*sa,t.x=r.transfer.target,t.vx=0),this.angle=l*Cc,this.height=0,this.lastPeak=this.peak,this.hits++,t.land(),this.direction=-l,this.pumped=!1,this.pop=0,this.speed=f,this.energy=f*f/(2*s),t.vh=-f}link(t,e,i,s){e.combo?(this.streak=this.lastDirection===-e.wall?this.streak+1:1,this.moves+=e.combo,this.bestMoves=Math.max(this.bestMoves,this.moves),this.bestWalls=Math.max(this.bestWalls,this.streak)):(this.streak=this.moves=this.points=0,t.chain=t.combo=0),this.lastDirection=e.transfer?-e.wall:e.wall;let r=0,o=!1;if(e.entry&&(this.railDistance+=e.entry.distance,this.railPops+=e.entry.gold,this.hops+=e.entry.rails-1,this.longestLine=Math.max(this.longestLine,e.entry.rails),t.stats.rails+=e.entry.rails),e.transfer){this.transfers++;let l=e.transfer.steps===2;l&&this.doubles++;let c=!this.visited.has(this.lane);this.visited.add(this.lane),o=c&&this.visited.size===this.centers.length,r=(l?2100:660)+(c?500:0)+(o?4500:0)}this.addEnergy(.55+(e.transfer?1.1:0)+(e.combo?1.45:0)+(i&&s?.85:0)+(e.boosted?.9:0));let a=Math.round(this.peak*10)/10;return{count:this.streak,moves:this.moves,above:a,transfer:e.transfer,complete:o,rail:e.entry,perfect:e.perfect,pumped:e.pumped,side:e.wall,scale:1+(e.pumped?.14:0)+(e.perfect?.16:0),bonus:Math.round(r+a*12+(e.perfect?340:e.pop?90:0)+(e.pumped?140:0)+(e.alley?330:0))}}step(t,e,i){this.done||(t.rail?this.onRail(t,e,i):t.air?this.inAir(t,e,i,We):this.onSnow(t,e,i,We))}};function Ou(){return{distance:0,moves:0,best:0,walls:0,transfers:0,hops:0,rails:0,armed:!1,next:null}}function zu(n,t){let e=n.flow;t.combo?(e.moves+=t.combo,e.best=Math.max(e.best,e.moves)):e.moves=n.chain=n.combo=0,n.pipe&&(e.walls++,t.transfer&&e.transfers++,t.entry&&(e.rails+=t.entry.rails,e.hops+=t.entry.rails-1))}function Op(n,t){let e=n.course,i=n.pipe=new Ys(e.city),s=Math.max(0,Math.abs(n.x)-zt.flat);i.q=s?Math.sign(n.x)*(zt.flat+zt.radius*Math.asin(s/zt.radius)):n.x,i.angle=Math.sign(n.x)*Math.asin(s/zt.radius);let r=+!!t.right-+!!t.left;i.direction=r||(Math.abs(n.x)>4?-Math.sign(n.x):e.lap%2?1:-1),i.speed=Math.max(0,i.direction*n.vx),i.target=i.energy=et(8+n.speed*.22+(n.rush?2:0),11,19),i.autoRail=!0,i.armed=n.flow.armed,n.flow.armed=!1,n.bankLock=0}function Hu(n){let{course:t,pipe:e,air:i,flow:s}=n,r=i?.transfer?.to??e.lane,o=i?n.remainingAir:0,a=t.city.speed+n.tuck*2.5-n.brake*4+(n.rush?2:0),l=n.s+a*o+(n.speed-a)*(1-Math.exp(-.24*o))/.24,c=s.next?.tail.s-l;if(s.next&&r===s.next.tail.lane&&c>=28&&c<=86)return;let h=Math.ceil((l+38)/Pi)*Pi,u={city:t.city,s:h,x:e.centers[r],lane:r};s.next=Zo(t.index,{lap:t.lap+1,tail:u})}function zp(n){Hu(n);let t=n.pipe,e=n.flow.next.tail,{x:i,s}=e;n.course=n.flow.next,n.flow.next=null,n.x-=i,n.s-=s,t.centers=t.centers.map(r=>r-i),n.first=0,n.collected=new Set,n.emit("rebase",e)}function Vu(n,t,e){let i=n.pipe;if(!i){n.s>=n.course.pipeStart&&!n.air&&!n.rail&&Op(n,t);return}if(!i.ending){i.hits===i.walls-1&&(n.air&&!n.air.approach?Hu(n):n.flow.next=null);return}n.s>=n.course.pipeStart&&zp(n),i.done&&(n.turn=qt(n.turn,0,9,e),i.crouch=qt(i.crouch,0,9,e),n.s>=0&&(n.pipe=null,n.emit("lap",n.course.lap)))}var Gu=5.8,Pc=6,Wu=8,Ii=1/120,$s=class{constructor(t,e=()=>{}){this.course=t,this.pipe=t.pipe?new Ys(t):null,this.flow=t.city?Ou():null,this.emit=e,this.time=0,this.x=this.s=this.h=this.vx=this.vh=0,this.speed=this.boardSpeed=11,this.steer=this.tuck=this.brake=this.turn=this.pump=0,this.tour=0,this.squat=0,this.rebound=0,this.air=this.grind=this.rail=this.ramp=null,this.crash=this.shield=this.impact=this.boost=0,this.energy=this.rush=this.combo=this.chain=this.score=0,this.stats={best:0,jumps:0,tricks:0,spins:0,flips:0,grabs:0,airTime:0,rails:0,railTricks:0,rings:0,bolts:0,crashes:0,specials:0,rushes:0,bestName:"",bestMove:0,bestList:[],combo:0,boosts:0,topSpeed:0},this.parkStats=t.megaPark?{loops:0,spirals:0,gold:0,gaps:0,perfect:0}:null,this.finished=!1,this.tail=0,this.taps=Object.fromEntries(["jump",...Jo].map(i=>[i,0])),this.collected=new Set,this.first=0,this.bankLock=0,this.bank={pool:0,links:0,queued:!1,best:0,total:0,count:0},this.lastName="",this.stale=0,this.spent=Object.fromEntries(Jo.map(i=>[i,!1])),this.lastBolt=-50,this.boltStreak=0}get endless(){return!!this.flow||!!this.pipe?.endless}get bankMultiplier(){return Math.min(Wu,this.bank.links)}get atStake(){return this.bank.pool*this.bankMultiplier}settleBank(t="manual"){let e=this.bank,i=this.atStake,s=e.links;e.pool=e.links=0,e.queued=!1,i&&(t==="miss"?this.emit("bankLost",{pts:i,links:s}):(this.score+=i,e.total+=i,e.best=Math.max(e.best,i),e.count++,this.emit("banked",{pts:i,links:s,reason:t})))}press(t,e){if(!this.finished){if(t==="bank"){this.air||this.rail?this.bank.queued=!this.bank.queued:this.settleBank();return}if(t==="grind"){this.pipe?.multi?this.pipe.requestRail(this):this.flow&&(this.flow.armed=!this.flow.armed);return}if(t==="jump"&&this.rail?.bridge&&(this.grind.hopOnJump=e&&!!e.grind),t==="jump"&&this.air?.approach){this.air.charged||this.emit("railCharge"),this.air.charged=!0;return}if(this.pipe&&(t==="left"||t==="right")&&this.pipe.steer(this,t==="left"?-1:1),t in this.spent&&(this.spent[t]=!1),!(t==="jump"&&this.air&&(this.air.boosted||this.remainingAir<.065))){if(this.air&&(In[t]||t==="wild"))this.air.queue.length<4&&this.air.queue.push(t);else if(t in this.taps){let i=this.air&&["front","flip","spin"].includes(t),s=this.pipe&&!this.air&&!this.rail&&this.pipe.sweetSpot;this.taps[t]=t==="jump"?.16:s?1.45:i?.83:.37}}}}gradeAt(t){let e=this.course;return .5*(e.slope(t+1)-e.slope(t-1))}get velocity(){return Math.round(this.boardSpeed*3.6)}get timer(){return this.chain/Gu}get multiplier(){return Math.max(1,this.combo)*(this.rush?2:1)}get remainingAir(){let t=this.pipe?zt.radius:this.course.bank(this.x,this.s),e=this.pipe?this.h-t:Math.max(0,this.h-t);return(this.vh+Math.sqrt(Math.max(0,this.vh*this.vh+2*We*e)))/We}gain(t){this.rush>0||this.finished||(this.energy=Math.min(1,this.energy+t),this.energy>=1&&(this.rush=Pc,this.stats.rushes++,this.energy=0,this.emit("rush")))}award(t,e,i={}){i.plain||(this.combo=Math.min(this.pipe||this.flow?10:5,this.combo+1),this.chain=Gu),this.stats.best=Math.max(this.stats.best,this.combo);let s=Math.round(e*this.multiplier);if(this.score+=s,i.wall&&i.moves&&(this.pipe.points+=s,this.pipe.bestPoints=Math.max(this.pipe.bestPoints,this.pipe.points)),s>this.stats.bestMove&&(this.stats.bestMove=s,this.stats.bestName=t,this.stats.bestList=i.parts||[t]),this.emit("score",{name:t,pts:s,multiplier:this.multiplier,...i}),i.wall&&i.moves){let r=i.wall.count;(r===3||r%5===0||r===this.pipe.walls)&&this.emit("linked",i.wall)}}launch(t,e,i=!1,s=null){this.rail=this.grind=this.ramp=null,this.air=jo(t,i),this.pipe||(this.air.s=this.s,this.air.gradeSpeed=this.speed*this.gradeAt(this.s)),this.air.velocity=e,this.vh=e,this.taps.jump=0,this.impact=0,s?this.emit("railPop",s):(this.stats.jumps++,this.emit("jump",{kind:t,pop:i}))}airBoost(){let t=this.air;if(!t||t.approach||t.boosted||t.t<.1||this.remainingAir<.065)return;t.boosted=!0,t.kickTime=t.t,this.pipe&&this.vh<0&&(t.recoveryAngle=this.pipe.angle),this.taps.jump=0;let e=this.pipe?zt.radius+zt.boostedMax:t.gap?47:t.kind==="xl"?21:14.8,i=Math.sqrt(Math.max(0,2*We*(e-this.h)));this.vh=Math.max(this.vh,Math.min(i,Math.max(7.35,this.vh+4.25))),this.stats.boosts++,this.emit("airBoost")}countTricks(t){this.stats.spins+=t.spin.count,this.stats.flips+=t.flip.count,this.stats.grabs+=t.grabs.length,this.stats.specials+=t.tricks.length}land(){let t=this.air,e=t.spin.count,i=t.flip.count,s=t.combo;if(this.flow&&!s&&!t.pop&&t.t<.48&&!this.pipe&&!t.gap){this.air=null,this.vh=0;return}let r=Hr(t),o=r.join(" + "),a=Ac(t);this.countTricks(t),this.stats.railTricks+=t.entry?.railMoves??t.entry?.count??0,this.stats.tricks+=s,this.stats.combo=Math.max(this.stats.combo,s);let l=Math.abs(this.vx)<4.5&&!t.flip.duration&&!t.spin.duration&&!t.special,c=s>0&&o!==this.lastName;t.entry?.stunt&&(this.stats.rails++,this.parkStats[t.entry.stunt.loop?"loops":"spirals"]++,t.entry.sweet&&this.parkStats.gold++),t.gap&&(this.parkStats.gaps++,t.rings===3&&this.parkStats.perfect++);let h=this.pipe?.link(this,t,l,c);if(this.flow&&zu(this,t),!h&&!this.parkStats&&(e&&(this.spent.spin=!0),i&&(this.spent.flip=this.spent.front=!0),t.grip&&(this.spent.grab=!0),t.tricks.length)){this.spent.wild=!0;for(let x of t.tricks)this.spent[x.id]=!0}this.stale=s&&!c?Math.min(3,this.stale+1):0;let u=h?h.scale:t.kind==="ollie"?.36:t.kind==="bank"?.78:1,f=t.gap?t.rings*350+(t.rings===3?1250:0):t.hoop?350:0,d=Math.round(u*(t.t*62+(h?h.bonus:t.pop?140:0)+f+Qo(t))*(c?1.28:1-this.stale*.17)*(l?1.13:1)),m=h?0:Math.max(0,-this.vh);this.rebound=h?.18:et(m*.096,.12,1.24),!h&&!l&&(this.speed*=1-et(m*.006,.018,.12)),this.vx*=l?.82:.66,l&&s>0&&(this.pump=Math.min(3.1,1.2+s*.31)),this.impact=h?.21:et(m*.083,.18,1),this.vh=0,this.air=null,this.emit("land",{clean:l,big:t.t>1.4}),(h||s||t.pop||t.kind==="ramp"||t.kind==="mega"||t.kind==="xl"||t.hoop)&&(this.award(a,d,{parts:r,moves:s,style:c,clean:l,wall:h,plain:!s&&(!!this.flow||!!h||!t.hoop&&!t.pop),ring:t.hoop,gap:t.gap,rings:t.rings,stunt:t.entry?.stunt,gold:t.entry?.sweet,time:t.t+(t.entry?.airTime||0),pop:t.pop}),this.gain(u*(.035+Math.min(4,s)*.043+(c?.04:0)+(t.hoop?.05:0))),this.lastName=o),s>0?(this.bank.pool+=Math.round(d/Wu),this.bank.links++,this.bank.queued&&this.settleBank("landing")):this.settleBank("miss")}exitRail(t){let e=this.rail,i=this.grind;this.award(e.curve?"Rainbow slide":"Boardslide",155+24*(this.s-e.s)),this.gain(.2),this.stats.rails++;let s=(Ci(e,this.s+.15)-Ci(e,this.s-.15))/.3,r=t?et(this.speed*s*.42,-1.2,1.45):0;this.launch("rail",(t?7.9:4.5)+r,t),Xs(this.air,i)}slam(t){this.settleBank("miss"),this.flow&&(this.flow.moves=0),this.crash=.72,this.shield=2,this.grind=this.rail=this.ramp=this.air=null,this.speed=6,this.vh=0,this.vx=(this.x>t.x?1:-1)*5,this.combo=this.chain=this.boost=0,this.energy*=.6,this.stats.crashes++,this.emit("crash")}pickup(t){this.collected.add(t.key),t.type==="bolt"?(this.boltStreak=this.time-this.lastBolt<.62?this.boltStreak+1:0,this.lastBolt=this.time,this.stats.bolts++,this.score+=65*this.multiplier,this.emit("bolt",{seq:this.boltStreak%6,object:t,pts:65*this.multiplier}),this.gain(.047)):t.type==="hoop"?(this.air&&(this.air.hoop=!0,this.air.gap&&this.air.rings++),this.stats.rings++,this.emit("hoop",{object:t}),this.gain(.1)):t.type==="boost"&&(this.boost=2.8,this.score+=120*this.multiplier,this.emit("boost"),this.gain(.13))}step(t,e={}){if(this.finished){if(this.tail>2)return;this.tail+=t,this.s+=this.speed*t,this.speed=qt(this.speed,0,1.7,t),this.vx=qt(this.vx,0,7,t),this.pipe&&(this.pipe.speed=Math.abs(this.vx),this.turn=qt(this.turn,0,7,t),this.pipe.angle=qt(this.pipe.angle,0,7,t),this.pipe.crouch=qt(this.pipe.crouch,0,7,t),this.x+=this.vx*t),this.h=qt(this.h,this.course.bank(this.x,this.s),7,t),this.brake=qt(this.brake,1,7,t);return}let i=this.course;this.time+=t;for(let f of Jo)e[f]||(this.spent[f]=!1);this.air&&this.taps.jump&&this.airBoost(),this.pump*=Math.exp(-t*1.42),this.rebound-=(this.squat*12+this.rebound*8)*t,this.squat+=this.rebound*t*11;let s=(this.pipe||this.parkStats)&&(this.air||this.rail)&&this.rush>0;this.rush=Math.max(s?.01:0,this.rush-t);for(let f of["boost","impact","bankLock","crash","shield"])this[f]=Math.max(0,this[f]-t);!this.flow&&!this.pipe&&!this.air&&!this.rail&&(this.chain=Math.max(0,this.chain-t),this.chain||(this.combo=0,this.bank.links&&this.settleBank("coast")));let r=this.crash?0:+!!e.right-+!!e.left,o=this.bankLock>0?-Math.sign(this.x)*.78:r;this.steer=qt(this.steer,o,16,t),this.tuck=qt(this.tuck,e.up&&!this.crash?1:0,10,t),this.brake=qt(this.brake,e.down&&!this.crash?1:0,10,t),this.advanceSpeed(e,t);let a=this.flow?Or(this):0,l=this.s,c=i.center(this.s)+this.x,h=i.slope(this.s)+this.h;this.rail?.stunt?Cu(this,e,t):(this.air?.approach?Fu(this,this.air.approach,t):this.rail?.bridge?this.s=Math.min(this.rail.s+this.rail.len,this.s+this.speed*t):this.s+=this.speed*t,this.score+=(this.s-l)*1.5,this.pipe?this.pipe.step(this,e,t):this.park(e,t,l,o,r));let u=Math.hypot(i.center(this.s)+this.x-c,i.slope(this.s)+this.h-h,this.s-l);this.boardSpeed=qt(this.boardSpeed,u/t,16,t),this.stats.topSpeed=Math.max(this.velocity,this.stats.topSpeed);for(let f in this.taps)this.taps[f]=Math.max(0,this.taps[f]-t);this.flow?(this.flow.distance+=Or(this)-a,Vu(this,e,t)):(this.pipe?this.pipe.done:this.s>=i.length)&&(this.air&&this.land(),this.settleBank("finish"),this.finished=!0,this.score=Math.round(this.score),this.emit("finish"))}advanceSpeed(t,e){if(this.rail?.bridge||this.rail?.stunt||this.air?.approach)return;let i=this.course;if(this.pipe&&!(this.flow&&this.pipe.ending)){let s=(i.city?.speed??i.speed)+this.tuck*2.5-this.brake*4+(this.rush?2:0);this.speed=qt(this.speed,s,this.air?.24:1.3,e)}else if(this.air)this.speed/=1+e*46e-5*this.speed;else{let s=-this.gradeAt(this.s),r=this.turn*this.turn*(1.5+this.speed*.05),o=i.speed+this.tuck*4-this.brake*10+(this.rush?6:this.boost?5:0)+(s-.218)*21+this.pump-r,a=this.rush||this.boost||t.down?3.3:1.18;this.speed+=et(((this.crash?7:o)-this.speed)*a,-18,12)*e}}park(t,e,i,s,r){let o=this.course;if(this.rail)this.x=qt(this.x,this.rail.x,23,e),this.vx=0,this.h=Math.min(this.h+17*e,Ci(this.rail,this.s)),qs(this,t,e),(this.taps.jump||this.s>this.rail.s+this.rail.len)&&this.exitRail(!!this.taps.jump);else{if(this.air){let u=s?1.46:.32;this.vx=qt(this.vx,s*8.3,u,e)}else{let u=et(this.speed*.58,7.5,13.4)*(1-.24*this.brake),f=o.megaPark&&!s&&Math.abs(this.x)<7&&o.tracks.some(g=>g.s>=i&&g.s-this.s<23),d=f?et(-this.x*6.5,-u,u):s*u,m=f?12:r?8.8:7.6,x=et((d-this.vx)*m,-46,46);this.vx+=x*e}this.x=et(this.x+this.vx*e,-o.half,o.half)}let a=et(this.vx/13,-1,1);this.turn=qt(this.turn,this.air?a:a*.68+this.steer*.32,10,e);let l=o.objects;for(;l[this.first]?.s<this.s-32;)this.first++;let c=null,h=o.bank(this.x,this.s);for(let u=this.first;u<l.length;u++){let f=l[u],d=f.s-this.s,m=Math.abs(f.x-this.x);if(d>(o.megaPark?34:25))break;if(!(this.collected.has(f.key)||this.crash))if(f.type==="stunt"&&!this.rail&&d<=19&&i<=f.s){if(d<=0&&Math.abs(this.x)<4.5&&this.h<=.25){Ru(this,f);return}}else if(f.gap&&f.type==="ramp"&&d<=0&&i<=f.s)Pu(this,f,this.ramp?.pop||this.taps.jump>0),c=null;else if(f.type==="ramp"&&!this.rail&&m<=f.w/2+us&&d<=f.len&&i<=f.s){c=f;let x=cn(f,this.s,this.x);if(d<=0&&x>(o.city?h+.2:.2)&&(!this.air||this.h<=x+.16)){this.air&&this.land(),this.h=x;let g=this.ramp?.pop||this.taps.jump>0,p=1.75*x/f.len,b=(f.xl?3.4:f.mega?1.28:1.06)+(g?1.38:0);this.speed/=Math.hypot(1,p);let y=this.speed*p+b;this.launch(f.xl?"xl":f.mega?"mega":"ramp",y,g),c=null}else d>0&&(h=Math.max(h,x))}else f.type==="rail"&&!this.rail&&m<1.5&&d<3.6&&d>-f.len+2&&(d>-.68||this.air&&this.h>=Ci(f,this.s)-.23)&&this.h<=Ci(f,this.s)+.18&&this.vh<=0?(this.air&&this.land(),this.rail=f,this.grind=Ln(),this.ramp=null,this.h=Math.min(this.h+17*e,Ci(f,this.s)),this.collected.add(f.key),this.emit("rail")):f.type==="bolt"&&m<1.52&&Math.abs(d)<1.05&&Math.abs(this.h+.95-f.h)<1.85?this.pickup(f):f.type==="hoop"&&this.air&&Math.abs(d)<.72&&Math.hypot(m,this.h+.9-f.h)<f.radius+.55?this.pickup(f):f.type==="boost"&&d<=0&&d>-f.len&&m<=f.w/2&&this.h<.5?this.pickup(f):(f.type==="pine"||f.type==="log")&&!this.shield&&!this.rush&&Math.abs(d)<1&&m<f.radius&&this.h<f.height&&(this.slam(f),this.collected.add(f.key))}if(this.air){let u=this.air;if(u.s!==this.s){let f=this.vh+u.gradeSpeed;this.h+=f*e-.5*We*e*e+o.slope(u.s)-o.slope(this.s),u.s=this.s,u.gradeSpeed=this.speed*this.gradeAt(this.s),this.vh=f-We*e-u.gradeSpeed}ta(this,t,e),this.h<=h&&(this.land(),this.h=h)}if(!this.air&&!this.rail){if(o.city&&this.s>=o.pipeStart){this.h=h,this.ramp=null;return}this.h>h+.28&&!this.crash?this.launch("bank",3.7):(this.h=this.crash?Math.max(h,this.h-12*e):h,c&&!this.crash?(this.ramp?.id!==c.key&&(this.ramp={id:c.key,pop:!1}),this.taps.jump&&(this.ramp.pop=!0),this.taps.jump=0):(this.ramp=null,Math.abs(this.x)>=o.half-.05&&!this.crash?(this.vx=-Math.sign(this.x)*10.8,this.bankLock=.77,this.launch("bank",7.45)):this.taps.jump&&!this.crash&&this.launch("ollie",6.1)))}}};var df=0,ch=1,pf=2;var hh=1,mf=2,tn=3,_n=0,li=1,fe=2,Mn=0,xs=1,ws=2,uh=3,fh=4,gf=5,Hn=100,xf=101,_f=102,yf=103,vf=104,bf=200,Mf=201,Sf=202,wf=203,Ea=204,Aa=205,Tf=206,Ef=207,Af=208,Rf=209,Cf=210,Pf=211,If=212,Lf=213,Df=214,Za=0,Ja=1,ja=2,_s=3,Qa=4,tl=5,el=6,il=7,nl=0,Uf=1,Nf=2,Sn=0,Ff=1,kf=2,Bf=3,Of=4,zf=5,Hf=6,Vf=7;var dh=300,Ts=301,Es=302,sl=303,rl=304,_o=306,Vn=1e3,zn=1001,Ra=1002,pi=1003,Gf=1004;var yo=1005;var Wi=1006,ol=1007;var Zn=1008;var Yi=1009,ph=1010,mh=1011,gr=1012,al=1013,Jn=1014,$i=1015,xr=1016,ll=1017,cl=1018,_r=1020,gh=35902,xh=35899,_h=1021,yh=1022,Ui=1023,hr=1026,yr=1027,hl=1028,ul=1029,vh=1030,fl=1031;var dl=1033,vo=33776,bo=33777,Mo=33778,So=33779,pl=35840,ml=35841,gl=35842,xl=35843,_l=36196,yl=37492,vl=37496,bl=37808,Ml=37809,Sl=37810,wl=37811,Tl=37812,El=37813,Al=37814,Rl=37815,Cl=37816,Pl=37817,Il=37818,Ll=37819,Dl=37820,Ul=37821,Nl=36492,Fl=36494,kl=36495,Bl=36283,Ol=36284,zl=36285,Hl=36286;var Jr=2300,Ca=2301,wa=2302,eh=2400,ih=2401,nh=2402;var Wf=3200,qf=3201;var bh=0,Xf=1,wn="",Be="srgb",ys="srgb-linear",jr="linear",ue="srgb";var gs=7680;var sh=519,Yf=512,$f=513,Kf=514,Mh=515,Zf=516,Jf=517,jf=518,Qf=519,rh=35044,Vl=35048;var Sh="300 es",Gi=2e3,Qr=2001;var yn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ic=Math.PI/180,Pa=180/Math.PI;function wo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]).toLowerCase()}function Qt(n,t,e){return Math.max(t,Math.min(e,n))}function Hp(n,t){return(n%t+t)%t}function Lc(n,t,e){return(1-e)*n+e*t}function Wr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function di(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),A=Math.atan2(w,p*b);g=Math.sin(g*A)/w,a=Math.sin(a*A)/w}let _=a*b;if(l=l*g+f*_,c=c*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Dc.copy(this).projectOnVector(t),this.sub(Dc)}reflect(t){return this.sub(Dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dc=new k,qu=new vn,Vt=class n{constructor(t,e,i,s,r,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],b=s[1],y=s[4],_=s[7],w=s[2],A=s[5],T=s[8];return r[0]=o*x+a*b+l*w,r[3]=o*g+a*y+l*A,r[6]=o*p+a*_+l*T,r[1]=c*x+h*b+u*w,r[4]=c*g+h*y+u*A,r[7]=c*p+h*_+u*T,r[2]=f*x+d*b+m*w,r[5]=f*g+d*y+m*A,r[8]=f*p+d*_+m*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Uc.makeScale(t,e)),this}rotate(t){return this.premultiply(Uc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Uc=new Vt;function wh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function td(){let n=ur("canvas");return n.style.display="block",n}var Xu={};function fr(n){n in Xu||(Xu[n]=!0,console.warn(n))}function ed(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Yu=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$u=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){let n={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ue&&(s.r=xn(s.r),s.g=xn(s.g),s.b=xn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wn?jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ys]:{primaries:t,whitePoint:i,transfer:jr,toXYZ:Yu,fromXYZ:$u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:i,transfer:ue,toXYZ:Yu,fromXYZ:$u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),n}var ie=Vp();function xn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function cr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ks,Ia=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ks===void 0&&(Ks=ur("canvas")),Ks.width=t.width,Ks.height=t.height;let s=Ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ur("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xn(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xn(e[i]/255)*255):e[i]=xn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gp=0,dr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=wo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nc(s[o].image)):r.push(Nc(s[o]))}else r=Nc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Nc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ia.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wp=0,Fc=new k,Le=class n extends yn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=zn,s=zn,r=Wi,o=Zn,a=Ui,l=Yi,c=n.DEFAULT_ANISOTROPY,h=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=wo(),this.name="",this.source=new dr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vn:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case Ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vn:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case Ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=dh;Le.DEFAULT_ANISOTROPY=1;var Re=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,w=(p+1)/2,A=(h+f)/4,T=(u+x)/4,P=(m+g)/4;return y>_&&y>w?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=A/i,r=T/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=P/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=T/r,s=P/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},La=class extends yn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Le(s);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Wi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new dr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qi=class extends La{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},to=class extends Le{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pi,this.minFilter=pi,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends Le{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pi,this.minFilter=pi,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,zi):zi.fromBufferAttribute(r,o),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ra.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ra.copy(i.boundingBox)),ra.applyMatrix4(t.matrixWorld),this.union(ra)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qr),oa.subVectors(this.max,qr),Zs.subVectors(t.a,qr),Js.subVectors(t.b,qr),js.subVectors(t.c,qr),Dn.subVectors(Js,Zs),Un.subVectors(js,Js),fs.subVectors(Zs,js);let e=[0,-Dn.z,Dn.y,0,-Un.z,Un.y,0,-fs.z,fs.y,Dn.z,0,-Dn.x,Un.z,0,-Un.x,fs.z,0,-fs.x,-Dn.y,Dn.x,0,-Un.y,Un.x,0,-fs.y,fs.x,0];return!kc(e,Zs,Js,js,oa)||(e=[1,0,0,0,1,0,0,0,1],!kc(e,Zs,Js,js,oa))?!1:(aa.crossVectors(Dn,Un),e=[aa.x,aa.y,aa.z],kc(e,Zs,Js,js,oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fn=[new k,new k,new k,new k,new k,new k,new k,new k],zi=new k,ra=new Di,Zs=new k,Js=new k,js=new k,Dn=new k,Un=new k,fs=new k,qr=new k,oa=new k,aa=new k,ds=new k;function kc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ds.fromArray(n,r);let a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=t.dot(ds),c=e.dot(ds),h=i.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var qp=new Di,Xr=new k,Bc=new k,Gn=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):qp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Xr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(Bc)),this.expandByPoint(Xr.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},dn=new k,Oc=new k,la=new k,Nn=new k,zc=new k,ca=new k,Hc=new k,Ua=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dn.copy(this.origin).addScaledVector(this.direction,e),dn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Oc.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),Nn.copy(this.origin).sub(Oc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(la),a=Nn.dot(this.direction),l=-Nn.dot(la),c=Nn.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oc).addScaledVector(la,f),d}intersectSphere(t,e){dn.subVectors(t.center,this.origin);let i=dn.dot(this.direction),s=dn.dot(dn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,dn)!==null}intersectTriangle(t,e,i,s,r){zc.subVectors(e,t),ca.subVectors(i,t),Hc.crossVectors(zc,ca);let o=this.direction.dot(Hc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Nn.subVectors(this.origin,t);let l=a*this.direction.dot(ca.crossVectors(Nn,ca));if(l<0)return null;let c=a*this.direction.dot(zc.cross(Nn));if(c<0||l+c>o)return null;let h=-a*Nn.dot(Hc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class n{constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),o=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xp,t,Yp)}lookAt(t,e,i){let s=this.elements;return vi.subVectors(t,e),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),Fn.crossVectors(i,vi),Fn.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),Fn.crossVectors(i,vi)),Fn.normalize(),ha.crossVectors(vi,Fn),s[0]=Fn.x,s[4]=ha.x,s[8]=vi.x,s[1]=Fn.y,s[5]=ha.y,s[9]=vi.y,s[2]=Fn.z,s[6]=ha.z,s[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],b=i[3],y=i[7],_=i[11],w=i[15],A=s[0],T=s[4],P=s[8],v=s[12],S=s[1],C=s[5],L=s[9],U=s[13],V=s[2],X=s[6],H=s[10],K=s[14],z=s[3],Q=s[7],J=s[11],lt=s[15];return r[0]=o*A+a*S+l*V+c*z,r[4]=o*T+a*C+l*X+c*Q,r[8]=o*P+a*L+l*H+c*J,r[12]=o*v+a*U+l*K+c*lt,r[1]=h*A+u*S+f*V+d*z,r[5]=h*T+u*C+f*X+d*Q,r[9]=h*P+u*L+f*H+d*J,r[13]=h*v+u*U+f*K+d*lt,r[2]=m*A+x*S+g*V+p*z,r[6]=m*T+x*C+g*X+p*Q,r[10]=m*P+x*L+g*H+p*J,r[14]=m*v+x*U+g*K+p*lt,r[3]=b*A+y*S+_*V+w*z,r[7]=b*T+y*C+_*X+w*Q,r[11]=b*P+y*L+_*H+w*J,r[15]=b*v+y*U+_*K+w*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+i*c*f+s*a*d-i*l*d)+x*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+e*c*u-e*a*d-r*o*u+i*o*d+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-i*o*f+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],b=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,y=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,_=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,w=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,A=e*b+i*y+s*_+r*w;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/A;return t[0]=b*T,t[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*p-i*f*p)*T,t[2]=(a*g*r-x*l*r+x*s*c-i*g*c-a*s*p+i*l*p)*T,t[3]=(u*l*r-a*f*r-u*s*c+i*f*c+a*s*d-i*l*d)*T,t[4]=y*T,t[5]=(h*g*r-m*f*r+m*s*d-e*g*d-h*s*p+e*f*p)*T,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*T,t[8]=_*T,t[9]=(m*u*r-h*x*r-m*i*d+e*x*d+h*i*p-e*u*p)*T,t[10]=(o*x*r-m*a*r+m*i*c-e*x*c-o*i*p+e*a*p)*T,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*d-e*a*d)*T,t[12]=w*T,t[13]=(h*x*s-m*u*s+m*i*f-e*x*f-h*i*g+e*u*g)*T,t[14]=(m*a*s-o*x*s-m*i*l+e*x*l+o*i*g-e*a*g)*T,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*f+e*a*f)*T,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,b=l*c,y=l*h,_=l*u,w=i.x,A=i.y,T=i.z;return s[0]=(1-(x+p))*w,s[1]=(d+_)*w,s[2]=(m-y)*w,s[3]=0,s[4]=(d-_)*A,s[5]=(1-(f+p))*A,s[6]=(g+b)*A,s[7]=0,s[8]=(m+y)*T,s[9]=(g-b)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Qs.set(s[0],s[1],s[2]).length(),o=Qs.set(s[4],s[5],s[6]).length(),a=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Hi.copy(this);let c=1/r,h=1/o,u=1/a;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=h,Hi.elements[5]*=h,Hi.elements[6]*=h,Hi.elements[8]*=u,Hi.elements[9]*=u,Hi.elements[10]*=u,e.setFromRotationMatrix(Hi),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=Gi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Gi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Gi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Gi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Qr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Qs=new k,Hi=new le,Xp=new k(0,0,0),Yp=new k(1,1,1),Fn=new k,ha=new k,vi=new k,Ku=new le,Zu=new vn,qi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ku.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ku,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$p=0,Ju=new k,tr=new vn,pn=new le,ua=new k,Yr=new k,Kp=new k,Zp=new vn,ju=new k(1,0,0),Qu=new k(0,1,0),tf=new k(0,0,1),ef={type:"added"},Jp={type:"removed"},er={type:"childadded",child:null},Vc={type:"childremoved",child:null},Oe=class n extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new qi,i=new vn,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Vt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(ju,t)}rotateY(t){return this.rotateOnAxis(Qu,t)}rotateZ(t){return this.rotateOnAxis(tf,t)}translateOnAxis(t,e){return Ju.copy(t).applyQuaternion(this.quaternion),this.position.add(Ju.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ju,t)}translateY(t){return this.translateOnAxis(Qu,t)}translateZ(t){return this.translateOnAxis(tf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ua.copy(t):ua.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(Yr,ua,this.up):pn.lookAt(ua,Yr,this.up),this.quaternion.setFromRotationMatrix(pn),s&&(pn.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(pn),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ef),er.child=t,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jp),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ef),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,Kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Oe.DEFAULT_UP=new k(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vi=new k,mn=new k,Gc=new k,gn=new k,ir=new k,nr=new k,nf=new k,Wc=new k,qc=new k,Xc=new k,Yc=new Re,$c=new Re,Kc=new Re,On=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Vi.subVectors(t,e),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Vi.subVectors(s,e),mn.subVectors(i,e),Gc.subVectors(t,e);let o=Vi.dot(Vi),a=Vi.dot(mn),l=Vi.dot(Gc),c=mn.dot(mn),h=mn.dot(Gc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gn.x),l.addScaledVector(o,gn.y),l.addScaledVector(a,gn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Yc.setScalar(0),$c.setScalar(0),Kc.setScalar(0),Yc.fromBufferAttribute(t,e),$c.fromBufferAttribute(t,i),Kc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Yc,r.x),o.addScaledVector($c,r.y),o.addScaledVector(Kc,r.z),o}static isFrontFacing(t,e,i,s){return Vi.subVectors(i,e),mn.subVectors(t,e),Vi.cross(mn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),Vi.cross(mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ir.subVectors(s,i),nr.subVectors(r,i),Wc.subVectors(t,i);let l=ir.dot(Wc),c=nr.dot(Wc);if(l<=0&&c<=0)return e.copy(i);qc.subVectors(t,s);let h=ir.dot(qc),u=nr.dot(qc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ir,o);Xc.subVectors(t,r);let d=ir.dot(Xc),m=nr.dot(Xc);if(m>=0&&d<=m)return e.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(nr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return nf.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(nf,a);let p=1/(g+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(ir,o).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},fa={h:0,s:0,l:0};function Zc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=Hp(t,1),e=Qt(e,0,1),i=Qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Zc(o,r,t+1/3),this.g=Zc(o,r,t),this.b=Zc(o,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let i=id[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xn(t.r),this.g=xn(t.g),this.b=xn(t.b),this}copyLinearToSRGB(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return ie.workingToColorSpace(ti.copy(this),t),Math.round(Qt(ti.r*255,0,255))*65536+Math.round(Qt(ti.g*255,0,255))*256+Math.round(Qt(ti.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(ti.copy(this),e);let i=ti.r,s=ti.g,r=ti.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(ti.copy(this),e),t.r=ti.r,t.g=ti.g,t.b=ti.b,t}getStyle(t=Be){ie.workingToColorSpace(ti.copy(this),t);let e=ti.r,i=ti.g,s=ti.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(fa);let i=Lc(kn.h,fa.h,e),s=Lc(kn.s,fa.s,e),r=Lc(kn.l,fa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new Wt;Wt.NAMES=id;var jp=0,Wn=class extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=wo(),this.name="",this.type="Material",this.blending=xs,this.side=_n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ea,this.blendDst=Aa,this.blendEquation=Hn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(i.blending=this.blending),this.side!==_n&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ea&&(i.blendSrc=this.blendSrc),this.blendDst!==Aa&&(i.blendDst=this.blendDst),this.blendEquation!==Hn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_s&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xe=class extends Wn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ne=new k,da=new Jt,Qp=0,Ze=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=rh,this.updateRanges=[],this.gpuType=$i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)da.fromBufferAttribute(this,e),da.applyMatrix3(t),this.setXY(e,da.x,da.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Wr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=di(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wr(e,this.array)),e}setX(t,e){return this.normalized&&(e=di(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wr(e,this.array)),e}setY(t,e){return this.normalized&&(e=di(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=di(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wr(e,this.array)),e}setW(t,e){return this.normalized&&(e=di(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=di(e,this.array),i=di(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=di(e,this.array),i=di(i,this.array),s=di(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=di(e,this.array),i=di(i,this.array),s=di(s,this.array),r=di(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rh&&(t.usage=this.usage),t}};var io=class extends Ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var no=class extends Ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Je=class extends Ze{constructor(t,e,i){super(new Float32Array(t),e,i)}},tm=0,Li=new le,Jc=new Oe,sr=new k,bi=new Di,$r=new Di,qe=new k,mi=class n extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=wo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wh(t)?no:io)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Vt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,i){return Li.makeTranslation(t,e,i),this.applyMatrix4(Li),this}scale(t,e,i){return Li.makeScale(t,e,i),this.applyMatrix4(Li),this}lookAt(t){return Jc.lookAt(t),Jc.updateMatrix(),this.applyMatrix4(Jc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];bi.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,bi.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(qe.addVectors(bi.min,$r.min),bi.expandByPoint(qe),qe.addVectors(bi.max,$r.max),bi.expandByPoint(qe)):(bi.expandByPoint($r.min),bi.expandByPoint($r.max))}bi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)qe.fromBufferAttribute(a,c),l&&(sr.fromBufferAttribute(t,c),qe.add(sr)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new k,l[P]=new k;let c=new k,h=new k,u=new k,f=new Jt,d=new Jt,m=new Jt,x=new k,g=new k;function p(P,v,S){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,v),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,v),m.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),a[P].add(x),a[v].add(x),a[S].add(x),l[P].add(g),l[v].add(g),l[S].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,v=b.length;P<v;++P){let S=b[P],C=S.start,L=S.count;for(let U=C,V=C+L;U<V;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new k,_=new k,w=new k,A=new k;function T(P){w.fromBufferAttribute(s,P),A.copy(w);let v=a[P];y.copy(v),y.sub(w.multiplyScalar(w.dot(v))).normalize(),_.crossVectors(A,v);let C=_.dot(l[P])<0?-1:1;o.setXYZW(P,y.x,y.y,y.z,C)}for(let P=0,v=b.length;P<v;++P){let S=b[P],C=S.start,L=S.count;for(let U=C,V=C+L;U<V;U+=3)T(t.getX(U+0)),T(t.getX(U+1)),T(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new Ze(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},sf=new le,ps=new Ua,pa=new Gn,rf=new k,ma=new k,ga=new k,xa=new k,jc=new k,_a=new k,of=new k,ya=new k,Ce=class extends Oe{constructor(t=new mi,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){_a.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(jc.fromBufferAttribute(u,t),o?_a.addScaledVector(jc,h):_a.addScaledVector(jc.sub(e),h))}e.add(_a)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pa.copy(i.boundingSphere),pa.applyMatrix4(r),ps.copy(t.ray).recast(t.near),!(pa.containsPoint(ps.origin)===!1&&(ps.intersectSphere(pa,rf)===null||ps.origin.distanceToSquared(rf)>(t.far-t.near)**2))&&(sf.copy(r).invert(),ps.copy(t.ray).applyMatrix4(sf),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ps)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=b,w=y;_<w;_+=3){let A=a.getX(_),T=a.getX(_+1),P=a.getX(_+2);s=va(this,p,t,i,c,h,u,A,T,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let b=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);s=va(this,o,t,i,c,h,u,b,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=b,w=y;_<w;_+=3){let A=_,T=_+1,P=_+2;s=va(this,p,t,i,c,h,u,A,T,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let b=g,y=g+1,_=g+2;s=va(this,o,t,i,c,h,u,b,y,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function em(n,t,e,i,s,r,o,a){let l;if(t.side===li?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===_n,a),l===null)return null;ya.copy(a),ya.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ya);return c<e.near||c>e.far?null:{distance:c,point:ya.clone(),object:n}}function va(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,ma),n.getVertexPosition(l,ga),n.getVertexPosition(c,xa);let h=em(n,t,e,i,ma,ga,xa,of);if(h){let u=new k;On.getBarycoord(of,ma,ga,xa,u),s&&(h.uv=On.getInterpolatedAttribute(s,a,l,c,u,new Jt)),r&&(h.uv1=On.getInterpolatedAttribute(r,a,l,c,u,new Jt)),o&&(h.normal=On.getInterpolatedAttribute(o,a,l,c,u,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new k,materialIndex:0};On.getNormal(ma,ga,xa,f.normal),h.face=f,h.barycoord=u}return h}var qn=class n extends mi{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(u,2));function m(x,g,p,b,y,_,w,A,T,P,v){let S=_/T,C=w/P,L=_/2,U=w/2,V=A/2,X=T+1,H=P+1,K=0,z=0,Q=new k;for(let J=0;J<H;J++){let lt=J*C-U;for(let Et=0;Et<X;Et++){let Yt=Et*S-L;Q[x]=Yt*b,Q[g]=lt*y,Q[p]=V,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[p]=A>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Et/T),u.push(1-J/P),K+=1}}for(let J=0;J<P;J++)for(let lt=0;lt<T;lt++){let Et=f+lt+X*J,Yt=f+lt+X*(J+1),$t=f+(lt+1)+X*(J+1),Ft=f+(lt+1)+X*J;l.push(Et,Yt,Ft),l.push(Yt,$t,Ft),z+=6}a.addGroup(d,z,v),d+=z,f+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function As(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ii(n){let t={};for(let e=0;e<n.length;e++){let i=As(n[e]);for(let s in i)t[s]=i[s]}return t}function im(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Th(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var nd={clone:As,merge:ii},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xi=class extends Wn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=im(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},so=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bn=new k,af=new Jt,lf=new Jt,Xe=class extends so{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pa*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,af,lf),e.subVectors(lf,af)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ic*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rr=-90,or=1,Na=class extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(rr,or,t,e);s.layers=this.layers,this.add(s);let r=new Xe(rr,or,t,e);r.layers=this.layers,this.add(r);let o=new Xe(rr,or,t,e);o.layers=this.layers,this.add(o);let a=new Xe(rr,or,t,e);a.layers=this.layers,this.add(a);let l=new Xe(rr,or,t,e);l.layers=this.layers,this.add(l);let c=new Xe(rr,or,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ro=class extends Le{constructor(t=[],e=Ts,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fa=class extends Qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new Xi({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:li,blending:Mn});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===Zn&&(e.minFilter=Wi),new Na(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ei=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},rm={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ei;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var vs=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bs=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ka=class extends Le{constructor(t=null,e=1,i=1,s,r,o,a,l,c=pi,h=pi,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oo=class extends Ze{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ar=new le,cf=new le,ba=[],hf=new Di,om=new le,Kr=new Ce,Zr=new Gn,Ms=class extends Ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oo(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,om)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ar),hf.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(hf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ar),Zr.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(i),t.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),cf.multiplyMatrices(i,ar),Kr.matrixWorld=cf,Kr.raycast(t,ba);for(let o=0,a=ba.length;o<a;o++){let l=ba[o];l.instanceId=r,l.object=this,e.push(l)}ba.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new oo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ka(new Float32Array(s*this.count),s,this.count,hl,$i));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qc=new k,am=new k,lm=new Vt,ji=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Qc.subVectors(i,e).cross(am.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Qc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||lm.getNormalMatrix(t),s=this.coplanarPoint(Qc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ms=new Gn,cm=new Jt(.5,.5),Ma=new k,Xn=class{constructor(t=new ji,e=new ji,i=new ji,s=new ji,r=new ji,o=new ji){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Gi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],y=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,p-m,w-b).normalize(),s[1].setComponents(c+o,d+h,p+m,w+b).normalize(),s[2].setComponents(c+a,d+u,p+x,w+y).normalize(),s[3].setComponents(c-a,d-u,p-x,w-y).normalize(),i)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,d-f,p-g,w-_).normalize();else if(s[4].setComponents(c-l,d-f,p-g,w-_).normalize(),e===Gi)s[5].setComponents(c+l,d+f,p+g,w+_).normalize();else if(e===Qr)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(t){ms.center.set(0,0,0);let e=cm.distanceTo(t.center);return ms.radius=.7071067811865476+e,ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ma.x=s.normal.x>0?t.max.x:t.min.x,Ma.y=s.normal.y>0?t.max.y:t.min.y,Ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ao=class extends Le{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},lo=class extends Le{constructor(t,e,i=Jn,s,r,o,a=pi,l=pi,c,h=hr,u=1){if(h!==hr&&h!==yr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new dr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},co=class extends Le{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ho=class n extends mi{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new k,h=new Jt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(a,3)),this.setAttribute("uv",new Je(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var bn=class n extends mi{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let b=p*f-o;for(let y=0;y<c;y++){let _=y*u-r;m.push(_,-b,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let y=b+c*p,_=b+c*(p+1),w=b+1+c*(p+1),A=b+1+c*p;d.push(y,_,A),d.push(_,w,A)}this.setIndex(d),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(x,3)),this.setAttribute("uv",new Je(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var uo=class extends Wn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bh,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=nl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ba=class extends Wn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oa=class extends Wn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Sa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function hm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ss=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},za=class extends Ss{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:r=t,a=2*e-i;break;case nh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:o=t,l=2*i-e;break;case nh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,b=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+b*o[c+w]+y*o[l+w]+_*o[u+w];return r}},Ha=class extends Ss{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Va=class extends Ss{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sa(e,this.TimeBufferType),this.values=Sa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Sa(t.times,Array),values:Sa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new za(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Ca:e=this.InterpolantFactoryMethodLinear;break;case wa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return wa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&hm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=Ca;var Yn=class extends Mi{constructor(t,e,i){super(t,e,i)}};Yn.prototype.ValueTypeName="bool";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=Jr;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};Ga.prototype.ValueTypeName="color";var Wa=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};Wa.prototype.ValueTypeName="number";var qa=class extends Ss{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)vn.slerpFlat(r,0,o,c-a,o,c,l);return r}},fo=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new qa(this.times,this.values,this.getValueSize(),t)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;var $n=class extends Mi{constructor(t,e,i){super(t,e,i)}};$n.prototype.ValueTypeName="string";$n.prototype.ValueBufferType=Array;$n.prototype.DefaultInterpolation=Jr;$n.prototype.InterpolantFactoryMethodLinear=void 0;$n.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Mi{constructor(t,e,i,s){super(t,e,i,s)}};Xa.prototype.ValueTypeName="vector";var Ta={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ya=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sd=new Ya,mr=class{constructor(t){this.manager=t!==void 0?t:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var lr=new WeakMap,$a=class extends mr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ta.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=lr.get(o);u===void 0&&(u=[],lr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=ur("img");function l(){h(),e&&e(this);let u=lr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}lr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Ta.remove(`image:${t}`);let f=lr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}lr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ta.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var po=class extends mr{constructor(t){super(t)}load(t,e,i,s){let r=new Le,o=new $a(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},mo=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},go=class extends mo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},th=new le,uf=new k,ff=new k,oh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.mapType=Yi,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xn,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(uf),ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ff),e.updateMatrixWorld(),th.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(th)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var xo=class extends so{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ah=class extends oh{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kn=class extends mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new ah}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ka=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Eh="\\[\\]\\.:\\/",um=new RegExp("["+Eh+"]","g"),Ah="[^"+Eh+"]",fm="[^"+Eh.replace("\\.","")+"]",dm=/((?:WC+[\/:])*)/.source.replace("WC",Ah),pm=/(WCOD+)?/.source.replace("WCOD",fm),mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),xm=new RegExp("^"+dm+pm+mm+gm+"$"),_m=["material","materials","bones","map"],lh=class{constructor(t,e,i){let s=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(um,"")}static parseTrackName(t){let e=xm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_m.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=lh;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sy=new Float32Array(1);function Rh(n,t,e,i){let s=ym(i);switch(e){case _h:return n*t;case hl:return n*t/s.components*s.byteLength;case ul:return n*t/s.components*s.byteLength;case vh:return n*t*2/s.components*s.byteLength;case fl:return n*t*2/s.components*s.byteLength;case yh:return n*t*3/s.components*s.byteLength;case Ui:return n*t*4/s.components*s.byteLength;case dl:return n*t*4/s.components*s.byteLength;case vo:case bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mo:case So:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ml:case xl:return Math.max(n,16)*Math.max(t,8)/4;case pl:case gl:return Math.max(n,8)*Math.max(t,8)/2;case _l:case yl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ml:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case wl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case El:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Al:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Il:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Nl:case Fl:case kl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Bl:case Ol:return Math.ceil(n/4)*Math.ceil(t/4)*8;case zl:case Hl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ym(n){switch(n){case Yi:case ph:return{byteLength:1,components:1};case gr:case mh:case xr:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case Jn:case al:case $i:return{byteLength:4,components:1};case gh:case xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Rd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function bm(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pm=`#ifdef USE_BATCHING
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
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Fm=`#ifdef USE_BUMPMAP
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qm=`#define PI 3.141592653589793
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
} // validated`,Xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,og=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ag=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cg=`#ifdef USE_GRADIENTMAP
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
}`,hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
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
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yg=`PhysicalMaterial material;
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
#endif`,vg=`struct PhysicalMaterial {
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
}`,bg=`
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ug=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ng=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wg=`#ifdef USE_NORMALMAP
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
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o0=`float getShadowMask() {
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M0=`uniform sampler2D t2D;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,R0=`#if DEPTH_PACKING == 3200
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
}`,C0=`#define DISTANCE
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
}`,P0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,U0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,F0=`uniform vec3 diffuse;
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
}`,k0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,O0=`#define MATCAP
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
}`,z0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,V0=`#define NORMAL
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
}`,G0=`#define PHONG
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
}`,W0=`#define PHONG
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
}`,q0=`#define STANDARD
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
}`,X0=`#define STANDARD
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
}`,Y0=`#define TOON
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
}`,$0=`#define TOON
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
}`,K0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,j0=`uniform vec3 color;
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
}`,Q0=`uniform float rotation;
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
}`,tx=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Mm,alphahash_pars_fragment:Sm,alphamap_fragment:wm,alphamap_pars_fragment:Tm,alphatest_fragment:Em,alphatest_pars_fragment:Am,aomap_fragment:Rm,aomap_pars_fragment:Cm,batching_pars_vertex:Pm,batching_vertex:Im,begin_vertex:Lm,beginnormal_vertex:Dm,bsdfs:Um,iridescence_fragment:Nm,bumpmap_pars_fragment:Fm,clipping_planes_fragment:km,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:Om,clipping_planes_vertex:zm,color_fragment:Hm,color_pars_fragment:Vm,color_pars_vertex:Gm,color_vertex:Wm,common:qm,cube_uv_reflection_fragment:Xm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:$m,displacementmap_vertex:Km,emissivemap_fragment:Zm,emissivemap_pars_fragment:Jm,colorspace_fragment:jm,colorspace_pars_fragment:Qm,envmap_fragment:tg,envmap_common_pars_fragment:eg,envmap_pars_fragment:ig,envmap_pars_vertex:ng,envmap_physical_pars_fragment:pg,envmap_vertex:sg,fog_vertex:rg,fog_pars_vertex:og,fog_fragment:ag,fog_pars_fragment:lg,gradientmap_pars_fragment:cg,lightmap_pars_fragment:hg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:fg,lights_pars_begin:dg,lights_toon_fragment:mg,lights_toon_pars_fragment:gg,lights_phong_fragment:xg,lights_phong_pars_fragment:_g,lights_physical_fragment:yg,lights_physical_pars_fragment:vg,lights_fragment_begin:bg,lights_fragment_maps:Mg,lights_fragment_end:Sg,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:Eg,logdepthbuf_vertex:Ag,map_fragment:Rg,map_pars_fragment:Cg,map_particle_fragment:Pg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Lg,metalnessmap_pars_fragment:Dg,morphinstance_vertex:Ug,morphcolor_vertex:Ng,morphnormal_vertex:Fg,morphtarget_pars_vertex:kg,morphtarget_vertex:Bg,normal_fragment_begin:Og,normal_fragment_maps:zg,normal_pars_fragment:Hg,normal_pars_vertex:Vg,normal_vertex:Gg,normalmap_pars_fragment:Wg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Xg,clearcoat_pars_fragment:Yg,iridescence_pars_fragment:$g,opaque_fragment:Kg,packing:Zg,premultiplied_alpha_fragment:Jg,project_vertex:jg,dithering_fragment:Qg,dithering_pars_fragment:t0,roughnessmap_fragment:e0,roughnessmap_pars_fragment:i0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:o0,skinbase_vertex:a0,skinning_pars_vertex:l0,skinning_vertex:c0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:f0,tonemapping_fragment:d0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:x0,uv_pars_vertex:_0,uv_vertex:y0,worldpos_vertex:v0,background_vert:b0,background_frag:M0,backgroundCube_vert:S0,backgroundCube_frag:w0,cube_vert:T0,cube_frag:E0,depth_vert:A0,depth_frag:R0,distanceRGBA_vert:C0,distanceRGBA_frag:P0,equirect_vert:I0,equirect_frag:L0,linedashed_vert:D0,linedashed_frag:U0,meshbasic_vert:N0,meshbasic_frag:F0,meshlambert_vert:k0,meshlambert_frag:B0,meshmatcap_vert:O0,meshmatcap_frag:z0,meshnormal_vert:H0,meshnormal_frag:V0,meshphong_vert:G0,meshphong_frag:W0,meshphysical_vert:q0,meshphysical_frag:X0,meshtoon_vert:Y0,meshtoon_frag:$0,points_vert:K0,points_frag:Z0,shadow_vert:J0,shadow_frag:j0,sprite_vert:Q0,sprite_frag:tx},ft={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},en={basic:{uniforms:ii([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:ii([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:ii([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:ii([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:ii([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:ii([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:ii([ft.points,ft.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:ii([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:ii([ft.common,ft.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:ii([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:ii([ft.sprite,ft.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:ii([ft.common,ft.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:ii([ft.lights,ft.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};en.physical={uniforms:ii([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Gl={r:0,b:0,g:0},Rs=new qi,ex=new le;function ix(n,t,e,i,s,r,o){let a=new Wt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,w=m(y);w===null?p(a,l):w&&w.isColor&&(p(w,1),_=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(y,_){let w=m(_);w&&(w.isCubeTexture||w.mapping===_o)?(h===void 0&&(h=new Ce(new qn(1,1,1),new Xi({name:"BackgroundCubeMaterial",uniforms:As(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Rs.copy(_.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(Rs)),h.material.toneMapped=ie.getTransfer(w.colorSpace)!==ue,(u!==w||f!==w.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ce(new bn(2,2),new Xi({name:"BackgroundMaterial",uniforms:As(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ie.getTransfer(w.colorSpace)!==ue,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Gl,Th(n)),i.buffers.color.setClear(Gl.r,Gl.g,Gl.b,_,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g,dispose:b}}function nx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(S,C,L,U,V){let X=!1,H=u(U,L,C);r!==H&&(r=H,c(r.object)),X=d(S,U,L,V),X&&m(S,U,L,V),V!==null&&t.update(V,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,_(S,C,L,U),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,C,L){let U=L.wireframe===!0,V=i[S.id];V===void 0&&(V={},i[S.id]=V);let X=V[C.id];X===void 0&&(X={},V[C.id]=X);let H=X[U];return H===void 0&&(H=f(l()),X[U]=H),H}function f(S){let C=[],L=[],U=[];for(let V=0;V<e;V++)C[V]=0,L[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:U,object:S,attributes:{},index:null}}function d(S,C,L,U){let V=r.attributes,X=C.attributes,H=0,K=L.getAttributes();for(let z in K)if(K[z].location>=0){let J=V[z],lt=X[z];if(lt===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor)),J===void 0||J.attribute!==lt||lt&&J.data!==lt.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function m(S,C,L,U){let V={},X=C.attributes,H=0,K=L.getAttributes();for(let z in K)if(K[z].location>=0){let J=X[z];J===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(J=S.instanceColor));let lt={};lt.attribute=J,J&&J.data&&(lt.data=J.data),V[z]=lt,H++}r.attributes=V,r.attributesNum=H,r.index=U}function x(){let S=r.newAttributes;for(let C=0,L=S.length;C<L;C++)S[C]=0}function g(S){p(S,0)}function p(S,C){let L=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;L[S]=1,U[S]===0&&(n.enableVertexAttribArray(S),U[S]=1),V[S]!==C&&(n.vertexAttribDivisor(S,C),V[S]=C)}function b(){let S=r.newAttributes,C=r.enabledAttributes;for(let L=0,U=C.length;L<U;L++)C[L]!==S[L]&&(n.disableVertexAttribArray(L),C[L]=0)}function y(S,C,L,U,V,X,H){H===!0?n.vertexAttribIPointer(S,C,L,V,X):n.vertexAttribPointer(S,C,L,U,V,X)}function _(S,C,L,U){x();let V=U.attributes,X=L.getAttributes(),H=C.defaultAttributeValues;for(let K in X){let z=X[K];if(z.location>=0){let Q=V[K];if(Q===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(Q=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(Q=S.instanceColor)),Q!==void 0){let J=Q.normalized,lt=Q.itemSize,Et=t.get(Q);if(Et===void 0)continue;let Yt=Et.buffer,$t=Et.type,Ft=Et.bytesPerElement,O=$t===n.INT||$t===n.UNSIGNED_INT||Q.gpuType===al;if(Q.isInterleavedBufferAttribute){let Y=Q.data,ut=Y.stride,At=Q.offset;if(Y.isInstancedInterleavedBuffer){for(let pt=0;pt<z.locationSize;pt++)p(z.location+pt,Y.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let pt=0;pt<z.locationSize;pt++)g(z.location+pt);n.bindBuffer(n.ARRAY_BUFFER,Yt);for(let pt=0;pt<z.locationSize;pt++)y(z.location+pt,lt/z.locationSize,$t,J,ut*Ft,(At+lt/z.locationSize*pt)*Ft,O)}else{if(Q.isInstancedBufferAttribute){for(let Y=0;Y<z.locationSize;Y++)p(z.location+Y,Q.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Y=0;Y<z.locationSize;Y++)g(z.location+Y);n.bindBuffer(n.ARRAY_BUFFER,Yt);for(let Y=0;Y<z.locationSize;Y++)y(z.location+Y,lt/z.locationSize,$t,J,lt*Ft,lt/z.locationSize*Y*Ft,O)}}else if(H!==void 0){let J=H[K];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(z.location,J);break;case 3:n.vertexAttrib3fv(z.location,J);break;case 4:n.vertexAttrib4fv(z.location,J);break;default:n.vertexAttrib1fv(z.location,J)}}}}b()}function w(){P();for(let S in i){let C=i[S];for(let L in C){let U=C[L];for(let V in U)h(U[V].object),delete U[V];delete C[L]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let C=i[S.id];for(let L in C){let U=C[L];for(let V in U)h(U[V].object),delete U[V];delete C[L]}delete i[S.id]}function T(S){for(let C in i){let L=i[C];if(L[S.id]===void 0)continue;let U=L[S.id];for(let V in U)h(U[V].object),delete U[V];delete L[S.id]}}function P(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function sx(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function rx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Ui&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let P=T===xr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Yi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==$i&&!P)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:A}}function ox(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ji,a=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,y=b*4,_=p.clippingState||null;l.value=_,_=h(m,f,y,d);for(let w=0;w!==y;++w)_[w]=e[w];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(b,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function ax(n){let t=new WeakMap;function e(o,a){return a===sl?o.mapping=Ts:a===rl&&(o.mapping=Es),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===sl||a===rl)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Fa(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var br=4,rd=[.125,.215,.35,.446,.526,.582],Is=20,Ch=new xo,od=new Wt,Ph=null,Ih=0,Lh=0,Dh=!1,Ps=(1+Math.sqrt(5))/2,vr=1/Ps,ad=[new k(-Ps,vr,0),new k(Ps,vr,0),new k(-vr,0,Ps),new k(vr,0,Ps),new k(0,Ps,-vr),new k(0,Ps,vr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],lx=new k,Xl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=lx}=r;Ph=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ph,Ih,Lh),this._renderer.xr.enabled=Dh,t.scissorTest=!1,Wl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ts||t.mapping===Es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ph=this._renderer.getRenderTarget(),Ih=this._renderer.getActiveCubeFace(),Lh=this._renderer.getActiveMipmapLevel(),Dh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Wi,minFilter:Wi,generateMipmaps:!1,type:xr,format:Ui,colorSpace:ys,depthBuffer:!1},s=ld(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cx(r)),this._blurMaterial=hx(r,t,e)}return s}_compileMaterial(t){let e=new Ce(this._lodPlanes[0],t);this._renderer.compile(e,Ch)}_sceneToCubeUV(t,e,i,s,r){let l=new Xe(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(od),u.toneMapping=Sn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new xe({name:"PMREM.Background",side:li,depthWrite:!1,depthTest:!1}),g=new Ce(new qn,x),p=!1,b=t.background;b?b.isColor&&(x.color.copy(b),t.background=null,p=!0):(x.color.copy(od),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let w=this._cubeSize;Wl(s,_*w,y>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(g,l),u.render(t,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ts||t.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Wl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Ch)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ad[(s-r-1)%ad.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ce(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Is-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Is;g>Is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Is}`);let p=[],b=0;for(let T=0;T<Is;++T){let P=T/x,v=Math.exp(-P*P/2);p.push(v),T===0?b+=v:T<g&&(b+=2*v)}for(let T=0;T<p.length;T++)p[T]=p[T]/b;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-i;let _=this._sizeLods[s],w=3*_*(s>y-br?s-y+br:0),A=4*(this._cubeSize-_);Wl(e,w,A,3*_,2*_),l.setRenderTarget(e),l.render(u,Ch)}};function cx(n){let t=[],e=[],i=[],s=n,r=n-br+1+rd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-br?l=rd[o-n+br-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*d),y=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let A=0;A<d;A++){let T=A%3*2/3-1,P=A>2?0:-1,v=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];b.set(v,x*m*A),y.set(f,g*m*A);let S=[A,A,A,A,A,A];_.set(S,p*m*A)}let w=new mi;w.setAttribute("position",new Ze(b,x)),w.setAttribute("uv",new Ze(y,g)),w.setAttribute("faceIndex",new Ze(_,p)),t.push(w),s>br&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ld(n,t,e){let i=new Qi(n,t,e);return i.texture.mapping=_o,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function hx(n,t,e){let i=new Float32Array(Is),s=new k(0,1,0);return new Xi({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function cd(){return new Xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gh(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function hd(){return new Xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function Gh(){return`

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
	`}function ux(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===sl||l===rl,h=l===Ts||l===Es;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Xl(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Xl(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function fx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&fr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function dx(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)t.update(f[d],n.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let y=0,_=b.length;y<_;y+=3){let w=b[y+0],A=b[y+1],T=b[y+2];f.push(w,A,A,T,T,w)}}else if(m!==void 0){let b=m.array;x=m.version;for(let y=0,_=b.length/3-1;y<_;y+=3){let w=y+0,A=y+1,T=y+2;f.push(w,A,A,T,T,w)}}else return;let g=new(wh(f)?no:io)(f,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function px(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*o,m),e.update(d,i,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function u(f,d,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*x[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function mx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function gx(n,t,e){let i=new WeakMap,s=new Re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let v=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let A=new Float32Array(_*w*4*u),T=new to(A,_,w,u);T.type=$i,T.needsUpdate=!0;let P=y*4;for(let S=0;S<u;S++){let C=g[S],L=p[S],U=b[S],V=_*w*4*S;for(let X=0;X<C.count;X++){let H=X*P;d===!0&&(s.fromBufferAttribute(C,X),A[V+H+0]=s.x,A[V+H+1]=s.y,A[V+H+2]=s.z,A[V+H+3]=0),m===!0&&(s.fromBufferAttribute(L,X),A[V+H+4]=s.x,A[V+H+5]=s.y,A[V+H+6]=s.z,A[V+H+7]=0),x===!0&&(s.fromBufferAttribute(U,X),A[V+H+8]=s.x,A[V+H+9]=s.y,A[V+H+10]=s.z,A[V+H+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new Jt(_,w)},i.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function xx(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Cd=new Le,ud=new lo(1,1),Pd=new to,Id=new Da,Ld=new ro,fd=[],dd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);function Sr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=fd[s];if(r===void 0&&(r=new Float32Array(s),fd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $l(n,t){let e=dd[t];e===void 0&&(e=new Int32Array(t),dd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function _x(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function Mx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;gd.set(i),n.uniformMatrix2fv(this.addr,!1,gd),He(e,i)}}function Sx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;md.set(i),n.uniformMatrix3fv(this.addr,!1,md),He(e,i)}}function wx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ze(e,i))return;pd.set(i),n.uniformMatrix4fv(this.addr,!1,pd),He(e,i)}}function Tx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function Cx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function Lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function Dx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ud.compareFunction=Mh,r=ud):r=Cd,e.setTexture2D(t||r,s)}function Ux(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Id,s)}function Nx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Ld,s)}function Fx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Pd,s)}function kx(n){switch(n){case 5126:return _x;case 35664:return yx;case 35665:return vx;case 35666:return bx;case 35674:return Mx;case 35675:return Sx;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ex;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Ix;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Fx}}function Bx(n,t){n.uniform1fv(this.addr,t)}function Ox(n,t){let e=Sr(t,this.size,2);n.uniform2fv(this.addr,e)}function zx(n,t){let e=Sr(t,this.size,3);n.uniform3fv(this.addr,e)}function Hx(n,t){let e=Sr(t,this.size,4);n.uniform4fv(this.addr,e)}function Vx(n,t){let e=Sr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Gx(n,t){let e=Sr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Wx(n,t){let e=Sr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function qx(n,t){n.uniform1iv(this.addr,t)}function Xx(n,t){n.uniform2iv(this.addr,t)}function Yx(n,t){n.uniform3iv(this.addr,t)}function $x(n,t){n.uniform4iv(this.addr,t)}function Kx(n,t){n.uniform1uiv(this.addr,t)}function Zx(n,t){n.uniform2uiv(this.addr,t)}function Jx(n,t){n.uniform3uiv(this.addr,t)}function jx(n,t){n.uniform4uiv(this.addr,t)}function Qx(n,t,e){let i=this.cache,s=t.length,r=$l(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Cd,r[o])}function t_(n,t,e){let i=this.cache,s=t.length,r=$l(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Id,r[o])}function e_(n,t,e){let i=this.cache,s=t.length,r=$l(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ld,r[o])}function i_(n,t,e){let i=this.cache,s=t.length,r=$l(e,s);ze(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pd,r[o])}function n_(n){switch(n){case 5126:return Bx;case 35664:return Ox;case 35665:return zx;case 35666:return Hx;case 35674:return Vx;case 35675:return Gx;case 35676:return Wx;case 5124:case 35670:return qx;case 35667:case 35671:return Xx;case 35668:case 35672:return Yx;case 35669:case 35673:return $x;case 5125:return Kx;case 36294:return Zx;case 36295:return Jx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return i_}}var Nh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=kx(e.type)}},Fh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=n_(e.type)}},kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function xd(n,t){n.seq.push(t),n.map[t.id]=t}function s_(n,t,e){let i=n.name,s=i.length;for(Uh.lastIndex=0;;){let r=Uh.exec(i),o=Uh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){xd(e,c===void 0?new Nh(a,n,t):new Fh(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new kh(a),xd(e,u)),e=u}}}var Mr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);s_(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function _d(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var r_=37297,o_=0;function a_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var yd=new Vt;function l_(n){ie._getMatrix(yd,ie.workingColorSpace,n);let t=`mat3( ${yd.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case jr:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function vd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+a_(n.getShaderSource(t),a)}else return r}function c_(n,t){let e=l_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function h_(n,t){let e;switch(t){case Ff:e="Linear";break;case kf:e="Reinhard";break;case Bf:e="Cineon";break;case Of:e="ACESFilmic";break;case Hf:e="AgX";break;case Vf:e="Neutral";break;case zf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ql=new k;function u_(){ie.getLuminanceCoefficients(ql);let n=ql.x.toFixed(4),t=ql.y.toFixed(4),e=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(To).join(`
`)}function d_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function p_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function To(n){return n!==""}function bd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Md(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(n){return n.replace(m_,x_)}var g_=new Map;function x_(n,t){let e=Xt[t];if(e===void 0){let i=g_.get(t);if(i!==void 0)e=Xt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Bh(e)}var __=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(n){return n.replace(__,y_)}function y_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function v_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===hh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===mf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===tn&&(t="SHADOWMAP_TYPE_VSM"),t}function b_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ts:case Es:t="ENVMAP_TYPE_CUBE";break;case _o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Es&&(t="ENVMAP_MODE_REFRACTION"),t}function S_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case nl:t="ENVMAP_BLENDING_MULTIPLY";break;case Uf:t="ENVMAP_BLENDING_MIX";break;case Nf:t="ENVMAP_BLENDING_ADD";break}return t}function w_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function T_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=v_(e),c=b_(e),h=M_(e),u=S_(e),f=w_(e),d=f_(e),m=d_(r),x=s.createProgram(),g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(To).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(To).join(`
`),p.length>0&&(p+=`
`)):(g=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(To).join(`
`),p=[wd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Sn?h_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,c_("linearToOutputTexel",e.outputColorSpace),u_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(To).join(`
`)),o=Bh(o),o=bd(o,e),o=Md(o,e),a=Bh(a),a=bd(a,e),a=Md(a,e),o=Sd(o),a=Sd(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=b+g+o,_=b+p+a,w=_d(s,s.VERTEX_SHADER,y),A=_d(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(C){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(w)||"",V=s.getShaderInfoLog(A)||"",X=L.trim(),H=U.trim(),K=V.trim(),z=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,A);else{let J=vd(s,w,"vertex"),lt=vd(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+X+`
`+J+`
`+lt)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(H===""||K==="")&&(Q=!1);Q&&(C.diagnostics={runnable:z,programLog:X,vertexShader:{log:H,prefix:g},fragmentShader:{log:K,prefix:p}})}s.deleteShader(w),s.deleteShader(A),P=new Mr(s,x),v=p_(s,x)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let v;this.getAttributes=function(){return v===void 0&&T(this),v};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,r_)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=A,this}var E_=0,Oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new zh(t),e.set(t,i)),i}},zh=class{constructor(t){this.id=E_++,this.code=t,this.usedTimes=0}};function A_(n,t,e,i,s,r,o){let a=new eo,l=new Oh,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,S,C,L,U){let V=L.fog,X=U.geometry,H=v.isMeshStandardMaterial?L.environment:null,K=(v.isMeshStandardMaterial?e:t).get(v.envMap||H),z=K&&K.mapping===_o?K.image.height:null,Q=m[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let J=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,lt=J!==void 0?J.length:0,Et=0;X.morphAttributes.position!==void 0&&(Et=1),X.morphAttributes.normal!==void 0&&(Et=2),X.morphAttributes.color!==void 0&&(Et=3);let Yt,$t,Ft,O;if(Q){let ae=en[Q];Yt=ae.vertexShader,$t=ae.fragmentShader}else Yt=v.vertexShader,$t=v.fragmentShader,l.update(v),Ft=l.getVertexShaderID(v),O=l.getFragmentShaderID(v);let Y=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),At=U.isInstancedMesh===!0,pt=U.isBatchedMesh===!0,Ht=!!v.map,ye=!!v.matcap,I=!!K,se=!!v.aoMap,Dt=!!v.lightMap,Pt=!!v.bumpMap,Mt=!!v.normalMap,re=!!v.displacementMap,yt=!!v.emissiveMap,Bt=!!v.metalnessMap,pe=!!v.roughnessMap,ee=v.anisotropy>0,R=v.clearcoat>0,M=v.dispersion>0,B=v.iridescence>0,$=v.sheen>0,Z=v.transmission>0,G=ee&&!!v.anisotropyMap,xt=R&&!!v.clearcoatMap,tt=R&&!!v.clearcoatNormalMap,ct=R&&!!v.clearcoatRoughnessMap,_t=B&&!!v.iridescenceMap,it=B&&!!v.iridescenceThicknessMap,ot=$&&!!v.sheenColorMap,vt=$&&!!v.sheenRoughnessMap,gt=!!v.specularMap,at=!!v.specularColorMap,Ot=!!v.specularIntensityMap,D=Z&&!!v.transmissionMap,rt=Z&&!!v.thicknessMap,ht=!!v.gradientMap,St=!!v.alphaMap,nt=v.alphaTest>0,j=!!v.alphaHash,Tt=!!v.extensions,Gt=Sn;v.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Gt=n.toneMapping);let _e={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:Yt,fragmentShader:$t,defines:v.defines,customVertexShaderID:Ft,customFragmentShaderID:O,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:pt,batchingColor:pt&&U._colorsTexture!==null,instancing:At,instancingColor:At&&U.instanceColor!==null,instancingMorph:At&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?n.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ys,alphaToCoverage:!!v.alphaToCoverage,map:Ht,matcap:ye,envMap:I,envMapMode:I&&K.mapping,envMapCubeUVHeight:z,aoMap:se,lightMap:Dt,bumpMap:Pt,normalMap:Mt,displacementMap:f&&re,emissiveMap:yt,normalMapObjectSpace:Mt&&v.normalMapType===Xf,normalMapTangentSpace:Mt&&v.normalMapType===bh,metalnessMap:Bt,roughnessMap:pe,anisotropy:ee,anisotropyMap:G,clearcoat:R,clearcoatMap:xt,clearcoatNormalMap:tt,clearcoatRoughnessMap:ct,dispersion:M,iridescence:B,iridescenceMap:_t,iridescenceThicknessMap:it,sheen:$,sheenColorMap:ot,sheenRoughnessMap:vt,specularMap:gt,specularColorMap:at,specularIntensityMap:Ot,transmission:Z,transmissionMap:D,thicknessMap:rt,gradientMap:ht,opaque:v.transparent===!1&&v.blending===xs&&v.alphaToCoverage===!1,alphaMap:St,alphaTest:nt,alphaHash:j,combine:v.combine,mapUv:Ht&&x(v.map.channel),aoMapUv:se&&x(v.aoMap.channel),lightMapUv:Dt&&x(v.lightMap.channel),bumpMapUv:Pt&&x(v.bumpMap.channel),normalMapUv:Mt&&x(v.normalMap.channel),displacementMapUv:re&&x(v.displacementMap.channel),emissiveMapUv:yt&&x(v.emissiveMap.channel),metalnessMapUv:Bt&&x(v.metalnessMap.channel),roughnessMapUv:pe&&x(v.roughnessMap.channel),anisotropyMapUv:G&&x(v.anisotropyMap.channel),clearcoatMapUv:xt&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:tt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:vt&&x(v.sheenRoughnessMap.channel),specularMapUv:gt&&x(v.specularMap.channel),specularColorMapUv:at&&x(v.specularColorMap.channel),specularIntensityMapUv:Ot&&x(v.specularIntensityMap.channel),transmissionMapUv:D&&x(v.transmissionMap.channel),thicknessMapUv:rt&&x(v.thicknessMap.channel),alphaMapUv:St&&x(v.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Mt||ee),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!X.attributes.uv&&(Ht||St),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:U.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Et,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Gt,decodeVideoTexture:Ht&&v.map.isVideoTexture===!0&&ie.getTransfer(v.map.colorSpace)===ue,decodeVideoTextureEmissive:yt&&v.emissiveMap.isVideoTexture===!0&&ie.getTransfer(v.emissiveMap.colorSpace)===ue,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===fe,flipSided:v.side===li,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Tt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&v.extensions.multiDraw===!0||pt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function p(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(b(S,v),y(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function b(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function y(v,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let S=m[v.type],C;if(S){let L=en[S];C=nd.clone(L.uniforms)}else C=v.uniforms;return C}function w(v,S){let C;for(let L=0,U=h.length;L<U;L++){let V=h[L];if(V.cacheKey===S){C=V,++C.usedTimes;break}}return C===void 0&&(C=new T_(n,S,v,r),h.push(C)),C}function A(v){if(--v.usedTimes===0){let S=h.indexOf(v);h[S]=h[h.length-1],h.pop(),v.destroy()}}function T(v){l.remove(v)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:A,releaseShaderCache:T,programs:h,dispose:P}}function R_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function C_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Td(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ed(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,m,x,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||C_),i.length>1&&i.sort(f||Td),s.length>1&&s.sort(f||Td)}function h(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function P_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ed,n.set(i,[o])):s>=r.length?(o=new Ed,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function I_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Wt};break;case"SpotLight":e={position:new k,direction:new k,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function L_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var D_=0;function U_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function N_(n){let t=new I_,e=L_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new le,o=new le;function a(c){let h=0,u=0,f=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,b=0,y=0,_=0,w=0,A=0,T=0;c.sort(U_);for(let v=0,S=c.length;v<S;v++){let C=c[v],L=C.color,U=C.intensity,V=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*U,u+=L.g*U,f+=L.b*U;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],U);T++}else if(C.isDirectionalLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let K=C.shadow,z=e.get(C);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=C.shadow.matrix,b++}i.directional[d]=H,d++}else if(C.isSpotLight){let H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(L).multiplyScalar(U),H.distance=V,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[x]=H;let K=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,K.updateMatrices(C),C.castShadow&&A++),i.spotLightMatrix[x]=K.matrix,C.castShadow){let z=e.get(C);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=X,_++}x++}else if(C.isRectAreaLight){let H=t.get(C);H.color.copy(L).multiplyScalar(U),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=H,g++}else if(C.isPointLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let K=C.shadow,z=e.get(C);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,z.shadowCameraNear=K.camera.near,z.shadowCameraFar=K.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=C.shadow.matrix,y++}i.point[m]=H,m++}else if(C.isHemisphereLight){let H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(U),H.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[p]=H,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let P=i.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==y||P.numSpotShadows!==_||P.numSpotMaps!==w||P.numLightProbes!==T)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=_+w-A,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=T,P.directionalLength=d,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=y,P.numSpotShadows=_,P.numSpotMaps=w,P.numLightProbes=T,i.version=D_++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let y=c[p];if(y.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=i.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Ad(n){let t=new N_(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function F_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ad(n),t.set(s,[a])):r>=o.length?(a=new Ad(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var k_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B_=`uniform sampler2D shadow_pass;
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
}`;function O_(n,t,e){let i=new Xn,s=new Jt,r=new Jt,o=new Re,a=new Ba({depthPacking:qf}),l=new Oa,c={},h=e.maxTextureSize,u={[_n]:li,[li]:_n,[fe]:fe},f=new Xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:k_,fragmentShader:B_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new mi;m.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ce(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hh;let p=this.type;this.render=function(A,T,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let v=n.getRenderTarget(),S=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Mn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=p!==tn&&this.type===tn,V=p===tn&&this.type!==tn;for(let X=0,H=A.length;X<H;X++){let K=A[X],z=K.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();if(s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y)),z.map===null||U===!0||V===!0){let lt=this.type!==tn?{minFilter:pi,magFilter:pi}:{};z.map!==null&&z.map.dispose(),z.map=new Qi(s.x,s.y,lt),z.map.texture.name=K.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let J=z.getViewportCount();for(let lt=0;lt<J;lt++){let Et=z.getViewport(lt);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),L.viewport(o),z.updateMatrices(K,lt),i=z.getFrustum(),_(T,P,z.camera,K,this.type)}z.isPointLightShadow!==!0&&this.type===tn&&b(z,P),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(v,S,C)};function b(A,T){let P=t.update(x);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Qi(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(T,null,P,f,x,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(T,null,P,d,x,null)}function y(A,T,P,v){let S=null,C=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)S=C;else if(S=P.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let L=S.uuid,U=T.uuid,V=c[L];V===void 0&&(V={},c[L]=V);let X=V[U];X===void 0&&(X=S.clone(),V[U]=X,T.addEventListener("dispose",w)),S=X}if(S.visible=T.visible,S.wireframe=T.wireframe,v===tn?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:u[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let L=n.properties.get(S);L.light=P}return S}function _(A,T,P,v,S){if(A.visible===!1)return;if(A.layers.test(T.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===tn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);let U=t.update(A),V=A.material;if(Array.isArray(V)){let X=U.groups;for(let H=0,K=X.length;H<K;H++){let z=X[H],Q=V[z.materialIndex];if(Q&&Q.visible){let J=y(A,Q,v,S);A.onBeforeShadow(n,A,T,P,U,J,z),n.renderBufferDirect(P,null,U,J,A,z),A.onAfterShadow(n,A,T,P,U,J,z)}}}else if(V.visible){let X=y(A,V,v,S);A.onBeforeShadow(n,A,T,P,U,X,null),n.renderBufferDirect(P,null,U,X,A,null),A.onAfterShadow(n,A,T,P,U,X,null)}}let L=A.children;for(let U=0,V=L.length;U<V;U++)_(L[U],T,P,v,S)}function w(A){A.target.removeEventListener("dispose",w);for(let P in c){let v=c[P],S=A.target.uuid;S in v&&(v[S].dispose(),delete v[S])}}}var z_={[Za]:Ja,[ja]:el,[Qa]:il,[_s]:tl,[Ja]:Za,[el]:ja,[il]:Qa,[tl]:_s};function H_(n,t){function e(){let D=!1,rt=new Re,ht=null,St=new Re(0,0,0,0);return{setMask:function(nt){ht!==nt&&!D&&(n.colorMask(nt,nt,nt,nt),ht=nt)},setLocked:function(nt){D=nt},setClear:function(nt,j,Tt,Gt,_e){_e===!0&&(nt*=Gt,j*=Gt,Tt*=Gt),rt.set(nt,j,Tt,Gt),St.equals(rt)===!1&&(n.clearColor(nt,j,Tt,Gt),St.copy(rt))},reset:function(){D=!1,ht=null,St.set(-1,0,0,0)}}}function i(){let D=!1,rt=!1,ht=null,St=null,nt=null;return{setReversed:function(j){if(rt!==j){let Tt=t.get("EXT_clip_control");j?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),rt=j;let Gt=nt;nt=null,this.setClear(Gt)}},getReversed:function(){return rt},setTest:function(j){j?Y(n.DEPTH_TEST):ut(n.DEPTH_TEST)},setMask:function(j){ht!==j&&!D&&(n.depthMask(j),ht=j)},setFunc:function(j){if(rt&&(j=z_[j]),St!==j){switch(j){case Za:n.depthFunc(n.NEVER);break;case Ja:n.depthFunc(n.ALWAYS);break;case ja:n.depthFunc(n.LESS);break;case _s:n.depthFunc(n.LEQUAL);break;case Qa:n.depthFunc(n.EQUAL);break;case tl:n.depthFunc(n.GEQUAL);break;case el:n.depthFunc(n.GREATER);break;case il:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}St=j}},setLocked:function(j){D=j},setClear:function(j){nt!==j&&(rt&&(j=1-j),n.clearDepth(j),nt=j)},reset:function(){D=!1,ht=null,St=null,nt=null,rt=!1}}}function s(){let D=!1,rt=null,ht=null,St=null,nt=null,j=null,Tt=null,Gt=null,_e=null;return{setTest:function(ae){D||(ae?Y(n.STENCIL_TEST):ut(n.STENCIL_TEST))},setMask:function(ae){rt!==ae&&!D&&(n.stencilMask(ae),rt=ae)},setFunc:function(ae,ln,Ji){(ht!==ae||St!==ln||nt!==Ji)&&(n.stencilFunc(ae,ln,Ji),ht=ae,St=ln,nt=Ji)},setOp:function(ae,ln,Ji){(j!==ae||Tt!==ln||Gt!==Ji)&&(n.stencilOp(ae,ln,Ji),j=ae,Tt=ln,Gt=Ji)},setLocked:function(ae){D=ae},setClear:function(ae){_e!==ae&&(n.clearStencil(ae),_e=ae)},reset:function(){D=!1,rt=null,ht=null,St=null,nt=null,j=null,Tt=null,Gt=null,_e=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,y=null,_=null,w=null,A=null,T=new Wt(0,0,0),P=0,v=!1,S=null,C=null,L=null,U=null,V=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=K>=1):z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=K>=2);let Q=null,J={},lt=n.getParameter(n.SCISSOR_BOX),Et=n.getParameter(n.VIEWPORT),Yt=new Re().fromArray(lt),$t=new Re().fromArray(Et);function Ft(D,rt,ht,St){let nt=new Uint8Array(4),j=n.createTexture();n.bindTexture(D,j),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Tt=0;Tt<ht;Tt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,St,0,n.RGBA,n.UNSIGNED_BYTE,nt):n.texImage2D(rt+Tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,nt);return j}let O={};O[n.TEXTURE_2D]=Ft(n.TEXTURE_2D,n.TEXTURE_2D,1),O[n.TEXTURE_CUBE_MAP]=Ft(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),O[n.TEXTURE_2D_ARRAY]=Ft(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),O[n.TEXTURE_3D]=Ft(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(n.DEPTH_TEST),o.setFunc(_s),Pt(!1),Mt(ch),Y(n.CULL_FACE),se(Mn);function Y(D){h[D]!==!0&&(n.enable(D),h[D]=!0)}function ut(D){h[D]!==!1&&(n.disable(D),h[D]=!1)}function At(D,rt){return u[D]!==rt?(n.bindFramebuffer(D,rt),u[D]=rt,D===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=rt),D===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function pt(D,rt){let ht=d,St=!1;if(D){ht=f.get(rt),ht===void 0&&(ht=[],f.set(rt,ht));let nt=D.textures;if(ht.length!==nt.length||ht[0]!==n.COLOR_ATTACHMENT0){for(let j=0,Tt=nt.length;j<Tt;j++)ht[j]=n.COLOR_ATTACHMENT0+j;ht.length=nt.length,St=!0}}else ht[0]!==n.BACK&&(ht[0]=n.BACK,St=!0);St&&n.drawBuffers(ht)}function Ht(D){return m!==D?(n.useProgram(D),m=D,!0):!1}let ye={[Hn]:n.FUNC_ADD,[xf]:n.FUNC_SUBTRACT,[_f]:n.FUNC_REVERSE_SUBTRACT};ye[yf]=n.MIN,ye[vf]=n.MAX;let I={[bf]:n.ZERO,[Mf]:n.ONE,[Sf]:n.SRC_COLOR,[Ea]:n.SRC_ALPHA,[Cf]:n.SRC_ALPHA_SATURATE,[Af]:n.DST_COLOR,[Tf]:n.DST_ALPHA,[wf]:n.ONE_MINUS_SRC_COLOR,[Aa]:n.ONE_MINUS_SRC_ALPHA,[Rf]:n.ONE_MINUS_DST_COLOR,[Ef]:n.ONE_MINUS_DST_ALPHA,[Pf]:n.CONSTANT_COLOR,[If]:n.ONE_MINUS_CONSTANT_COLOR,[Lf]:n.CONSTANT_ALPHA,[Df]:n.ONE_MINUS_CONSTANT_ALPHA};function se(D,rt,ht,St,nt,j,Tt,Gt,_e,ae){if(D===Mn){x===!0&&(ut(n.BLEND),x=!1);return}if(x===!1&&(Y(n.BLEND),x=!0),D!==gf){if(D!==g||ae!==v){if((p!==Hn||_!==Hn)&&(n.blendEquation(n.FUNC_ADD),p=Hn,_=Hn),ae)switch(D){case xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ws:n.blendFunc(n.ONE,n.ONE);break;case uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}b=null,y=null,w=null,A=null,T.set(0,0,0),P=0,g=D,v=ae}return}nt=nt||rt,j=j||ht,Tt=Tt||St,(rt!==p||nt!==_)&&(n.blendEquationSeparate(ye[rt],ye[nt]),p=rt,_=nt),(ht!==b||St!==y||j!==w||Tt!==A)&&(n.blendFuncSeparate(I[ht],I[St],I[j],I[Tt]),b=ht,y=St,w=j,A=Tt),(Gt.equals(T)===!1||_e!==P)&&(n.blendColor(Gt.r,Gt.g,Gt.b,_e),T.copy(Gt),P=_e),g=D,v=!1}function Dt(D,rt){D.side===fe?ut(n.CULL_FACE):Y(n.CULL_FACE);let ht=D.side===li;rt&&(ht=!ht),Pt(ht),D.blending===xs&&D.transparent===!1?se(Mn):se(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let St=D.stencilWrite;a.setTest(St),St&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),yt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Y(n.SAMPLE_ALPHA_TO_COVERAGE):ut(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(D){S!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),S=D)}function Mt(D){D!==df?(Y(n.CULL_FACE),D!==C&&(D===ch?n.cullFace(n.BACK):D===pf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ut(n.CULL_FACE),C=D}function re(D){D!==L&&(H&&n.lineWidth(D),L=D)}function yt(D,rt,ht){D?(Y(n.POLYGON_OFFSET_FILL),(U!==rt||V!==ht)&&(n.polygonOffset(rt,ht),U=rt,V=ht)):ut(n.POLYGON_OFFSET_FILL)}function Bt(D){D?Y(n.SCISSOR_TEST):ut(n.SCISSOR_TEST)}function pe(D){D===void 0&&(D=n.TEXTURE0+X-1),Q!==D&&(n.activeTexture(D),Q=D)}function ee(D,rt,ht){ht===void 0&&(Q===null?ht=n.TEXTURE0+X-1:ht=Q);let St=J[ht];St===void 0&&(St={type:void 0,texture:void 0},J[ht]=St),(St.type!==D||St.texture!==rt)&&(Q!==ht&&(n.activeTexture(ht),Q=ht),n.bindTexture(D,rt||O[D]),St.type=D,St.texture=rt)}function R(){let D=J[Q];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function B(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function G(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function it(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(D){Yt.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Yt.copy(D))}function vt(D){$t.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),$t.copy(D))}function gt(D,rt){let ht=c.get(rt);ht===void 0&&(ht=new WeakMap,c.set(rt,ht));let St=ht.get(D);St===void 0&&(St=n.getUniformBlockIndex(rt,D.name),ht.set(D,St))}function at(D,rt){let St=c.get(rt).get(D);l.get(rt)!==St&&(n.uniformBlockBinding(rt,St,D.__bindingPointIndex),l.set(rt,St))}function Ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Q=null,J={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,b=null,y=null,_=null,w=null,A=null,T=new Wt(0,0,0),P=0,v=!1,S=null,C=null,L=null,U=null,V=null,Yt.set(0,0,n.canvas.width,n.canvas.height),$t.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:ut,bindFramebuffer:At,drawBuffers:pt,useProgram:Ht,setBlending:se,setMaterial:Dt,setFlipSided:Pt,setCullFace:Mt,setLineWidth:re,setPolygonOffset:yt,setScissorTest:Bt,activeTexture:pe,bindTexture:ee,unbindTexture:R,compressedTexImage2D:M,compressedTexImage3D:B,texImage2D:_t,texImage3D:it,updateUBOMapping:gt,uniformBlockBinding:at,texStorage2D:tt,texStorage3D:ct,texSubImage2D:$,texSubImage3D:Z,compressedTexSubImage2D:G,compressedTexSubImage3D:xt,scissor:ot,viewport:vt,reset:Ot}}function V_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,M){return d?new OffscreenCanvas(R,M):ur("canvas")}function x(R,M,B){let $=1,Z=ee(R);if((Z.width>B||Z.height>B)&&($=B/Math.max(Z.width,Z.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let G=Math.floor($*Z.width),xt=Math.floor($*Z.height);u===void 0&&(u=m(G,xt));let tt=M?m(G,xt):u;return tt.width=G,tt.height=xt,tt.getContext("2d").drawImage(R,0,0,G,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+G+"x"+xt+")."),tt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(R,M,B,$,Z=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let G=M;if(M===n.RED&&(B===n.FLOAT&&(G=n.R32F),B===n.HALF_FLOAT&&(G=n.R16F),B===n.UNSIGNED_BYTE&&(G=n.R8)),M===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(G=n.R8UI),B===n.UNSIGNED_SHORT&&(G=n.R16UI),B===n.UNSIGNED_INT&&(G=n.R32UI),B===n.BYTE&&(G=n.R8I),B===n.SHORT&&(G=n.R16I),B===n.INT&&(G=n.R32I)),M===n.RG&&(B===n.FLOAT&&(G=n.RG32F),B===n.HALF_FLOAT&&(G=n.RG16F),B===n.UNSIGNED_BYTE&&(G=n.RG8)),M===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(G=n.RG8UI),B===n.UNSIGNED_SHORT&&(G=n.RG16UI),B===n.UNSIGNED_INT&&(G=n.RG32UI),B===n.BYTE&&(G=n.RG8I),B===n.SHORT&&(G=n.RG16I),B===n.INT&&(G=n.RG32I)),M===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(G=n.RGB8UI),B===n.UNSIGNED_SHORT&&(G=n.RGB16UI),B===n.UNSIGNED_INT&&(G=n.RGB32UI),B===n.BYTE&&(G=n.RGB8I),B===n.SHORT&&(G=n.RGB16I),B===n.INT&&(G=n.RGB32I)),M===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(G=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(G=n.RGBA16UI),B===n.UNSIGNED_INT&&(G=n.RGBA32UI),B===n.BYTE&&(G=n.RGBA8I),B===n.SHORT&&(G=n.RGBA16I),B===n.INT&&(G=n.RGBA32I)),M===n.RGB&&(B===n.UNSIGNED_INT_5_9_9_9_REV&&(G=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(G=n.R11F_G11F_B10F)),M===n.RGBA){let xt=Z?jr:ie.getTransfer($);B===n.FLOAT&&(G=n.RGBA32F),B===n.HALF_FLOAT&&(G=n.RGBA16F),B===n.UNSIGNED_BYTE&&(G=xt===ue?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(G=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(G=n.RGB5_A1)}return(G===n.R16F||G===n.R32F||G===n.RG16F||G===n.RG32F||G===n.RGBA16F||G===n.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function _(R,M){let B;return R?M===null||M===Jn||M===_r?B=n.DEPTH24_STENCIL8:M===$i?B=n.DEPTH32F_STENCIL8:M===gr&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Jn||M===_r?B=n.DEPTH_COMPONENT24:M===$i?B=n.DEPTH_COMPONENT32F:M===gr&&(B=n.DEPTH_COMPONENT16),B}function w(R,M){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==pi&&R.minFilter!==Wi?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function A(R){let M=R.target;M.removeEventListener("dispose",A),P(M),M.isVideoTexture&&h.delete(M)}function T(R){let M=R.target;M.removeEventListener("dispose",T),S(M)}function P(R){let M=i.get(R);if(M.__webglInit===void 0)return;let B=R.source,$=f.get(B);if($){let Z=$[M.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&v(R),Object.keys($).length===0&&f.delete(B)}i.remove(R)}function v(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let B=R.source,$=f.get(B);delete $[M.__cacheKey],o.memory.textures--}function S(R){let M=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let Z=0;Z<M.__webglFramebuffer[$].length;Z++)n.deleteFramebuffer(M.__webglFramebuffer[$][Z]);else n.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)n.deleteFramebuffer(M.__webglFramebuffer[$]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let B=R.textures;for(let $=0,Z=B.length;$<Z;$++){let G=i.get(B[$]);G.__webglTexture&&(n.deleteTexture(G.__webglTexture),o.memory.textures--),i.remove(B[$])}i.remove(R)}let C=0;function L(){C=0}function U(){let R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function V(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function X(R,M){let B=i.get(R);if(R.isVideoTexture&&Bt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(B,R,M);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+M)}function H(R,M){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){O(B,R,M);return}e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+M)}function K(R,M){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){O(B,R,M);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+M)}function z(R,M){let B=i.get(R);if(R.version>0&&B.__version!==R.version){Y(B,R,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+M)}let Q={[Vn]:n.REPEAT,[zn]:n.CLAMP_TO_EDGE,[Ra]:n.MIRRORED_REPEAT},J={[pi]:n.NEAREST,[Gf]:n.NEAREST_MIPMAP_NEAREST,[yo]:n.NEAREST_MIPMAP_LINEAR,[Wi]:n.LINEAR,[ol]:n.LINEAR_MIPMAP_NEAREST,[Zn]:n.LINEAR_MIPMAP_LINEAR},lt={[Yf]:n.NEVER,[Qf]:n.ALWAYS,[$f]:n.LESS,[Mh]:n.LEQUAL,[Kf]:n.EQUAL,[jf]:n.GEQUAL,[Zf]:n.GREATER,[Jf]:n.NOTEQUAL};function Et(R,M){if(M.type===$i&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Wi||M.magFilter===ol||M.magFilter===yo||M.magFilter===Zn||M.minFilter===Wi||M.minFilter===ol||M.minFilter===yo||M.minFilter===Zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Q[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Q[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Q[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,J[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,J[M.minFilter]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,lt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===pi||M.minFilter!==yo&&M.minFilter!==Zn||M.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Yt(R,M){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A));let $=M.source,Z=f.get($);Z===void 0&&(Z={},f.set($,Z));let G=V(M);if(G!==R.__cacheKey){Z[G]===void 0&&(Z[G]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Z[G].usedTimes++;let xt=Z[R.__cacheKey];xt!==void 0&&(Z[R.__cacheKey].usedTimes--,xt.usedTimes===0&&v(M)),R.__cacheKey=G,R.__webglTexture=Z[G].texture}return B}function $t(R,M,B){return Math.floor(Math.floor(R/B)/M)}function Ft(R,M,B,$){let G=R.updateRanges;if(G.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,B,$,M.data);else{G.sort((it,ot)=>it.start-ot.start);let xt=0;for(let it=1;it<G.length;it++){let ot=G[xt],vt=G[it],gt=ot.start+ot.count,at=$t(vt.start,M.width,4),Ot=$t(ot.start,M.width,4);vt.start<=gt+1&&at===Ot&&$t(vt.start+vt.count-1,M.width,4)===at?ot.count=Math.max(ot.count,vt.start+vt.count-ot.start):(++xt,G[xt]=vt)}G.length=xt+1;let tt=n.getParameter(n.UNPACK_ROW_LENGTH),ct=n.getParameter(n.UNPACK_SKIP_PIXELS),_t=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let it=0,ot=G.length;it<ot;it++){let vt=G[it],gt=Math.floor(vt.start/4),at=Math.ceil(vt.count/4),Ot=gt%M.width,D=Math.floor(gt/M.width),rt=at,ht=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ot),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,Ot,D,rt,ht,B,$,M.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,tt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ct),n.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function O(R,M,B){let $=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=n.TEXTURE_3D);let Z=Yt(R,M),G=M.source;e.bindTexture($,R.__webglTexture,n.TEXTURE0+B);let xt=i.get(G);if(G.version!==xt.__version||Z===!0){e.activeTexture(n.TEXTURE0+B);let tt=ie.getPrimaries(ie.workingColorSpace),ct=M.colorSpace===wn?null:ie.getPrimaries(M.colorSpace),_t=M.colorSpace===wn||tt===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let it=x(M.image,!1,s.maxTextureSize);it=pe(M,it);let ot=r.convert(M.format,M.colorSpace),vt=r.convert(M.type),gt=y(M.internalFormat,ot,vt,M.colorSpace,M.isVideoTexture);Et($,M);let at,Ot=M.mipmaps,D=M.isVideoTexture!==!0,rt=xt.__version===void 0||Z===!0,ht=G.dataReady,St=w(M,it);if(M.isDepthTexture)gt=_(M.format===yr,M.type),rt&&(D?e.texStorage2D(n.TEXTURE_2D,1,gt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,gt,it.width,it.height,0,ot,vt,null));else if(M.isDataTexture)if(Ot.length>0){D&&rt&&e.texStorage2D(n.TEXTURE_2D,St,gt,Ot[0].width,Ot[0].height);for(let nt=0,j=Ot.length;nt<j;nt++)at=Ot[nt],D?ht&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,at.width,at.height,ot,vt,at.data):e.texImage2D(n.TEXTURE_2D,nt,gt,at.width,at.height,0,ot,vt,at.data);M.generateMipmaps=!1}else D?(rt&&e.texStorage2D(n.TEXTURE_2D,St,gt,it.width,it.height),ht&&Ft(M,it,ot,vt)):e.texImage2D(n.TEXTURE_2D,0,gt,it.width,it.height,0,ot,vt,it.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){D&&rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,gt,Ot[0].width,Ot[0].height,it.depth);for(let nt=0,j=Ot.length;nt<j;nt++)if(at=Ot[nt],M.format!==Ui)if(ot!==null)if(D){if(ht)if(M.layerUpdates.size>0){let Tt=Rh(at.width,at.height,M.format,M.type);for(let Gt of M.layerUpdates){let _e=at.data.subarray(Gt*Tt/at.data.BYTES_PER_ELEMENT,(Gt+1)*Tt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,Gt,at.width,at.height,1,ot,_e)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,at.width,at.height,it.depth,ot,at.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,gt,at.width,at.height,it.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ht&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,at.width,at.height,it.depth,ot,vt,at.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,gt,at.width,at.height,it.depth,0,ot,vt,at.data)}else{D&&rt&&e.texStorage2D(n.TEXTURE_2D,St,gt,Ot[0].width,Ot[0].height);for(let nt=0,j=Ot.length;nt<j;nt++)at=Ot[nt],M.format!==Ui?ot!==null?D?ht&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,at.width,at.height,ot,at.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,gt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ht&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,at.width,at.height,ot,vt,at.data):e.texImage2D(n.TEXTURE_2D,nt,gt,at.width,at.height,0,ot,vt,at.data)}else if(M.isDataArrayTexture)if(D){if(rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,gt,it.width,it.height,it.depth),ht)if(M.layerUpdates.size>0){let nt=Rh(it.width,it.height,M.format,M.type);for(let j of M.layerUpdates){let Tt=it.data.subarray(j*nt/it.data.BYTES_PER_ELEMENT,(j+1)*nt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,it.width,it.height,1,ot,vt,Tt)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ot,vt,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,gt,it.width,it.height,it.depth,0,ot,vt,it.data);else if(M.isData3DTexture)D?(rt&&e.texStorage3D(n.TEXTURE_3D,St,gt,it.width,it.height,it.depth),ht&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ot,vt,it.data)):e.texImage3D(n.TEXTURE_3D,0,gt,it.width,it.height,it.depth,0,ot,vt,it.data);else if(M.isFramebufferTexture){if(rt)if(D)e.texStorage2D(n.TEXTURE_2D,St,gt,it.width,it.height);else{let nt=it.width,j=it.height;for(let Tt=0;Tt<St;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,gt,nt,j,0,ot,vt,null),nt>>=1,j>>=1}}else if(Ot.length>0){if(D&&rt){let nt=ee(Ot[0]);e.texStorage2D(n.TEXTURE_2D,St,gt,nt.width,nt.height)}for(let nt=0,j=Ot.length;nt<j;nt++)at=Ot[nt],D?ht&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,ot,vt,at):e.texImage2D(n.TEXTURE_2D,nt,gt,ot,vt,at);M.generateMipmaps=!1}else if(D){if(rt){let nt=ee(it);e.texStorage2D(n.TEXTURE_2D,St,gt,nt.width,nt.height)}ht&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot,vt,it)}else e.texImage2D(n.TEXTURE_2D,0,gt,ot,vt,it);g(M)&&p($),xt.__version=G.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Y(R,M,B){if(M.image.length!==6)return;let $=Yt(R,M),Z=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+B);let G=i.get(Z);if(Z.version!==G.__version||$===!0){e.activeTexture(n.TEXTURE0+B);let xt=ie.getPrimaries(ie.workingColorSpace),tt=M.colorSpace===wn?null:ie.getPrimaries(M.colorSpace),ct=M.colorSpace===wn||xt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let _t=M.isCompressedTexture||M.image[0].isCompressedTexture,it=M.image[0]&&M.image[0].isDataTexture,ot=[];for(let j=0;j<6;j++)!_t&&!it?ot[j]=x(M.image[j],!0,s.maxCubemapSize):ot[j]=it?M.image[j].image:M.image[j],ot[j]=pe(M,ot[j]);let vt=ot[0],gt=r.convert(M.format,M.colorSpace),at=r.convert(M.type),Ot=y(M.internalFormat,gt,at,M.colorSpace),D=M.isVideoTexture!==!0,rt=G.__version===void 0||$===!0,ht=Z.dataReady,St=w(M,vt);Et(n.TEXTURE_CUBE_MAP,M);let nt;if(_t){D&&rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Ot,vt.width,vt.height);for(let j=0;j<6;j++){nt=ot[j].mipmaps;for(let Tt=0;Tt<nt.length;Tt++){let Gt=nt[Tt];M.format!==Ui?gt!==null?D?ht&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt,0,0,Gt.width,Gt.height,gt,Gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt,Ot,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt,0,0,Gt.width,Gt.height,gt,at,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt,Ot,Gt.width,Gt.height,0,gt,at,Gt.data)}}}else{if(nt=M.mipmaps,D&&rt){nt.length>0&&St++;let j=ee(ot[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,St,Ot,j.width,j.height)}for(let j=0;j<6;j++)if(it){D?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ot[j].width,ot[j].height,gt,at,ot[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ot,ot[j].width,ot[j].height,0,gt,at,ot[j].data);for(let Tt=0;Tt<nt.length;Tt++){let _e=nt[Tt].image[j].image;D?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt+1,0,0,_e.width,_e.height,gt,at,_e.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt+1,Ot,_e.width,_e.height,0,gt,at,_e.data)}}else{D?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,gt,at,ot[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Ot,gt,at,ot[j]);for(let Tt=0;Tt<nt.length;Tt++){let Gt=nt[Tt];D?ht&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt+1,0,0,gt,at,Gt.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Tt+1,Ot,gt,at,Gt.image[j])}}}g(M)&&p(n.TEXTURE_CUBE_MAP),G.__version=Z.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ut(R,M,B,$,Z,G){let xt=r.convert(B.format,B.colorSpace),tt=r.convert(B.type),ct=y(B.internalFormat,xt,tt,B.colorSpace),_t=i.get(M),it=i.get(B);if(it.__renderTarget=M,!_t.__hasExternalTextures){let ot=Math.max(1,M.width>>G),vt=Math.max(1,M.height>>G);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,G,ct,ot,vt,M.depth,0,xt,tt,null):e.texImage2D(Z,G,ct,ot,vt,0,xt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),yt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,Z,it.__webglTexture,0,re(M)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,Z,it.__webglTexture,G),e.bindFramebuffer(n.FRAMEBUFFER,null)}function At(R,M,B){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let $=M.depthTexture,Z=$&&$.isDepthTexture?$.type:null,G=_(M.stencilBuffer,Z),xt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,tt=re(M);yt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,G,M.width,M.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,G,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,G,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,R)}else{let $=M.textures;for(let Z=0;Z<$.length;Z++){let G=$[Z],xt=r.convert(G.format,G.colorSpace),tt=r.convert(G.type),ct=y(G.internalFormat,xt,tt,G.colorSpace),_t=re(M);B&&yt(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,ct,M.width,M.height):yt(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,ct,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ct,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pt(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);let Z=$.__webglTexture,G=re(M);if(M.depthTexture.format===hr)yt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(M.depthTexture.format===yr)yt(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ht(R){let M=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let $=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){let Z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",Z)};$.addEventListener("dispose",Z),M.__depthDisposeCallback=Z}M.__boundDepthTexture=$}if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let $=R.texture.mipmaps;$&&$.length>0?pt(M.__webglFramebuffer[0],R):pt(M.__webglFramebuffer,R)}else if(B){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=n.createRenderbuffer(),At(M.__webglDepthbuffer[$],R,!1);else{let Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=M.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,G)}}else{let $=R.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),At(M.__webglDepthbuffer,R,!1);else{let Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,G=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,G),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,G)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(R,M,B){let $=i.get(R);M!==void 0&&ut($.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Ht(R)}function I(R){let M=R.texture,B=i.get(R),$=i.get(M);R.addEventListener("dispose",T);let Z=R.textures,G=R.isWebGLCubeRenderTarget===!0,xt=Z.length>1;if(xt||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=M.version,o.memory.textures++),G){B.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[tt]=[];for(let ct=0;ct<M.mipmaps.length;ct++)B.__webglFramebuffer[tt][ct]=n.createFramebuffer()}else B.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let tt=0;tt<M.mipmaps.length;tt++)B.__webglFramebuffer[tt]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(xt)for(let tt=0,ct=Z.length;tt<ct;tt++){let _t=i.get(Z[tt]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&yt(R)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let tt=0;tt<Z.length;tt++){let ct=Z[tt];B.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[tt]);let _t=r.convert(ct.format,ct.colorSpace),it=r.convert(ct.type),ot=y(ct.internalFormat,_t,it,ct.colorSpace,R.isXRRenderTarget===!0),vt=re(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,ot,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,B.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),At(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(G){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),Et(n.TEXTURE_CUBE_MAP,M);for(let tt=0;tt<6;tt++)if(M.mipmaps&&M.mipmaps.length>0)for(let ct=0;ct<M.mipmaps.length;ct++)ut(B.__webglFramebuffer[tt][ct],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ct);else ut(B.__webglFramebuffer[tt],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);g(M)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let tt=0,ct=Z.length;tt<ct;tt++){let _t=Z[tt],it=i.get(_t),ot=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ot=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ot,it.__webglTexture),Et(ot,_t),ut(B.__webglFramebuffer,R,_t,n.COLOR_ATTACHMENT0+tt,ot,0),g(_t)&&p(ot)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,$.__webglTexture),Et(tt,M),M.mipmaps&&M.mipmaps.length>0)for(let ct=0;ct<M.mipmaps.length;ct++)ut(B.__webglFramebuffer[ct],R,M,n.COLOR_ATTACHMENT0,tt,ct);else ut(B.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,tt,0);g(M)&&p(tt),e.unbindTexture()}R.depthBuffer&&Ht(R)}function se(R){let M=R.textures;for(let B=0,$=M.length;B<$;B++){let Z=M[B];if(g(Z)){let G=b(R),xt=i.get(Z).__webglTexture;e.bindTexture(G,xt),p(G),e.unbindTexture()}}}let Dt=[],Pt=[];function Mt(R){if(R.samples>0){if(yt(R)===!1){let M=R.textures,B=R.width,$=R.height,Z=n.COLOR_BUFFER_BIT,G=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(R),tt=M.length>1;if(tt)for(let _t=0;_t<M.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer);let ct=R.texture.mipmaps;ct&&ct.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let _t=0;_t<M.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[_t]);let it=i.get(M[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,B,$,0,0,B,$,Z,n.NEAREST),l===!0&&(Dt.length=0,Pt.length=0,Dt.push(n.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Dt.push(G),Pt.push(G),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Pt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Dt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let _t=0;_t<M.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,xt.__webglColorRenderbuffer[_t]);let it=i.get(M[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function re(R){return Math.min(s.maxSamples,R.samples)}function yt(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Bt(R){let M=o.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function pe(R,M){let B=R.colorSpace,$=R.format,Z=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==ys&&B!==wn&&(ie.getTransfer(B)===ue?($!==Ui||Z!==Yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function ee(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=z,this.rebindTextures=ye,this.setupRenderTarget=I,this.updateRenderTargetMipmap=se,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=yt}function G_(n,t){function e(i,s=wn){let r,o=ie.getTransfer(s);if(i===Yi)return n.UNSIGNED_BYTE;if(i===ll)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ph)return n.BYTE;if(i===mh)return n.SHORT;if(i===gr)return n.UNSIGNED_SHORT;if(i===al)return n.INT;if(i===Jn)return n.UNSIGNED_INT;if(i===$i)return n.FLOAT;if(i===xr)return n.HALF_FLOAT;if(i===_h)return n.ALPHA;if(i===yh)return n.RGB;if(i===Ui)return n.RGBA;if(i===hr)return n.DEPTH_COMPONENT;if(i===yr)return n.DEPTH_STENCIL;if(i===hl)return n.RED;if(i===ul)return n.RED_INTEGER;if(i===vh)return n.RG;if(i===fl)return n.RG_INTEGER;if(i===dl)return n.RGBA_INTEGER;if(i===vo||i===bo||i===Mo||i===So)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pl||i===ml||i===gl||i===xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===pl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_l||i===yl||i===vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_l||i===yl)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===bl||i===Ml||i===Sl||i===wl||i===Tl||i===El||i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===Ul)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===bl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ml)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===El)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Al)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Il)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ll)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Dl)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ul)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nl||i===Fl||i===kl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Nl)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bl||i===Ol||i===zl||i===Hl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var W_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q_=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new co(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xi({vertexShader:W_,fragmentShader:q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends yn{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Hh,p={},b=e.getContextAttributes(),y=null,_=null,w=[],A=[],T=new Jt,P=null,v=new Xe;v.viewport=new Re;let S=new Xe;S.viewport=new Re;let C=[v,S],L=new Ka,U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let Y=w[O];return Y===void 0&&(Y=new pr,w[O]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(O){let Y=w[O];return Y===void 0&&(Y=new pr,w[O]=Y),Y.getGripSpace()},this.getHand=function(O){let Y=w[O];return Y===void 0&&(Y=new pr,w[O]=Y),Y.getHandSpace()};function X(O){let Y=A.indexOf(O.inputSource);if(Y===-1)return;let ut=w[Y];ut!==void 0&&(ut.update(O.inputSource,O.frame,c||o),ut.dispatchEvent({type:O.type,data:O.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",K);for(let O=0;O<w.length;O++){let Y=A[O];Y!==null&&(A[O]=null,w[O].disconnect(Y))}U=null,V=null,g.reset();for(let O in p)delete p[O];t.setRenderTarget(y),d=null,f=null,u=null,s=null,_=null,Ft.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",K),b.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(T),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,At=null,pt=null;b.depth&&(pt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=b.stencil?yr:hr,At=b.stencil?_r:Jn);let Ht={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Qi(f.textureWidth,f.textureHeight,{format:Ui,type:Yi,depthTexture:new lo(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ut={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Qi(d.framebufferWidth,d.framebufferHeight,{format:Ui,type:Yi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ft.setContext(s),Ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(O){for(let Y=0;Y<O.removed.length;Y++){let ut=O.removed[Y],At=A.indexOf(ut);At>=0&&(A[At]=null,w[At].disconnect(ut))}for(let Y=0;Y<O.added.length;Y++){let ut=O.added[Y],At=A.indexOf(ut);if(At===-1){for(let Ht=0;Ht<w.length;Ht++)if(Ht>=A.length){A.push(ut),At=Ht;break}else if(A[Ht]===null){A[Ht]=ut,At=Ht;break}if(At===-1)break}let pt=w[At];pt&&pt.connect(ut)}}let z=new k,Q=new k;function J(O,Y,ut){z.setFromMatrixPosition(Y.matrixWorld),Q.setFromMatrixPosition(ut.matrixWorld);let At=z.distanceTo(Q),pt=Y.projectionMatrix.elements,Ht=ut.projectionMatrix.elements,ye=pt[14]/(pt[10]-1),I=pt[14]/(pt[10]+1),se=(pt[9]+1)/pt[5],Dt=(pt[9]-1)/pt[5],Pt=(pt[8]-1)/pt[0],Mt=(Ht[8]+1)/Ht[0],re=ye*Pt,yt=ye*Mt,Bt=At/(-Pt+Mt),pe=Bt*-Pt;if(Y.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(pe),O.translateZ(Bt),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),pt[10]===-1)O.projectionMatrix.copy(Y.projectionMatrix),O.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let ee=ye+Bt,R=I+Bt,M=re-pe,B=yt+(At-pe),$=se*I/R*ee,Z=Dt*I/R*ee;O.projectionMatrix.makePerspective(M,B,$,Z,ee,R),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function lt(O,Y){Y===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(Y.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let Y=O.near,ut=O.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(ut=g.depthFar)),L.near=S.near=v.near=Y,L.far=S.far=v.far=ut,(U!==L.near||V!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,V=L.far),L.layers.mask=O.layers.mask|6,v.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;let At=O.parent,pt=L.cameras;lt(L,At);for(let Ht=0;Ht<pt.length;Ht++)lt(pt[Ht],At);pt.length===2?J(L,v,S):L.projectionMatrix.copy(v.projectionMatrix),Et(O,L,At)};function Et(O,Y,ut){ut===null?O.matrix.copy(Y.matrixWorld):(O.matrix.copy(ut.matrixWorld),O.matrix.invert(),O.matrix.multiply(Y.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(Y.projectionMatrix),O.projectionMatrixInverse.copy(Y.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Pa*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(O){l=O,f!==null&&(f.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(O){return p[O]};let Yt=null;function $t(O,Y){if(h=Y.getViewerPose(c||o),m=Y,h!==null){let ut=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let At=!1;ut.length!==L.cameras.length&&(L.cameras.length=0,At=!0);for(let I=0;I<ut.length;I++){let se=ut[I],Dt=null;if(d!==null)Dt=d.getViewport(se);else{let Mt=u.getViewSubImage(f,se);Dt=Mt.viewport,I===0&&(t.setRenderTargetTextures(_,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(_))}let Pt=C[I];Pt===void 0&&(Pt=new Xe,Pt.layers.enable(I),Pt.viewport=new Re,C[I]=Pt),Pt.matrix.fromArray(se.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(se.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),I===0&&(L.matrix.copy(Pt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),At===!0&&L.cameras.push(Pt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let I=u.getDepthInformation(ut[0]);I&&I.isValid&&I.texture&&g.init(I,s.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let I=0;I<ut.length;I++){let se=ut[I].camera;if(se){let Dt=p[se];Dt||(Dt=new co,p[se]=Dt);let Pt=u.getCameraImage(se);Dt.sourceTexture=Pt}}}}for(let ut=0;ut<w.length;ut++){let At=A[ut],pt=w[ut];At!==null&&pt!==void 0&&pt.update(At,Y,c||o)}Yt&&Yt(O,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),m=null}let Ft=new Rd;Ft.setAnimationLoop($t),this.setAnimationLoop=function(O){Yt=O},this.dispose=function(){}}},Cs=new qi,X_=new le;function Y_(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Th(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===li&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===li&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=t.get(p),y=b.envMap,_=b.envMapRotation;y&&(g.envMap.value=y,Cs.copy(_),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),g.envMapRotation.value.setFromMatrix4(X_.makeRotationFromEuler(Cs)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===li&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){let _=y.program;i.uniformBlockBinding(b,_)}function c(b,y){let _=s[b.id];_===void 0&&(m(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",g));let w=y.program;i.updateUBOMapping(b,w);let A=t.render.frame;r[b.id]!==A&&(f(b),r[b.id]=A)}function h(b){let y=u();b.__bindingPointIndex=y;let _=n.createBuffer(),w=b.__size,A=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,w,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,_),_}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let y=s[b.id],_=b.uniforms,w=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let A=0,T=_.length;A<T;A++){let P=Array.isArray(_[A])?_[A]:[_[A]];for(let v=0,S=P.length;v<S;v++){let C=P[v];if(d(C,A,v,w)===!0){let L=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],V=0;for(let X=0;X<U.length;X++){let H=U[X],K=x(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,L+V,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,V),V+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,y,_,w){let A=b.value,T=y+"_"+_;if(w[T]===void 0)return typeof A=="number"||typeof A=="boolean"?w[T]=A:w[T]=A.clone(),!0;{let P=w[T];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return w[T]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function m(b){let y=b.uniforms,_=0,w=16;for(let T=0,P=y.length;T<P;T++){let v=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,C=v.length;S<C;S++){let L=v[S],U=Array.isArray(L.value)?L.value:[L.value];for(let V=0,X=U.length;V<X;V++){let H=U[V],K=x(H),z=_%w,Q=z%K.boundary,J=z+Q;_+=Q,J!==0&&w-J<K.storage&&(_+=w-J),L.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=K.storage}}}let A=_%w;return A>0&&(_+=w-A),b.__size=_,b.__cache={},this}function x(b){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function g(b){let y=b.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Yl=class{constructor(t={}){let{canvas:e=td(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=Be;let A=0,T=0,P=null,v=-1,S=null,C=new Re,L=new Re,U=null,V=new Wt(0),X=0,H=e.width,K=e.height,z=1,Q=null,J=null,lt=new Re(0,0,H,K),Et=new Re(0,0,H,K),Yt=!1,$t=new Xn,Ft=!1,O=!1,Y=new le,ut=new k,At=new Re,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function ye(){return P===null?z:1}let I=i;function se(E,N){return e.getContext(E,N)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",nt,!1),I===null){let N="webgl2";if(I=se(N,E),I===null)throw se(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Dt,Pt,Mt,re,yt,Bt,pe,ee,R,M,B,$,Z,G,xt,tt,ct,_t,it,ot,vt,gt,at,Ot;function D(){Dt=new fx(I),Dt.init(),gt=new G_(I,Dt),Pt=new rx(I,Dt,t,gt),Mt=new H_(I,Dt),Pt.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),re=new mx(I),yt=new R_,Bt=new V_(I,Dt,Mt,yt,Pt,gt,re),pe=new ax(_),ee=new ux(_),R=new bm(I),at=new nx(I,R),M=new dx(I,R,re,at),B=new xx(I,M,R,re),it=new gx(I,Pt,Bt),tt=new ox(yt),$=new A_(_,pe,ee,Dt,Pt,at,tt),Z=new Y_(_,yt),G=new P_,xt=new F_(Dt),_t=new ix(_,pe,ee,Mt,B,d,l),ct=new O_(_,B,Pt),Ot=new $_(I,re,Pt,Mt),ot=new sx(I,Dt,re),vt=new px(I,Dt,re),re.programs=$.programs,_.capabilities=Pt,_.extensions=Dt,_.properties=yt,_.renderLists=G,_.shadowMap=ct,_.state=Mt,_.info=re}D();let rt=new Vh(_,I);this.xr=rt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let E=Dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(E){E!==void 0&&(z=E,this.setSize(H,K,!1))},this.getSize=function(E){return E.set(H,K)},this.setSize=function(E,N,W=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,K=N,e.width=Math.floor(E*z),e.height=Math.floor(N*z),W===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(H*z,K*z).floor()},this.setDrawingBufferSize=function(E,N,W){H=E,K=N,z=W,e.width=Math.floor(E*W),e.height=Math.floor(N*W),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(lt)},this.setViewport=function(E,N,W,q){E.isVector4?lt.set(E.x,E.y,E.z,E.w):lt.set(E,N,W,q),Mt.viewport(C.copy(lt).multiplyScalar(z).round())},this.getScissor=function(E){return E.copy(Et)},this.setScissor=function(E,N,W,q){E.isVector4?Et.set(E.x,E.y,E.z,E.w):Et.set(E,N,W,q),Mt.scissor(L.copy(Et).multiplyScalar(z).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(E){Mt.setScissorTest(Yt=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){J=E},this.getClearColor=function(E){return E.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,W=!0){let q=0;if(E){let F=!1;if(P!==null){let st=P.texture.format;F=st===dl||st===fl||st===ul}if(F){let st=P.texture.type,mt=st===Yi||st===Jn||st===gr||st===_r||st===ll||st===cl,wt=_t.getClearColor(),bt=_t.getClearAlpha(),Ut=wt.r,kt=wt.g,It=wt.b;mt?(m[0]=Ut,m[1]=kt,m[2]=It,m[3]=bt,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=Ut,x[1]=kt,x[2]=It,x[3]=bt,I.clearBufferiv(I.COLOR,0,x))}else q|=I.COLOR_BUFFER_BIT}N&&(q|=I.DEPTH_BUFFER_BIT),W&&(q|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),_t.dispose(),G.dispose(),xt.dispose(),yt.dispose(),pe.dispose(),ee.dispose(),B.dispose(),at.dispose(),Ot.dispose(),$.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Ji),rt.removeEventListener("sessionend",du),as.stop()};function ht(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let E=re.autoReset,N=ct.enabled,W=ct.autoUpdate,q=ct.needsUpdate,F=ct.type;D(),re.autoReset=E,ct.enabled=N,ct.autoUpdate=W,ct.needsUpdate=q,ct.type=F}function nt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function j(E){let N=E.target;N.removeEventListener("dispose",j),Tt(N)}function Tt(E){Gt(E),yt.remove(E)}function Gt(E){let N=yt.get(E).programs;N!==void 0&&(N.forEach(function(W){$.releaseProgram(W)}),E.isShaderMaterial&&$.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,W,q,F,st){N===null&&(N=pt);let mt=F.isMesh&&F.matrixWorld.determinant()<0,wt=Ap(E,N,W,q,F);Mt.setMaterial(q,mt);let bt=W.index,Ut=1;if(q.wireframe===!0){if(bt=M.getWireframeAttribute(W),bt===void 0)return;Ut=2}let kt=W.drawRange,It=W.attributes.position,Kt=kt.start*Ut,me=(kt.start+kt.count)*Ut;st!==null&&(Kt=Math.max(Kt,st.start*Ut),me=Math.min(me,(st.start+st.count)*Ut)),bt!==null?(Kt=Math.max(Kt,0),me=Math.min(me,bt.count)):It!=null&&(Kt=Math.max(Kt,0),me=Math.min(me,It.count));let Pe=me-Kt;if(Pe<0||Pe===1/0)return;at.setup(F,q,wt,W,bt);let ve,ge=ot;if(bt!==null&&(ve=R.get(bt),ge=vt,ge.setIndex(ve)),F.isMesh)q.wireframe===!0?(Mt.setLineWidth(q.wireframeLinewidth*ye()),ge.setMode(I.LINES)):ge.setMode(I.TRIANGLES);else if(F.isLine){let Lt=q.linewidth;Lt===void 0&&(Lt=1),Mt.setLineWidth(Lt*ye()),F.isLineSegments?ge.setMode(I.LINES):F.isLineLoop?ge.setMode(I.LINE_LOOP):ge.setMode(I.LINE_STRIP)}else F.isPoints?ge.setMode(I.POINTS):F.isSprite&&ge.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)fr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Dt.get("WEBGL_multi_draw"))ge.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Lt=F._multiDrawStarts,Ee=F._multiDrawCounts,ne=F._multiDrawCount,gi=bt?R.get(bt).bytesPerElement:1,Vs=yt.get(q).currentProgram.getUniforms();for(let xi=0;xi<ne;xi++)Vs.setValue(I,"_gl_DrawID",xi),ge.render(Lt[xi]/gi,Ee[xi])}else if(F.isInstancedMesh)ge.renderInstances(Kt,Pe,F.count);else if(W.isInstancedBufferGeometry){let Lt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ee=Math.min(W.instanceCount,Lt);ge.renderInstances(Kt,Pe,Ee)}else ge.render(Kt,Pe)};function _e(E,N,W){E.transparent===!0&&E.side===fe&&E.forceSinglePass===!1?(E.side=li,E.needsUpdate=!0,Yo(E,N,W),E.side=_n,E.needsUpdate=!0,Yo(E,N,W),E.side=fe):Yo(E,N,W)}this.compile=function(E,N,W=null){W===null&&(W=E),p=xt.get(W),p.init(N),y.push(p),W.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==W&&E.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let q=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let st=F.material;if(st)if(Array.isArray(st))for(let mt=0;mt<st.length;mt++){let wt=st[mt];_e(wt,W,F),q.add(wt)}else _e(st,W,F),q.add(st)}),p=y.pop(),q},this.compileAsync=function(E,N,W=null){let q=this.compile(E,N,W);return new Promise(F=>{function st(){if(q.forEach(function(mt){yt.get(mt).currentProgram.isReady()&&q.delete(mt)}),q.size===0){F(E);return}setTimeout(st,10)}Dt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let ae=null;function ln(E){ae&&ae(E)}function Ji(){as.stop()}function du(){as.start()}let as=new Rd;as.setAnimationLoop(ln),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(E){ae=E,rt.setAnimationLoop(E),E===null?as.stop():as.start()},rt.addEventListener("sessionstart",Ji),rt.addEventListener("sessionend",du),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(N),N=rt.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,N,P),p=xt.get(E,y.length),p.init(N),y.push(p),Y.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),$t.setFromProjectionMatrix(Y,Gi,N.reversedDepth),O=this.localClippingEnabled,Ft=tt.init(this.clippingPlanes,O),g=G.get(E,b.length),g.init(),b.push(g),rt.enabled===!0&&rt.isPresenting===!0){let st=_.xr.getDepthSensingMesh();st!==null&&Mc(st,N,-1/0,_.sortObjects)}Mc(E,N,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Q,J),Ht=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,Ht&&_t.addToRenderList(g,E),this.info.render.frame++,Ft===!0&&tt.beginShadows();let W=p.state.shadowsArray;ct.render(W,E,N),Ft===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,F=g.transmissive;if(p.setupLights(),N.isArrayCamera){let st=N.cameras;if(F.length>0)for(let mt=0,wt=st.length;mt<wt;mt++){let bt=st[mt];mu(q,F,E,bt)}Ht&&_t.render(E);for(let mt=0,wt=st.length;mt<wt;mt++){let bt=st[mt];pu(g,E,bt,bt.viewport)}}else F.length>0&&mu(q,F,E,N),Ht&&_t.render(E),pu(g,E,N);P!==null&&T===0&&(Bt.updateMultisampleRenderTarget(P),Bt.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(_,E,N),at.resetDefaultState(),v=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],Ft===!0&&tt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Mc(E,N,W,q){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$t.intersectsSprite(E)){q&&At.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Y);let mt=B.update(E),wt=E.material;wt.visible&&g.push(E,mt,wt,W,At.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$t.intersectsObject(E))){let mt=B.update(E),wt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),At.copy(E.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),At.copy(mt.boundingSphere.center)),At.applyMatrix4(E.matrixWorld).applyMatrix4(Y)),Array.isArray(wt)){let bt=mt.groups;for(let Ut=0,kt=bt.length;Ut<kt;Ut++){let It=bt[Ut],Kt=wt[It.materialIndex];Kt&&Kt.visible&&g.push(E,mt,Kt,W,At.z,It)}}else wt.visible&&g.push(E,mt,wt,W,At.z,null)}}let st=E.children;for(let mt=0,wt=st.length;mt<wt;mt++)Mc(st[mt],N,W,q)}function pu(E,N,W,q){let F=E.opaque,st=E.transmissive,mt=E.transparent;p.setupLightsView(W),Ft===!0&&tt.setGlobalState(_.clippingPlanes,W),q&&Mt.viewport(C.copy(q)),F.length>0&&Xo(F,N,W),st.length>0&&Xo(st,N,W),mt.length>0&&Xo(mt,N,W),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function mu(E,N,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Qi(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float")?xr:Yi,minFilter:Zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let st=p.state.transmissionRenderTarget[q.id],mt=q.viewport||C;st.setSize(mt.z*_.transmissionResolutionScale,mt.w*_.transmissionResolutionScale);let wt=_.getRenderTarget(),bt=_.getActiveCubeFace(),Ut=_.getActiveMipmapLevel();_.setRenderTarget(st),_.getClearColor(V),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),Ht&&_t.render(W);let kt=_.toneMapping;_.toneMapping=Sn;let It=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Ft===!0&&tt.setGlobalState(_.clippingPlanes,q),Xo(E,W,q),Bt.updateMultisampleRenderTarget(st),Bt.updateRenderTargetMipmap(st),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let me=0,Pe=N.length;me<Pe;me++){let ve=N[me],ge=ve.object,Lt=ve.geometry,Ee=ve.material,ne=ve.group;if(Ee.side===fe&&ge.layers.test(q.layers)){let gi=Ee.side;Ee.side=li,Ee.needsUpdate=!0,gu(ge,W,q,Lt,Ee,ne),Ee.side=gi,Ee.needsUpdate=!0,Kt=!0}}Kt===!0&&(Bt.updateMultisampleRenderTarget(st),Bt.updateRenderTargetMipmap(st))}_.setRenderTarget(wt,bt,Ut),_.setClearColor(V,X),It!==void 0&&(q.viewport=It),_.toneMapping=kt}function Xo(E,N,W){let q=N.isScene===!0?N.overrideMaterial:null;for(let F=0,st=E.length;F<st;F++){let mt=E[F],wt=mt.object,bt=mt.geometry,Ut=mt.group,kt=mt.material;kt.allowOverride===!0&&q!==null&&(kt=q),wt.layers.test(W.layers)&&gu(wt,N,W,bt,kt,Ut)}}function gu(E,N,W,q,F,st){E.onBeforeRender(_,N,W,q,F,st),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(_,N,W,q,E,st),F.transparent===!0&&F.side===fe&&F.forceSinglePass===!1?(F.side=li,F.needsUpdate=!0,_.renderBufferDirect(W,N,q,F,E,st),F.side=_n,F.needsUpdate=!0,_.renderBufferDirect(W,N,q,F,E,st),F.side=fe):_.renderBufferDirect(W,N,q,F,E,st),E.onAfterRender(_,N,W,q,F,st)}function Yo(E,N,W){N.isScene!==!0&&(N=pt);let q=yt.get(E),F=p.state.lights,st=p.state.shadowsArray,mt=F.state.version,wt=$.getParameters(E,F.state,st,N,W),bt=$.getProgramCacheKey(wt),Ut=q.programs;q.environment=E.isMeshStandardMaterial?N.environment:null,q.fog=N.fog,q.envMap=(E.isMeshStandardMaterial?ee:pe).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Ut===void 0&&(E.addEventListener("dispose",j),Ut=new Map,q.programs=Ut);let kt=Ut.get(bt);if(kt!==void 0){if(q.currentProgram===kt&&q.lightsStateVersion===mt)return _u(E,wt),kt}else wt.uniforms=$.getUniforms(E),E.onBeforeCompile(wt,_),kt=$.acquireProgram(wt,bt),Ut.set(bt,kt),q.uniforms=wt.uniforms;let It=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(It.clippingPlanes=tt.uniform),_u(E,wt),q.needsLights=Cp(E),q.lightsStateVersion=mt,q.needsLights&&(It.ambientLightColor.value=F.state.ambient,It.lightProbe.value=F.state.probe,It.directionalLights.value=F.state.directional,It.directionalLightShadows.value=F.state.directionalShadow,It.spotLights.value=F.state.spot,It.spotLightShadows.value=F.state.spotShadow,It.rectAreaLights.value=F.state.rectArea,It.ltc_1.value=F.state.rectAreaLTC1,It.ltc_2.value=F.state.rectAreaLTC2,It.pointLights.value=F.state.point,It.pointLightShadows.value=F.state.pointShadow,It.hemisphereLights.value=F.state.hemi,It.directionalShadowMap.value=F.state.directionalShadowMap,It.directionalShadowMatrix.value=F.state.directionalShadowMatrix,It.spotShadowMap.value=F.state.spotShadowMap,It.spotLightMatrix.value=F.state.spotLightMatrix,It.spotLightMap.value=F.state.spotLightMap,It.pointShadowMap.value=F.state.pointShadowMap,It.pointShadowMatrix.value=F.state.pointShadowMatrix),q.currentProgram=kt,q.uniformsList=null,kt}function xu(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=Mr.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function _u(E,N){let W=yt.get(E);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Ap(E,N,W,q,F){N.isScene!==!0&&(N=pt),Bt.resetTextureUnits();let st=N.fog,mt=q.isMeshStandardMaterial?N.environment:null,wt=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ys,bt=(q.isMeshStandardMaterial?ee:pe).get(q.envMap||mt),Ut=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,kt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),It=!!W.morphAttributes.position,Kt=!!W.morphAttributes.normal,me=!!W.morphAttributes.color,Pe=Sn;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Pe=_.toneMapping);let ve=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ge=ve!==void 0?ve.length:0,Lt=yt.get(q),Ee=p.state.lights;if(Ft===!0&&(O===!0||E!==S)){let oi=E===S&&q.id===v;tt.setState(q,E,oi)}let ne=!1;q.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Ee.state.version||Lt.outputColorSpace!==wt||F.isBatchedMesh&&Lt.batching===!1||!F.isBatchedMesh&&Lt.batching===!0||F.isBatchedMesh&&Lt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Lt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Lt.instancing===!1||!F.isInstancedMesh&&Lt.instancing===!0||F.isSkinnedMesh&&Lt.skinning===!1||!F.isSkinnedMesh&&Lt.skinning===!0||F.isInstancedMesh&&Lt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Lt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Lt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Lt.instancingMorph===!1&&F.morphTexture!==null||Lt.envMap!==bt||q.fog===!0&&Lt.fog!==st||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==tt.numPlanes||Lt.numIntersection!==tt.numIntersection)||Lt.vertexAlphas!==Ut||Lt.vertexTangents!==kt||Lt.morphTargets!==It||Lt.morphNormals!==Kt||Lt.morphColors!==me||Lt.toneMapping!==Pe||Lt.morphTargetsCount!==ge)&&(ne=!0):(ne=!0,Lt.__version=q.version);let gi=Lt.currentProgram;ne===!0&&(gi=Yo(q,N,F));let Vs=!1,xi=!1,kr=!1,Ae=gi.getUniforms(),Ei=Lt.uniforms;if(Mt.useProgram(gi.program)&&(Vs=!0,xi=!0,kr=!0),q.id!==v&&(v=q.id,xi=!0),Vs||S!==E){Mt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Ae.setValue(I,"projectionMatrix",E.projectionMatrix),Ae.setValue(I,"viewMatrix",E.matrixWorldInverse);let ui=Ae.map.cameraPosition;ui!==void 0&&ui.setValue(I,ut.setFromMatrixPosition(E.matrixWorld)),Pt.logarithmicDepthBuffer&&Ae.setValue(I,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ae.setValue(I,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,xi=!0,kr=!0)}if(F.isSkinnedMesh){Ae.setOptional(I,F,"bindMatrix"),Ae.setOptional(I,F,"bindMatrixInverse");let oi=F.skeleton;oi&&(oi.boneTexture===null&&oi.computeBoneTexture(),Ae.setValue(I,"boneTexture",oi.boneTexture,Bt))}F.isBatchedMesh&&(Ae.setOptional(I,F,"batchingTexture"),Ae.setValue(I,"batchingTexture",F._matricesTexture,Bt),Ae.setOptional(I,F,"batchingIdTexture"),Ae.setValue(I,"batchingIdTexture",F._indirectTexture,Bt),Ae.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&Ae.setValue(I,"batchingColorTexture",F._colorsTexture,Bt));let Ai=W.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&it.update(F,W,gi),(xi||Lt.receiveShadow!==F.receiveShadow)&&(Lt.receiveShadow=F.receiveShadow,Ae.setValue(I,"receiveShadow",F.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Ei.envMap.value=bt,Ei.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&N.environment!==null&&(Ei.envMapIntensity.value=N.environmentIntensity),xi&&(Ae.setValue(I,"toneMappingExposure",_.toneMappingExposure),Lt.needsLights&&Rp(Ei,kr),st&&q.fog===!0&&Z.refreshFogUniforms(Ei,st),Z.refreshMaterialUniforms(Ei,q,z,K,p.state.transmissionRenderTarget[E.id]),Mr.upload(I,xu(Lt),Ei,Bt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Mr.upload(I,xu(Lt),Ei,Bt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ae.setValue(I,"center",F.center),Ae.setValue(I,"modelViewMatrix",F.modelViewMatrix),Ae.setValue(I,"normalMatrix",F.normalMatrix),Ae.setValue(I,"modelMatrix",F.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let oi=q.uniformsGroups;for(let ui=0,Sc=oi.length;ui<Sc;ui++){let ls=oi[ui];Ot.update(ls,gi),Ot.bind(ls,gi)}}return gi}function Rp(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Cp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,N,W){let q=yt.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),yt.get(E.texture).__webglTexture=N,yt.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let W=yt.get(E);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0};let Pp=I.createFramebuffer();this.setRenderTarget=function(E,N=0,W=0){P=E,A=N,T=W;let q=!0,F=null,st=!1,mt=!1;if(E){let bt=yt.get(E);if(bt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(I.FRAMEBUFFER,null),q=!1;else if(bt.__webglFramebuffer===void 0)Bt.setupRenderTarget(E);else if(bt.__hasExternalTextures)Bt.rebindTextures(E,yt.get(E.texture).__webglTexture,yt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let It=E.depthTexture;if(bt.__boundDepthTexture!==It){if(It!==null&&yt.has(It)&&(E.width!==It.image.width||E.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(E)}}let Ut=E.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(mt=!0);let kt=yt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(kt[N])?F=kt[N][W]:F=kt[N],st=!0):E.samples>0&&Bt.useMultisampledRTT(E)===!1?F=yt.get(E).__webglMultisampledFramebuffer:Array.isArray(kt)?F=kt[W]:F=kt,C.copy(E.viewport),L.copy(E.scissor),U=E.scissorTest}else C.copy(lt).multiplyScalar(z).floor(),L.copy(Et).multiplyScalar(z).floor(),U=Yt;if(W!==0&&(F=Pp),Mt.bindFramebuffer(I.FRAMEBUFFER,F)&&q&&Mt.drawBuffers(E,F),Mt.viewport(C),Mt.scissor(L),Mt.setScissorTest(U),st){let bt=yt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,bt.__webglTexture,W)}else if(mt){let bt=N;for(let Ut=0;Ut<E.textures.length;Ut++){let kt=yt.get(E.textures[Ut]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Ut,kt.__webglTexture,W,bt)}}else if(E!==null&&W!==0){let bt=yt.get(E.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,bt.__webglTexture,W)}v=-1},this.readRenderTargetPixels=function(E,N,W,q,F,st,mt,wt=0){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(bt=bt[mt]),bt){Mt.bindFramebuffer(I.FRAMEBUFFER,bt);try{let Ut=E.textures[wt],kt=Ut.format,It=Ut.type;if(!Pt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-q&&W>=0&&W<=E.height-F&&(E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+wt),I.readPixels(N,W,q,F,gt.convert(kt),gt.convert(It),st))}finally{let Ut=P!==null?yt.get(P).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(E,N,W,q,F,st,mt,wt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&mt!==void 0&&(bt=bt[mt]),bt)if(N>=0&&N<=E.width-q&&W>=0&&W<=E.height-F){Mt.bindFramebuffer(I.FRAMEBUFFER,bt);let Ut=E.textures[wt],kt=Ut.format,It=Ut.type;if(!Pt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Kt),I.bufferData(I.PIXEL_PACK_BUFFER,st.byteLength,I.STREAM_READ),E.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+wt),I.readPixels(N,W,q,F,gt.convert(kt),gt.convert(It),0);let me=P!==null?yt.get(P).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,me);let Pe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ed(I,Pe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Kt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,st),I.deleteBuffer(Kt),I.deleteSync(Pe),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,W=0){let q=Math.pow(2,-W),F=Math.floor(E.image.width*q),st=Math.floor(E.image.height*q),mt=N!==null?N.x:0,wt=N!==null?N.y:0;Bt.setTexture2D(E,0),I.copyTexSubImage2D(I.TEXTURE_2D,W,0,0,mt,wt,F,st),Mt.unbindTexture()};let Ip=I.createFramebuffer(),Lp=I.createFramebuffer();this.copyTextureToTexture=function(E,N,W=null,q=null,F=0,st=null){st===null&&(F!==0?(fr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=F,F=0):st=0);let mt,wt,bt,Ut,kt,It,Kt,me,Pe,ve=E.isCompressedTexture?E.mipmaps[st]:E.image;if(W!==null)mt=W.max.x-W.min.x,wt=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,Ut=W.min.x,kt=W.min.y,It=W.isBox3?W.min.z:0;else{let Ai=Math.pow(2,-F);mt=Math.floor(ve.width*Ai),wt=Math.floor(ve.height*Ai),E.isDataArrayTexture?bt=ve.depth:E.isData3DTexture?bt=Math.floor(ve.depth*Ai):bt=1,Ut=0,kt=0,It=0}q!==null?(Kt=q.x,me=q.y,Pe=q.z):(Kt=0,me=0,Pe=0);let ge=gt.convert(N.format),Lt=gt.convert(N.type),Ee;N.isData3DTexture?(Bt.setTexture3D(N,0),Ee=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Bt.setTexture2DArray(N,0),Ee=I.TEXTURE_2D_ARRAY):(Bt.setTexture2D(N,0),Ee=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);let ne=I.getParameter(I.UNPACK_ROW_LENGTH),gi=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Vs=I.getParameter(I.UNPACK_SKIP_PIXELS),xi=I.getParameter(I.UNPACK_SKIP_ROWS),kr=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ve.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ve.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ut),I.pixelStorei(I.UNPACK_SKIP_ROWS,kt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,It);let Ae=E.isDataArrayTexture||E.isData3DTexture,Ei=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let Ai=yt.get(E),oi=yt.get(N),ui=yt.get(Ai.__renderTarget),Sc=yt.get(oi.__renderTarget);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,ui.__webglFramebuffer),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Sc.__webglFramebuffer);for(let ls=0;ls<bt;ls++)Ae&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(E).__webglTexture,F,It+ls),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(N).__webglTexture,st,Pe+ls)),I.blitFramebuffer(Ut,kt,mt,wt,Kt,me,mt,wt,I.DEPTH_BUFFER_BIT,I.NEAREST);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||yt.has(E)){let Ai=yt.get(E),oi=yt.get(N);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,Ip),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Lp);for(let ui=0;ui<bt;ui++)Ae?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ai.__webglTexture,F,It+ui):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ai.__webglTexture,F),Ei?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,oi.__webglTexture,st,Pe+ui):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,oi.__webglTexture,st),F!==0?I.blitFramebuffer(Ut,kt,mt,wt,Kt,me,mt,wt,I.COLOR_BUFFER_BIT,I.NEAREST):Ei?I.copyTexSubImage3D(Ee,st,Kt,me,Pe+ui,Ut,kt,mt,wt):I.copyTexSubImage2D(Ee,st,Kt,me,Ut,kt,mt,wt);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ei?E.isDataTexture||E.isData3DTexture?I.texSubImage3D(Ee,st,Kt,me,Pe,mt,wt,bt,ge,Lt,ve.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Ee,st,Kt,me,Pe,mt,wt,bt,ge,ve.data):I.texSubImage3D(Ee,st,Kt,me,Pe,mt,wt,bt,ge,Lt,ve):E.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,st,Kt,me,mt,wt,ge,Lt,ve.data):E.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,st,Kt,me,ve.width,ve.height,ge,ve.data):I.texSubImage2D(I.TEXTURE_2D,st,Kt,me,mt,wt,ge,Lt,ve);I.pixelStorei(I.UNPACK_ROW_LENGTH,ne),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,gi),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Vs),I.pixelStorei(I.UNPACK_SKIP_ROWS,xi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,kr),st===0&&N.generateMipmaps&&I.generateMipmap(Ee),Mt.unbindTexture()},this.initRenderTarget=function(E){yt.get(E).__webglFramebuffer===void 0&&Bt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Bt.setTextureCube(E,0):E.isData3DTexture?Bt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Bt.setTexture2DArray(E,0):Bt.setTexture2D(E,0),Mt.unbindTexture()},this.resetState=function(){A=0,T=0,P=null,Mt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var Kl=new Uint8Array(4096);for(let n=0;n<Kl.length;n++){let t=n/(Kl.length-1);Kl[n]=Math.round(255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055))}var wr=n=>Kl[Math.min(4095,n*4095|0)],Qn=(n,t,e)=>4278190080|e<<16|t<<8|n,Tr=(n,t,e)=>n+((t-n)*e>>8)&255,Wh=(n,t,e)=>{let i=document.createElement("canvas");i.width=t,i.height=e;let s=i.getContext("2d",{willReadFrequently:!0});return s.imageSmoothingQuality="high",s.drawImage(n,0,0,t,e),new Uint32Array(s.getImageData(0,0,t,e).data.buffer)},qh=new le,Dd=new le,Ud=new le,K_=new Vt,Nd=new k,Eo=new k,Fd=new Wt,Er=class{constructor(t){this.ctx=t.getContext("2d",{alpha:!1}),this.canvas=t,this.cache=new WeakMap,this.indexed=new WeakMap,this.info={render:{calls:0,triangles:0,frame:0}},this.translucent=[],this.frustum=new Xn,this.bounds=new Di,this.draw=e=>{if(e.isMesh)if(e.isInstancedMesh)for(let i=0;i<e.count;i++)e.getMatrixAt(i,qh),Dd.multiplyMatrices(e.matrixWorld,qh),e.instanceColor&&e.getColorAt(i,Fd),this.mesh(e,Dd,e.instanceColor?Fd:e.material.color);else this.mesh(e,e.matrixWorld,e.material.color)}}setSize(t,e){this.width===t&&this.height===e||(this.canvas.width=this.width=t,this.canvas.height=this.height=e,this.image=this.ctx.createImageData(t,e),this.buffer=new Uint32Array(this.image.data.buffer),this.depth=new Float32Array(t*e),this.sky=null)}backdrop(t){let e=this.width,i=this.height,s=Math.ceil(e/t.repeat.x),r=Math.ceil(i/t.repeat.y);(this.sky!==t.image||this.sw!==s||this.sh!==r)&&(this.sky=t.image,this.skyData=Wh(this.sky,s,r),this.sw=s,this.sh=r);let o=et(Math.round(s*t.offset.x),0,s-e),a=Math.round(r*(1-t.offset.y-t.repeat.y));this.skyStart=o+a*s;let l=Math.min(i,r-a);for(let c=0;c<l;c++){let h=o+Math.max(0,c+a)*s;this.buffer.set(this.skyData.subarray(h,h+e),c*e)}this.buffer.fill(Qn(this.fr,this.fg,this.fb),l*e)}horizon(t,e){let{width:i,height:s,buffer:r,depth:o,focal:a,sw:l,sh:c,skyData:h,skyStart:u}=this,f=Math.hypot(1,.5*i/a,.5*s/a)/t;for(let d=0;d<s;d++){let m=u+d*l;if(m<0||m+i>l*c)continue;let x=1+((d-s*.5)/a)**2;for(let g=0,p=i*d;g<i;g++,p++){let b=o[p];if(!b||b>=f)continue;let y=Math.sqrt(x+((g-i*.5)/a)**2)/b;if(y<=t)continue;let _=h[m+g];if(y>=e){r[p]=_;continue}let w=(y-t)/(e-t),A=Math.round(256*w*w*(3-2*w)),T=r[p];r[p]=Qn(Tr(T&255,_&255,A),Tr(T>>8&255,_>>8&255,A),Tr(T>>16&255,_>>16&255,A))}}}render(t,e){t.updateMatrixWorld(),e.updateMatrixWorld(),this.info.render.frame++,this.info.render.calls=0,this.info.render.triangles=0,this.camera=e,this.frustum.setFromProjectionMatrix(qh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.focal=e.projectionMatrix.elements[5]*.5*this.height,this.fr=wr(t.fog.color.r),this.fg=wr(t.fog.color.g),this.fb=wr(t.fog.color.b),this.near=t.fog.near,this.span=t.fog.far-t.fog.near,this.backdrop(t.background),this.depth.fill(0);let i=t.children.find(r=>r.isDirectionalLight);Nd.copy(i.position).normalize().transformDirection(e.matrixWorldInverse);let s=t.userData.horizon;this.translucent.length=0,t.traverseVisible(r=>{if(!(!r.isMesh||r.frustumCulled&&!this.frustum.intersectsObject(r))){if(s&&r.frustumCulled&&!r.isInstancedMesh&&r.geometry.attributes.position.count>600){r.geometry.boundingBox||r.geometry.computeBoundingBox();let o=this.bounds.copy(r.geometry.boundingBox).applyMatrix4(r.matrixWorld);if(o.distanceToPoint(e.position)>s.y||!this.frustum.intersectsBox(o))return}r.material.transparent?this.translucent.push(r):this.draw(r)}}),s&&this.horizon(s.x,s.y);for(let r of this.translucent)this.draw(r);this.ctx.putImageData(this.image,0,0)}mesh(t,e,i){let s=t.geometry,r=t.material;this.additive=r.blending===ws,s.index&&(this.indexed.has(s)||this.indexed.set(s,s.toNonIndexed()),s=this.indexed.get(s));let o=s.attributes.position.array,a=s.attributes.color?.array,l=s.attributes.uv?.array,c=s.attributes.normal?.array,h=Ud.multiplyMatrices(this.camera.matrixWorldInverse,e).elements,u=!!(c&&r.isMeshLambertMaterial),f=u?K_.getNormalMatrix(Ud).elements:null;if(this.info.render.calls++,this.info.render.triangles+=o.length/9,this.texture=null,this.opacity=r.opacity,this.depthWrite=r.depthWrite,this.alphaTest=r.alphaTest*255,this.snow=!1,this.mipScale=0,r.map&&l){let T=r.map.image;this.snow=r.map.wrapS===Vn,this.mipScale=r.userData.mipScale||0;let P=this.snow?512:T.width,v=this.snow?512:T.height;if(!this.cache.has(T)){let S=this.snow||this.mipScale?[512,256,128].map(C=>Wh(T,C,C)):Wh(T,P,v);if(this.snow)for(let C of S)for(let L=0;L<C.length;L++){let U=et(((C[L]&255)-217)*.61|0,-53,10);C[L]=U+(U>>1)*256+(U>>2)*65536}this.cache.set(T,S)}(this.snow||this.mipScale)&&(this.mips=this.cache.get(T)),this.texture=this.snow||this.mipScale?this.mips[0]:this.cache.get(T),this.tw=P,this.th=v}let d=i.r,m=i.g,x=i.b,g=this.width,p=this.height,b=g*.5,y=p*.5,_=this.focal,w=b/_,A=y/_;for(let T=0,P=0;T<o.length;T+=9,P+=6){let v=o[T],S=o[T+1],C=o[T+2],L=o[T+3],U=o[T+4],V=o[T+5],X=o[T+6],H=o[T+7],K=o[T+8],z=-h[2]*v-h[6]*S-h[10]*C-h[14],Q=-h[2]*L-h[6]*U-h[10]*V-h[14],J=-h[2]*X-h[6]*H-h[10]*K-h[14];if(z<=.08&&Q<=.08&&J<=.08||z>238&&Q>238&&J>238)continue;let lt=h[0]*v+h[4]*S+h[8]*C+h[12],Et=h[0]*L+h[4]*U+h[8]*V+h[12],Yt=h[0]*X+h[4]*H+h[8]*K+h[12];if(lt<-w*z&&Et<-w*Q&&Yt<-w*J||lt>w*z&&Et>w*Q&&Yt>w*J)continue;let $t=h[1]*v+h[5]*S+h[9]*C+h[13],Ft=h[1]*L+h[5]*U+h[9]*V+h[13],O=h[1]*X+h[5]*H+h[9]*K+h[13];if($t<-A*z&&Ft<-A*Q&&O<-A*J||$t>A*z&&Ft>A*Q&&O>A*J)continue;let Y=z<=.08||Q<=.08||J<=.08,ut=1/z,At=1/Q,pt=1/J,Ht=b+lt*_*ut,ye=y-$t*_*ut,I=b+Et*_*At,se=y-Ft*_*At,Dt=b+Yt*_*pt,Pt=y-O*_*pt,Mt=(I-Ht)*(Pt-ye)-(Dt-Ht)*(se-ye);if(!Y&&Math.abs(Mt)<.23)continue;let re=1;if(u){let G=c[T]+c[T+3]+c[T+6],xt=c[T+1]+c[T+4]+c[T+7],tt=c[T+2]+c[T+5]+c[T+8];Eo.set(f[0]*G+f[3]*xt+f[6]*tt,f[1]*G+f[4]*xt+f[7]*tt,f[2]*G+f[5]*xt+f[8]*tt).normalize(),Mt>0&&Eo.negate(),re=.48+.22*Eo.y+.82*Math.max(0,Eo.dot(Nd))+.2*Math.max(0,-Eo.z)}let yt=d*re,Bt=m*re,pe=x*re;a&&(this.snow?(yt*=(a[T]+a[T+3]+a[T+6])/3,Bt*=(a[T+1]+a[T+4]+a[T+7])/3,pe*=(a[T+2]+a[T+5]+a[T+8])/3):(yt*=a[T],Bt*=a[T+1],pe*=a[T+2]));let ee=(z+Q+J)/3,R=et((ee-this.near)/this.span,0,1),M=R*R*(3-2*R),B=Math.round(wr(yt)*(1-M)+this.fr*M),$=Math.round(wr(Bt)*(1-M)+this.fg*M),Z=Math.round(wr(pe)*(1-M)+this.fb*M);if(this.red=B,this.green=$,this.blue=Z,this.fill=this.snow?Qn(Math.min(B,245),Math.min($,250),Math.min(Z,253)):Qn(B,$,Z),this.useTex=!!this.texture&&(!this.snow||ee<53),this.useTex&&this.snow){let G=ee>28?2:ee>14?1:0;this.tw=512>>G,this.texture=this.mips[G]}if(this.mipScale){let G=ee/this.mipScale,xt=G>47?2:G>24?1:0;this.tw=512>>xt,this.texture=this.mips[xt]}if(this.texFog=this.useTex&&!this.snow?M:0,Y){let G=[[lt,$t,z,l?.[P]||0,l?.[P+1]||0],[Et,Ft,Q,l?.[P+2]||0,l?.[P+3]||0],[Yt,O,J,l?.[P+4]||0,l?.[P+5]||0]];this.clip(G);continue}this.useTex?this.tri(Ht,ye,ut,I,se,At,Dt,Pt,pt,l[P]*ut,l[P+1]*ut,l[P+2]*At,l[P+3]*At,l[P+4]*pt,l[P+5]*pt):this.tri(Ht,ye,ut,I,se,At,Dt,Pt,pt,0,0,0,0,0,0)}}clip(t){let e=[],i=t[2];for(let o of t){if(o[2]>.08!=i[2]>.08){let a=(.08-i[2])/(o[2]-i[2]);e.push(o.map((l,c)=>i[c]+a*(l-i[c])))}o[2]>.08&&e.push(o),i=o}let s=[],r=e.map(([o,a,l,c,h])=>(s.push(c/l,h/l),[this.width*.5+this.focal*o/l,this.height*.5-this.focal*a/l,1/l]));for(let o=2;o<r.length;o++)this.tri(...r[0],...r[o-1],...r[o],s[0],s[1],...s.slice(2*o-2,2*o+2))}tri(t,e,i,s,r,o,a,l,c,h,u,f,d,m,x){let g=s-t,p=r-e,b=a-t,y=l-e,_=g*y-b*p;if(Math.abs(_)<.23)return;let w=Math.max(0,Math.ceil(Math.min(e,r,l)-.5)),A=Math.min(this.height,Math.ceil(Math.max(e,r,l)-.5));if(w>=A)return;let T=((o-i)*y-(c-i)*p)/_,P=(g*(c-i)-b*(o-i))/_,v=t,S=e,C=this.width,L=0,U=0,V=0,X=0,H=this.useTex?this.texture:null,K=this.fr*this.texFog,z=this.fg*this.texFog,Q=this.fb*this.texFog;H&&(L=((f-h)*y-(m-h)*p)/_,U=((d-u)*y-(x-u)*p)/_,V=(g*(m-h)-b*(f-h))/_,X=(g*(x-u)-b*(d-u))/_);let J;e>r&&(J=t,t=s,s=J,J=e,e=r,r=J),r>l&&(J=s,s=a,a=J,J=r,r=l,l=J),e>r&&(J=t,t=s,s=J,J=e,e=r,r=J);let lt=(a-t)/(l-e),Et=(s-t)/(r-e||1),Yt=(a-s)/(l-r||1),$t=this.fill,Ft=this.depth,O=this.buffer,Y=this.tw,ut=this.th,At=this.snow,pt=this.opacity,Ht=this.alphaTest,ye=this.depthWrite,I=this.red,se=this.green,Dt=this.blue,Pt=this.mipScale,Mt=I-K|0,re=se-z|0,yt=Dt-Q|0,Bt=Qn(K|0,z|0,Q|0);for(let pe=w;pe<A;pe++){let ee=pe+.5,R=t+(ee-e)*lt,M=ee<r?t+(ee-e)*Et:s+(ee-r)*Yt,B=Math.max(0,Math.ceil(Math.min(R,M)-.5)),$=Math.min(C,Math.ceil(Math.max(R,M)-.5));if($<=B)continue;let Z=B+.5-v,G=ee-S,xt=pe*C+$,tt=i+Z*T+G*P,ct=pe*C+B;if(!H&&pt===1)for(;ct<xt;ct++,tt+=T)Ft[ct]<tt&&(O[ct]=$t,Ft[ct]=tt);else if(H&&Pt){let _t=h+Z*L+G*V,it=u+Z*U+G*X,ot=Y-1;for(;ct<xt;ct++,tt+=T,_t+=L,it+=U){if(Ft[ct]>=tt)continue;let vt=Y/tt,gt=H[(_t*vt&ot)+(~(it*vt)&ot)*Y];gt>>>24<100||(O[ct]=Bt+((gt&255)*Mt>>8)+((gt>>>8&255)*re&65280)+(((gt>>>16&255)*yt&65280)<<8),Ft[ct]=tt)}}else if(H&&At){let _t=h+Z*L+G*V,it=u+Z*U+G*X;for(;ct<xt;ct++,tt+=T,_t+=L,it+=U){if(Ft[ct]>=tt)continue;let ot=Y/tt,vt=Y-1;O[ct]=$t+H[(_t*ot&vt)+(-it*ot&vt)*Y],Ft[ct]=tt}}else{let _t=h+Z*L+G*V,it=u+Z*U+G*X;for(;ct<xt;ct++,tt+=T,_t+=L,it+=U){if(Ft[ct]>=tt)continue;let ot=255,vt=$t;if(H){let gt=et(Y*_t/tt|0,0,Y-1),at=et(ut*(1-it/tt)|0,0,ut-1),Ot=H[at*Y+gt];if(ot=Ot>>>24,!ot||ot<Ht)continue;vt=Qn((Ot&255)*(I-K)/255+K|0,(Ot>>8&255)*(se-z)/255+z|0,(Ot>>16&255)*(Dt-Q)/255+Q|0)}if(pt!==1||ot!==255){let gt=O[ct],at=ot*pt|0;this.additive?vt=Qn(Math.min(255,(gt&255)+((vt&255)*at>>8)),Math.min(255,(gt>>8&255)+((vt>>8&255)*at>>8)),Math.min(255,(gt>>16&255)+((vt>>16&255)*at>>8))):vt=Qn(Tr(gt&255,vt&255,at),Tr(gt>>8&255,vt>>8&255,at),Tr(gt>>16&255,vt>>16&255,at))}O[ct]=vt,ye&&(Ft[ct]=tt)}}}}};var Xh=new Map;function Zl(n){return Array.isArray(n)?n:(Xh.has(n)||Xh.set(n,new Wt(n).toArray()),Xh.get(n))}function Me(n,t,e){return n=Zl(n),t=Zl(t),[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e]}var Yh=(n,t)=>[n[0]+t[0],n[1]+t[1],n[2]+t[2]],Z_=(n,t)=>[n[0]-t[0],n[1]-t[1],n[2]-t[2]],Ao=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],kd=n=>Ao(n,1/(Math.hypot(...n)||1)),Bd=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],J_=[0,0],j_=[1,0],Q_=[1,1],t1=[0,1],ce=class{constructor(){this.p=[],this.c=[],this.tex=null}vertex(t,e,i){this.p.push(...t),this.c.push(...Zl(e)),i&&(this.tex||(this.tex=[]),this.tex.push(...i))}tri(t,e,i,s){let r=Zl(s);this.p.push(...t,...e,...i),this.c.push(...r,...r,...r)}quad(t,e,i,s,r){this.tri(t,e,i,r),this.tri(i,s,t,r)}panel(t,e,i,s,r="#ffffff",o=J_,a=j_,l=Q_,c=t1){this.vertex(t,r,o),this.vertex(e,r,a),this.vertex(i,r,l),this.vertex(i,r,l),this.vertex(s,r,c),this.vertex(t,r,o)}box(t,e,i,s,r,o,a,l=0){let c=Math.cos(l),h=Math.sin(l),u=(T,P,v)=>[t+(c*T*s+h*v*o)*.5,e+P*r*.5,i+(c*v*o-h*T*s)*.5],f=u(-1,-1,1),d=u(1,-1,1),m=u(1,1,1),x=u(-1,1,1),g=u(-1,-1,-1),p=u(1,-1,-1),b=u(1,1,-1),y=u(-1,1,-1),_=typeof a=="object"&&a.top,w=_?a.front:a,A=_?a.side:a;this.quad(f,d,m,x,w),this.quad(p,g,y,b,w),this.quad(d,p,b,m,A),this.quad(g,f,x,y,A),this.quad(x,m,b,y,_?a.top:a),this.quad(g,p,d,f,A)}rings(t,e,i=12,s=Math.PI/i){let r;for(let o=0;o<t.length;o++){let[a,l,c=l,h=0,u=0]=t[o],f=[];for(let d=0;d<i;d++){let m=d*2*Math.PI/i+s;f.push([h+l*Math.sin(m),a,u+c*Math.cos(m)])}if(r)for(let d=0;d<i;d++){let m=(d+1)%i,x=typeof e=="function"?e(o-1,d):e;x&&this.quad(r[d],r[m],f[m],f[d],x)}if(o===0||o===t.length-1)for(let d=2;d<i;d++){let m=typeof e=="function"?e(o===0?0:o-1,d):e;m&&this.tri(f[0],f[o?d-1:d],f[o?d:d-1],m)}r=f}}ball(t,e,i,s,r,o,a,l=10,c=6){let h=[];for(let u=0;u<=c;u++){let f=(u/c-.5)*Math.PI;h.push([e+r*Math.sin(f),s*Math.cos(f),o*Math.cos(f),t,i])}this.rings(h,a,l)}pipe(t,e,i,s,r=6,o=i){let a=kd(Z_(e,t)),l=kd(Bd(a,Math.abs(a[2])>.92?[1,0,0]:[0,0,1])),c=Bd(l,a),h,u;for(let f=0;f<=r;f++){let d=f*Math.PI*2/r,m=Yh(Ao(l,Math.cos(d)),Ao(c,Math.sin(d))),x=Yh(t,Ao(m,i)),g=Yh(e,Ao(m,o)),p=typeof s=="function"?s(f,m):s;f&&(this.quad(h,x,g,u,p),this.tri(t,x,h,p),this.tri(e,u,g,p)),h=x,u=g}}geometry(t=!1){let e=new mi;if(e.setAttribute("position",new Je(this.p,3)),e.setAttribute("color",new Je(this.c,3)),this.tex&&e.setAttribute("uv",new Je(this.tex,2)),t){e.computeVertexNormals();let i=new Map,s=e.attributes.normal,r=s.array.slice();for(let o=0;o<this.p.length;o+=3){let a=this.p.slice(o,o+3).map(l=>Math.round(l*1e5)).join(",");i.has(a)||i.set(a,[]),i.get(a).push(o)}for(let o of i.values())for(let a of o){let l=0,c=0,h=0;for(let f of o)r[a]*r[f]+r[a+1]*r[f+1]+r[a+2]*r[f+2]<.48||(l+=r[f],c+=r[f+1],h+=r[f+2]);let u=Math.sqrt(l*l+c*c+h*h)||1;s.setXYZ(a/3,l/u,c/u,h/u)}}return e.computeBoundingSphere(),e}mesh(t,e){let i=new Ce(this.geometry(!t.isMeshBasicMaterial),t);return e&&e.add(i),i}};function Ni(n,t=0,e=0,i=0){let s=new ei;return n.add(s),s.position.set(t,e,i),s}function ni(n,t,e){let i=document.createElement("canvas");i.width=n,i.height=t,e(i.getContext("2d"),n,t);let s=new ao(i);return s.colorSpace=Be,s}function Ve(n,t,e){n.beginPath();for(let i=0;i<e.length;i+=2)n.lineTo(e[i],e[i+1]);n.closePath(),n.fillStyle=t,n.fill()}var ci="#101722",Si="#171f34",ts="#25344a",Od="#374762",Ar="#070e1a",wi="#f86610",Ro="#ff8019",zd="#ffac42",Ls="#d8450a",Ds="#fbfcff",Co="#c2d7e5",$h="#16f4ff";function e1(){return ni(1024,192,(n,t,e)=>{n.fillStyle="#0bd3cf",n.fillRect(0,0,t,e),Ve(n,"#018abb",[0,128,500,65,368,120,1024,4,1024,192,0,192]),Ve(n,"#063464",[0,190,192,48,225,77,310,20,376,67,437,43,534,112,678,51,708,74,819,15,930,116,1024,90,1024,192]),Ve(n,Ds,[0,190,192,48,225,77,310,20,376,67,437,43,534,112,432,64,455,91,393,74,307,32,276,95,284,55,190,108,201,87]),Ve(n,Ds,[427,170,678,51,708,74,819,15,930,116,812,49,818,67,770,56,733,99,693,87,644,88]),Ve(n,wi,[0,146,533,12,213,128,355,92,94,192,0,192]),Ve(n,wi,[552,192,939,37,883,80,1024,15,1024,114,779,192]),Ve(n,Ds,[379,176,612,77,535,142,835,71,614,162,632,145,509,172,548,127])})}function i1(n,t,e){let i=new ce,s=new ce,r=(l,c,h)=>{let u=et((Math.abs(l)-.755)/.245,0,1),f=Math.sqrt(Math.max(0,1-Math.max(0,(u-.46)/.54)**2));return[l*.932,.045+u*u*.119+h,c*(.152+l*l*.036)*f]};for(let l=0;l<48;l++){let c=l/24-1,h=(l+1)/24-1,u=f=>[r(c,1,f),r(h,1,f),r(h,-1,f),r(c,-1,f)];for(let f of[.012,-.031]){let d=u(f),m=d.map(([x,,g])=>[.5+x/1.87,.5-g/.38]);s.panel(...d,"#ffffff",...m)}for(let f of[-1,1])i.quad(r(c,f,-.03),r(h,f,-.03),r(h,f,.012),r(c,f,.012),Math.abs(c)<.72?Ar:$h),i.quad(r(c,f,.014),r(h,f,.014),r(h,f*.94,.014),r(c,f*.94,.014),Ds)}let o=e1(),a=new xe({map:o,side:fe});s.mesh(a,n);for(let l of[-1,1]){let c=Ni(e,l*.324,.071,0);c.rotation.y=l*.235;let h=new ce;h.box(0,.013,0,.219,.036,.394,$h),h.box(0,.04,.01,.199,.049,.392,ci),h.rings([[.038,.102,.194,0,.02],[.096,.1,.189,0,.024],[.116,.097,.163,0,.009],[.173,.095,.113,0,-.02],[.294,.109,.1,0,-.027]],(u,f)=>u===0?Ar:f===1||f===8?ts:Si,10),h.box(0,.11,.128,.218,.07,.068,ci),h.box(0,.153,.123,.174,.017,.044,Co),h.box(0,.181,0,.233,.065,.143,Ar);for(let u of[-1,1])h.box(u*.112,.19,0,.022,.046,.12,Co),h.box(u*.124,.19,.018,.012,.026,.057,ci),h.box(u*.091,.119,-.127,.024,.185,.063,Si);h.box(0,.18,-.129,.177,.219,.054,ci),h.box(0,.29,-.132,.156,.046,.034,$h),h.mesh(t,c)}return i.mesh(t,n)}function n1(n,t){let e=Ni(n),i=new ce;i.rings([[-.13,.2,.155],[-.052,.24,.171],[0,.248,.178],[.017,.256,.184],[.081,.27,.193],[.116,.247,.182],[.18,.257,.177],[.335,.251,.18],[.41,.272,.174],[.47,.184,.137],[.51,.146,.12]],(s,r)=>s===0?Si:s===1?Ar:s===2?Ls:s===4?r%3===0?wi:Ls:s===7&&r>3&&r<10?Ls:s===3||s===5?r%4===2?"#e45509":wi:s===8?Ro:wi,14),i.box(0,.222,.18,.019,.424,.017,ci),i.box(.009,.316,.191,.011,.085,.011,Co);for(let s of[-1,1])i.pipe([s*.165,.223,.133],[s*.106,.103,.172],.009,ci),i.pipe([s*.174,.223,.128],[s*.115,.103,.17],.006,zd),i.pipe([s*.178,.275,-.134],[s*.211,.196,-.11],.006,Ls);return i.tri([.132,.183,-.187],[-.132,.183,-.187],[.04,.324,-.186],Ds),i.tri([-.022,.183,-.19],[-.159,.183,-.19],[-.079,.284,-.19],Ds),i.tri([.074,.18,-.192],[-.04,.18,-.192],[.033,.243,-.192],wi),i.rings([[.375,.133,.112,0,-.128],[.436,.216,.16,0,-.104],[.511,.224,.135,0,-.129],[.54,.179,.141,0,-.084]],(s,r)=>s===0?Ls:s===2?zd:r>6?Ro:wi,14),i.rings([[.477,.137,.123],[.559,.151,.133],[.581,.131,.126]],ci,12),i.mesh(t,e),e}function s1(n,t){let e=Ni(n,0,.556,.02);e.scale.set(.82,.86,.84);let i=new ce;i.rings([[-.04,.121,.135,0,.034],[.028,.153,.164,0,.026],[.118,.17,.17,0,.01],[.17,.168,.175]],(a,l)=>l===0?Si:ci,16),i.rings([[.056,.178,.187,0,-.02],[.07,.205,.214,0,-.013],[.157,.216,.224],[.206,.214,.231],[.267,.19,.212],[.313,.144,.154],[.337,.078,.086],[.342,.043,.046]],(a,l)=>a===0?Ar:a===1?ci:a===2?l===4?Si:ci:Ds,18);for(let a of[-1,1])i.ball(a*.161,.057,-.018,.037,.078,.075,ci,10,4),i.box(a*.108,.14,-.184,.042,.09,.03,Si,-a*.6),i.pipe([.062*a,.317,.039],[.088*a,.28,-.116],.012,ci,5),i.pipe([.037*a,.254,-.203],[.091*a,.249,-.181],.009,ci,5),i.pipe([.219*a,.132,-.02],[.219*a,.132,.066],.015,Co,4);let s=new ce;function r(a,l,c){let h=a/8*1.21;return[(.203+c)*Math.sin(h),.151+l+(l<0&&Math.abs(a)<2?.022*(2-Math.abs(a)):0),.035+(.21+c)*Math.cos(h)]}let o=["#003971","#0077a2","#0da4c5","#21cadc","#168ebb","#056ea0","#014879","#042449"];for(let a=-8;a<8;a++){let l=(c,h,u,f,d)=>c.quad(r(a,u,f),r(a+1,u,f),r(a+1,h,f),r(a,h,f),d);l(i,.078,-.081,.008,Ar),l(i,.069,-.073,.014,Co),l(s,.057,-.057,.018,o[Math.abs(a+1)%8]),l(s,.054,.032,.019,a===-3||a===4?"#fffbd5":"#69e0ed"),l(s,-.018,-.051,.019,a%3===0?"#13628b":"#0c4768")}return i.mesh(t,e),s.mesh(new xe({vertexColors:!0,side:fe}),e),e}function Jl(n,t,e,i){let s=new ce;return s.rings(e,(r,o)=>typeof i[r]=="function"?i[r](o):i[r],10),s.mesh(t,n)}var r1=new k(0,1,0),Ki=new k;function jl(n,t,e){n.position.copy(t),Ki.subVectors(e,t),n.scale.y=Ki.length(),n.quaternion.setFromUnitVectors(r1,Ki.normalize())}function o1(n,t,e){let i=Jl(n,t,[[-.1,.123,.123],[.18,.145,.152],[.48,.144,.144],[.58,.14,.146],[.85,.126,.128],[1.15,.097,.119]],[Si,ts,ts,ts,Si]),s=Jl(n,t,[[-.13,.109,.112],[.1,.13,.14],[.29,.122,.118],[.45,.137,.135],[.56,.126,.134],[.85,.134,.125],[1.07,.12,.119]],[ts,c=>c===0?Od:ts,Si,ts,ts,Si]),r=Jl(n,t,[[-.25,.075,.075],[-.06,.125,.128],[.22,.123,.126],[.4,.117,.115],[.53,.117,.125],[.72,.103,.111],[1.18,.093,.085]],[Ro,wi,wi,e===1?Si:Ro,wi,Ls]),o=Jl(n,t,[[-.15,.078,.086],[.12,.107,.109],[.23,.101,.101],[.5,.103,.105],[.78,.094,.093],[.88,.089,.091],[1,.082,.08]],[wi,Ls,wi,Ro,wi,ci]),a=new ce;a.ball(0,.071,0,.084,.119,.07,ci,9,5),a.ball(-.06,.047,.043,.041,.065,.043,Si,7,4),a.rings([[-.04,.081,.081],[.006,.087,.088],[.021,.077,.073]],c=>c?Si:Od,9);let l=a.mesh(t,n);return{top:i,calf:s,upper:r,lower:o,glove:l,s:e,hip:new k,knee:new k,ankle:new k(e*.324,.203,-.023),shoulder:new k,elbow:new k,wrist:new k}}var Rr=class{constructor(t){this.root=Ni(t),this.mount={side:new k,up:new k,back:new k,work:new k,axes:new le},this.slope=Ni(this.root),this.roll=Ni(this.slope),this.center=Ni(this.roll,0,.84),this.spin=Ni(this.center),this.frame=Ni(this.spin,0,-.84);let e=new uo({side:fe,vertexColors:!0,flatShading:!1});this.deck=Ni(this.frame),this.rig=Ni(this.frame),i1(this.deck,e,this.rig),this.body=n1(this.rig,e),this.head=s1(this.body,e),this.limbs=[-1,1].map(i=>o1(this.rig,e,i)),this.slide=this.tilt=this.lean=this.rise=0}onTrack(t){let{side:e,up:i,back:s,work:r,axes:o}=this.mount,{lo:a,t:l}=Gs(t.rail,t.grind.distance),c=t.rail.path[a],h=t.rail.path[a+1];e.fromArray(c.side).lerp(r.fromArray(h.side),l).normalize(),i.fromArray(c.up).lerp(r.fromArray(h.up),l),s.crossVectors(e,i).normalize(),i.crossVectors(s,e),this.root.quaternion.setFromRotationMatrix(o.makeBasis(e,i,s)),this.root.position.set(t.x,t.course.slope(t.s)+t.h,-t.s).addScaledVector(i,.056)}update(t,e){let i=t.course,s=t.air,r=t.grind,o=t.pipe,a=Math.atan((i.center(t.s+1)-i.center(t.s-1))/2),l=t.ramp?i.objects[t.ramp.id]:null,c=(i.slope(t.s+1)-i.slope(t.s-1))*.5,h=0;l&&(h=l.height*(1.75+1.5*(t.s-l.s)/l.len)/l.len),t.rail&&!o&&!t.rail.stunt&&(h=(Ci(t.rail,t.s+.16)-Ci(t.rail,t.s-.16))/.32);let u=t.rail?.bridge?r.pitch:o?Math.atan(c)+(s?Math.cos(o.angle)*et(t.vh*.013,-.1,.39):0):s?et(t.vh*.023,-.24,.32):Math.atan(c+h);this.slide=qt(this.slide,t.rail?1:0,19,e),this.rise=qt(this.rise,s?1:0,14,e),this.tilt=qt(this.tilt,u,18,e);let f=(i.bank(t.x+.1,t.s)-i.bank(t.x-.1,t.s))*5;this.lean=o?o.angle-.045*t.turn*Math.cos(o.angle):qt(this.lean,s?t.turn*.09:Math.atan(f)-t.turn*.215,11,e);let d=Math.sin(t.time*5.3),m=Math.abs(t.turn),x=(1-this.rise)*(1-this.slide),g=t.turn*x,p=r?.yaw?et(r.yaw,-.68,.68):0,b=Au(s||r),y=b?.id,_=b?.weight||0,w=b?.theta||0,A=y&&y!=="barrel"?_:0,T=(s?.gripPose||r?.gripPose||0)*(1-A),P=r?.press||(s?.entryPress||0)*Math.exp(-13*(s?.t||0)),v=o?o.crouch:t.ramp?.pop?.32:0,S=s?Math.max(0,1-(s.t-s.kickTime)*2.8):0,C=y==="hand"||y==="super"||y==="rocket",L=Number.isFinite(t.squat)?t.squat:0,U=et(.13+t.tuck*.41+m*.21+.42*this.rise+.37*T+.63*L+v+Math.abs(P)*.22+S*.18-(C?.49:.11)*_,0,1),V=Math.sin(t.crash/.72*Math.PI),X=this.slide,H=(o?1.78-t.turn*1.29:2.01-t.turn*.97)+.085*Math.sin(t.time*1.6)+t.brake*.78,K=o?.angle||0;if(this.root.position.set(i.center(t.s)+t.x-.066*Math.sin(K),i.slope(t.s)+t.h+.056*Math.cos(K),-t.s),t.rail?.stunt)this.onTrack(t),this.slope.rotation.x=this.roll.rotation.z=0;else{let O=-a+(r?.yaw||(s?.railYaw?s.railYaw*Math.exp(-10*s.t):0));this.root.rotation.set(0,O,0),this.slope.rotation.x=this.tilt,this.roll.rotation.z=this.lean}let z=y==="barrel"?w:y==="vortex"?w*2:0,Q=s?.spin.duration&&s?.flip.duration?Math.sin(s.flip.angle*.5)*.53:0;this.center.rotation.set((s?.flip.angle||0)+V*1.28+(y==="vortex"?.82*_:0),0,T*.34*(1-X)+this.rise*.13*Math.sin((s?.t||0)*4)-V*.52+z+Q,"ZXY"),this.center.position.y=.84-V*.36,this.frame.rotation.z=P*.45,this.frame.position.x=P*.26,this.frame.position.y=-.84+Math.abs(Math.sin(P*.45))*.65,this.spin.rotation.y=he(H,Math.PI-.08,t.rail?.loop?X*.21:X)+(s?.spin.angle||r?.spin.angle||0)+this.rise*(.35+T*.31)+V*1.4+(y==="vortex"?w:0);let{rig:J,deck:lt}=this;lt.position.set(0,0,0),lt.rotation.set(0,0,0,"YXZ"),J.position.set(0,0,0),J.rotation.set(0,0,0,"ZXY");let Et=0;if(y==="barrel")this.spin.rotation.y+=.42*_;else if(y==="kick")lt.position.y=-.32*_,lt.rotation.x=w*2,lt.rotation.z=.19*_,J.position.y=.19*_;else if(y==="heli")lt.position.y=-.31*_,lt.rotation.y=w*3,J.position.y=.21*_;else if(y==="orbit")lt.position.set(Math.sin(w)*1.17*_,(.63+.23*Math.sin(w*2))*_,Math.cos(w)*1.19*_),lt.rotation.set(w*2,w,.59*Math.sin(w),"YXZ"),J.position.y=.17*_;else if(y==="super")J.rotation.z=-1.49*_,J.position.set(-1.08*_,1.11*_,0),lt.position.set(.99*_,.54*_,.1*_),lt.rotation.z=.1*_;else if(y==="hand"){let O=b.t,Y=Zt(et(Math.min(O,1-O)*3.13,0,1)),ut=O<.5?Y*Math.PI:ai-Y*Math.PI;J.rotation.z=ut,J.position.set(.924*Math.sin(ut),.924*(1-Math.cos(ut))+.25*Math.sin(ut)**2,0),Et=Y}else y==="rocket"?(J.position.set(-.26*_,.21*_,0),J.rotation.z=.15*_,lt.position.set(.59*_,.76*_,.15*_),lt.rotation.z=1.51*_):y==="vortex"&&(lt.position.y=-.26*_,lt.rotation.y=-w*2,lt.rotation.x=w*2,J.position.y=.18*_);let Yt=.88-.31*U+.009*d,$t=-.075-.115*U+t.turn*.046,Ft=-.012-g*.079-t.brake*.09;this.body.position.set(Ft,Yt,$t),this.body.rotation.set(.24+.46*U+t.turn*.073-.28*Et,.53-.22*T-.46*Et+g*.13,-.09-g*.16+p*.18,"YXZ"),this.head.rotation.set(-.19-.34*U,.74-t.turn*.29+p*.34,.04-t.turn*.075,"YXZ"),this.body.updateMatrix();for(let O of this.limbs){let Y=O.s;O.hip.set(Ft+.138*Y,Yt-.015,$t-.061*Y),O.knee.set(.292*Y+Ft*.44,Yt*.45+.164,.114+.168*U-.09*Y),jl(O.top,O.hip,O.knee),jl(O.calf,O.knee,O.ankle);let ut=s?.grip==="Melon"||s?.grip==="Stalefish",At=s?.grip==="Tail grab"||s?.grip==="Nose grab",pt=(s?.grip==="Tail grab"||s?.grip==="Melon"?-1:1)===Y?T:0,Ht=.154*X+.14*this.rise;O.shoulder.set(.216*Y,.377,0).applyMatrix4(this.body.matrix),O.wrist.set(he(Y*(.59+Ht-t.tuck*.28)-.15*t.tuck-.105*m,(At?.8:.06)*Y,pt),he(Yt+.017+.069*d*Y+.14*t.turn*Y+Ht*1.93+p*Y*.21+(Y<0?.21*T:0)-.09*t.tuck,.08,pt),he(Y<0?.087:.25,ut?-.174:.185,pt)),Et&&O.wrist.lerp(Ki.set(.31*Y,1.672,0),Et),y==="super"&&Y===1&&O.wrist.lerp(Ki.set(.6,1.78,.16),_),y==="rocket"&&Y===1&&O.wrist.lerp(Ki.set(.723,1.19,.16),_),Ki.subVectors(O.wrist,O.shoulder);let ye=Ki.length();Ki.normalize(),O.elbow.set(Y*(.47+.27*pt),-.61+t.tuck*.34+Et,.42*pt-.72),O.elbow.addScaledVector(Ki,-Ki.dot(O.elbow)).normalize();let I=Math.sqrt(Math.max(4e-4,.342**2-(ye*.5)**2));O.elbow.multiplyScalar(I).addScaledVector(O.shoulder,.49).addScaledVector(O.wrist,.51),jl(O.upper,O.shoulder,O.elbow),jl(O.lower,O.elbow,O.wrist),O.glove.position.copy(O.wrist),O.glove.quaternion.copy(O.lower.quaternion)}}};var a1=[["Spin","Z","Hold for more rotations. Steer left to spin the other way.",{spin:1}],["Backflip","X","Tuck and flip backwards. Hold X for doubles and triples.",{flip:1}],["Frontflip","V","Tip over the nose. Hold V to keep flipping forward.",{flip:-1}],["Indy","C","Reach between your boots. Hold the grab for more points.",{grab:"Indy"}],["Tail grab","\u2190 C","Steer left and reach back for the tail.",{grab:"Tail grab"}],["Nose grab","\u2192 C","Steer right and reach for the nose of the board.",{grab:"Nose grab"}],["Melon","\u2191 C","Tuck and use your front hand to grab the heel edge.",{grab:"Melon"}],["Stalefish","\u2193 C","Brake and grab the heel edge with your back hand.",{grab:"Stalefish"}]],l1=Pn.map((n,t)=>[n.name,String(t+1),n.hint,{special:n.id}]),c1=[["Cork","Z X","Spin and backflip together. Hold both to add more turns.",{spin:1,flip:1}],["Misty","Z V","Combine a spin and a frontflip to pitch forward off axis.",{spin:1,flip:-1}],["Rodeo","\u2190 Z X","Steer left, spin and backflip together for a reverse cork.",{spin:-1,flip:1}],["McTwist","\u2190 Z V","Steer left and mix a reverse spin with a frontflip.",{spin:-1,flip:-1}],["Rewind flip","X \u2192 V","Tap X, then tap V in the same jump to reverse your rotation.",{rewind:!0}],["Grabbed cork","Z X C","Hold a grab during a cork. Change direction to switch grabs.",{spin:1,flip:1,grab:"Indy"}],["Orbit spin","Z 4","Spin while your board circles you. Tap another number to queue a move.",{spin:1,special:"orbit"}],["Vortex misty","Z V 8","Stack a forward flip, a spin and a vortex. Tap Space in the air to go higher.",{spin:1,flip:-1,special:"vortex"}]],Zh=[["Boardslide","Auto","Ride straight onto the rail. The board turns sideways and lines up for you.",{}],["Rail 360","Z","Spin a full turn without leaving the rail. Hold for a second rotation.",{spin:1}],["Tail press","X","Balance on the tail and lift the nose. Hold X to flip as you leave.",{press:1}],["Nose press","V","Shift your weight forward to press the nose. Try switching to X halfway.",{press:-1}],["Grab slide","C","Crouch low to grab the edge of your board while sliding.",{grab:"Indy"}],["Handplant","B","Kick up onto your hands. Pop off early to finish the move in the air.",{special:"hand"}],["Inverted 360","Z B","Spin while upside down on a rail. The rotation carries into your jump.",{special:"hand",spin:1}],["Press to flip","X Space","Hold a tail press and tap Space to pop into a backflip.",{press:1,pop:!0}]],Hd=[["Basics",a1,"Tap once or hold to repeat. Your board levels out to land."],["Wild",l1,"Hold B to chain wild tricks or tap the numbers in any order."],["Combos",c1,"Mix moves on one jump. Tap Space in the air for a second boost."],["Rails",Zh,"Steer onto a rail to slide. Use Space to launch and finish your combo in the air."]],h1=[...Hd.slice(0,3),["Rails",[["Gap grind","G","Tap G on the wall to catch the lit rail. Ride off for a backflip into the next pipe.",{gap:!0,pop:!0}],["Rail hop","G","Tap G on a rail to flip onto the pink line. Aim with \u2190 or \u2192. A gold hop clears an extra crossing.",{gap:!0,hop:!0,pop:!0}],...Zh.slice(1,3),...Zh.slice(4,-1),["Nose to flip","V Space","Press V on the rail, then hit Space on gold to launch a frontflip.",{gap:!0,press:-1,pop:!0,flip:-1}]],"Holding G? Tap Space to hop. Release G and tap Space to drop into the next pipe."]],u1={center:()=>0,slope:()=>0,bank:()=>0},f1={s:-5,len:10,curve:!1};function Kh(n=!1,t=!1){let e=new ei;function i(s,r,o,a,l=0,c=6.5,h=0){let u=new Ce(new qn(r,o,c),new xe({color:s}));u.position.set(l,a,h),e.add(u)}i(t?"#bb1b81":n?"#15617d":"#6639d8",1.26,.35,-.24),i("#091832",1.28,.1,-.05);for(let s of[-1,1])i(t?"#ff69cb":n?"#47ffdb":"#ffe31e",.14,.021,.004,s*.57);return n&&!t&&i("#ffd610",1.29,.18,-.07,0,1.82,-2.34),e}var Po=n=>ai*(n*.55+Zt(n)*.45),Jh=class{constructor(t){this.canvas=document.createElement("canvas"),this.canvas.setAttribute("aria-hidden","true"),this.draw=new Er(this.canvas),this.draw.setSize(560,346),this.scene=new bs,this.scene.fog=new vs("#b5ddf8",32,120);let e=new Kn(16777215,1);e.position.set(5,8,-4),this.scene.add(e),this.sky=new Image,this.sky.src=t;let i=new Le(this.sky);i.repeat.set(.69,.93),i.offset.set(.14,.055),this.scene.background=i,this.camera=new Xe(36,560/346,.05,28),this.camera.position.set(.5,1.22,-4.91),this.camera.lookAt(0,.81,0),this.rider=new Rr(this.scene),this.ride=new $s(u1),this.flight=jo("xl",!1),this.grind=Ln(),this.rail=Kh(),this.gap=Kh(!0),this.target=Kh(!0,!0),this.scene.add(this.rail,this.gap,this.target)}render(t,e,i){if(!this.sky.naturalWidth)return;let s=et((e-.105)/.79,0,1),r=t.hop?0:t.gap?.21:0,o=t.hop?.23:t.gap?.55:.29,a=t.hop?.77:1,l=s<r,c=!!t.pop&&s>o&&(s<a||!t.hop),h=i&&!c&&!l,u=this.ride;if(u.rail=h?f1:null,u.grind=h?this.grind:null,u.air=h?null:this.flight,this.rider.slide=h?1:0,this.rider.rise=h?0:1,this.rail.visible=i&&!t.gap,this.gap.visible=!!t.gap,this.target.visible=!!t.hop,this.gap.position.set(0,0,0),this.gap.rotation.y=0,t.hop){let m=Zt(et((s-o)/(a-o),0,1)),x=(s-.5)*7.4;this.gap.rotation.y=.42,this.target.rotation.y=-.42,this.gap.position.set(Math.tan(.42)*(x+3.8)-m*3.4,0,x+3.8),this.target.position.set(-Math.tan(.42)*(x-3.8)+(1-m)*3.4,0,x-3.8)}else t.gap&&(this.gap.position.z=6.5*((s-r)/(o-r)-.5));l?s/=r:c?s=(s-o)/(a-o):t.gap&&(s=et((s-r)/(o-r),0,1)),this.rail.position.z=c?6.9*s:0,u.h=l||c?Math.sin(s*Math.PI)*(t.gap?1:.7):0,this.camera.position.set(t.gap?3.65:i?1.92:.5,(i?1.72:1.22)+u.h,t.gap?-3.86:-4.91),this.camera.lookAt(0,(i?.75:.81)+u.h,0);let f=h?u.grind:u.air;h?f.press=(t.press||0)*Zt(Math.min(1,s*(t.pop?6:4),t.pop?1:(1-s)*4)):f.entryPress=c&&t.press||0;let d=t.rewind?s<.5?Po(s*2):-Po(s*2-1):(t.flip||0)*Po(s);f.spin.angle=(t.spin||0)*Po(s),f.spin.duration=t.spin?1:0,h||(f.flip.angle=l?0:c?(t.flip||1)*Po(s):d,f.flip.duration=f.flip.angle?1:0),f.grip=t.grab,f.gripPose=t.grab?Zt(Math.min(1,s*4,(1-s)*4)):0,f.special=In[t.special],f.specialTime=s,f.specialLength=1,f.t=c?s:e*ai/4,u.time=e*ai/4,this.rider.update(this.ride,1/30),this.draw.render(this.scene,this.camera)}},Cr;function Vd(n,t,e=!1){let i=e?h1:Hd;Cr??(Cr=new Jh(n("clouds.webp")));let s=w=>document.getElementById(w),r=s("bookTabs"),o=s("bookList"),a=s("screen"),l=s("bookMotion"),c=s("previewTime");a.prepend(Cr.canvas);let h=1,u=0,f,d,m,x=!t.lowMotion;function g(){Cr.render(i[h][1][u][3],f,h===3),c.style.transform="scaleX("+f+")"}function p(w){x&&w-d>=1e3/40&&(f=(f+Math.min(w-d,100)/(h===2||h===3?2640:2150))%1,d=w,g()),x&&(m=requestAnimationFrame(p))}function b(w){u=w;let[A,T,P]=i[h][1][u];s("previewName").textContent=A,s("previewKeys").textContent=T,s("previewDesc").textContent=P,[...o.children].forEach((v,S)=>v.setAttribute("aria-pressed",S===u)),f=x?0:.45,d=performance.now(),g()}function y(w,A=0){h=w;let[,T,P]=i[h];[...r.children].forEach((v,S)=>v.setAttribute("aria-pressed",w===S)),s("bookHint").textContent=P,o.innerHTML=T.map(([v,S])=>`<button><span>${v}</span><kbd>${S}</kbd></button>`).join(""),[...o.children].forEach((v,S)=>v.onclick=()=>b(S)),b(A)}function _(){l.setAttribute("aria-label",x?"Pause demo":"Play demo"),l.innerHTML=`<svg><use href="#i-${x?"pause":"play"}"/></svg>`,cancelAnimationFrame(m),d=performance.now(),x&&(m=requestAnimationFrame(p))}return l.onclick=()=>{x=!x,_()},r.innerHTML=i.map(([w])=>"<button>"+w+"</button>").join(""),[...r.children].forEach((w,A)=>w.onclick=()=>y(A)),Cr.sky.onload=g,e?y(3):y(1,3),_(),{stop(){cancelAnimationFrame(m),Cr.sky.onload=null},key(w){let A=Number(w.match(/^(?:Digit|Numpad)([1-8])$/)?.[1]),T=["KeyZ","KeyX","KeyV","KeyC"].indexOf(w);if(e&&w==="KeyG")y(3);else if(A)y(1,A-1);else if(T!==-1)y(0,T);else if(w==="KeyB")y(1,h===1?(u+1)%8:3);else if(w==="ArrowDown"||w==="ArrowUp")b((u+(w==="ArrowDown"?1:7))%8);else if(w==="ArrowLeft"||w==="ArrowRight")y((h+(w==="ArrowRight"?1:i.length-1))%i.length);else return!1;return!0}}}var Xd=Math.round(5/Ii),Us=3*Xd+1,Gd=(n,t)=>Object.assign(Object.create(Object.getPrototypeOf(n)),n,t),Wd=(n,t)=>t?.size===n.size?t:new Set(n);function qd(n,t){let{air:e,grind:i,pipe:s}=n;return Gd(n,{collected:Wd(n.collected,t?.course===n.course?t.collected:null),flow:n.flow&&{...n.flow},taps:{...n.taps},spent:{...n.spent},stats:{...n.stats},bank:{...n.bank},parkStats:n.parkStats&&{...n.parkStats},ramp:n.ramp&&{...n.ramp},air:e&&{...e,spin:{...e.spin},flip:{...e.flip},grabs:e.grabs.slice(),tricks:e.tricks.slice(),queue:e.queue.slice(),...e.approach&&{approach:{...e.approach}}},grind:i&&{...i,spin:{...i.spin},moves:i.moves.slice(),...i.incoming&&{incoming:{...i.incoming,queue:i.incoming.queue.slice()}}},pipe:s&&Gd(s,{visited:Wd(s.visited,t?.pipe?.visited)})})}var Ql=class{constructor(t,e){this.buffer=new Array(Us),this.head=-1,this.size=0,this.record(t,e)}get steps(){return Math.min(Xd,this.size-1)}at(t){return this.buffer[(this.head-Math.min(this.size-1,Math.max(0,t))+Us)%Us]}record(t,e){if(t.finished)return;let i=qd(t,this.buffer[this.head]?.ride);this.head=(this.head+1)%Us,this.size=Math.min(Us,this.size+1),this.buffer[this.head]={ride:i,start:e.start.slice(),flight:e.flight,flightEnd:e.flight?.length,last:e.last,lastEnd:e.last?.frames.length,best:e.best,bestEnd:e.best?.frames.length,remaining:e.remaining}}restore(t,e){let i=this.steps;if(!i)return 0;let s=this.at(i);Object.assign(t,qd(s.ride)),e.start=s.start.slice(),e.flight=s.flight,e.last=s.last,e.best=s.best,e.remaining=s.remaining,e.flight&&(e.flight.length=s.flightEnd),e.last&&(e.last.frames.length=s.lastEnd),e.best&&(e.best.frames.length=s.bestEnd);for(let r=0;r<i;r++)this.buffer[this.head]=void 0,this.head=(this.head+Us-1)%Us;return this.size-=i,i*Ii}};function d1(n){let{course:t,s:e,x:i,h:s,vh:r,time:o,turn:a,squat:l,brake:c,tuck:h,rail:u,air:f}=n,d=n.ramp?{...n.ramp}:null,m=f&&{t:f.t,hop:f.approach?.hop,railYaw:f.railYaw,kickTime:f.kickTime,grip:f.grip,gripPose:f.gripPose,spin:{...f.spin},flip:{...f.flip},special:f.special,specialTime:f.specialTime,specialLength:f.specialLength,boosted:f.boosted,transfer:f.transfer,alley:f.alley,combo:f.combo,move:f.move,entryPress:f.entryPress},x=n.grind&&{...n.grind,moves:[...n.grind.moves],spin:{...n.grind.spin}},g=n.pipe&&{angle:n.pipe.angle,crouch:n.pipe.crouch,height:n.pipe.height,direction:n.pipe.direction,lane:n.pipe.lane};return{course:t,s:e,x:i,h:s,vh:r,time:o,turn:a,squat:l,brake:c,tuck:h,rail:u,air:m,grind:x,ramp:d,pipe:g,preview:n.flow?.next,crash:0}}var tc=class{constructor(){this.start=[],this.flight=null,this.last=this.best=null,this.remaining=0}event(t,e){t==="jump"||t==="stunt"?(this.flight=this.start,this.start=[],this.remaining=0):t==="crash"?(this.start=[],this.flight=null,this.remaining=0):t==="score"&&e.moves&&this.flight?.length&&(this.last={frames:this.flight,...e},(!this.best||this.last.pts>this.best.pts)&&(this.best=this.last),this.flight=null,this.remaining=e.wall?85:34)}record(t){if(t.crash||t.finished&&!this.remaining)return;let e=d1(t);(t.air||t.rail?.bridge||t.rail?.stunt)&&this.flight?this.flight.push(e):(this.flight=null,this.start.push(e),!t.rail&&this.start.length>(t.pipe?100:28)&&this.start.shift(),this.remaining>0&&(this.last.frames.push(e),this.remaining--))}},Ye=n=>document.getElementById(n),Yd=["Orbit","Side","Chase"],jh=[.25,.5,1],p1=["\xBC\xD7","\xBD\xD7","1\xD7"],$d=(n,t)=>{n.textContent!==t&&(n.textContent=t)},ec=class{constructor(t,e,i,s){this.mountain=t,this.clip=e,this.side=e.stunt?.hand||(e.wall?-e.wall.side:e.frames[0].x>0?-1:1),this.exit=s,this.camera=t.settings.lowMotion?1:0,this.speed=1,this.time=0,this.duration=(e.frames.length-1)*Ii,this.scrub=Ye("timeline"),this.scrub.max=e.frames.length-1,this.scrub.oninput=()=>{this.pause(),this.seek(this.scrub.valueAsNumber*Ii)};let r=e.wall?.transfer,o=e.wall?.rail?.rails;Ye("filmName").textContent=e.stunt?e.stunt.name:e.gap?e.gap.name+" \xB7 "+e.gap.width+" m":r?"Pipe "+(r.from+1)+" \u2192 "+(r.to+1)+" \xB7 "+(o>1?o+" rails":r.rail?r.rail.name:r.distance+" m"):i?"Best trick":"Last trick",Ye("filmPoints").textContent="+"+e.pts.toLocaleString("en-US");let a=Ye("filmParts");a.textContent=Vr(e.parts).join(" + "),a.classList.toggle("long",a.textContent.length>130),a.scrollTop=0,Ye("filmStats").textContent=e.moves+(e.moves===1?" move":" moves")+"  \xB7  "+e.time.toFixed(2)+" s air"+(e.wall?"  \xB7  "+e.wall.above.toFixed(1)+" m":""),Ye("exitReplay").onclick=s,Ye("replayPlay").onclick=()=>this.toggle(),Ye("angle").onclick=()=>this.view(),Ye("rate").onclick=()=>this.rate(),this.mountain.beginReplay(),this.buttons(),this.seek(0),this.play(),Ye("replayPlay").focus({preventScroll:!0})}buttons(){let t=this.playing?"Pause replay":"Play replay";Ye("replayPlay").setAttribute("aria-label",t),Ye("replayPlay").innerHTML=`<svg><use href="#i-${this.playing?"pause":"play"}"/></svg>`,Ye("angleName").textContent=Yd[this.camera],Ye("rate").textContent=p1[this.speed],Ye("rate").setAttribute("aria-label","Playback speed, "+jh[this.speed]+" times")}seek(t){this.time=et(t,0,this.duration);let e=Math.round(this.time/Ii);this.scrub.value=e,this.scrub.style.setProperty("--progress",this.time/this.duration*100+"%"),this.scrub.setAttribute("aria-valuetext",this.time.toFixed(2)+" seconds");let i=this.clip.frames[e],s=i.air,r=i.grind?Gr(i.grind,!0).join(" + ")||"Boardslide":"";i.rail?.stunt&&(r=i.rail.name+" \xB7 "+Math.floor(i.grind.distance)+" m"+(r==="Boardslide"?"":" \xB7 "+r)),i.rail?.bridge&&(r=i.rail.name+" \xB7 "+Math.floor(i.grind.distance)+" m \xB7 "+r),s&&(r=[Ws(s,!0),s.gripPose>.26?s.grip:"",s.special?.name].filter(Boolean).join(" + "),s.hop&&(r=(r?r+" \u2192 ":"Hop to ")+s.transfer.rail.name),!r&&s.transfer&&(r=s.transfer.steps===2?"Double transfer":"Transfer"),r||(r=s.combo?"Landing":"Takeoff")),$d(Ye("filmMove"),r),$d(Ye("filmClock"),this.time.toFixed(2)+" s"),this.mountain.renderReplay(i,this.time/this.duration,this.camera,this.side,this.clip.wall?.transfer,this.clip.stunt)}view(){this.camera=(this.camera+1)%Yd.length,this.buttons(),this.seek(this.time)}rate(){this.speed=(this.speed+1)%jh.length,this.buttons()}play(){if(this.playing)return;this.time>=this.duration&&(this.time=0),this.playing=!0,this.buttons();let t=performance.now(),e=i=>{if(!this.playing)return;let s=this.time+et(i-t,0,100)*.001*jh[this.speed];t=i,this.seek(s),s>=this.duration?this.pause():this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}pause(){this.playing=!1,cancelAnimationFrame(this.raf),this.buttons()}toggle(){this.playing?this.pause():this.play()}key(t){let e=t.code;if(!(e==="Tab"||e==="Enter"||e==="NumpadEnter")){if(t.preventDefault(),e==="ArrowLeft"||e==="ArrowRight"){this.pause(),this.seek(this.time+(e==="ArrowLeft"?-.075:.075));return}t.repeat||((e==="Escape"||e==="KeyY")&&this.exit(),(e==="Space"||e==="KeyP")&&this.toggle(),e==="KeyC"&&this.view(),e==="KeyS"&&this.rate(),(e==="Home"||e==="End")&&(this.pause(),this.seek(e==="Home"?0:this.duration)))}}close(){this.pause();for(let t of["exitReplay","replayPlay","angle","rate"])Ye(t).onclick=null;this.scrub.oninput=null,this.mountain.endReplay()}};var Pr="#263448",m1="#c4d4e7",ic="#ffbf0b",g1="#62ffdc",Kd={front:"#63758a",side:"#3f4856",top:"#d2dfed"},es=25;function Io(n,t,e){let{x:i,s,h:r}=_i(t,e),{dx:o}=ia(t,e),a=1/Math.hypot(1,o);return(l,c=0)=>[i+l*a,n.slope(s)+r+c,-s+l*o*a]}function x1(n,t,e){let i=Io(t,e,0),s=Me(e.color,Pr,.34),r=t.bank(e.mid),o=zt.gap/2-(zt.radius-r)/1.75-.04,a=(c,h)=>{let{x:u,h:f,s:d}=_i(e,c),m=u-e.mid+(f-r)*.49+h*.49,x=Math.max(-o,Math.min(m,o));return[e.mid+x,r+t.slope(d)+.034,-d]},l=Me(t.shadeDeep,"#647b99",.75);for(let c=1;c<=es;c++){let h=c/es,u=(c-1)/es,f=Io(t,e,h),d=u>=yi,m=.23+.23*Math.cos((h-.5)*8+e.dir);n.quad(i(-.34),i(.34),f(.34),f(-.34),d?"#fbae16":Me(Pr,"#9fb5c5",m));for(let x of[-1,1]){let g=x*.34,p=x*.44,b=x===1?m1:"#f4f7ff";n.quad(i(g),i(p,-.075),f(p,-.075),f(g),d?"#ffec8b":b),n.quad(i(p,-.075),i(g,-.42),f(g,-.42),f(p,-.075),d?ic:s)}if(c===1||c===es){let x=c===1?i:f;n.quad(x(-.44),x(.44),x(.34,-.42),x(-.34,-.42),d?ic:Pr)}n.quad(a(u,-1),a(u,1),a(h,1),a(h,-1),l),i=f}for(let c of[.04,.28,.5,.72,.96]){if(e.dir<0&&c===.5)continue;let{x:h,s:u,h:f}=_i(e,c),d=t.slope(u)+t.bank(h),m=t.slope(u)+f-.31;n.box(h,(m+d)*.5,-u,.28,m-d,.3,Kd),n.box(h,d+.08,-u,.83,.34,.82,Pr);let x=m-.24;n.quad([h-.3,x,-u+.18],[h+.3,x,-u+.18],[h+.39,m,-u+.18],[h-.39,m,-u+.18],Kd.side)}}function Zd(n,t,e,i,s){for(let r=0;r<n.pipes-1;r++){let o=new ce;for(let a=t/Pi;a<(t+e)/Pi;a++)for(let l of[-1,1])x1(o,n,ea(n,r,a,l));o.mesh(i,s)}}function Jd(n,t,e,i=!1){let s=i?"#ff52c6":g1,r=new ce,o=Io(n,t,0);for(let a=1;a<=es;a++){let l=Io(n,t,a/es),c=!i&&(a-1)/es>=yi,h=c?ic:s;r.quad(o(-.33,.018),o(.33,.018),l(.33,.018),l(-.33,.018),c?"#ffaf00":i?"#b40a85":"#075d99");for(let u of[-1,1]){let f=u*.34,d=u*.47;r.quad(o(f,.028),o(d,.01),l(d,.01),l(f,.028),h),r.quad(o(d,.01),o(d,-.24),l(d,-.24),l(d,.01),c?"#fffdbc":s)}if(a%2===0){let u=Io(n,t,(a-.5)/es),f=c?Pr:"#f7ffff";r.tri(o(-.31,.051),o(.31,.051),u(0,.051),f)}o=l}if(i){let a=n.slope(t.s)+_i(t,0).h;for(let l=0;l<2;l++){let c=(h,u)=>[t.x+h,a+2.42+l*.89+u,-t.s];for(let h of[-1,1])r.quad(c(0,0),c(h*1.18,.55),c(h*1.18,.96),c(0,.42),l?"#fff1fb":s)}}for(let[a,l]of i?[[0,s]]:[[0,s],[yi,ic]]){let{x:c,h,s:u}=_i(t,a);for(let f of[-1,1]){let d=n.slope(u)+h,m=c+f*1.49;r.box(m,d+.35,-u,.18,1.65,.18,Pr),r.box(m,d+1.06,-u,.23,.99,.22,l),r.box(m,d+1.57,-u,.23,.12,.23,"#ffffff")}}return r.mesh(e)}var{radius:Do,flat:nn,rim:Tn,arc:Fi}=zt,si="#0c1b49",Lo="#3065db",_1="#c9edff",nc="#ffdd09",Qh=(n,t)=>t>0?n.flags:n.second;function Qd(){return ni(1024,128,(n,t,e)=>{n.fillStyle="#0e1947",n.fillRect(0,0,t,e),n.font="italic 900 112px Race,sans-serif",n.textAlign="right",n.fillStyle="white",n.fillText("POWDER",535,103),n.textAlign="left",n.fillStyle=nc,n.fillText("RUSH",545,103);for(let i of[-1,1])for(let s=0;s<3;s++){let r=t*.5+i*(321+s*49);Ve(n,s===0?nc:"#7eb8ff",[r-16,0,r+14,0,r-11,128,r-41,128])}})}function y1(n,t,e,i,s){let r=[0,4,nn],o=t.colors?24:32;for(let l=1;l<=o;l++)r.push(nn+(Fi-nn)*l/o);let a=r.map(l=>({...Ri(l),q:l}));for(let l of[-1,1]){let c=[...a];if(s.includes(l))for(let u of[2,6,12,25,45,72,130,240])c.push({x:Tn+u,h:t.bank(Tn+u),q:Fi+u,angle:0});let h;for(let u=e;u<=e+i;u+=t.colors?10:5){let f=c.map(({x:d,h:m,q:x,angle:g})=>{let p=Math.sin(g),b=.042*Math.sin(u*.45+x*.18)+.051*Math.cos(u*.103-x*.38),y=t.colors?l:-l,_=d>Tn?.19:.32+p*(y<0?.49:-.25)+.13*p**6,w=et((d-Tn-5)/20,0,1),A=w*(Math.cos(u*.14+x)*.57-.15),T=Me(t.snow,t.shade,et(_+b+w*.37,0,1));return[[l*d,t.slope(u)+m+A,-u],T,[x*l/16,u/16]]});if(h)for(let d=1;d<f.length;d++)for(let m of[h[d-1],h[d],f[d],f[d],f[d-1],h[d-1]])n.vertex(...m);h=f}}}function v1(n,t,e,i,s){let r=Qh(t,s),o=(l,c,h=.038)=>{let{x:u,h:f,angle:d}=Ri(l);return[s*(u-h*Math.sin(d)),t.slope(c)+f+h*Math.cos(d),-c]};function a(l,c,h,u=e,f=e+i){n.quad(o(l,u),o(l+c,u),o(l+c,f),o(l,f),h)}a(nn-.14,.19,"#7ab5f3"),a(nn+.22,.07,"#a6d0ff"),a(Fi-1.05,.15,Lo),a(Fi-.64,.63,r),a(Fi-.68,.06,si),t.colors&&(a(Fi-2.45,1.24,Me(r,t.shade,.14)),a(Fi-2.65,.21,si),a(nn+.39,.14,r)),a(zt.popLine-.28,.45,"#368fff"),a(zt.popLine+.21,.13,"#f0fcff");for(let l=e;l<e+i;l+=20){let c=t.colors?2:1;for(let h=nn;h<Fi-.9;h+=c){let u=Math.min(Fi-.9,h+c),d=h<=nn+1||h>=Fi-4?"#498af8":"#91c1ff";n.quad(o(h,l),o(h,l+.32),o(u,l+.32),o(u,l),d)}for(let h=0;h<5;h++){let u=l+h*4;a(Fi-1.52,.46,si,u,u+.17),a(nn-(h?.47:1.12),h?.3:.94,Lo,u,u+.16)}for(let h=0;h<3;h++){let u=nn+13.3+h*2.32,f=Me(h===2?r:Lo,t.shade,h===2?.12:.38),d=t.colors?3:8;for(let m=0;m<d;m++){let x=m/d,g=(m+1)/d,p=u-2.5*x,b=u-2.5*g;for(let y of[-1,1]){let _=l+10+y*x*3.54,w=l+10+y*g*3.54;n.quad(o(p,_,.062),o(b,w,.062),o(b+1.02,w,.062),o(p+1.02,_,.062),f)}}}if(!t.colors)for(let h=0;h<4;h++)a(.03,.15,"#87baf9",l+h*5,l+h*5+1.75)}}function b1(n,t,e,i,s,r){let o=Qh(e,r),a=(l,c,h)=>[r*(Tn+l),e.slope(h)+Do+c,-h];n.quad(a(0,.02,i),a(.7,.02,i),a(.7,.02,i+s),a(0,.02,i+s),o);for(let l=i;l<i+s;l+=10){let h=r>0?l+10:l,u=r>0?l:l+10;if(n.quad(a(4.45,-.09,h),a(4.45,-.09,u),a(4.45,1.29,u),a(4.45,1.29,h),si),n.quad(a(4.4,1.29,h),a(4.4,1.29,u),a(4.4,1.29+.12,u),a(4.4,1.29+.12,h),o),l/10%2===0)t.panel(a(4.4,.09,h),a(4.4,.09,u),a(4.4,1.24,u),a(4.4,1.24,h));else for(let f=0;f<7;f++){let d=l+f*1.36+.24;n.quad(a(4.39,.12,d),a(4.39,.12,d+.6),a(4.39,1.18,d+1.2),a(4.39,1.18,d+.6),f===3?nc:o)}if(n.pipe(a(4.36,0,l),a(4.36,1.41,l),.081,si,4),l/10%4===0){n.pipe(a(4.95,-.1,l),a(4.95,7.42,l),.062,si,4);let d=(m,x)=>a(4.95+m*.67,x,l+m*.81);n.quad(d(0,1.7),d(1.48,2.3),d(1.48,7.4),d(0,7.4),o);for(let m=0;m<3;m++){let x=m*.68+2.42;n.quad(d(.038,x),d(1.45,x+.69),d(1.45,x+.97),d(.038,x+.28),_1)}}}}function M1(n,t,e,i){let s=i*(Tn+10.7),r=t.slope(e)+Do,o=13.8,a=(c,h,u=0)=>[s+c,r+h,-e+u];n.pipe(a(0,-.9),a(0,o),.145,si,6),n.pipe(a(0,-.1),a(0,2.15),.43,Qh(t,i),6);for(let c of[-1,1])n.pipe(a(0,o-2.5),a(-.29*i,o,c*1.65),.072,si,5);let l=(c,h,u=0)=>a(c*.48-i*u,o+h,-i*c*.88+u*.5);n.quad(l(-2.29,-1.32),l(2.29,-1.32),l(2.29,1.32),l(-2.29,1.32),si);for(let c=0;c<5;c++)for(let h=0;h<3;h++){let u=(c-2)*.86,f=(h-1)*.8;for(let d of[0,1]){let m=d?.28:.39,x=(g,p)=>l(u+m*g,f+m*p,d?.09:.045);n.quad(x(-1,-1),x(1,-1),x(1,1),x(-1,1),d?"#fffbd3":"#a4ecff")}}}function S1(n,t,e,i,s){let r=(a,l,c)=>[i*(Tn+a),t.slope(e+c)+Do+l,-e-c],o=["#263072","#19c7fd","#ee306a","#3b4dab","#ff9039","#fff6ee","#6241cf"];for(let a=0;a<4;a++){let l=5.4+a*1.42,c=.75*a;n.quad(r(l,-.34,0),r(l,c,0),r(l,c,25),r(l,-.34,25),si),n.quad(r(l,c,0),r(l+1.43,c,0),r(l+1.43,c,25),r(l,c,25),"#687eb8");for(let h=0;h<23;h++){if(s()<.16)continue;let u=h*1.05+s()*.42+.35,f=c+.91+.28*s(),d=o[Math.floor(s()*o.length)],m=(x,g)=>r(l+.72,f+g,u+x);n.quad(m(-.26,-.73),m(.26,-.73),m(.32,.05),m(-.31,.05),d),n.quad(m(-.19,.05),m(.2,.05),m(.16,.44),m(-.16,.44),si),n.quad(m(-.19,.29),m(.18,.29),m(.16,.49),m(-.16,.49),s()>.5?nc:d),s()>.66&&n.quad(m(.18,0),m(.31,-.2),m(.57,.54),m(.46,.58),d)}}}function w1(n,t,e,i,s,r){let o=(a,l,c)=>[s*a,t.slope(l)+Do+c,-l];for(let a of[0,1]){let l=86+a*46,c=h=>{let u=h*.066+a*4+s,f=-6+a*6+Math.sin(u*.58)*3+Math.sin(u*1.31)*4.3+Math.sin(u*3.4)*1.76;return o(l+6*Math.sin(u),h,f)};for(let h=e;h<e+i;h+=5){let u=c(h),f=c(h+5),d=u[1]<f[1],m=o(l-24,h,-12-a*10),x=o(l-24,h+5,-12-a*10),g=d?.23:.09,p=.11+r()*.3,b=(w,A,T)=>w.map((P,v)=>P+(A[v]-P)*T),y=b(u,m,p),_=b(f,x,g);n.quad(m,y,_,x,d?"#5579c4":"#2654ac"),n.quad(u,f,_,y,d?"#d3e9ff":"#789eff")}}for(let a=0;a<i*86/80;a++){let l=65+r()*15,c=e+i*r(),h=t.bank(l)-Do-1.62,u=6+r()*9+Math.cos(c*.19)*2,f=u*(.21+r()*.08),d=o(l,c,h+u),m=o(l,c-f,h),x=o(l,c+f,h),g=r()>.5?"#274087":"#183071";n.tri(m,d,x,g),n.tri(m,o(l-f,c,h+.3),d,"#496dc0")}}function T1(n,t,e,i,s,r){let o=(u,f,d=0)=>[r*(Tn+u),e.slope(f)+e.bank(r*(Tn+u))+d,-f],a=Me(e.flags,si,.08),l=5.5/1.75,c=(u,f,d,m=0)=>n.quad(o(u,i,m),o(f,i,m),o(f,i+s,m),o(u,i+s,m),d);c(0,.26,a),c(.26,l,r===1?"#657992":"#45596f"),c(.32,.56,"#d5e4f4",.045),c(l,l+.38,si);let h=Me(e.shade,"#9daec4",.63);for(let u=i;u<i+s;u+=10){let f=l+.38,d=10;t.panel(o(f,u),o(d,u),o(d,u+10),o(f,u+10),h,[f*r/16,u/16],[d*r/16,u/16],[d*r/16,(u+10)/16],[f*r/16,(u+10)/16]),n.quad(o(.56,u,.055),o(.56,u+.14,.055),o(l,u+.14,.055),o(l,u,.055),"#34455d"),n.quad(o(.59,u,.06),o(.59,u+2.7,.06),o(.79,u+2.7,.06),o(.79,u,.06),a)}c(9.86,10,"#849ab5",.024)}var tu=n=>n.colors.map((t,e)=>E1(e+1,t));function E1(n,t){let e=ni(512,384,(i,s,r)=>{i.fillStyle=si,Ve(i,si,[52,0,510,0,460,384,2,384]),Ve(i,t,[64,13,495,13,448,370,17,370]);for(let o=0;o<4;o++){let a=44+o*40;Ve(i,si,[a,370,a+13,370,a+63,309,a+50,309])}i.fillStyle="#fff",i.font="italic 900 363px Race,sans-serif",i.textAlign="center",i.fillText(String(n).padStart(2,"0"),261,285);for(let o=0;o<3;o++){let a=248+o*52;Ve(i,"#ffec6b",[a,349,a+24,349,a+56,303,a+32,303])}});return new xe({map:e,side:fe,alphaTest:.42})}function A1(n,t,e,i,s,r,o){let a=new ce,l=(h,u,f=.042)=>[h,n.slope(u)+f,-u],c=(h,u,f,d,m)=>r.quad(l(h,f),l(h+u,f),l(h+u,d),l(h,d),m);for(let h=t;h<t+e;h+=40){a.panel(l(-3.32,h+12),l(3.32,h+12),l(3.32,h+20),l(-3.32,h+20));for(let u of[-1,1]){c(u*4.67,.17,h+4,h+28,n.flags),c(u*4.99,.07,h+8,h+24,Lo),c(u*1.4,.19,h+26,h+36,n.flags);for(let p=0;p<3;p++)c(u*5.48,.33,h+10+p*4,h+11+p*4,Lo);let f=(p,b)=>{let{x:y,h:_,angle:w}=Ri(p);return[u*(y-.068*Math.sin(w)),n.slope(b)+_+.068*Math.cos(w),-b]},d=h+15,m=u>0?d+4:d,x=m-u*4,g=Fi-8.17;for(let p=0;p<5;p++){let b=p/5,y=(p+1)/5,_=g+4*b,w=g+4*y;a.panel(f(_,m),f(_,x),f(w,x),f(w,m),"#fff",[0,b],[1,b],[1,y],[0,y])}}}o.lanes??(o.lanes=tu(n)),a.mesh(o.lanes[i],s)}function jd(n,t,e,i,s,r,o,a,l){let c=new ce,h=new ce,u=new ce,f=t*i,d=Oi(n.seed+t*6793);y1(h,n,f,i,a),n.colors&&A1(n,f,i,o,l,c,e);for(let m of[-1,1]){if(v1(c,n,f,i,m),!a.includes(m)){T1(c,h,n,f,i,m);continue}b1(c,u,n,f,i,m),w1(c,n,f,i,m,Oi(n.seed+t*413+m*13));let x=m===1?0:13;for(let p=7;p<i;p+=40)M1(c,n,f+p+x,m);let g=i<80;(t+m)%3!==0?S1(c,n,f+(g?6:14+x),m,d):r(c,n,m*45,f+(g?21:29+x),m);for(let p=0;p<i*18/80;p++){let b=f+i*d(),y=m*(43+d()*24);s(c,n,d,y,b,6+d()*13,!1)}}h.mesh(e.piste,l),c.mesh(e.static,l),c.forest?.mesh(e.pines,l),u.p.length&&u.mesh(e.banner,l)}function tp(n,t,e,i,s,r){let o=new ei;return n.pipes===1?(jd(n,t,e,i,s,r,0,[-1,1],o),o):(n.centers.forEach((a,l)=>{let c=new ei;c.position.x=a,o.add(c);let h=l===0?[-1]:l===n.pipes-1?[1]:[],u=d=>n.bank(a+d),f={...n,bank:u,floor:(d,m)=>n.slope(m)+u(d),flags:n.colors[l],second:n.colors[l]};jd(f,t,e,i,s,r,l,h,c)}),Zd(n,t*i,i,e.static,o),o)}var Uo="#12224b",eu="#faffff",ep="#16e6fb",ip="#ffdf11";function np(){return ni(1024,384,(n,t)=>{for(let[e,i]of["PIPE CITY","MEGA PARK"].entries()){n.save(),n.translate(0,192*e),n.fillStyle=Uo,n.fillRect(0,0,t,192),n.font="italic 900 152px Race,sans-serif",n.textAlign="center",n.fillStyle=eu,n.fillText(i,t/2,148,631);for(let s of[-1,1]){n.save(),n.translate(s<0?0:t,0),n.scale(-s,1);for(let r=0;r<3;r++){let o=r*48;Ve(n,r===2?ip:e?"#ff4081":ep,[o,0,o+32,0,o+70,96,o+32,192,o,192,o+38,96])}n.restore()}n.restore()}})}function sp(n,t,e,i,s,r){let o=s>0,a=o?0:i.tail.x,l=o?2:i.tail.lane,c=i.colors[l],{arc:h,flat:u,rim:f}=zt,d=(_,w,A=0)=>[_,i.floor(_,w)+A,-w],m=[0,4,u];for(let _=1;_<=24;_++)m.push(Ri(u+(h-u)*_/24).x);let x=[];for(let _ of i.centers)for(let w of[-1,1]){let T=_*w===i.centers.at(-1)?[2,6,12,25,45,72,130]:[.26,5.5/1.75,6,10];for(let P of[...m,...T.map(v=>v+f)]){let v=_-a+w*P,S=P>f?.41:.32+et((P-u)/zt.radius,0,1)*(w<0?.5:-.16);x.push({x:v,face:S})}}x.sort((_,w)=>_.x-w.x);let g;for(let _=s;_<=s+r;_+=4){let w=i.blend(_),A=[];for(let{x:T,face:P}of x){let v=et(T,-32,32),S=he(v,T,w),C=v===T?i.bank(T,_):he(i.bank(v,o?s:s+r),i.city.bank(T+a),w),L=.045*Math.cos(_*.24+S*.34)+.04*Math.sin(_*.11-S*.16),U=he(.19+et((Math.abs(T)-12)/6,0,1)*(T>0?.55:.09),P,w);A.push([[S,i.slope(_)+C,-_],Me(i.snow,i.shade,et(U+L,0,1)),[T/16,_/16]])}if(g)for(let T=1;T<A.length;T++)for(let P of[g[T-1],g[T],A[T],A[T],A[T-1],g[T-1]])t.vertex(...P);g=A}for(let _ of[-1,1]){for(let w=0;w<r;w+=4){let A=s+w,T=(v,S,C=.095)=>d(_*(he(15.6,7.86,i.blend(A+v))+S),A+v,C);n.quad(T(0,0),T(0,.33),T(4,.33),T(4,0),c),n.quad(T(0,.51),T(0,.63),T(4,.63),T(4,.51),Uo),w%12===0&&n.quad(T(0,-.45),T(0,-1),T(3,-1),T(3,-.45),ep);let P=(v,S)=>{let{x:C,angle:L}=Ri(S);return d(_*(C-.09*Math.sin(L)),A+v,.1)};for(let[v,S,C]of[[h-2.7,1.42,c],[h-.64,.63,Uo],[zt.popLine-.25,.39,"#428aff"]])n.quad(P(0,v),P(0,v+S),P(4,v+S),P(4,v),C)}for(let w=0;w<4;w++){let A=s+11+18*w,T=_*20.8,P=i.floor(T,A),v=(L,U,V=0)=>[T+_*L,P+U,-A+V],S=L=>L*.115,C=1.64;n.pipe(v(0,-1),v(S(9),9),.117,Uo,5),n.quad(v(S(1),1),v(S(1)+C,1.4),v(S(9)+C,9.4),v(S(9),9),Uo);for(let L=0;L<5;L++){let U=2.05+1.26*L;n.quad(v(S(U),U,.034),v(S(U)+C,U+.4,.034),v(S(U)+C,U+1.08,.034),v(S(U),U+.68,.034),L===4?ip:L%2?eu:c)}}for(let w=0;w<3;w++){let A=s+54+w*6,T=(P,v)=>d(_*P,A+v,.065);n.quad(T(.12,1.62),T(3.4,0),T(3.4,1.04),T(.12,2.68),w===2?c:"#2680ed")}}let p=s+31,b=p+12,y=o?.5:0;e.panel(d(-6.1,p,.072),d(6.1,p,.072),d(6.1,b,.072),d(-6.1,b,.072),eu,[0,y],[1,y],[1,y+.5],[0,y+.5])}var En="#132450",iu="#425f8c",rc="#f8fcff",R1="#ffbc08",rp="#fff25a",C1=n=>n.loop?["#f92c62","#940863","#ff7c3e"]:["#15ffe3","#1851e8","#91fcff"],Fs=(n,t,e=0)=>[n,t*fi+e,-t],sc=(n,t,e)=>[n.x+t*n.side[0]+e*n.up[0],fi*n.s+n.h+t*n.side[1]+e*n.up[1],-n.s+t*n.side[2]+e*n.up[2]];function ap(n,t,e){let{path:i,loop:s}=e,[r,o,a]=C1(e),l=s?2.54:.69,c=s?.63:.43,h=i.length-1,u=m=>(4.5-l)*hs(m.at),f=(m,x,g)=>sc(m,x+Math.sign(x)*Math.min(Math.abs(x)/l,1)*u(m),g);for(let m=0;m<h;m++){let x=i[m],g=i[m+1],p=(v,S=0)=>f(x,v,S),b=(v,S=0)=>f(g,v,S),y=(v,S,C,L,U)=>n.quad(p(v,S),p(C,L),b(C,L),b(v,S),U),_=x.at/e.length>=Cn,w=_?R1:r,A=Math.min(1,Math.max(0,.46+.46*x.up[1]-.22*x.up[0])),T=_?"#ffc417":s?Me("#839bcb","#fbffff",A):Me("#122058","#3b78af",A);if(s&&!_){let v=x.at/12,S=g.at/12;t.panel(p(-l),p(l),b(l),b(-l),T,[0,v],[.44,v],[.44,S],[0,S])}else y(-l,0,l,0,T);y(l,-c,-l,-c,m%9===0?iu:En);for(let v of[-1,1]){let S=v*l,C=S+v*(s?.38:.165);if(y(S,0,C,.045,w),y(C,.045,C,-.095,m%7===0?rc:_?rp:a),y(C,-.095,C,-c,_?"#ff8209":m%9===0?w:o),y(C,-c,S,-c,En),s&&y(S,-.64,v*(l-.47),-.99,m%9===0?r:"#213970"),m%8<3&&y(S-v*.15,.014,S-v*.28,.014,_?En:r),s&&m%4===0){let L=Math.min(m+4,h);n.quad(p(v*1.65,-.65),p(v*1.78,-.65),sc(i[L],v*.12,-1.19),sc(i[L],0,-1.19),iu)}}if(m%6===0||m===h-1){let v=s?l+.38:l+.165;n.quad(p(-v,-.12),p(v,-.12),p(v,-c),p(-v,-c),En)}if(m%7===1&&m+2<=h){let v=_?En:s?"#3263ce":rc,S=(C,L)=>f(i[m+2],C,L);for(let C of[-1,1]){let L=C*l*.51;n.quad(p(L,.041),b(L,.041),S(0,.041),b(0,.041),v)}}let P=(v,S)=>Fs(v.x+v.h*.29+S*(l+u(v)),v.s-v.h*.12,.067);n.quad(P(x,-1),P(x,1),P(g,1),P(g,-1),"#94b4e4")}let d=s?[.082,.123,.88,.92]:e.turns===2?[.115,.5,.885]:[.154,.846];for(let m of d){let x=i[Math.round(h*m)];if(!(x.h<.35))for(let g of[-1,1]){let p=x.x+g*(s?2:1.4);n.pipe(Fs(p,x.s,-.06),sc(x,g*l*.77,-c*.68),.17,iu,5),n.box(p,fi*x.s+.13,-x.s,.69,.27,.95,En)}}for(let m of[-1,1]){let x=m*4.9,g=(p,b,y=0)=>Fs(x+m*p,e.s+y,b);n.pipe(g(0,0),g(.58,6.5),.17,En,5),n.pipe(g(.08,.3),g(.58,6.1),.117,r,5),n.quad(g(.12,1.1),g(1.35,1.76),g(1.76,6.4),g(.53,5.9),o);for(let p=0;p<4;p++){let b=1.68+p*.95,y=.2+p*.077;n.quad(g(y,b,-.05),g(y+1,.5+b,-.05),g(y+1,.85+b,-.05),g(y,.35+b,-.05),p===3?rp:rc)}n.quad(g(0,.12,-18),g(-.28,.12,-18),g(-1.8,.12),g(-1.4,.12),r)}}var No=[0,3.5,11,26,50,85,152],is=[1,.956,.86,.715,.51,.27,0];function Ns(n,t,e){let i=No[e],s=n+t*351,r=Math.sin(s*.177)+.7*Math.sin(s*.097)+.45*Math.sin(s*.438),a=(1.6+Math.max(0,r+.7)**2*2.4)*(1-e/No.length)**3-i,l=41+r*3.8+i*(.56+.13*r);return Fs(t*l,n,a)}function op(n,t,e,i){let s=i?e.end:e.s,r=i?-1:1,o=i?"#3edcfc":"#fa4070",a=(h,u,f)=>Fs(h,s+f*r,u);function l(h,u){if(h<0||h>20)return Ns(s,Math.sign(h),u);let f=(h-10)/10,d=Math.cos(h*.78)*.67+Math.sin(h*1.7+.6),m=Math.sin(s*.12+h*2+u)*.6+d,x=No[u],g=Math.sqrt(x),p=f*(32+.33*x)+.52*g*m,b=g*(1.25+.86*m)+x*.12;return a(p,-x+g*d*.43,b)}for(let h=-1;h<=20;h++)for(let u=0;u<No.length-1;u++){let f=l(h,u),d=l(h+1,u),m=l(h+1,u+1),x=l(h,u+1),g=(h+1)/22,p=g+1/22,b=Math.sin(h*.7)>.36,y=u===0?"#fbf6ff":u>=4?"#b1a8cc":b?"#dcedff":"#b1cbf9";t.panel(f,d,m,x,y,[g,is[u]],[p,is[u]],[p,is[u+1]],[g,is[u+1]])}if(n.quad(a(-18,-.04,.035),a(18,-.04,.035),a(18,-.82,.89),a(-18,-.82,.89),o),!i)return;let c=(h,u,f)=>Fs(h,s+u,f);for(let h=-8;h<8;h++){let u=h*2;n.quad(c(u,0,.09),c(u+2,0,.09),c(u+2,1.3,.09),c(u,1.3,.09),h%2?En:o)}for(let h of[-1,1]){let u=h*14;n.pipe(c(u,1,-.2),c(u,1,7),.22,En,6);for(let f=0;f<3;f++)n.box(u,s*fi+3+f*1.23,-s-1,.69,.84,.68,f===1?rc:o);for(let f=0;f<5;f++){let d=8+f*5;n.quad(c(h*11,d,.1),c(h*8,d+2,.1),c(h*8,d+3,.1),c(h*11,d+1,.1),"#258dd9")}}}function lp(n,t,e,i,s,r,o,a,l,c){let h=i+s;for(let f of e.gaps)f.s>=i&&f.s<h&&op(n,t,f,!1),f.end>=i&&f.end<h&&op(n,t,f,!0);let u=(f,d)=>e.gaps.every(m=>f+d<m.s||f-d>m.end);for(let f of[-1,1]){let d=m=>Fs(f*32,m,e.bank(f*32,m));for(let m=i;m<h;m+=2){if(e.inGap(m+1))continue;let x=(m-i)/s,g=x+2/s;t.panel(d(m),d(m+2),Ns(m+2,f,0),Ns(m,f,0),"#f8faff",[x,1],[g,1],[g,.88],[x,.88]);for(let p=0;p<No.length-1;p++)t.panel(Ns(m,f,p),Ns(m+2,f,p),Ns(m+2,f,p+1),Ns(m,f,p+1),f>0?"#dbe4ff":"#a9bce8",[x,is[p]],[g,is[p]],[g,is[p+1]],[x,is[p+1]])}for(let m=0;m<17;m++){let x=i+(m+r())*s/17,g=f*(20.5+r()*9);u(x,6)&&(m%4===0?a(n,e,r,g,x,1.7+r()*1.7,3+r()*4.7):o(n,e,r,g,x,4+r()*9.5))}for(let m=0;m<4;m++){let x=i+m*20;!u(x,4)||e.gaps.some(g=>g.s>x&&g.s-x<32)||(l(n,e,f*17.65,x,-f,m%2?e.flags:e.second,m%2===1),u(x+8,9)&&c(n,e,f*16.5,f*16.69,x+1,14,e.second,.13))}}}var ns="#fffef6",Fe="#0b2343",P1="#ff4e16",Ir="#ffdf00";var te=(n,t,e,i=0)=>[n.center(e)+t,n.slope(e)+i,-e],hi=(n,t,e,i=0)=>[n.center(e)+t,n.floor(t,e)+i,-e];function up(){let n=new Le;return n.colorSpace=Be,n.wrapS=n.wrapT=Vn,n.anisotropy=4,n}function fp(){return ni(1024,128,(n,t,e)=>{n.fillStyle=Fe,n.fillRect(0,0,t,e);for(let i=0;i<32;i++)for(let s=0;s<4;s++)(i<9||i>22)&&(i+s)%2&&(n.fillStyle=ns,n.fillRect(i*32,s*32,32,32));n.fillStyle=Ir,n.textAlign="center",n.textBaseline="middle",n.font="italic 900 124px Race, sans-serif",n.fillText("FINISH",t/2,e/2-5,420)})}function I1(n,t,e){let i=t.megaPark?[-32,-27,-22,-20,-18,-17,-16,-15,-14,-13,-10,-5,0,5,10,13,14,15,16,17,18,20,22,27,32]:[-100,-60,-44,-32,-27,-22,-20,-19,-18,-17,-16,-15,-14,-13,-11,-8,-5,-2,1,4,7,10,12,13,14,15,16,17,18,19,20,22,27,32,44,60,100],s;for(let r=e;r<=e+Ie;r+=2){let o=i.map(a=>{let l=Math.abs(a),c=et((l-19)/8,0,1),h=et((l-12)/6,0,1),u=.052*Math.sin(a*.25+r*.09)+.04*Math.sin(a*.47-r*.26)+.036*Math.cos(r*.33+a*.06),f=t.megaPark?0:c*(Math.sin(a*.33+r*.071)*.86+.54*Math.cos(a*.36-r*.193)),d=.19+u*1.47+h*(a>0?.53:.06)+c*.17;t.index===1&&(d+=h*(a<0?.54:-.4));let m=Me(t.snow,t.shade,et(d,0,1));return[hi(t,a,r,f),m,[a/16,r/16]]});t.megaPark&&t.inGap(r-1)&&(s=null);for(let a=1;s&&a<i.length;a++)for(let l of[s[a-1],s[a],o[a],o[a],o[a-1],s[a-1]])n.vertex(...l);s=o}}function ko(n,t,e,i,s,r,o,a=.065){let l=Math.ceil(r/2);for(let c=0;c<l;c++){let h=s+c*r/l,u=s+(c+1)*r/l;n.quad(hi(t,e,h,a),hi(t,i,h,a),hi(t,i,u,a),hi(t,e,u,a),o)}}function Fo(n,t,e,i,s,r,o=!0){let[a,l,c]=hi(t,i,s,o?-.55:-1.35),h=r*(.188+e()*.068),u=e()<.5?.002:.502,f=u+.496,d=Math.sign(i)*(.37+e()*.51),m=Me(t.snow,t.shade,o?.035:e()*.51),x=n.forest??(n.forest=new ce),g=(_,w,A)=>{let T=(P,v)=>[a+P*_,l+v*r,c+P*w];x.panel(T(-1,0),T(1,0),T(1,1),T(-1,1),A,[u,0],[f,0],[f,1],[u,1])};if(g(h,h*d,m),Math.abs(i)<t.half&&!t.pipe&&g(-h*d,h,m),!o||Math.abs(i)>25)return;let p=Me(t.shade,t.snow,.46),b=r*(t.index===1?1.07:-.76),y=(_,w)=>hi(t,i+b*w,s-r*.36*w+h*_,.055);for(let _=0;_<4;_++){let w=_/4,A=w+.25;(n.details??(n.details=new ce)).panel(y(-1,w),y(1,w),y(1,A),y(-1,A),p,[u,w*.48],[f,w*.48],[f,A*.48],[u,A*.48])}}function nu(n,t,e,i,s,r,o){let[a,l,c]=hi(t,i,s,-1.42),h=e()>.46,u=h?.522:.002,f=h?.999:.517,d=n.details??(n.details=new ce),m=Me(t.snow,t.shade,.095),x=(g,p)=>[a+g*r,l+p*o,c+Math.sign(i)*g*r*.48];d.panel(x(-1,0),x(1,0),x(1,1),x(-1,1),m,[u,.51],[f,.51],[f,1],[u,1])}function oc(n,t,e,i,s,r,o=!1){let[a,l,c]=hi(t,e,i),h=o?4.8:2.17;n.pipe([a,l-.12,c],[a,l+h,c],o?.055:.035,Fe,4);let u=a+s*(o?.9:.88);if(o){let f=(d,m,x=.04)=>[a+s*d,l+m,c+x];n.quad(f(0,1.01),f(.82,1.36),f(.82,h-.03),f(0,h),r);for(let d=0;d<3;d++){let m=1.4+.61*d;n.quad(f(.02,m,.062),f(.82,m+.44,.062),f(.82,m+.64,.062),f(.02,m+.2,.062),ns)}}else n.tri([a,l+h,c],[u,l+h-.32,c-.16],[a,l+h-.63,c],r)}function cp(n,t,e,i,s){let[r,o,a]=hi(t,e,i,-1),l=(h,u,f)=>[r+h,o+u,a+f],c={front:"#87432a",side:"#602e29",top:"#af6a35"};n.box(...l(0,2,0),8,5.5,6,c);for(let h=0;h<7;h++)n.box(...l(0,.4+h*.7,0),8.1,.07,6.1,"#452733");n.box(...l(0,4.75,0),8.65,.25,6.42,Fe);for(let h of[1,-1])n.tri(l(0,7.23,3*h),l(-4,4.75,3*h),l(4,4.75,3*h),c.side),n.quad(l(0,7.45,4),l(0,7.45,-4),l(4.83*h,4.92,-4),l(4.83*h,4.92,4),h>0?t.snow:t.shade),n.quad(l(4.83*h,4.92,4),l(4.83*h,4.92,-4),l(4.83*h,4.51,-4),l(4.83*h,4.51,4),t.shade),n.quad(l(4.83*h,4.92,4),l(0,7.45,4),l(0,7.11,4),l(4.83*h,4.51,4),t.snow);n.box(...l(-2.2,6.8,-1),.82,2.6,.87,c),n.box(...l(-2.2,8.1,-1),1.04,.18,1.04,ns);for(let h=-1;h<2;h++){let u=t.index===0?"#ffed98":"#ffc733";n.box(...l(h*2.6,3.35,3.1),1.36,1.36,.15,Fe),n.box(...l(h*2.6,3.35,3.19),1.15,1.14,.14,u),n.box(...l(h*2.6,3.35,3.28),.074,1.23,.096,Fe),n.box(...l(-4.12*s,2.9,h*1.7),.21,1.67,.97,u)}}function dp(n,t,e,i,s,r,o){let a=(l,c)=>t(e+l*s,i+c*r);for(let l of[-1,1])n.quad(a(0,.95),a(.5*l,.5),a(.5*l,.12),a(0,.57),o)}function L1(n,t,e,i){let{x:s,s:r,w:o,len:a,mega:l}=e,c=r-a,h=e.gap?"#ff2861":e.xl?"#6521d1":l?t.flags:t.second,u=(d,m,x=0)=>te(t,d,m,cn(e,m)+x);for(let d=0;d<12;d++){let m=c+a*d/12,x=c+a*(d+1)/12,g=s-o*.5,p=s+o*.5,b=Me(t.snow,t.shade,.16+.2*d/12);i.panel(u(g,m,.04),u(p,m,.04),u(p,x,.04),u(g,x,.04),b,[g/16,m/16],[p/16,m/16],[p/16,x/16],[g/16,x/16]),d===11&&n.quad(u(g,x-.32,.058),u(p,x-.32,.058),u(p,x,.058),u(g,x,.058),h);for(let y of[-1,1]){let _=s+y*o*.5;n.quad(u(_,m,.055),u(_,x,.055),te(t,_+y*us,x,.005),te(t,_+y*us,m,.005),d===11?h:t.shadeDeep),n.quad(u(_,m,.064),u(_-y*.27,m,.064),u(_-y*.27,x,.064),u(_,x,.064),h),n.quad(u(_-y*.31,m,.065),u(_-y*.43,m,.065),u(_-y*.43,x,.065),u(_-y*.31,x,.065),ns),(d===2||d===6||d===9)&&n.quad(u(_-y*.02,m,.077),u(_-y*.27,m,.077),u(_-y*.27,m+.36,.077),u(_-y*.02,m+.36,.077),ns)}}let f=(d,m)=>u(d,m,.093);for(let d=0;d<(e.xl?4:l?3:2);d++)dp(n,f,s,r-5.56-2.52*d,o*.4,2.63,Me(h,t.shade,.15));for(let d of[-1,1])oc(n,t,s+d*(o/2+.28),r-.35,d,h,!0);for(let d of[-1,1]){let m=s+d*o*.5;n.tri(te(t,m,r),u(m,r,.055),te(t,m+d*us,r),t.shadeDeep)}n.quad(u(s-o/2,r,.04),u(s+o/2,r,.04),te(t,s+o/2,r),te(t,s-o/2,r),t.shadeDeep)}function D1(n,t,e){let{x:i,s,len:r}=e,o=(a,l,c)=>te(t,i+a,l,Ci(e,l)+c);for(let a=0;a<16;a++){let l=s+r*a/16,c=s+r*(a+1)/16,h=a===0||a===15?Ir:t.rail;(a%4===0||a===15)&&(n.pipe(te(t,i,l,-.22),o(0,l,-.1),.115,Fe,5),n.pipe(te(t,i-.58,l,.04),te(t,i+.58,l,.04),.103,Fe,5));for(let u of[-1,1])n.quad(o(.64*u,l,-.025),o(.64*u,c,-.025),o(.64*u,c,-.42),o(.64*u,l,-.42),h),n.quad(o(.64*u,l,0),o(.64*u,c,0),o(.64*u,c,-.08),o(.64*u,l,-.08),ns),n.quad(o(.44*u,l,.029),o(.44*u,c,.029),o(.64*u,c,.029),o(.64*u,l,.029),Ir);n.quad(o(-.64,l,0),o(.64,l,0),o(.64,c,0),o(-.64,c,0),a===0?Ir:Fe)}n.quad(o(-.64,s,0),o(.64,s,0),o(.64,s,-.42),o(-.64,s,-.42),t.rail),ko(n,t,i-.87,i+.7,s,r,t.shade);for(let a of[-1,1])n.quad(te(t,i+a*1.73,s-3.6,.08),te(t,i+a*1.73,s,.08),te(t,i+a*1.13,s,1.06),te(t,i+a*1.13,s-3.6,.07),t.shade);n.quad(te(t,i-1.16,s-3.6,.08),te(t,i+1.16,s-3.6,.08),te(t,i+1.16,s,1.06),te(t,i-1.16,s,1.06),t.rail)}function U1(n,t,e){let{x:i,s,len:r,w:o}=e,a=(l,c)=>te(t,l,c,.124);ko(n,t,i-o/2,i+o/2,s,r,"#0070db");for(let l=0;l<3;l++)dp(n,a,i,s+r*l/3,o*.73,3.7,Ir);for(let l of[-1,1])ko(n,t,i+o*l/2,i+o*l*.43,s,r,"#2df7ff",.13)}function hp(n,t,e,i){let{x:s,s:r,type:o}=i;o==="pine"?(Fo(n,t,e,s,r,i.height),n.pipe(te(t,s,r,.04),te(t,s,r,1.35),.44,P1,8)):(n.pipe(te(t,s-3.5,r,.49),te(t,s+3.5,r,.49),.54,"#783b28",8),n.pipe(te(t,s-3.42,r,.89),te(t,s+3.42,r,.89),.27,t.snow,8));let a=s,l=o==="pine"?1.15:.64,c=(h,u)=>te(t,a+h,r-(o==="pine"?1.72:.59),u+l);n.quad(c(-1,-.52),c(1,-.52),c(1,.52),c(-1,.52),"#ff4e24");for(let h=-1;h<=1;h++)n.quad(c(h*.6-.25,-.37),c(h*.6,-.37),c(h*.6+.27,.37),c(h*.6+.02,.37),Fe)}function N1(n,t,e){let i=t.length,s=(r,o,a=0)=>te(t,r,i+a,o);for(let r of[-1,1]){n.box(...s(19*r,8.1),1.12,14,1.3,Fe),n.box(...s(19*r,5.1),1.44,8.25,1.46,t.flags);for(let o=0;o<4;o++)n.box(...s(19*r,4.2+o*1.28),1.5,.46,1.55,ns);for(let o=0;o<7;o++)oc(n,t,(16+o*.55)*r,i+12-o*5,r,o%2?t.flags:t.second,!0)}for(let r=0;r<38;r++)for(let o=0;o<3;o++){let a=r-19,l=i+o;n.quad(hi(t,a,l,.19),hi(t,a+1,l,.19),hi(t,a+1,l+1,.19),hi(t,a,l+1,.19),(r+o)%2?Fe:ns)}e.panel(s(-19,11,-.8),s(19,11,-.8),s(19,15,-.8),s(-19,15,-.8)),n.box(...s(0,13),39.3,4.24,1.16,Ir)}function F1(n,t,e){let i=t.center(e),s=(o,a=0,l=0)=>[i+o,t.slope(e)+16+2*(o/47)**2+a,-e-o*.26+l],r=o=>{let a=(l,c,h)=>s(o).map((u,f)=>u+[l,c,h][f]);n.pipe(a(0,0,0),a(0,-1.42,0),.095,Fe),n.box(...a(0,-1.23,0),2.87,.34,2.16,Fe),n.box(...a(0,-1.52,0),3.21,.48,2.46,"#f32820"),n.box(...a(0,-2.39,0),3.18,1.48,2.4,{front:"#09284c",side:"#164367",top:Fe}),n.box(...a(0,-3.4,0),3.22,.86,2.46,{front:"#ff391d",side:"#a21235",top:Fe}),n.box(...a(0,-3.94,0),2.99,.26,2.23,Fe);for(let l of[-1,0,1])n.box(...a(l*1,-2.37,1.225),.84,1.03,.09,l===0?"#185987":"#3c92bb"),n.box(...a(l*1,-2.64,1.28),.84,.3,.06,"#113963")};for(let o of[-42,42])n.pipe(s(o,-26),s(o,.64),.38,Fe),n.box(...s(o,.29),1.45,.43,4.7,Fe);for(let o=-90;o<90;o+=9)n.pipe(s(o,0,0),s(o+9,0,0),.087,Fe,3),n.pipe(s(o,.34,0),s(o+9,.34,0),.063,Fe,3);for(let o=-66;o<65;o+=22)r(o)}function pp(n,t,e,i=Ie){var f;if(n.pipe)return tp(n,t,e,i,Fo,cp);let s=t*Ie,r=n.city&&(s===n.pipeStart-Ie||n.tail&&t===0),o=Oi(n.seed+6394349*(t+5)),a=new ei,l=new ce,c=new ce,h=new ce,u=n.megaPark?new ce:null;if(r||I1(c,n,s),r)sp(l,c,h,n,s,Ie);else if(u)lp(l,u,n,s,Ie,o,Fo,nu,oc,ko);else for(let d of[-1,1]){for(let m=0;m<(n.index===3?5:13);m++){let x=s+(m+o())*Ie/13,g=d*(19.8+o()*9.8),p=3.75+o()*8;m%5===2?nu(l,n,o,g,x,1.3+o()*2,2.6+o()*3):Fo(l,n,o,g,x,p)}for(let m=0;m<(n.index===3?11:36);m++){let x=s+o()*Ie,g=d*(30+o()*34);Fo(l,n,o,g,x,4+o()*11,!1)}n.index!==3&&(t+d)%4===0&&cp(l,n,d*24,s+36,d),(t+d)%3===0&&nu(l,n,o,d*31,s+64,8.3,11.3);for(let m=0;m<4;m++){let x=s+20*m;oc(l,n,d*17.65,x,-d,m%2?n.flags:n.second,m===0),ko(l,n,d*16.5,d*16.64,x+1,15,Me(n.second,n.shade,.42),.13)}if((t+d)%3===0)for(let m=0;m<7;m++){let x=s+6*m,g=d*18.15,p=(b,y)=>hi(n,g,x+b,y);l.pipe(p(0,-.2),p(0,1.52),.069,n.flags,5);for(let b=0;b<4;b++)l.quad(p(0,.18+b*.34),p(6,.18+b*.34),p(6,.27+b*.34),p(0,.27+b*.34),n.flags)}}!n.megaPark&&n.index!==3&&t>=0&&(t===0||t%5===0)&&s<n.length-130&&F1(l,n,s+73);for(let d of n.objects)if(!(d.s<s||d.s>=s+Ie)){if(d.type==="stunt"&&ap(l,c,d),d.type==="ramp"&&L1(l,n,d,c),d.type==="rail"&&D1(l,n,d),d.type==="boost"&&U1(l,n,d),d.type==="log"&&hp(l,n,o,d),d.type==="pine"){let m=new ce;hp(m,n,o,d);let x=m.forest.mesh(e.pines,a);((f=a.userData).canopies??(f.canopies=[])).push({tree:x,s:d.s}),m.mesh(e.static,a),m.details?.mesh(e.details,a)}d.type==="finish"&&N1(l,n,h)}return c.mesh(e.piste,a),l.mesh(e.static,a),l.forest?.mesh(e.pines,a),l.details?.mesh(e.details,a),h.p.length&&h.mesh(r?e.junction:e.sign,a),u?.p.length&&u.mesh(e.cliff,a),a}function k1(){return ni(160,160,n=>{for(let[t,e]of[[79,"#ff8e03"],[75,"#fff9b8"],[66,"#ffcb05"],[58,"#ffad0a"]])n.beginPath(),n.arc(80,80,t,0,ai),n.fillStyle=e,n.fill();Ve(n,"#ca5900",[84,26,35,90,67,90,51,142,130,70,94,70,118,26]),Ve(n,"#ffffba",[81,23,33,85,69,85,53,137,125,65,89,65,111,23])})}function B1(){let n=new ce,t=(e,i,s)=>[Math.sin(e)*i,Math.cos(e)*i,s];for(let e=0;e<64;e++){let i=e*ai/64,s=(e+1)*ai/64,r=(o,a,l,c)=>n.quad(t(i,o,l),t(s,o,l),t(s,a,l),t(i,a,l),c);if(r(2.61,2.97,0,e%16<2?"#fffbee":e%16<4?"#ff6d00":"#ffba03"),r(2.61,2.69,.02,"#fffbc1"),r(2.9,2.97,.02,"#ed6800"),r(3.095,3.15,0,"#fff5b2"),n.quad(t(i,2.61,0),t(s,2.61,0),t(s,2.61,-.36),t(i,2.61,-.36),"#ff7800"),e%16===0){let o=t(i,2.6,.1),a=Math.sin(i),l=Math.cos(i);n.tri(t(i-.1,2.69,.1),t(i+.1,2.69,.1),[o[0]-a*.39,o[1]-l*.39,.1],"#fffde5")}}return n}var ac=class{constructor(t,e){this.count=48;let i=new ho(.53,20),s=new xe({map:k1(),side:fe,alphaTest:.4});this.tokens=new Ms(i,s,this.count),this.tokens.frustumCulled=!1,this.tmp=new Oe,t.add(this.tokens);let r=B1().geometry();this.hoops=Array.from({length:7},()=>{let a=new Ce(r,e);return t.add(a),a});let o=ni(64,64,a=>{let l=a.createRadialGradient(32,32,0,32,32,31);l.addColorStop(0,"#fffcd3"),l.addColorStop(.24,"#ffed6999"),l.addColorStop(1,"#ffed5900"),a.fillStyle=l,a.fillRect(0,0,64,64)});this.glow=new Ms(new bn(2.15,2.15),new xe({map:o,depthWrite:!1,opacity:.38,transparent:!0,blending:ws}),this.count),this.glow.frustumCulled=!1,t.add(this.glow)}update(t){let e=0,i=0,s=t.course;for(let r=t.first;r<s.objects.length;r++){let o=s.objects[r];if(o.s-t.s>145)break;if(!(o.s-t.s<-1.2||o.type!=="bolt"&&o.type!=="hoop"||t.collected.has(o.key))){if(o.type==="bolt"&&e<this.count){let a=t.time*4.5+o.key*.47,l=this.tmp;l.position.set(...te(s,o.x,o.s,o.h+Math.sin(a)*.104)),l.rotation.set(-.3,.51*Math.sin(a),.03*Math.cos(a)),l.updateMatrix(),this.tokens.setMatrixAt(e,l.matrix),l.position.z-=.12,l.updateMatrix(),this.glow.setMatrixAt(e,l.matrix),e++}if(o.type==="hoop"&&i<this.hoops.length){let a=this.hoops[i++];a.position.set(...te(s,o.x,o.s,o.h)),a.visible=!0,a.scale.setScalar(o.radius/2.85),a.rotation.set(-.18,-Math.atan((s.center(o.s+2)-s.center(o.s-2))*.25),t.time*.83,"YXZ")}}}for(;i<this.hoops.length;i++)this.hoops[i].visible=!1;this.tokens.count=this.glow.count=e,this.tokens.instanceMatrix.needsUpdate=this.glow.instanceMatrix.needsUpdate=!0}},lc=class{constructor(t){this.max=350,this.seed=Oi(97),this.at=0,this.dust=[],this.tmp=new Oe;let e=ni(64,64,s=>{let r=Oi(721),o=s.createRadialGradient(32,32,1,32,32,31);o.addColorStop(0,"#fffffff0"),o.addColorStop(.31,"#ffffffaa"),o.addColorStop(.7,"#ffffff30"),o.addColorStop(1,"#ffffff00"),s.fillStyle=o,s.fillRect(0,0,64,64);for(let a=0;a<85;a++){let l=r()*ai,c=r()*29,h=r()*1.9;s.fillStyle="rgba(255,255,255,"+(.12+r()*.7)+")",s.fillRect(32+Math.sin(l)*c,32+Math.cos(l)*c,h,h)}});this.puffs=new Ms(new bn(2,2),new xe({map:e,transparent:!0,depthWrite:!1}),this.max),this.puffs.frustumCulled=!1,this.puffs.renderOrder=2,t.add(this.puffs);let i=new mi;this.trails=new Float32Array(1944),i.setAttribute("position",new Ze(this.trails,3).setUsage(Vl)),this.track=new Ce(i,new xe({color:"#5479a3",transparent:!0,opacity:.28,side:fe,depthWrite:!1})),this.track.frustumCulled=!1,t.add(this.track),this.last=null,this.pos=0,this.freq=0}reset(){this.dust.length=0,this.at=0,this.freq=0,this.last=null,this.trails.fill(0),this.track.geometry.attributes.position.needsUpdate=!0}rebase({city:t,x:e,s:i}){let s=t.slope(i);for(let o of this.dust)o.x-=e,o.y-=s,o.z+=i;this.last=null;let r=this.trails;for(let o=0;o<r.length;o+=3)r[o]-=e,r[o+1]-=s,r[o+2]+=i;this.track.geometry.attributes.position.needsUpdate=!0}spray(t,e,i,s="snow"){let r=this.seed,o=Math.sign(-t.vx||1),a=t.course,l=a.center(t.s)+t.x,c=a.slope(t.s)+t.h,h=-t.s,u=t.pipe?.angle||0,f=-Math.sin(u),d=Math.cos(u);for(let m=0;m<e;m++){let x=s==="snow",g=x?(.054+r()**2*.21)*i:.043+r()*.051,p=(x?.33:.52)+r()*.31,b=r()-.5,y=this.dust[this.at];y||(this.dust[this.at]=y={});let _=s==="rail",w=x?0:_?.06:1.1;if(Object.assign(y,{x:l+b*.5-t.turn*.48-.1,y:c+w+.09+r()*.16,z:h+.32+r()*.43,dx:(b*7+(x?o*Math.abs(t.turn)*3.1:0))*i,dy:(.62+r()*(_?2.62:4.1))*i,dz:-r()*2.6-(x?t.speed*.12:0),rot:r()*6.2,life:p,left:p,initial:g,color:x?Me(a.snow,a.shade,r()*.75):r()>.6?"#fffad0":s==="rush"?"#08edff":"#ffcb00",rail:_}),t.pipe){let A=y.y-c,T=b*.44;y.x=l+f*A+d*T,y.y=c+d*A-f*T;let P=y.dy,v=y.dx;y.dx=d*v+f*P,y.dy=d*P-f*v}this.at=(this.at+1)%this.max}}update(t,e,i,s){let r=t.course,o=!t.air&&!t.rail&&!t.ramp;this.freq+=e*(t.rail?67:o?55+Math.abs(t.turn)*55+t.brake*64:t.rush?22:0)*(i?.48:1),this.freq>1&&(this.spray(t,Math.floor(this.freq),t.rail?.69:.57+.3*Math.abs(t.turn),t.rail?"rail":t.rush?"rush":"snow"),this.freq%=1);let a=.054+.067*Math.abs(t.turn);if(!o)this.last=null;else if(!this.last||this.last.s<t.s-.24){let c={s:t.s};if(t.pipe){let h=t.pipe.speed*t.pipe.direction,u=Math.hypot(h,t.speed)||1,f=d=>{let{x:m,h:x,angle:g}=Ri(t.pipe.q+d*t.speed/u);return te(r,t.pipe.offset+m-.048*Math.sin(g),t.s-d*h/u,x+.048*Math.cos(g))};c.a=f(-a),c.b=f(a)}else c.a=te(r,t.x-a,t.s,t.h+.045),c.b=te(r,t.x+a,t.s,t.h+.045);this.last&&(this.trails.set([...this.last.a,...this.last.b,...c.a,...c.a,...this.last.b,...c.b],this.pos),this.pos=(this.pos+18)%this.trails.length,this.track.geometry.attributes.position.needsUpdate=!0),this.last=c}let l=0;for(let c of this.dust){if(c.left<=0)continue;if(c.left-=e,c.x+=e*c.dx,c.y+=e*c.dy,c.z+=e*c.dz,c.dy-=We*e,c.y<r.slope(-c.z)-.12){c.left=0;continue}let h=c.initial*Math.max(0,c.left/c.life),u=this.tmp;u.position.set(c.x,c.y,c.z),s?u.quaternion.copy(s.quaternion):u.quaternion.identity(),u.rotateZ(c.rot+c.left*(c.rail?.6:2.2)),c.rail?u.scale.set(h*.62,h*3.45,1):u.scale.set(h,h,1),u.updateMatrix(),this.puffs.setMatrixAt(l,u.matrix),this.puffs.setColorAt(l,Array.isArray(c.color)?mp.fromArray(c.color):mp.set(c.color)),l++}this.puffs.count=l,this.puffs.instanceMatrix.needsUpdate=!0,l&&(this.puffs.instanceColor.needsUpdate=!0)}},mp=new Wt;function gp(n){let t=ni(128,128,i=>{let s=i.createRadialGradient(64,64,0,64,64,62);s.addColorStop(0,"#fff"),s.addColorStop(.33,"#ffffffb5"),s.addColorStop(.76,"#ffffff2a"),s.addColorStop(1,"#fff0"),i.fillStyle=s,i.fillRect(0,0,128,128),i.filter="blur(5px)",i.fillStyle="#ffffffd8",i.beginPath(),i.ellipse(64,64,11,45,0,0,ai),i.fill()}),e=new Ce(new bn(1.65,2.68),new xe({map:t,transparent:!0,opacity:.52,color:"#142c58",depthWrite:!1,side:fe}));return n.add(e),e}var cc=class{constructor(t){this.verts=14,this.sides=[-1,1].map((e,i)=>{let s=new mi,r=new Float32Array((this.verts-1)*18),o=new Ze(r,3).setUsage(Vl);s.setAttribute("position",o);let a=new xe({color:i?"#ffde29":"#27f9fb",opacity:.83,transparent:!0,side:fe,depthWrite:!1}),l=new Ce(s,a);return l.frustumCulled=!1,t.add(l),{side:e,pos:o,array:r,mesh:l,mat:a,dots:[]}}),this.clock=0}reset(){for(let t of this.sides)t.mesh.visible=!1,t.dots.length=0}update(t,e,i,s){let r=e.air,o=e.rail?.stunt||r&&(r.special||r.spin.duration||r.flip.duration||r.boosted);if(s||!o&&!e.rush){this.reset();return}this.clock+=i,t.deck.updateWorldMatrix(!0,!1);for(let{pos:a,array:l,mesh:c,mat:h,dots:u,side:f}of this.sides){let d=new k(f*.949,.12,0).applyMatrix4(t.deck.matrixWorld),m=u.at(-1);for((!m||this.clock-m.t>.009)&&u.push({p:d,t:this.clock});u.length>this.verts||this.clock-u[0].t>.163;)u.shift();if(c.visible=u.length>=2,!c.visible)continue;h.color.set(f<0?"#00eaff":r?.special?.color||"#ffbd0c");let x=0;for(let g=1;g<u.length;g++){let p=u[g].p,b=u[g-1].p,y=.065*(g-1)/u.length,_=.065*g/u.length;l.set([b.x,b.y+y,b.z,p.x,p.y+_,p.z,p.x,p.y-_,p.z,p.x,p.y-_,p.z,b.x,b.y-y,b.z,b.x,b.y+y,b.z],x),x+=18}l.fill(0,x),a.needsUpdate=!0}}};function O1(n,t,e,i){for(let s of Object.values(n).flat())s.onBeforeCompile=r=>{r.uniforms.parkSky={value:t},r.uniforms.parkUV={value:t.matrix},r.uniforms.parkSize={value:e},r.uniforms.horizon={value:i},r.vertexShader=`varying vec3 parkView;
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
      `)}}var hc=class{constructor(t,e,i){this.settings=e,this.media=i,this.canvas=t;let r=document.createElement("canvas").getContext("webgl2",{powerPreference:"high-performance"}),o=r?.getExtension("WEBGL_debug_renderer_info");this.software=!r||!!(o&&/swiftshader|llvmpipe|software renderer/i.test(r.getParameter(o.UNMASKED_RENDERER_WEBGL))),r?.getExtension("WEBGL_lose_context")?.loseContext(),this.software?this.renderer=new Er(t):this.renderer=new Yl({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.camera=new Xe(60,1,.06,265),this.aim=new k,this.scene=new bs,this.materials={banner:new xe({map:Qd(),side:fe}),cliff:new xe({vertexColors:!0,side:fe}),static:new xe({vertexColors:!0,side:fe}),piste:new xe({vertexColors:!0,side:fe,map:up()}),pines:new xe({vertexColors:!0,side:fe,alphaTest:.39}),sign:new xe({map:fp(),side:fe})},this.materials.pines.userData.mipScale=1,this.materials.cliff.userData.mipScale=4,this.materials.details=this.materials.pines.clone(),this.ambient=new go("#fffaf1","#bccaf7",1.9),this.key=new Kn("#fff2d0",2.2),this.back=new Kn("#d1f4ff",.89),this.back.position.set(-4,3,-3),this.scene.add(this.ambient,this.key,this.back),this.sections=new Map,this.backgrounds=new Map,this.rider=new Rr(this.scene),this.shadow=gp(this.scene),this.collect=new ac(this.scene,this.materials.static),this.spray=new lc(this.scene),this.trails=new cc(this.scene),this.limit=this.software?1190:1920,this.count=0,this.average=0,this.cameraState={},this.size=new Jt,this.horizon=new Jt(105,171),this.resize()}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight,i=this.settings.quality,s=i==="High"?2560:i==="Low"?950:this.limit,r=Math.min(devicePixelRatio||1,1.65,s/t,s*.78/e);this.renderer.setSize(Math.round(t*r),Math.round(e*r),!1),this.size.set(this.canvas.width,this.canvas.height),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.aspect=t/e}performance(t){if(!(this.settings.quality!=="Auto"||t>.24)&&(this.count++,this.average+=t,this.count>33)){let e=this.average/this.count,i=e>1/39?Math.max(640,Math.round(this.limit*.8)):e<1/58&&!this.software?Math.min(1920,this.limit+112):this.limit;this.limit!==i&&(this.limit=i,this.resize()),this.count=0,this.average=0}}async prepare(t,e){let i=async a=>{let l=await e?.get(a),c=l?new Le(l):await new po().loadAsync(this.media(a+".webp"));return l&&(c.needsUpdate=!0),c.colorSpace=Be,c};this.surfaces||(this.surfaces=Promise.all([i("snow"),i("pines")]).then(([a,l])=>{let{piste:c,pines:h}=this.materials;c.map.image=a.image,c.map.needsUpdate=!0,this.software||c.color.setRGB(1.36,1.2,1.07),h.map=l})),!t.pipe&&!this.details&&(this.details=Promise.all([i("rocks"),this.surfaces]).then(([a])=>{let{pines:l,details:c}=this.materials;c.map=ni(1024,1024,h=>{h.drawImage(l.map.image,0,532,1024,492),h.globalCompositeOperation="source-in",h.fillStyle="#e1edff",h.fillRect(0,532,1024,492),h.globalCompositeOperation="source-over",h.drawImage(a.image,0,0,1024,502)})})),t.megaPark&&!this.cliff&&(this.cliff=i("cliff").then(a=>{this.materials.cliff.map=a})),this.backgrounds.has(t.id)||this.backgrounds.set(t.id,i(t.id));try{[this.sky]=await Promise.all([this.backgrounds.get(t.id),this.surfaces,this.details,t.megaPark?this.cliff:null])}catch(a){throw this.backgrounds.delete(t.id),this.surfaces=this.details=null,t.megaPark&&(this.cliff=null),a}this.scene.background=this.sky,this.scene.fog=new vs(t.fog,47,190),this.key.color.set(t.sun);let s=t.id==="sunset"||t.id==="pipe-city"||t.megaPark;this.key.position.set(s?-6:5,s?4:7,-2),this.back.position.set(s?3:-4,3,4),this.back.color.set(s?"#f9e6ef":"#d5ecff"),this.ambient.color.set(t.index===2?"#d5eaff":"#fffdf8"),this.key.intensity=t.index===2?1.78:2.25,this.rider.tilt=this.rider.lean=this.rider.slide=this.rider.rise=0,this.spray.reset(),this.trails.reset(),this.cameraState={};let r=t.pipes>1;this.scene.userData.horizon=r?this.horizon:null,this.horizon.set(105,171);let o=t.city?"mixed":"park";if(r&&!this[o]){let{piste:a,banner:l,pines:c,static:h,details:u,cliff:f}=this.materials,d=this[o]={piste:a.clone(),static:h.clone(),banner:l.clone(),pines:c.clone(),lanes:tu(t)};t.city&&Object.assign(d,{cliff:f.clone(),details:u.clone(),junction:new xe({map:np(),side:fe})}),this.software||O1(d,this.sky,this.size,this.horizon)}this.track(t,0),this.resize()}removeSection(t){let e=this.sections.get(t);this.scene.remove(e),e.traverse(i=>{i.geometry&&i.geometry.dispose()}),this.sections.delete(t)}range(t,e,i,s,r=Ie,o=0,a=0){if(e>=i)return;let l=t.megaPark&&(t.city||t.pipe)?t:t.id;for(let c=Math.floor(e/r);c*r<i;c++){let h=(t.pipe?"wall":"slope")+c,u=this.sections.get(h);u&&u.userData.source!==l&&(this.removeSection(h),u=null),u||(u=pp(t,c,s,r),u.userData.source=l,this.sections.set(h,u),this.scene.add(u)),u.userData.active=!0,u.position.set(o,t.slope(a)-t.slope(0),-a)}}track(t,e,i=!1,s=null){s&&(t=s,e-=t.tail.s);let r=t.pipes>1,o=t.megaPark&&t.tracks.find(h=>e>=h.s&&e<=h.s+h.len+16),a=e-(t.city&&!i?34:r?182:i||t.pipe?156:16),l=o?Math.min(a,o.s):a,c=e+(i&&!r?150:182);if(t.city){let h=t.tail,u=s?h.x:0,f=s?h.s:0;h&&l<0&&this.range(h.city,l+h.s,Math.min(0,c)+h.s,this.mixed,Pi,u-h.x,f-h.s),this.range(t,h?Math.max(0,l):l,Math.min(t.pipeStart,c),this.mixed,Ie,u,f),this.range(t.city,Math.max(t.pipeStart,l),c,this.mixed,Pi,u,f)}else this.range(t,l,c,r?this.park:this.materials);for(let[h,u]of this.sections){if(!u.userData.active){this.removeSection(h);continue}u.userData.active=!1;let f=u.userData.canopies;if(f)for(let d of f)d.tree.visible=e<d.s+.2||e>d.s+11}}pose(t,e){if(!t.flow)return this.follow(t,e);let i=this.camera,s=this.cameraState,r=!!t.pipe,o=t.x,a=t.h+t.course.slope(t.s),l=-t.s;s.wasPipe!==r&&(s.boom&&(s.change={boom:s.boom.clone(),rotation:i.quaternion.clone(),fov:i.fov,t:0}),s.y=s.lead=s.yaw=s.follow=s.lift=s.span=s.fly=void 0,s.wasPipe=r),this.follow(t,e);let c=s.change;if(c){c.t=Math.min(1,c.t+e/.66);let f=Zt(c.t),d=i.position;d.set(he(o+c.boom.x,d.x,f),he(a+c.boom.y,d.y,f),he(l+c.boom.z,d.z,f)),i.quaternion.slerp(c.rotation,1-f),i.fov=he(c.fov,i.fov,f),i.updateProjectionMatrix(),f>=1&&(s.change=null)}(s.boom??(s.boom=new k)).set(i.position.x-o,i.position.y-a,i.position.z-l);let h=et(.89*this.aspect/1.68,.33,.92),u=et(-i.rotation.y*.14,-(1-h)*.48,(1-h)*.48);this.sky.repeat.set(h,.824),this.sky.offset.set((1-h)*.5+u,et(.099+(i.rotation.x+.39)*.36,.002,.176))}follow(t,e){let i=this.camera,s=t.course,r=this.cameraState,o=(S,C,L=8)=>r[S]=r[S]===void 0?C:qt(r[S],C,L,e);if(t.pipe)return this.pipeCamera(t,o);let a=this.settings.lowMotion?0:1,l=t.s,c=t.turn,h=o("fast",t.rush?1:t.boost?.6:0,3),u=Math.atan((s.center(l+9)-s.center(l-6))/15),f=o("head",u,9),d=Math.min(1,t.h/5),m=4.87+d*.48+Math.max(0,1.2-this.aspect)*1.4,x=-.398+((s.slope(l+9)-s.slope(l-7))/16+.218)*.5-.025*d,g=o("roll",(.05*c+(t.crash?-.12:0))*a,6),p=s.slope(l)+4.46+o("y",t.h*.885+Math.max(0,t.h-6)*.099,22)-.25*h*a,b=s.center(l)+t.x,y=o("lead",c*.53,10);i.position.set(b-m*Math.sin(f)-y,p,-l+m*Math.cos(f));let _=o("pitch",x,6);i.rotation.set(_,-f-c*.066+et(t.x*.0045,-.07,.07),g,"YXZ"),i.fov=60+Math.max(0,1-this.aspect)*9+a*(h*5.25+t.tuck*1.8+d*1.75),s.megaPark&&this.parkCamera(t),i.updateProjectionMatrix();let w=this.sky,A=et(.89*(this.aspect/1.68),.33,.92),T=s.megaPark?.824:1.99+Math.max(0,1.5-this.aspect)*.19;w.repeat.set(A,T);let P=s.megaPark?-i.rotation.y*.14:f*.105,v=s.megaPark?et(.099+(i.rotation.x+.39)*.36,.002,1-T):1-T-.131+(_+.397)*.63;w.offset.set((1-A)*.5+et(P,-(1-A)*.48,(1-A)*.48),v),this.placeShadow(t,u)}parkCamera(t,e=null){let{camera:i,aspect:s}=this,{s:r,x:o,h:a,rail:l}=t;if(e===null&&(i.position.z+=.46),e===null&&!this.settings.lowMotion&&t.time<2.2){let Q=1-Zt(et((t.time-.2)/2,0,1));i.position.z+=Q*3.4,i.position.y+=Q*1.45,i.rotation.x+=Q*.145,i.fov+=Q*9}if(t.air?.gap&&e===null){let Q=Zt(et(t.air.t/.85,0,1))*Zt(et(a/12,0,1));i.position.z+=Q*3.5,i.position.y+=Q*2.8,i.rotation.x-=Q*.152,i.fov+=Q*5}if(!l?.stunt)return;let c=t.grind,h=Zt(et(Math.min(c.progress,1-c.progress)/.175,0,1)),{lo:u,t:f}=Gs(l,c.distance),d=l.path[u].up,m=l.path[u+1].up,x=he(d[0],m[0],f),g=he(d[1],m[1],f),p=he(d[2],m[2],f),b=e!==null,y=(b?.82:1)*Math.max(1,.79/s),_=t.course.slope(r)+a,w=l.hand,A=b?e===0?Math.sin(c.progress*Math.PI*2)*.28:e===2?-.21:.1:0,T=l.loop?1.47+A:.13+A,P=y*(l.loop?7.2:6.6),v=Math.sin(T)*w*P,S=Math.cos(T)*P,C=v*x+.45*g+S*p,L=l.loop?2.68-C*.81:Math.max(2.53,2.28-C),U=v+x*L,V=.45+g*L,X=S+p*L,H=i.position,K=b?this.aim.set(o,_+.79,-r):i.getWorldDirection(this.aim).multiplyScalar(6.1).add(H),z=i.rotation.z;H.x=he(H.x,o+U,h),H.y=he(H.y,_+V,h),H.z=he(H.z,-r+X,h),K.x=he(K.x,o+x*.78,h),K.y=he(K.y,_+g*.78+.45,h),K.z=he(K.z,-r+p*.78,h),i.lookAt(K),i.rotateZ(z*(1-h)),i.fov=he(i.fov,(b?49:62)+Math.max(0,1-s)*9,h)}syncRail(t){let e=t.rail?.bridge?t.rail:t.air?.transfer?.rail,i=t.grind?.next;e!==this.litRail&&(this.litRail=e,this.line=this.changeGuide(this.line,t.course,e,!1)),i!==this.previewRail&&(this.previewRail=i,this.preview=this.changeGuide(this.preview,t.course,i,!0))}changeGuide(t,e,i,s){if(t&&(this.scene.remove(t),t.geometry.dispose()),!i)return null;let r=Jd(e,i,(e.city?this.mixed:this.park).static,s);return this.scene.add(r),r}pipeCamera(t,e){let{camera:i,sky:s,aspect:r}=this,{course:o,s:a,x:l,pipe:c}=t,h=Math.sin(c.angle),u=this.settings.lowMotion?0:1,f=Zt(et(c.height/19,0,1)),d=t.rail?.bridge,m=d?t.grind.incoming.transfer:t.air?.transfer,x=e("onLine",d?1:0,10),g=t.air?.approach?.hop,p=this.cameraState.drop=d||g?.44:m&&!t.air.approach?Math.max(this.cameraState.drop||0,1-Zt(et((t.remainingAir-.065)/.86,0,1))):0,b=m?c.direction*(1-2*p):et((l-c.offset)/zt.rim,-1,1),y=b*b,_=u*(1-Zt(et((t.time-.32)/1.45,0,1))),w=e("fast",t.rush?1:0,4),A=e("span",f,7),T=u?A:0,P=c.multi&&u?1-Zt(et((t.time-.25)/1.03,0,1)):0;c.multi&&this.horizon.set(105+70*P,171+62*P);let v=e("fly",m?1:0,7)*u,S=6.45-y*.91+_*3.9+Math.max(0,1.25-r)*2.3+62*P**1.6-v*.24-x*.69,C=m?c.direction*he(-.52-.45*T,.39,p):b*(-.45*y+T*1.22);if(d){let Et=_i(t.rail,t.grind.progress+8/t.rail.len);C=Math.atan2(l-Et.x,10)*(.34+u*.57)}else if(g){let Et=t.air.approach.rail;C=Math.atan2(l-Et.x,Math.max(17,Et.s-a))*(.4+u*.6)}let L=e("yaw",C-t.turn*.091*u,d||g?5:8),U=l-h*.61,V=o.slope(a)+t.h+.68*Math.cos(c.angle),X=[1,3,7].includes(m?.rail?.shape),H=.615+A*(u?.219:.08)-y*.037+P*.16+v*.062+x*(X?.174:-.114),K=e("lift",H,10),z=e("follow",t.turn*.119-.075*b*y,6)*u;i.position.set(U+Math.sin(L)*S,V+Math.tan(K)*S,-a+Math.cos(L)*S);let Q=.156+_*.065-A*.081+P*.037;i.rotation.set(-K+Q,L-z,e("roll",t.turn*.052*u,6),"YXZ"),i.fov=64+Math.max(0,1-r)*8+u*(_*1.5+w*3.1+y*1.5+A*3+P*10+v),i.updateProjectionMatrix();let J=et(.91*r/1.75,.29,.94),lt=c.multi?1.66:1.75;s.repeat.set(J,lt),s.offset.set((1-J)*.5+et((L-z)*-.17,-(1-J)*.49,(1-J)*.49),1-lt-.165-A*.081),this.placeShadow(t,0)}placeShadow(t,e){let{course:i,s}=t,r=i.center(s)+t.x;if(t.rail?.stunt||i.inGap?.(s)){this.shadow.visible=!1;return}if(t.pipe){if(this.shadow.visible=!t.air&&!t.rail,!this.shadow.visible)return;let u=t.pipe.angle,f=Math.atan((i.slope(s+1)-i.slope(s-1))*.5);this.shadow.position.set(r-Math.sin(u)*.055,i.slope(s)+t.h+Math.cos(u)*.06,-s),this.shadow.rotation.set(f,0,u,"XYZ"),this.shadow.rotateX(-Math.PI/2),this.shadow.rotateZ(-t.turn*1.12),this.shadow.scale.set(1,1,1),this.shadow.material.opacity=.51;return}let o=t.air||t.rail?i.bank(t.x,s):t.h,a=Math.max(0,t.h-o);this.shadow.scale.set(1+a*.087,1+a*.032,1),this.shadow.position.set(r-this.key.position.x*(.019+a*.032),i.slope(s)+o+.072,-s+.081+a*.11);let l=i.bank(t.x+.5,s)-i.bank(t.x-.5,s),c=i.floor(t.x,s+.5)-i.floor(t.x,s-.5);if(t.ramp){let u=i.objects[t.ramp.id];l=cn(u,s,t.x+.5)-cn(u,s,t.x-.5),c+=cn(u,s+.5,t.x)-cn(u,s-.5,t.x)}c-=l*Math.tan(e);let h=new k(-l,1,c).normalize();this.shadow.quaternion.setFromUnitVectors(new k(0,0,1),h),this.shadow.rotateZ(e+.39-t.turn*.85),this.shadow.material.opacity=.56-et(a*.054,0,.49),this.shadow.visible=!0}beginReplay(){let{tilt:t,rise:e,lean:i,slide:s}=this.rider;this.riderState={tilt:t,rise:e,lean:i,slide:s};let r=[this.spray.track,this.spray.puffs,this.collect.glow,this.collect.tokens,...this.collect.hoops,...this.trails.sides.map(o=>o.mesh)];this.filmHidden=r.filter(o=>o.visible);for(let o of this.filmHidden)o.visible=!1}endReplay(){for(let t of this.filmHidden)t.visible=!0;Object.assign(this.rider,this.riderState),this.filmHidden=this.riderState=null}renderReplay(t,e,i,s,r,o){let{course:a,s:l}=t;this.track(a,l,!0,t.preview),this.syncRail(t);let c=Math.atan((a.center(l+2)-a.center(l-2))*.25);this.placeShadow(t,c),this.rider.update(t,2);let h=this.camera,u=i===0?(.68+3.22*e)*s:i===1?1.24*s:.12;if(o&&i===0&&(u=s*(.36+1.52*e+1.93*Zt(et((e-.74)/.26,0,1)))),t.pipe&&(u=i===0?(.28+2.55*e)*s:i===1?1.45*s:.52*s),r){let A=r.rail?et((e-.095)/.81,0,1):et(1+(r.target-t.x)*s/r.distance,0,1),T=Zt(A);i===0&&(u=(1.4+(Math.PI*2-2.8)*T)*s),i===1&&(u=1.38*(1-2*Zt(et((A-.52)/.44,0,1)))*s),i===2&&(u=.36*(1-2*T)*s)}let f=u-c,d=(i===2?5.5:5.1)*Math.max(1,.79/this.aspect),m=t.pipe?.angle||0,x=a.center(l)+t.x-.78*Math.sin(m),g=a.slope(l)+t.h+.85*Math.cos(m),p=(i===2?2.52:.7+.78*Math.cos(u))+(t.pipe?1.15*t.pipe.height/(t.pipe.height+9):0),b=d,y=p;if(r?.rail){let A=t.rail||t.air?.transfer?.rail||r.rail,T=Zt(et(1+Math.min(l-A.s,A.s+A.len-l)/11,0,1)),P=Zt(et((zt.radius+.85-t.h)/3.6,0,1)),v=[1,3,7].includes(A.shape),S=he(Math.atan2(p,d),v?.71+.28*P:.38+.28*P,T),C=Math.hypot(d,p);b=C*Math.cos(S),y=C*Math.sin(S)}h.position.set(x+Math.sin(f)*b,g+y,-l+Math.cos(f)*b),h.lookAt(x,g-.06,-l),h.fov=i===2?51:47,t.rail?.stunt&&this.parkCamera(t,i),h.updateProjectionMatrix();let _=et(this.aspect*.42,.26,.87),w=a.megaPark?.69:i===2?1.85:1.3;this.sky.repeat.set(_,w),this.sky.offset.set((1-_)*(.5-.43*Math.sin(f)),a.megaPark?.25:1-w-.095),this.renderer.render(this.scene,h)}event(t,e,i){let s=this.spray;e==="rebase"&&(s.rebase(i),this.trails.reset()),e==="rail"&&t.rail?.bridge&&s.spray(t,43,1.26,"rail"),e==="railPop"&&s.spray(t,i.sweet?69:33,1.25,"rail"),e==="land"&&s.spray(t,i.big?89:55,i.big?1.42:1.04),e==="jump"&&s.spray(t,29,.97),e==="crash"&&s.spray(t,150,1.79),e==="airBoost"&&s.spray(t,68,1.22,"rush"),e==="linked"&&!this.settings.lowMotion&&s.spray(t,62,1.92,"gold"),e==="transfer"&&s.spray(t,i.steps===2?65:32,1.3,"rush"),e==="alley"&&s.spray(t,15,.99,"rush"),e==="specialDone"&&s.spray(t,12,.74,"gold"),e==="hoop"&&s.spray(t,37,1.69,"gold"),e==="bolt"&&s.spray(t,14,.75,"gold"),e==="rush"&&s.spray(t,40,1.33,"rush")}scrub(t){this.cameraState={},this.track(t.course,t.s,!1,t.flow?.next),this.syncRail(t),this.pose(t,2),this.rider.update(t,2),this.collect.update(t),this.spray.puffs.count=0,this.renderer.render(this.scene,this.camera)}render(t,e){this.track(t.course,t.s,!1,t.flow?.next),this.syncRail(t),this.pose(t,e),this.rider.update(t,e),this.collect.update(t),this.spray.update(t,e,this.settings.lowMotion,this.camera),this.trails.update(this.rider,t,e,this.settings.lowMotion),this.renderer.render(this.scene,this.camera)}};var dt=n=>document.getElementById(n),ss=n=>Math.round(n).toLocaleString("en-US"),Lr=(n,t)=>n.style.setProperty("--fill",t.toFixed(3)),de=(n,t)=>{n.textContent!==t&&(n.textContent=t)},je=(n,t)=>{n.hidden===!!t&&(n.hidden=!t)},ke=n=>"<kbd>"+n+"</kbd>";function Bo(n,t="pop"){n.classList.remove(t),n.offsetWidth,n.classList.add(t)}function z1(n,t,e){if(n.flow){if(n.pipe)return"";let i=n.course;return n.s<43&&i.lap===1?e?"Hold Wild + Spin":"Hold "+ke("B")+" + "+ke("Z")+" to link tricks":n.s>i.pipeStart-110?n.flow.armed||t.grind?"Rail lined up":e?"First rail lined up":"First rail automatic  \xB7  "+ke("G")+" to hop":n.ramp&&i.objects[n.ramp.id].gap?"Aim through all three rings":i.tail&&n.s<Ie?i.gaps[0]?.s<i.tracks[0].s?"Canyon ahead  \xB7  Hit all three rings":"Straight ahead  \xB7  "+i.tracks[0].name:i.tracks.some(s=>s.s>n.s&&s.s-n.s<55)?"Ride through the centre gate":i.gaps.some(s=>s.s>n.s&&s.s-n.s<88)?"Canyon ahead  \xB7  Aim for the rings":""}return n.course.megaPark?n.s<43?"Go straight for the loop":n.ramp&&n.course.objects[n.ramp.id].gap?"Aim through all three rings":n.s>176&&n.s<222?e?"Hold Wild + Spin":"Hold "+ke("B")+" + "+ke("Z")+" through the jump":n.s>380&&n.s<443?e?"Tap Bank or keep linking":ke("E")+" Bank bonus  \xB7  "+ke("Q")+" Rewind 5s":n.s>817&&n.s<866?"Try a side jump or rail":"":n.course.id==="clouds"?n.s<38?e?"Hold Wild as you take off":"Hold "+ke("B")+" as you take off":n.s>131&&n.s<158?e?"Try Backflip and Spin together":"Try "+ke("Z")+" + "+ke("X")+" together":n.s>226&&n.s<267?e?"Tap Jump in the air to boost":ke("Space")+" Boost again in the air":n.s>339&&n.s<377&&!e?ke("1")+" \u2013 "+ke("8")+" Pick your tricks":"":n.course.index!==0?"":n.s<39&&!e?ke("\u2190")+ke("\u2192")+" Carve  \xB7  "+ke("Space")+" Jump":n.s<39&&e?"Steer with the arrows":n.s<56?"Ramps launch you automatically":n.s>92&&n.s<132&&!n.rail?"Line up with the rail to slide":n.s>158&&n.s<195?e?"Tap Jump anywhere":ke("Space")+" Jump anywhere":n.s>250&&n.s<287?"Ride up either bank for a wall air":n.s>390&&n.s<427?"Try a grab and a spin together":n.s>736&&n.s<772?e?"Tap Jump on a ramp for extra air":ke("Space")+" On the ramp for extra air":""}var uc=class{constructor(t,e){this.touch=e,this.settings=t,this.progress=dt("distance").querySelector(".progress"),this.bar=dt("meter"),dt("railTrack").style.setProperty("--gold",yi*100+"%"),this.grindButton=document.querySelector("[data-hold=grind]"),this.jumpButton=document.querySelector("[data-hold=jump]"),this.railButtons=["flip","front","wild"].map(s=>document.querySelector("[data-hold="+s+"]")),this.spans=[...dt("keyline").children],this.arrows=["left","right"].map(s=>document.querySelector("[data-hold="+s+"]")),this.reset();let i="";for(let s=0;s<52;s++){let r=Math.random()*52-26+s%2*180;i+=' <i style="--dir:'+r+"deg;--t:"+(Math.random()*.35+.32)+"s;--d:-"+Math.random()+'s"></i>'}dt("rushFlash").innerHTML=i}reset(){this.holdUntil=0,this.pickupEnd=0,this.tipText="",this.flashUntil=this.noteEnd=0,this.pipeMode=null,this.cue="",this.mapState="";for(let t of this.arrows)t.classList.remove("aim");for(let t of["pipeHud","pumpCue","pipeCombo"])dt(t).hidden=!0;for(let t of["tip","pickup","trick","chain","rushLabel","bank","bankNote"])dt(t).hidden=!0;dt("rushFlash").classList.remove("active"),dt("keyline").style.opacity="1"}popup(t,e,i,s=!1){let r=dt("trick");r.hidden=!1,r.classList.toggle("air",!!s);let o=t.length>19?"true":"false";r.dataset.wide!==o&&(r.dataset.wide=o),de(dt("trickInfo"),e||""),de(dt("trickName"),t),de(dt("points"),i||""),s||Bo(r)}pickup(t,e){this.pickupEnd=e+.8;let i=dt("pickup");i.hidden=!1,de(i,t),Bo(i)}event(t,e,i){let s=t.time;if(e==="score"){this.holdUntil=s+(i.moves>=3?1.55:1.22);let r=i.ring?"Ring bonus":i.pop?"Super pop":i.style?"Fresh trick":i.clean?"Clean landing":"Landed",o=i.moves>=2?i.moves+" moves  \xB7  "+(i.clean?"Clean landing":"Landed"):r,a=i.name;if(i.stunt&&(o=(i.gold?"Gold exit":i.stunt.name)+"  \xB7  "+i.moves+" moves"),i.gap&&(o=i.gap.width+" m gap  \xB7  "+(i.rings===3?"Perfect rings":i.rings+"/3 rings")),i.wall){let l=i.wall.transfer;o=i.wall.complete?"All 5 pipes!":l?l.distance+" m gap":i.wall.above.toFixed(1)+" m air",i.wall.rail&&!i.wall.complete&&(o=Math.round(i.wall.rail.distance)+" m grind"),i.wall.complete&&this.pickup("Park bonus!",s),i.moves?(o+="  \xB7  "+i.moves+(i.moves===1?" move":" moves"),Bo(dt("pipeCombo"),"linked")):i.wall.perfect&&(a="Perfect pop")}if(t.flow&&i.moves){let l=t.flow.moves;Math.floor(l/50)>Math.floor((l-i.moves)/50)&&(this.pickup(ss(l)+" moves linked!",s),Bo(dt("pipeCombo"),"linked"))}this.popup(a,o+(i.multiplier>1?"  \xD7"+i.multiplier:""),"+"+ss(i.pts))}else if(e==="banked"||e==="bankLost"){let r=e==="bankLost",o=dt("bankNote");this.noteEnd=s+1.78,o.classList.toggle("lost",r),de(o,r?this.touch?"Bonus lost \xB7 Rewind?":"Bonus lost \xB7 Q to retry":"Banked +"+ss(i.pts)),je(o,!0),Bo(o)}else e==="lap"?this.pickup("Lap "+ss(i)+"!",s):e==="stuntCharge"?this.pickup(i.sweet?"Gold exit!":"Pop loaded!",s):e==="gap"?this.pickup(i.width+" m gap!",s):e==="crash"?(this.holdUntil=s+1.09,this.popup("Wipeout!","Chain reset")):e==="pump"&&this.pickupEnd<=s?this.pickup("Pumped!",s):e==="alley"?this.pickup("Alley-oop!",s):e==="railAim"?this.pickup(i.name+"!",s):e==="railCharge"?this.pickup("Kicker charged!",s):e==="rail"&&i?.bridge?this.pickup(t.grind.number>1?"Rail "+t.grind.number+" linked!":"Locked on!",s):e==="railPop"?this.pickup(i.hop?i.sweet?"Gold hop!":"Rail hop!":i.sweet?"Perfect pop!":"Kick out!",s):e==="transfer"?this.pickup(i.steps===2?"Double transfer!":i.distance+" m transfer!",s):e==="linked"&&!i.complete&&(!t.flow||this.pickupEnd<=s)?this.pickup(i.count+" walls linked!",s):e==="pipePop"&&i.perfect?this.pickup("Perfect pop!",s):e==="bolt"?this.pickup("+"+i.pts,s):e==="airBoost"?this.pickup("Air boost!",s):e==="boost"?this.pickup("Boost!",s):e==="hoop"?this.pickup(t.air?.gap?t.air.rings===3?"Perfect rings!":t.air.rings+"/3 rings":"Ring +350",s):e==="rush"&&(this.pickup("Rush!",s),this.flashUntil=s+1.35)}setupMap(t){let e=dt("cityMap").querySelector("svg");e.innerHTML=t.centers.map((i,s)=>`<g transform="translate(${90+i/2},0)">
      <path d="M-13 21Q-13 34 -4 34H4Q13 34 13 21" stroke="${t.colors[s]}"/>
      <text y="54">${s+1}</text><path class="tick" d="M7 47l2.5 2.5L14 44"/>
    </g>`).join("")+'<circle id="cityDot" r="5" fill="#ffdf00" stroke="#071938" />',this.mapLanes=[...e.querySelectorAll("g")]}cityMap(t){let e=t.pipe,i=t.air?.transfer||t.grind?.incoming?.transfer,s=[e.lane,i?.to,e.visited.size,e.direction,e.hits].join(",");if(this.mapState!==s){this.mapState=s,this.mapLanes.forEach((l,c)=>{l.classList.toggle("active",c===e.lane),l.classList.toggle("target",c===i?.to),l.classList.toggle("visited",e.visited.has(c))});let o=i?"Pipe "+(i.from+1)+" \u2192 "+(i.to+1)+" \xB7 "+i.distance+" m":"Pipe "+(e.lane+1)+" \xB7 "+e.visited.size+"/5 visited",a=e.ending?"Next lap":"Wall "+(e.hits+1)+" / "+e.walls;de(dt("cityRoute"),t.flow&&!i?a+" \xB7 Pipe "+(e.lane+1):o),dt("pipeHud").dataset.direction=e.direction>0?"right":e.direction<0?"left":""}let r=dt("cityDot");r.setAttribute("cx",(90+(t.x+(e.ending&&t.flow?t.course.tail.x:0))/2).toFixed(2)),r.setAttribute("cy",(34-13*Math.min(1,t.h/zt.radius)-15*Math.sqrt(e.height/zt.boostedMax)).toFixed(2))}pipe(t,e){let i=t.pipe,s=i.hits,r=!!t.air,o=Math.min(s+1,i.walls);if(!i.endless&&!t.flow&&Lr(this.progress,s/i.walls),t.flow||de(dt("distanceText"),i.endless?"Endless  \xB7  Wall "+o:"Wall "+o+" / "+i.walls),i.multi)this.cityMap(t);else{let H=dt("pipeDot");H.setAttribute("cx",(42+32*t.x/zt.rim).toFixed(2)),H.setAttribute("cy",(60-22*Math.min(1,t.h/zt.radius)-31*Math.sqrt(i.height/zt.boostedMax)).toFixed(2)),dt("pipeGuide").style.transform=i.direction>0?"translateX(64px)":"",dt("pipeGuide").style.opacity=i.direction?"1":"0"}let a=r&&t.vh>0&&i.height===i.peak,l=t.rail?.bridge&&t.grind,c=t.air?.approach,h=i.armed||i.autoRail&&!e.left&&!e.right||!!(e.grind&&(!i.direction||i.hasLane())),u=l&&l.progress>=yi,f=l?.next,d=f&&e.grind,m=f?.dir===1?"left":"right";de(this.grindButton,l?f?"Hop":"Drop":"Grind");let x=this.spans[7].lastChild,g=l?f?" Hop":" Drop":" Grind";x.textContent!==g&&(x.textContent=g);let p=this.spans[0].lastChild,b=l?" Aim":" Transfer";i.multi&&p.textContent!==b&&(p.textContent=b),de(dt("heightLabel"),l?"Grind":a?"Above lip":r?"Peak air":s?"Last air":"Above lip"),de(dt("heightValue"),(l?l.distance:r?i.peak:i.lastPeak).toFixed(1));let y=i.moves+(l?l.incoming.combo+1+l.moves.length+l.spin.count:t.air?.combo||0);t.flow||je(dt("pipeCombo"),y>0),y&&!t.flow&&(de(dt("linkCount"),i.streak?i.streak+(i.streak===1?" wall":" walls"):"Combo"),de(dt("linkMoves"),y+(y===1?" move":" moves")));let _=dt("pumpCue"),w=r?i.transferOption(t):0,A=i.multi&&(!i.direction||i.canCatch(t)),T=A&&!c&&!l&&!h&&(r?w>0:!i.sweetSpot),P=this.settings.hints&&!i.ending&&(l||(r?w>0||c||A:i.pop!==2));je(_,P);let v=dt("grindOffer");if(je(v,(T||!!(f&&!d))&&!this.touch),!v.hidden){de(v.firstElementChild,l?"Space":"G");let H=l?" Drop":" Grind";v.lastChild.textContent!==H&&(v.lastChild.textContent=H)}if(je(dt("railTrack"),!!l),l&&Lr(dt("railTrack"),l.progress),this.grindButton.classList.toggle("aim",!!(A&&P&&!h)),this.grindButton.classList.toggle("active",!!(l||c||h&&!r)),this.spans[7].classList.toggle("ready",!!(l||c||h&&!r)),this.touch&&this.arrows.forEach((H,K)=>H.classList.toggle("aim",!!(P&&(f?f.dir===1-K*2:!l&&!c&&(w||(i.multi?i.hasLane():!i.pumped))&&i.direction===K*2-1)))),!P)return;let S=i.direction>0?"right":"left",C=i.direction>0?"\u2192":"\u2190",L=this.touch?"Pop":"Space",U,V,X;l?(U=u?"gold":"grinding",f?(V=this.touch?"Hop":d?"Space":"G",X=this.touch?(u?"Gold \xB7 ":"To the ")+m:(u?"Big hop ":"Hop ")+m):(V=this.touch?"Drop":"Space",X=u?"Gold drop!":(this.touch?"Into pipe ":"Drop into pipe ")+(l.incoming.transfer.to+1))):c?(U=t.air.charged?"charged":"charge",V=t.air.charged?"\u2713":this.touch?"Charge":"Space",X=t.air.charged?"Kicker ready":"Charge kicker"):i.multi&&r&&A&&!w?(U="grind",V=this.touch?"Grind":"G",X="Catch rail"):i.multi&&r?(U=w===2?"skip":S,V=C,X=(w===2?"Tap again \xB7 Skip to ":"Tap to pipe ")+(i.lane+1+i.direction*w)):i.multi&&h&&!i.sweetSpot?(U="armed",V="\u2713",X=i.direction?"Rail to pipe "+(i.lane+1+i.direction):"Rail lined up"):i.multi&&!i.direction?(U="start",V="\u2190 \u2192",X="Hold to transfer"):i.multi&&!i.sweetSpot&&i.hasLane()?(U=S,V=C,X="Hold to pipe "+(i.lane+1+i.direction)):i.multi&&!i.sweetSpot?(U="outer",V=this.touch?"Wild":"B",X="Outer wall \xB7 Trick"):(U=i.direction?i.sweetSpot?"pop":i.pumped?i.pop?"loaded":"pumped":S:"start",[V,X]={start:["\u2190 \u2192","Choose a wall"],left:["\u2190","Pump left"],right:["\u2192","Pump right"],pumped:[L,this.touch?"At blue line":"Pop at blue line"],loaded:["\u2713","Pop ready"],pop:[L,this.touch?"Now!":"Pop now!"]}[U]),this.cue!==U&&(this.cue=_.dataset.cue=U),de(_.firstElementChild,V),de(dt("cueText"),X)}endlessPark(t){let e=t.grind,i=t.pipe,s=t.flow.moves+(t.air?.combo||0);e&&(s+=(e.incoming?.combo||0)+e.moves.length+e.spin.count),je(dt("pipeCombo"),s>0),s&&(de(dt("linkCount"),"Combo"),de(dt("linkMoves"),ss(s)+(s===1?" move":" moves")));let r=t.course.lap-+!!i?.ending,o=t.flow.distance,a=o<1e3?Math.floor(o)+" m":(o/1e3).toFixed(2)+" km";de(dt("distanceText"),"Lap "+ss(r)+"  \xB7  "+a)}stunt(t){let e=dt("pumpCue");if(je(e,t.rail?.stunt&&this.settings.hints),e.hidden)return;let i=t.grind,s=i.progress>=Cn;je(dt("grindOffer"),!1),je(dt("railTrack"),!0),Lr(dt("railTrack"),i.progress);let r=s?"gold":"grinding";this.cue!==r&&(this.cue=e.dataset.cue=r),de(e.firstElementChild,i.sweet?"\u2713":this.touch?"Pop":"Space"),de(dt("cueText"),i.sweet?"Gold exit!":s?"Pop now!":i.pop?"Tap again on gold":"Pop on gold")}bank(t){let e=t.bank,i=dt("bank"),s=!e.links&&!e.queued,r=t.rail?.stunt||t.rail?.bridge||t.air?.combo>0;if(je(dt("bankNote"),this.noteEnd>t.time&&s),je(i,!t.finished&&(!s||r&&this.noteEnd<=t.time)),i.hidden)return;let o=e.queued?"true":"false";i.getAttribute("aria-pressed")!==o&&i.setAttribute("aria-pressed",o),de(dt("bankLabel"),e.queued?"On landing":s?"Bank on landing":"Bank"),de(dt("stake"),t.atStake?"+"+ss(t.atStake):""),de(dt("factor"),e.links?"\xD7"+t.bankMultiplier:"")}update(t,e){let i=t.time;if(de(dt("score"),ss(t.score)),this.bank(t),de(dt("speed"),String(t.velocity)),je(dt("chain"),!t.finished&&t.combo>=2),t.combo>=2&&(de(dt("combo"),"\xD7"+t.multiplier),Lr(dt("comboTime"),t.timer)),je(dt("rushLabel"),t.rush),Lr(this.bar,t.rush?t.rush/Pc:t.energy),this.pipeMode!==!!t.pipe){this.pipeMode=!!t.pipe,dt("railTrack").style.setProperty("--gold",(!t.pipe&&t.course.megaPark?Cn:yi)*100+"%"),dt("hud").classList.toggle("mega",!!t.course.megaPark),dt("hud").classList.toggle("mixed",!!t.flow),je(dt("pipeHud"),this.pipeMode||!!t.flow),je(dt("pipeHeight"),this.pipeMode);for(let g of this.arrows)g.classList.remove("aim");this.mapState="";let x=!!t.pipe?.multi;je(dt("cityMap"),x),dt("soloMap").toggleAttribute("hidden",x),x&&this.setupMap(t.course),dt("hud").classList.toggle("city",x),dt("hud").classList.toggle("pipe",this.pipeMode),dt("distance").classList.toggle("endless",t.endless),dt("distance").querySelector("use").setAttribute("href",t.endless?"#i-infinity":x?"#i-city":t.pipe?"#i-pipe":t.course.megaPark?"#i-loop":"#i-peak"),this.spans[7].hidden=!x,this.spans[0].lastChild.textContent=x?" Transfer":t.pipe?" Pump":" Carve"}if(t.pipe)this.pipe(t,e);else if(t.course.megaPark&&this.stunt(t),!t.flow){let x=Or(t);Lr(this.progress,Math.min(1,x/t.course.length)),de(dt("distanceText"),Math.max(0,Math.ceil((t.course.length-x)/10)*10).toLocaleString("en-US")+" m")}t.flow&&this.endlessPark(t),dt("rushFlash").classList.toggle("active",!this.settings.lowMotion&&!!(t.rush||t.boost)),je(dt("pickup"),this.pickupEnd>i);let s=t.air,r=this.settings.hints&&(this.settings.plays<3||t.course.id==="clouds"||t.course.megaPark),o="";if(s&&!t.finished){let x=Ws(s,!0);if(x||s.grip||s.tricks.length||s.special||s.entry?.count){let p=s.combo+(s.spin.duration?1:0)+(s.flip.duration?1:0)+(s.special?1:0),b=s.approach?.hop?"To rail "+(s.entry.rails+1)+"  \xB7  ":p>1?p+" moves  \xB7  ":s.pop?"Super pop  \xB7  ":"",y="",_=s.special?.name||(s.gripPose>.25?s.grip:"");if(_&&x?y=x:_&&s.gripPose>.25&&_!==s.grip&&(y=s.grip),s.queue.length){let A=s.queue[0]==="wild"?zr[t.tour%zr.length]:s.queue[0];y+=(y?"   \xB7   ":"")+"Next  "+In[A].name}let w=s.gap?s.gap.width+" m gap  \xB7  "+s.rings+"/3 rings":s.t.toFixed(1)+" s airtime";this.popup(_||s.move,b+w,y,!0)}else dt("trick").hidden=!0,this.settings.hints&&(o=this.touch?"Hold Wild for tricks":ke("B")+" Wild tricks",s.gap&&s.rings<3?o+="  \xB7  "+s.rings+"/3 rings":!s.boosted&&!s.approach&&(o+=this.touch?"  \xB7  Tap Boost":"  \xB7  "+ke("Space")+" Air boost"));this.holdUntil=0}else if(t.rail){let x=t.rail.stunt?t.rail.name:t.rail.bridge?"Rail "+t.grind.number+"/"+Rc+" \xB7 "+t.rail.name:t.rail.curve?"Rainbow slide":"Boardslide",g=Gr(t.grind,!0),p=Math.floor(t.grind.distance??Math.max(0,t.s-t.rail.s))+" m",b=g.length?g.slice(-2).join(" + "):t.rail.bridge?"Boardslide":x,y=t.rail.bridge||t.rail.stunt?(t.grind.outFlip==="front"?"Frontflip":"Backflip")+" ready":"",_=g.length||t.rail.bridge?x+"  \xB7  "+p:p;this.popup(b,_,y,!0)}else this.holdUntil<=i&&(dt("trick").hidden=!0,this.flashUntil>i?this.popup("Rush!","Double points","",!0):r&&(o=z1(t,e,this.touch)));this.tipText!==o&&(this.tipText=o,dt("tip").innerHTML=o,dt("tip").hidden=!o);let a=this.settings.hints&&(!!s||!!t.rail||!!t.pipe||i<(this.settings.plays===0?30:10));dt("keyline").style.opacity=a?"1":"0";let l=!!s?.approach,c=!!s&&(l?!s.charged:!s.boosted),h=this.jumpButton,u=!!t.rail;if(this.grinding!==u){this.grinding=u;let x=u?["Tail press","Nose press","Handplant"]:["Backflip","Frontflip","Wild"];[3,5,6].forEach((g,p)=>{this.spans[g].lastChild.textContent=" "+x[p],this.railButtons[p].textContent=x[p]})}let f=u||!!t.pipe,d=c||(t.rail?.stunt?t.grind.progress>=Cn:t.rail?.bridge?t.grind.progress>=yi:!s&&t.pipe?.sweetSpot&&t.pipe.pop!==2),m=t.rail?.bridge?t.grind.next&&e.grind?"Hop":"Drop":l?c?"Charge":"Ready":c?this.touch?"Boost":"Air boost":s?"Used":f?"Pop":"Jump";if(this.touch)de(h,m),h.classList.toggle("ready",!!d);else{de(dt("spaceLabel"),m),this.spans[1].classList.toggle("ready",!!d);let x=[e.left||e.right,e.jump,e.spin,e.flip,e.grab,e.front,e.wild,e.grind];this.spans.forEach((g,p)=>g.classList.toggle("held",!!x[p]))}}};var fc=class{constructor(t,e){this.settings=t,this.url=e,this.playing=!1,this.windLevel=0,this.surfLevel=0,this.grindLevel=0}async unlock(){let t=window.AudioContext||window.webkitAudioContext;if(t){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{let e=this.ctx=new t;this.master=e.createGain(),this.master.connect(e.destination),this.music=e.createGain(),this.music.connect(this.master),this.fx=e.createGain(),this.fx.connect(this.master),this.music.gain.value=0,this.noise=e.createBuffer(1,2*e.sampleRate,e.sampleRate);let i=this.noise.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;this.wind=this.loop("lowpass",490,.2),this.surf=this.loop("bandpass",2600,.65),this.grind=this.loop("bandpass",5100,5.1),this.volume(),e.state==="suspended"&&await e.resume()}catch{this.ctx=null}}}loop(t,e,i){let s=this.ctx,r=s.createBufferSource();r.buffer=this.noise,r.loop=!0;let o=s.createBiquadFilter();o.type=t,o.frequency.value=e,o.Q.value=i;let a=s.createGain();return a.gain.value=0,r.connect(o).connect(a).connect(this.fx),r.start(0,Math.random()),{source:r,filter:o,level:a}}async load(){if(!(this.loading||!this.ctx)){this.loading=!0;try{let t=await(await fetch(this.url)).arrayBuffer();this.buffer=await this.ctx.decodeAudioData(t),this.musicStart()}catch{this.loading=!1}}}musicStart(){if(!this.ctx||!this.buffer||!this.playing||this.track)return;let t=this.ctx.createBufferSource();t.buffer=this.buffer,t.loop=!0,t.loopEnd=Math.min(72,this.buffer.duration),t.connect(this.music),this.track=t,this.offset=this.offset||0,t.start(0,this.offset%t.loopEnd),this.began=this.ctx.currentTime-this.offset,this.volume()}run(t,e=!1){this.playing=t,this.ctx&&((!t||e)&&(this.track&&(this.offset=this.ctx.currentTime-this.began,this.track.stop(this.ctx.currentTime+.04),this.track=null),e&&(this.offset=0),this.activity(0,0,0)),t&&(this.load(),this.musicStart()),this.volume())}volume(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this.settings;this.master.gain.setTargetAtTime(e.sound?.86:0,t,.012),this.fx.gain.setTargetAtTime(e.effects,t,.013),this.music.gain.setTargetAtTime(this.playing?e.music*.86:0,t,.023)}beep(t,e,i,s=.1,r=0,o="sine"){if(!this.ctx||!this.settings.sound)return;let a=this.ctx,l=a.currentTime+r,c=a.createOscillator(),h=a.createGain();c.type=o,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(e,l+i),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(s,l+.007),h.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h).connect(this.fx),c.start(l),c.stop(l+i+.02)}swish(t,e,i,s=.22,r=0){if(!this.ctx||!this.settings.sound)return;let o=this.ctx,a=o.currentTime+r,l=o.createBufferSource();l.buffer=this.noise;let c=o.createBiquadFilter(),h=o.createGain();c.type="bandpass",c.Q.value=1.3,c.frequency.setValueAtTime(t,a),c.frequency.exponentialRampToValueAtTime(e,a+i),h.gain.setValueAtTime(0,a),h.gain.linearRampToValueAtTime(s,a+.02),h.gain.exponentialRampToValueAtTime(1e-4,a+i),l.connect(c).connect(h).connect(this.fx),l.start(a,Math.random()),l.stop(a+i+.04)}play(t,e){switch(t){case"ui":this.beep(590,850,.09,.096,0,"triangle");break;case"rewind":this.swish(6200,190,.4,.27),this.beep(1300,130,.35,.08,0,"triangle");break;case"banked":this.beep(530,1740,.22,.083),this.beep(950,2020,.24,.063,.081);break;case"bankLost":this.beep(280,92,.27,.077,0,"triangle");break;case"stunt":this.swish(170,4100,.56,.31);break;case"stuntCharge":this.beep(340,e.sweet?1480:740,.23,.078);break;case"go":this.swish(250,4900,.42,.29),this.beep(127,560,.32,.13,0,"triangle");break;case"pump":this.swish(170,1400,.38,.23),this.beep(112,250,.24,.086,0,"triangle");break;case"transfer":this.swish(320,e.steps===2?6100:3100,.68,.22),this.beep(165,e.steps===2?1430:880,.39,.072,.06,"triangle");break;case"pipePop":this.swish(530,3700,.25,.23),this.beep(320,e.perfect?1300:650,.22,.085,0,"triangle"),e.perfect&&this.beep(580,1750,.27,.06,.049);break;case"jump":this.swish(800,6700,.45,.28),this.beep(149,76,.139,.093);break;case"linked":this.swish(175,2350,.63,.26,.12),this.beep(276,938,.29,.071,.16,"triangle"),this.beep(375,1550,.4,.053,.25,"triangle");break;case"alley":this.swish(400,3500,.45,.18);break;case"trick":this.swish(400,1850,.5,.12);break;case"special":this.swish(190,3800,e.duration*.8,.19),this.beep(355,1255,.27,.042,0,"triangle");break;case"specialDone":this.swish(2100,710,.2,.13),this.beep(1345,870,.147,.067);break;case"airBoost":this.swish(818,6110,.52,.33),this.beep(134,890,.31,.13,0,"triangle"),this.beep(369,960,.43,.064,.048);break;case"railAim":this.swish(260,2900,.41,.21),this.beep(320,980,.18,.07,0,"triangle");break;case"railCharge":this.swish(500,6300,.55,.24),this.beep(190,1200,.43,.064);break;case"railPop":this.beep(1890,440,.13,.093),this.swish(320,e.sweet?7100:4e3,.48,.34),e.hop&&this.swish(290,4650,.51,.22,.1),e.sweet&&this.beep(170,1330,.29,.078,.039,"triangle");break;case"rail":this.beep(1870,890,.23,.1),this.swish(6410,3025,.18,.18);break;case"land":this.swish(2800,180,.46,.4),this.beep(134,46,.21,e.big?.24:.16);break;case"score":this.beep(720,1100,.22,.04,.024),this.beep(980,1400,.23,.04,.09);break;case"bolt":{let i=710+e.seq*132;this.beep(i,i*1.24,.17,.098),this.beep(i*1.5,i*1.63,.26,.055,.031);break}case"hoop":this.beep(661,1490,.37,.11),this.swish(1200,5200,.51,.21);break;case"rush":case"boost":this.swish(185,1070,.74,.48),this.beep(92,439,.56,.135,0,"triangle"),this.beep(868,1710,.42,.038,.1);break;case"crash":this.swish(2750,91,.9,.58),this.swish(2940,164,.63,.21,.15),this.beep(231,42,.29,.24,0,"triangle");break;case"finish":this.swish(400,3100,.78,.29),this.beep(598,1350,.27,.1),this.beep(970,1810,.47,.07,.12),this.beep(1302,1783,.6,.058,.21);break}}activity(t,e,i){if(!this.ctx)return;let s=this.ctx.currentTime;this.wind.level.gain.setTargetAtTime(t*.195,s,.12),this.wind.filter.frequency.setTargetAtTime(370+464*t,s,.094),this.surf.level.gain.setTargetAtTime(e*.071,s,.04),this.surf.filter.frequency.setTargetAtTime(1800+1100*e,s,.04),this.grind.level.gain.setTargetAtTime(i*.13,s,.015),this.grind.filter.frequency.setTargetAtTime(3590+Math.random()*1307,s,.025)}update(t){if(!this.playing||!this.ctx)return;let e=t.pipe?Math.min(1.58,t.velocity/106):t.speed/22;this.activity(e*(t.air?1.12:.82),t.air||t.rail?0:e*(.44+Math.abs(t.turn)+t.brake),t.rail?1:0),this.music.gain.setTargetAtTime(this.settings.music*(t.air?.67:.86),this.ctx.currentTime,.14)}};var Rt=n=>document.getElementById(n),$e=n=>Math.round(n).toLocaleString("en-US"),Wo=n=>window.embeddedMedia?.[n]||"media/"+n,we=n=>'<svg aria-hidden="true"><use href="#i-'+n+'"/></svg>',Se=window.matchMedia("(pointer: coarse)").matches,H1=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Nt={sound:!0,music:.32,effects:.72,hints:!0,lowMotion:H1,quality:"Auto",trail:0,best:[],endlessBest:0,cityBest:0,megaBest:0,megaCombo:0,plays:0};try{let n=JSON.parse(localStorage.getItem("powder.rush.v1"));n&&Array.isArray(n.best)&&De[n.trail]&&Object.assign(Nt,n)}catch{}Nt.best=De.map((n,t)=>Number(Nt.best[t])||0);var yp=De.findIndex(n=>n.id==="clouds"),ru=De.findIndex(n=>n.id==="halfpipe"),ks=De.findIndex(n=>n.id==="pipe-city"),os=De.findIndex(n=>n.id==="mega-park"),dc=n=>n===os?"megaBest":n===ks?"cityBest":"endlessBest",V1=["#mega-endless","#endless-mega-park","#mega-park-endless"].includes(location.hash),Ue=V1||!location.hash&&Nt.trail===os&&!!Nt.endlessMega,oe="home",jt=location.hash==="#big-air"?yp:location.hash==="#halfpipe"?ru:location.hash==="#pipe-city"?ks:Ue||location.hash==="#mega-park"?os:Nt.trail,vp=n=>n.pipe?n.walls+" walls":n.length.toLocaleString("en-US")+" m",Dr=()=>{try{localStorage.setItem("powder.rush.v1",JSON.stringify(Nt))}catch{}};function ou(){let n=De[jt];Rt("trailName").textContent=Ue?"Endless Mega Park":n.name,Rt("app").classList.toggle("endlessMega",Ue),Rt("trailIcon").innerHTML='<use href="#i-'+(Ue?"infinity":n.icon)+'"/>',Rt("level").textContent=Ue?Nt.megaCombo?"Best combo":"5 pipes":n.level;for(let[e,i]of[["quickPipe",ru],["quickCity",ks]]){let s=i===jt,r=De[i],o=Rt(e);o.innerHTML=s?we("infinity")+"Endless":we(r.icon)+r.name,o.title=s?"Endless "+r.name+" \xB7 Best "+$e(Nt[dc(i)]):i===ks?"Grind or jump between five giant halfpipes":"Ride the 18-wall halfpipe",o.setAttribute("aria-label",s?"Endless "+r.name:"Ride "+r.name)}let t=Nt.megaCombo?$e(Nt.megaCombo):"Loops + gaps";Rt("length").textContent=Ue?t:n.pipe?vp(n):Number(n.length/1e3).toFixed(2).replace(/0$/,"")+" km",Rt("best").textContent=$e(Ue?Nt.megaBest:Nt.best[jt]),Rt("best").classList.toggle("long",Rt("best").textContent.length>9),Rt("app").dataset.trail=jt}function G1(){let n=Oi(782);for(let t=0;t<83;t++){let e=document.createElement("i"),i=n()**3;e.style.cssText="left:"+n()*121+"%;width:"+(2+5*i)+"px;height:"+(2+3*i)+"px;--a:"+(.25+n()*.65)+";animation-duration:"+(5+(1-i)*10+n()*3)+"s;animation-delay:-"+n()*18+"s",Rt("drift").append(e)}}G1();ou();var Te=new fc(Nt,Wo("first-chair.mp3")),rs=new uc(Nt,Se),Ur=new Set,pc=new Map,Bi={},ki=Rt("panel"),W1=Rt("panelTitle"),q1=Rt("panelBody"),Ge=(n,t,e="primary",i="")=>`<button id="${n}" class="slab ${e}">${i?we(i):""}${t}</button>`,X1=n=>"<kbd>"+n+"</kbd>",ri="",zo,Ke,Ct,Ti,rn,An,Ho=0,Oo=0,on,mc,xp,su;window.addEventListener("load",()=>{let n=navigator.connection;if(!location.protocol.startsWith("http")||!Image.prototype.decode||n?.saveData||n?.effectiveType?.includes("2g"))return;let t=()=>{if(oe!=="home"||document.hidden||Ke)return;let e=De[jt],i=["snow","pines",e.id];e.pipe||i.push("rocks"),e.megaPark&&i.push("cliff"),su=new Map(i.map(s=>{let r=new Image;return r.fetchPriority="low",r.src=Wo(s+".webp"),[s,r.decode().then(()=>r,()=>null)]}))};window.requestIdleCallback?window.requestIdleCallback(t):setTimeout(t,100)},{once:!0});var an={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"jump",KeyG:"grind",KeyZ:"spin",KeyJ:"spin",KeyX:"flip",KeyK:"flip",KeyC:"grab",KeyL:"grab",KeyV:"front",KeyI:"front",KeyB:"wild",KeyO:"wild"};Pn.forEach(({id:n},t)=>{an["Digit"+(t+1)]=an["Numpad"+(t+1)]=n});function Zi(n){oe=n,Rt("app").dataset.state=n,Rt("home").hidden=!["home","loading"].includes(n),Rt("replay").hidden=n!=="replay",Rt("hud").hidden=!["playing","finishing"].includes(n),Rt("mountain").hidden=n==="home",Rt("pause").hidden=Rt("rewind").hidden=n!=="playing",Rt("rewindFx").hidden=n!=="rewinding",Rt("toolbar").hidden=n!=="playing"&&n!=="home",Rt("loading").hidden=n!=="loading"}function au(){Rt("app").classList.toggle("reduced",!!Nt.lowMotion),Rt("drift").hidden=Nt.lowMotion;let n=Nt.sound?"Mute sound":"Turn sound on";Rt("sound").setAttribute("aria-label",n),Rt("sound").title=n+" (M)",Rt("sound").innerHTML=we(Nt.sound?"sound":"mute"),Rt("fullscreen").hidden=!document.fullscreenEnabled}au();function sn(n){Ue=Nt.endlessMega=!1,jt=Nt.trail=(De.length+jt+n)%De.length,ou(),Dr();let t=Rt("trailInfo");t.classList.remove("switch"),t.offsetWidth,t.classList.add("switch"),Te.play("ui")}function gc(n){clearTimeout(xp),Rt("toast").textContent=n,Rt("toast").hidden=!1,xp=setTimeout(()=>Rt("toast").hidden=!0,2e3)}function Rn(n=!1){n||Ur.clear(),pc.clear();for(let t in Bi)Bi[t]=!1;if(n)for(let t of Ur)Bi[an[t]]=!0;if(Ct)for(let t in Ct.taps)Ct.taps[t]=0;document.querySelectorAll("[data-hold]").forEach(t=>t.classList.remove("down"))}function bp(){zo?.stop(),zo=null}function Fr(){bp(),ki.open&&ki.close(),ri=""}function zs(n,t,e,i,s){bp(),ri=n,W1.textContent=t,q1.innerHTML=e,ki.dataset.mode=n,Rt("close").hidden=n==="pause"||n==="results";for(let[r,o]of Object.entries(i))o&&(Rt(r).onclick=o);ki.open||ki.showModal(),s?Rt(s).focus({preventScroll:!0}):Rt("close").focus({preventScroll:!0}),ki.scrollTop=0}function Nr(){oe==="paused"?ri==="pause"?Bs():uu():oe==="results"?ri==="results"?xc():yc():(Fr(),Rt("play").focus({preventScroll:!0}))}function xc(){cancelAnimationFrame(on),Fr(),Rn(),Te.run(!1,!0),An=null,ou(),Zi("home"),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function _c(){oe==="playing"&&Hs();let n=oe==="home",t=De[jt].pipe||jt===os?jt:yp;zs("book","Trick book",`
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
      ${Ge("bookPlay",n?Ue?"Ride endless":"Ride "+De[t].name:"Resume","primary",n?"bolt":"play")}
    </div>`,{bookPlay:n?()=>{jt!==t&&sn(t-jt),Os()}:Bs},"bookPlay"),zo=Vd(Wo,Nt,jt===ks||Ue)}function lu(){let n=(l,c)=>`<div><span>${l.map(X1).join("")}</span>${c}</div>`,t=De[jt].pipe,e=jt===ks||Ue,i=jt===os,s=Ue?`Hold ${Se?"Wild + Spin":"B + Z"} as you ride through the gates, over canyons and into five giant halfpipes. Land a trick on every jump to keep one combo going.`:i?"Ride straight through the pink gates for giant loops and the blue gates for corkscrews. Steer wide for side jumps and rails.":e?`Start in pipe 3. Tap ${Se?"Grind":"G"} to catch a rail. On the rail, aim with \u2190 \u2192 and tap ${Se?"Hop":"G again"} to flip onto the pink line. Chain up to five rails in one jump.`:t?"Pick a wall with an arrow. The board carries you across after each landing. Press the arrow toward the next wall to pump for more height.":"You ride downhill automatically. Steer onto a ramp to take off or jump anywhere.",r=Ue?`<p>${we("loop")}<span><b>Stay centered.</b> The gates lead into loops and corkscrews. ${Se?"Tap Pop":"Press Space"} on gold for a bigger exit.</span></p>
      <p>${we("city")}<span><b>Chain the rails.</b> Ride straight for the first grind. ${Se?"Tap Hop":"Tap G"} on a rail to flip to the next one. ${Se?"Hold Grind":"Hold G"} to catch more as you cross the pipes.</span></p>
      <p>${we("pipe")}<span><b>Pick a line.</b> Hold an arrow off the lip to transfer. The last wall sends you into the next lap.</span></p>`:i?`<p>${we("loop")}<span><b>Time your exit.</b> Tap ${Se?"Pop":"Space"} when the track turns gold for extra air. Hold ${Se?"Nose press":"V"} to exit with a frontflip.</span></p>
      <p>${we("bolt")}<span><b>Cross the canyon.</b> Stay centered to hit all three rings. Hold ${Se?"Wild and Spin":"B + Z"} to stack tricks, then boost after the last ring.</span></p>`:e?`<p>${we("bolt")}<span><b>Jump farther.</b> ${Se?"Tap Hop":"Tap G"} on gold to clear an extra crossing. ${Se?"Charge":"Space"} in the air powers up your next jump.</span></p>
      <p>${we("pipe")}<span><b>Flip into the pipe.</b> Ride off the end, or ${Se?"tap Drop":"release G and tap Space"}. Press ${Se?"Nose press":"V"} for a frontflip. Hold ${Se?"Spin + Wild":"Z + B"} to stack tricks.</span></p>
      <p>${we("city")}<span><b>Keep going.</b> ${Se?"Hold Grind to take every rail.":"Hold G to catch each rail and tap Space to hop."} To fly straight across, hold just an arrow off the lip. Tap again to skip a pipe.</span></p>`:t?`<p>${we("pipe")}<span><b>Go higher.</b> Tap ${Se?"Pop":"Space"} as you cross the blue line. Tap ${Se?"Boost":"Space again"} in the air for extra lift.</span></p>
      <p>${we("bolt")}<span><b>Link walls.</b> Hold ${Se?"Wild":"B"} through landings and add ${Se?"a spin or flip":"Z + X"} in the air. Land a trick on every wall to keep your streak. Rush doubles your points.</span></p>
      <p>${we("pipe")}<span><b>Alley-oop.</b> While airborne, hold ${Se?"Spin":"Z"} and the arrow toward the opposite wall to spin uphill.</span></p>`:`<p>${we("peak")}<span><b>Stack tricks.</b> Hold B to chain wild moves. Add a flip or a spin. Release, then press again on the next jump. Your board levels out to land.</span></p>
    <p>${we("bolt")}<span><b>Build Rush.</b> Collect bolts, hit rings and mix up tricks for double points and a burst of speed. Try the same keys on rails.</span></p>`,o=(t||i)&&Se,a=o?`<div class="controls">
    <div><h3>On the snow</h3>${n(["\u2190","\u2192"],Ue?"Carve / transfer":e?"Transfer":i?"Carve":"Pump")}${e?n(["Grind"],"Catch / hop"):n(["Pop"],"Extra height")}</div>
    <div><h3>In the air</h3>${n(["Wild"],"Chain tricks")}${n(["Boost"],"More air")}</div>
  </div>`:`<div class="controls">
    <div><h3>On the snow</h3>
    ${n(["\u2190","\u2192"],Ue?"Carve / transfer":e?"Pump / transfer":t?"Pump left / right":"Carve")}
    ${e?n(["G"],"Catch / hop"):n(["\u2191","\u2193"],"Tuck / brake")}
    ${n(["Space"],t?"Pop off lip":i?"Pop on gold":"Jump")}
    ${n(["T"],"Trick book")}</div>
    <div><h3>In the air</h3>
    ${n(["X","V"],"Backflip / frontflip")}
    ${n(["Z","C"],"Spin / grab")}
    ${n(["B"],"Wild tricks")}
    ${n(["Space"],"Air boost")}</div>
    </div>`;zs("help",Ue?"Endless Mega Park":i?"Ride Mega Park":e?"Ride Pipe City":t?"Ride the pipe":"How to play",`
    <p class="intro">${s}</p>
    ${a}
    <div class="advice">${r}
      <p>${we("rewind")}<span><b>${Se?"Tap Bank":"Press E"} to save your bonus.</b> ${Ue?"Banking keeps your combo going.":"Land more tricks to grow it up to 8\xD7."} Miss a trick and lose the bonus. ${Se?"Tap the rewind button":"Press Q"} to retry the last five seconds.</span></p>
    </div>
    <p class="aliases">${o?"Pause to replay tricks or finish an endless ride.":"WASD to ride &nbsp; \xB7 &nbsp; 1\u20138 for specials &nbsp; \xB7 &nbsp; Y to replay &nbsp; \xB7 &nbsp; Esc to pause &nbsp; \xB7 &nbsp; R to restart"}</p>
    <div class="helpButtons">${Ge("helpBook","Trick book","light","book")}${Ge("okHow",oe==="home"?"Drop in":"Resume","primary","play")}</div>
  `,{okHow:oe==="home"?Os:Bs,helpBook:_c},"okHow")}function Mp(n,t){return'<div class="medals">'+n.medals.map((e,i)=>`<span class="${t>=e?"achieved":""}">${we("cup")}<strong>${$e(e)}</strong>${t>=e?we("check"):""}</span>`).join("")+"</div>"}function cu(){let n=De[jt],t=n.pipe||n.megaPark,e=De.map((i,s)=>`<button class="choice ${s===jt?"selected":""}" id="course${s}" aria-pressed="${s===jt}">
   <img src="${Wo(i.id+".webp")}" alt="">
   <span>${i.name}<small>${i.level} &nbsp; \xB7 &nbsp; ${vp(i)}</small></span>
   ${s===jt?we("check"):""}</button>`).join("");zs("trails","Choose a trail",`<div class="courses">${e}</div>
    <h3>Medal targets</h3>${Mp(n,Nt.best[jt])}
    <div class="trailActions">${Ge("goTrail","Drop in","primary","play")}${t?Ge("goEndless","Endless","light","infinity"):""}</div>`,{goTrail:()=>qo(!1),goEndless:t&&bc},Ue?"goEndless":"goTrail"),De.forEach((i,s)=>Rt("course"+s).onclick=()=>{sn(s-jt),cu()})}function Sp(){let n=(e,i)=>`<label class="setting">${e}<input type="checkbox" id="opt-${i}" ${Nt[i]?"checked":""}></label>`,t=(e,i)=>`<label class="setting">${e}<input id="opt-${i}" type="range" min="0" max="100" value="${Math.round(Nt[i]*100)}"></label>`;zs("options","Settings",`
    ${n("Sound","sound")}
    ${t("Music","music")}
    ${t("Riding sounds","effects")}
    ${n("Control hints","hints")}
    ${n("Reduce motion","lowMotion")}
    <label class="setting">Graphics<select id="quality">${["Auto","Low","High"].map(e=>"<option "+(Nt.quality===e?"selected":"")+">"+e+"</option>").join("")}</select></label>
    ${Ge("saveOptions","Done")}
  `,{saveOptions:Nr},"saveOptions");for(let e of["sound","music","effects","hints","lowMotion"]){let i=Rt("opt-"+e);i.oninput=()=>{let s=i.type==="range";Nt[e]=s?i.valueAsNumber/100:i.checked,s&&Nt[e]>0&&(Nt.sound=Rt("opt-sound").checked=!0),Te.volume(),au(),Dr()},e==="effects"&&(i.onchange=()=>Te.play("ui"))}Rt("quality").onchange=()=>{Nt.quality=Rt("quality").value,Dr(),Ke?.resize()}}function hu(){let n=oe==="results",t=n?Ti.best:Ti.last;if(!t){gc("Land a trick to watch the replay");return}let e=oe;e==="playing"&&(cancelAnimationFrame(on),Rn(),Te.run(!1)),Fr(),Zi("replay"),rn=new ec(Ke,t,n,()=>{rn.close(),rn=null,Zi(n?"results":"paused"),Ke.render(Ct,0),e==="playing"?Bs():n?yc():uu()})}function uu(){let n=Ct.endless;zs("pause","Paused",`
  <p class="runInfo">${we(Ct.course.icon)} ${(n?"Endless ":"")+Ct.course.name} <b>\xB7</b> ${$e(Ct.score)} pts</p>
  <div class="menuButtons">
   ${Ge("resume","Resume","primary","play")}
   <div>${Ge("rewindPaused","Rewind 5s","dark","rewind")}${Ti.last?Ge("seeLast","Replay trick","dark","film"):""}</div>
   <div>${Ge("restart","Restart","dark","restart")}${Ge("pauseBook","Trick book","dark","book")}</div>
   <div>${Ge("pauseHelp","Controls","dark","keyboard")}${Ge("pauseSettings","Settings","dark","gear")}</div>
  </div>
  <button class="textBtn" id="quit">${n?"End ride & save score":"Back to main menu"}</button>`,{resume:Bs,rewindPaused:fu,seeLast:Ti.last&&hu,restart:Vo,pauseHelp:lu,pauseBook:_c,pauseSettings:Sp,quit:n?Y1:xc},"resume")}function wp(){let n=Ct.endless;mc=Ct.score>(n?Nt[dc(jt)]:Nt.best[jt]),mc&&(n?Nt[dc(jt)]=Ct.score:Nt.best[jt]=Ct.score),Ct.flow&&(Nt.megaCombo=Math.max(Nt.megaCombo,Ct.flow.best)),Nt.plays++,Dr()}function Y1(){Ct.settleBank("finish"),An=null,Ct.score=Math.round(Ct.score),wp(),Zi("results"),Te.run(!1,!0),Te.play("finish"),yc()}function yc(){let n=Ct.course,t=Ct.stats,e=Ct.pipe,{endless:i,flow:s}=Ct,r=i?Nt[dc(jt)]:Nt.best[jt],o=Ti.best,a=Vr(o?.parts||t.bestList).join(" + "),l=i?"Endless ride":["Run complete","Bronze run","Silver run","Gold run"][Tu(n,Ct.score)],c=Math.round(Ct.time*10),h=Math.floor(c/600),u=(c%600/10).toFixed(1).padStart(4,"0"),f=s?[[$e(s.best),"Best combo"],[$e(t.tricks),"Tricks"],[$e(s.walls),"Walls"],[$e(s.hops),"Rail hops"]]:e?[[e.highest.toFixed(1)+" m","Peak air"],[e.bestWalls,"Walls linked"],[e.bestMoves,"Combo moves"],e.multi?[e.transfers,"Transfers"]:[e.perfect,"Perfect pops"]]:[[t.tricks,"Tricks"],[t.combo,"In one jump"],[t.airTime.toFixed(1)+"s","Air time"],[t.best+"\xD7","Best chain"]],d=n.megaPark?Ge("otherTrail",s?"Classic park":"Ride endless","dark",s?"loop":"infinity"):e?Ge("otherTrail",e.endless?De[jt].walls+" walls":"Ride endless","dark",e.endless?n.icon:"infinity"):Ge("otherTrail","Next trail","dark","next"),m=!s&&e?.multi?[`${e.visited.size} / ${e.centers.length} pipes visited`,t.rails&&`${t.rails} grind${t.rails===1?"":"s"} (${$e(e.railDistance)} m)`,e.hops&&`${e.longestLine} rails in one jump`,e.railPops&&`${e.railPops} gold pop${e.railPops===1?"":"s"}`,(e.doubles||!t.rails)&&`${e.doubles} double transfer${e.doubles===1?"":"s"}`].filter(Boolean).join(" &nbsp; \xB7 &nbsp; "):"",x=Ct.parkStats,g=(_,w)=>$e(_)+" "+w+(_===1?"":"s"),p=s?[g(x.loops+x.spirals,"stunt"),g(x.gaps,"gap"),g(s.rails,"crossing rail"),g(s.transfers,"transfer")].join(" &nbsp; \xB7 &nbsp; "):x?`${x.loops+x.spirals} / 6 stunts &nbsp; \xB7 &nbsp; ${x.gold} gold exits &nbsp; \xB7 &nbsp; ${x.gaps} / 4 gaps &nbsp; \xB7 &nbsp; ${x.perfect} perfect`:"",b=Ct.bank,y=s&&Nt.megaCombo?"Combo record &nbsp; "+g(Nt.megaCombo,"move")+" &nbsp; \xB7 &nbsp; ":!s&&e?.bestPoints?"Best combo &nbsp; "+$e(e.bestPoints)+" &nbsp; \xB7 &nbsp; ":"";zs("results",l,`
    <p class="runInfo">${we(n.icon)} ${n.name} <b>\xB7</b> ${s?(s.distance/1e3).toFixed(2)+" km <b>\xB7</b> ":e?e.hits+(e.hits===1?" wall":" walls")+" <b>\xB7</b> ":""}${h}:${u}</p>
    <div class="bigScore">${$e(Ct.score)}</div>
    <span class="newBest">${mc?"New personal best!":"Best  "+$e(r)}</span>
    ${i?"":Mp(n,Ct.score)}
    <div class="stats">${f.map(([_,w])=>`<span><b>${_}</b>${w}</span>`).join("")}</div>
    ${m||p?`<p class="cityStats">${m||p}</p>`:""}
    ${b.total?`<p class="bankStats">Banked bonus &nbsp; <strong>+${$e(b.total)}</strong>${b.count>1?" &nbsp; \xB7 &nbsp; Best bank "+$e(b.best):""}</p>`:""}
    ${t.bestMove?'<p class="bestMove">'+y+"Best move &nbsp; +"+$e(o?.pts||t.bestMove)+"<b>"+a+"</b></p>":""}
    <div class="menuButtons">${Ge("retry","Ride again","primary","restart")}
      <div>${Ti.best?Ge("seeBest","Replay best","dark","film"):""}${d}</div>
    </div>
    <button id="homeResults" class="textBtn">Main menu</button>`,{retry:Vo,seeBest:Ti.best&&hu,otherTrail:n.megaPark||e?i?()=>qo(!1):bc:()=>{sn(1),Os()},homeResults:xc},"retry")}function Hs(){oe==="playing"&&(cancelAnimationFrame(on),Rn(),Zi("paused"),Te.run(!1),uu())}function Bs(){oe==="paused"&&(Fr(),Rn(),Zi("playing"),Te.run(!0),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Ho=performance.now(),on=requestAnimationFrame(vc))}function fu(){if(oe!=="playing"&&ri!=="pause")return;if(!An.steps){gc("At the start of the run");return}cancelAnimationFrame(on),Fr(),Rn(!0),Zi("rewinding"),Te.run(!1),Te.play("rewind"),Ke.spray.reset(),Ke.trails.reset();let n=performance.now(),t=An.steps,e=!1,i=()=>{e=!0};window.addEventListener("blur",i);function s(r){let o=Nt.lowMotion?1:Math.max(0,Math.min(1,(r-n)/435));if(o<1){let l=Math.round(t*o);Rt("rewindTime").textContent="\u2212"+(l*Ii).toFixed(1)+" s",Ke.scrub(An.at(l).ride),on=requestAnimationFrame(s);return}window.removeEventListener("blur",i);let a=An.restore(Ct,Ti);Oo=0,rs.reset(),Zi("playing"),Ke.scrub(Ct),rs.update(Ct,Bi),Te.run(!0),Nt.lowMotion&&gc("Rewound "+a.toFixed(1)+" s"),Ho=performance.now(),on=requestAnimationFrame(vc),(document.hidden||e)&&Hs()}s(n)}function $1(n,t){Ti.event(n,t),Te.play(n,t),Ke.event(Ct,n,t),rs.event(Ct,n,t),n==="finish"&&(oe="finishing",wp(),Rn(),rs.update(Ct,Bi),Rt("pumpCue").hidden=!0,Rt("toolbar").hidden=!0,Rt("tip").hidden=!0,rs.popup("Finish!",mc?"New personal best":Ct.course.name,$e(Ct.score)))}function vc(n){if(oe!=="playing"&&oe!=="finishing")return;let t=Math.max(0,(n-Ho)*.001),e=Math.min(.12,t);for(Ho=n,Oo+=e;Oo>=Ii;)Ct.step(Ii,Bi),Ti.record(Ct),Ct.finished?An=null:An.record(Ct,Ti),Oo-=Ii;if(oe==="playing"&&Ke.performance(t),Ke.render(Ct,e),Te.update(Ct),oe==="playing")rs.update(Ct,Bi);else if(Ct.tail>=1.15){Zi("results"),Te.run(!1,!0),yc();return}on=requestAnimationFrame(vc)}function Os(){return qo(Ue)}function Vo(){return qo(!!Ct?.endless)}function bc(){return qo(!0)}function _p(n){if(jt===n)return bc();sn(n-jt),Os()}async function qo(n){if(oe==="loading")return;cancelAnimationFrame(on),Fr(),Rn(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Te.unlock(),Te.run(!1,!0),Te.play("go"),Zi("loading"),Ue=Nt.endlessMega=jt===os&&n,Nt.trail=jt,Dr();let t=Zo(jt,{lap:Ue?1:0});t.pipe&&n&&(t.walls=1/0),Rt("mountain").style.setProperty("--sky",t.sky),Ti=new tc,Ct=new $s(t,$1),An=new Ql(Ct,Ti),rs.reset();try{await document.fonts.ready,Ke||(Ke=new hc(Rt("world"),Nt,Wo));let e=su;su=null,await Ke.prepare(t,e),Ke.render(Ct,.18)}catch(e){console.error("Unable to start the run",e),xc(),zs("error","Lift stopped",`<p class="intro">The mountain couldn\u2019t load. Check your connection and make sure your browser has hardware acceleration enabled.</p>${Ge("tryAgain","Try again")}`,{tryAgain:Vo},"tryAgain");return}Zi("playing"),rs.update(Ct,Bi),Te.run(!0,!0),Oo=0,Ho=performance.now(),on=requestAnimationFrame(vc),document.hidden&&Hs()}function Tp(){Nt.sound=!Nt.sound,Dr(),Te.volume(),au(),Te.play("ui"),Rt("opt-sound")&&(Rt("opt-sound").checked=Nt.sound)}async function Ep(){if(document.fullscreenEnabled)try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{gc("Full screen is unavailable here.")}}document.addEventListener("fullscreenchange",()=>{let n=!!document.fullscreenElement;Rt("fullscreen").innerHTML=we(n?"reduce":"full");let t=n?"Exit full screen":"Full screen";Rt("fullscreen").title=t+" (F)",Rt("fullscreen").setAttribute("aria-label",t)});function Go(n){Bi[n]=[...Ur].some(t=>an[t]===n)||[...pc.values()].includes(n),document.querySelector('[data-hold="'+n+'"]')?.classList.toggle("down",Bi[n])}function K1(n,t){let e=an[n];e&&(Ur.add(n),Go(e),t.repeat||Ct.press(e,Bi))}document.addEventListener("pointerdown",()=>Te.unlock(),{capture:!0});document.addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey||n.isComposing)return;let t=n.code;n.repeat||Te.unlock();let e=t==="Enter"||t==="NumpadEnter";if(t==="KeyM"){n.repeat||Tp();return}if(t==="KeyF"&&!ki.open){n.repeat||Ep();return}if(rn){rn.key(n);return}if(t==="KeyQ"&&(oe==="playing"||ri==="pause")){n.preventDefault(),n.repeat||fu();return}if(t==="KeyY"&&(oe==="playing"||ri==="pause"||ri==="results")){n.preventDefault(),n.repeat||hu();return}if(t==="KeyT"&&(ri==="book"||ri==="pause"||ri==="help"||!ki.open&&["home","playing"].includes(oe))){n.preventDefault(),n.repeat||(ri==="book"?oe==="paused"?Bs():Nr():_c());return}if(ki.open){if(zo&&zo.key(t)){n.preventDefault();return}if(t==="Escape"){n.preventDefault(),n.repeat||Nr();return}if(n.repeat&&(e||t==="Space")){n.preventDefault();return}!n.repeat&&ri==="trails"&&["ArrowLeft","ArrowRight"].includes(t)?(n.preventDefault(),sn(t==="ArrowLeft"?-1:1),cu()):!n.repeat&&ri==="pause"&&t==="KeyP"?Bs():!n.repeat&&["pause","results"].includes(ri)&&t==="KeyR"&&Vo();return}if(oe==="home"){if(n.repeat)return;if(e||t==="Space"){if(n.target instanceof HTMLButtonElement&&n.target.matches(":focus-visible"))return;n.preventDefault(),Os()}else t==="ArrowLeft"||t==="ArrowRight"?(n.preventDefault(),sn(t==="ArrowLeft"?-1:1),document.activeElement.blur()):t==="KeyH"&&lu()}else if(oe==="rewinding"&&an[t])n.preventDefault(),Ur.add(t),Go(an[t]);else if(oe==="playing"){if(t==="Escape"||t==="KeyP"){n.preventDefault(),n.repeat||Hs();return}if(t==="KeyE"){n.preventDefault(),n.repeat||Ct.press("bank");return}if(t==="KeyR"){n.repeat||Vo();return}an[t]&&(n.preventDefault(),n.repeat||K1(t,n))}});document.addEventListener("keyup",n=>{Ur.delete(n.code),an[n.code]&&Go(an[n.code])});for(let n of document.querySelectorAll("[data-hold]")){n.addEventListener("pointerdown",e=>{if(oe!=="playing")return;e.preventDefault(),n.setPointerCapture(e.pointerId);let i=n.dataset.hold;pc.set(e.pointerId,i),Go(i),Ct.press(i,Bi)});let t=e=>{pc.delete(e.pointerId),Go(n.dataset.hold)};n.addEventListener("pointerup",t),n.addEventListener("pointercancel",t),n.addEventListener("lostpointercapture",t),n.oncontextmenu=e=>e.preventDefault()}for(let[n,t]of Object.entries({bank:()=>{oe==="playing"&&Ct.press("bank")},rewind:fu,play:Os,quickMega:()=>{sn(os-jt),Os()},quickEndless:()=>{sn(os-jt),bc()},quickPipe:()=>_p(ru),quickCity:()=>_p(ks),help:lu,guide:_c,previous:()=>sn(-1),next:()=>sn(1),trailInfo:cu,settings:Sp,fullscreen:Ep,sound:Tp,close:Nr,pause:Hs}))Rt(n).onclick=t;document.addEventListener("click",n=>{n.target.closest("button:not(#play,#sound,#previous,#next)")&&Te.play("ui"),n.detail&&n.target.closest("button:focus")&&n.target.closest("button").blur()});ki.addEventListener("cancel",n=>{n.preventDefault(),Nr()});ki.addEventListener("click",n=>{n.target===ki&&!["pause","results"].includes(ri)&&Nr()});window.addEventListener("blur",()=>{Rn(),rn?.pause(),oe==="playing"&&Hs()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Rn(),rn?.pause(),Hs())});window.addEventListener("resize",()=>{Ke?.resize(),rn&&rn.seek(rn.time),Ke&&Ct&&(oe==="paused"||oe==="results")&&Ke.render(Ct,0)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
