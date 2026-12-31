(()=>{var Al=[{name:"Alpine Dawn",sky:"mega-park",light:6,glow:[.078,.785,.6,"#ffb673",.37],accent:"#ffe394"},{name:"Whiteout",sky:"whiteout",light:5,glow:[.12,.86,.64,"#f4f9ff",.42],accent:"#d6f9ff",paint:{snow:"#f2f8ff",shade:"#809fbc",shadeDeep:"#465e7d",fog:"#d3e1eb",flags:"#ff521b",second:"#155690",sun:"#dbf2ff"}},{name:"Moonlit Forest",sky:"moonwood",light:2,glow:[.728,.863,.48,"#7dc6ff",.27],accent:"#5fffcf",paint:{snow:"#a9d9fc",shade:"#335895",shadeDeep:"#192f62",fog:"#34568c",flags:"#ef4bb1",second:"#28ffd0",sun:"#a6d9ff"}},{name:"Neon Heights",sky:"afterglow",light:4,accent:"#ff90ed",paint:{snow:"#dadeff",shade:"#5651b4",shadeDeep:"#2f2a78",fog:"#7d67ab",flags:"#ff33b6",second:"#20f9ff",sun:"#ffd7fa"}},{name:"Frozen Falls",sky:"icefalls",light:0,glow:[.871,.955,.67,"#beffff",.53],accent:"#72f6ff",paint:{snow:"#f8ffff",shade:"#53afd7",shadeDeep:"#116591",fog:"#89d7fa",flags:"#ff395a",second:"#0454b8",sun:"#efffff"}},{name:"Caldera",sky:"caldera",light:1,glow:[.23,.81,.71,"#ff7030",.39],accent:"#ffb267",paint:{snow:"#ffdabd",shade:"#a46c81",shadeDeep:"#5b344e",fog:"#a4505c",flags:"#ff5328",second:"#532184",sun:"#ffa063"}}],Rl=i=>Al[(i-1)%Al.length];var ia=2*Math.PI,vs=i=>i*i*(3-2*i),dp=(i,t,e)=>{let n=Math.hypot(i,t,e);return[i/n,t/n,e/n]},hp=(i,t)=>dp(i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]),Cn=.79,We=-.19,qe=80,Jn=i=>1-vs(Math.min(1,i/18));function or(i,t,e,n,s,r=1){let o=[],a=i==="loop",l=a?72:r===2?128:98,c=(u,h,f,d)=>o.push({x:s*u,s:e+h,h:f,up:d});if(a){let h=l-56,f=-n*.42,d=f/(n+h/ia),x=g=>-6*vs(g)+d*28*g*g*(g-1);for(let g=0;g<24;g++){let m=g/24;c(x(m),m*28,1.85*vs(m),[0,1,We*Jn(m*28)])}for(let g=0;g<=128;g++){let m=g/128,p=ia*m;c(-6*Math.cos(Math.PI*m)+f*Math.sin(p),28+h*m+n*Math.sin(p),1.85+n*(1-Math.cos(p)),[0,Math.cos(p),Math.sin(p)])}for(let g=1;g<=24;g++){let m=1-g/24;c(-x(m),l-m*28,1.85*vs(m),[0,1,We*Jn(m*28)])}}else{let u=128*r;for(let h=0;h<=u;h++){let f=h/u,d=ia*r*vs(f),x=n*(1-Math.cos(d))+4.85*Math.sin(f*Math.PI)**2,g=Jn(l*Math.min(f,1-f));c(n*Math.sin(d),l*f,x,[-s*Math.sin(d)*(1-g),g+Math.cos(d)*(1-g),We*g])}o[u].x=o[u].h=0}return pp({type:"stunt",kind:i,name:t,x:0,s:e,len:l,hand:s,turns:r,path:o,loop:a,stunt:!0})}function pp(i){let{path:t}=i,e=0;for(let n=0;n<t.length;n++){let s=t[n],r=t[n-1]||s,o=t[n+1]||s;e+=Math.hypot(s.x-r.x,s.h-r.h+We*(s.s-r.s),s.s-r.s),s.at=e,s.tangent=dp(o.x-r.x,o.h-r.h+We*(o.s-r.s),r.s-o.s),s.side=hp(s.tangent,s.up),s.up=hp(s.side,s.tangent)}return i.length=e,i}var Kr=[{secret:"lift",name:"Skywire",action:"Hop to gondola",move:"Gondola hop",height:21},{secret:"ice",name:"Ice Vault",action:"Ride the ceiling",move:"Ice inversion",height:11},{secret:"roofs",name:"Rooftop Run",action:"Jump the chimney",move:"Chimney hop",height:13},{secret:"slide",name:"Avalanche Alley",action:"Beat the slide",move:"Avalanche escape",height:16}],jn=.32,Cl=90;function P1(i,t,e,n){let s=Kr[n],r=i.s,o=i.len+32,a=(u,h,f)=>vs(Math.max(0,Math.min(1,(u-h)/(f-h)))),l=u=>{let h=[];for(let f=0;f<=100;f++){let d=f/100,x=a(d,0,.32),g=a(d,.62,1),m=(Math.abs(e)+(31-Math.abs(e))*x)*(1-g),p=s.height*a(d,0,.28)*(1-a(d,.65,1)),y=[0,1,We];if(d>=jn&&d<=.76){let _=(d-jn)/(.76-jn);if(s.secret==="ice"){let v=u?ia*vs(_):-Math.sin(_*ia)*1.33*Math.sin(_*Math.PI);m+=6.8*Math.sin(v),p+=6.8*(1-Math.cos(v)),y[0]=-t*Math.sin(v),y[1]=Math.cos(v)}else if(u){let v=Math.min(1,Math.min(_,1-_)/.405),b=vs(v),w=s.secret==="lift";m+=(w?6.6:s.secret==="slide"?10:4)*b,p+=(w?3.8:s.secret==="slide"?7:5.7)*v+4*v*(1-v)*(w?2.45:3)}}h.push({x:t*m,s:r+o*d,h:p,up:y})}return pp({type:"stunt",stunt:!0,...s,route:n,x:e,s:r,len:o,hand:t,path:h,turns:1})},c=l(!1);return c.high=l(!0),c}function _s(i,t,e=0){let n=i.path,s=0,r=n.length-1;for(;r-s>1;){let h=r+s>>1;n[h].at<=t?s=h:r=h}let o=n[s],a=n[r],l=Math.max(0,Math.min(1,(t-o.at)/(a.at-o.at))),c=(h,f)=>h+(f-h)*l,u={x:c(o.x,a.x),s:c(o.s,a.s),h:c(o.h,a.h),lo:s,t:l};if(e&&t<18){let h=d=>e*c(Jn(o.at)*o.side[d],Jn(a.at)*a.side[d]),f=-h(2);u.x+=h(0),u.h=Math.max(0,u.h+h(1)-f*We),u.s+=f}return u}function na(i){return i.rail?.stunt?i.rail.s+i.rail.len*i.grind.progress:i.s}function I1(){return{tracks:[or("loop","Sky loop",44,17,1),or("twist","Corkscrew",458,6.6,1),or("loop","Switch loop",896,21,-1),or("twist","Double helix",1112,6.3,-1,2),or("loop","Summit loop",1588,23,1),or("twist","Twin spiral",1800,7,1,2)],jumps:[[256,76,"First light"],[692,84,"Glacier gap"],[1376,94,"Cloud nine"],[2064,100,"Last flight"]]}}var up=[["loop","gap"],["twist","loop"],["gap","double"],["loop","gap","twist"],["gap","loop"],["double","gap"],["loop","twist","gap"],["gap","loop","double"]],fp=["First light","Glacier gap","Cloud nine","Skyfall","Split peak","Whiteout"];function L1(i,t){let e=i===1,n=[],s=[],r=up[(i-1)%up.length],o=e?44:r[0]==="gap"?136:108,a=i%2?1:-1;for(let l of r)if(l==="gap"){let c=e?80:76+2*Math.floor(t()*13);s.push([o,c,fp[(i-1)%fp.length]]),o+=224}else{let c=l==="loop",u=l==="double",h=c?e?17:17+Math.floor(t()*7):6+t()*1.25,f=c?e?"Sky loop":a>0?"Summit loop":"Switch loop":u?a>0?"Twin spiral":"Double helix":"Corkscrew",d=or(c?"loop":"twist",f,o,h,a,u?2:1);n.push(d),o+=d.len+140,a=-a}return{tracks:n,jumps:s,pipeStart:Math.ceil(o/qe)*qe,walls:e?3:2+Math.floor(t()*3)}}function mp(i,t,e,n){let{tracks:s,jumps:r,...o}=e?L1(e,n):I1(),a=[],l=[];e>1&&i("boost",0,12,{len:11,w:8});let c=(u,h,f,d)=>{for(let x=0;x<f;x++)i("bolt",h,u+x*d,{h:1.14})};for(let u of s){t.push(u),c(u.s-29,0,5,5.2);for(let h of[-1,1]){let f=h*12.6;if(h===u.hand){let d=u.s+(u.loop?61:14);i("ramp",f,d,{w:6.85,len:16,mega:!0,height:4.5}),i("hoop",f,d+26,{radius:2.85,h:13.1})}else if(e){let d=P1(u,h,f,(e-1+l.length*2)%Kr.length);l.push(d),t.push(d)}else i("rail",f,u.s+5,{len:u.len*.68,curve:!0});c(u.s-19,f,3,5.5)}}for(let[u,h,f]of r){let d={s:u,width:h,end:u+h,name:f};a.push(d),i("ramp",0,u,{gap:d,xl:!0,mega:!0,w:37,len:32,height:10.6}),c(u-60,0,5,5.5);for(let[x,g]of[[24,27.35],[54,36.15],[86,30.35]])i("hoop",0,u+x,{h:g,radius:4.15,gap:d})}return{...o,tracks:s,gaps:a,routes:l,inGap:u=>a.some(h=>u>h.s&&u<h.end)}}var F=(i,t,e)=>Math.max(t,Math.min(e,i)),Vt=(i,t,e)=>i+(t-i)*e,Ct=i=>i*i*(3-2*i),Xt=(i,t,e,n)=>Vt(i,t,1-Math.exp(-e*n)),Be=Math.PI*2;function Oe(i){return()=>(i=Math.imul(i,1664525)+1013904223|0,(i>>>0)/4294967296)}var Le=[{name:"Bluebird Peak",id:"peak",level:"Easy",icon:"sun",seed:176,speed:21,length:1600,medals:[15e3,45e3,95e3],snow:"#fffef8",shade:"#82a8d4",shadeDeep:"#587bac",fog:"#93b9db",tree:"#13486a",rock:"#4d7198",flags:"#ff4d19",second:"#0071ed",sky:"#0060ce",rail:"#0758cf",sun:"#fff5dd",lines:[[57,"K0"],[133,"B-7 R5"],[208,"P-10 K0 K10"],[292,"R-8 K5"],[362,"K-4 P8"],[440,"K-11 R0 B10"],[525,"B0"],[615,"R-7 K6"],[692,"K-10 P0 K10"],[778,"R-11 K-1 R9"],[847,"K-10 T-2 B7"],[927,"B-5 R9"],[1015,"K-9 R0 K9"],[1092,"P-6 K5"],[1160,"B0"],[1250,"K-10 L0 R9"],[1318,"R-7 B6"],[1400,"B-7 K6"],[1500,"K-11 B0 K11"]]},{name:"Ember Pass",id:"sunset",level:"Medium",icon:"sunset",seed:214,speed:23,length:1950,medals:[25e3,65e3,14e4],snow:"#ffe6c4",shade:"#8078a6",shadeDeep:"#5c528e",fog:"#d89da7",tree:"#382d67",rock:"#644f77",flags:"#fc3075",second:"#5435bf",sky:"#6350b2",rail:"#602392",sun:"#ffce88",lines:[[60,"R-11 B0 R11"],[150,"B-8 T0 K9"],[230,"P-9 R0 K10"],[295,"K-10 K0 R10"],[370,"R-12 B-2 P10"],[458,"K-10 L0 K8"],[530,"K-8 R1 K10"],[600,"R-9 K1 T10"],[678,"B-9 B8"],[767,"R-11 K-1 R9"],[842,"K-9 R0 K10"],[914,"P-10 K-1 T9"],[990,"B-8 R6"],[1080,"T-9 R0 B10"],[1164,"K-11 R-1 K9"],[1239,"R-9 B1 P12"],[1324,"B-10 R2 K12"],[1419,"P-10 K0 R10"],[1489,"K-9 T-2 K8"],[1564,"B-8 R6"],[1656,"R-9 L1 B10"],[1746,"P-11 K-2 K8"],[1836,"B-9 B8"]]},{name:"Aurora Ridge",id:"aurora",level:"Expert",icon:"moon",seed:537,speed:25,length:2300,medals:[4e4,9e4,18e4],snow:"#c5e3ff",shade:"#465e9a",shadeDeep:"#263f78",fog:"#394a7c",tree:"#121746",rock:"#302862",flags:"#fb3182",second:"#20f3ff",sky:"#171951",rail:"#fd357b",sun:"#cacfff",lines:[[59,"K-10 R0 B10"],[146,"K-10 B1 R11"],[236,"B-9 T0 K8"],[324,"R-11 K-1 L9"],[398,"K-10 T0 R9"],[474,"P-9 B0 K11"],[562,"R-10 T-1 B9"],[653,"B-9 R1 K11"],[741,"K-10 R0 K10"],[816,"P-10 K-1 R9"],[892,"K-10 R0 T9"],[966,"T-9 B1 R11"],[1050,"R-12 K-2 B10"],[1146,"B-10 R2 T10"],[1234,"K-11 L0 K9"],[1312,"R-10 B0 K11"],[1400,"P-9 K0 R9"],[1479,"K-11 T-1 B8"],[1569,"B-9 R4"],[1659,"R-10 K-1 T9"],[1734,"K-9 R1 K10"],[1811,"R-11 L-2 B9"],[1902,"B-10 R1 K11"],[1996,"T-9 K0 R9"],[2070,"P-10 R0 K9"],[2175,"K-11 B0 K11"]]},{name:"Big Air",id:"clouds",level:"Freestyle",icon:"bolt",seed:1442,speed:22,length:1850,medals:[1e5,225e3,45e4],snow:"#fffdf4",shade:"#8baee0",shadeDeep:"#5c77ac",fog:"#b6cce5",tree:"#17508a",rock:"#5567a3",flags:"#e33285",second:"#5838cf",sky:"#008bff",rail:"#5d32d8",sun:"#fff4d9",lines:[[48,"R-11 X0 R11"],[158,"K-11 X0 K11"],[268,"R-10 X0 B11"],[378,"B-11 X0 R11"],[488,"P-10 X0 K11"],[598,"R-11 X0 P10"],[708,"K-11 X0 K11"],[818,"R-11 X0 R11"],[928,"B-11 X0 P11"],[1038,"P-10 X0 K11"],[1148,"R-10 X0 R10"],[1258,"B-11 X0 K11"],[1368,"K-11 X0 B11"],[1478,"R-11 X0 P10"],[1588,"B-11 X0 R10"],[1698,"B-11 X0 B11"]]},{name:"Halfpipe",id:"halfpipe",level:"Freestyle",icon:"pipe",pipe:!0,seed:3917,speed:18,walls:18,medals:[1e5,6e5,15e5],snow:"#e7f4ff",shade:"#5477aa",shadeDeep:"#2f5585",fog:"#5874a4",tree:"#132960",rock:"#485d9e",flags:"#ff2675",second:"#06e5ff",sky:"#282bb5",rail:"#3153c3",sun:"#ffe5fb"},{name:"Pipe City",id:"pipe-city",level:"5 pipes",icon:"city",pipe:!0,seed:6238,speed:19,walls:20,medals:[175e3,9e5,25e5],snow:"#ffecd6",shade:"#7284b4",shadeDeep:"#4b5984",fog:"#b7aed1",tree:"#192c68",rock:"#3f528c",flags:"#ff3066",second:"#993eff",sky:"#3650bf",rail:"#4b4dcb",sun:"#ffe0bd",colors:["#963cff","#00cbcf","#ff6729","#0088ff","#ff266a"]},{name:"Mega Park",id:"mega-park",level:"Stunts",icon:"loop",megaPark:!0,seed:76476,speed:28.8,length:2290,medals:[195e3,405e3,68e4],snow:"#fff1da",shade:"#8598c6",shadeDeep:"#50618e",fog:"#c4bbd4",tree:"#284675",rock:"#394977",flags:"#fc3067",second:"#0b9add",sky:"#3167aa",rail:"#16357e",sun:"#ffdebd",lines:[]}],Pl=18,Il=8,oi=1/120,se=9.81,Ft={radius:Pl,flat:Il,rim:Il+Pl,arc:Il+Math.PI*Pl/2,popLine:Il+Pl*.65,maxAir:56,boostedMax:66,gap:20};function Li(i){let{radius:t,flat:e,arc:n}=Ft,s=Math.sign(i);if(Math.abs(i)<=e)return{x:i,h:0,angle:0};let r=(Math.min(Math.abs(i),n)-e)/t;return{x:s*(e+t*Math.sin(r)),h:t*(1-Math.cos(r)),angle:r*s}}function gp(i,t){let{flat:e,radius:n,rim:s}=Ft,r=i.colors?.length||1,o=2*s+Ft.gap,a=Array.from({length:r},(f,d)=>(d-(r-1)/2)*o),l=a.at(-1)+s,c=()=>0,u=f=>(i.megaPark?We:-.165)*f,h=f=>{if(Math.abs(f)>l)return n-Math.max(0,Math.abs(f)-l-26)*.27;let d=Math.abs(f-Math.round(f/o)*o);if(d>s)return n-Math.min(5.5,(d-s)*1.75);let x=Math.max(0,d-e);return n-Math.sqrt(Math.max(0,n*n-x*x))};return{...i,index:t,pipes:r,centers:a,spacing:o,half:l,center:c,slope:u,bank:h,floor:(f,d)=>u(d)+h(f),objects:[]}}function Ll(i=0,{lap:t=0,tail:e=null}={}){let n=t&&Le[i].megaPark?Rl(t):null,s=n?{...Le[i],...n.paint,region:n}:Le[i];if(s.pipe)return gp(s,i);let r=[],o=(_,v,b,w)=>r.push({type:_,x:v,s:b,...w}),a=t?s.seed+Math.imul(t,2654435761)>>>0:s.seed,l=Oe(a),c=18,u=s.megaPark?()=>0:_=>{let v=i===3?.73:1+i*.24;return(14*Math.sin(_*.0104)-9.5*Math.sin(_*.016+.3)+7.1*Math.sin(_*.025-.6))*v},h=s.megaPark?_=>We*_:_=>-.218*_+2.9*Math.cos(_/47)+1.1*Math.sin((_-20)/19)+(i===3?.85:i)*1.12*Math.sin(_/31),f=s.megaPark?mp(o,r,t,l):null,d=t&&s.megaPark?gp({...s,pipe:!0,seed:a,speed:19,colors:Le.find(_=>_.id==="pipe-city").colors,walls:f.walls},i):null,x=(_,v)=>{let b=Math.max(0,Math.abs(_)-13.5);if(!b)return 0;let w=1+.23*Math.sin(.017*v);if(f)for(let P of f.gaps)w*=Ct(F(Math.max(P.s-v,v-P.end)/18,0,1));if(b<=3)return b*b*.132*w;if(b<5){let P=Math.min(1,(b-3)/1.5);return(1.188*(1+P)+.924*(1-Math.sqrt(1-P*P)))*w}let E=(b-5)*(.036+.095*Math.sin(v*.034+Math.sign(_)*.9));return 3.3*w+E*(f?w:1)},g=_=>Ct(F(Math.max((_-f.pipeStart+qe)/qe,e?1-_/qe:0),0,1)),m=d?(_,v)=>{let b=g(v);if(b===0)return x(_,v);let w=d.bank(_+(v<qe&&e?e.x:0));return b===1?w:Vt(x(_,v),w,b)}:x,p=(_,v)=>h(v)+m(_,v);for(let _=0;_<s.lines.length;_++){let[v,b]=s.lines[_],w=b.split(" ");for(let[E,P]of w.entries()){let M=P[0],S=Number(P.slice(1));if(["K","B","X"].includes(M)){let L=M==="X",N=M==="B"||L;if(o("ramp",S,v,{xl:L,mega:N,w:L?11.5:_===0&&!i?10.4:N?8.6:7.3,height:L?5.2:N?3.5:2.25,len:L?18.5:N?14.5:11}),N||_===0||(_+E+i)%4===0){let V=(L?25:N?22:16)*s.speed/21,j=(L?3.18:N?2.46:1.95)*s.speed,rt=Vt(u(v),u(v+j),V/j),ft=h(v)+V*(h(v+1)-h(v-1))/2-h(v+V);o("hoop",S+rt-u(v+V),v+V,{h:(L?16.15:N?10.72:7.63)+ft,radius:2.85})}}if(M==="R"&&o("rail",S,v-6,{len:18+l()*7,curve:_%3===0}),M==="P"&&o("boost",S,v-9,{len:11,w:6}),M==="T"&&o("pine",S,v,{radius:1.35,height:6.6}),M==="L"&&o("log",S,v,{radius:3.5,height:1.1}),M==="L"||M==="T"||(i===3?M!=="X":E>0&&(E+_)%2)||_===0&&S!==0&&i===0)continue;let C=M==="X"?23:M==="B"?19:16,R=_===0||i===3?0:(l()-.5)*7;for(let L=0;L<4;L++)o("bolt",S+R*L/3,v-C-L*6,{h:1.15})}}if(!f)for(let _=115;_<s.length-80;_+=112){let v=l()>.5?1:-1;for(let b=0;b<5;b++){let w=v*(14+b*.7),E=_+b*5;o("bolt",w,E,{h:1.25+m(w,E)})}}d||o("finish",0,s.length,{}),r.sort((_,v)=>_.s-v.s),r.forEach((_,v)=>_.key=v);let y={...s,...f,index:i,seed:a,half:c,center:u,slope:h,floor:p,bank:m,objects:r};return d&&Object.assign(y,{lap:t,city:d,tail:e,blend:g,length:1/0,stops:[...f.tracks,...f.gaps].sort((_,v)=>_.s-v.s),centers:d.centers,colors:d.colors,pipes:d.pipes}),y}var Pn=1.65;function ai(i,t,e=i.x,n=null){let s=F(1+(t-i.s)/i.len,0,1),r=F((Math.abs(e-i.x)-i.w*.5)/Pn,0,1),o=i.height*s*(.25+.75*s),a=1-Ct(r);return n&&(n.along=i.height*(.25+1.5*s)*a/i.len,n.across=-Math.sign(e-i.x)*o*6*r*(1-r)/Pn),o*a}function Dl(i,t,e,n){if(t<i.s-i.len||Math.abs(e-i.x)>i.w*.5+Pn)return 0;let s=ai(i,t,e);return s>n+(t>=i.s?.2:0)?s:0}function Di(i,t){return t<i.s?1.06*F(1+(t-i.s)/3.6,0,1):1.06+(i.curve?Math.sin(F((t-i.s)/i.len,0,1)*Math.PI)*1.24:0)}function kl(i,t,e,n,s){let r=i.s-t;if(s>0||r>=3.6||r<=2-i.len||Math.abs(i.x-e)>=1.5)return null;let o=Di(i,t);return n>o+.18||r<=-.68&&n<o-.23?null:o}function xp(i,t){return i.medals.reduce((e,n)=>e+(t>=n?1:0),0)}var ki=(i,t)=>({label:i,test:t}),pi=ki("Spin",i=>i.spins>0),D1=ki("Flip",i=>i.flips>0),bs=ki("Frontflip",i=>i.front),ra=ki("Backflip",i=>i.back),In=ki("Grab",i=>i.grab),Zr=ki("Wild",i=>i.wild),Nu=ki("2 rings",i=>i.rings>=2),sa=ki("3 rings",i=>i.rings===3),Bu=ki("2 flips",i=>i.flips>=2),yp=ki("3 flips",i=>i.flips>=3),Ul=ki("Link 2 rails",i=>i.rails>=2),vp=ki("Link 3 rails",i=>i.rails>=3),Nl=ki("Transfer",i=>i.transfer),Fu=ki("Gold pop",i=>i.gold),k1=[[pi],[pi,In],[pi,Zr],[bs,pi],[Fu,In],[Bu,pi],[Fu,Zr],[Fu,bs,pi]],U1=[[Nu,pi],[Nu,D1],[sa,pi],[sa,bs],[sa,Bu],[sa,Bu,In],[Nu,yp,pi],[sa,yp,pi]],N1=[[ra],[pi,In],[Ul],[Ul,ra],[Ul,Zr],[Ul,pi],[vp],[vp,bs]],F1=[[In],[bs],[Zr,pi],[ra,In],[bs,pi],[pi,In,Zr],[bs,In],[ra,pi,In]],_p=[[ra,Nl],[bs,Nl],[Nl,Zr],[Nl,pi,In]];function Ou(i,t=null){let{course:e,flow:n,pipe:s}=i,r=n.streak,o=e.stops[n.stop];if(o){let d=!!o.width;return{where:d?"Canyon":"Stunt",goals:(d?U1:k1)[r]}}let a=!!(t||i.balance?.air.wall),l=s&&(!s.ending||a)?s.hits-Number(a):0;if(!l)return{where:"First wall",goals:N1[r]};let c=t||i.air||i.grind?.incoming||i.balance?.air,u=(c?.transfer?.from??s.lane)+(c?.wall??s.direction),f=u>=0&&u<s.centers.length&&r>=3&&l%2?_p[(r-3)%_p.length]:F1[r];return{where:"Wall "+(l+1),goals:f}}function zu(i,t,e){t??(t=e?.incoming);let n=t?.entry,s={spins:(t?.spin.count||0)+(e?.spin.count||0)+(n?.spins||0),flips:t?.flip.count||0,front:t?.flip.count>t?.flip.positive,back:t?.flip.positive>0,grab:t?.grabs.length||e?.moves.includes("Grab slide")||n?.grab,wild:t?.tricks.length||e?.handDone||n?.handplant,rings:t?.rings||0,rails:e?.number||n?.rails||0,transfer:!!t?.transfer,gold:n?.sweet||e?.sweet};return i.map(r=>!!r.test(s))}function Fl(i,t){let e=i.flow;e?.pot&&(t||(e.cashed+=e.pot),e.streak=e.pot=0)}function bp(i){let t=i.flow.pot;Fl(i,!0),i.emit("dareMiss",{pts:t})}function Mp(i,t){let e=i.flow,n=i.course.stops[e.stop];if(n){if(n.width?t.gap!==n:!t.entry?.stunt&&!(t.kind==="mega"&&i.s>n.s))return}else if(!t.wall)return;let{goals:s}=Ou(i,t);if(n&&e.stop++,!zu(s,t).every(Boolean)){bp(i);return}e.wins++,e.pot=e.pot?2*e.pot:5e3,e.streak++,e.bestStreak=Math.max(e.bestStreak,e.streak);let r=e.pot,o=e.streak===8;o&&(i.score+=r,e.jackpots++,Fl(i,!1)),i.emit("dareWin",{pts:r,jackpot:o})}function Sp(i){let t=i.flow,e=i.course.stops[t.stop];!e||i.pipe?.ending||i.rail||i.air||i.balance||(i.pipe||i.s>e.s+(e.width||e.len))&&(t.stop++,i.fall||bp(i))}var Qn=["chill","sport","pro"],Jr=1.3,oa=.72,fn=.16,Ms=.46,Bl=.2,ar=.25,wp=.98,Ol=.75,B1=.23,lr=i=>i.difficulty!=="chill";function Hu(i,t){i.lastTrick=i.t,i.inputLeft=t,i.stomp&&i.stomp!=="early"&&(i.stomp="held")}function Tp(i,t){let e=i.air;if(i.difficulty!=="pro"||!e||e.stomp||i.crash)return;let n=i.remainingAir;n>Jr||e.t+n<Ol||(e.stomp=n>Ms?"early":t?"held":n<=Bl?"perfect":"good")}function Vu(i){i.stomp="",i.window=0,i.edge=0,i.inputLeft=void 0}function Gu(i,t){return((i.difficulty==="chill"?68:i.difficulty==="pro"?41:48)-F(.26*(i.speed-20)+.32*(t-10),-3,6))*Math.PI/180}var Wu=i=>Be*(i*.55+Ct(i)*.45);function qu(i,t=0){let e=i.spin;if(!e.duration||e.t+t>=e.duration||i.flip.duration-i.flip.t>t||i.special&&i.specialLength-i.specialTime>t)return 0;let n=t?Wu((e.t+t)/e.duration):Math.abs(e.angle);return e.sign*(Be-n)}function Ep(i){return Math.max(i.flip.duration-i.flip.t,i.spin.duration-i.spin.t,i.special?i.specialLength-i.specialTime:0)}function Ap(i,t,e,n){let s=i.air;t&&Hu(s,e);let r=i.difficulty==="pro";e<=(r?Ms:oa)&&s.t+e>=Ol&&(!s.window&&(r||t)&&i.emit("landNow"),s.window+=n);let o=s.t-(s.lastTrick??-1),a=Math.min(1,Math.max(0,1-e/oa));s.edge=a*Math.max(0,1-o/(r?.1:fn))}function zl(i){let t=i.air;if(!lr(i)||t.t<Ol||t.window<B1)return"safe";if(i.difficulty==="pro")return!t.stomp&&i.remainingAir>Bl*.5?"safe":Ep(t)>0?"short":t.stomp||(t.lastTrick===t.t?"held":"missed");let e=t.t-(t.lastTrick??-1);return e?t.inputLeft>=fn?t.inputLeft<=Ms?"perfect":"safe":e<fn?"late":"safe":"late"}var Ln=i=>Object.hasOwn(aa,i),aa={late:"Release tricks sooner",early:"Wait for green",held:"Release tricks first",short:"Unfinished trick",missed:"Missed the landing",edge:"Caught an edge",obstacle:"Clipped an obstacle"};function Rp(i){let t=i.air;if(!lr(i)||!t||i.crash)return"";let e=i.remainingAir;if(e>Jr||t.t+e<Ol)return"";let n=t.lastTrick===t.t,s=!t.approach&&!t.landingRail;if(i.difficulty==="pro"){let o=Ep(t);if(o>e+.006){let a=s&&qu(t,e),l=i.pipe?0:Math.max(0,se*e-i.vh-t.gradeSpeed+i.speed*t.landingGrade+i.vx*t.landingCross);if(!a||Math.abs(a)>=Gu(i,l))return!t.approach&&!t.boosted&&e>.065?"rescue":"short";if(t.stomp)return Ln(t.stomp)?t.stomp:"loose"}return t.stomp?o>0&&!Ln(t.stomp)?"finishing":t.stomp:n?e>Ms?"prepare":"release":e>Ms?"ready":"stomp"}if(t.lastTrick===void 0)return"";if(n)return e<fn?s&&e>=fn/2?"hurry":"late":e<=oa?"release":"ride";let r=Math.max(t.inputLeft??0,e+t.t-t.lastTrick);return r<fn?s&&r>=fn/2?"loose":"late":"safe"}var Ss=[{id:"barrel",name:"Barrel roll",duration:.71,points:340,color:"#37e8ff",hint:"Roll a full turn sideways, like a stunt plane."},{id:"kick",name:"Kickflip",duration:.68,points:380,color:"#ffce18",hint:"Kick the board loose and flip it twice under your boots."},{id:"heli",name:"Helicopter",duration:.76,points:410,color:"#65fbd5",hint:"Float above your board while it spins three times."},{id:"orbit",name:"Orbit",duration:1.05,points:560,color:"#ff4f9b",hint:"Send a free-spinning board on a full orbit around you."},{id:"super",name:"Superman",duration:.96,points:500,color:"#ff9633",hint:"Stretch out in flight and tow your board by one hand."},{id:"hand",name:"Handstand",duration:1.06,points:600,color:"#40ecff",hint:"Plant both hands on the board and kick your feet into the sky."},{id:"rocket",name:"Rocket ride",duration:.9,points:470,color:"#ff7c3e",hint:"Stand the board on its tail and launch upright like a rocket."},{id:"vortex",name:"Vortex",duration:1.04,points:660,color:"#d389ff",hint:"Whip around a tilted axis as the board spins the other way."}],ws=Object.fromEntries(Ss.map(i=>[i.id,i])),la=["orbit","kick","barrel","hand","vortex","super","heli","rocket"],cr=["spin","flip","front","grab","wild",...Ss.map(i=>i.id)],Xu=()=>({count:0,positive:0,t:0,duration:0,angle:0,sign:1});function Hl(i,t){return{kind:i,pop:t,t:0,spin:Xu(),flip:Xu(),grip:"",gripTime:0,gripPose:0,grabs:[],hoop:!1,move:"",boosted:!1,kickTime:-5,special:null,specialTime:0,specialLength:0,queue:[],tricks:[],specialPoints:0,combo:0,gripLock:0}}var Cp=i=>["","","Double ","Triple ","Quad ","Quintuple "][i]??i+"\xD7 ";function jr(i,t=!1){let{spin:e,flip:n}=i,s=n.count+(t&&n.duration?1:0),r=e.count+(t&&e.duration?1:0),o=n.positive+(t&&n.duration&&n.sign>0?1:0),a=e.positive+(t&&e.duration&&e.sign>0?1:0),l=s>o&&o>0,c=r*360;if(s&&r){if(l)return"Rewind cork "+c;let u=o?a?"Cork":"Rodeo":a?"Misty":"McTwist";return Cp(s)+u+" "+c}return s?l?"Rewind flip":Cp(s)+(o?"Backflip":"Frontflip"):r?(a===0?"BS ":a===r?"FS ":"Revert ")+c:""}function Vl(i){let t=i.spin.count,e=i.flip.count,n=+(t>0)+ +(e>0)+ +(i.grabs.length>0)+ +(i.tricks.length>0),r=(i.entry?.points||0)+(i.entry?.count&&n?165:0)+Math.max(0,n-1)*130+Math.max(0,i.grabs.length-1)*100,o=e>i.flip.positive&&i.flip.positive>0;return t*155+e*215+i.specialPoints+i.gripTime*108+(i.grip?90:0)+r+(o?280:0)}function ca(i,t=!1){let e=i.transfer?.rail&&i.entry?[...i.entry.parts]:[],n=jr(i,t);return n&&e.push(n),i.transfer&&!i.approach&&e.push(i.transfer.steps===2?"Double transfer":"Transfer"),i.alley&&e.push("Alley-oop"),i.entry&&!i.transfer?.rail&&e.push(...i.entry.parts),e.push(...i.grabs,...i.tricks.map(s=>s.name)),t&&i.special&&e.push(i.special.name),!e.length&&!i.approach&&e.push({canyon:"Canyon jump",stunt:"Kick out",pipe:"Wall air",rail:"Rail pop",bank:"Wall air",mega:"Big air",xl:"Sky high",ramp:"Air",ollie:"Ollie"}[i.kind]||"Air"),e}function ha(i){let t=[];for(let e=0;e<i.length;){let n=i[e],s=1;for(;e+s<i.length&&i[e+s]===n;)s++;t.push((s===1?"":s+"\xD7 ")+n),e+=s}return t}function Yu(i,t=!1){let e=ha(ca(i,t));if(i.entry&&i.transfer?.rail){let a=jr(i,t)||i.special?.name||i.tricks.at(-1)?.name,l=i.approach?"Hop to "+i.transfer.rail.name:i.entry.rails>1?i.entry.rails+" rails":i.transfer.rail.name;return a?l+" + "+a:l+" transfer"}let n=e.join(" + ");if(n.length<=29||e.length===2)return n;let s=e[e.length-1],r=e[0].length+s.length<=21;return(r?e[0]+" + "+s:e[0])+" + "+(e.length-(r?2:1))+" more"}function $u(i,t,e,n,s,r,o,a){if(!t.duration&&(a||i.taps[e])){let c=i.difficulty==="pro",u=i.taps[e]?.29:t.count?s*.83:.4;(c||r>u+.07)&&(t.sign=n,t.t=0,t.duration=c?s:Math.min(r-.065,s),c&&(i.spent[e]=!0),i.taps[e]=0,i.emit("trick",e))}if(!t.duration)return;t.t+=o;let l=Math.min(1,t.t/t.duration);if(t.angle=t.sign*Wu(l),l>=1){t.count++,t.sign>0&&t.positive++;let c=i.air;e==="spin"&&c?.wall&&t.sign===-c.wall&&!c.alley&&(c.alley=!0,i.emit("alley")),t.t=t.duration=t.angle=0,i.emit("rotation",e)}}function O1(i,t,e,n,s){if(!t.special){let r=t.queue[0];if(r||(r=Ss.find(u=>i.taps[u.id])?.id),!r&&(i.taps.wild||e("wild"))&&(r="wild"),r||(r=Ss.find(u=>e(u.id))?.id),!r)return;let o=r==="wild",a=ws[o?la[i.tour%la.length]:r],l=i.taps[r]||t.queue.length,c=i.difficulty==="pro";if(!c&&s<a.duration*(l?.55:.79)+.08)return;t.queue.length&&t.queue.shift(),o&&i.tour++,i.taps[r]=0,t.special=a,t.specialTime=0,t.specialLength=c?a.duration:Math.min(s-.07,a.duration),c&&(i.spent[r]=!0),i.emit("special",a)}if(t.specialTime+=n,t.specialTime>=t.specialLength){let r=t.special;t.specialPoints+=r.points*(t.tricks.includes(r)?.45:1),t.tricks.push(r),t.special=null,t.specialTime=0,t.specialLength=0,i.emit("specialDone",r)}}function Gl(i,t,e){let n=i.air;n.t+=e,i.stats.airTime+=e;let s=i.remainingAir,r=l=>t[l]&&!i.spent[l];lr(i)&&Ap(i,cr.some(l=>t[l]),s,e);let o=i.taps.front>0||!i.taps.flip&&r("front")&&(!r("flip")||n.flip.sign>0);$u(i,n.spin,"spin",t.left?-1:1,.71,s,e,r("spin")),$u(i,n.flip,o?"front":"flip",o?-1:1,.78,s,e,r(o?"front":"flip"));let a=s>.115&&(i.taps.grab>0||r("grab"));if(a){let l=t.left?"Tail grab":t.right?"Nose grab":t.down?"Stalefish":t.up?"Melon":"Indy";n.gripLock=Math.max(0,n.gripLock-e),(!n.grip||!n.gripLock&&l!==n.grip)&&(n.grip=l,n.gripLock=.22,n.grabs.includes(l)||(n.grabs.push(l),i.emit("trick","grab"))),n.gripTime+=e}n.gripPose=Xt(n.gripPose,a?1:0,16,e),O1(i,n,r,e,s),n.combo=n.spin.count+n.flip.count+n.grabs.length+n.tricks.length+(n.entry?.count||0)+ +!!n.transfer,n.move=Yu(n,!0)}function Pp(i){if(!i?.special)return null;let t=F(i.specialTime/i.specialLength,0,1),e=Ct(F(Math.min(t,1-t)*4.35,0,1)),n=Be*(.3*t+.7*Ct(t));return{id:i.special.id,weight:e,theta:n,t}}function Ts(){return{t:0,spin:Xu(),gripPose:0,press:0,pressHold:0,pressDir:0,moves:[],special:null,specialTime:0,specialLength:0,handDone:!1}}function ua(i,t=!1){let e=[...i.moves],n=i.spin.count+(t&&i.spin.duration?1:0);return n&&e.unshift("Rail "+n*360),t&&i.special&&e.push("Handplant"),e}function Qr(i,t,e){let n=i.grind;n.t+=e;let s=l=>t[l]&&!i.spent[l];$u(i,n.spin,"spin",t.left?-1:1,.56,1/0,e,s("spin")),!n.special&&!n.handDone&&(s("wild")||i.taps.wild||s("hand")||i.taps.hand)&&(n.special=ws.hand,n.specialTime=0,n.specialLength=.83,i.taps.wild=i.taps.hand=0,i.emit("special",n.special)),n.special&&(n.specialTime+=e,n.specialTime>=n.specialLength&&(n.moves.push("Handplant"),n.handDone=!0,i.emit("specialDone",n.special),n.special=null)),(i.taps.flip||i.taps.front)&&(n.pressHold=.36,n.pressDir=i.taps.front?-1:1,i.taps.flip=i.taps.front=0),n.pressHold=Math.max(0,n.pressHold-e);let r=s("front")?-1:s("flip")?1:n.pressHold?n.pressDir:0;n.press=Xt(n.press,r,14,e);let o=!n.special&&(s("grab")||i.taps.grab>0);n.gripPose=Xt(n.gripPose,o?1:0,16,e);let a=l=>{n.moves.includes(l)||(n.moves.push(l),i.emit("trick","grind"))};Math.abs(n.press)>.74&&a(n.press>0?"Tail press":"Nose press"),n.gripPose>.78&&a("Grab slide")}function to(i,t){let e=ua(t),n=t.moves.length+t.spin.count,s=t.moves.length*180+(t.handDone?285:0)+t.spin.count*210;i.entry={parts:e,count:n,points:s,spins:t.spin.count,handplant:t.handDone,grab:t.moves.includes("Grab slide")},i.entryPress=t.press,t.spin.duration&&(i.spin={...t.spin,count:0,positive:0}),t.special&&(i.special=t.special,i.specialTime=t.specialTime,i.specialLength=t.specialLength)}var Ip=Math.PI/180,Wl=14*Ip;function ql(i){let t=i.yaw-(i.pipe?0:Math.atan2(i.vx,i.speed));return t-Math.round(t/Math.PI)*Math.PI}function Lp(i,t,e){let n=i.air,s=zl(i);if(e?.type==="rail"||e?.type==="stunt")return s;let r=s==="short"&&(n.stomp==="good"||n.stomp==="perfect")?qu(n):0;if(Math.abs(r)>Math.PI/2)return s;let o=n.t-n.lastTrick,a=s==="late"&&o>=fn/2;if(Ln(s)&&!r&&!a)return s;let l=t.angle+r-(a?n.edge*.84:0),c=Gu(i,t.normal);if(Math.abs(l)>=c||Math.abs(r)>c)return n.catchAngle=Math.abs(l)>=c?l:r,"edge";if(!a&&!r&&Math.abs(l)<Wl)return s;let u=Math.sign(l)||1,h=Math.max(Wl,Math.abs(l)),f=i.difficulty==="pro",d=i.difficulty==="chill",x=!d&&h>(f?24:30)*Ip,g=(f?.72:.91)-.15*h/c;t.angle=u*h;let m=i.pipe?n.lastSteer:n.direction;return i.balance={air:n,side:u,start:h,angle:t.angle,limit:c,needsTap:x,assisted:d,spin:!!r,left:g,corrected:!1,leaning:!d&&m===u},"skid"}function Ku(i,t){t===-i.side&&(i.corrected=!0)}function Dp(i,t,e){Ku(i,t),i.leaning=!i.assisted&&!i.corrected&&t===i.side;let n=Math.abs(i.angle);if(i.corrected||!i.leaning&&!i.needsTap){let s=i.corrected?3.4:1.1;if(i.angle=i.side*Math.max(0,n-s*e),!i.angle)return"saved"}else{let s=Math.min(1,e/i.left*(i.leaning?1.5:1));if(i.angle=i.side*(n+(i.limit-n)*s),i.left=Math.max(0,i.left-e),!i.left)return"edge"}}function kp(i){let t=i.air;if(!i.spin)return t;let e=t.spin,n={...e,count:e.count+1,positive:e.positive+ +(e.sign>0),angle:0,duration:0,t:0};return{...t,spin:n,combo:t.combo+1,alley:t.alley||e.sign===-t.wall}}function Es(i){i.edge=i.skid=i.yaw=i.across=i.along=0}function Up(i,t,e){let n=i.course,s=Math.hypot(1,i.across),r=Math.hypot(i.speed,i.vx*s),o=Math.atan2(i.vx*s,i.speed),a=i.balance,l=!a&&n.megaPark&&!t&&Math.abs(i.x)<7&&n.tracks.some(R=>R.s>=i.s&&R.s-i.s<23);i.ramp&&n.objects[i.ramp.id].gap&&t*i.x>0&&(t*=Ct(F((n.half-Math.abs(i.x))/6,0,1)));let c=Math.asin(Math.min(.59,13.5/Math.max(1,r))),u=l?Math.asin(F(-i.x*6.5/Math.max(1,r),-.55,.55)):t*c,h=Xt(i.yaw,u,l?24:t?14:19,e);a?i.yaw=o+a.angle:i.yaw+=F(h-i.yaw,-7*e,7*e);let f=r*Math.sin(i.yaw-o),d=F((Math.abs(f)-(a?1:4))/9,0,1);i.skid=Xt(i.skid,Math.max(d,i.brake),d>i.skid?14:7,e);let x=l?46:Math.min(38,r*r/5.25)*(1-.15*i.skid-.18*Math.max(0,i.squat)),g=a?f*.38:F(f*(l?22:15),-x,x),m=se*i.across/Math.hypot(1,i.across),p=F(o+(g-m*Math.cos(o))*e/Math.max(1,r),-.92,.92);i.edge=Xt(i.edge,F(.79*g/Math.max(1,x)+.65*Math.sin(p),-1,1),16,e);let y=-i.gradeAt(i.s),_=n.speed+4*i.tuck-10*i.brake+(i.rush?6:i.boost?5:0)+i.pump,b=se*.218*(.25+.75*(r/_)**2),w=se*y*Math.cos(p),E=i.boost||i.rush||i.brake>.05?2.9:r<_?1.08:.56,P=a?0:(_-r)*E*(i.ramp?.34:1),M=.36*i.edge*i.edge+6.5*i.skid*i.skid,S=Math.max(.1,r+F(w-b+P-M,-18,12)*e),C=S*Math.sin(p);i.vx=l?i.vx+F(C-i.vx,-46*e,46*e):C,i.speed=Math.sqrt(Math.max(.01,S*S-i.vx*i.vx)),i.vx/=s}function Xl(i,t){let{x:e,s:n,course:s}=i;t?.type==="ramp"?ai(t,n,e,i):t?.type==="rail"?(i.along=(Di(t,n+.08)-Di(t,n-.08))/.16,i.across=0):(i.across=(s.bank(e+.02,n)-s.bank(e-.02,n))/.04,i.along=(s.bank(e,n+.1)-s.bank(e,n-.1))/.2)}function fa(i,t,e){if(!t&&!i.h&&!i.across&&!i.along)return;let n=i.vx*Math.hypot(1,i.across),r=!e&&!i.ramp?0:i.speed*i.gradeAt(i.s),o=r+i.along*i.speed+i.across*i.vx,l=i.speed*i.speed+i.vx*i.vx+o*o-2*se*(t-i.h);Xl(i,e),i.vx=n/Math.hypot(1,i.across);let c=r+i.along*i.speed+i.across*i.vx,u=i.speed*i.speed+i.vx*i.vx,h=Math.sqrt(Math.max(Math.min(1,49/u),l/(u+c*c)));i.speed*=h,i.vx*=h,i.h=t}function Zu(i,t){i.ramp||(i.ramp={pop:!1,power:0});let e=i.ramp;e.id=t.key;let n=1+(i.s-t.s)/t.len,s=1-F(.18*i.speed/t.len,.25,.5);e.ready=n>=s,i.taps.jump&&(e.pop=!0,e.power=Math.max(e.power,Ct(F((n-.25)/(s-.25),0,1))),i.taps.jump=0)}function Np(i,t,e){fa(i,e,t),Zu(i,t);let{pop:n,power:s}=i.ramp,r=i.speed*i.along+i.vx*i.across,o=t.xl?3.45-F((i.speed-20)*.23,0,2):t.mega?1.28:1.06,a=n?1.05+1.25*s:0,l=F(r,0,i.speed*1.75*t.height/t.len+1.5)+o+a;i.launch(t.xl?"xl":t.mega?"mega":"ramp",l,n),n&&s===1&&i.emit("perfectPop")}function Fp(i){let t=Math.abs(i.vx)*Math.hypot(1,i.across),e=F(t*.79,5.8,10.25)+(i.taps.jump?1.8:0);i.vx=0,i.bankLock=.87,i.launch("bank",e,!!i.taps.jump)}function Bp(i,t){let e=ql(i);if(i.pipe)return{normal:0,angle:e};Xl(i,t);let{course:n,s,speed:r,vx:o,across:a,along:l}=i,c=(n.center(s+1)-n.center(s-1))*.5,u=i.gradeAt(s)+l,h=u-a*c,f=r*l+(o+r*(i.air.line-c)*(i.air.scale??1))*a;return{normal:Math.max(0,(f-i.vh)/Math.hypot(1,a,h)),angle:e,grade:u}}function Op(i,t,e,n){let{normal:s,angle:r,grade:o}=t,a=Math.sin(r),l=e?Math.abs(a):Math.min(1,.45+Math.abs(a)),c=F(s/17+l*.32,0,1);if(i.impact=i.pipe?.13+l*.42:F(c,.07,1),i.rebound=.12+1.36*i.impact*(n?.9:1),i.pipe)return;let{speed:u,vx:h,along:f,across:d}=i,x=(u*f+h*d-i.vh)/(1+d*d+o*o),g=-o*x,m=F(.16*l*l+.044*c*c,0,.23);i.speed=Math.max(1,u*(1-m)+(g>0?Math.min(g*.38,1.4):g)),i.vx=(h-d*x)*(1-.52*l),i.skid=Math.max(i.skid,l),Math.abs(i.x)>i.course.half-.2&&i.x*i.across>0&&(i.bankLock=.48)}function zp(i,t){i.rebound-=(i.squat*11+i.rebound*15)*t,i.squat=F(i.squat+i.rebound*t*11,-.05,.86)}function Hp(i){let t=i.speed*i.along+i.vx*i.across,e=6.1+.45*i.tuck-.65*i.skid-.7*Math.max(0,i.squat);i.launch("ollie",e+F(t,-2.5,5))}function Vp(i,t){if(i.balance&&i.saveSlide(),i.air&&i.land(t),i.crash)return;Es(i),i.ramp=null,i.rail=t;let e=i.grind=Ts();e.distance=e.progress=0,e.offset=i.x-t.x,e.startSpeed=t.secret?31:Math.max(t.loop?36:29,i.speed+3.5),i.vh=i.vx=0,i.h=0,i.s=t.s,i.collected.add(t.key),i.taps.jump=0,i.emit("stunt",t)}function Gp(i,t,e){let n=i.rail,s=i.grind,r=i.course.slope(n.s)-i.course.slope(i.s)-i.h;i.speed=Math.sqrt(Math.max(1,s.startSpeed**2+2*se*(r-.038*s.distance)));let o=Math.min(n.length-s.distance,i.speed*e);s.distance+=o,s.progress=s.distance/n.length,i.score+=o*1.5;let a=_s(n,s.distance,s.offset);if(i.vx=(a.x-i.x)/e,i.vh=(a.h-i.h)/e,n.secret){let c=s.progress=(a.s-n.s)/n.len,u=n.secret==="slide";if(s.shortcut&&n.secret!=="ice"){let h=u?.43:.5,f=u?.65:.58,d=(x,g)=>c>x&&c<g?Math.sin(Math.PI*(c-x)/(g-x)):0;s.loft=d(jn,h)+d(f,.76)}s.snow=s.shortcut&&u&&c>=.43&&c<=.65}if(i.s=a.s,i.x=a.x,i.h=a.h,i.turn=Xt(i.turn,i.steer*.32,8,e),t.front||i.taps.front?s.outFlip="front":(t.flip||i.taps.flip)&&(s.outFlip="flip"),Qr(i,t,e),n.high&&s.progress<=jn&&i.taps.jump&&(i.rail=n.high,s.shortcut=!0,i.taps.jump=0,i.emit("shortcut",n)),s.shortcut&&!s.caught&&s.progress>=.5&&(s.caught=!0,i.emit("secretMove",n)),i.taps.jump){let c=s.progress>=Cn;(!s.pop||c&&!s.sweet)&&i.emit("stuntCharge",{sweet:c}),s.pop=!0,s.sweet=c,i.taps.jump=0}if(s.distance<n.length)return;i.speed=n.secret?25:F(i.speed*.89,25,31),i.vx=0,i.stats.jumps++,i.launch("stunt",s.sweet?14.2:s.pop?12.2:10.1,!0,{sweet:s.sweet,stunt:n});let l=i.air;to(l,s),l.entry.stunt=n,l.entry.sweet=!!s.sweet,l.entry.parts.unshift(n.name),l.entry.count+=n.turns,n.secret&&(l.entry.points+=1250,s.shortcut&&(l.entry.parts.splice(1,0,n.move),l.entry.points+=2500,l.entry.count++,l.entry.shortcut=!0)),l.entry.points+=Math.round(s.distance*5)+(s.sweet?1150:s.pop?380:0),l.combo=l.entry.count,i.taps[s.outFlip||"flip"]=.32}function Wp(i,t,e){if(i.air){let r=i.s;if(i.s=t.s,i.land(),i.crash)return;i.s=r}i.ramp&&fa(i,t.height,t);let n=i.speed;i.speed=F(n,24.6,28.3);let s=22+(e?1.65:0)+F((n-25)*.125,0,.65);i.h=Math.max(i.h,t.height),i.launch("canyon",s,e),i.air.gap=t.gap,i.air.rings=0,i.emit("gap",t.gap)}var da=46e-5,$l=(i,t)=>Math.log1p(da*i*t)/da,qp=(i,t,e)=>i.aim*e-(t-i.aim)*Math.expm1(-i.rate*e)/i.rate;function Xp(i,t,e){if(!e)return F(i,-t,t);let n=Math.abs(i)-t+e;return n<=0?i:Math.sign(i)*(t-e*Math.exp(-n/e))}function z1(i){let{course:t,s:e,h:n,speed:s,air:r}=i;if(t.megaPark)return 0;let o=(i.vh+Math.sqrt(i.vh*i.vh+2*se*Math.max(0,n)))/se,a=i.vh+r.gradeSpeed;for(let c=0;c<3;c++){let u=e+$l(s,o),h=n+a*o-se*o*o/2+t.slope(e)-t.slope(u),f=se*o-a+i.gradeAt(u)*s/(1+da*s*o);o=Math.max(.04,o+h/Math.max(2,f))}let l=$l(s,o);return(t.center(e+l)-t.center(e)-r.bend)/l}function H1(i){let{course:t,air:e,speed:n}=i,s=t.center(i.s)+e.x,r=t.slope(i.s)+i.h,o=i.vh+e.gradeSpeed,a=[];for(let c=i.first;c<t.objects.length;c++){let u=t.objects[c];if(u.s>i.s+n*10+34)break;(u.type==="ramp"||u.type==="rail"||u.type==="stunt")&&(i.collected.has(u.key)||a.push(u))}let l=i.s;for(let c=1;c*oi<10;c++){let u=c*oi,h=$l(n,u),f=i.s+h,d=r+o*u-se*u*u/2-t.slope(f),x=Xp(s+h*e.line+qp(e,e.vx,u)-t.center(f),t.half,e.room),g=t.bank(x,f),m=null,p=g;for(let y of a){if(y.s>f+34)break;let _=l<y.s&&f>=y.s;if(y.type==="ramp"&&l<y.s){if(_&&y.gap){m=y;break}let v=Dl(y,f,x,g);v>p&&d<=v&&(p=v,m=y);continue}else if(y.type==="rail"&&y.s-f<3.6&&y.s+y.len>f){let v=o-se*u-i.gradeAt(f)*n/(1+da*n*u);if(kl(y,f,x,d,v)!==null){m=y;break}}else if(y.type==="stunt"&&_&&Math.abs(x-y.x)<4.5&&d<=.25){m=y;break}}if(m||d<=p){let y={course:t,x,s:f};return Xl(y,m),e.landingRail=m?.type==="rail"||m?.type==="stunt",e.landingGrade=i.gradeAt(f)+y.along,e.landingCross=y.across,u}l=f}return 10}function $p(i,t){let e=i.air;e.x=i.x,e.vx=i.vx,e.room=F(i.course.half-Math.abs(i.x),0,3.4),e.direction=t,e.aim=t*Math.max(8.3,t*i.vx),e.rate=t?1.36:.12,e.remaining=H1(i)}function Ju(i){let t=i.air;t.gradeSpeed=i.speed*i.gradeAt(i.s),t.bend??(t.bend=0),t.line=z1(i),$p(i,t.direction||0)}function Yp(i,t,e){let{course:n,air:s}=i;s.direction!==t&&$p(i,t);let r=$l(i.speed,e),o=i.s+r,a=r*s.line+n.center(i.s)-n.center(o);s.bend+=a,s.x+=a+qp(s,s.vx,e),s.vx=Xt(s.vx,s.aim,s.rate,e),i.x=Xp(s.x,n.half,s.room),s.scale=i.x===s.x?1:s.room?(n.half-Math.abs(i.x))/s.room:0,i.vx=s.vx*s.scale;let l=i.vh+s.gradeSpeed;i.h+=l*e-.5*se*e*e+n.slope(i.s)-n.slope(o),i.s=o,i.speed/=1+e*da*i.speed,s.gradeSpeed=i.speed*i.gradeAt(o),i.vh=l-se*e-s.gradeSpeed,s.remaining=Math.max(0,s.remaining-e);let c=F((.95-s.remaining)/.44,0,1),h=Math.min(1,2*Math.abs(t))*(.34+.61*c)*(t-F(s.vx/8.3,-1,1)),f=Math.atan2(i.vx,i.speed)+(i.bankLock?0:F(h,-1.45,1.45));i.yaw=Xt(i.yaw,f,10,e),i.edge=Xt(i.edge,0,10,e),i.skid=Xt(i.skid,0,10,e)}var Qi=40,V1=33,ts=18,Wi=.72,ju=5,Kp=2.4,G1=[{name:"Sky arch",color:"#02f6ff"},{name:"Riptide",color:"#ff429a"},{name:"Switchback",color:"#ad74ff"},{name:"Double dip",color:"#ff9930"},{name:"Scissors",color:"#fa3d85"},{name:"High wire",color:"#4ad9ff"},{name:"Sidewinder",color:"#994cfd"},{name:"Roller",color:"#ff7951"}];function Yl(i,t,e,n){let s=(2+2*Math.abs(e%2)+t*3)%4+(Math.floor(e/2)%2?0:4),r=(i.centers[t]+i.centers[t+1])*.5;return{bridge:!0,dir:n,mid:r,gap:t,slot:e,shape:s,...G1[s],s:e*Qi+4,len:V1,x:r-n*(Ft.gap/2-Kp)}}function Gi(i,t){let e=F(t,0,1),n=Math.sin(Math.PI*e),s=2*e-1,r=Ft.gap/2-Kp,o=r*(2*Ct(e)-1),a=0;switch(i.shape){case 0:a=1.78*n*n;break;case 1:a=1.26*n*n-4.42*n**8;break;case 2:a=1.18*n*n,o=Math.sign(s)*r*Ct(Math.abs(s))+4.1*Math.sin(4*Math.PI*e)*n*n;break;case 3:a=1.69*n*n-3.66*Math.sin(2*Math.PI*e)**2;break;case 4:o+=8.25*Math.sin(2*Math.PI*e)*n*n,a=.85*n*n+1.6*Math.sin(2*Math.PI*e)**2;break;case 5:a=3.85*n*n;break;case 6:o-=3.55*Math.sin(6*Math.PI*e)*n**4,a=1.33*Math.sin(3*Math.PI*e)**2;break;case 7:a=2.26*Math.sin(3*Math.PI*e)*n*n;break}let l=F((e-.82)/.18,0,1);return{x:i.mid+o*i.dir,h:Ft.radius+a+1.39*l*l,s:i.s+i.len*e}}function Kl(i,t){let e=Gi(i,t-.001),n=Gi(i,t+.001),s=n.s-e.s;return{dx:(n.x-e.x)/s,dh:(n.h-e.h)/s}}function Zp(i,t,e){let n=i.remainingAir,s=i.speed,r=(s+ts)*.5,o=r*n,a=Math.round((i.s+o-4)/Qi),l=Math.ceil((i.s+o*.56-4)/Qi),c=Yl(i.course,t>0?e:e-1,Math.max(a,l),t),u=c.s-i.s,h=r+Math.max(0,38-Math.max(ts,s))/1.5,f=Math.max(n,u/h);return f>n&&(i.vh=.5*se*f-(i.h-Ft.radius)/f),{rail:c,start:i.s,speed:s,duration:f,adjust:u-r*f,elapsed:0}}function Zl(i,t){let e=i.rail,n=i.grind;if(n.number>=ju)return null;let s=n.progress>=Wi,r=t?-t:s?e.dir:-e.dir,o=e.slot+(s?2:1);return n.next?.dir===r&&n.next.slot===o?n.next:Yl(i.course,e.gap,o,r)}function Jp(i,t,e){let n=t.s-i.s,s=.5*(i.speed+ts),r=F(n/s,1.29,3.07),o=()=>{let a=Math.min(i.speed,1.19*n/r),l=n-.5*(a+ts)*r;return{rail:t,start:i.s,speed:a,duration:r,adjust:l,elapsed:0,hop:!0}};for(let a=0;a<3;a++){let l=o(),c=r;for(let u=1;u<32;u++){let h=u/32,f=(Qp(l,h)-i.rail.s)/i.rail.len;if(f>=1)break;let g=2*((Gi(i.rail,f).h-i.h-(Ft.radius-i.h)*h)/(h*(1-h))+1.35)/se;g>c*c&&(c=Math.sqrt(g))}if(c<=r+.001)break;r=Math.min(3.12,c)}return e&&(r+=.21),o()}function jp(i){let t=i.rail,e=i.grind,n=i.course.slope(t.s)+Ft.radius-i.course.slope(i.s)-i.h,s=e.entrySpeed2+2*se*(n-.059*e.distance);return Math.sqrt(Math.max(0,s))*Math.cos(e.pitch)*Math.cos(e.yaw)}function Qp({duration:i,start:t,speed:e,adjust:n},s){return t+i*s*(e+.5*(ts-e)*s)+n*Ct(s)}function tm(i,t,e){let{duration:n,speed:s,adjust:r}=t;t.elapsed=Math.min(n,t.elapsed+e);let o=t.elapsed/n,a=(ts-s)*o;i.s=Qp(t,o),i.speed=s+a+6*o*(1-o)*r/n}var{radius:Dn,arc:pa,flat:em,popLine:W1,maxAir:im}=Ft,Jl=Math.PI*.5,eo=class{constructor(t){this.walls=t.walls,this.centers=t.centers,this.lane=Math.floor(this.centers.length/2),this.visited=new Set([this.lane]),this.transfers=this.doubles=0,this.armed=!1,this.railDistance=this.railPops=this.hops=this.longestLine=0,this.hits=0,this.q=0,this.angle=0,this.direction=0,this.speed=0,this.target=this.energy=4.25,this.pumped=!1,this.pop=0,this.height=this.peak=this.lastPeak=0,this.streak=this.moves=this.points=0,this.pumps=this.perfect=0,this.bestWalls=this.bestMoves=this.bestPoints=this.highest=0,this.done=!1,this.crouch=0,this.lastDirection=0,this.buffered=0}get offset(){return this.centers[this.lane]}get multi(){return this.centers.length>1}hasLane(t=1){let e=this.lane+t*this.direction;return!!this.direction&&e>=0&&e<this.centers.length}get ending(){return this.hits>=this.walls}get sweetSpot(){return this.q*this.direction>=W1}get endless(){return this.walls===1/0}addEnergy(t){this.target=F(this.target+t*(1-this.target/im),2.2,im)}steer(t,e){if(!(!e||this.ending)){if(t.rail){t.grind.side=e,t.grind.next=Zl(t,e);return}if(t.air){this.multi&&e===this.direction&&this.transfer(t);let n=t.air.transfer?this.direction:-this.direction;e===n&&t.remainingAir<.46&&(this.buffered=e);return}this.direction||(this.direction=e),e===this.direction&&!this.pumped&&(this.pumped=!0,this.pumps++,this.addEnergy(3.35),t.emit("pump",{side:e}))}}transferOption(t){let e=t.air;return!this.multi||!e||e.transfer?.rail||t.vh<0||!this.hasLane()?0:e.transfer?e.transfer.steps===1&&this.hasLane(2)&&e.skipReady&&t.remainingAir>=2.2?2:0:t.remainingAir>=.88?1:0}canCatch(t){let e=t.air;return!this.multi||this.ending||!this.hasLane()||t.rail?!1:e?e.transfer?.rail||e.transfer?.steps===2||t.vh<0||t.remainingAir<.88?!1:(t.x-this.offset)*this.direction<Ft.rim+2.2:!0}requestRail(t){if(!(!this.multi||this.ending)){if(this.autoRail=!1,t.rail){t.grind.pop=!0,t.grind.hop=!!t.grind.next;return}if(t.air?.approach&&t.remainingAir<.27&&(t.air.hopQueued=!0),!t.air){(!this.direction||this.hasLane())&&(this.armed=!this.armed);return}this.canCatch(t)&&this.transfer(t,!0)}}transfer(t,e=!1){let n=e&&this.hasLane()?1:this.transferOption(t);if(!n)return;let s=this.lane,r=s+n*this.direction,o=this.centers[r]-this.direction*Ft.rim,a=Math.abs(o-(this.offset+this.direction*Ft.rim));if(t.air.transfer={steps:n,from:s,to:r,target:o,distance:a},e){let l=Zp(t,this.direction,this.lane);t.air.approach=l,t.air.transfer.rail=l.rail,t.emit("railAim",l.rail)}else t.emit("transfer",t.air.transfer)}flyAcross(t,e){let n=t.air.approach?.rail.x??t.air.transfer.target,s=t.remainingAir;if(s<=e||Math.abs(n-t.x)<1e-8){t.x=n,t.vx=0;return}let r=e/s,o=n-t.x,a=t.vx;if(a*s/o>3){let l=a*s/o,c=(1-r)**(l-1);t.x+=o*(1-(1-r)*c),t.vx*=c}else t.x+=o*Ct(r)+a*e*(1-r)**2,t.vx=(1-r)*(6*r*o/s+a*(1-3*r))}popOff(t){let e=this.sweetSpot?2:1;e>this.pop&&(this.addEnergy((e===2?3.6:1.45)-(this.pop?1.45:0)),this.pop=e,e===2&&this.perfect++,t.emit("pipePop",{perfect:e===2})),t.taps.jump=0}onSnow(t,e,n,s){let r=+!!e.right-+!!e.left;t.yaw=t.balance?.angle||0,this.steer(t,this.buffered||r),this.buffered=0;let o=this.multi&&(this.armed||e.grind||this.autoRail&&!r);if(!this.direction&&t.time>=(o?.21:.88)&&(this.direction=1),o&&this.hasLane()&&!this.pumped&&this.steer(t,this.direction),t.taps.jump&&!this.ending&&this.popOff(t),!this.direction)return;let a=this.direction;this.target=Math.max(2.2,this.target-t.brake*n*5),this.energy=Xt(this.energy,this.target,this.q*a<0?3.3:10,n);let l=Math.max(0,Dn+this.energy-t.h),c=Math.sqrt(2*s*l),u=Li(this.q+a*c*n*.5),h=Math.sqrt(2*s*Math.max(0,Dn+this.energy-u.h));this.speed=this.hits||this.q*a>em?h:Xt(this.speed,h,4.2,n);let f=this.ending&&t.flow;f&&(this.speed*=Math.sqrt(F(-this.q*a/em,0,1))),this.q=F(this.q+a*this.speed*n,-pa,pa),f&&this.q*a>=-.01?(this.q=this.speed=0,this.done=!0):!f&&this.ending&&this.q*a>=-1&&(this.q=-a,this.done=!0);let{x:d,h:x,angle:g}=Li(this.q);this.angle=g,t.x=this.offset+d,t.h=x,t.vx=a*this.speed*Math.cos(g),t.vh=a*this.speed*Math.sin(g),t.turn=Xt(t.turn,a*F(this.speed/34,.53,.95),9,n);let m=g?F(this.speed**2/(s*Dn*6),0,1):0,y=((this.pop?.49:this.pumped?.28:.075)+.29*m)*(1-.68*Math.abs(g)/Jl);this.crouch=Xt(this.crouch,y,12,n),!(this.q*a<pa||this.ending)&&(this.energy=this.target,t.vx=0,this.peak=this.height=0,t.h=Dn,t.launch("pipe",Math.sqrt(2*s*this.energy),!!this.pop),t.air.wall=a,t.air.perfect=this.pop===2,t.air.pumped=this.pumped,o&&this.hasLane()?this.transfer(t,!0):this.multi&&r===a&&this.transfer(t),this.autoRail=!1,this.armed=!1)}catchRail(t){let e=t.air,n=e.approach.rail,s=zl(t);if(Ln(s)){t.wipeout(s),this.lane=n.gap+ +(n.dir<0),this.direction=-n.dir,this.q=n.dir*pa,this.lastPeak=this.peak,this.skidFrom=t.x,t.vx=0;return}e.cleanCatch=s==="perfect",e.cleanCatch&&t.stats.perfectLandings++;let r=t.grind=Ts();r.incoming=e,r.number=(e.entry?.rails||0)+1,r.progress=r.distance=0;let o=t.gradeAt(n.s);r.yaw=0,r.pitch=Math.atan(o),r.entrySpeed2=ts**2*(1+o*o),this.angle=0,t.rail=n,r.next=Zl(t,0),e.hopQueued&&r.next&&(r.pop=r.hop=!0),t.air=null,t.s=n.s,t.x=n.x,t.speed=ts,t.vx=t.vh=0,t.squat=.42,t.emit("rail",n),e.cleanCatch&&t.emit("perfectCatch")}slideToWall(t){let e=F(t.fall.age/.48,0,1),n=-this.direction;t.x=this.skidFrom+(this.offset+n*Ft.rim-this.skidFrom)*Ct(e),this.angle=n*Jl*Ct(e),e>=1&&(this.skidFrom=null,this.hits++,this.speed=0,this.energy=0)}onRail(t,e,n){let s=t.rail,r=t.grind,o=r.progress=F((t.s-s.s)/s.len,0,1),a=Gi(s,o),l=Kl(s,o),c=a.s-(r.s??s.s),u=t.course.slope(a.s+1)-t.course.slope(a.s);r.distance+=Math.hypot(a.x-t.x,a.h-t.h+c*u,c),r.s=a.s,t.x=a.x,t.h=a.h,r.yaw=-Math.atan(l.dx),r.pitch=Math.atan((l.dh+u)*Math.cos(r.yaw)),t.speed=jp(t),t.vx=l.dx*t.speed,t.vh=l.dh*t.speed,this.height=Math.max(0,t.h-Dn),this.crouch=Xt(this.crouch,o>=Wi?.4:.12,12,n),t.turn=Xt(t.turn,F(l.dx*1.3,-.8,.8),9,n);let h=+!!e.right-+!!e.left;h&&(r.side=h),r.next=Zl(t,r.side),e.front||t.taps.front?r.outFlip="front":(e.flip||t.taps.flip)&&(r.outFlip="flip"),Qr(t,e,n),t.taps.jump&&(r.pop=!0,r.next&&(r.hopOnJump??e.grind)&&(r.hop=!0),t.taps.jump=0),(o>=1||r.pop&&o>=.15)&&this.kickOut(t)}kickOut(t){let e=t.grind,n=e.incoming,s=!!e.pop&&e.progress>=Wi,r=e.hop?Jp(t,e.next,n.charged):null,o=r?.duration?.5*se*r.duration+(Dn-t.h)/r.duration:10.6+(e.pop?1.35:0)+(s?2.4:0)+(n.charged?1.85:0)+F(t.vh*.18,-.85,1.65);t.launch("pipe",o,!0,{sweet:s,rail:n.transfer.rail,hop:!!r});let a=t.air;a.transfer=r?{...n.transfer,rail:r.rail}:n.transfer,r&&(a.approach=r),a.railYaw=e.yaw,a.wall=n.wall,a.pumped=n.pumped,a.perfect=n.perfect,a.queue=n.queue,to(a,e);let l=a.entry,c=n.entry;l.rails=e.number,l.airTime=n.t+(c?.airTime||0),l.railTime=e.t+(c?.railTime||0),l.distance=e.distance+(c?.distance||0),l.railMoves=l.count+1+(c?.railMoves||0),l.sweet=s,l.gold=(c?.gold||0)+Number(s),l.parts=[...ca(n),n.transfer.rail.name,...l.parts],l.count+=n.combo;let u=410+e.distance*24+(s?620:0)+(e.number-1)*375;l.points+=Vl(n)+n.t*62+u*(n.cleanCatch?1+ar:1),a.combo=l.count+1,t.countTricks(n),t.taps[e.outFlip||"flip"]=.32}inAir(t,e,n,s){let r=t.air,o=this.direction;r.transfer&&this.flyAcross(t,n),t.h+=t.vh*n-s*n*n*.5,t.vh-=s*n,this.height=Math.max(0,t.h-Dn),this.peak=Math.max(this.peak,this.height),this.highest=Math.max(this.highest,this.peak),this.crouch=Xt(this.crouch,0,12,n);let a=t.remainingAir;r.transfer?.steps===1&&r.t>.08&&a>=2.65&&(r.skipReady=!0);let l=r.approach?0:r.transfer?-o:o,c=+!!e.right-+!!e.left;a<.55&&l&&c===l&&c!==r.lastSteer&&(r.cut=!0),(a>.55||c!==l)&&(r.cut=!1),r.lastSteer=c,t.yaw=Xt(t.yaw,r.cut?l*1.08:0,r.cut?6.5:12,n);let u=Ct(F(Math.min(r.t,a)/.36,0,1)),h=r.entry?0:o;this.angle=(r.t<a?h:l)*Jl*(1-u),r.recoveryAngle&&(this.angle+=r.recoveryAngle*(1-Ct(F((r.t-r.kickTime)/.36,0,1))));let f=r.transfer?.58+Math.min(.36,Math.abs(t.vx)/80):.75*F(t.vh/7,-1,1);if(t.turn=Xt(t.turn,o*f,11,n),Gl(t,e,n),t.vh>0||t.h>Dn)return;let d=Math.sqrt(Math.max(0,t.vh*t.vh+2*s*(t.h-Dn)));if(t.h=Dn,r.approach){this.catchRail(t);return}r.transfer&&(this.lane=r.transfer.to,this.q=l*pa,t.x=r.transfer.target,t.vx=0),this.angle=l*Jl,this.height=0,this.lastPeak=this.peak,this.hits++,t.land(),this.direction=-l,this.pumped=!1,this.pop=0,t.balance&&(this.target=Math.max(2.2,this.target-2*Math.abs(t.balance.angle))),this.speed=d*(t.crash?.34:t.balance?.88:1),this.energy=this.speed*this.speed/(2*s),t.vh=-this.speed}link(t,e,n,s,r){e.combo?(this.streak=this.lastDirection===-e.wall?this.streak+1:1,this.moves+=e.combo,this.bestMoves=Math.max(this.bestMoves,this.moves),this.bestWalls=Math.max(this.bestWalls,this.streak)):r||(this.streak=this.moves=this.points=0,t.chain=t.combo=0),this.lastDirection=e.transfer?-e.wall:e.wall;let o=0,a=!1;if(e.entry&&(this.railDistance+=e.entry.distance,this.railPops+=e.entry.gold,this.hops+=e.entry.rails-1,this.longestLine=Math.max(this.longestLine,e.entry.rails),t.stats.rails+=e.entry.rails),e.transfer){this.transfers++;let c=e.transfer.steps===2;c&&this.doubles++;let u=!this.visited.has(this.lane);this.visited.add(this.lane),a=u&&this.visited.size===this.centers.length,o=(c?2100:660)+(u?500:0)+(a?4500:0)}this.addEnergy(.55+(e.transfer?1.1:0)+(e.combo?1.45:0)+(n&&s?.85:0)+(e.boosted?.9:0));let l=Math.round(this.peak*10)/10;return{count:this.streak,moves:this.moves,above:l,transfer:e.transfer,complete:a,rail:e.entry,perfect:e.perfect,pumped:e.pumped,side:e.wall,scale:1+(e.pumped?.14:0)+(e.perfect?.16:0),bonus:Math.round(o+l*12+(e.perfect?340:e.pop?90:0)+(e.pumped?140:0)+(e.alley?330:0))}}step(t,e,n){this.done||(t.rail?this.onRail(t,e,n):t.air?this.inAir(t,e,n,se):this.onSnow(t,e,n,se))}};function nm(){return{distance:0,moves:0,best:0,walls:0,transfers:0,hops:0,rails:0,armed:!1,next:null,stop:0,pot:0,streak:0,bestStreak:0,wins:0,cashed:0,jackpots:0,secrets:0,discovered:0,shortcuts:0}}function sm(i,t,e){let n=i.flow;t.combo?(n.moves+=t.combo,n.best=Math.max(n.best,n.moves)):e||(n.moves=i.chain=i.combo=0),i.pipe&&(n.walls++,t.transfer&&n.transfers++,t.entry&&(n.rails+=t.entry.rails,n.hops+=t.entry.rails-1))}function q1(i,t){Es(i);let e=i.course,n=i.pipe=new eo(e.city),s=Math.max(0,Math.abs(i.x)-Ft.flat);n.q=s?Math.sign(i.x)*(Ft.flat+Ft.radius*Math.asin(s/Ft.radius)):i.x,n.angle=Math.sign(i.x)*Math.asin(s/Ft.radius);let r=+!!t.right-+!!t.left;n.direction=r||(Math.abs(i.x)>4?-Math.sign(i.x):e.lap%2?1:-1),n.speed=Math.max(0,n.direction*i.vx),n.target=n.energy=F(8+i.speed*.22+(i.rush?2:0),11,19),n.autoRail=!0,n.armed=i.flow.armed,i.flow.armed=!1,i.bankLock=0}function rm(i){let{course:t,pipe:e,air:n,flow:s}=i,r=n?.transfer?.to??e.lane,o=n?i.remainingAir:0,a=t.city.speed+i.tuck*2.5-i.brake*4+(i.rush?2:0),l=i.s+a*o+(i.speed-a)*(1-Math.exp(-.24*o))/.24,c=s.next?.tail.s-l;if(s.next&&r===s.next.tail.lane&&c>=28&&c<=86)return;let u=Math.ceil((l+38)/Qi)*Qi,h={city:t.city,s:u,x:e.centers[r],lane:r};s.next=Ll(t.index,{lap:t.lap+1,tail:h})}function X1(i){rm(i);let t=i.pipe,e=i.flow.next.tail,{x:n,s}=e;i.course=i.flow.next,i.flow.stop=0,i.flow.next=null,i.x-=n,i.s-=s,t.centers=t.centers.map(r=>r-n),i.first=0,i.collected=new Set,i.emit("rebase",e)}function om(i,t,e){Sp(i);let n=i.pipe;if(!n){i.s>=i.course.pipeStart&&!i.air&&!i.rail&&q1(i,t);return}if(!n.ending){n.hits===n.walls-1&&(i.air&&!i.air.approach?rm(i):i.flow.next=null);return}i.s>=i.course.pipeStart&&X1(i),n.done&&(i.turn=Xt(i.turn,0,9,e),n.crouch=Xt(n.crouch,0,9,e),i.s>=0&&(i.pipe=null,i.emit("lap",i.course.lap)))}var Rm=0,Lf=1,Cm=2;var Df=1,Pm=2,Fn=3,Ni=0,Ai=1,pe=2,ls=0,mr=1,yn=2,kf=3,Uf=4,Im=5,Us=100,Lm=101,Dm=102,km=103,Um=104,Nm=200,Fm=201,Bm=202,Om=203,vc=204,_c=205,zm=206,Hm=207,Vm=208,Gm=209,Wm=210,qm=211,Xm=212,$m=213,Ym=214,Vc=0,Gc=1,Wc=2,gr=3,qc=4,Xc=5,$c=6,Yc=7,Kc=0,Km=1,Zm=2,cs=0,Jm=1,jm=2,Qm=3,tg=4,eg=5,ig=6,ng=7;var Nf=300,wr=301,Tr=302,Zc=303,Jc=304,Ba=306,Ns=1e3,ks=1001,bc=1002,Fi=1003,sg=1004;var Oa=1005;var Ei=1006,jc=1007;var Gs=1008;var vn=1009,Ff=1010,Bf=1011,Eo=1012,Qc=1013,Ws=1014,_n=1015,Ao=1016,th=1017,eh=1018,Ro=1020,Of=35902,zf=35899,Hf=1021,Vf=1022,sn=1023,yo=1026,Co=1027,ih=1028,nh=1029,Gf=1030,sh=1031;var rh=1033,za=33776,Ha=33777,Va=33778,Ga=33779,oh=35840,ah=35841,lh=35842,ch=35843,hh=36196,uh=37492,fh=37496,dh=37808,ph=37809,mh=37810,gh=37811,xh=37812,yh=37813,vh=37814,_h=37815,bh=37816,Mh=37817,Sh=37818,wh=37819,Th=37820,Eh=37821,Ah=36492,Rh=36494,Ch=36495,Ph=36283,Ih=36284,Lh=36285,Dh=36286;var Ma=2300,Mc=2301,xc=2302,wf=2400,Tf=2401,Ef=2402;var rg=3200,og=3201;var Wf=0,ag=1,bn="",ze="srgb",xr="srgb-linear",Sa="linear",be="srgb";var pr=7680;var Af=519,lg=512,cg=513,hg=514,qf=515,ug=516,fg=517,dg=518,pg=519,Rf=35044,Er=35048;var Xf="300 es",gn=2e3,wa=2001;var as=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},vi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qu=Math.PI/180,Sc=180/Math.PI;function Wa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vi[i&255]+vi[i>>8&255]+vi[i>>16&255]+vi[i>>24&255]+"-"+vi[t&255]+vi[t>>8&255]+"-"+vi[t>>16&15|64]+vi[t>>24&255]+"-"+vi[e&63|128]+vi[e>>8&255]+"-"+vi[e>>16&255]+vi[e>>24&255]+vi[n&255]+vi[n>>8&255]+vi[n>>16&255]+vi[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function $1(i,t){return(i%t+t)%t}function tf(i,t,e){return(1-e)*i+e*t}function ma(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ui(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var oe=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ie=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],x=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=x,t[e+3]=g;return}if(h!==g||l!==f||c!==d||u!==x){let m=1-a,p=l*f+c*d+u*x+h*g,y=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let b=Math.sqrt(_),w=Math.atan2(b,p*y);m=Math.sin(m*w)/b,a=Math.sin(a*w)/b}let v=a*y;if(l=l*m+f*v,c=c*m+d*v,u=u*m+x*v,h=h*m+g*v,m===1-a){let b=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=b,c*=b,u*=b,h*=b}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return t[e]=a*x+u*h+l*d-c*f,t[e+1]=l*x+u*f+c*h-a*d,t[e+2]=c*x+u*d+a*f-l*h,t[e+3]=u*x-a*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"YXZ":this._x=f*u*h+c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"ZXY":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h-f*d*x;break;case"ZYX":this._x=f*u*h-c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h+f*d*x;break;case"YZX":this._x=f*u*h+c*d*x,this._y=c*d*h+f*u*x,this._z=c*u*x-f*d*h,this._w=c*u*h-f*d*x;break;case"XZY":this._x=f*u*h-c*d*x,this._y=c*d*h-f*u*x,this._z=c*u*x+f*d*h,this._w=c*u*h+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(am.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(am.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ef.copy(this).projectOnVector(t),this.sub(ef)}reflect(t){return this.sub(ef.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ef=new U,am=new Ie,Kt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],x=n[8],g=s[0],m=s[3],p=s[6],y=s[1],_=s[4],v=s[7],b=s[2],w=s[5],E=s[8];return r[0]=o*g+a*y+l*b,r[3]=o*m+a*_+l*w,r[6]=o*p+a*v+l*E,r[1]=c*g+u*y+h*b,r[4]=c*m+u*_+h*w,r[7]=c*p+u*v+h*E,r[2]=f*g+d*y+x*b,r[5]=f*m+d*_+x*w,r[8]=f*p+d*v+x*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,x=e*h+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/x;return t[0]=h*g,t[1]=(s*c-u*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(u*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nf.makeScale(t,e)),this}rotate(t){return this.premultiply(nf.makeRotation(-t)),this}translate(t,e){return this.premultiply(nf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nf=new Kt;function $f(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mg(){let i=vo("canvas");return i.style.display="block",i}var lm={};function _o(i){i in lm||(lm[i]=!0,console.warn(i))}function gg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cm=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hm=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Y1(){let i={enabled:!0,workingColorSpace:xr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=xo(s.r),s.g=xo(s.g),s.b=xo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bn?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return _o("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return _o("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xr]:{primaries:t,whitePoint:n,transfer:Sa,toXYZ:cm,fromXYZ:hm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:be,toXYZ:cm,fromXYZ:hm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var de=Y1();function os(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var io,wc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{io===void 0&&(io=vo("canvas")),io.width=t.width,io.height=t.height;let s=io.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=io}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=os(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(os(e[n]/255)*255):e[n]=os(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},K1=0,bo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=Wa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sf(s[o].image)):r.push(sf(s[o]))}else r=sf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Z1=0,rf=new U,De=class i extends as{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ks,s=ks,r=Ei,o=Gs,a=sn,l=vn,c=i.DEFAULT_ANISOTROPY,u=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=Wa(),this.name="",this.source=new bo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rf).x}get height(){return this.source.getSize(rf).y}get depth(){return this.source.getSize(rf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ns:t.x=t.x-Math.floor(t.x);break;case ks:t.x=t.x<0?0:1;break;case bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ns:t.y=t.y-Math.floor(t.y);break;case ks:t.y=t.y<0?0:1;break;case bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Nf;De.DEFAULT_ANISOTROPY=1;var He=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],x=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,v=(d+1)/2,b=(p+1)/2,w=(u+f)/4,E=(h+g)/4,P=(x+m)/4;return _>v&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=E/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=P/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=E/r,s=P/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-x)*(m-x)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(h-g)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tc=class extends as{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new De(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new bo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Tc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ta=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fi,this.minFilter=Fi,this.wrapR=ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ec=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fi,this.minFilter=Fi,this.wrapR=ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var en=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,dn):dn.fromBufferAttribute(r,o),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jl.copy(n.boundingBox)),jl.applyMatrix4(t.matrixWorld),this.union(jl)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ga),Ql.subVectors(this.max,ga),no.subVectors(t.a,ga),so.subVectors(t.b,ga),ro.subVectors(t.c,ga),As.subVectors(so,no),Rs.subVectors(ro,so),hr.subVectors(no,ro);let e=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-hr.z,hr.y,As.z,0,-As.x,Rs.z,0,-Rs.x,hr.z,0,-hr.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-hr.y,hr.x,0];return!of(e,no,so,ro,Ql)||(e=[1,0,0,0,1,0,0,0,1],!of(e,no,so,ro,Ql))?!1:(tc.crossVectors(As,Rs),e=[tc.x,tc.y,tc.z],of(e,no,so,ro,Ql))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new U,new U,new U,new U,new U,new U,new U,new U],dn=new U,jl=new en,no=new U,so=new U,ro=new U,As=new U,Rs=new U,hr=new U,ga=new U,Ql=new U,tc=new U,ur=new U;function of(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ur.fromArray(i,r);let a=s.x*Math.abs(ur.x)+s.y*Math.abs(ur.y)+s.z*Math.abs(ur.z),l=t.dot(ur),c=e.dot(ur),u=n.dot(ur);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var J1=new en,xa=new U,af=new U,Nn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):J1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xa.subVectors(t,this.center);let e=xa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(af.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xa.copy(t.center).add(af)),this.expandByPoint(xa.copy(t.center).sub(af))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},is=new U,lf=new U,ec=new U,Cs=new U,cf=new U,ic=new U,hf=new U,Ac=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lf.copy(t).add(e).multiplyScalar(.5),ec.copy(e).sub(t).normalize(),Cs.copy(this.origin).sub(lf);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ec),a=Cs.dot(this.direction),l=-Cs.dot(ec),c=Cs.lengthSq(),u=Math.abs(1-o*o),h,f,d,x;if(u>0)if(h=o*l-a,f=o*a-l,x=r*u,h>=0)if(f>=-x)if(f<=x){let g=1/u;h*=g,f*=g,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lf).addScaledVector(ec,f),d}intersectSphere(t,e){is.subVectors(t.center,this.origin);let n=is.dot(this.direction),s=is.dot(is)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,n,s,r){cf.subVectors(e,t),ic.subVectors(n,t),hf.crossVectors(cf,ic);let o=this.direction.dot(hf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cs.subVectors(this.origin,t);let l=a*this.direction.dot(ic.crossVectors(Cs,ic));if(l<0)return null;let c=a*this.direction.dot(cf.cross(Cs));if(c<0||l+c>o)return null;let u=-a*Cs.dot(hf);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class i{constructor(t,e,n,s,r,o,a,l,c,u,h,f,d,x,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,d,x,g,m)}set(t,e,n,s,r,o,a,l,c,u,h,f,d,x,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=x,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/oo.setFromMatrixColumn(t,0).length(),r=1/oo.setFromMatrixColumn(t,1).length(),o=1/oo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,x=a*u,g=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+x*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=x+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,d=l*h,x=c*u,g=c*h;e[0]=f+g*a,e[4]=x*a-d,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-x,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,d=l*h,x=c*u,g=c*h;e[0]=f-g*a,e[4]=-o*h,e[8]=x+d*a,e[1]=d+x*a,e[5]=o*u,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,d=o*h,x=a*u,g=a*h;e[0]=l*u,e[4]=x*c-d,e[8]=f*c+g,e[1]=l*h,e[5]=g*c+f,e[9]=d*c-x,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,x=a*l,g=a*c;e[0]=l*u,e[4]=g-f*h,e[8]=x*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+x,e[10]=f-g*h}else if(t.order==="XZY"){let f=o*l,d=o*c,x=a*l,g=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+g,e[5]=o*u,e[9]=d*h-x,e[2]=x*h-d,e[6]=a*u,e[10]=g*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(j1,t,Q1)}lookAt(t,e,n){let s=this.elements;return qi.subVectors(t,e),qi.lengthSq()===0&&(qi.z=1),qi.normalize(),Ps.crossVectors(n,qi),Ps.lengthSq()===0&&(Math.abs(n.z)===1?qi.x+=1e-4:qi.z+=1e-4,qi.normalize(),Ps.crossVectors(n,qi)),Ps.normalize(),nc.crossVectors(qi,Ps),s[0]=Ps.x,s[4]=nc.x,s[8]=qi.x,s[1]=Ps.y,s[5]=nc.y,s[9]=qi.y,s[2]=Ps.z,s[6]=nc.z,s[10]=qi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],x=n[2],g=n[6],m=n[10],p=n[14],y=n[3],_=n[7],v=n[11],b=n[15],w=s[0],E=s[4],P=s[8],M=s[12],S=s[1],C=s[5],R=s[9],L=s[13],N=s[2],G=s[6],O=s[10],J=s[14],V=s[3],j=s[7],rt=s[11],ft=s[15];return r[0]=o*w+a*S+l*N+c*V,r[4]=o*E+a*C+l*G+c*j,r[8]=o*P+a*R+l*O+c*rt,r[12]=o*M+a*L+l*J+c*ft,r[1]=u*w+h*S+f*N+d*V,r[5]=u*E+h*C+f*G+d*j,r[9]=u*P+h*R+f*O+d*rt,r[13]=u*M+h*L+f*J+d*ft,r[2]=x*w+g*S+m*N+p*V,r[6]=x*E+g*C+m*G+p*j,r[10]=x*P+g*R+m*O+p*rt,r[14]=x*M+g*L+m*J+p*ft,r[3]=y*w+_*S+v*N+b*V,r[7]=y*E+_*C+v*G+b*j,r[11]=y*P+_*R+v*O+b*rt,r[15]=y*M+_*L+v*J+b*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],x=t[3],g=t[7],m=t[11],p=t[15];return x*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*d-n*l*d)+g*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*u-r*l*u)+m*(+e*c*h-e*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*f+s*o*h-n*o*f+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],x=t[12],g=t[13],m=t[14],p=t[15],y=h*m*c-g*f*c+g*l*d-a*m*d-h*l*p+a*f*p,_=x*f*c-u*m*c-x*l*d+o*m*d+u*l*p-o*f*p,v=u*g*c-x*h*c+x*a*d-o*g*d-u*a*p+o*h*p,b=x*h*l-u*g*l-x*a*f+o*g*f+u*a*m-o*h*m,w=e*y+n*_+s*v+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/w;return t[0]=y*E,t[1]=(g*f*r-h*m*r-g*s*d+n*m*d+h*s*p-n*f*p)*E,t[2]=(a*m*r-g*l*r+g*s*c-n*m*c-a*s*p+n*l*p)*E,t[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*d-n*l*d)*E,t[4]=_*E,t[5]=(u*m*r-x*f*r+x*s*d-e*m*d-u*s*p+e*f*p)*E,t[6]=(x*l*r-o*m*r-x*s*c+e*m*c+o*s*p-e*l*p)*E,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*d+e*l*d)*E,t[8]=v*E,t[9]=(x*h*r-u*g*r-x*n*d+e*g*d+u*n*p-e*h*p)*E,t[10]=(o*g*r-x*a*r+x*n*c-e*g*c-o*n*p+e*a*p)*E,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*d-e*a*d)*E,t[12]=b*E,t[13]=(u*g*s-x*h*s+x*n*f-e*g*f-u*n*m+e*h*m)*E,t[14]=(x*a*s-o*g*s-x*n*l+e*g*l+o*n*m-e*a*m)*E,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*f+e*a*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,x=r*h,g=o*u,m=o*h,p=a*h,y=l*c,_=l*u,v=l*h,b=n.x,w=n.y,E=n.z;return s[0]=(1-(g+p))*b,s[1]=(d+v)*b,s[2]=(x-_)*b,s[3]=0,s[4]=(d-v)*w,s[5]=(1-(f+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(x+_)*E,s[9]=(m-y)*E,s[10]=(1-(f+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=oo.set(s[0],s[1],s[2]).length(),o=oo.set(s[4],s[5],s[6]).length(),a=oo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],pn.copy(this);let c=1/r,u=1/o,h=1/a;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=h,pn.elements[9]*=h,pn.elements[10]*=h,e.setFromRotationMatrix(pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=gn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),x,g;if(l)x=r/(o-r),g=o*r/(o-r);else if(a===gn)x=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===wa)x=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=gn,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),x,g;if(l)x=1/(o-r),g=o/(o-r);else if(a===gn)x=-2/(o-r),g=-(o+r)/(o-r);else if(a===wa)x=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},oo=new U,pn=new ge,j1=new U(0,0,0),Q1=new U(1,1,1),Ps=new U,nc=new U,qi=new U,um=new ge,fm=new Ie,$i=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return um.makeRotationFromQuaternion(t),this.setFromRotationMatrix(um,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fm.setFromEuler(this),this.setFromQuaternion(fm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var Ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tx=0,dm=new U,ao=new Ie,ns=new ge,sc=new U,ya=new U,ex=new U,ix=new Ie,pm=new U(1,0,0),mm=new U(0,1,0),gm=new U(0,0,1),xm={type:"added"},nx={type:"removed"},lo={type:"childadded",child:null},uf={type:"childremoved",child:null},Ve=class i extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Wa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new $i,n=new Ie,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new Kt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ao.setFromAxisAngle(t,e),this.quaternion.multiply(ao),this}rotateOnWorldAxis(t,e){return ao.setFromAxisAngle(t,e),this.quaternion.premultiply(ao),this}rotateX(t){return this.rotateOnAxis(pm,t)}rotateY(t){return this.rotateOnAxis(mm,t)}rotateZ(t){return this.rotateOnAxis(gm,t)}translateOnAxis(t,e){return dm.copy(t).applyQuaternion(this.quaternion),this.position.add(dm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pm,t)}translateY(t){return this.translateOnAxis(mm,t)}translateZ(t){return this.translateOnAxis(gm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sc.copy(t):sc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(ya,sc,this.up):ns.lookAt(sc,ya,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),ao.setFromRotationMatrix(ns),this.quaternion.premultiply(ao.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xm),lo.child=t,this.dispatchEvent(lo),lo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nx),uf.child=t,this.dispatchEvent(uf),uf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xm),lo.child=t,this.dispatchEvent(lo),lo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,t,ex),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,ix,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ve.DEFAULT_UP=new U(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new U,ss=new U,ff=new U,rs=new U,co=new U,ho=new U,ym=new U,df=new U,pf=new U,mf=new U,gf=new He,xf=new He,yf=new He,Ds=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mn.subVectors(t,e),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){mn.subVectors(s,e),ss.subVectors(n,e),ff.subVectors(t,e);let o=mn.dot(mn),a=mn.dot(ss),l=mn.dot(ff),c=ss.dot(ss),u=ss.dot(ff),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,x=(o*u-a*l)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rs.x),l.addScaledVector(o,rs.y),l.addScaledVector(a,rs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return gf.setScalar(0),xf.setScalar(0),yf.setScalar(0),gf.fromBufferAttribute(t,e),xf.fromBufferAttribute(t,n),yf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(gf,r.x),o.addScaledVector(xf,r.y),o.addScaledVector(yf,r.z),o}static isFrontFacing(t,e,n,s){return mn.subVectors(n,e),ss.subVectors(t,e),mn.cross(ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),mn.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;co.subVectors(s,n),ho.subVectors(r,n),df.subVectors(t,n);let l=co.dot(df),c=ho.dot(df);if(l<=0&&c<=0)return e.copy(n);pf.subVectors(t,s);let u=co.dot(pf),h=ho.dot(pf);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(co,o);mf.subVectors(t,r);let d=co.dot(mf),x=ho.dot(mf);if(x>=0&&d<=x)return e.copy(r);let g=d*c-l*x;if(g<=0&&c>=0&&x<=0)return a=c/(c-x),e.copy(n).addScaledVector(ho,a);let m=u*x-d*h;if(m<=0&&h-u>=0&&d-x>=0)return ym.subVectors(r,s),a=(h-u)/(h-u+(d-x)),e.copy(s).addScaledVector(ym,a);let p=1/(m+g+f);return o=g*p,a=f*p,e.copy(n).addScaledVector(co,o).addScaledVector(ho,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},rc={h:0,s:0,l:0};function vf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=$1(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=vf(o,r,t+1/3),this.g=vf(o,r,t),this.b=vf(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=xg[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}copyLinearToSRGB(t){return this.r=xo(t.r),this.g=xo(t.g),this.b=xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return de.workingToColorSpace(_i.copy(this),t),Math.round(le(_i.r*255,0,255))*65536+Math.round(le(_i.g*255,0,255))*256+Math.round(le(_i.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(_i.copy(this),e);let n=_i.r,s=_i.g,r=_i.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(_i.copy(this),e),t.r=_i.r,t.g=_i.g,t.b=_i.b,t}getStyle(t=ze){de.workingToColorSpace(_i.copy(this),t);let e=_i.r,n=_i.g,s=_i.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Is),this.setHSL(Is.h+t,Is.s+e,Is.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Is),t.getHSL(rc);let n=tf(Is.h,rc.h,e),s=tf(Is.s,rc.s,e),r=tf(Is.l,rc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new ee;ee.NAMES=xg;var sx=0,Fs=class extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Wa(),this.name="",this.type="Material",this.blending=mr,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=_c,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mr&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vc&&(n.blendSrc=this.blendSrc),this.blendDst!==_c&&(n.blendDst=this.blendDst),this.blendEquation!==Us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Af&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},he=class extends Fs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Qe=new U,oc=new oe,rx=0,ui=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rf,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)oc.fromBufferAttribute(this,e),oc.applyMatrix3(t),this.setXY(e,oc.x,oc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ma(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ui(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ma(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ui(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ma(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ui(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ma(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ui(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ma(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ui(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ui(e,this.array),n=Ui(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ui(e,this.array),n=Ui(n,this.array),s=Ui(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ui(e,this.array),n=Ui(n,this.array),s=Ui(s,this.array),r=Ui(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rf&&(t.usage=this.usage),t}};var Aa=class extends ui{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ra=class extends ui{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var mi=class extends ui{constructor(t,e,n){super(new Float32Array(t),e,n)}},ox=0,tn=new ge,_f=new Ve,uo=new U,Xi=new en,va=new en,li=new U,Bi=class i extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Wa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($f(t)?Ra:Aa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return _f.lookAt(t),_f.updateMatrix(),this.applyMatrix4(_f.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new mi(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new en);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Xi.setFromBufferAttribute(r),this.morphTargetsRelative?(li.addVectors(this.boundingBox.min,Xi.min),this.boundingBox.expandByPoint(li),li.addVectors(this.boundingBox.max,Xi.max),this.boundingBox.expandByPoint(li)):(this.boundingBox.expandByPoint(Xi.min),this.boundingBox.expandByPoint(Xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Xi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];va.setFromBufferAttribute(a),this.morphTargetsRelative?(li.addVectors(Xi.min,va.min),Xi.expandByPoint(li),li.addVectors(Xi.max,va.max),Xi.expandByPoint(li)):(Xi.expandByPoint(va.min),Xi.expandByPoint(va.max))}Xi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(li));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)li.fromBufferAttribute(a,c),l&&(uo.fromBufferAttribute(t,c),li.add(uo)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ui(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new U,l[P]=new U;let c=new U,u=new U,h=new U,f=new oe,d=new oe,x=new oe,g=new U,m=new U;function p(P,M,S){c.fromBufferAttribute(n,P),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,M),x.fromBufferAttribute(r,S),u.sub(c),h.sub(c),d.sub(f),x.sub(f);let C=1/(d.x*x.y-x.x*d.y);isFinite(C)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(C),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(C),a[P].add(g),a[M].add(g),a[S].add(g),l[P].add(m),l[M].add(m),l[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let P=0,M=y.length;P<M;++P){let S=y[P],C=S.start,R=S.count;for(let L=C,N=C+R;L<N;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}let _=new U,v=new U,b=new U,w=new U;function E(P){b.fromBufferAttribute(s,P),w.copy(b);let M=a[P];_.copy(M),_.sub(b.multiplyScalar(b.dot(M))).normalize(),v.crossVectors(w,M);let C=v.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,C)}for(let P=0,M=y.length;P<M;++P){let S=y[P],C=S.start,R=S.count;for(let L=C,N=C+R;L<N;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ui(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,u=new U,h=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,x=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*u;for(let p=0;p<u;p++)f[x++]=c[d++]}return new ui(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vm=new ge,fr=new Ac,ac=new Nn,_m=new U,lc=new U,cc=new U,hc=new U,bf=new U,uc=new U,bm=new U,fc=new U,Te=class extends Ve{constructor(t=new Bi,e=new he){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){uc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(bf.fromBufferAttribute(h,t),o?uc.addScaledVector(bf,u):uc.addScaledVector(bf.sub(e),u))}e.add(uc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(r),fr.copy(t.ray).recast(t.near),!(ac.containsPoint(fr.origin)===!1&&(fr.intersectSphere(ac,_m)===null||fr.origin.distanceToSquared(_m)>(t.far-t.near)**2))&&(vm.copy(r).invert(),fr.copy(t.ray).applyMatrix4(vm),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let m=f[x],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,b=_;v<b;v+=3){let w=a.getX(v),E=a.getX(v+1),P=a.getX(v+2);s=dc(this,p,t,n,c,u,h,w,E,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);s=dc(this,o,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,g=f.length;x<g;x++){let m=f[x],p=o[m.materialIndex],y=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let v=y,b=_;v<b;v+=3){let w=v,E=v+1,P=v+2;s=dc(this,p,t,n,c,u,h,w,E,P),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let m=x,p=g;m<p;m+=3){let y=m,_=m+1,v=m+2;s=dc(this,o,t,n,c,u,h,y,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ax(i,t,e,n,s,r,o,a){let l;if(t.side===Ai?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ni,a),l===null)return null;fc.copy(a),fc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(fc);return c<e.near||c>e.far?null:{distance:c,point:fc.clone(),object:i}}function dc(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,lc),i.getVertexPosition(l,cc),i.getVertexPosition(c,hc);let u=ax(i,t,e,n,lc,cc,hc,bm);if(u){let h=new U;Ds.getBarycoord(bm,lc,cc,hc,h),s&&(u.uv=Ds.getInterpolatedAttribute(s,a,l,c,h,new oe)),r&&(u.uv1=Ds.getInterpolatedAttribute(r,a,l,c,h,new oe)),o&&(u.normal=Ds.getInterpolatedAttribute(o,a,l,c,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Ds.getNormal(lc,cc,hc,f.normal),u.face=f,u.barycoord=h}return u}var Bs=class i extends Bi{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mi(c,3)),this.setAttribute("normal",new mi(u,3)),this.setAttribute("uv",new mi(h,2));function x(g,m,p,y,_,v,b,w,E,P,M){let S=v/E,C=b/P,R=v/2,L=b/2,N=w/2,G=E+1,O=P+1,J=0,V=0,j=new U;for(let rt=0;rt<O;rt++){let ft=rt*C-L;for(let Dt=0;Dt<G;Dt++){let Gt=Dt*S-R;j[g]=Gt*y,j[m]=ft*_,j[p]=N,c.push(j.x,j.y,j.z),j[g]=0,j[m]=0,j[p]=w>0?1:-1,u.push(j.x,j.y,j.z),h.push(Dt/E),h.push(1-rt/P),J+=1}}for(let rt=0;rt<P;rt++)for(let ft=0;ft<E;ft++){let Dt=f+ft+G*rt,Gt=f+ft+G*(rt+1),zt=f+(ft+1)+G*(rt+1),gt=f+(ft+1)+G*rt;l.push(Dt,Gt,gt),l.push(Gt,zt,gt),V+=6}a.addGroup(d,V,M),d+=V,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Mi(i){let t={};for(let e=0;e<i.length;e++){let n=Ar(i[e]);for(let s in n)t[s]=n[s]}return t}function lx(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Yf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var yg={clone:Ar,merge:Mi},cx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends Fs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cx,this.fragmentShader=hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=lx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ca=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ls=new U,Mm=new oe,Sm=new oe,ci=class extends Ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(Qu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z)}getViewSize(t,e){return this.getViewBounds(t,Mm,Sm),e.subVectors(Sm,Mm)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fo=-90,po=1,Rc=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ci(fo,po,t,e);s.layers=this.layers,this.add(s);let r=new ci(fo,po,t,e);r.layers=this.layers,this.add(r);let o=new ci(fo,po,t,e);o.layers=this.layers,this.add(o);let a=new ci(fo,po,t,e);a.layers=this.layers,this.add(a);let l=new ci(fo,po,t,e);l.layers=this.layers,this.add(l);let c=new ci(fo,po,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Pa=class extends De{constructor(t=[],e=wr,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cc=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bs(5,5,5),r=new xn({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ai,blending:ls});r.uniforms.tEquirect.value=e;let o=new Te(s,r),a=e.minFilter;return e.minFilter===Gs&&(e.minFilter=Ei),new Rc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},hi=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},ux={type:"move"},Mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ux)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var yr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},vr=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var So=class extends De{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Fi,u=Fi,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _r=class extends ui{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},mo=new ge,wm=new ge,pc=[],Tm=new en,fx=new ge,_a=new Te,ba=new Nn,nn=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new en),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mo),Tm.copy(t.boundingBox).applyMatrix4(mo),this.boundingBox.union(Tm)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,mo),ba.copy(t.boundingSphere).applyMatrix4(mo),this.boundingSphere.union(ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),t.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mo),wm.multiplyMatrices(n,mo),_a.matrixWorld=wm,_a.raycast(t,pc);for(let o=0,a=pc.length;o<a;o++){let l=pc[o];l.instanceId=r,l.object=this,e.push(l)}pc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new So(new Float32Array(s*this.count),s,this.count,ih,_n));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mf=new U,dx=new U,px=new Kt,kn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Mf.subVectors(n,e).cross(dx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Mf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||px.getNormalMatrix(t),s=this.coplanarPoint(Mf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},dr=new Nn,mx=new oe(.5,.5),mc=new U,Os=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,o=new kn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],x=r[8],g=r[9],m=r[10],p=r[11],y=r[12],_=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-o,d-u,p-x,b-y).normalize(),s[1].setComponents(c+o,d+u,p+x,b+y).normalize(),s[2].setComponents(c+a,d+h,p+g,b+_).normalize(),s[3].setComponents(c-a,d-h,p-g,b-_).normalize(),n)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,d-f,p-m,b-v).normalize();else if(s[4].setComponents(c-l,d-f,p-m,b-v).normalize(),e===gn)s[5].setComponents(c+l,d+f,p+m,b+v).normalize();else if(e===wa)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),dr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dr)}intersectsSprite(t){dr.center.set(0,0,0);let e=mx.distanceTo(t.center);return dr.radius=.7071067811865476+e,dr.applyMatrix4(t.matrixWorld),this.intersectsSphere(dr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mc.x=s.normal.x>0?t.max.x:t.min.x,mc.y=s.normal.y>0?t.max.y:t.min.y,mc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var br=class extends De{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ia=class extends De{constructor(t,e,n=Ws,s,r,o,a=Fi,l=Fi,c,u=yo,h=1){if(u!==yo&&u!==Co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},La=class extends De{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Da=class i extends Bi{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,u=new oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new mi(o,3)),this.setAttribute("normal",new mi(a,3)),this.setAttribute("uv",new mi(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var bi=class i extends Bi{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,d=[],x=[],g=[],m=[];for(let p=0;p<u;p++){let y=p*f-o;for(let _=0;_<c;_++){let v=_*h-r;x.push(v,-y,0),g.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let _=y+c*p,v=y+c*(p+1),b=y+1+c*(p+1),w=y+1+c*p;d.push(_,v,w),d.push(v,b,w)}this.setIndex(d),this.setAttribute("position",new mi(x,3)),this.setAttribute("normal",new mi(g,3)),this.setAttribute("uv",new mi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var wo=class extends Fs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wf,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Pc=class extends Fs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ic=class extends Fs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Mr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];i:{t:{let o;e:{n:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break n;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break i}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lc=class extends Mr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wf,endingEnd:wf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tf:r=t,a=2*e-n;break;case Ef:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tf:o=t,l=2*n-e;break;case Ef:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),g=x*x,m=g*x,p=-f*m+2*f*g-f*x,y=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*x+1,_=(-1-d)*m+(1.5+d)*g+.5*x,v=d*m-d*g;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+y*o[c+b]+_*o[l+b]+v*o[h+b];return r}},Dc=class extends Mr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},kc=class extends Mr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Yi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gc(e,this.TimeBufferType),this.values=gc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gc(t.times,Array),values:gc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ma:e=this.InterpolantFactoryMethodDiscrete;break;case Mc:e=this.InterpolantFactoryMethodLinear;break;case xc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ma;case this.InterpolantFactoryMethodLinear:return Mc;case this.InterpolantFactoryMethodSmooth:return xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&gx(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let x=0;x!==n;++x){let g=e[h+x];if(g!==e[f+x]||g!==e[d+x]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Yi.prototype.ValueTypeName="";Yi.prototype.TimeBufferType=Float32Array;Yi.prototype.ValueBufferType=Float32Array;Yi.prototype.DefaultInterpolation=Mc;var zs=class extends Yi{constructor(t,e,n){super(t,e,n)}};zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=Ma;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}};Uc.prototype.ValueTypeName="color";var Nc=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}};Nc.prototype.ValueTypeName="number";var Fc=class extends Mr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Ie.slerpFlat(r,0,o,c-a,o,c,l);return r}},ka=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}};ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends Yi{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Ma;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}};Bc.prototype.ValueTypeName="vector";var yc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Oc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],x=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vg=new Oc,To=class{constructor(t){this.manager=t!==void 0?t:vg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var go=new WeakMap,zc=class extends To{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=yc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=go.get(o);h===void 0&&(h=[],go.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=vo("img");function l(){u(),e&&e(this);let h=go.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}go.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),yc.remove(`image:${t}`);let f=go.get(this)||[];for(let d=0;d<f.length;d++){let x=f[d];x.onError&&x.onError(h)}go.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),yc.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var Sr=class extends To{constructor(t){super(t)}load(t,e,n,s){let r=new De,o=new zc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Ua=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Na=class extends Ua{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Sf=new ge,Em=new U,Am=new U,Cf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Em.setFromMatrixPosition(t.matrixWorld),e.position.copy(Em),Am.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Am),e.updateMatrixWorld(),Sf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Sf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Fa=class extends Ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Pf=class extends Cf{constructor(){super(new Fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Ua{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Pf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Hc=class extends ci{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Kf="\\[\\]\\.:\\/",xx=new RegExp("["+Kf+"]","g"),Zf="[^"+Kf+"]",yx="[^"+Kf.replace("\\.","")+"]",vx=/((?:WC+[\/:])*)/.source.replace("WC",Zf),_x=/(WCOD+)?/.source.replace("WCOD",yx),bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zf),Mx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zf),Sx=new RegExp("^"+vx+_x+bx+Mx+"$"),wx=["material","materials","bones","map"],If=class{constructor(t,e,n){let s=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(t){let e=Sx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);wx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=If;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _w=new Float32Array(1);function Jf(i,t,e,n){let s=Tx(n);switch(e){case Hf:return i*t;case ih:return i*t/s.components*s.byteLength;case nh:return i*t/s.components*s.byteLength;case Gf:return i*t*2/s.components*s.byteLength;case sh:return i*t*2/s.components*s.byteLength;case Vf:return i*t*3/s.components*s.byteLength;case sn:return i*t*4/s.components*s.byteLength;case rh:return i*t*4/s.components*s.byteLength;case za:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Va:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ah:case ch:return Math.max(i,16)*Math.max(t,8)/4;case oh:case lh:return Math.max(i,8)*Math.max(t,8)/2;case hh:case uh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ph:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _h:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case bh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Th:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Eh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ah:case Rh:case Ch:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ph:case Ih:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lh:case Dh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tx(i){switch(i){case vn:case Ff:return{byteLength:1,components:1};case Eo:case Bf:case Ao:return{byteLength:2,components:1};case th:case eh:return{byteLength:2,components:4};case Ws:case Qc:case _n:return{byteLength:4,components:1};case Of:case zf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Gg(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ax(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<h.length;d++){let x=h[f],g=h[d];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,x=h.length;d<x;d++){let g=h[d];i.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Rx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cx=`#ifdef USE_ALPHAHASH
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
#endif`,Px=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ix=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kx=`#ifdef USE_AOMAP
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
#endif`,Ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nx=`#ifdef USE_BATCHING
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
#endif`,Fx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hx=`#ifdef USE_IRIDESCENCE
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
#endif`,Vx=`#ifdef USE_BUMPMAP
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
#endif`,Gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$x=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jx=`#define PI 3.141592653589793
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
} // validated`,jx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qx=`vec3 transformedNormal = objectNormal;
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
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ey=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ry=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,oy=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ly=`#ifdef USE_ENVMAP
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
#endif`,cy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hy=`#ifdef USE_ENVMAP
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
#endif`,uy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,py=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,my=`#ifdef USE_GRADIENTMAP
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
}`,gy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vy=`uniform bool receiveShadow;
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
#endif`,_y=`#ifdef USE_ENVMAP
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
#endif`,by=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ty=`PhysicalMaterial material;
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
#endif`,Ey=`struct PhysicalMaterial {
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
}`,Ay=`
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
#endif`,Ry=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ky=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ny=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fy=`#if defined( USE_POINTS_UV )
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
#endif`,By=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Oy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gy=`#ifdef USE_MORPHTARGETS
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
#endif`,Wy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ky=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zy=`#ifdef USE_NORMALMAP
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
#endif`,Jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ev=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fv=`float getShadowMask() {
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
}`,dv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,mv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,xv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,Mv=`#ifdef USE_TRANSMISSION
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rv=`uniform sampler2D t2D;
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`#include <common>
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
}`,kv=`#if DEPTH_PACKING == 3200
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
}`,Uv=`#define DISTANCE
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
}`,Nv=`#define DISTANCE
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`uniform float scale;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Hv=`#include <common>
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Gv=`#define LAMBERT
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
}`,Wv=`#define LAMBERT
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
}`,qv=`#define MATCAP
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
}`,Xv=`#define MATCAP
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
}`,$v=`#define NORMAL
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
}`,Yv=`#define NORMAL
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
}`,Kv=`#define PHONG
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
}`,Zv=`#define PHONG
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
}`,Jv=`#define STANDARD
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
}`,jv=`#define STANDARD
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
}`,Qv=`#define TOON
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
}`,t_=`#define TOON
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
}`,e_=`uniform float size;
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
}`,i_=`uniform vec3 diffuse;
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
}`,n_=`#include <common>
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
}`,s_=`uniform vec3 color;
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
}`,r_=`uniform float rotation;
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
}`,o_=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:Rx,alphahash_pars_fragment:Cx,alphamap_fragment:Px,alphamap_pars_fragment:Ix,alphatest_fragment:Lx,alphatest_pars_fragment:Dx,aomap_fragment:kx,aomap_pars_fragment:Ux,batching_pars_vertex:Nx,batching_vertex:Fx,begin_vertex:Bx,beginnormal_vertex:Ox,bsdfs:zx,iridescence_fragment:Hx,bumpmap_pars_fragment:Vx,clipping_planes_fragment:Gx,clipping_planes_pars_fragment:Wx,clipping_planes_pars_vertex:qx,clipping_planes_vertex:Xx,color_fragment:$x,color_pars_fragment:Yx,color_pars_vertex:Kx,color_vertex:Zx,common:Jx,cube_uv_reflection_fragment:jx,defaultnormal_vertex:Qx,displacementmap_pars_vertex:ty,displacementmap_vertex:ey,emissivemap_fragment:iy,emissivemap_pars_fragment:ny,colorspace_fragment:sy,colorspace_pars_fragment:ry,envmap_fragment:oy,envmap_common_pars_fragment:ay,envmap_pars_fragment:ly,envmap_pars_vertex:cy,envmap_physical_pars_fragment:_y,envmap_vertex:hy,fog_vertex:uy,fog_pars_vertex:fy,fog_fragment:dy,fog_pars_fragment:py,gradientmap_pars_fragment:my,lightmap_pars_fragment:gy,lights_lambert_fragment:xy,lights_lambert_pars_fragment:yy,lights_pars_begin:vy,lights_toon_fragment:by,lights_toon_pars_fragment:My,lights_phong_fragment:Sy,lights_phong_pars_fragment:wy,lights_physical_fragment:Ty,lights_physical_pars_fragment:Ey,lights_fragment_begin:Ay,lights_fragment_maps:Ry,lights_fragment_end:Cy,logdepthbuf_fragment:Py,logdepthbuf_pars_fragment:Iy,logdepthbuf_pars_vertex:Ly,logdepthbuf_vertex:Dy,map_fragment:ky,map_pars_fragment:Uy,map_particle_fragment:Ny,map_particle_pars_fragment:Fy,metalnessmap_fragment:By,metalnessmap_pars_fragment:Oy,morphinstance_vertex:zy,morphcolor_vertex:Hy,morphnormal_vertex:Vy,morphtarget_pars_vertex:Gy,morphtarget_vertex:Wy,normal_fragment_begin:qy,normal_fragment_maps:Xy,normal_pars_fragment:$y,normal_pars_vertex:Yy,normal_vertex:Ky,normalmap_pars_fragment:Zy,clearcoat_normal_fragment_begin:Jy,clearcoat_normal_fragment_maps:jy,clearcoat_pars_fragment:Qy,iridescence_pars_fragment:tv,opaque_fragment:ev,packing:iv,premultiplied_alpha_fragment:nv,project_vertex:sv,dithering_fragment:rv,dithering_pars_fragment:ov,roughnessmap_fragment:av,roughnessmap_pars_fragment:lv,shadowmap_pars_fragment:cv,shadowmap_pars_vertex:hv,shadowmap_vertex:uv,shadowmask_pars_fragment:fv,skinbase_vertex:dv,skinning_pars_vertex:pv,skinning_vertex:mv,skinnormal_vertex:gv,specularmap_fragment:xv,specularmap_pars_fragment:yv,tonemapping_fragment:vv,tonemapping_pars_fragment:_v,transmission_fragment:bv,transmission_pars_fragment:Mv,uv_pars_fragment:Sv,uv_pars_vertex:wv,uv_vertex:Tv,worldpos_vertex:Ev,background_vert:Av,background_frag:Rv,backgroundCube_vert:Cv,backgroundCube_frag:Pv,cube_vert:Iv,cube_frag:Lv,depth_vert:Dv,depth_frag:kv,distanceRGBA_vert:Uv,distanceRGBA_frag:Nv,equirect_vert:Fv,equirect_frag:Bv,linedashed_vert:Ov,linedashed_frag:zv,meshbasic_vert:Hv,meshbasic_frag:Vv,meshlambert_vert:Gv,meshlambert_frag:Wv,meshmatcap_vert:qv,meshmatcap_frag:Xv,meshnormal_vert:$v,meshnormal_frag:Yv,meshphong_vert:Kv,meshphong_frag:Zv,meshphysical_vert:Jv,meshphysical_frag:jv,meshtoon_vert:Qv,meshtoon_frag:t_,points_vert:e_,points_frag:i_,shadow_vert:n_,shadow_frag:s_,sprite_vert:r_,sprite_frag:o_},pt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Bn={basic:{uniforms:Mi([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:Mi([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:Mi([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:Mi([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:Mi([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:Mi([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:Mi([pt.points,pt.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:Mi([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:Mi([pt.common,pt.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:Mi([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:Mi([pt.sprite,pt.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:Mi([pt.common,pt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:Mi([pt.lights,pt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Bn.physical={uniforms:Mi([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var kh={r:0,b:0,g:0},Rr=new $i,a_=new ge;function l_(i,t,e,n,s,r,o){let a=new ee(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function x(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function g(_){let v=!1,b=x(_);b===null?p(a,l):b&&b.isColor&&(p(b,1),v=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,v){let b=x(v);b&&(b.isCubeTexture||b.mapping===Ba)?(u===void 0&&(u=new Te(new Bs(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Ar(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Rr.copy(v.backgroundRotation),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(a_.makeRotationFromEuler(Rr)),u.material.toneMapped=de.getTransfer(b.colorSpace)!==be,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Te(new bi(2,2),new xn({name:"BackgroundMaterial",uniforms:Ar(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=de.getTransfer(b.colorSpace)!==be,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(kh,Yf(i)),n.buffers.color.setClear(kh.r,kh.g,kh.b,v,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:g,addToRenderList:m,dispose:y}}function c_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(S,C,R,L,N){let G=!1,O=h(L,R,C);r!==O&&(r=O,c(r.object)),G=d(S,L,R,N),G&&x(S,L,R,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,v(S,C,R,L),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function h(S,C,R){let L=R.wireframe===!0,N=n[S.id];N===void 0&&(N={},n[S.id]=N);let G=N[C.id];G===void 0&&(G={},N[C.id]=G);let O=G[L];return O===void 0&&(O=f(l()),G[L]=O),O}function f(S){let C=[],R=[],L=[];for(let N=0;N<e;N++)C[N]=0,R[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:L,object:S,attributes:{},index:null}}function d(S,C,R,L){let N=r.attributes,G=C.attributes,O=0,J=R.getAttributes();for(let V in J)if(J[V].location>=0){let rt=N[V],ft=G[V];if(ft===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(ft=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(ft=S.instanceColor)),rt===void 0||rt.attribute!==ft||ft&&rt.data!==ft.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function x(S,C,R,L){let N={},G=C.attributes,O=0,J=R.getAttributes();for(let V in J)if(J[V].location>=0){let rt=G[V];rt===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor));let ft={};ft.attribute=rt,rt&&rt.data&&(ft.data=rt.data),N[V]=ft,O++}r.attributes=N,r.attributesNum=O,r.index=L}function g(){let S=r.newAttributes;for(let C=0,R=S.length;C<R;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){let R=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;R[S]=1,L[S]===0&&(i.enableVertexAttribArray(S),L[S]=1),N[S]!==C&&(i.vertexAttribDivisor(S,C),N[S]=C)}function y(){let S=r.newAttributes,C=r.enabledAttributes;for(let R=0,L=C.length;R<L;R++)C[R]!==S[R]&&(i.disableVertexAttribArray(R),C[R]=0)}function _(S,C,R,L,N,G,O){O===!0?i.vertexAttribIPointer(S,C,R,N,G):i.vertexAttribPointer(S,C,R,L,N,G)}function v(S,C,R,L){g();let N=L.attributes,G=R.getAttributes(),O=C.defaultAttributeValues;for(let J in G){let V=G[J];if(V.location>=0){let j=N[J];if(j===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(j=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(j=S.instanceColor)),j!==void 0){let rt=j.normalized,ft=j.itemSize,Dt=t.get(j);if(Dt===void 0)continue;let Gt=Dt.buffer,zt=Dt.type,gt=Dt.bytesPerElement,q=zt===i.INT||zt===i.UNSIGNED_INT||j.gpuType===Qc;if(j.isInterleavedBufferAttribute){let Z=j.data,dt=Z.stride,Nt=j.offset;if(Z.isInstancedInterleavedBuffer){for(let At=0;At<V.locationSize;At++)p(V.location+At,Z.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let At=0;At<V.locationSize;At++)m(V.location+At);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let At=0;At<V.locationSize;At++)_(V.location+At,ft/V.locationSize,zt,rt,dt*gt,(Nt+ft/V.locationSize*At)*gt,q)}else{if(j.isInstancedBufferAttribute){for(let Z=0;Z<V.locationSize;Z++)p(V.location+Z,j.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Z=0;Z<V.locationSize;Z++)m(V.location+Z);i.bindBuffer(i.ARRAY_BUFFER,Gt);for(let Z=0;Z<V.locationSize;Z++)_(V.location+Z,ft/V.locationSize,zt,rt,ft*gt,ft/V.locationSize*Z*gt,q)}}else if(O!==void 0){let rt=O[J];if(rt!==void 0)switch(rt.length){case 2:i.vertexAttrib2fv(V.location,rt);break;case 3:i.vertexAttrib3fv(V.location,rt);break;case 4:i.vertexAttrib4fv(V.location,rt);break;default:i.vertexAttrib1fv(V.location,rt)}}}}y()}function b(){P();for(let S in n){let C=n[S];for(let R in C){let L=C[R];for(let N in L)u(L[N].object),delete L[N];delete C[R]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let C=n[S.id];for(let R in C){let L=C[R];for(let N in L)u(L[N].object),delete L[N];delete C[R]}delete n[S.id]}function E(S){for(let C in n){let R=n[C];if(R[S.id]===void 0)continue;let L=R[S.id];for(let N in L)u(L[N].object),delete L[N];delete R[S.id]}}function P(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:M,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:y}}function h_(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],u[x],f[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let x=0;for(let g=0;g<h;g++)x+=u[g]*f[g];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function u_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==sn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let P=E===Ao&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==vn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==_n&&!P)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=x>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:b,maxSamples:w}}function f_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new kn,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let x=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,_=y*4,v=p.clippingState||null;l.value=v,v=u(x,f,_,d);for(let b=0;b!==_;++b)v[b]=e[b];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,x){let g=h!==null?h.length:0,m=null;if(g!==0){if(m=l.value,x!==!0||m===null){let p=d+g*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==g;++_,v+=4)o.copy(h[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function d_(i){let t=new WeakMap;function e(o,a){return a===Zc?o.mapping=wr:a===Jc&&(o.mapping=Tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zc||a===Jc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Cc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Io=4,_g=[.125,.215,.35,.446,.526,.582],Ir=20,jf=new Fa,bg=new ee,Qf=null,td=0,ed=0,id=!1,Pr=(1+Math.sqrt(5))/2,Po=1/Pr,Mg=[new U(-Pr,Po,0),new U(Pr,Po,0),new U(-Po,0,Pr),new U(Po,0,Pr),new U(0,Pr,-Po),new U(0,Pr,Po),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],p_=new U,Fh=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=p_}=r;Qf=this._renderer.getRenderTarget(),td=this._renderer.getActiveCubeFace(),ed=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qf,td,ed),this._renderer.xr.enabled=id,t.scissorTest=!1,Uh(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wr||t.mapping===Tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qf=this._renderer.getRenderTarget(),td=this._renderer.getActiveCubeFace(),ed=this._renderer.getActiveMipmapLevel(),id=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ei,minFilter:Ei,generateMipmaps:!1,type:Ao,format:sn,colorSpace:xr,depthBuffer:!1},s=Sg(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sg(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=m_(r)),this._blurMaterial=g_(r,t,e)}return s}_compileMaterial(t){let e=new Te(this._lodPlanes[0],t);this._renderer.compile(e,jf)}_sceneToCubeUV(t,e,n,s,r){let l=new ci(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(bg),h.toneMapping=cs,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let g=new he({name:"PMREM.Background",side:Ai,depthWrite:!1,depthTest:!1}),m=new Te(new Bs,g),p=!1,y=t.background;y?y.isColor&&(g.color.copy(y),t.background=null,p=!0):(g.color.copy(bg),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[_],r.y,r.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[_]));let b=this._cubeSize;Uh(s,v*b,_>2?b:0,b,b),h.setRenderTarget(s),p&&h.render(m,l),h.render(t,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=y}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===wr||t.mapping===Tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tg()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Uh(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,jf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mg[(s-r-1)%Mg.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Te(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ir-1),g=r/x,m=isFinite(r)?1+Math.floor(u*g):Ir;m>Ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ir}`);let p=[],y=0;for(let E=0;E<Ir;++E){let P=E/g,M=Math.exp(-P*P/2);p.push(M),E===0?y+=M:E<m&&(y+=2*M)}for(let E=0;E<p.length;E++)p[E]=p[E]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=x,f.mipInt.value=_-n;let v=this._sizeLods[s],b=3*v*(s>_-Io?s-_+Io:0),w=4*(this._cubeSize-v);Uh(e,b,w,3*v,2*v),l.setRenderTarget(e),l.render(h,jf)}};function m_(i){let t=[],e=[],n=[],s=i,r=i-Io+1+_g.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Io?l=_g[o-i+Io-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,x=6,g=3,m=2,p=1,y=new Float32Array(g*x*d),_=new Float32Array(m*x*d),v=new Float32Array(p*x*d);for(let w=0;w<d;w++){let E=w%3*2/3-1,P=w>2?0:-1,M=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];y.set(M,g*x*w),_.set(f,m*x*w);let S=[w,w,w,w,w,w];v.set(S,p*x*w)}let b=new Bi;b.setAttribute("position",new ui(y,g)),b.setAttribute("uv",new ui(_,m)),b.setAttribute("faceIndex",new ui(v,p)),t.push(b),s>Io&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Sg(i,t,e){let n=new Un(i,t,e);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Uh(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function g_(i,t,e){let n=new Float32Array(Ir),s=new U(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:Ir,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fd(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function wg(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fd(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Tg(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function fd(){return`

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
	`}function x_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Zc||l===Jc,u=l===wr||l===Tr;if(c||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Fh(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Fh(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function y_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_o("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function v_(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,x=h.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let _=0,v=y.length;_<v;_+=3){let b=y[_+0],w=y[_+1],E=y[_+2];f.push(b,w,w,E,E,b)}}else if(x!==void 0){let y=x.array;g=x.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let b=_+0,w=_+1,E=_+2;f.push(b,w,w,E,E,b)}}else return;let m=new($f(f)?Ra:Aa)(f,1);m.version=g;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function __(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,x){x!==0&&(i.drawElementsInstanced(n,d,r,f*o,x),e.update(d,n,x))}function u(f,d,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,x);let m=0;for(let p=0;p<x;p++)m+=d[p];e.update(m,n,1)}function h(f,d,x,g){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,x);let p=0;for(let y=0;y<x;y++)p+=d[y]*g[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function b_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function M_(i,t,e){let n=new WeakMap,s=new He;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;d===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let v=a.attributes.position.count*_,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*b*4*h),E=new Ta(w,v,b,h);E.type=_n,E.needsUpdate=!0;let P=_*4;for(let S=0;S<h;S++){let C=m[S],R=p[S],L=y[S],N=v*b*4*S;for(let G=0;G<C.count;G++){let O=G*P;d===!0&&(s.fromBufferAttribute(C,G),w[N+O+0]=s.x,w[N+O+1]=s.y,w[N+O+2]=s.z,w[N+O+3]=0),x===!0&&(s.fromBufferAttribute(R,G),w[N+O+4]=s.x,w[N+O+5]=s.y,w[N+O+6]=s.z,w[N+O+7]=0),g===!0&&(s.fromBufferAttribute(L,G),w[N+O+8]=s.x,w[N+O+9]=s.y,w[N+O+10]=s.z,w[N+O+11]=L.itemSize===4?s.w:1)}}f={count:h,texture:E,size:new oe(v,b)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function S_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Wg=new De,Eg=new Ia(1,1),qg=new Ta,Xg=new Ec,$g=new Pa,Ag=[],Rg=[],Cg=new Float32Array(16),Pg=new Float32Array(9),Ig=new Float32Array(4);function Do(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ag[s];if(r===void 0&&(r=new Float32Array(s),Ag[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ii(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ni(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oh(i,t){let e=Rg[t];e===void 0&&(e=new Int32Array(t),Rg[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function w_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ii(e,t))return;i.uniform2fv(this.addr,t),ni(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ii(e,t))return;i.uniform3fv(this.addr,t),ni(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ii(e,t))return;i.uniform4fv(this.addr,t),ni(e,t)}}function R_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ii(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ni(e,t)}else{if(ii(e,n))return;Ig.set(n),i.uniformMatrix2fv(this.addr,!1,Ig),ni(e,n)}}function C_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ii(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ni(e,t)}else{if(ii(e,n))return;Pg.set(n),i.uniformMatrix3fv(this.addr,!1,Pg),ni(e,n)}}function P_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ii(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ni(e,t)}else{if(ii(e,n))return;Cg.set(n),i.uniformMatrix4fv(this.addr,!1,Cg),ni(e,n)}}function I_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ii(e,t))return;i.uniform2iv(this.addr,t),ni(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ii(e,t))return;i.uniform3iv(this.addr,t),ni(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ii(e,t))return;i.uniform4iv(this.addr,t),ni(e,t)}}function U_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function N_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ii(e,t))return;i.uniform2uiv(this.addr,t),ni(e,t)}}function F_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ii(e,t))return;i.uniform3uiv(this.addr,t),ni(e,t)}}function B_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ii(e,t))return;i.uniform4uiv(this.addr,t),ni(e,t)}}function O_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Eg.compareFunction=qf,r=Eg):r=Wg,e.setTexture2D(t||r,s)}function z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xg,s)}function H_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$g,s)}function V_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qg,s)}function G_(i){switch(i){case 5126:return w_;case 35664:return T_;case 35665:return E_;case 35666:return A_;case 35674:return R_;case 35675:return C_;case 35676:return P_;case 5124:case 35670:return I_;case 35667:case 35671:return L_;case 35668:case 35672:return D_;case 35669:case 35673:return k_;case 5125:return U_;case 36294:return N_;case 36295:return F_;case 36296:return B_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return z_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return V_}}function W_(i,t){i.uniform1fv(this.addr,t)}function q_(i,t){let e=Do(t,this.size,2);i.uniform2fv(this.addr,e)}function X_(i,t){let e=Do(t,this.size,3);i.uniform3fv(this.addr,e)}function $_(i,t){let e=Do(t,this.size,4);i.uniform4fv(this.addr,e)}function Y_(i,t){let e=Do(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function K_(i,t){let e=Do(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Z_(i,t){let e=Do(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function J_(i,t){i.uniform1iv(this.addr,t)}function j_(i,t){i.uniform2iv(this.addr,t)}function Q_(i,t){i.uniform3iv(this.addr,t)}function tb(i,t){i.uniform4iv(this.addr,t)}function eb(i,t){i.uniform1uiv(this.addr,t)}function ib(i,t){i.uniform2uiv(this.addr,t)}function nb(i,t){i.uniform3uiv(this.addr,t)}function sb(i,t){i.uniform4uiv(this.addr,t)}function rb(i,t,e){let n=this.cache,s=t.length,r=Oh(e,s);ii(n,r)||(i.uniform1iv(this.addr,r),ni(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Wg,r[o])}function ob(i,t,e){let n=this.cache,s=t.length,r=Oh(e,s);ii(n,r)||(i.uniform1iv(this.addr,r),ni(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xg,r[o])}function ab(i,t,e){let n=this.cache,s=t.length,r=Oh(e,s);ii(n,r)||(i.uniform1iv(this.addr,r),ni(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||$g,r[o])}function lb(i,t,e){let n=this.cache,s=t.length,r=Oh(e,s);ii(n,r)||(i.uniform1iv(this.addr,r),ni(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||qg,r[o])}function cb(i){switch(i){case 5126:return W_;case 35664:return q_;case 35665:return X_;case 35666:return $_;case 35674:return Y_;case 35675:return K_;case 35676:return Z_;case 5124:case 35670:return J_;case 35667:case 35671:return j_;case 35668:case 35672:return Q_;case 35669:case 35673:return tb;case 5125:return eb;case 36294:return ib;case 36295:return nb;case 36296:return sb;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return lb}}var sd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=G_(e.type)}},rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cb(e.type)}},od=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},nd=/(\w+)(\])?(\[|\.)?/g;function Lg(i,t){i.seq.push(t),i.map[t.id]=t}function hb(i,t,e){let n=i.name,s=n.length;for(nd.lastIndex=0;;){let r=nd.exec(n),o=nd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lg(e,c===void 0?new sd(a,i,t):new rd(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new od(a),Lg(e,h)),e=h}}}var Lo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);hb(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Dg(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ub=37297,fb=0;function db(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var kg=new Kt;function pb(i){de._getMatrix(kg,de.workingColorSpace,i);let t=`mat3( ${kg.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Sa:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ug(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+db(i.getShaderSource(t),a)}else return r}function mb(i,t){let e=pb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gb(i,t){let e;switch(t){case Jm:e="Linear";break;case jm:e="Reinhard";break;case Qm:e="Cineon";break;case tg:e="ACESFilmic";break;case ig:e="AgX";break;case ng:e="Neutral";break;case eg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nh=new U;function xb(){de.getLuminanceCoefficients(Nh);let i=Nh.x.toFixed(4),t=Nh.y.toFixed(4),e=Nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function vb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _b(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function qa(i){return i!==""}function Ng(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fg(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function ad(i){return i.replace(bb,Sb)}var Mb=new Map;function Sb(i,t){let e=ne[t];if(e===void 0){let n=Mb.get(t);if(n!==void 0)e=ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ad(e)}var wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bg(i){return i.replace(wb,Tb)}function Tb(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Og(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Eb(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Df?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pm?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ab(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case wr:case Tr:t="ENVMAP_TYPE_CUBE";break;case Ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rb(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Tr&&(t="ENVMAP_MODE_REFRACTION"),t}function Cb(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Kc:t="ENVMAP_BLENDING_MULTIPLY";break;case Km:t="ENVMAP_BLENDING_MIX";break;case Zm:t="ENVMAP_BLENDING_ADD";break}return t}function Pb(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ib(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Eb(e),c=Ab(e),u=Rb(e),h=Cb(e),f=Pb(e),d=yb(e),x=vb(r),g=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(qa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(qa).join(`
`),p.length>0&&(p+=`
`)):(m=[Og(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),p=[Og(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cs?"#define TONE_MAPPING":"",e.toneMapping!==cs?ne.tonemapping_pars_fragment:"",e.toneMapping!==cs?gb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,mb("linearToOutputTexel",e.outputColorSpace),xb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qa).join(`
`)),o=ad(o),o=Ng(o,e),o=Fg(o,e),a=ad(a),a=Ng(a,e),a=Fg(a,e),o=Bg(o),a=Bg(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=y+m+o,v=y+p+a,b=Dg(s,s.VERTEX_SHADER,_),w=Dg(s,s.FRAGMENT_SHADER,v);s.attachShader(g,b),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(g)||"",L=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(w)||"",G=R.trim(),O=L.trim(),J=N.trim(),V=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,w);else{let rt=Ug(s,b,"vertex"),ft=Ug(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+rt+`
`+ft)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(O===""||J==="")&&(j=!1);j&&(C.diagnostics={runnable:V,programLog:G,vertexShader:{log:O,prefix:m},fragmentShader:{log:J,prefix:p}})}s.deleteShader(b),s.deleteShader(w),P=new Lo(s,g),M=_b(s,g)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,ub)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=w,this}var Lb=0,ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cd(t),e.set(t,n)),n}},cd=class{constructor(t){this.id=Lb++,this.code=t,this.usedTimes=0}};function Db(i,t,e,n,s,r,o){let a=new Ea,l=new ld,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,C,R,L){let N=R.fog,G=L.geometry,O=M.isMeshStandardMaterial?R.environment:null,J=(M.isMeshStandardMaterial?e:t).get(M.envMap||O),V=J&&J.mapping===Ba?J.image.height:null,j=x[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let rt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ft=rt!==void 0?rt.length:0,Dt=0;G.morphAttributes.position!==void 0&&(Dt=1),G.morphAttributes.normal!==void 0&&(Dt=2),G.morphAttributes.color!==void 0&&(Dt=3);let Gt,zt,gt,q;if(j){let fe=Bn[j];Gt=fe.vertexShader,zt=fe.fragmentShader}else Gt=M.vertexShader,zt=M.fragmentShader,l.update(M),gt=l.getVertexShaderID(M),q=l.getFragmentShaderID(M);let Z=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),Nt=L.isInstancedMesh===!0,At=L.isBatchedMesh===!0,Wt=!!M.map,ce=!!M.matcap,D=!!J,jt=!!M.aoMap,Ut=!!M.lightMap,kt=!!M.bumpMap,vt=!!M.normalMap,It=!!M.displacementMap,lt=!!M.emissiveMap,Bt=!!M.metalnessMap,Ee=!!M.roughnessMap,ue=M.anisotropy>0,I=M.clearcoat>0,T=M.dispersion>0,z=M.iridescence>0,$=M.sheen>0,et=M.transmission>0,Y=ue&&!!M.anisotropyMap,St=I&&!!M.clearcoatMap,st=I&&!!M.clearcoatNormalMap,mt=I&&!!M.clearcoatRoughnessMap,bt=z&&!!M.iridescenceMap,K=z&&!!M.iridescenceThicknessMap,tt=$&&!!M.sheenColorMap,wt=$&&!!M.sheenRoughnessMap,xt=!!M.specularMap,at=!!M.specularColorMap,Et=!!M.specularIntensityMap,k=et&&!!M.transmissionMap,nt=et&&!!M.thicknessMap,ht=!!M.gradientMap,Mt=!!M.alphaMap,ot=M.alphaTest>0,Q=!!M.alphaHash,Pt=!!M.extensions,Zt=cs;M.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Zt=i.toneMapping);let _e={shaderID:j,shaderType:M.type,shaderName:M.name,vertexShader:Gt,fragmentShader:zt,defines:M.defines,customVertexShaderID:gt,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:At,batchingColor:At&&L._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&L.instanceColor!==null,instancingMorph:Nt&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:xr,alphaToCoverage:!!M.alphaToCoverage,map:Wt,matcap:ce,envMap:D,envMapMode:D&&J.mapping,envMapCubeUVHeight:V,aoMap:jt,lightMap:Ut,bumpMap:kt,normalMap:vt,displacementMap:f&&It,emissiveMap:lt,normalMapObjectSpace:vt&&M.normalMapType===ag,normalMapTangentSpace:vt&&M.normalMapType===Wf,metalnessMap:Bt,roughnessMap:Ee,anisotropy:ue,anisotropyMap:Y,clearcoat:I,clearcoatMap:St,clearcoatNormalMap:st,clearcoatRoughnessMap:mt,dispersion:T,iridescence:z,iridescenceMap:bt,iridescenceThicknessMap:K,sheen:$,sheenColorMap:tt,sheenRoughnessMap:wt,specularMap:xt,specularColorMap:at,specularIntensityMap:Et,transmission:et,transmissionMap:k,thicknessMap:nt,gradientMap:ht,opaque:M.transparent===!1&&M.blending===mr&&M.alphaToCoverage===!1,alphaMap:Mt,alphaTest:ot,alphaHash:Q,combine:M.combine,mapUv:Wt&&g(M.map.channel),aoMapUv:jt&&g(M.aoMap.channel),lightMapUv:Ut&&g(M.lightMap.channel),bumpMapUv:kt&&g(M.bumpMap.channel),normalMapUv:vt&&g(M.normalMap.channel),displacementMapUv:It&&g(M.displacementMap.channel),emissiveMapUv:lt&&g(M.emissiveMap.channel),metalnessMapUv:Bt&&g(M.metalnessMap.channel),roughnessMapUv:Ee&&g(M.roughnessMap.channel),anisotropyMapUv:Y&&g(M.anisotropyMap.channel),clearcoatMapUv:St&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:st&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:K&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:wt&&g(M.sheenRoughnessMap.channel),specularMapUv:xt&&g(M.specularMap.channel),specularColorMapUv:at&&g(M.specularColorMap.channel),specularIntensityMapUv:Et&&g(M.specularIntensityMap.channel),transmissionMapUv:k&&g(M.transmissionMap.channel),thicknessMapUv:nt&&g(M.thicknessMap.channel),alphaMapUv:Mt&&g(M.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(vt||ue),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(Wt||Mt),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:dt,skinning:L.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Dt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:Wt&&M.map.isVideoTexture===!0&&de.getTransfer(M.map.colorSpace)===be,decodeVideoTextureEmissive:lt&&M.emissiveMap.isVideoTexture===!0&&de.getTransfer(M.emissiveMap.colorSpace)===be,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===pe,flipSided:M.side===Ai,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Pt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&M.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return _e.vertexUv1s=c.has(1),_e.vertexUv2s=c.has(2),_e.vertexUv3s=c.has(3),c.clear(),_e}function p(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)S.push(C),S.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(y(S,M),_(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function y(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function _(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){let S=x[M.type],C;if(S){let R=Bn[S];C=yg.clone(R.uniforms)}else C=M.uniforms;return C}function b(M,S){let C;for(let R=0,L=u.length;R<L;R++){let N=u[R];if(N.cacheKey===S){C=N,++C.usedTimes;break}}return C===void 0&&(C=new Ib(i,S,M,r),u.push(C)),C}function w(M){if(--M.usedTimes===0){let S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function E(M){l.remove(M)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:w,releaseShaderCache:E,programs:u,dispose:P}}function kb(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ub(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Hg(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,x,g,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=g,p.group=m),t++,p}function a(h,f,d,x,g,m){let p=o(h,f,d,x,g,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,f,d,x,g,m){let p=o(h,f,d,x,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||Ub),n.length>1&&n.sort(f||zg),s.length>1&&s.sort(f||zg)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Nb(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Hg,i.set(n,[o])):s>=r.length?(o=new Hg,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new ee};break;case"SpotLight":e={position:new U,direction:new U,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Bb(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ob=0;function zb(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hb(i){let t=new Fb,e=Bb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new ge,o=new ge;function a(c){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,x=0,g=0,m=0,p=0,y=0,_=0,v=0,b=0,w=0,E=0;c.sort(zb);for(let M=0,S=c.length;M<S;M++){let C=c[M],R=C.color,L=C.intensity,N=C.distance,G=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=R.r*L,h+=R.g*L,f+=R.b*L;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],L);E++}else if(C.isDirectionalLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let J=C.shadow,V=e.get(C);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=C.shadow.matrix,y++}n.directional[d]=O,d++}else if(C.isSpotLight){let O=t.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(R).multiplyScalar(L),O.distance=N,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[g]=O;let J=C.shadow;if(C.map&&(n.spotLightMap[b]=C.map,b++,J.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[g]=J.matrix,C.castShadow){let V=e.get(C);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[g]=V,n.spotShadowMap[g]=G,v++}g++}else if(C.isRectAreaLight){let O=t.get(C);O.color.copy(R).multiplyScalar(L),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=O,m++}else if(C.isPointLight){let O=t.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let J=C.shadow,V=e.get(C);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[x]=V,n.pointShadowMap[x]=G,n.pointShadowMatrix[x]=C.shadow.matrix,_++}n.point[x]=O,x++}else if(C.isHemisphereLight){let O=t.get(C);O.skyColor.copy(C.color).multiplyScalar(L),O.groundColor.copy(C.groundColor).multiplyScalar(L),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pt.LTC_FLOAT_1,n.rectAreaLTC2=pt.LTC_FLOAT_2):(n.rectAreaLTC1=pt.LTC_HALF_1,n.rectAreaLTC2=pt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==d||P.pointLength!==x||P.spotLength!==g||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==y||P.numPointShadows!==_||P.numSpotShadows!==v||P.numSpotMaps!==b||P.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,P.directionalLength=d,P.pointLength=x,P.spotLength=g,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=y,P.numPointShadows=_,P.numSpotShadows=v,P.numSpotMaps=b,P.numLightProbes=E,n.version=Ob++)}function l(c,u){let h=0,f=0,d=0,x=0,g=0,m=u.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){let _=c[p];if(_.isDirectionalLight){let v=n.directional[h];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),h++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=n.rectArea[x];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function Vg(i){let t=new Hb(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Vb(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Vg(i),t.set(s,[a])):r>=o.length?(a=new Vg(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wb=`uniform sampler2D shadow_pass;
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
}`;function qb(i,t,e){let n=new Os,s=new oe,r=new oe,o=new He,a=new Pc({depthPacking:og}),l=new Ic,c={},u=e.maxTextureSize,h={[Ni]:Ai,[Ai]:Ni,[pe]:pe},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:Gb,fragmentShader:Wb}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new Bi;x.setAttribute("position",new ui(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Te(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Df;let p=this.type;this.render=function(w,E,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),R=i.state;R.setBlending(ls),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let L=p!==Fn&&this.type===Fn,N=p===Fn&&this.type!==Fn;for(let G=0,O=w.length;G<O;G++){let J=w[G],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let j=V.getFrameExtents();if(s.multiply(j),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/j.x),s.x=r.x*j.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/j.y),s.y=r.y*j.y,V.mapSize.y=r.y)),V.map===null||L===!0||N===!0){let ft=this.type!==Fn?{minFilter:Fi,magFilter:Fi}:{};V.map!==null&&V.map.dispose(),V.map=new Un(s.x,s.y,ft),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let rt=V.getViewportCount();for(let ft=0;ft<rt;ft++){let Dt=V.getViewport(ft);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),R.viewport(o),V.updateMatrices(J,ft),n=V.getFrustum(),v(E,P,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===Fn&&y(V,P),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,C)};function y(w,E){let P=t.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Un(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,P,f,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,P,d,g,null)}function _(w,E,P,M){let S=null,C=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)S=C;else if(S=P.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let R=S.uuid,L=E.uuid,N=c[R];N===void 0&&(N={},c[R]=N);let G=N[L];G===void 0&&(G=S.clone(),N[L]=G,E.addEventListener("dispose",b)),S=G}if(S.visible=E.visible,S.wireframe=E.wireframe,M===Fn?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:h[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=i.properties.get(S);R.light=P}return S}function v(w,E,P,M,S){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===Fn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let L=t.update(w),N=w.material;if(Array.isArray(N)){let G=L.groups;for(let O=0,J=G.length;O<J;O++){let V=G[O],j=N[V.materialIndex];if(j&&j.visible){let rt=_(w,j,M,S);w.onBeforeShadow(i,w,E,P,L,rt,V),i.renderBufferDirect(P,null,L,rt,w,V),w.onAfterShadow(i,w,E,P,L,rt,V)}}}else if(N.visible){let G=_(w,N,M,S);w.onBeforeShadow(i,w,E,P,L,G,null),i.renderBufferDirect(P,null,L,G,w,null),w.onAfterShadow(i,w,E,P,L,G,null)}}let R=w.children;for(let L=0,N=R.length;L<N;L++)v(R[L],E,P,M,S)}function b(w){w.target.removeEventListener("dispose",b);for(let P in c){let M=c[P],S=w.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var Xb={[Vc]:Gc,[Wc]:$c,[qc]:Yc,[gr]:Xc,[Gc]:Vc,[$c]:Wc,[Yc]:qc,[Xc]:gr};function $b(i,t){function e(){let k=!1,nt=new He,ht=null,Mt=new He(0,0,0,0);return{setMask:function(ot){ht!==ot&&!k&&(i.colorMask(ot,ot,ot,ot),ht=ot)},setLocked:function(ot){k=ot},setClear:function(ot,Q,Pt,Zt,_e){_e===!0&&(ot*=Zt,Q*=Zt,Pt*=Zt),nt.set(ot,Q,Pt,Zt),Mt.equals(nt)===!1&&(i.clearColor(ot,Q,Pt,Zt),Mt.copy(nt))},reset:function(){k=!1,ht=null,Mt.set(-1,0,0,0)}}}function n(){let k=!1,nt=!1,ht=null,Mt=null,ot=null;return{setReversed:function(Q){if(nt!==Q){let Pt=t.get("EXT_clip_control");Q?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),nt=Q;let Zt=ot;ot=null,this.setClear(Zt)}},getReversed:function(){return nt},setTest:function(Q){Q?Z(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(Q){ht!==Q&&!k&&(i.depthMask(Q),ht=Q)},setFunc:function(Q){if(nt&&(Q=Xb[Q]),Mt!==Q){switch(Q){case Vc:i.depthFunc(i.NEVER);break;case Gc:i.depthFunc(i.ALWAYS);break;case Wc:i.depthFunc(i.LESS);break;case gr:i.depthFunc(i.LEQUAL);break;case qc:i.depthFunc(i.EQUAL);break;case Xc:i.depthFunc(i.GEQUAL);break;case $c:i.depthFunc(i.GREATER);break;case Yc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Q}},setLocked:function(Q){k=Q},setClear:function(Q){ot!==Q&&(nt&&(Q=1-Q),i.clearDepth(Q),ot=Q)},reset:function(){k=!1,ht=null,Mt=null,ot=null,nt=!1}}}function s(){let k=!1,nt=null,ht=null,Mt=null,ot=null,Q=null,Pt=null,Zt=null,_e=null;return{setTest:function(fe){k||(fe?Z(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(fe){nt!==fe&&!k&&(i.stencilMask(fe),nt=fe)},setFunc:function(fe,un,Pi){(ht!==fe||Mt!==un||ot!==Pi)&&(i.stencilFunc(fe,un,Pi),ht=fe,Mt=un,ot=Pi)},setOp:function(fe,un,Pi){(Q!==fe||Pt!==un||Zt!==Pi)&&(i.stencilOp(fe,un,Pi),Q=fe,Pt=un,Zt=Pi)},setLocked:function(fe){k=fe},setClear:function(fe){_e!==fe&&(i.clearStencil(fe),_e=fe)},reset:function(){k=!1,nt=null,ht=null,Mt=null,ot=null,Q=null,Pt=null,Zt=null,_e=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],x=null,g=!1,m=null,p=null,y=null,_=null,v=null,b=null,w=null,E=new ee(0,0,0),P=0,M=!1,S=null,C=null,R=null,L=null,N=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,J=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=J>=2);let j=null,rt={},ft=i.getParameter(i.SCISSOR_BOX),Dt=i.getParameter(i.VIEWPORT),Gt=new He().fromArray(ft),zt=new He().fromArray(Dt);function gt(k,nt,ht,Mt){let ot=new Uint8Array(4),Q=i.createTexture();i.bindTexture(k,Q),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<ht;Pt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,ot):i.texImage2D(nt+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ot);return Q}let q={};q[i.TEXTURE_2D]=gt(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(gr),kt(!1),vt(Lf),Z(i.CULL_FACE),jt(ls);function Z(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function dt(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Nt(k,nt){return h[k]!==nt?(i.bindFramebuffer(k,nt),h[k]=nt,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=nt),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function At(k,nt){let ht=d,Mt=!1;if(k){ht=f.get(nt),ht===void 0&&(ht=[],f.set(nt,ht));let ot=k.textures;if(ht.length!==ot.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Pt=ot.length;Q<Pt;Q++)ht[Q]=i.COLOR_ATTACHMENT0+Q;ht.length=ot.length,Mt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(ht)}function Wt(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let ce={[Us]:i.FUNC_ADD,[Lm]:i.FUNC_SUBTRACT,[Dm]:i.FUNC_REVERSE_SUBTRACT};ce[km]=i.MIN,ce[Um]=i.MAX;let D={[Nm]:i.ZERO,[Fm]:i.ONE,[Bm]:i.SRC_COLOR,[vc]:i.SRC_ALPHA,[Wm]:i.SRC_ALPHA_SATURATE,[Vm]:i.DST_COLOR,[zm]:i.DST_ALPHA,[Om]:i.ONE_MINUS_SRC_COLOR,[_c]:i.ONE_MINUS_SRC_ALPHA,[Gm]:i.ONE_MINUS_DST_COLOR,[Hm]:i.ONE_MINUS_DST_ALPHA,[qm]:i.CONSTANT_COLOR,[Xm]:i.ONE_MINUS_CONSTANT_COLOR,[$m]:i.CONSTANT_ALPHA,[Ym]:i.ONE_MINUS_CONSTANT_ALPHA};function jt(k,nt,ht,Mt,ot,Q,Pt,Zt,_e,fe){if(k===ls){g===!0&&(dt(i.BLEND),g=!1);return}if(g===!1&&(Z(i.BLEND),g=!0),k!==Im){if(k!==m||fe!==M){if((p!==Us||v!==Us)&&(i.blendEquation(i.FUNC_ADD),p=Us,v=Us),fe)switch(k){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFunc(i.ONE,i.ONE);break;case kf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}y=null,_=null,b=null,w=null,E.set(0,0,0),P=0,m=k,M=fe}return}ot=ot||nt,Q=Q||ht,Pt=Pt||Mt,(nt!==p||ot!==v)&&(i.blendEquationSeparate(ce[nt],ce[ot]),p=nt,v=ot),(ht!==y||Mt!==_||Q!==b||Pt!==w)&&(i.blendFuncSeparate(D[ht],D[Mt],D[Q],D[Pt]),y=ht,_=Mt,b=Q,w=Pt),(Zt.equals(E)===!1||_e!==P)&&(i.blendColor(Zt.r,Zt.g,Zt.b,_e),E.copy(Zt),P=_e),m=k,M=!1}function Ut(k,nt){k.side===pe?dt(i.CULL_FACE):Z(i.CULL_FACE);let ht=k.side===Ai;nt&&(ht=!ht),kt(ht),k.blending===mr&&k.transparent===!1?jt(ls):jt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Mt=k.stencilWrite;a.setTest(Mt),Mt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),lt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function kt(k){S!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),S=k)}function vt(k){k!==Rm?(Z(i.CULL_FACE),k!==C&&(k===Lf?i.cullFace(i.BACK):k===Cm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),C=k}function It(k){k!==R&&(O&&i.lineWidth(k),R=k)}function lt(k,nt,ht){k?(Z(i.POLYGON_OFFSET_FILL),(L!==nt||N!==ht)&&(i.polygonOffset(nt,ht),L=nt,N=ht)):dt(i.POLYGON_OFFSET_FILL)}function Bt(k){k?Z(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function Ee(k){k===void 0&&(k=i.TEXTURE0+G-1),j!==k&&(i.activeTexture(k),j=k)}function ue(k,nt,ht){ht===void 0&&(j===null?ht=i.TEXTURE0+G-1:ht=j);let Mt=rt[ht];Mt===void 0&&(Mt={type:void 0,texture:void 0},rt[ht]=Mt),(Mt.type!==k||Mt.texture!==nt)&&(j!==ht&&(i.activeTexture(ht),j=ht),i.bindTexture(k,nt||q[k]),Mt.type=k,Mt.texture=nt)}function I(){let k=rt[j];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function z(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(k){Gt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Gt.copy(k))}function wt(k){zt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),zt.copy(k))}function xt(k,nt){let ht=c.get(nt);ht===void 0&&(ht=new WeakMap,c.set(nt,ht));let Mt=ht.get(k);Mt===void 0&&(Mt=i.getUniformBlockIndex(nt,k.name),ht.set(k,Mt))}function at(k,nt){let Mt=c.get(nt).get(k);l.get(nt)!==Mt&&(i.uniformBlockBinding(nt,Mt,k.__bindingPointIndex),l.set(nt,Mt))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},j=null,rt={},h={},f=new WeakMap,d=[],x=null,g=!1,m=null,p=null,y=null,_=null,v=null,b=null,w=null,E=new ee(0,0,0),P=0,M=!1,S=null,C=null,R=null,L=null,N=null,Gt.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:dt,bindFramebuffer:Nt,drawBuffers:At,useProgram:Wt,setBlending:jt,setMaterial:Ut,setFlipSided:kt,setCullFace:vt,setLineWidth:It,setPolygonOffset:lt,setScissorTest:Bt,activeTexture:Ee,bindTexture:ue,unbindTexture:I,compressedTexImage2D:T,compressedTexImage3D:z,texImage2D:bt,texImage3D:K,updateUBOMapping:xt,uniformBlockBinding:at,texStorage2D:st,texStorage3D:mt,texSubImage2D:$,texSubImage3D:et,compressedTexSubImage2D:Y,compressedTexSubImage3D:St,scissor:tt,viewport:wt,reset:Et}}function Yb(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,T){return d?new OffscreenCanvas(I,T):vo("canvas")}function g(I,T,z){let $=1,et=ue(I);if((et.width>z||et.height>z)&&($=z/Math.max(et.width,et.height)),$<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Y=Math.floor($*et.width),St=Math.floor($*et.height);h===void 0&&(h=x(Y,St));let st=T?x(Y,St):h;return st.width=Y,st.height=St,st.getContext("2d").drawImage(I,0,0,Y,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Y+"x"+St+")."),st}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,T,z,$,et=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Y=T;if(T===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8)),T===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),T===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8)),T===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),T===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),T===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),T===i.RGB&&(z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),T===i.RGBA){let St=et?Sa:de.getTransfer($);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=St===be?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(I,T){let z;return I?T===null||T===Ws||T===Ro?z=i.DEPTH24_STENCIL8:T===_n?z=i.DEPTH32F_STENCIL8:T===Eo&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ws||T===Ro?z=i.DEPTH_COMPONENT24:T===_n?z=i.DEPTH_COMPONENT32F:T===Eo&&(z=i.DEPTH_COMPONENT16),z}function b(I,T){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==Fi&&I.minFilter!==Ei?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function w(I){let T=I.target;T.removeEventListener("dispose",w),P(T),T.isVideoTexture&&u.delete(T)}function E(I){let T=I.target;T.removeEventListener("dispose",E),S(T)}function P(I){let T=n.get(I);if(T.__webglInit===void 0)return;let z=I.source,$=f.get(z);if($){let et=$[T.__cacheKey];et.usedTimes--,et.usedTimes===0&&M(I),Object.keys($).length===0&&f.delete(z)}n.remove(I)}function M(I){let T=n.get(I);i.deleteTexture(T.__webglTexture);let z=I.source,$=f.get(z);delete $[T.__cacheKey],o.memory.textures--}function S(I){let T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(T.__webglFramebuffer[$]))for(let et=0;et<T.__webglFramebuffer[$].length;et++)i.deleteFramebuffer(T.__webglFramebuffer[$][et]);else i.deleteFramebuffer(T.__webglFramebuffer[$]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[$])}else{if(Array.isArray(T.__webglFramebuffer))for(let $=0;$<T.__webglFramebuffer.length;$++)i.deleteFramebuffer(T.__webglFramebuffer[$]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let $=0;$<T.__webglColorRenderbuffer.length;$++)T.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[$]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let z=I.textures;for(let $=0,et=z.length;$<et;$++){let Y=n.get(z[$]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(z[$])}n.remove(I)}let C=0;function R(){C=0}function L(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function N(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function G(I,T){let z=n.get(I);if(I.isVideoTexture&&Bt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let $=I.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(z,I,T);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+T)}function O(I,T){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){q(z,I,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+T)}function J(I,T){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){q(z,I,T);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+T)}function V(I,T){let z=n.get(I);if(I.version>0&&z.__version!==I.version){Z(z,I,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+T)}let j={[Ns]:i.REPEAT,[ks]:i.CLAMP_TO_EDGE,[bc]:i.MIRRORED_REPEAT},rt={[Fi]:i.NEAREST,[sg]:i.NEAREST_MIPMAP_NEAREST,[Oa]:i.NEAREST_MIPMAP_LINEAR,[Ei]:i.LINEAR,[jc]:i.LINEAR_MIPMAP_NEAREST,[Gs]:i.LINEAR_MIPMAP_LINEAR},ft={[lg]:i.NEVER,[pg]:i.ALWAYS,[cg]:i.LESS,[qf]:i.LEQUAL,[hg]:i.EQUAL,[dg]:i.GEQUAL,[ug]:i.GREATER,[fg]:i.NOTEQUAL};function Dt(I,T){if(T.type===_n&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ei||T.magFilter===jc||T.magFilter===Oa||T.magFilter===Gs||T.minFilter===Ei||T.minFilter===jc||T.minFilter===Oa||T.minFilter===Gs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,j[T.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,j[T.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,j[T.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,rt[T.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,rt[T.minFilter]),T.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ft[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Fi||T.minFilter!==Oa&&T.minFilter!==Gs||T.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Gt(I,T){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",w));let $=T.source,et=f.get($);et===void 0&&(et={},f.set($,et));let Y=N(T);if(Y!==I.__cacheKey){et[Y]===void 0&&(et[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),et[Y].usedTimes++;let St=et[I.__cacheKey];St!==void 0&&(et[I.__cacheKey].usedTimes--,St.usedTimes===0&&M(T)),I.__cacheKey=Y,I.__webglTexture=et[Y].texture}return z}function zt(I,T,z){return Math.floor(Math.floor(I/z)/T)}function gt(I,T,z,$){let Y=I.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,z,$,T.data);else{Y.sort((K,tt)=>K.start-tt.start);let St=0;for(let K=1;K<Y.length;K++){let tt=Y[St],wt=Y[K],xt=tt.start+tt.count,at=zt(wt.start,T.width,4),Et=zt(tt.start,T.width,4);wt.start<=xt+1&&at===Et&&zt(wt.start+wt.count-1,T.width,4)===at?tt.count=Math.max(tt.count,wt.start+wt.count-tt.start):(++St,Y[St]=wt)}Y.length=St+1;let st=i.getParameter(i.UNPACK_ROW_LENGTH),mt=i.getParameter(i.UNPACK_SKIP_PIXELS),bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let K=0,tt=Y.length;K<tt;K++){let wt=Y[K],xt=Math.floor(wt.start/4),at=Math.ceil(wt.count/4),Et=xt%T.width,k=Math.floor(xt/T.width),nt=at,ht=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Et),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,Et,k,nt,ht,z,$,T.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,st),i.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function q(I,T,z){let $=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&($=i.TEXTURE_3D);let et=Gt(I,T),Y=T.source;e.bindTexture($,I.__webglTexture,i.TEXTURE0+z);let St=n.get(Y);if(Y.version!==St.__version||et===!0){e.activeTexture(i.TEXTURE0+z);let st=de.getPrimaries(de.workingColorSpace),mt=T.colorSpace===bn?null:de.getPrimaries(T.colorSpace),bt=T.colorSpace===bn||st===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let K=g(T.image,!1,s.maxTextureSize);K=Ee(T,K);let tt=r.convert(T.format,T.colorSpace),wt=r.convert(T.type),xt=_(T.internalFormat,tt,wt,T.colorSpace,T.isVideoTexture);Dt($,T);let at,Et=T.mipmaps,k=T.isVideoTexture!==!0,nt=St.__version===void 0||et===!0,ht=Y.dataReady,Mt=b(T,K);if(T.isDepthTexture)xt=v(T.format===Co,T.type),nt&&(k?e.texStorage2D(i.TEXTURE_2D,1,xt,K.width,K.height):e.texImage2D(i.TEXTURE_2D,0,xt,K.width,K.height,0,tt,wt,null));else if(T.isDataTexture)if(Et.length>0){k&&nt&&e.texStorage2D(i.TEXTURE_2D,Mt,xt,Et[0].width,Et[0].height);for(let ot=0,Q=Et.length;ot<Q;ot++)at=Et[ot],k?ht&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,at.width,at.height,tt,wt,at.data):e.texImage2D(i.TEXTURE_2D,ot,xt,at.width,at.height,0,tt,wt,at.data);T.generateMipmaps=!1}else k?(nt&&e.texStorage2D(i.TEXTURE_2D,Mt,xt,K.width,K.height),ht&&gt(T,K,tt,wt)):e.texImage2D(i.TEXTURE_2D,0,xt,K.width,K.height,0,tt,wt,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){k&&nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,xt,Et[0].width,Et[0].height,K.depth);for(let ot=0,Q=Et.length;ot<Q;ot++)if(at=Et[ot],T.format!==sn)if(tt!==null)if(k){if(ht)if(T.layerUpdates.size>0){let Pt=Jf(at.width,at.height,T.format,T.type);for(let Zt of T.layerUpdates){let _e=at.data.subarray(Zt*Pt/at.data.BYTES_PER_ELEMENT,(Zt+1)*Pt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Zt,at.width,at.height,1,tt,_e)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,at.width,at.height,K.depth,tt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,xt,at.width,at.height,K.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,at.width,at.height,K.depth,tt,wt,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,xt,at.width,at.height,K.depth,0,tt,wt,at.data)}else{k&&nt&&e.texStorage2D(i.TEXTURE_2D,Mt,xt,Et[0].width,Et[0].height);for(let ot=0,Q=Et.length;ot<Q;ot++)at=Et[ot],T.format!==sn?tt!==null?k?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,at.width,at.height,tt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,xt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ht&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,at.width,at.height,tt,wt,at.data):e.texImage2D(i.TEXTURE_2D,ot,xt,at.width,at.height,0,tt,wt,at.data)}else if(T.isDataArrayTexture)if(k){if(nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,xt,K.width,K.height,K.depth),ht)if(T.layerUpdates.size>0){let ot=Jf(K.width,K.height,T.format,T.type);for(let Q of T.layerUpdates){let Pt=K.data.subarray(Q*ot/K.data.BYTES_PER_ELEMENT,(Q+1)*ot/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,K.width,K.height,1,tt,wt,Pt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,tt,wt,K.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,K.width,K.height,K.depth,0,tt,wt,K.data);else if(T.isData3DTexture)k?(nt&&e.texStorage3D(i.TEXTURE_3D,Mt,xt,K.width,K.height,K.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,tt,wt,K.data)):e.texImage3D(i.TEXTURE_3D,0,xt,K.width,K.height,K.depth,0,tt,wt,K.data);else if(T.isFramebufferTexture){if(nt)if(k)e.texStorage2D(i.TEXTURE_2D,Mt,xt,K.width,K.height);else{let ot=K.width,Q=K.height;for(let Pt=0;Pt<Mt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,xt,ot,Q,0,tt,wt,null),ot>>=1,Q>>=1}}else if(Et.length>0){if(k&&nt){let ot=ue(Et[0]);e.texStorage2D(i.TEXTURE_2D,Mt,xt,ot.width,ot.height)}for(let ot=0,Q=Et.length;ot<Q;ot++)at=Et[ot],k?ht&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,tt,wt,at):e.texImage2D(i.TEXTURE_2D,ot,xt,tt,wt,at);T.generateMipmaps=!1}else if(k){if(nt){let ot=ue(K);e.texStorage2D(i.TEXTURE_2D,Mt,xt,ot.width,ot.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,tt,wt,K)}else e.texImage2D(i.TEXTURE_2D,0,xt,tt,wt,K);m(T)&&p($),St.__version=Y.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Z(I,T,z){if(T.image.length!==6)return;let $=Gt(I,T),et=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+z);let Y=n.get(et);if(et.version!==Y.__version||$===!0){e.activeTexture(i.TEXTURE0+z);let St=de.getPrimaries(de.workingColorSpace),st=T.colorSpace===bn?null:de.getPrimaries(T.colorSpace),mt=T.colorSpace===bn||St===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let bt=T.isCompressedTexture||T.image[0].isCompressedTexture,K=T.image[0]&&T.image[0].isDataTexture,tt=[];for(let Q=0;Q<6;Q++)!bt&&!K?tt[Q]=g(T.image[Q],!0,s.maxCubemapSize):tt[Q]=K?T.image[Q].image:T.image[Q],tt[Q]=Ee(T,tt[Q]);let wt=tt[0],xt=r.convert(T.format,T.colorSpace),at=r.convert(T.type),Et=_(T.internalFormat,xt,at,T.colorSpace),k=T.isVideoTexture!==!0,nt=Y.__version===void 0||$===!0,ht=et.dataReady,Mt=b(T,wt);Dt(i.TEXTURE_CUBE_MAP,T);let ot;if(bt){k&&nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Et,wt.width,wt.height);for(let Q=0;Q<6;Q++){ot=tt[Q].mipmaps;for(let Pt=0;Pt<ot.length;Pt++){let Zt=ot[Pt];T.format!==sn?xt!==null?k?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,0,0,Zt.width,Zt.height,xt,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,Et,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,0,0,Zt.width,Zt.height,xt,at,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt,Et,Zt.width,Zt.height,0,xt,at,Zt.data)}}}else{if(ot=T.mipmaps,k&&nt){ot.length>0&&Mt++;let Q=ue(tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,Et,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(K){k?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,tt[Q].width,tt[Q].height,xt,at,tt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Et,tt[Q].width,tt[Q].height,0,xt,at,tt[Q].data);for(let Pt=0;Pt<ot.length;Pt++){let _e=ot[Pt].image[Q].image;k?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,0,0,_e.width,_e.height,xt,at,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,Et,_e.width,_e.height,0,xt,at,_e.data)}}else{k?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xt,at,tt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Et,xt,at,tt[Q]);for(let Pt=0;Pt<ot.length;Pt++){let Zt=ot[Pt];k?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,0,0,xt,at,Zt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Pt+1,Et,xt,at,Zt.image[Q])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),Y.__version=et.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function dt(I,T,z,$,et,Y){let St=r.convert(z.format,z.colorSpace),st=r.convert(z.type),mt=_(z.internalFormat,St,st,z.colorSpace),bt=n.get(T),K=n.get(z);if(K.__renderTarget=T,!bt.__hasExternalTextures){let tt=Math.max(1,T.width>>Y),wt=Math.max(1,T.height>>Y);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,Y,mt,tt,wt,T.depth,0,St,st,null):e.texImage2D(et,Y,mt,tt,wt,0,St,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),lt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,et,K.__webglTexture,0,It(T)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,et,K.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(I,T,z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),T.depthBuffer){let $=T.depthTexture,et=$&&$.isDepthTexture?$.type:null,Y=v(T.stencilBuffer,et),St=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=It(T);lt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,Y,T.width,T.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,Y,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Y,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,I)}else{let $=T.textures;for(let et=0;et<$.length;et++){let Y=$[et],St=r.convert(Y.format,Y.colorSpace),st=r.convert(Y.type),mt=_(Y.internalFormat,St,st,Y.colorSpace),bt=It(T);z&&lt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,mt,T.width,T.height):lt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,mt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(T.depthTexture);$.__renderTarget=T,(!$.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),G(T.depthTexture,0);let et=$.__webglTexture,Y=It(T);if(T.depthTexture.format===yo)lt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(T.depthTexture.format===Co)lt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Wt(I){let T=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let $=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),$){let et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,$.removeEventListener("dispose",et)};$.addEventListener("dispose",et),T.__depthDisposeCallback=et}T.__boundDepthTexture=$}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let $=I.texture.mipmaps;$&&$.length>0?At(T.__webglFramebuffer[0],I):At(T.__webglFramebuffer,I)}else if(z){T.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[$]),T.__webglDepthbuffer[$]===void 0)T.__webglDepthbuffer[$]=i.createRenderbuffer(),Nt(T.__webglDepthbuffer[$],I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Y)}}else{let $=I.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Nt(T.__webglDepthbuffer,I,!1);else{let et=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(I,T,z){let $=n.get(I);T!==void 0&&dt($.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Wt(I)}function D(I){let T=I.texture,z=n.get(I),$=n.get(T);I.addEventListener("dispose",E);let et=I.textures,Y=I.isWebGLCubeRenderTarget===!0,St=et.length>1;if(St||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=T.version,o.memory.textures++),Y){z.__webglFramebuffer=[];for(let st=0;st<6;st++)if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer[st]=[];for(let mt=0;mt<T.mipmaps.length;mt++)z.__webglFramebuffer[st][mt]=i.createFramebuffer()}else z.__webglFramebuffer[st]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){z.__webglFramebuffer=[];for(let st=0;st<T.mipmaps.length;st++)z.__webglFramebuffer[st]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(St)for(let st=0,mt=et.length;st<mt;st++){let bt=n.get(et[st]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&lt(I)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let st=0;st<et.length;st++){let mt=et[st];z.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[st]);let bt=r.convert(mt.format,mt.colorSpace),K=r.convert(mt.type),tt=_(mt.internalFormat,bt,K,mt.colorSpace,I.isXRRenderTarget===!0),wt=It(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,tt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,z.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt(z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Dt(i.TEXTURE_CUBE_MAP,T);for(let st=0;st<6;st++)if(T.mipmaps&&T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)dt(z.__webglFramebuffer[st][mt],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,mt);else dt(z.__webglFramebuffer[st],I,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);m(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let st=0,mt=et.length;st<mt;st++){let bt=et[st],K=n.get(bt),tt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(tt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,K.__webglTexture),Dt(tt,bt),dt(z.__webglFramebuffer,I,bt,i.COLOR_ATTACHMENT0+st,tt,0),m(bt)&&p(tt)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(st=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,$.__webglTexture),Dt(st,T),T.mipmaps&&T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)dt(z.__webglFramebuffer[mt],I,T,i.COLOR_ATTACHMENT0,st,mt);else dt(z.__webglFramebuffer,I,T,i.COLOR_ATTACHMENT0,st,0);m(T)&&p(st),e.unbindTexture()}I.depthBuffer&&Wt(I)}function jt(I){let T=I.textures;for(let z=0,$=T.length;z<$;z++){let et=T[z];if(m(et)){let Y=y(I),St=n.get(et).__webglTexture;e.bindTexture(Y,St),p(Y),e.unbindTexture()}}}let Ut=[],kt=[];function vt(I){if(I.samples>0){if(lt(I)===!1){let T=I.textures,z=I.width,$=I.height,et=i.COLOR_BUFFER_BIT,Y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(I),st=T.length>1;if(st)for(let bt=0;bt<T.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer);let mt=I.texture.mipmaps;mt&&mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let bt=0;bt<T.length;bt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let K=n.get(T[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,K,0)}i.blitFramebuffer(0,0,z,$,0,0,z,$,et,i.NEAREST),l===!0&&(Ut.length=0,kt.length=0,Ut.push(i.COLOR_ATTACHMENT0+bt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ut.push(Y),kt.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,kt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let bt=0;bt<T.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,St.__webglColorRenderbuffer[bt]);let K=n.get(T[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,K,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let T=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function It(I){return Math.min(s.maxSamples,I.samples)}function lt(I){let T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Bt(I){let T=o.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function Ee(I,T){let z=I.colorSpace,$=I.format,et=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==xr&&z!==bn&&(de.getTransfer(z)===be?($!==sn||et!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),T}function ue(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=R,this.setTexture2D=G,this.setTexture2DArray=O,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=ce,this.setupRenderTarget=D,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=lt}function Kb(i,t){function e(n,s=bn){let r,o=de.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===th)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Of)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ff)return i.BYTE;if(n===Bf)return i.SHORT;if(n===Eo)return i.UNSIGNED_SHORT;if(n===Qc)return i.INT;if(n===Ws)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===Ao)return i.HALF_FLOAT;if(n===Hf)return i.ALPHA;if(n===Vf)return i.RGB;if(n===sn)return i.RGBA;if(n===yo)return i.DEPTH_COMPONENT;if(n===Co)return i.DEPTH_STENCIL;if(n===ih)return i.RED;if(n===nh)return i.RED_INTEGER;if(n===Gf)return i.RG;if(n===sh)return i.RG_INTEGER;if(n===rh)return i.RGBA_INTEGER;if(n===za||n===Ha||n===Va||n===Ga)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oh||n===ah||n===lh||n===ch)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ch)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hh||n===uh||n===fh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hh||n===uh)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dh||n===ph||n===mh||n===gh||n===xh||n===yh||n===vh||n===_h||n===bh||n===Mh||n===Sh||n===wh||n===Th||n===Eh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ph)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_h)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Th)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Eh)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ah||n===Rh||n===Ch)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ah)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ph||n===Ih||n===Lh||n===Dh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ph)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ro?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jb=`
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

}`,hd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new La(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xn({vertexShader:Zb,fragmentShader:Jb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends as{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,x=null,g=typeof XRWebGLBinding<"u",m=new hd,p={},y=e.getContextAttributes(),_=null,v=null,b=[],w=[],E=new oe,P=null,M=new ci;M.viewport=new He;let S=new ci;S.viewport=new He;let C=[M,S],R=new Hc,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Z=b[q];return Z===void 0&&(Z=new Mo,b[q]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(q){let Z=b[q];return Z===void 0&&(Z=new Mo,b[q]=Z),Z.getGripSpace()},this.getHand=function(q){let Z=b[q];return Z===void 0&&(Z=new Mo,b[q]=Z),Z.getHandSpace()};function G(q){let Z=w.indexOf(q.inputSource);if(Z===-1)return;let dt=b[Z];dt!==void 0&&(dt.update(q.inputSource,q.frame,c||o),dt.dispatchEvent({type:q.type,data:q.inputSource}))}function O(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",J);for(let q=0;q<b.length;q++){let Z=w[q];Z!==null&&(w[q]=null,b[q].disconnect(Z))}L=null,N=null,m.reset();for(let q in p)delete p[q];t.setRenderTarget(_),d=null,f=null,h=null,s=null,v=null,gt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",O),s.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Nt=null,At=null;y.depth&&(At=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=y.stencil?Co:yo,Nt=y.stencil?Ro:Ws);let Wt={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Un(f.textureWidth,f.textureHeight,{format:sn,type:vn,depthTexture:new Ia(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let dt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Un(d.framebufferWidth,d.framebufferHeight,{format:sn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),gt.setContext(s),gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function J(q){for(let Z=0;Z<q.removed.length;Z++){let dt=q.removed[Z],Nt=w.indexOf(dt);Nt>=0&&(w[Nt]=null,b[Nt].disconnect(dt))}for(let Z=0;Z<q.added.length;Z++){let dt=q.added[Z],Nt=w.indexOf(dt);if(Nt===-1){for(let Wt=0;Wt<b.length;Wt++)if(Wt>=w.length){w.push(dt),Nt=Wt;break}else if(w[Wt]===null){w[Wt]=dt,Nt=Wt;break}if(Nt===-1)break}let At=b[Nt];At&&At.connect(dt)}}let V=new U,j=new U;function rt(q,Z,dt){V.setFromMatrixPosition(Z.matrixWorld),j.setFromMatrixPosition(dt.matrixWorld);let Nt=V.distanceTo(j),At=Z.projectionMatrix.elements,Wt=dt.projectionMatrix.elements,ce=At[14]/(At[10]-1),D=At[14]/(At[10]+1),jt=(At[9]+1)/At[5],Ut=(At[9]-1)/At[5],kt=(At[8]-1)/At[0],vt=(Wt[8]+1)/Wt[0],It=ce*kt,lt=ce*vt,Bt=Nt/(-kt+vt),Ee=Bt*-kt;if(Z.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Ee),q.translateZ(Bt),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),At[10]===-1)q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let ue=ce+Bt,I=D+Bt,T=It-Ee,z=lt+(Nt-Ee),$=jt*D/I*ue,et=Ut*D/I*ue;q.projectionMatrix.makePerspective(T,z,$,et,ue,I),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function ft(q,Z){Z===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Z.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let Z=q.near,dt=q.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),R.near=S.near=M.near=Z,R.far=S.far=M.far=dt,(L!==R.near||N!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),L=R.near,N=R.far),R.layers.mask=q.layers.mask|6,M.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;let Nt=q.parent,At=R.cameras;ft(R,Nt);for(let Wt=0;Wt<At.length;Wt++)ft(At[Wt],Nt);At.length===2?rt(R,M,S):R.projectionMatrix.copy(M.projectionMatrix),Dt(q,R,Nt)};function Dt(q,Z,dt){dt===null?q.matrix.copy(Z.matrixWorld):(q.matrix.copy(dt.matrixWorld),q.matrix.invert(),q.matrix.multiply(Z.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Z.projectionMatrix),q.projectionMatrixInverse.copy(Z.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Sc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(q){return p[q]};let Gt=null;function zt(q,Z){if(u=Z.getViewerPose(c||o),x=Z,u!==null){let dt=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Nt=!1;dt.length!==R.cameras.length&&(R.cameras.length=0,Nt=!0);for(let D=0;D<dt.length;D++){let jt=dt[D],Ut=null;if(d!==null)Ut=d.getViewport(jt);else{let vt=h.getViewSubImage(f,jt);Ut=vt.viewport,D===0&&(t.setRenderTargetTextures(v,vt.colorTexture,vt.depthStencilTexture),t.setRenderTarget(v))}let kt=C[D];kt===void 0&&(kt=new ci,kt.layers.enable(D),kt.viewport=new He,C[D]=kt),kt.matrix.fromArray(jt.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(jt.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),D===0&&(R.matrix.copy(kt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Nt===!0&&R.cameras.push(kt)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let D=h.getDepthInformation(dt[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(At&&At.includes("camera-access")&&g){t.state.unbindTexture(),h=n.getBinding();for(let D=0;D<dt.length;D++){let jt=dt[D].camera;if(jt){let Ut=p[jt];Ut||(Ut=new La,p[jt]=Ut);let kt=h.getCameraImage(jt);Ut.sourceTexture=kt}}}}for(let dt=0;dt<b.length;dt++){let Nt=w[dt],At=b[dt];Nt!==null&&At!==void 0&&At.update(Nt,Z,c||o)}Gt&&Gt(q,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),x=null}let gt=new Gg;gt.setAnimationLoop(zt),this.setAnimationLoop=function(q){Gt=q},this.dispose=function(){}}},Cr=new $i,jb=new ge;function Qb(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Yf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ai&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ai&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,Cr.copy(v),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),m.envMapRotation.value.setFromMatrix4(jb.makeRotationFromEuler(Cr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ai&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tM(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function c(y,_){let v=s[y.id];v===void 0&&(x(y),v=u(y),s[y.id]=v,y.addEventListener("dispose",m));let b=_.program;n.updateUBOMapping(y,b);let w=t.render.frame;r[y.id]!==w&&(f(y),r[y.id]=w)}function u(y){let _=h();y.__bindingPointIndex=_;let v=i.createBuffer(),b=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],v=y.uniforms,b=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,E=v.length;w<E;w++){let P=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,S=P.length;M<S;M++){let C=P[M];if(d(C,w,M,b)===!0){let R=C.__offset,L=Array.isArray(C.value)?C.value:[C.value],N=0;for(let G=0;G<L.length;G++){let O=L[G],J=g(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,R+N,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,N),N+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,_,v,b){let w=y.value,E=_+"_"+v;if(b[E]===void 0)return typeof w=="number"||typeof w=="boolean"?b[E]=w:b[E]=w.clone(),!0;{let P=b[E];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return b[E]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function x(y){let _=y.uniforms,v=0,b=16;for(let E=0,P=_.length;E<P;E++){let M=Array.isArray(_[E])?_[E]:[_[E]];for(let S=0,C=M.length;S<C;S++){let R=M[S],L=Array.isArray(R.value)?R.value:[R.value];for(let N=0,G=L.length;N<G;N++){let O=L[N],J=g(O),V=v%b,j=V%J.boundary,rt=V+j;v+=j,rt!==0&&b-rt<J.storage&&(v+=b-rt),R.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=J.storage}}}let w=v%b;return w>0&&(v+=b-w),y.__size=v,y.__cache={},this}function g(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Bh=class{constructor(t={}){let{canvas:e=mg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=ze;let w=0,E=0,P=null,M=-1,S=null,C=new He,R=new He,L=null,N=new ee(0),G=0,O=e.width,J=e.height,V=1,j=null,rt=null,ft=new He(0,0,O,J),Dt=new He(0,0,O,J),Gt=!1,zt=new Os,gt=!1,q=!1,Z=new ge,dt=new U,Nt=new He,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function ce(){return P===null?V:1}let D=n;function jt(A,B){return e.getContext(A,B)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",ot,!1),D===null){let B="webgl2";if(D=jt(B,A),D===null)throw jt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ut,kt,vt,It,lt,Bt,Ee,ue,I,T,z,$,et,Y,St,st,mt,bt,K,tt,wt,xt,at,Et;function k(){Ut=new y_(D),Ut.init(),xt=new Kb(D,Ut),kt=new u_(D,Ut,t,xt),vt=new $b(D,Ut),kt.reversedDepthBuffer&&f&&vt.buffers.depth.setReversed(!0),It=new b_(D),lt=new kb,Bt=new Yb(D,Ut,vt,lt,kt,xt,It),Ee=new d_(v),ue=new x_(v),I=new Ax(D),at=new c_(D,I),T=new v_(D,I,It,at),z=new S_(D,T,I,It),K=new M_(D,kt,Bt),st=new f_(lt),$=new Db(v,Ee,ue,Ut,kt,at,st),et=new Qb(v,lt),Y=new Nb,St=new Vb(Ut),bt=new l_(v,Ee,ue,vt,z,d,l),mt=new qb(v,z,kt),Et=new tM(D,It,kt,vt),tt=new h_(D,Ut,It),wt=new __(D,Ut,It),It.programs=$.programs,v.capabilities=kt,v.extensions=Ut,v.properties=lt,v.renderLists=Y,v.shadowMap=mt,v.state=vt,v.info=It}k();let nt=new ud(v,D);this.xr=nt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let A=Ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(A){A!==void 0&&(V=A,this.setSize(O,J,!1))},this.getSize=function(A){return A.set(O,J)},this.setSize=function(A,B,W=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=A,J=B,e.width=Math.floor(A*V),e.height=Math.floor(B*V),W===!0&&(e.style.width=A+"px",e.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(O*V,J*V).floor()},this.setDrawingBufferSize=function(A,B,W){O=A,J=B,V=W,e.width=Math.floor(A*W),e.height=Math.floor(B*W),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(ft)},this.setViewport=function(A,B,W,X){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,B,W,X),vt.viewport(C.copy(ft).multiplyScalar(V).round())},this.getScissor=function(A){return A.copy(Dt)},this.setScissor=function(A,B,W,X){A.isVector4?Dt.set(A.x,A.y,A.z,A.w):Dt.set(A,B,W,X),vt.scissor(R.copy(Dt).multiplyScalar(V).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(A){vt.setScissorTest(Gt=A)},this.setOpaqueSort=function(A){j=A},this.setTransparentSort=function(A){rt=A},this.getClearColor=function(A){return A.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,W=!0){let X=0;if(A){let H=!1;if(P!==null){let ct=P.texture.format;H=ct===rh||ct===sh||ct===nh}if(H){let ct=P.texture.type,yt=ct===vn||ct===Ws||ct===Eo||ct===Ro||ct===th||ct===eh,Lt=bt.getClearColor(),Rt=bt.getClearAlpha(),qt=Lt.r,Yt=Lt.g,Ot=Lt.b;yt?(x[0]=qt,x[1]=Yt,x[2]=Ot,x[3]=Rt,D.clearBufferuiv(D.COLOR,0,x)):(g[0]=qt,g[1]=Yt,g[2]=Ot,g[3]=Rt,D.clearBufferiv(D.COLOR,0,g))}else X|=D.COLOR_BUFFER_BIT}B&&(X|=D.DEPTH_BUFFER_BIT),W&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),bt.dispose(),Y.dispose(),St.dispose(),lt.dispose(),Ee.dispose(),ue.dispose(),z.dispose(),at.dispose(),Et.dispose(),$.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Pi),nt.removeEventListener("sessionend",$r),sr.stop()};function ht(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=It.autoReset,B=mt.enabled,W=mt.autoUpdate,X=mt.needsUpdate,H=mt.type;k(),It.autoReset=A,mt.enabled=B,mt.autoUpdate=W,mt.needsUpdate=X,mt.type=H}function ot(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Q(A){let B=A.target;B.removeEventListener("dispose",Q),Pt(B)}function Pt(A){Zt(A),lt.remove(A)}function Zt(A){let B=lt.get(A).programs;B!==void 0&&(B.forEach(function(W){$.releaseProgram(W)}),A.isShaderMaterial&&$.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,W,X,H,ct){B===null&&(B=At);let yt=H.isMesh&&H.matrixWorld.determinant()<0,Lt=w1(A,B,W,X,H);vt.setMaterial(X,yt);let Rt=W.index,qt=1;if(X.wireframe===!0){if(Rt=T.getWireframeAttribute(W),Rt===void 0)return;qt=2}let Yt=W.drawRange,Ot=W.attributes.position,re=Yt.start*qt,Se=(Yt.start+Yt.count)*qt;ct!==null&&(re=Math.max(re,ct.start*qt),Se=Math.min(Se,(ct.start+ct.count)*qt)),Rt!==null?(re=Math.max(re,0),Se=Math.min(Se,Rt.count)):Ot!=null&&(re=Math.max(re,0),Se=Math.min(Se,Ot.count));let Ge=Se-re;if(Ge<0||Ge===1/0)return;at.setup(H,X,Lt,W,Rt);let Ce,we=tt;if(Rt!==null&&(Ce=I.get(Rt),we=wt,we.setIndex(Ce)),H.isMesh)X.wireframe===!0?(vt.setLineWidth(X.wireframeLinewidth*ce()),we.setMode(D.LINES)):we.setMode(D.TRIANGLES);else if(H.isLine){let Ht=X.linewidth;Ht===void 0&&(Ht=1),vt.setLineWidth(Ht*ce()),H.isLineSegments?we.setMode(D.LINES):H.isLineLoop?we.setMode(D.LINE_LOOP):we.setMode(D.LINE_STRIP)}else H.isPoints?we.setMode(D.POINTS):H.isSprite&&we.setMode(D.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)_o("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),we.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))we.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ht=H._multiDrawStarts,Ne=H._multiDrawCounts,me=H._multiDrawCount,Hi=Rt?I.get(Rt).bytesPerElement:1,Yr=lt.get(X).currentProgram.getUniforms();for(let Vi=0;Vi<me;Vi++)Yr.setValue(D,"_gl_DrawID",Vi),we.render(Ht[Vi]/Hi,Ne[Vi])}else if(H.isInstancedMesh)we.renderInstances(re,Ge,H.count);else if(W.isInstancedBufferGeometry){let Ht=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ne=Math.min(W.instanceCount,Ht);we.renderInstances(re,Ge,Ne)}else we.render(re,Ge)};function _e(A,B,W){A.transparent===!0&&A.side===pe&&A.forceSinglePass===!1?(A.side=Ai,A.needsUpdate=!0,El(A,B,W),A.side=Ni,A.needsUpdate=!0,El(A,B,W),A.side=pe):El(A,B,W)}this.compile=function(A,B,W=null){W===null&&(W=A),p=St.get(W),p.init(B),_.push(p),W.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),A!==W&&A.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let X=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ct=H.material;if(ct)if(Array.isArray(ct))for(let yt=0;yt<ct.length;yt++){let Lt=ct[yt];_e(Lt,W,H),X.add(Lt)}else _e(ct,W,H),X.add(ct)}),p=_.pop(),X},this.compileAsync=function(A,B,W=null){let X=this.compile(A,B,W);return new Promise(H=>{function ct(){if(X.forEach(function(yt){lt.get(yt).currentProgram.isReady()&&X.delete(yt)}),X.size===0){H(A);return}setTimeout(ct,10)}Ut.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let fe=null;function un(A){fe&&fe(A)}function Pi(){sr.stop()}function $r(){sr.start()}let sr=new Gg;sr.setAnimationLoop(un),typeof self<"u"&&sr.setContext(self),this.setAnimationLoop=function(A){fe=A,nt.setAnimationLoop(A),A===null?sr.stop():sr.start()},nt.addEventListener("sessionstart",Pi),nt.addEventListener("sessionend",$r),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(B),B=nt.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,B,P),p=St.get(A,_.length),p.init(B),_.push(p),Z.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),zt.setFromProjectionMatrix(Z,gn,B.reversedDepth),q=this.localClippingEnabled,gt=st.init(this.clippingPlanes,q),m=Y.get(A,y.length),m.init(),y.push(m),nt.enabled===!0&&nt.isPresenting===!0){let ct=v.xr.getDepthSensingMesh();ct!==null&&ku(ct,B,-1/0,v.sortObjects)}ku(A,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(j,rt),Wt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Wt&&bt.addToRenderList(m,A),this.info.render.frame++,gt===!0&&st.beginShadows();let W=p.state.shadowsArray;mt.render(W,A,B),gt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,H=m.transmissive;if(p.setupLights(),B.isArrayCamera){let ct=B.cameras;if(H.length>0)for(let yt=0,Lt=ct.length;yt<Lt;yt++){let Rt=ct[yt];op(X,H,A,Rt)}Wt&&bt.render(A);for(let yt=0,Lt=ct.length;yt<Lt;yt++){let Rt=ct[yt];rp(m,A,Rt,Rt.viewport)}}else H.length>0&&op(X,H,A,B),Wt&&bt.render(A),rp(m,A,B);P!==null&&E===0&&(Bt.updateMultisampleRenderTarget(P),Bt.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(v,A,B),at.resetDefaultState(),M=-1,S=null,_.pop(),_.length>0?(p=_[_.length-1],gt===!0&&st.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ku(A,B,W,X){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||zt.intersectsSprite(A)){X&&Nt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Z);let yt=z.update(A),Lt=A.material;Lt.visible&&m.push(A,yt,Lt,W,Nt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||zt.intersectsObject(A))){let yt=z.update(A),Lt=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Nt.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Nt.copy(yt.boundingSphere.center)),Nt.applyMatrix4(A.matrixWorld).applyMatrix4(Z)),Array.isArray(Lt)){let Rt=yt.groups;for(let qt=0,Yt=Rt.length;qt<Yt;qt++){let Ot=Rt[qt],re=Lt[Ot.materialIndex];re&&re.visible&&m.push(A,yt,re,W,Nt.z,Ot)}}else Lt.visible&&m.push(A,yt,Lt,W,Nt.z,null)}}let ct=A.children;for(let yt=0,Lt=ct.length;yt<Lt;yt++)ku(ct[yt],B,W,X)}function rp(A,B,W,X){let H=A.opaque,ct=A.transmissive,yt=A.transparent;p.setupLightsView(W),gt===!0&&st.setGlobalState(v.clippingPlanes,W),X&&vt.viewport(C.copy(X)),H.length>0&&Tl(H,B,W),ct.length>0&&Tl(ct,B,W),yt.length>0&&Tl(yt,B,W),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function op(A,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Un(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?Ao:vn,minFilter:Gs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));let ct=p.state.transmissionRenderTarget[X.id],yt=X.viewport||C;ct.setSize(yt.z*v.transmissionResolutionScale,yt.w*v.transmissionResolutionScale);let Lt=v.getRenderTarget(),Rt=v.getActiveCubeFace(),qt=v.getActiveMipmapLevel();v.setRenderTarget(ct),v.getClearColor(N),G=v.getClearAlpha(),G<1&&v.setClearColor(16777215,.5),v.clear(),Wt&&bt.render(W);let Yt=v.toneMapping;v.toneMapping=cs;let Ot=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),gt===!0&&st.setGlobalState(v.clippingPlanes,X),Tl(A,W,X),Bt.updateMultisampleRenderTarget(ct),Bt.updateRenderTargetMipmap(ct),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Se=0,Ge=B.length;Se<Ge;Se++){let Ce=B[Se],we=Ce.object,Ht=Ce.geometry,Ne=Ce.material,me=Ce.group;if(Ne.side===pe&&we.layers.test(X.layers)){let Hi=Ne.side;Ne.side=Ai,Ne.needsUpdate=!0,ap(we,W,X,Ht,Ne,me),Ne.side=Hi,Ne.needsUpdate=!0,re=!0}}re===!0&&(Bt.updateMultisampleRenderTarget(ct),Bt.updateRenderTargetMipmap(ct))}v.setRenderTarget(Lt,Rt,qt),v.setClearColor(N,G),Ot!==void 0&&(X.viewport=Ot),v.toneMapping=Yt}function Tl(A,B,W){let X=B.isScene===!0?B.overrideMaterial:null;for(let H=0,ct=A.length;H<ct;H++){let yt=A[H],Lt=yt.object,Rt=yt.geometry,qt=yt.group,Yt=yt.material;Yt.allowOverride===!0&&X!==null&&(Yt=X),Lt.layers.test(W.layers)&&ap(Lt,B,W,Rt,Yt,qt)}}function ap(A,B,W,X,H,ct){A.onBeforeRender(v,B,W,X,H,ct),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(v,B,W,X,A,ct),H.transparent===!0&&H.side===pe&&H.forceSinglePass===!1?(H.side=Ai,H.needsUpdate=!0,v.renderBufferDirect(W,B,X,H,A,ct),H.side=Ni,H.needsUpdate=!0,v.renderBufferDirect(W,B,X,H,A,ct),H.side=pe):v.renderBufferDirect(W,B,X,H,A,ct),A.onAfterRender(v,B,W,X,H,ct)}function El(A,B,W){B.isScene!==!0&&(B=At);let X=lt.get(A),H=p.state.lights,ct=p.state.shadowsArray,yt=H.state.version,Lt=$.getParameters(A,H.state,ct,B,W),Rt=$.getProgramCacheKey(Lt),qt=X.programs;X.environment=A.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(A.isMeshStandardMaterial?ue:Ee).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,qt===void 0&&(A.addEventListener("dispose",Q),qt=new Map,X.programs=qt);let Yt=qt.get(Rt);if(Yt!==void 0){if(X.currentProgram===Yt&&X.lightsStateVersion===yt)return cp(A,Lt),Yt}else Lt.uniforms=$.getUniforms(A),A.onBeforeCompile(Lt,v),Yt=$.acquireProgram(Lt,Rt),qt.set(Rt,Yt),X.uniforms=Lt.uniforms;let Ot=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=st.uniform),cp(A,Lt),X.needsLights=E1(A),X.lightsStateVersion=yt,X.needsLights&&(Ot.ambientLightColor.value=H.state.ambient,Ot.lightProbe.value=H.state.probe,Ot.directionalLights.value=H.state.directional,Ot.directionalLightShadows.value=H.state.directionalShadow,Ot.spotLights.value=H.state.spot,Ot.spotLightShadows.value=H.state.spotShadow,Ot.rectAreaLights.value=H.state.rectArea,Ot.ltc_1.value=H.state.rectAreaLTC1,Ot.ltc_2.value=H.state.rectAreaLTC2,Ot.pointLights.value=H.state.point,Ot.pointLightShadows.value=H.state.pointShadow,Ot.hemisphereLights.value=H.state.hemi,Ot.directionalShadowMap.value=H.state.directionalShadowMap,Ot.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ot.spotShadowMap.value=H.state.spotShadowMap,Ot.spotLightMatrix.value=H.state.spotLightMatrix,Ot.spotLightMap.value=H.state.spotLightMap,Ot.pointShadowMap.value=H.state.pointShadowMap,Ot.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=Yt,X.uniformsList=null,Yt}function lp(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=Lo.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function cp(A,B){let W=lt.get(A);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function w1(A,B,W,X,H){B.isScene!==!0&&(B=At),Bt.resetTextureUnits();let ct=B.fog,yt=X.isMeshStandardMaterial?B.environment:null,Lt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xr,Rt=(X.isMeshStandardMaterial?ue:Ee).get(X.envMap||yt),qt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Yt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ot=!!W.morphAttributes.position,re=!!W.morphAttributes.normal,Se=!!W.morphAttributes.color,Ge=cs;X.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ge=v.toneMapping);let Ce=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,we=Ce!==void 0?Ce.length:0,Ht=lt.get(X),Ne=p.state.lights;if(gt===!0&&(q===!0||A!==S)){let Ti=A===S&&X.id===M;st.setState(X,A,Ti)}let me=!1;X.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Ne.state.version||Ht.outputColorSpace!==Lt||H.isBatchedMesh&&Ht.batching===!1||!H.isBatchedMesh&&Ht.batching===!0||H.isBatchedMesh&&Ht.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ht.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ht.instancing===!1||!H.isInstancedMesh&&Ht.instancing===!0||H.isSkinnedMesh&&Ht.skinning===!1||!H.isSkinnedMesh&&Ht.skinning===!0||H.isInstancedMesh&&Ht.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ht.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ht.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ht.instancingMorph===!1&&H.morphTexture!==null||Ht.envMap!==Rt||X.fog===!0&&Ht.fog!==ct||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==st.numPlanes||Ht.numIntersection!==st.numIntersection)||Ht.vertexAlphas!==qt||Ht.vertexTangents!==Yt||Ht.morphTargets!==Ot||Ht.morphNormals!==re||Ht.morphColors!==Se||Ht.toneMapping!==Ge||Ht.morphTargetsCount!==we)&&(me=!0):(me=!0,Ht.__version=X.version);let Hi=Ht.currentProgram;me===!0&&(Hi=El(X,B,H));let Yr=!1,Vi=!1,ea=!1,Fe=Hi.getUniforms(),Ji=Ht.uniforms;if(vt.useProgram(Hi.program)&&(Yr=!0,Vi=!0,ea=!0),X.id!==M&&(M=X.id,Vi=!0),Yr||S!==A){vt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Fe.setValue(D,"projectionMatrix",A.projectionMatrix),Fe.setValue(D,"viewMatrix",A.matrixWorldInverse);let Ii=Fe.map.cameraPosition;Ii!==void 0&&Ii.setValue(D,dt.setFromMatrixPosition(A.matrixWorld)),kt.logarithmicDepthBuffer&&Fe.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Fe.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,Vi=!0,ea=!0)}if(H.isSkinnedMesh){Fe.setOptional(D,H,"bindMatrix"),Fe.setOptional(D,H,"bindMatrixInverse");let Ti=H.skeleton;Ti&&(Ti.boneTexture===null&&Ti.computeBoneTexture(),Fe.setValue(D,"boneTexture",Ti.boneTexture,Bt))}H.isBatchedMesh&&(Fe.setOptional(D,H,"batchingTexture"),Fe.setValue(D,"batchingTexture",H._matricesTexture,Bt),Fe.setOptional(D,H,"batchingIdTexture"),Fe.setValue(D,"batchingIdTexture",H._indirectTexture,Bt),Fe.setOptional(D,H,"batchingColorTexture"),H._colorsTexture!==null&&Fe.setValue(D,"batchingColorTexture",H._colorsTexture,Bt));let ji=W.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&K.update(H,W,Hi),(Vi||Ht.receiveShadow!==H.receiveShadow)&&(Ht.receiveShadow=H.receiveShadow,Fe.setValue(D,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ji.envMap.value=Rt,Ji.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(Ji.envMapIntensity.value=B.environmentIntensity),Vi&&(Fe.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ht.needsLights&&T1(Ji,ea),ct&&X.fog===!0&&et.refreshFogUniforms(Ji,ct),et.refreshMaterialUniforms(Ji,X,V,J,p.state.transmissionRenderTarget[A.id]),Lo.upload(D,lp(Ht),Ji,Bt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Lo.upload(D,lp(Ht),Ji,Bt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Fe.setValue(D,"center",H.center),Fe.setValue(D,"modelViewMatrix",H.modelViewMatrix),Fe.setValue(D,"normalMatrix",H.normalMatrix),Fe.setValue(D,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Ti=X.uniformsGroups;for(let Ii=0,Uu=Ti.length;Ii<Uu;Ii++){let rr=Ti[Ii];Et.update(rr,Hi),Et.bind(rr,Hi)}}return Hi}function T1(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function E1(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,B,W){let X=lt.get(A);X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),lt.get(A.texture).__webglTexture=B,lt.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let W=lt.get(A);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};let A1=D.createFramebuffer();this.setRenderTarget=function(A,B=0,W=0){P=A,w=B,E=W;let X=!0,H=null,ct=!1,yt=!1;if(A){let Rt=lt.get(A);if(Rt.__useDefaultFramebuffer!==void 0)vt.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Rt.__webglFramebuffer===void 0)Bt.setupRenderTarget(A);else if(Rt.__hasExternalTextures)Bt.rebindTextures(A,lt.get(A.texture).__webglTexture,lt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ot=A.depthTexture;if(Rt.__boundDepthTexture!==Ot){if(Ot!==null&&lt.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(A)}}let qt=A.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(yt=!0);let Yt=lt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Yt[B])?H=Yt[B][W]:H=Yt[B],ct=!0):A.samples>0&&Bt.useMultisampledRTT(A)===!1?H=lt.get(A).__webglMultisampledFramebuffer:Array.isArray(Yt)?H=Yt[W]:H=Yt,C.copy(A.viewport),R.copy(A.scissor),L=A.scissorTest}else C.copy(ft).multiplyScalar(V).floor(),R.copy(Dt).multiplyScalar(V).floor(),L=Gt;if(W!==0&&(H=A1),vt.bindFramebuffer(D.FRAMEBUFFER,H)&&X&&vt.drawBuffers(A,H),vt.viewport(C),vt.scissor(R),vt.setScissorTest(L),ct){let Rt=lt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Rt.__webglTexture,W)}else if(yt){let Rt=B;for(let qt=0;qt<A.textures.length;qt++){let Yt=lt.get(A.textures[qt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+qt,Yt.__webglTexture,W,Rt)}}else if(A!==null&&W!==0){let Rt=lt.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Rt.__webglTexture,W)}M=-1},this.readRenderTargetPixels=function(A,B,W,X,H,ct,yt,Lt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Rt=Rt[yt]),Rt){vt.bindFramebuffer(D.FRAMEBUFFER,Rt);try{let qt=A.textures[Lt],Yt=qt.format,Ot=qt.type;if(!kt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-X&&W>=0&&W<=A.height-H&&(A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Lt),D.readPixels(B,W,X,H,xt.convert(Yt),xt.convert(Ot),ct))}finally{let qt=P!==null?lt.get(P).__webglFramebuffer:null;vt.bindFramebuffer(D.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(A,B,W,X,H,ct,yt,Lt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=lt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Rt=Rt[yt]),Rt)if(B>=0&&B<=A.width-X&&W>=0&&W<=A.height-H){vt.bindFramebuffer(D.FRAMEBUFFER,Rt);let qt=A.textures[Lt],Yt=qt.format,Ot=qt.type;if(!kt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,re),D.bufferData(D.PIXEL_PACK_BUFFER,ct.byteLength,D.STREAM_READ),A.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Lt),D.readPixels(B,W,X,H,xt.convert(Yt),xt.convert(Ot),0);let Se=P!==null?lt.get(P).__webglFramebuffer:null;vt.bindFramebuffer(D.FRAMEBUFFER,Se);let Ge=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await gg(D,Ge,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,re),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ct),D.deleteBuffer(re),D.deleteSync(Ge),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,W=0){let X=Math.pow(2,-W),H=Math.floor(A.image.width*X),ct=Math.floor(A.image.height*X),yt=B!==null?B.x:0,Lt=B!==null?B.y:0;Bt.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,yt,Lt,H,ct),vt.unbindTexture()};let R1=D.createFramebuffer(),C1=D.createFramebuffer();this.copyTextureToTexture=function(A,B,W=null,X=null,H=0,ct=null){ct===null&&(H!==0?(_o("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=H,H=0):ct=0);let yt,Lt,Rt,qt,Yt,Ot,re,Se,Ge,Ce=A.isCompressedTexture?A.mipmaps[ct]:A.image;if(W!==null)yt=W.max.x-W.min.x,Lt=W.max.y-W.min.y,Rt=W.isBox3?W.max.z-W.min.z:1,qt=W.min.x,Yt=W.min.y,Ot=W.isBox3?W.min.z:0;else{let ji=Math.pow(2,-H);yt=Math.floor(Ce.width*ji),Lt=Math.floor(Ce.height*ji),A.isDataArrayTexture?Rt=Ce.depth:A.isData3DTexture?Rt=Math.floor(Ce.depth*ji):Rt=1,qt=0,Yt=0,Ot=0}X!==null?(re=X.x,Se=X.y,Ge=X.z):(re=0,Se=0,Ge=0);let we=xt.convert(B.format),Ht=xt.convert(B.type),Ne;B.isData3DTexture?(Bt.setTexture3D(B,0),Ne=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Bt.setTexture2DArray(B,0),Ne=D.TEXTURE_2D_ARRAY):(Bt.setTexture2D(B,0),Ne=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let me=D.getParameter(D.UNPACK_ROW_LENGTH),Hi=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Yr=D.getParameter(D.UNPACK_SKIP_PIXELS),Vi=D.getParameter(D.UNPACK_SKIP_ROWS),ea=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ce.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ce.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,qt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Yt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ot);let Fe=A.isDataArrayTexture||A.isData3DTexture,Ji=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let ji=lt.get(A),Ti=lt.get(B),Ii=lt.get(ji.__renderTarget),Uu=lt.get(Ti.__renderTarget);vt.bindFramebuffer(D.READ_FRAMEBUFFER,Ii.__webglFramebuffer),vt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Uu.__webglFramebuffer);for(let rr=0;rr<Rt;rr++)Fe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.get(A).__webglTexture,H,Ot+rr),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,lt.get(B).__webglTexture,ct,Ge+rr)),D.blitFramebuffer(qt,Yt,yt,Lt,re,Se,yt,Lt,D.DEPTH_BUFFER_BIT,D.NEAREST);vt.bindFramebuffer(D.READ_FRAMEBUFFER,null),vt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||lt.has(A)){let ji=lt.get(A),Ti=lt.get(B);vt.bindFramebuffer(D.READ_FRAMEBUFFER,R1),vt.bindFramebuffer(D.DRAW_FRAMEBUFFER,C1);for(let Ii=0;Ii<Rt;Ii++)Fe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ji.__webglTexture,H,Ot+Ii):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ji.__webglTexture,H),Ji?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ti.__webglTexture,ct,Ge+Ii):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ti.__webglTexture,ct),H!==0?D.blitFramebuffer(qt,Yt,yt,Lt,re,Se,yt,Lt,D.COLOR_BUFFER_BIT,D.NEAREST):Ji?D.copyTexSubImage3D(Ne,ct,re,Se,Ge+Ii,qt,Yt,yt,Lt):D.copyTexSubImage2D(Ne,ct,re,Se,qt,Yt,yt,Lt);vt.bindFramebuffer(D.READ_FRAMEBUFFER,null),vt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ji?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Ne,ct,re,Se,Ge,yt,Lt,Rt,we,Ht,Ce.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Ne,ct,re,Se,Ge,yt,Lt,Rt,we,Ce.data):D.texSubImage3D(Ne,ct,re,Se,Ge,yt,Lt,Rt,we,Ht,Ce):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ct,re,Se,yt,Lt,we,Ht,Ce.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ct,re,Se,Ce.width,Ce.height,we,Ce.data):D.texSubImage2D(D.TEXTURE_2D,ct,re,Se,yt,Lt,we,Ht,Ce);D.pixelStorei(D.UNPACK_ROW_LENGTH,me),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Hi),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Yr),D.pixelStorei(D.UNPACK_SKIP_ROWS,Vi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ea),ct===0&&B.generateMipmaps&&D.generateMipmap(Ne),vt.unbindTexture()},this.initRenderTarget=function(A){lt.get(A).__webglFramebuffer===void 0&&Bt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Bt.setTextureCube(A,0):A.isData3DTexture?Bt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Bt.setTexture2DArray(A,0):Bt.setTexture2D(A,0),vt.unbindTexture()},this.resetState=function(){w=0,E=0,P=null,vt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var dd=new Map;function zh(i){return Array.isArray(i)?i:(dd.has(i)||dd.set(i,new ee(i).toArray()),dd.get(i))}function $t(i,t,e){return i=zh(i),t=zh(t),[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e]}var pd=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],eM=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Xa=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Yg=i=>Xa(i,1/(Math.hypot(...i)||1)),Kg=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],iM=[0,0],nM=[1,0],sM=[1,1],rM=[0,1],Si=i=>Math.abs(1-i%8*.25),Jt=class{constructor(){this.p=[],this.c=[],this.tex=null}vertex(t,e,n){if(n){for(this.tex||(this.tex=[]);this.tex.length<this.p.length/3*2;)this.tex.push(0,0);this.tex.push(...n)}this.p.push(...t),this.c.push(...zh(e))}tri(t,e,n,s){let r=zh(s);this.p.push(...t,...e,...n),this.c.push(...r,...r,...r)}quad(t,e,n,s,r){this.tri(t,e,n,r),this.tri(n,s,t,r)}panel(t,e,n,s,r="#ffffff",o=iM,a=nM,l=sM,c=rM){this.vertex(t,r,o),this.vertex(e,r,a),this.vertex(n,r,l),this.vertex(n,r,l),this.vertex(s,r,c),this.vertex(t,r,o)}finish(t,e,n,s,r,o,a=0,l=1){let c=t==="paint"||t==="timber"?.51:.01,u=t==="timber"||t==="concrete"?.01:.51,h=u+.48*a,f=u+.48*l;this.panel(e,n,s,r,o,[c,h],[c+.48,h],[c+.48,f],[c,f])}band(t,e,n,s,r){this.panel(t,e,n,s,r,[.304,.04],[.99,.04],[.99,.19],[.304,.19])}box(t,e,n,s,r,o,a,l=0){let c=Math.cos(l),u=Math.sin(l),h=(E,P,M)=>[t+(c*E*s+u*M*o)*.5,e+P*r*.5,n+(c*M*o-u*E*s)*.5],f=h(-1,-1,1),d=h(1,-1,1),x=h(1,1,1),g=h(-1,1,1),m=h(-1,-1,-1),p=h(1,-1,-1),y=h(1,1,-1),_=h(-1,1,-1),v=typeof a=="object"&&a.top,b=v?a.front:a,w=v?a.side:a;this.quad(f,d,x,g,b),this.quad(p,m,_,y,b),this.quad(d,p,y,x,w),this.quad(m,f,g,_,w),this.quad(g,x,y,_,v?a.top:a),this.quad(m,p,d,f,w)}rings(t,e,n=12,s=Math.PI/n){let r;for(let o=0;o<t.length;o++){let[a,l,c=l,u=0,h=0]=t[o],f=[];for(let d=0;d<n;d++){let x=d*2*Math.PI/n+s;f.push([u+l*Math.sin(x),a,h+c*Math.cos(x)])}if(r)for(let d=0;d<n;d++){let x=(d+1)%n,g=typeof e=="function"?e(o-1,d):e;g&&this.quad(r[d],r[x],f[x],f[d],g)}if(o===0||o===t.length-1)for(let d=2;d<n;d++){let x=typeof e=="function"?e(o===0?0:o-1,d):e;x&&this.tri(f[0],f[o?d-1:d],f[o?d:d-1],x)}r=f}}ball(t,e,n,s,r,o,a,l=10,c=6){let u=[];for(let h=0;h<=c;h++){let f=(h/c-.5)*Math.PI;u.push([e+r*Math.sin(f),s*Math.cos(f),o*Math.cos(f),t,n])}this.rings(u,a,l)}pipe(t,e,n,s,r=6,o=n){let a=Yg(eM(e,t)),l=Yg(Kg(a,Math.abs(a[2])>.92?[1,0,0]:[0,0,1])),c=Kg(l,a),u,h;for(let f=0;f<=r;f++){let d=f*Math.PI*2/r,x=pd(Xa(l,Math.cos(d)),Xa(c,Math.sin(d))),g=pd(t,Xa(x,n)),m=pd(e,Xa(x,o)),p=typeof s=="function"?s(f,x):s;f&&(this.quad(u,g,m,h,p),this.tri(t,g,u,p),this.tri(e,h,m,p)),u=g,h=m}}geometry(t=!1){let e=new Bi;if(e.setAttribute("position",new mi(this.p,3)),e.setAttribute("color",new mi(this.c,3)),this.tex){for(;this.tex.length<this.p.length/3*2;)this.tex.push(0,0);e.setAttribute("uv",new mi(this.tex,2))}if(t){e.computeVertexNormals();let n=new Map,s=e.attributes.normal,r=s.array.slice();for(let o=0;o<this.p.length;o+=3){let a=this.p.slice(o,o+3).map(l=>Math.round(l*1e5)).join(",");n.has(a)||n.set(a,[]),n.get(a).push(o)}for(let o of n.values())for(let a of o){let l=0,c=0,u=0;for(let f of o)r[a]*r[f]+r[a+1]*r[f+1]+r[a+2]*r[f+2]<.48||(l+=r[f],c+=r[f+1],u+=r[f+2]);let h=Math.sqrt(l*l+c*c+u*u)||1;s.setXYZ(a/3,l/h,c/h,u/h)}}return e.computeBoundingSphere(),e}mesh(t,e){let n=new Te(this.geometry(!t.isMeshBasicMaterial),t);return e&&e.add(n),n}};function Ri(i,t=0,e=0,n=0){let s=new hi;return i.add(s),s.position.set(t,e,n),s}function Xe(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new br(n);return s.colorSpace=ze,s}function si(i,t,e){i.beginPath();for(let n=0;n<e.length;n+=2)i.lineTo(e[n],e[n+1]);i.closePath(),i.fillStyle=t,i.fill()}var qs=new U,oM=(i,t)=>t,ko=class{constructor(t){this.root=t?Ri(t):new hi,this.mount={side:new U,up:new U,back:new U,work:new U,axes:new ge},this.slope=Ri(this.root),this.roll=Ri(this.slope),this.center=Ri(this.roll,0,.84),this.spin=Ri(this.center),this.frame=Ri(this.spin,0,-.84),this.deck=Ri(this.frame),this.rig=Ri(this.frame),this.body=Ri(this.rig),this.head=Ri(this.body,0,.556,.02),this.head.scale.set(.82,.86,.84),this.limbs=[-1,1].map(e=>({s:e,hip:new U,knee:new U,ankle:new U,boot:Ri(this.rig),shoulder:new U,elbow:new U,wrist:new U})),this.slide=this.tilt=this.lean=this.rise=0}onTrack(t){let{side:e,up:n,back:s,work:r,axes:o}=this.mount,{lo:a,t:l}=_s(t.rail,t.grind.distance),c=t.rail.path[a],u=t.rail.path[a+1];e.fromArray(c.side).lerp(r.fromArray(u.side),l).normalize(),n.fromArray(c.up).lerp(r.fromArray(u.up),l),s.crossVectors(e,n).normalize(),n.crossVectors(s,e),this.root.quaternion.setFromRotationMatrix(o.makeBasis(e,n,s)),this.root.position.set(t.x,t.course.slope(t.s)+t.h,-t.s).addScaledVector(n,.056)}update(t,e){let n=e>=2?oM:Xt,s=t.course,r=t.air,o=t.grind,a=t.pipe,l=Math.atan((s.center(t.s+1)-s.center(t.s-1))/2),c=(s.slope(t.s+1)-s.slope(t.s-1))*.5,u=t.rail&&!a&&!t.rail.stunt?(Di(t.rail,t.s+.16)-Di(t.rail,t.s-.16))/.32:t.along||0,h=r?.landingCross??t.across??0,f=r?.landingGrade??c+u,d=f*Math.cos(l),x=(h/Math.cos(l)-f*Math.sin(l))/Math.hypot(1,d),g=r&&!a?Ct(F((r.remaining??1)/.28,0,1)):0,m=t.rail?.bridge?o.pitch:a?Math.atan(c)+(r?Math.cos(a.angle)*F(t.vh*.013,-.1,.39):0):Vt(Math.atan(d),F(t.vh*.023,-.24,.32),g),p=o?.loft||0;this.slide=n(this.slide,t.rail?1-p:0,19,e),this.rise=n(this.rise,r?a?1:g:p,14,e),this.tilt=n(this.tilt,m,22,e),this.lean=a?a.angle-.045*t.turn*Math.cos(a.angle):n(this.lean,Vt(F(Math.atan(x),-.98,.98),t.turn*.09,g),22,e);let y=Math.sin(t.time*5.3),_=a?t.turn:t.edge??t.turn,v=Math.abs(_),b=(1-this.rise)*(1-this.slide),w=_*b,E=t.balance?.angle||0,P=Math.min(1,Math.abs(E)*1.7),M=o?.yaw?F(o.yaw,-.68,.68):E,S=Pp(r||o),C=S?.id,R=S?.weight||0,L=S?.theta||0,N=C&&C!=="barrel"?R:0,G=(r?.gripPose||o?.gripPose||0)*(1-N),O=o?.press||(r?.entryPress||0)*Math.exp(-13*(r?.t||0)),J=a?a.crouch:t.ramp?(t.ramp.pop?.38:.14)*(t.ramp.ready?.64:1):0,V=r?Math.max(0,1-(r.t-r.kickTime)*2.8):0,j=C==="hand"||C==="super"||C==="rocket",rt=Number.isFinite(t.squat)?t.squat:0,ft=F(.13+t.tuck*.41+v*.21+.42*this.rise+.37*G+.85*rt+.3*P+J+Math.abs(O)*.22+V*.18-(j?.49:.11)*R,0,1),Dt=r?.edge||0,Gt=this.slide,zt=t.yaw??t.turn*.72,gt=.22*(1-Math.min(1,Math.abs(zt)*1.65))*(1-P),q=2.01-t.turn*.97+.085*Math.sin(t.time*1.6),Z=(a?1.78-t.turn*1.29-(t.yaw||0):Vt(Math.PI/2+gt-zt,q,this.rise))+t.brake*.78,dt=a?.angle||0;if(this.root.position.set(s.center(t.s)+t.x-.066*Math.sin(dt),s.slope(t.s)+t.h+.056*Math.cos(dt),-t.s),t.rail?.stunt)this.onTrack(t),this.slope.rotation.x=this.roll.rotation.z=0;else{let lt=-(r?.line===void 0?l:Vt(l,Math.atan(r.line),g))+(o?.yaw||(r?.railYaw?r.railYaw*Math.exp(-10*r.t):0));this.root.rotation.set(0,lt,0),this.slope.rotation.x=this.tilt,this.roll.rotation.z=this.lean}let Nt=C==="barrel"?L:C==="vortex"?L*2:0,At=r?.spin.duration&&r?.flip.duration?Math.sin(r.flip.angle*.5)*.53:0;this.center.rotation.set((r?.flip.angle||0)+Dt*.38+(C==="vortex"?.82*R:0),0,G*.34*(1-Gt)+this.rise*.13*Math.sin((r?.t||0)*4)+Nt+At,"ZXY");let Wt=a?0:w*.49*(1-.42*(t.skid||0));this.frame.rotation.set(Wt,0,O*.45),this.frame.position.set(O*.26,-.84+Math.abs(Math.sin(O*.45))*.65+.14*Math.abs(Math.sin(Wt)),0),this.spin.rotation.y=Vt(Z,Math.PI-.08,t.rail?.loop?Gt*.21:Gt)+(r?.spin.angle||o?.spin.angle||0)+this.rise*(.35+G*.31)+Dt*.84+(C==="vortex"?L:0);let{rig:ce,deck:D}=this;D.position.set(0,0,0),D.rotation.set(0,0,0,"YXZ"),ce.position.set(0,0,0),ce.rotation.set(0,0,0,"ZXY");let jt=0;if(C==="barrel")this.spin.rotation.y+=.42*R;else if(C==="kick")D.position.y=-.32*R,D.rotation.x=L*2,D.rotation.z=.19*R,ce.position.y=.19*R;else if(C==="heli")D.position.y=-.31*R,D.rotation.y=L*3,ce.position.y=.21*R;else if(C==="orbit")D.position.set(Math.sin(L)*1.17*R,(.63+.23*Math.sin(L*2))*R,Math.cos(L)*1.19*R),D.rotation.set(L*2,L,.59*Math.sin(L),"YXZ"),ce.position.y=.17*R;else if(C==="super")ce.rotation.z=-1.49*R,ce.position.set(-1.08*R,1.11*R,0),D.position.set(.99*R,.54*R,.1*R),D.rotation.z=.1*R;else if(C==="hand"){let It=S.t,lt=Ct(F(Math.min(It,1-It)*3.13,0,1)),Bt=It<.5?lt*Math.PI:Be-lt*Math.PI;ce.rotation.z=Bt,ce.position.set(.924*Math.sin(Bt),.924*(1-Math.cos(Bt))+.25*Math.sin(Bt)**2,0),jt=lt}else C==="rocket"?(ce.position.set(-.26*R,.21*R,0),ce.rotation.z=.15*R,D.position.set(.59*R,.76*R,.15*R),D.rotation.z=1.51*R):C==="vortex"&&(D.position.y=-.26*R,D.rotation.y=-L*2,D.rotation.x=L*2,ce.position.y=.18*R);let Ut=.88-.31*ft+.009*y,kt=-.075-.115*ft+t.turn*.046,vt=-.012-w*.079-t.brake*.09;this.body.position.set(vt,Ut,kt),this.body.rotation.set(.24+.46*ft+t.turn*.073-.28*jt,.53-.22*G-.46*jt+w*.13,-.09-w*.16+M*.18,"YXZ"),this.head.rotation.set(-.19-.34*ft,.74-t.turn*.29+M*.34,.04-t.turn*.075,"YXZ"),this.body.updateMatrix();for(let It of this.limbs){let lt=It.s;It.ankle.set(lt*.324,.203,-.023),It.boot.position.copy(It.ankle),It.boot.quaternion.identity(),It.hip.set(vt+.138*lt,Ut-.015,kt-.061*lt),It.knee.set(.292*lt+vt*.44,Ut*.45+.164,.114+.168*ft-.09*lt);let Bt=r?.grip==="Melon"||r?.grip==="Stalefish",Ee=r?.grip==="Tail grab"||r?.grip==="Nose grab",ue=(r?.grip==="Tail grab"||r?.grip==="Melon"?-1:1)===lt?G:0,I=.154*Gt+.14*this.rise+.13*P;It.shoulder.set(.216*lt,.377,0).applyMatrix4(this.body.matrix),It.wrist.set(Vt(lt*(.59+I-t.tuck*.28)-.15*t.tuck-.105*v,(Ee?.8:.06)*lt,ue),Vt(Ut+.017+.069*y*lt+.14*t.turn*lt+I*1.93+M*lt*.21+(lt<0?.21*G:0)-.09*t.tuck,.08,ue),Vt(lt<0?.087:.25,Bt?-.174:.185,ue)),jt&&It.wrist.lerp(qs.set(.31*lt,1.672,0),jt),C==="super"&&lt===1&&It.wrist.lerp(qs.set(.6,1.78,.16),R),C==="rocket"&&lt===1&&It.wrist.lerp(qs.set(.723,1.19,.16),R),qs.subVectors(It.wrist,It.shoulder);let T=qs.length();qs.normalize(),It.elbow.set(lt*(.47+.27*ue),-.61+t.tuck*.34+jt,.42*ue-.72),It.elbow.addScaledVector(qs,-qs.dot(It.elbow)).normalize();let z=Math.sqrt(Math.max(4e-4,.342**2-(T*.5)**2));It.elbow.multiplyScalar(z).addScaledVector(It.shoulder,.49).addScaledVector(It.wrist,.51)}}};var $a=.073,Ci=U,aM=new Ci(0,1,0),Hh=new Ci,Dr=new Ci,kr=new Ci,Lr=new Ci,On=new Ci,lM=new Ie,cM=new Ie,md=[];for(let i of[-1,1])for(let t of[-1,1])md.push(new Ci(.9*i,.05,.108*t),new Ci(.735*i,-.052,.15*t),new Ci(.33*i,.076,.122*t));for(let i of[-1,1])md.push(new Ci(i*.29,.26,-.14));function Zg(i,t,e,n,s,r){let{course:o,s:a}=i,l=e.add(On.set(0,$a,0).applyQuaternion(t.deck)).applyQuaternion(t.surface);l.add(On.set(o.center(a)+i.x,o.slope(a)+i.h,-a));let c=t.surface.clone().multiply(t.deck);i.air?.special&&(r.deck.localToWorld(l.set(0,$a,0)),r.deck.getWorldQuaternion(c));let u=i.pipe&&t.bank?-Math.sign(t.bank):t.side,h=i.air?.approach?.rail,f=u*((h?5.8:3.05)+1.25*t.severity)+F(s*.63,-5,5),d=(h?3.65:7.6)+2*t.severity,x=new Ci(f,d,-(n*.94+(h?4:1.5))).applyQuaternion(t.surface);x.y+=4*Math.abs(Math.sin(t.bank));let g=new Ci(-7.6,u*5.4,u*8.8).multiplyScalar(.72+.45*t.severity).applyQuaternion(t.surface);return{position:l,orientation:c,velocity:x,omega:g,contacts:[]}}function hs(i,t,e,n){let s=-n;if(i.inGap?.(s))return-1/0;let r=e-i.center(s),o=i.bank(r,s);for(let a=t;a<i.objects.length;a++){let l=i.objects[a];if(l.s-s>33)break;l.type==="ramp"&&s<=l.s&&s>=l.s-l.len&&Math.abs(r-l.x)<=l.w*.5+Pn&&(o=Math.max(o,ai(l,s,r)))}return o+i.slope(s)}function hM(i,t){let{position:e,orientation:n,omega:s,velocity:r}=t,{course:o,first:a}=i,l=0;for(let g of md){On.copy(g).applyQuaternion(n),Dr.addVectors(e,On);let m=hs(o,a,Dr.x,Dr.z)-Dr.y;m>l&&(l=m,Hh.copy(On))}if(!l)return 0;Dr.addVectors(e,Hh);let{x:c,z:u}=Dr,h=hs(o,a,c-.1,u)-hs(o,a,c+.1,u),f=hs(o,a,c,u-.1)-hs(o,a,c,u+.1);kr.set(Number.isFinite(h)?h:0,.2,Number.isFinite(f)?f:0).normalize(),e.addScaledVector(kr,l*kr.y);let d=-On.crossVectors(s,Hh).add(r).dot(kr);if(d<=0)return 0;On.crossVectors(Hh,kr),Lr.copy(On).applyQuaternion(cM.copy(n).invert()),Lr.set(Lr.x*72,Lr.y*3.42,Lr.z*3.34).applyQuaternion(n);let x=d*(d>1.8?1.46:1)/(1+On.dot(Lr));return r.addScaledVector(kr,x),s.addScaledVector(Lr,x),d}function Jg(i,t,e,n){let s={...t,position:t.position.clone(),orientation:t.orientation.clone(),velocity:t.velocity.clone(),omega:t.omega.clone()},{position:r,orientation:o,velocity:a,omega:l}=s;a.multiplyScalar(Math.exp(-n*.35)),a.y-=se*n,r.addScaledVector(a,n),l.multiplyScalar(Math.exp(-n*.26));let c=l.length();c&&o.premultiply(lM.setFromAxisAngle(On.copy(l).divideScalar(c),c*n)).normalize();let u=hM(i,s);return u>0&&(u>3&&e-(t.contacts.at(-1)?.time||0)>.17&&(s.contacts=[...t.contacts,{time:e,position:Dr.clone(),power:F(u/15,.24,.88),surface:new Ie().setFromUnitVectors(aM,kr),board:!0}]),a.multiplyScalar(Math.exp(-n*1.2-Math.min(.26,u*.022))),l.multiplyScalar(Math.exp(-n*4-Math.min(.31,u*.033)))),s}function jg(i,t,e,n,s){let r=e.localToWorld(new Ci(0,$a,0)),o=e.getWorldQuaternion(new Ie),a=F(r.distanceTo(i.position)*.11,.46,1.3);return r.lerp(i.position,n),r.y+=a*4*n*(1-n),o.slerp(t.orientation,s*s),{position:r,orientation:o,velocity:new Ci,omega:new Ci,contacts:i.contacts}}var ri=U,$e=[],Ja=[];function fi(i,t){return $e.push(i),Ja.push(t),$e.length-1}var Or=[fi(9,.15),fi(9,.15)],Gh=[fi(7,.145),fi(7,.145)],No=fi(6,.211),Mn=fi(5,.19),Wh=[fi(1.9,.101),fi(1.9,.101)],ja=[fi(1.1,.107),fi(1.1,.107)],us=[fi(5.7,.136),fi(5.7,.136)],Ki=[fi(3.2,.102),fi(3.2,.102)],qh=[fi(1,.085),fi(1,.085)],Ur=[fi(.8,.056),fi(.8,.056)],e0=$e.reduce((i,t)=>i+t,0),Xh=qh[0],Vh=$e.slice(0,Xh).reduce((i,t)=>i+t,0),_d=Ja.slice(0,Xh);for(let i of Ki)_d[i]=.158;var Qg=()=>$e.map(()=>new ri),zr=new ri,Fo=new ri,zn=new ri,Uo=new ri,vd=new Ie,gd=new Ie,uM=new $i;function i0(i,t){let e=t.map(c=>new ri(...c)),n=i.reduce((c,u)=>c+$e[u],0),s=new ri;i.forEach((c,u)=>s.addScaledVector(e[u],$e[c]/n));let r=new Kt().set(0,0,0,0,0,0,0,0,0),o=e.map(c=>c.sub(s)),a=o.map(()=>new ri);o.forEach(({x:c,y:u,z:h},f)=>{let d=$e[i[f]],x=new Kt().set(u*u+h*h,-c*u,-c*h,-c*u,c*c+h*h,-u*h,-c*h,-u*h,c*c+u*u);for(let g=0;g<9;g++)r.elements[g]+=d*x.elements[g]}),r.invert();function l(c,u){u.set(0,0,0);for(let h=0;h<i.length;h++)u.addScaledVector(c[i[h]],$e[i[h]]/n);return u}return{put(c,u,h){for(let f=0;f<i.length;f++)c[i[f]].copy(o[f]).add(s).applyQuaternion(u).add(h)},position(c,u,h){return l(c,h).sub(zr.copy(s).applyQuaternion(u))},project(c,u){l(c,zn),Uo.set(0,0,0);for(let h=0;h<i.length;h++){let f=i[h],d=a[h].copy(o[h]).applyQuaternion(u);Fo.subVectors(c[f],zn),Uo.addScaledVector(zr.crossVectors(d,Fo),$e[f])}vd.copy(u).conjugate(),Uo.applyQuaternion(vd).applyMatrix3(r).applyQuaternion(u),gd.set(Uo.x*.5,Uo.y*.5,Uo.z*.5,1).normalize(),u.premultiply(gd).normalize();for(let h=0;h<i.length;h++)c[i[h]].copy(a[h]).applyQuaternion(gd).add(zn)}}}var $h=i0([...Or,...Gh,No],[[-.149,-.015,0],[.149,-.015,0],[-.216,.377,0],[.216,.377,0],[0,.197,0]]),Qa=i0([...Ki,...qh,...Ur],[[-.324,.203,-.023],[.324,.203,-.023],[-.842,.123,0],[.842,.123,0],[0,.064,-.14],[0,.064,.14]]),bd=[],Hn=[],Nr=[];function ve(i,t,e,n=e,s=bd){s.push({a:i,b:t,lo:e,hi:n,share:$e[t]/($e[i]+$e[t])})}for(let i=0;i<2;i++){let t=Or[i],e=Gh[i],n=us[i],s=Ki[i],r=Wh[i],o=ja[i];ve(t,s,.345,.776),ve(e,o,.205,.681),ve(t,Mn,.656,.739),ve(e,Mn,.341,.428),ve(n,qh[i],.542,.786,Hn),ve(n,Ur[0],.536,.808,Hn),ve(n,Ur[1],.406,.666,Hn),ve(t,Ur[0],.4,1.04,Hn),ve(t,Ur[1],.4,1.04,Hn),ve(n,Ki[1-i],.61,.93,Hn),ve(n,Ki[1-i],.275,1.13,Nr),ve(s,No,.37,1.08,Nr),ve(s,Mn,.39,1.55,Nr),ve(s,Or[1-i],.35,1,Nr),ve(n,No,.352,.635),ve(n,Mn,.39,1.17),ve(r,No,.29,.64),ve(r,t,.245,.75),ve(o,No,.302,1),ve(o,Mn,.296,1.14),ve(o,t,.245,1.08),ve(o,n,.235,1.47),ve(t,n,.404),ve(n,s,.388),ve(e,r,.342),ve(r,o,.342)}ve(us[0],us[1],.326,.776);ve(No,Mn,.445,.54);ve(Mn,Ur[1],.48,1.68,Hn);ve(Mn,Ur[0],.48,1.68,Hn);ve(Ki[0],Ki[1],.32,1.24,Nr);Hn.push(...bd);Nr.push(...bd);var Ya=new ri;function n0(i){let t=i.p,e=i.loose?Nr:Hn;if(i.loose){Ya.set(0,0,1).applyQuaternion(i.body);for(let n=0;n<2;n++){let s=t[us[n]],r=t[Ki[n]],o=t[Or[n]],a=zr.addVectors(o,r).multiplyScalar(.5).sub(s).dot(Ya),l=Math.max(0,a+.015)*.21;s.addScaledVector(Ya,l),o.addScaledVector(Ya,-l*.5*$e[us[n]]/$e[Or[n]]),r.addScaledVector(Ya,-l*.5*$e[us[n]]/$e[Ki[n]])}}for(let n=0;n<e.length;n++){let{a:s,b:r,lo:o,hi:a,share:l}=e[n],c=Fo.subVectors(t[r],t[s]),u=c.length();if(!u||u>=o&&u<=a)continue;let h=1-(u<o?o:a)/u;t[s].addScaledVector(c,h*l),t[r].addScaledVector(c,h*(l-1))}$h.project(t,i.body),i.loose?i.deck.multiplyQuaternions(i.body,i.rigOffset):Qa.project(t,i.deck)}function s0(i,t,e=0){let{course:n,x:s,s:r,pipe:o}=i,a=o?0:Math.atan((n.center(r+1)-n.center(r-1))*.5),l=o?i.h:n.bank(s,r),c=i.gradeAt(r),u=o?o.angle:Math.atan((n.bank(s+.13,r)-n.bank(s-.13,r))/.26);if(!o)for(let d=i.first;d<n.objects.length;d++){let x=n.objects[d];if(x.s-r>36)break;if(x.type!=="ramp"||r>x.s||x.s-r>x.len||Math.abs(s-x.x)>x.w*.5+Pn)continue;let g=ai(x,r,s);g<=l||(c+=(g-ai(x,r-.12,s))/.12,u=Math.atan((ai(x,r,s+.12)-ai(x,r,s-.12))/.24),l=g)}let h=Math.atan(c),f=e&&!o?4*e:1/0;return t.bank=F(u,(t.bank||0)-f,(t.bank||0)+f),t.pitch=F(h,(t.pitch||0)-f,(t.pitch||0)+f),t.surface.setFromEuler(uM.set(t.pitch,-a,t.bank,"YXZ")),l}var Fr;function fM(i,t){let e=Fr??(Fr=new ko);e.update(i,2),e.root.updateMatrixWorld(!0);let n=new ri(i.course.center(i.s)+i.x,i.course.slope(i.s)+i.h,-i.s),s=t.surface.clone().conjugate(),r=(l,c)=>l.applyMatrix4(c.matrixWorld).sub(n).applyQuaternion(s);e.rig.getWorldQuaternion(t.deck).premultiply(s),e.body.getWorldQuaternion(t.body).premultiply(s),Qa.put(t.p,t.deck,r(new ri,e.rig)),$h.put(t.p,t.body,r(new ri,e.body)),r(t.p[Mn].set(0,.155,.024),e.head),e.limbs.forEach((l,c)=>{r(t.p[Wh[c]].copy(l.elbow),e.rig),r(t.p[ja[c]].copy(l.wrist),e.rig),r(t.p[us[c]].copy(l.knee),e.rig)});for(let l=0;l<12;l++)n0(t);let o=-1/0,a=0;for(let l=0;l<$e.length;l++){let c=Ja[l]-t.p[l].y;c>o&&(o=c,a=l)}for(let l of t.p)l.y+=o;return a}function Br(i,t){t.set(0,0,0);let e=i.length===Xh?Vh:e0;for(let n=0;n<i.length;n++)t.addScaledVector(i[n],$e[n]/e);return t}function t0(i){let t=0;for(let e=0;e<i.length;e++)t+=$e[e]*i[e].lengthSq();return t}function r0(i,t,e,n,s=!1){let r=t.p[e].clone();return r.y=-t.clearance,r.applyQuaternion(t.surface),r.add(zr.set(i.course.center(i.s)+i.x,i.course.slope(i.s)+i.h,-i.s)),{time:t.age,position:r,surface:t.surface,power:n,board:!t.loose&&e>=Ki[0],rail:s}}function o0(i,t,e=0){let n=i.air,s=i.pipe,r=n?.approach?.rail,o=n?.normal??Math.max(0,-i.vh),a=i.speed,l=n?.flip.duration?n.flip.sign:0,c=n?.spin.duration?n.spin.sign:0,u=Math.sign(t?i.x-t.x:r?-r.dir:e||i.vx||i.turn||n?.spin.sign||1)||1,h=l?.12+.13*(1-Math.cos(n.flip.angle)):c?.06+.12*Math.sin(n.spin.angle)**2:n?.special?.17:0,f=F(.016*(a-8)+.023*(o-4)+.098*(n?.edge||0)+h+(t?.31:r?.15:.39*Math.abs(Math.sin(e))),.08,1),d=wp+f*2.04,x=Math.abs(i.x)>10?-Math.sign(i.x):u,g={p:Qg(),v:Qg(),body:new Ie,deck:new Ie,surface:new Ie,cameraSide:x,severity:f,side:u,duration:d,age:0,distance:0,bounces:0,clearance:0},m=s0(i,g);s||(i.h=Math.max(m,i.h),g.clearance=i.h-m);let p=fM(i,g);g.contacts=[r0(i,g,p,.55+.45*f,!!r)];let y=s&&!r,_=t?F((i.x-t.x)*3,-4,4)+u*.74:i.vx*.72+u*.72,v=y?-Math.sign(s.angle)*F(o*.63,6,18):r?-r.dir*5.5:F(_,-7,7),b=Math.max(6,a*(t?.38:.79));if(f+.018*Math.max(0,a-25)>=.67){let C=Qa.position(g.p,g.deck,new ri);g.loose=Zg(i,g,C,b,v,Fr),g.contacts[0].detached=!0,g.rigOffset=g.body.clone().invert().multiply(g.deck),g.p.length=g.v.length=Xh}g.impacts=g.contacts,g.entrySpeed=Math.hypot(b,v);let w=1.12+4.68*f,E=n?.flip.count&&n.edge?n.flip.sign:0,P=(l||E||(e?-u:-1))*(5.35+f*7.3),M=(y?Math.sign(s.angle):u)*(2.15+f*4.3),S=new ri(P,(c||u)*(c?5.4:1.6+f*2.2),M);g.centroid=Br(g.p,new ri),g.loose&&S.multiplyScalar(1.16);for(let C=0;C<g.p.length;C++){let R=g.v[C].crossVectors(S,Fo.subVectors(g.p[C],g.centroid));R.x+=v,R.y+=w,R.z-=b}for(let C=0;C<2;C++){let R=C?1:-1;g.v[ja[C]].addScaledVector(zr.set(R*2.8,1.65-R*u,u*2.5),.55+f),g.loose&&g.v[Ki[C]].add(zr.set(R*3.3,1.2+R*u*2.1,R*u*3.4).applyQuaternion(g.deck))}return i.fall=g,i.crash=d,i.speed=b,i.vx=y?0:v,i.vh=0,g}function dM(i,t,e,n){let{p:s,v:r}=t,o=t.loose?_d:Ja,a=t0(r),l=-1,c=0;for(let g=0;g<8;g++){for(let m=0;m<s.length;m++){let p=s[m],y=o[m]-p.y-t.clearance;if(y<=0)continue;let _=-r[m].y;_>c&&(c=_,l=m),p.y+=y;let v=e.p[m].x-p.x,b=e.p[m].z-p.z,w=Math.min(1,y*(m>=qh[0]?.68:.29)/Math.max(1e-5,Math.sqrt(v*v+b*b)));p.x+=v*w,p.z+=b*w}n0(t)}let u=-Br(r,zn).y,h=0;for(let g=0;g<s.length;g++)h=Math.max(h,o[g]-s[g].y-t.clearance),r[g].subVectors(s[g],e.p[g]).multiplyScalar(1/n);if(h>0)for(let g of s)g.y+=h;let f=t.contacts.at(-1).time,d=l>=0&&c>2.55&&t.age-f>=.125;if(t.grounded=l>=0&&!t.clearance,l>=0){let g=F((c-1)*.086,.18,1),m=Br(r,zn).y,p=d&&u>1?u*(.26+.23*t.severity)+.47*g:m,y=Math.max(-u,Math.min(4.3,1.22+.58*Math.max(0,u))),_=Math.min(y,Math.max(p,m))-m;for(let v of r)v.y+=_;d&&(t.contacts=[...e.contacts,r0(i,t,l,g)],t.bounces++)}let x=t0(r);if(x>a){Br(r,zn);let g=(t.loose?Vh:e0)*zn.lengthSq(),m=Math.sqrt(Math.max(0,a-g)/Math.max(1e-6,x-g));for(let p of r)p.sub(zn).multiplyScalar(m).add(zn)}}function pM(i,t,e){let n=i.pipe;if(n.skidFrom!=null){n.slideToWall(i);return}let s=n.direction,r=t*s;n.q+=t*e,n.speed=r;let{x:o,h:a,angle:l}=Li(n.q);n.angle=l,n.energy=r*r/(2*se)+a-Ft.radius,i.x=o+n.offset,i.h=a,i.vx=s*r*Math.cos(l),i.vh=s*r*Math.sin(l)}var xd=new ri,Ka=new ri,yd=new ri;function mM(i,t,e,n){if(!i.loose||!n||e<1)return;xd.set(t.z/e,0,-t.x/e),Br(i.p,yd);let s=0,r=0;for(let u=0;u<i.p.length;u++)Ka.crossVectors(xd,Fo.subVectors(i.p[u],yd)),s+=$e[u]*Ka.lengthSq(),r+=$e[u]*Ka.dot(i.v[u]);let o=r/s,a=(.4+.32*i.severity)*Vh*n/s,l=Math.sqrt(o*o+Vh*n*(2*e-n)/s),c=Math.min(a,Math.min(l,12,e*1.36)-o);if(!(c<=0))for(let u=0;u<i.p.length;u++)Ka.crossVectors(xd,Fo.subVectors(i.p[u],yd)),i.v[u].addScaledVector(Ka,c)}function gM(i,t,e){let n=i.fall,s=Br(t.v,zn),r=Math.hypot(s.x,s.z),o=t.grounded?Math.max(0,Math.cos(t.bank)):0,a=o*(5.4+.11*r),l=r?Math.max(0,1-a*e/r):0;mM(t,s,r,r*(1-l));let c=s.x*l,u=F(-s.z*l,0,32);if(i.pipe&&i.pipe.skidFrom==null){let y=i.pipe.direction,_=(i.pipe.ending?-1.1:Ft.flat)-i.pipe.q*y;c=y*F(c*y,0,Math.max(0,_/e))}if(!i.pipe&&i.course.megaPark)for(let y of i.course.gaps)y.s>=i.s&&(u=Math.min(u,Math.sqrt(18*Math.max(0,y.s-i.s-.55))));let h=o*(1+12/(1+r*r*.12)),f=Math.exp(-e*(.23+h)),d=u*e,x=c*e;for(let y=0;y<t.p.length;y++){let _=t.p[y],v=t.v[y];_.x-=s.x*e,_.z-=s.z*e,v.x=(v.x-s.x)*f+c,v.y=(v.y-s.y)*f+s.y,v.z=(v.z-s.z)*f-u,v.clampLength(0,46)}let g=i.x,m=i.h;if(i.speed=u,i.s+=d,i.pipe)pM(i,c,e);else{let y=i.x+x*Math.cos(t.bank);if(i.x=F(y,-i.course.half+.05,i.course.half-.05),Math.abs(y)>i.course.half-.05)for(let _ of t.v)_.x-=c*1.25;i.vx=(i.x-g)/e}let p=s0(i,t,e);if(!i.pipe){if(n.clearance>0){let y=0,_=t.loose?_d:Ja;for(let v=0;v<t.p.length;v++)y=Math.max(y,_[v]-t.p[v].y);i.h-=y;for(let v of t.p)v.y+=y}t.clearance=i.h-p>(n.clearance?.08:.18)?i.h-p:0,i.h=p+t.clearance}t.distance=n.distance+Math.hypot(i.x-g,i.h-m,d),t.centroid=Br(t.p,new ri)}var Za=.55;function xM(i,t,e){let n=(.55*e)**2,s=t.grounded&&!t.clearance&&i.pipe?.skidFrom==null&&i.speed<.18&&Math.hypot(i.vx,i.vh)<.18&&t.p.every((r,o)=>r.distanceToSquared(i.fall.p[o])<n);if(t.quiet=s?(t.quiet||0)+e:0,t.quiet>=.1){t.stoppedAt=t.age,t.duration=t.age+Za+.24+.17*t.severity;for(let r of t.v)r.set(0,0,0);i.speed=i.vx=i.vh=0,i.pipe&&(i.pipe.speed=0)}else t.duration=Math.max(t.duration,t.age+Za+.42)}function yM(i,t){let e=i.fall;if(!e.stoppedAt||i.crash>=Za||!i.crash)return;let n=Ct(i.crash/Za),s=n/(t.recovery?.weight??1);Fr.update(i,2);let r=Fr.rig.getWorldQuaternion(new Ie).premultiply(vd.copy(e.surface).invert()),o=(t.recovery?.deck||e.deck).clone().slerp(r,1-s),a=t.recovery?.body.clone()||e.deck.clone().invert().multiply(e.body);if(a.slerp(Fr.body.quaternion,1-s),e.recovery={weight:n,deck:o,body:a},e.loose){let l=t.recovery?.from||t.loose;e.recovery.from=l,e.loose=jg(l,t.loose,Fr.deck,n,s)}}function vM(i,t,e){let n={...t,age:t.age+e,p:t.p.map(l=>l.clone()),v:t.v.map(l=>l.clone()),deck:t.deck.clone(),body:t.body.clone(),surface:t.surface.clone()},s=se*Math.cos(n.pitch),r=i.pipe&&Math.abs(n.bank)>.001&&i.pipe.skidFrom==null?i.pipe.speed**2/Ft.radius:0,o=zr.set(-s*Math.sin(n.bank),-s*Math.cos(n.bank)-r,se*Math.sin(n.pitch)),a=Math.exp(-.36*e);for(let l=0;l<n.p.length;l++)n.v[l].multiplyScalar(a).addScaledVector(o,e),n.p[l].addScaledVector(n.v[l],e);return dM(i,n,t,e),gM(i,n,e),xM(i,n,e),n}function a0(i,t){let e=i.fall,n=e.stoppedAt?{...e,age:e.age+t}:vM(i,e,t);i.fall=n,i.crash=Math.max(0,n.duration-n.age),e.loose&&i.crash>=Za&&(n.loose=Jg(i,e.loose,n.age,t)),i.shield=Math.max(i.shield,i.crash+.75),i.turn=Xt(i.turn,0,6,t),i.squat=.78*Ct(F((.62-i.crash)/.32,0,1)),i.rebound=0,yM(i,e),n.bounces>e.bounces&&(n.impacts=n.loose?[...n.impacts,n.contacts.at(-1)]:n.contacts),n.loose&&n.loose.contacts!==e.loose.contacts&&(n.impacts=[...n.impacts,n.loose.contacts.at(-1)]);for(let s=e.impacts.length;s<n.impacts.length;s++)i.emit("tumble",n.impacts[s]);i.crash||(i.fall=null,i.vh=i.pipe?i.vh:0,i.impact=.19)}var l0=5.8,Md=6,c0=8,Bo=class{constructor(t,e=()=>{},n="chill"){this.course=t,this.difficulty=Qn.includes(n)?n:"chill",this.pipe=t.pipe?new eo(t):null,this.flow=t.city?nm():null,this.emit=e,this.time=0,this.x=this.s=this.h=this.vx=this.vh=0,this.speed=this.boardSpeed=11,this.steer=this.tuck=this.brake=this.turn=this.pump=0,this.tour=0,Es(this),this.squat=0,this.rebound=0,this.air=this.grind=this.rail=this.ramp=null,this.crash=this.shield=this.impact=this.boost=0,this.fall=null,this.balance=null,this.fallReason="",this.energy=this.rush=this.combo=this.chain=this.score=0,this.stats={best:0,jumps:0,tricks:0,spins:0,flips:0,grabs:0,airTime:0,rails:0,railTricks:0,rings:0,bolts:0,crashes:0,saves:0,perfectLandings:0,specials:0,rushes:0,bestName:"",bestMove:0,bestList:[],combo:0,boosts:0,topSpeed:0},this.parkStats=t.megaPark?{loops:0,spirals:0,gold:0,gaps:0,perfect:0}:null,this.finished=!1,this.tail=0,this.taps=Object.fromEntries(["jump",...cr].map(s=>[s,0])),this.collected=new Set,this.first=0,this.bankLock=0,this.bank={pool:0,links:0,queued:!1,best:0,total:0,count:0},this.lastName="",this.stale=0,this.spent=Object.fromEntries(cr.map(s=>[s,!1])),this.lastBolt=-50,this.boltStreak=0}get endless(){return!!this.flow||!!this.pipe?.endless}get bankMultiplier(){return Math.min(c0,this.bank.links)}get atStake(){return this.bank.pool*this.bankMultiplier+(this.flow?.pot||0)}settleBank(t="manual"){let e=this.bank,n=this.atStake,s=e.links;Fl(this,t==="miss"),e.pool=e.links=0,e.queued=!1,n&&(t==="miss"?this.emit("bankLost",{pts:n,links:s}):(this.score+=n,e.total+=n,e.best=Math.max(e.best,n),e.count++,this.emit("banked",{pts:n,links:s,reason:t})))}press(t,e){if(!(this.finished||this.crash)){if(this.balance&&(t==="left"||t==="right")){Ku(this.balance,t==="left"?-1:1);return}if(this.air&&lr(this)&&(t==="down"&&Tp(this,cr.some(n=>e?.[n])),cr.includes(t)&&Hu(this.air,this.remainingAir)),t==="bank"){this.flow?.pot?this.settleBank():this.air||this.rail||this.balance?this.bank.queued=!this.bank.queued:this.settleBank();return}if(t==="grind"){this.pipe?.multi?this.pipe.requestRail(this):this.flow&&(this.flow.armed=!this.flow.armed);return}if(t==="jump"&&this.rail?.bridge&&(this.grind.hopOnJump=e&&!!e.grind),t==="jump"&&this.air?.approach){this.air.charged||this.emit("railCharge"),this.air.charged=!0;return}if(this.pipe&&(t==="left"||t==="right")&&this.pipe.steer(this,t==="left"?-1:1),t in this.spent&&(this.spent[t]=!1),!(t==="jump"&&this.air&&(this.air.boosted||this.remainingAir<.065))){if(this.air&&(ws[t]||t==="wild")){if(this.difficulty==="pro"&&this.air.special)return;this.air.queue.length<(lr(this)?1:4)&&this.air.queue.push(t)}else if(t in this.taps){let n=this.air&&["front","flip","spin"].includes(t),s=this.pipe&&!this.air&&!this.rail&&this.pipe.sweetSpot;this.taps[t]=t==="jump"?.16:s?1.45:n?this.difficulty==="pro"?.12:.83:.37}}}}gradeAt(t){let e=this.course;return .5*(e.slope(t+1)-e.slope(t-1))}get velocity(){return Math.round(this.boardSpeed*3.6)}get timer(){return this.chain/l0}get multiplier(){return Math.max(1,this.combo)*(this.rush?2:1)}get remainingAir(){if(!this.pipe)return this.h<=0&&this.vh<=0?0:this.air?.remaining??0;let t=this.h-Ft.radius;return(this.vh+Math.sqrt(Math.max(0,this.vh*this.vh+2*se*t)))/se}gain(t){this.rush>0||this.finished||(this.energy=Math.min(1,this.energy+t),this.energy>=1&&(this.rush=Md,this.stats.rushes++,this.energy=0,this.emit("rush")))}award(t,e,n={}){n.plain||(this.combo=Math.min(this.pipe||this.flow?10:5,this.combo+1),this.chain=l0),this.stats.best=Math.max(this.stats.best,this.combo);let s=Math.round(e*this.multiplier);if(this.score+=s,n.wall&&n.moves&&(this.pipe.points+=s,this.pipe.bestPoints=Math.max(this.pipe.bestPoints,this.pipe.points)),s>this.stats.bestMove&&(this.stats.bestMove=s,this.stats.bestName=t,this.stats.bestList=n.parts||[t]),this.emit("score",{name:t,pts:s,multiplier:this.multiplier,...n}),n.wall&&n.moves){let r=n.wall.count;(r===3||r%5===0||r===this.pipe.walls)&&this.emit("linked",n.wall)}}launch(t,e,n=!1,s=null){this.balance&&this.saveSlide(),this.rail=this.grind=this.ramp=null,this.air=Hl(t,n),Vu(this.air),this.air.velocity=e,this.vh=e,this.pipe||(this.across=this.along=0,Ju(this)),this.taps.jump=0,this.impact=0,s?this.emit("railPop",s):(this.stats.jumps++,this.emit("jump",{kind:t,pop:n}))}airBoost(){let t=this.air;if(!t||t.approach||t.boosted||t.t<.1||this.remainingAir<.065)return;t.boosted=!0,t.kickTime=t.t,this.pipe&&this.vh<0&&(t.recoveryAngle=this.pipe.angle),this.taps.jump=0;let e=this.pipe?Ft.radius+Ft.boostedMax:t.gap?47:t.kind==="xl"?21:14.8,n=Math.sqrt(Math.max(0,2*se*(e-this.h))),s=this.vh;this.vh=Math.max(this.vh,Math.min(n,Math.max(7.35,this.vh+4.25))),this.vh>s&&(Vu(t),this.pipe||Ju(this)),this.stats.boosts++,this.emit("airBoost")}countTricks(t){this.stats.spins+=t.spin.count,this.stats.flips+=t.flip.count,this.stats.grabs+=t.grabs.length,this.stats.specials+=t.tricks.length}land(t=null){let e=this.air,n=e.combo;if(this.flow&&!n&&!e.pop&&e.t<.48&&!this.pipe&&!e.gap){this.air=null,this.vh=0;return}let s=Bp(this,t);this.pipe||(e.normal=s.normal);let r=Lp(this,s,t);if(Ln(r)){this.wipeout(r);return}let o=r!=="skid"&&Math.abs(s.angle)<Wl&&!e.flip.duration&&!e.spin.duration&&!e.special,a=r==="perfect";if(Op(this,s,o,a),this.vh=0,this.air=null,this.emit("land",{clean:o,perfect:a,sliding:!!this.balance,impact:this.impact,normal:s.normal}),this.balance){this.yaw=(this.pipe?0:Math.atan2(this.vx,this.speed))+this.balance.angle,this.emit("skid");return}this.scoreLanding(e,o,a)}saveSlide(){let t=this.balance;this.balance=null,this.yaw=this.pipe?0:Math.atan2(this.vx,this.speed),this.stats.saves++;let e=Math.round(t.start*180/Math.PI);this.scoreLanding(kp(t),!1,!1,e),this.emit("save",{angle:e,corrected:t.corrected})}scoreLanding(t,e,n,s=0){let r=t.spin.count,o=t.flip.count,a=t.combo;n&&this.stats.perfectLandings++;let l=ca(t),c=l.join(" + "),u=Yu(t);this.countTricks(t),this.stats.railTricks+=t.entry?.railMoves??t.entry?.count??0,this.stats.tricks+=a,this.stats.combo=Math.max(this.stats.combo,a);let h=a>0&&c!==this.lastName;t.entry?.stunt&&(this.stats.rails++,t.entry.stunt.secret?(this.flow.secrets++,this.flow.discovered|=1<<t.entry.stunt.route,t.entry.shortcut&&this.flow.shortcuts++):this.parkStats[t.entry.stunt.loop?"loops":"spirals"]++,t.entry.sweet&&this.parkStats.gold++),t.gap&&(this.parkStats.gaps++,t.rings===3&&this.parkStats.perfect++);let f=!!s&&!a,d=this.pipe?.link(this,t,e,h,f);if(this.flow&&sm(this,t,f),!d&&!this.parkStats&&(r&&(this.spent.spin=!0),o&&(this.spent.flip=this.spent.front=!0),t.grip&&(this.spent.grab=!0),t.tricks.length)){this.spent.wild=!0;for(let p of t.tricks)this.spent[p.id]=!0}this.stale=a&&!h?Math.min(3,this.stale+1):0;let x=d?d.scale:t.kind==="ollie"?.36:t.kind==="bank"?.78:1,g=t.gap?t.rings*350+(t.rings===3?1250:0):t.hoop?350:0,m=Math.round(x*(t.t*62+(d?d.bonus:t.pop?140:0)+g+Vl(t))*(h?1.28:1-this.stale*.17)*(e?1.13:1)*(n?1+ar:1));e&&a>0&&(this.pump=Math.min(3.1,1.2+a*.31)),(d||a||t.pop||t.kind==="ramp"||t.kind==="mega"||t.kind==="xl"||t.hoop)&&(this.award(u,m,{parts:l,moves:a,style:h,clean:e,perfect:n,saved:s,wall:d,plain:f||!a&&(!!this.flow||!!d||!t.hoop&&!t.pop),ring:t.hoop,gap:t.gap,rings:t.rings,stunt:t.entry?.stunt,gold:t.entry?.sweet,time:t.t+(t.entry?.airTime||0),pop:t.pop}),this.gain(x*(.035+Math.min(4,a)*.043+(h?.04:0)+(t.hoop?.05:0))),this.lastName=c),this.flow&&Mp(this,t),a>0?(this.bank.pool+=Math.round(m/c0),this.bank.links++,this.bank.queued&&this.settleBank("landing")):f?this.bank.queued&&this.settleBank("landing"):this.settleBank("miss")}exitRail(t){let e=this.rail,n=this.grind;this.award(e.curve?"Rainbow slide":"Boardslide",155+24*(this.s-e.s)),this.gain(.2),this.stats.rails++;let s=(Di(e,this.s+.15)-Di(e,this.s-.15))/.3,r=t?F(this.speed*s*.42,-1.2,1.45):0;this.launch("rail",(t?7.9:4.5)+r,t),to(this.air,n)}slam(t){this.wipeout("obstacle",t)}wipeout(t,e=null){let n=this.pipe,s=this.flow?.moves||n?.moves||this.combo,r=!!this.air?.approach,o=this.atStake,a=t==="edge"?this.balance:null,l=t==="edge"?a?.angle??this.air?.catchAngle??0:0,c=o0(this,e,l);this.balance=null,Es(this),this.settleBank("miss"),this.flow&&(this.flow.moves=0,this.flow.armed=!1,this.flow.next=null,n&&this.flow.walls++),n&&(n.moves=n.points=n.streak=n.buffered=n.pop=0,n.pumped=n.armed=n.autoRail=!1,n.target=3.5),this.fallReason=t,this.shield=c.duration+.75,this.grind=this.rail=this.ramp=this.air=null,this.pump=this.rush=this.combo=this.chain=this.boost=0,this.bankLock=0;for(let u in this.taps)this.taps[u]=0;this.energy*=.6,this.stats.crashes++,c.info={reason:t,lost:s,rail:r,bonus:o,angle:Math.round((a?.start??Math.abs(l))*180/Math.PI),recover:a?a.needsTap?-a.side:0:null,severity:c.severity,duration:c.duration,detached:!!c.loose},this.emit("crash",c.info)}pickup(t){this.collected.add(t.key),t.type==="bolt"?(this.boltStreak=this.time-this.lastBolt<.62?this.boltStreak+1:0,this.lastBolt=this.time,this.stats.bolts++,this.score+=65*this.multiplier,this.emit("bolt",{seq:this.boltStreak%6,object:t,pts:65*this.multiplier}),this.gain(.047)):t.type==="hoop"?(this.air&&(this.air.hoop=!0,this.air.gap&&this.air.rings++),this.stats.rings++,this.emit("hoop",{object:t}),this.gain(.1)):t.type==="boost"&&(this.boost=2.8,this.score+=120*this.multiplier,this.emit("boost"),this.gain(.13))}step(t,e={}){if(this.finished){if(this.tail>2)return;this.tail+=t,this.s+=this.speed*t,this.speed=Xt(this.speed,0,1.7,t),this.vx=Xt(this.vx,0,7,t),this.pipe&&(this.pipe.speed=Math.abs(this.vx),this.turn=Xt(this.turn,0,7,t),this.pipe.angle=Xt(this.pipe.angle,0,7,t),this.pipe.crouch=Xt(this.pipe.crouch,0,7,t),this.x+=this.vx*t),this.h=Xt(this.h,this.course.bank(this.x,this.s),7,t),this.brake=Xt(this.brake,1,7,t);return}let n=this.course;this.time+=t;for(let d of cr)e[d]||(this.spent[d]=!1);this.air&&this.taps.jump&&this.airBoost(),this.pump*=Math.exp(-t*1.42),zp(this,t);let s=(this.balance||(this.pipe||this.parkStats)&&(this.air||this.rail))&&this.rush>0;this.rush=Math.max(s?.01:0,this.rush-t);for(let d of["boost","impact","bankLock","shield"])this[d]=Math.max(0,this[d]-t);!this.flow&&!this.pipe&&!this.air&&!this.rail&&!this.balance&&(this.chain=Math.max(0,this.chain-t),this.chain||(this.combo=0,this.bank.links&&this.settleBank("coast")));let r=this.crash?0:+!!e.right-+!!e.left,o=this.crash?0:e.axis??r;if(this.balance){let d=Dp(this.balance,r,t);d==="saved"?this.saveSlide():d==="edge"&&this.wipeout("edge")}let a=this.bankLock>0?-Math.sign(this.x):o;this.steer=Xt(this.steer,a,16,t),this.tuck=Xt(this.tuck,e.up&&!this.crash?1:0,10,t),this.brake=Xt(this.brake,e.down&&!this.crash?1:0,10,t),this.fall||this.advanceSpeed(e,t,a);let l=this.flow?na(this):0,c=this.s,u=n.center(this.s)+this.x,h=n.slope(this.s)+this.h;this.fall?a0(this,t):this.rail?.stunt?Gp(this,e,t):(this.air?.approach?tm(this,this.air.approach,t):this.rail?.bridge?this.s=Math.min(this.rail.s+this.rail.len,this.s+this.speed*t):this.air&&!this.pipe?Yp(this,a,t):this.s+=this.speed*t,this.score+=(this.s-c)*1.5,this.pipe?this.pipe.step(this,e,t):this.park(e,t,c));let f=Math.hypot(n.center(this.s)+this.x-u,n.slope(this.s)+this.h-h,this.s-c);this.boardSpeed=this.fall?.stoppedAt?0:Xt(this.boardSpeed,f/t,16,t),this.stats.topSpeed=Math.max(this.velocity,this.stats.topSpeed);for(let d in this.taps)this.taps[d]=Math.max(0,this.taps[d]-t);this.flow?(this.flow.distance+=na(this)-l,!this.fall&&!this.balance&&om(this,e,t)):!this.fall&&!this.balance&&(this.pipe?this.pipe.done:this.s>=n.length&&!this.air)&&(this.settleBank("finish"),this.finished=!0,this.score=Math.round(this.score),this.emit("finish"))}advanceSpeed(t,e,n){if(this.rail?.bridge||this.rail?.stunt||this.air?.approach)return;let s=this.course;if(this.pipe&&!(this.flow&&this.pipe.ending)){let r=(s.city?.speed??s.speed)+this.tuck*2.5-this.brake*4+(this.rush?2:0);this.speed=Xt(this.speed,r,this.air?.24:1.3,e)}else{if(this.air)return;if(this.rail||this.pipe){let r=s.speed+this.tuck*4-this.brake*10+(this.rush?6:this.boost?5:0)+this.pump;this.speed+=F((r-this.speed)*(this.rush||this.boost||t.down?3.3:1.18),-18,12)*e}else Up(this,n,e)}}park(t,e,n){let s=this.course;if(this.rail)this.x=Xt(this.x,this.rail.x,23,e),this.vx=0,this.h=Math.min(this.h+17*e,Di(this.rail,this.s)),Qr(this,t,e),(this.taps.jump||this.s>this.rail.s+this.rail.len)&&this.exitRail(!!this.taps.jump);else if(!this.air){if(this.flow)for(let u of s.routes){if(u.s<n||u.s-this.s>Cl)continue;let h=u.hand;this.x*h>9&&this.vx*h>0&&(this.vx=h*Math.min(this.vx*h,Math.max(0,(13.45-this.x*h)*5)))}this.x=F(this.x+this.vx*e,-s.half,s.half)}let r=F(this.vx/13,-1,1);this.turn=Xt(this.turn,this.air?r:.73*r+.27*this.edge,12,e);let o=s.objects;for(;o[this.first]?.s<this.s-32;)this.first++;let a=s.bank(this.x,this.s),l=null,c=a;for(let u=this.first;u<o.length;u++){let h=o[u],f=h.s-this.s,d=Math.abs(h.x-this.x);if(f>(s.megaPark?34:25))break;if(!this.collected.has(h.key)){if(h.type==="stunt"&&!this.rail&&f<=19&&n<=h.s){if(f<=0&&d<4.5&&this.h<=.25){Vp(this,h);return}}else if(h.gap&&h.type==="ramp"&&f<=0&&n<=h.s&&this.air?.gap!==h.gap){if(Wp(this,h,this.ramp?.pop||this.taps.jump>0),this.fall)return;l=null}else if(h.type==="ramp"&&!this.rail&&n<=h.s){let x=Dl(h,this.s,this.x,a);x>c&&(c=x,l=h)}else if(h.type==="rail"&&!this.rail){let x=kl(h,this.s,this.x,this.h,this.vh);if(x===null)continue;if(this.balance&&this.saveSlide(),this.air&&this.land(h),this.crash)return;Es(this),this.rail=h,this.grind=Ts(),this.ramp=null,this.h=Math.min(this.h+17*e,x),this.collected.add(h.key),this.emit("rail")}else if(h.type==="bolt"&&d<1.52&&Math.abs(f)<1.05&&Math.abs(this.h+.95-h.h)<1.85)this.pickup(h);else if(h.type==="hoop"&&this.air&&Math.abs(f)<.72&&Math.hypot(d,this.h+.9-h.h)<h.radius+.55)this.pickup(h);else if(h.type==="boost"&&f<=0&&f>-h.len&&d<=h.w/2&&this.h<.5)this.pickup(h);else if((h.type==="pine"||h.type==="log")&&!this.shield&&!this.rush&&Math.abs(f)<1&&d<h.radius&&this.h<h.height){this.slam(h),this.collected.add(h.key);return}}}if(l&&l.s<=this.s&&!this.rail){if(!this.air||this.h<=c){if(this.air&&this.land(l),this.crash)return;Np(this,l,c)}c=a,l=null}if(!(this.air&&(Gl(this,t,e),this.h<=c&&(this.h=c,this.land(l),this.fall)))&&!this.air&&!this.rail){if(this.s>=s.length&&!this.flow)return;if(s.city&&this.s>=s.pipeStart){this.h=c,this.ramp=null;return}this.h>c+.28?this.launch("bank",3.7):(fa(this,c,l),l?Zu(this,l):(this.ramp=null,!this.bankLock&&this.x*this.vx>0&&Math.abs(this.x)>=s.half-.012?Fp(this):!this.balance&&this.taps.jump&&Hp(this)))}}};var Yh=new Uint8Array(4096);for(let i=0;i<Yh.length;i++){let t=i/(Yh.length-1);Yh[i]=Math.round(255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055))}var Oo=i=>Yh[Math.min(4095,i*4095|0)],Vn=(i,t,e)=>4278190080|e<<16|t<<8|i,on=(i,t,e)=>i+((t-i)*e>>8)&255,Sd=(i,t,e)=>{let n=document.createElement("canvas");n.width=t,n.height=e;let s=n.getContext("2d",{willReadFrequently:!0});return s.imageSmoothingQuality="high",s.drawImage(i,0,0,t,e),new Uint32Array(s.getImageData(0,0,t,e).data.buffer)},wd=new ge,h0=new ge,u0=new ge,_M=new Kt,f0=new U,tl=new U,d0=new ee,zo=class{constructor(t){this.ctx=t.getContext("2d",{alpha:!1}),this.canvas=t,this.cache=new WeakMap,this.indexed=new WeakMap,this.info={render:{calls:0,triangles:0,frame:0}},this.translucent=[],this.opaque=[],this.frustum=new Os,this.bounds=new en,this.draw=e=>{if(e.isMesh)if(Object.hasOwn(e,"onBeforeRender")&&e.onBeforeRender(this,null,this.camera),e.isInstancedMesh)for(let n=0;n<e.count;n++)e.getMatrixAt(n,wd),h0.multiplyMatrices(e.matrixWorld,wd),e.instanceColor&&e.getColorAt(n,d0),this.mesh(e,h0,e.instanceColor?d0:e.material.color,e.geometry.attributes.fade?.array[n]);else this.mesh(e,e.matrixWorld,e.material.color)}}setSize(t,e){this.width===t&&this.height===e||(this.canvas.width=this.width=t,this.canvas.height=this.height=e,this.image=this.ctx.createImageData(t,e),this.buffer=new Uint32Array(this.image.data.buffer),this.depth=new Float32Array(t*e),this.radial=new Float32Array(t),this.edgeLo=new Uint16Array(e),this.edgeHi=new Uint16Array(e),this.sky=null)}backdrop(t){let e=this.width,n=this.height,s=Math.ceil(e/t.repeat.x),r=Math.ceil(n/t.repeat.y);(this.sky!==t.image||this.skyVersion!==t.version||this.sw!==s||this.sh!==r)&&(this.skyVersion=t.version,this.sky=t.image,this.skyData=Sd(this.sky,s,r),this.sw=s,this.sh=r);let o=F(Math.round(s*t.offset.x),0,s-e),a=Math.round(r*(1-t.offset.y-t.repeat.y));this.skyStart=o+a*s;let l=Math.min(n,r-a);for(let c=0;c<l;c++){let u=o+Math.max(0,c+a)*s;this.buffer.set(this.skyData.subarray(u,u+e),c*e)}this.buffer.fill(Vn(this.fr,this.fg,this.fb),l*e)}horizon(t,e){let{width:n,height:s,buffer:r,depth:o,focal:a,sw:l,sh:c,skyData:u,skyStart:h}=this,f=this.horizonZ,d=this.radial,x=t*t,g=e*e;for(let m=0;m<n;m++)d[m]=((m-n*.5)/a)**2;for(let m=0;m<s;m++){let p=this.edgeLo[m],y=this.edgeHi[m];if(p>=y)continue;let _=h+m*l;if(_<0||_+n>l*c)continue;let v=1+((m-s*.5)/a)**2;for(let b=p,w=n*m+p;b<y;b++,w++){let E=o[w];if(!E||E>=f)continue;let P=v+d[b],M=E*E;if(P<=x*M)continue;let S=u[_+b];if(P>=g*M){r[w]=S;continue}let C=(Math.sqrt(P)/E-t)/(e-t),R=Math.round(256*C*C*(3-2*C)),L=r[w];r[w]=Vn(on(L&255,S&255,R),on(L>>8&255,S>>8&255,R),on(L>>16&255,S>>16&255,R))}}}render(t,e){t.updateMatrixWorld(),e.updateMatrixWorld(),this.info.render.frame++,this.info.render.calls=0,this.info.render.triangles=0,this.camera=e,this.frustum.setFromProjectionMatrix(wd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),this.focal=e.projectionMatrix.elements[5]*.5*this.height,this.fr=Oo(t.fog.color.r),this.fg=Oo(t.fog.color.g),this.fb=Oo(t.fog.color.b),this.near=t.fog.near,this.span=t.fog.far-t.fog.near,this.backdrop(t.background),this.depth.fill(0);let n=t.children.find(r=>r.isDirectionalLight);f0.copy(n.position).normalize().transformDirection(e.matrixWorldInverse);let s=t.userData.horizon;this.opaque.length=this.translucent.length=0,this.horizonZ=s?Math.hypot(1,.5*this.width/this.focal,.5*this.height/this.focal)/s.x:0,this.edgeLo.fill(this.width),this.edgeHi.fill(0),t.traverseVisible(r=>{if(!r.isMesh||r.frustumCulled&&!this.frustum.intersectsObject(r))return;let o=0;if(s&&r.frustumCulled&&!r.isInstancedMesh&&r.geometry.attributes.position.count>480){r.geometry.boundingBox||r.geometry.computeBoundingBox();let a=this.bounds.copy(r.geometry.boundingBox).applyMatrix4(r.matrixWorld);if(o=a.distanceToPoint(e.position),o>s.y||!this.frustum.intersectsBox(a))return}r.material.transparent?this.translucent.push(r):(r.userData.softwareDistance=o,this.opaque.push(r))}),this.opaque.sort((r,o)=>r.userData.softwareDistance-o.userData.softwareDistance);for(let r of this.opaque)this.draw(r);s&&this.horizon(s.x,s.y),this.horizonZ=0;for(let r of this.translucent)this.draw(r);this.ctx.putImageData(this.image,0,0)}mesh(t,e,n,s=1){let r=t.geometry,o=t.material;this.additive=o.blending===yn,r.index&&(this.indexed.has(r)||this.indexed.set(r,r.toNonIndexed()),r=this.indexed.get(r));let a=r.attributes.position.array,l=r.attributes.color?.array,c=r.attributes.uv?.array,u=r.attributes.normal?.array,h=u0.multiplyMatrices(this.camera.matrixWorldInverse,e).elements,f=!!(u&&o.isMeshLambertMaterial),d=o.side===Ni,x=o.userData.finishes,g=o.userData.lamp,m=f?_M.getNormalMatrix(u0).elements:null;if(this.info.render.calls++,this.info.render.triangles+=a.length/9,this.texture=null,this.raw=!!o.map?.isDataTexture,this.mask=!!o.userData.mask,this.opacity=o.opacity*s,this.depthWrite=o.depthWrite,this.alphaTest=o.alphaTest*255,this.snow=!1,this.mipScale=0,o.map?.isDataTexture&&c){let{width:R,height:L,data:N}=o.map.image;this.tw=R,this.th=L,this.cache.has(N)||this.cache.set(N,new Uint32Array(N.buffer)),this.texture=this.cache.get(N)}else if(o.map&&c){let R=o.map.image;this.snow=o.map.wrapS===Ns,this.mipScale=o.userData.mipScale||0;let L=this.snow?512:R.width,N=this.snow?512:R.height;if(!this.cache.has(R)){let G=this.snow||this.mipScale?[512,256,128].map(O=>Sd(R,O,O)):Sd(R,L,N);if(this.snow)for(let O of G)for(let J=0;J<O.length;J++){let V=O[J],j=F(((V&255)-170)*.54+((V>>8&255)-170)*.19+((V>>16&255)-170)*.41|0,-47,14);O[J]=j+(j*.81|0)*256+(j*.6|0)*65536}this.cache.set(R,G)}(this.snow||this.mipScale)&&(this.mips=this.cache.get(R)),this.texture=this.snow||this.mipScale?this.mips[0]:this.cache.get(R),this.tw=L,this.th=N}let p=this.snow?.002:f?.78:x?1.3:.52,y=n.r,_=n.g,v=n.b,b=this.width,w=this.height,E=b*.5,P=w*.5,M=this.focal,S=E/M,C=P/M;for(let R=0,L=0;R<a.length;R+=9,L+=6){let N=a[R],G=a[R+1],O=a[R+2],J=a[R+3],V=a[R+4],j=a[R+5],rt=a[R+6],ft=a[R+7],Dt=a[R+8],Gt=-h[2]*N-h[6]*G-h[10]*O-h[14],zt=-h[2]*J-h[6]*V-h[10]*j-h[14],gt=-h[2]*rt-h[6]*ft-h[10]*Dt-h[14];if(Gt<=.08&&zt<=.08&&gt<=.08||Gt>238&&zt>238&&gt>238)continue;let q=h[0]*N+h[4]*G+h[8]*O+h[12],Z=h[0]*J+h[4]*V+h[8]*j+h[12],dt=h[0]*rt+h[4]*ft+h[8]*Dt+h[12];if(q<-S*Gt&&Z<-S*zt&&dt<-S*gt||q>S*Gt&&Z>S*zt&&dt>S*gt)continue;let Nt=h[1]*N+h[5]*G+h[9]*O+h[13],At=h[1]*J+h[5]*V+h[9]*j+h[13],Wt=h[1]*rt+h[5]*ft+h[9]*Dt+h[13];if(Nt<-C*Gt&&At<-C*zt&&Wt<-C*gt||Nt>C*Gt&&At>C*zt&&Wt>C*gt)continue;let ce=Gt<=.08||zt<=.08||gt<=.08,D=1/Gt,jt=1/zt,Ut=1/gt,kt=E+q*M*D,vt=P-Nt*M*D,It=E+Z*M*jt,lt=P-At*M*jt,Bt=E+dt*M*Ut,Ee=P-Wt*M*Ut,ue=(It-kt)*(Ee-vt)-(Bt-kt)*(lt-vt);if(!ce&&(d?ue>-p:Math.abs(ue)<p))continue;let I=1;if(f){let K=u[R]+u[R+3]+u[R+6],tt=u[R+1]+u[R+4]+u[R+7],wt=u[R+2]+u[R+5]+u[R+8];tl.set(m[0]*K+m[3]*tt+m[6]*wt,m[1]*K+m[4]*tt+m[7]*wt,m[2]*K+m[5]*tt+m[8]*wt).normalize(),ue>0&&tl.negate(),I=.48+.22*tl.y+.82*Math.max(0,tl.dot(f0))+.2*Math.max(0,-tl.z)}let T=y*I,z=_*I,$=v*I;l&&(this.snow||this.mipScale&&!x?(T*=(l[R]+l[R+3]+l[R+6])/3,z*=(l[R+1]+l[R+4]+l[R+7])/3,$*=(l[R+2]+l[R+5]+l[R+8])/3):(T*=l[R],z*=l[R+1],$*=l[R+2]));let et=(Gt+zt+gt)/3;if(g){let K=Math.hypot((q+Z+dt)/3,(Nt+At+Wt)/3,et);if(K>=100)continue;this.opacity=F((100-K)/48,0,1)}let Y=F((et-this.near)/this.span,0,1),St=Y*Y*(3-2*Y),st=Math.round(Oo(T)*(1-St)+this.fr*St),mt=Math.round(Oo(z)*(1-St)+this.fg*St),bt=Math.round(Oo($)*(1-St)+this.fb*St);if(this.red=st,this.green=mt,this.blue=bt,this.fill=this.snow?Vn(Math.min(st,241),Math.min(mt,244),Math.min(bt,247)):Vn(st,mt,bt),this.useTex=!!this.texture&&(!this.snow||et<53)&&(!x||c[L]>0&&et<55),this.useTex&&this.snow){let K=et>28?2:et>14?1:0;this.tw=512>>K,this.texture=this.mips[K]}if(this.useTex&&this.mipScale){let K=et/this.mipScale,tt=K>47?2:K>24?1:0;this.tw=512>>tt,this.texture=this.mips[tt]}if(this.texFog=this.useTex&&!this.snow?St:0,ce){let K=[[q,Nt,Gt,c?.[L]||0,c?.[L+1]||0],[Z,At,zt,c?.[L+2]||0,c?.[L+3]||0],[dt,Wt,gt,c?.[L+4]||0,c?.[L+5]||0]];this.clip(K);continue}this.useTex?this.tri(kt,vt,D,It,lt,jt,Bt,Ee,Ut,c[L]*D,c[L+1]*D,c[L+2]*jt,c[L+3]*jt,c[L+4]*Ut,c[L+5]*Ut):this.tri(kt,vt,D,It,lt,jt,Bt,Ee,Ut,0,0,0,0,0,0)}}clip(t){let e=[],n=t[2];for(let o of t){if(o[2]>.08!=n[2]>.08){let a=(.08-n[2])/(o[2]-n[2]);e.push(o.map((l,c)=>n[c]+a*(l-n[c])))}o[2]>.08&&e.push(o),n=o}let s=[],r=e.map(([o,a,l,c,u])=>(s.push(c/l,u/l),[this.width*.5+this.focal*o/l,this.height*.5-this.focal*a/l,1/l]));for(let o=2;o<r.length;o++)this.tri(...r[0],...r[o-1],...r[o],s[0],s[1],...s.slice(2*o-2,2*o+2))}tri(t,e,n,s,r,o,a,l,c,u,h,f,d,x,g){let m=s-t,p=r-e,y=a-t,_=l-e,v=m*_-y*p;if(Math.abs(v)<(this.snow?.002:.23))return;let b=Math.max(0,Math.ceil(Math.min(e,r,l)-.5)),w=Math.min(this.height,Math.ceil(Math.max(e,r,l)-.5));if(b>=w)return;if(Math.min(n,o,c)<this.horizonZ){let T=Math.max(0,Math.min(t,s,a)|0),z=Math.min(this.width,Math.ceil(Math.max(t,s,a)));for(let $=b;$<w;$++)T<this.edgeLo[$]&&(this.edgeLo[$]=T),z>this.edgeHi[$]&&(this.edgeHi[$]=z)}let E=((o-n)*_-(c-n)*p)/v,P=(m*(c-n)-y*(o-n))/v,M=t,S=e,C=this.width,R=0,L=0,N=0,G=0,O=this.useTex?this.texture:null,J=this.fr*this.texFog,V=this.fg*this.texFog,j=this.fb*this.texFog;O&&(R=((f-u)*_-(x-u)*p)/v,L=((d-h)*_-(g-h)*p)/v,N=(m*(x-u)-y*(f-u))/v,G=(m*(g-h)-y*(d-h))/v);let rt;e>r&&(rt=t,t=s,s=rt,rt=e,e=r,r=rt),r>l&&(rt=s,s=a,a=rt,rt=r,r=l,l=rt),e>r&&(rt=t,t=s,s=rt,rt=e,e=r,r=rt);let ft=(a-t)/(l-e),Dt=(s-t)/(r-e||1),Gt=(a-s)/(l-r||1),zt=this.fill,gt=this.depth,q=this.buffer,Z=this.tw,dt=this.th,Nt=this.snow,At=this.raw,Wt=this.opacity,ce=this.alphaTest,D=this.depthWrite,jt=this.red,Ut=this.green,kt=this.blue,vt=this.mipScale,It=Z-1,lt=this.mask,Bt=jt-J|0,Ee=Ut-V|0,ue=kt-j|0,I=Vn(J|0,V|0,j|0);for(let T=b;T<w;T++){let z=T+.5,$=t+(z-e)*ft,et=z<r?t+(z-e)*Dt:s+(z-r)*Gt,Y=Math.max(0,Math.ceil(Math.min($,et)-.5)),St=Math.min(C,Math.ceil(Math.max($,et)-.5));if(St<=Y)continue;let st=Y+.5-M,mt=z-S,bt=T*C+St,K=n+st*E+mt*P,tt=T*C+Y;if(!O&&Wt===1)for(;tt<bt;tt++,K+=E)gt[tt]<K&&(q[tt]=zt,gt[tt]=K);else if(O&&vt){let wt=u+st*R+mt*N,xt=h+st*L+mt*G;for(;tt<bt;tt++,K+=E,wt+=R,xt+=L){if(gt[tt]>=K)continue;let at=Z/K,Et=O[(wt*at&It)+(~(xt*at)&It)*Z];Et>>>24<100||(q[tt]=I+((Et&255)*Bt>>8)+((Et>>>8&255)*Ee&65280)+(((Et>>>16&255)*ue&65280)<<8),gt[tt]=K)}}else if(O&&At){let wt=u+st*R+mt*N,xt=h+st*L+mt*G;for(;tt<bt;tt++,K+=E,wt+=R,xt+=L){if(gt[tt]>=K)continue;let at=1/K,Et=Z*wt*at-.5,k=dt*xt*at-.5,nt=Et|0,ht=k|0,Mt=ht*Z+nt;if(Et<0||k<0||nt>=Z-1||ht>=dt-1)continue;let ot=O[Mt]>>>24,Q=O[Mt+1]>>>24,Pt=O[Mt+Z]>>>24,Zt=O[Mt+Z+1]>>>24;if(!(ot|Q|Pt|Zt))continue;let _e=Et-nt,fe=ot+(Q-ot)*_e,un=Pt+(Zt-Pt)*_e,Pi=(fe+(un-fe)*(k-ht))*Wt|0,$r=q[tt];q[tt]=Vn(on($r&255,jt,Pi),on($r>>8&255,Ut,Pi),on($r>>16&255,kt,Pi))}}else if(O&&lt){let wt=u+st*R+mt*N,xt=h+st*L+mt*G;for(;tt<bt;tt++,K+=E,wt+=R,xt+=L){if(gt[tt]>=K)continue;let at=Z/K,Et=(O[(wt*at&It)+(~(xt*at)&It)*Z]>>>24)*Wt|0;if(Et<3)continue;let k=q[tt];q[tt]=Vn(on(k&255,jt,Et),on(k>>8&255,Ut,Et),on(k>>16&255,kt,Et))}}else if(O&&Nt){let wt=u+st*R+mt*N,xt=h+st*L+mt*G;for(;tt<bt;tt++,K+=E,wt+=R,xt+=L){if(gt[tt]>=K)continue;let at=Z/K;q[tt]=zt+O[(wt*at&It)+(-xt*at&It)*Z],gt[tt]=K}}else{let wt=u+st*R+mt*N,xt=h+st*L+mt*G;for(;tt<bt;tt++,K+=E,wt+=R,xt+=L){if(gt[tt]>=K)continue;let at=255,Et=zt;if(O){let k=F(Z*wt/K|0,0,Z-1),nt=F(dt*(1-xt/K)|0,0,dt-1),ht=O[nt*Z+k];if(at=ht>>>24,!at||at<ce)continue;Et=Vn((ht&255)*(jt-J)/255+J|0,(ht>>8&255)*(Ut-V)/255+V|0,(ht>>16&255)*(kt-j)/255+j|0)}if(Wt!==1||at!==255){let k=q[tt],nt=at*Wt|0;this.additive?Et=Vn(Math.min(255,(k&255)+((Et&255)*nt>>8)),Math.min(255,(k>>8&255)+((Et>>8&255)*nt>>8)),Math.min(255,(k>>16&255)+((Et>>16&255)*nt>>8))):Et=Vn(on(k&255,Et&255,nt),on(k>>8&255,Et>>8&255,nt),on(k>>16&255,Et>>16&255,nt))}q[tt]=Et,D&&(gt[tt]=K)}}}}};function Td(i,t,e,n,s=1){let r=n==="body",o=n==="hood",a=n==="pants",l;for(let c=0;c<t.length;c++){let[u,h,f,d,x,g=0]=t[c],m=[];for(let y=0;y<=e;y++){let _=(y/e-.25)*Be,b=1+(Math.cos(5*_+c*2.2)*.024+Math.sin(3*_-c*1.72)*.047)*(r?.6:1),w=o?-.059*Math.cos(_):Math.sin(_*3+c*1.3)*.009*(r?1:3),E=[h*b*Math.sin(_),u+w,g+f*b*Math.cos(_)],P=1-(r?.21:.06)*Math.sin(_)**6,M=d*P;m.push({pos:E,value:M,u:y/e,v:x})}let p=(y,_)=>{if(r)return[_?.515+(y.u-.5)*.94:.012+y.u*.976,.985-y.v*.47];let v=s<0?1-y.u:y.u;return o?[.69+v*.29,.96-y.v*.38]:[(a?.51:.012)+v*.477,.488-y.v*.474]};if(l)for(let y=0;y<e;y++)for(let _ of[l[y],l[y+1],m[y+1],m[y+1],m[y],l[y]]){let v=_.value;i.vertex(_.pos,[v,v,v],p(_,y>=e/2))}if((r||o)&&(!c||c===t.length-1))for(let y=2;y<e;y++){let _=d*.71;for(let v of[m[0],m[c?y-1:y],m[c?y:y-1]])i.vertex(v.pos,[_,_,_],p(v,!1))}l=m}}function p0(i,t,e){let n=new Jt;Td(n,[[-.097,.217,.153,.32,1],[-.083,.259,.18,.69,.977],[-.062,.269,.183,1,.94],[.002,.26,.171,.72,.84],[.054,.271,.183,.99,.75],[.083,.258,.172,.84,.704],[.177,.252,.178,.99,.54],[.29,.259,.18,.96,.369],[.367,.265,.178,.83,.24],[.421,.253,.158,1,.15],[.48,.178,.136,.8,.078],[.527,.131,.126,.53,.01]],20,"body"),Td(n,[[.325,.077,.047,.36,.92,-.155],[.377,.183,.08,.71,.8,-.148],[.434,.221,.112,1,.59,-.143],[.467,.204,.113,.83,.4,-.144],[.515,.214,.121,1.06,.27,-.118],[.539,.189,.109,.86,.19,-.104],[.517,.17,.106,.34,.08,-.09]],16,"hood"),n.mesh(t,i);let s=new Jt;s.rings([[.464,.135,.118],[.542,.149,.135],[.59,.133,.128]],"#131a27",14);let r=(a,l)=>[a,l,-.189+a*a*1.22],o="#fffcf0";s.tri(r(.085,.156),r(.011,.24),r(-.054,.156),o),s.tri(r(-.017,.156),r(-.051,.21),r(-.094,.156),o),s.tri([.044,.154,-.191],[.011,.197,-.193],[-.021,.154,-.191],"#d74709");for(let a of[-1,1])s.pipe([a*.067,.48,.135],[a*.074,.398,.181],.004,"#142136",4),s.pipe([a*.074,.398,.181],[a*.074,.385,.185],.006,"#bcc5c9",4),s.pipe([a*.166,.133,.15],[a*.117,.017,.164],.005,"#321b18",4);s.mesh(e,i)}function Kh(i,t,e,n,s){let r=new Jt;return Td(r,s,12,n,e),r.mesh(t,i)}function m0(i,t,e,n){let s=Kh(i,e,n,"pants",[[-.22,.083,.092,.36,0],[.014,.141,.145,.55,.03],[.2,.146,.154,.79,.15],[.36,.143,.14,.96,.235],[.45,.141,.139,.93,.28],[.63,.143,.15,1,.36],[.82,.128,.128,.74,.44],[.94,.139,.139,1,.5],[1.14,.107,.107,.74,.54],[1.22,.069,.07,.55,.57]]),r=Kh(i,e,n,"pants",[[-.2,.083,.084,.46,.46],[-.047,.138,.134,.86,.52],[.125,.135,.133,1,.6],[.28,.119,.114,.76,.66],[.37,.133,.136,.95,.7],[.51,.13,.123,.88,.75],[.668,.136,.14,1,.84],[.76,.121,.13,.76,.89],[.87,.13,.14,.91,.95],[.91,.116,.128,.6,1]]),o=Kh(i,t,n,"sleeve",[[-.28,.036,.04,.86,0],[-.18,.091,.09,1,.04],[-.049,.116,.119,1,.097],[.15,.122,.118,.93,.18],[.26,.114,.114,1,.26],[.45,.111,.119,.91,.31],[.66,.104,.1,.98,.39],[.8,.109,.11,.89,.42],[.92,.1,.095,.83,.46],[1.1,.09,.09,.71,.51],[1.19,.06,.056,.55,.54]]),a=Kh(i,t,n,"sleeve",[[-.19,.051,.052,.45,.43],[-.06,.094,.085,.77,.48],[.08,.101,.097,.93,.51],[.22,.092,.095,.79,.58],[.37,.106,.11,1,.66],[.58,.095,.093,.96,.72],[.69,.093,.09,.77,.82],[.79,.098,.1,1,.89],[.95,.084,.08,.89,.96],[.985,.081,.076,.48,1]]);return{upper:o,lower:a,top:s,calf:r}}var gi="#101722",Sn="#171f34",Rd="#25344a",Ed="#374762",fs="#070e1a",Ad="#ff6314",Qh="#fbfcff",tu="#c2d7e5",bM="#16f4ff";function MM(){return Xe(1024,192,(i,t,e)=>{i.fillStyle="#0bd3cf",i.fillRect(0,0,t,e),si(i,"#018abb",[0,128,500,65,368,120,1024,4,1024,192,0,192]),si(i,"#063464",[0,190,192,48,225,77,310,20,376,67,437,43,534,112,678,51,708,74,819,15,930,116,1024,90,1024,192]),si(i,Qh,[0,190,192,48,225,77,310,20,376,67,437,43,534,112,432,64,455,91,393,74,307,32,276,95,284,55,190,108,201,87]),si(i,Qh,[427,170,678,51,708,74,819,15,930,116,812,49,818,67,770,56,733,99,693,87,644,88]),si(i,Ad,[0,146,533,12,213,128,355,92,94,192,0,192]),si(i,Ad,[552,192,939,37,883,80,1024,15,1024,114,779,192]),si(i,Qh,[379,176,612,77,535,142,835,71,614,162,632,145,509,172,548,127]);let n=Oe(21550);for(let s=0;s<1440;s++){let r=t*n(),o=e*n();i.fillStyle=s%3?"#ffffff1f":"#06273025",i.fillRect(r,o,n()**4*156,.8+n())}for(let s=0;s<2850;s++){let r=t*n(),o=e*n(),a=n()**4*3+.5;i.fillStyle="rgba(248,253,255,"+n()*.75+")",i.fillRect(r,o,a,a)}for(let s of[-1,1]){let r=512+s*179,o=i.createRadialGradient(r,96,46,r,96,114);o.addColorStop(0,"#06213980"),o.addColorStop(1,"#09264000"),i.fillStyle=o,i.fillRect(r-114,0,228,192)}})}function SM(i,t,e,n){let s=new Jt,r=new Jt,o=(c,u,h)=>{let f=F((Math.abs(c)-.755)/.245,0,1),d=Math.sqrt(Math.max(0,1-Math.max(0,(f-.35)/.65)**2));return[c*.932,.045+f*f*.119+h,u*(.152+c*c*.036)*d]};for(let c=0;c<48;c++){let u=c/24-1,h=(c+1)/24-1,f=d=>[o(u,1,d),o(h,1,d),o(h,-1,d),o(u,-1,d)];for(let d of[.01,-.016]){let x=f(d),g=x.map(([m,,p])=>[.5+m/1.87,.5-p/.38]);r.panel(...x,"#ffffff",...g)}for(let d of[-1,1])s.quad(o(u,d,-.016),o(h,d,-.016),o(h,d,.012),o(u,d,.012),Math.abs(u)<.78?fs:tu),s.quad(o(u,d,.014),o(h,d,.014),o(h,d*.94,.014),o(u,d*.94,.014),Qh)}let a=MM(),l=new wo({map:a,side:pe});r.mesh(l,i);for(let{s:c,boot:u}of e){let h=c*.235,f=(g,m,p)=>[c*.324+g*Math.cos(h)+p*Math.sin(h),m,p*Math.cos(h)-g*Math.sin(h)];s.box(c*.324,.068,0,.208,.029,.294,fs,h);for(let g=-3;g<3;g++){let m=(p,y,_)=>f(Math.sin(p*.37)*.112,_,y-Math.cos(p*.37)*.11);for(let[p,y,_]of[[.069,.25,gi],[.25,.308,Sn],[.308,.322,bM],[.322,.334,gi]]){let v=(b,w)=>m(b,-.057-w*.088,w-.022*(b/3)**2);s.quad(v(g,p),v(g+1,p),v(g+1,y),v(g,y),_)}}let d=Ri(u,0,-.135,.019);d.rotation.y=h;let x=new Jt;x.rings([[.002,.087,.162,0,.015],[.012,.099,.173,0,.022],[.022,.1,.175,0,.023],[.04,.104,.178,0,.027],[.078,.096,.172,0,.024],[.101,.093,.149,0,.01],[.152,.087,.118,0,-.013],[.209,.099,.105,0,-.02],[.282,.099,.1,0,-.022]],g=>[fs,"#349fab","#52637a",gi,Sn,gi,Rd,Sn][g],12);for(let g=0;g<4;g++){let m=.104+g*.024,p=.176-g*.022;x.pipe([-.054,m,p],[.054,m+.02,p-.022],.006,"#8193a9",4)}for(let g of[-1,1]){x.box(g*.098,.13,-.035,.019,.058,.1,gi),x.box(g*.107,.136,-.022,.014,.03,.057,tu),x.box(g*.094,.09,-.097,.019,.145,.056,Sn,-g*.48);for(let[m,p,y]of[[.109,.132,.054],[.171,.067,.059]])x.pipe([g*.11,m*.55,p-y*1.34],[g*.066,m,p],y*.44,fs,6),x.box(0,m+.003,p,.143,.019,y,gi)}x.mesh(n,d)}return s.mesh(t,i)}function wM(i,t){let e=new Jt,n=Ri(i);n.scale.set(.92,.96,.94),e.rings([[-.063,.118,.13,0,.02],[-.006,.14,.149,0,.036],[.082,.163,.186,0,.026],[.12,.174,.176,0,.016],[.172,.159,.17]],(f,d)=>d===0||d===15?Sn:gi,16),e.rings([[.059,.175,.18,0,-.02],[.077,.198,.207,0,-.015],[.142,.215,.227,0,-.005],[.173,.218,.234],[.218,.215,.23],[.27,.193,.21],[.314,.146,.159],[.34,.088,.09],[.35,.026,.028]],f=>f===0?fs:f===1?"#8ea3b7":f===2?"#d8e4ed":"#edf3f9",22),e.rings([[.091,.211,.219,0,-.012],[.102,.219,.224,0,-.011],[.166,.221,.237,0,-.004],[.178,.222,.237,0,-.004]],f=>f===1?gi:Sn,24),e.box(0,.132,-.238,.041,.105,.023,fs),e.box(0,.132,-.251,.027,.054,.008,Ed);for(let f of[-1,1]){e.ball(f*.163,.054,-.005,.038,.083,.085,gi,10,5),e.pipe([f*.177,.088,.097],[f*.112,-.022,.128],.013,Sn,5),e.pipe([f*.163,.106,.112],[f*.132,.075,.162],.007,tu,4),e.pipe([f*.066,.336,.078],[f*.064,.348,-.043],.011,gi,6),e.pipe([f*.067,.348,-.044],[f*.075,.314,-.135],.011,gi,6),e.pipe([f*.119,.307,.072],[f*.125,.312,-.058],.009,Sn,5),e.pipe([f*.041,.249,-.216],[f*.11,.241,-.19],.009,Sn,5),e.pipe([f*.136,.215,-.181],[f*.189,.216,-.106],.007,gi,5),e.box(f*.216,.135,.024,.024,.052,.067,"#9cbacf",-f*.17),e.box(f*.226,.135,.024,.013,.026,.035,fs,-f*.17);for(let d=0;d<3;d++){let x=.075+.021*d;e.pipe([f*x,.113,-.232+x*x*2.22],[f*(x-.018),.153,-.241+x*x*2.14],.005,tu,4)}}let s=new Jt,r=(f,d,x)=>{let g=f/10,m=1.32*g,p=x+.012*(1-d*d),y=.044*Math.max(0,1-Math.abs(g)*4.3)*(1-d)**2*.25;return[(.21+p)*Math.sin(m),.149+d*(.061-.013*g**6)+y,.04+(.216+p)*Math.cos(m)]},o=[[-1,"#043249"],[-.75,"#066996"],[-.17,"#30cee2"],[.25,"#61ffff"],[.84,"#12bfe2"],[1,"#073c5d"]];for(let f=-10;f<10;f++){for(let[d,x,g]of[[.006,1.32,fs],[.015,1.14,"#829fae"]])e.quad(r(f,-x,d),r(f+1,-x,d),r(f+1,x,d),r(f,x,d),g);for(let d=1;d<o.length;d++)for(let[x,g]of[[f,d-1],[f+1,d-1],[f+1,d],[f+1,d],[f,d],[f,d-1]]){let[m,p]=o[g];s.vertex(r(x,m,.021),p,[.5+.033*x,.46+.29*m])}}e.mesh(t,n);let a=s.mesh(new he({vertexColors:!0,side:pe}),n),l=a.geometry.attributes.uv,c=l.array.slice(),u=new U,h=new U;return a.onBeforeRender=(f,d,x)=>{if(!a.material.map)return;let g=a.matrixWorld;u.setFromMatrixPosition(g).sub(x.position).normalize();let m=.146*u.dot(h.setFromMatrixColumn(g,0).normalize()),p=.132*u.dot(h.setFromMatrixColumn(g,1).normalize());for(let y=0;y<l.count;y++)l.setXY(y,c[y*2]+m,c[y*2+1]+p);l.needsUpdate=!0},a.material}var il=new U(0,1,0),an=new U;function Zh(i,t,e){i.position.copy(t),an.subVectors(e,t),i.scale.y=an.length(),i.quaternion.setFromUnitVectors(il,an.normalize())}function TM(i,t,e){let n=new Jt;n.rings([[-.066,.081,.077],[-.038,.083,.082],[-.023,.072,.069],[.001,.073,.068],[.018,.071,.069],[.078,.077,.061],[.121,.071,.058],[.16,.063,.049,0,.008],[.18,.04,.038,0,.016]],s=>[gi,Ed,fs,Rd,gi,Sn,gi,gi][s],10),n.pipe([-.042*e,.036,.025],[-.072*e,.107,.048],.037,Sn,7,.029),n.ball(-.07*e,.108,.046,.03,.027,.03,gi,7,3);for(let s of[-1,1])n.pipe([s*.04,.05,-.056],[s*.039,.104,-.055],.004,Ed,4);return n.mesh(t,i)}var el=new U,Jh=new U,Hr=new U,jh=new U,Ho=new Ie,Vo=new Ie,Xs=new Ie;function EM(i,t){let{frame:e,spin:n,body:s,head:r,limbs:o}=i,a=t.fall,l=a.p,c=a.recovery?.weight??1;a.loose?el.copy(a.centroid):Qa.position(l,a.deck,el),$h.position(l,a.body,Jh),n.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(n.matrixWorld),Hr.x-=t.course.center(t.s)+t.x,Hr.y-=t.course.slope(t.s)+t.h,Hr.z+=t.s,Vo.setFromRotationMatrix(n.matrixWorld).invert(),Hr.applyQuaternion(Vo),Vo.multiply(a.surface),e.quaternion.multiplyQuaternions(Vo,a.recovery?.deck||a.deck),e.position.lerp(an.copy(el).applyQuaternion(Vo).sub(Hr),c),Ho.copy(a.deck).invert(),s.position.lerp(an.subVectors(Jh,el).applyQuaternion(Ho),c),a.recovery?s.quaternion.copy(a.recovery.body):s.quaternion.multiplyQuaternions(Ho,a.body),an.subVectors(l[Mn],Jh).applyQuaternion(Xs.copy(a.body).invert()),an.sub(r.position).normalize(),Xs.setFromUnitVectors(il,an),Xs.multiply(Ho.setFromAxisAngle(il,.48)),r.quaternion.slerp(Xs,c),Ho.copy(a.deck).invert();function u(h,f){h.lerp(an.subVectors(l[f],el).applyQuaternion(Ho),c)}for(let h=0;h<2;h++){let f=o[h];u(f.hip,Or[h]),u(f.knee,us[h]),a.loose&&(u(f.ankle,Ki[h]),f.boot.position.copy(f.ankle),Xs.setFromUnitVectors(il,an.subVectors(f.knee,f.ankle).normalize()),f.boot.quaternion.slerp(Xs,c)),u(f.shoulder,Gh[h]),u(f.elbow,Wh[h]),u(f.wrist,ja[h])}if(c<1){jh.copy(il).applyQuaternion(Vo);let h=Hr.add(e.position).dot(jh),f=an.copy(jh).applyQuaternion(Xs.copy(e.quaternion).invert()),d=Jh.set(0,.133,.02).applyQuaternion(r.quaternion).add(r.position).applyQuaternion(s.quaternion).add(s.position),x=Math.min(s.position.dot(f)-.14,d.dot(f)-.18);a.loose||(x=Math.min(x,.104*f.y-.916*Math.abs(f.x)-.15*Math.abs(f.z)-.029,.048*f.y-.73*Math.abs(f.x)-.15*Math.abs(f.z)-.03));for(let g of o)x=Math.min(x,g.ankle.dot(f)-.15,g.knee.dot(f)-.13,g.wrist.dot(f)-.1,g.elbow.dot(f)-.1,g.shoulder.dot(f)-.15);h+x<0&&e.position.addScaledVector(jh,-h-x)}if(a.loose){let{position:h,orientation:f}=a.loose,{deck:d}=i;d.position.copy(h).sub(an.set(0,$a,0).applyQuaternion(f)),e.worldToLocal(d.position),d.quaternion.copy(e.getWorldQuaternion(Xs).invert()).multiply(f)}}var Go=class extends ko{constructor(t){super(t);let e=new wo({side:pe,vertexColors:!0,flatShading:!1}),n=e.clone();n.side=Ni,SM(this.deck,e,this.limbs,n),this.shell=e.clone(),this.pants=e.clone(),this.shell.side=this.pants.side=Ni,this.shell.userData.mipScale=this.pants.userData.mipScale=.34,this.shell.color.set(Ad),this.pants.color.set(Rd),p0(this.body,this.shell,e),this.lens=wM(this.head,n);for(let s of this.limbs)Object.assign(s,m0(this.rig,this.shell,this.pants,s.s)),s.glove=TM(this.rig,n,s.s)}reflect(t){this.lens.map?.image!==t.image&&(this.lens.map?.dispose(),this.lens.map=new De(t.image),this.lens.map.colorSpace=ze,this.lens.map.needsUpdate=!0,this.lens.color.setRGB(2.65,1.8,1.38),this.lens.needsUpdate=!0)}dress(t){for(let e of[this.shell,this.pants])e.map=t,e.color.setRGB(1.22,1.17,1.12),e.needsUpdate=!0}update(t,e){super.update(t,e),t.fall&&EM(this,t);for(let n of this.limbs)Zh(n.top,n.hip,n.knee),Zh(n.calf,n.knee,n.ankle),Zh(n.upper,n.shoulder,n.elbow),Zh(n.lower,n.elbow,n.wrist),n.glove.position.copy(n.wrist),n.glove.quaternion.copy(n.lower.quaternion)}};var AM={Spin:"Tap Z for one full turn. Steer left to spin the other way.",Backflip:"Tap X to flip backwards. Tap again after one turn for a double.",Frontflip:"Tap V for each frontflip. Leave enough airtime to finish.",Cork:"Tap both together. Wait for the rotation to finish before repeating.","Orbit spin":"Spin while the board circles you. Finish before starting another special.","Rail 360":"Tap Z for one rotation on the rail. You can finish it on the way out."},RM=[["Spin","Z","Hold for more rotations. Steer left to spin the other way.",{spin:1}],["Backflip","X","Tuck and flip backwards. Hold X for doubles and triples.",{flip:1}],["Frontflip","V","Tip over the nose. Hold V to keep flipping forward.",{flip:-1}],["Indy","C","Reach between your boots. Hold the grab for more points.",{grab:"Indy"}],["Tail grab","\u2190 C","Steer left and reach back for the tail.",{grab:"Tail grab"}],["Nose grab","\u2192 C","Steer right and reach for the nose of the board.",{grab:"Nose grab"}],["Melon","\u2191 C","Tuck and use your front hand to grab the heel edge.",{grab:"Melon"}],["Stalefish","\u2193 C","Brake and grab the heel edge with your back hand.",{grab:"Stalefish"}]],CM=Ss.map((i,t)=>[i.name,String(t+1),i.hint,{special:i.id}]),PM=[["Cork","Z X","Spin and backflip together. Hold both to add more turns.",{spin:1,flip:1}],["Misty","Z V","Combine a spin and a frontflip to pitch forward off axis.",{spin:1,flip:-1}],["Rodeo","\u2190 Z X","Steer left, spin and backflip together for a reverse cork.",{spin:-1,flip:1}],["McTwist","\u2190 Z V","Steer left and mix a reverse spin with a frontflip.",{spin:-1,flip:-1}],["Rewind flip","X \u2192 V","Tap X, then tap V in the same jump to reverse your rotation.",{rewind:!0}],["Grabbed cork","Z X C","Hold a grab during a cork. Change direction to switch grabs.",{spin:1,flip:1,grab:"Indy"}],["Orbit spin","Z 4","Spin while your board circles you. Tap another number to queue a move.",{spin:1,special:"orbit"}],["Vortex misty","Z V 8","Stack a forward flip, a spin and a vortex. Tap Space in the air to go higher.",{spin:1,flip:-1,special:"vortex"}]],Pd=[["Boardslide","Auto","Ride straight onto the rail. The board turns sideways and lines up for you.",{}],["Rail 360","Z","Spin a full turn without leaving the rail. Hold for a second rotation.",{spin:1}],["Tail press","X","Balance on the tail and lift the nose. Hold X to flip as you leave.",{press:1}],["Nose press","V","Shift your weight forward to press the nose. Try switching to X halfway.",{press:-1}],["Grab slide","C","Crouch low to grab the edge of your board while sliding.",{grab:"Indy"}],["Handplant","B","Kick up onto your hands. Pop off early to finish the move in the air.",{special:"hand"}],["Inverted 360","Z B","Spin while upside down on a rail. The rotation carries into your jump.",{special:"hand",spin:1}],["Press to flip","X Space","Hold a tail press and tap Space to pop into a backflip.",{press:1,pop:!0}]],g0=[["Basics",RM,"Tap once or hold to repeat. Your board levels out to land."],["Wild",CM,"Hold B to chain wild tricks or tap the numbers in any order."],["Combos",PM,"Mix moves on one jump. Tap Space in the air for a second boost."],["Rails",Pd,"Steer onto a rail to slide. Use Space to launch and finish your combo in the air."]],IM=[...g0.slice(0,3),["Rails",[["Gap grind","G","Tap G on the wall to catch the lit rail. Ride off for a backflip into the next pipe.",{gap:!0,pop:!0}],["Rail hop","G","Tap G on a rail to flip onto the pink line. Aim with \u2190 or \u2192. A gold hop clears an extra crossing.",{gap:!0,hop:!0,pop:!0}],...Pd.slice(1,3),...Pd.slice(4,-1),["Nose to flip","V Space","Press V on the rail, then hit Space on gold to launch a frontflip.",{gap:!0,press:-1,pop:!0,flip:-1}]],"Holding G? Tap Space to hop. Release G and tap Space to drop into the next pipe."]],LM={center:()=>0,slope:()=>0,bank:()=>0},DM={s:-5,len:10,curve:!1};function Cd(i=!1,t=!1){let e=new hi;function n(s,r,o,a,l=0,c=6.5,u=0){let h=new Te(new Bs(r,o,c),new he({color:s}));h.position.set(l,a,u),e.add(h)}n(t?"#bb1b81":i?"#15617d":"#6639d8",1.26,.35,-.24),n("#091832",1.28,.1,-.05);for(let s of[-1,1])n(t?"#ff69cb":i?"#47ffdb":"#ffe31e",.14,.021,.004,s*.57);return i&&!t&&n("#ffd610",1.29,.18,-.07,0,1.82,-2.34),e}var nl=i=>Be*(i*.55+Ct(i)*.45),Id=class{constructor(t){this.canvas=document.createElement("canvas"),this.canvas.setAttribute("aria-hidden","true"),this.draw=new zo(this.canvas),this.draw.setSize(560,346),this.scene=new vr,this.scene.fog=new yr("#b5ddf8",32,120);let e=new Vs(16777215,1);e.position.set(5,8,-4),this.scene.add(e),this.sky=new Image,this.sky.src=t("clouds.webp");let n=new De(this.sky);n.repeat.set(.69,.93),n.offset.set(.14,.055),this.scene.background=n,this.camera=new ci(36,560/346,.05,28),this.camera.position.set(.5,1.22,-4.91),this.camera.lookAt(0,.81,0),this.rider=new Go(this.scene),new Sr().load(t("shell.webp"),s=>{s.colorSpace=ze,this.rider.dress(s),this.refresh?.()}),this.ride=new Bo(LM),this.flight=Hl("xl",!1),this.grind=Ts(),this.rail=Cd(),this.gap=Cd(!0),this.target=Cd(!0,!0),this.scene.add(this.rail,this.gap,this.target)}render(t,e,n){if(!this.sky.naturalWidth)return;let s=F((e-.105)/.79,0,1),r=t.hop?0:t.gap?.21:0,o=t.hop?.23:t.gap?.55:.29,a=t.hop?.77:1,l=s<r,c=!!t.pop&&s>o&&(s<a||!t.hop),u=n&&!c&&!l,h=this.ride;if(h.rail=u?DM:null,h.grind=u?this.grind:null,h.air=u?null:this.flight,this.rider.slide=u?1:0,this.rider.rise=u?0:1,this.rail.visible=n&&!t.gap,this.gap.visible=!!t.gap,this.target.visible=!!t.hop,this.gap.position.set(0,0,0),this.gap.rotation.y=0,t.hop){let x=Ct(F((s-o)/(a-o),0,1)),g=(s-.5)*7.4;this.gap.rotation.y=.42,this.target.rotation.y=-.42,this.gap.position.set(Math.tan(.42)*(g+3.8)-x*3.4,0,g+3.8),this.target.position.set(-Math.tan(.42)*(g-3.8)+(1-x)*3.4,0,g-3.8)}else t.gap&&(this.gap.position.z=6.5*((s-r)/(o-r)-.5));l?s/=r:c?s=(s-o)/(a-o):t.gap&&(s=F((s-r)/(o-r),0,1)),this.rail.position.z=c?6.9*s:0,h.h=l||c?Math.sin(s*Math.PI)*(t.gap?1:.7):0,this.camera.position.set(t.gap?3.65:n?1.92:.5,(n?1.72:1.22)+h.h,t.gap?-3.86:-4.91),this.camera.lookAt(0,(n?.75:.81)+h.h,0);let f=u?h.grind:h.air;u?f.press=(t.press||0)*Ct(Math.min(1,s*(t.pop?6:4),t.pop?1:(1-s)*4)):f.entryPress=c&&t.press||0;let d=t.rewind?s<.5?nl(s*2):-nl(s*2-1):(t.flip||0)*nl(s);f.spin.angle=(t.spin||0)*nl(s),f.spin.duration=t.spin?1:0,u||(f.flip.angle=l?0:c?(t.flip||1)*nl(s):d,f.flip.duration=f.flip.angle?1:0),f.grip=t.grab,f.gripPose=t.grab?Ct(Math.min(1,s*4,(1-s)*4)):0,f.special=ws[t.special],f.specialTime=s,f.specialLength=1,f.t=c?s:e*Be/4,h.time=e*Be/4,this.rider.update(this.ride,1/30),this.rider.reflect(this.scene.background),this.draw.render(this.scene,this.camera)}},$s;function x0(i,t,e=!1){let n=e?IM:g0;$s??($s=new Id(i));let s=b=>document.getElementById(b),r=s("bookTabs"),o=s("bookList"),a=s("screen"),l=s("bookMotion"),c=s("previewTime");a.prepend($s.canvas);let u=1,h=0,f,d,x,g=!t.lowMotion;function m(){$s.render(n[u][1][h][3],f,u===3),c.style.transform="scaleX("+f+")"}function p(b){g&&b-d>=1e3/40&&(f=(f+Math.min(b-d,100)/(u===2||u===3?2640:2150))%1,d=b,m()),g&&(x=requestAnimationFrame(p))}function y(b){h=b;let[w,E,P]=n[u][1][h];s("previewName").textContent=w,s("previewKeys").textContent=E,s("previewDesc").textContent=t.difficulty==="pro"&&AM[w]||P,[...o.children].forEach((M,S)=>M.setAttribute("aria-pressed",S===h)),f=g?0:.45,d=performance.now(),m()}function _(b,w=0){u=b;let[,E,P]=n[u];[...r.children].forEach((M,S)=>M.setAttribute("aria-pressed",b===S)),s("bookHint").textContent=t.difficulty==="pro"?"Tap once per move. Finish, release, then land on green. A boost can save a late trick.":t.difficulty==="sport"&&b===0?"Hold to repeat. Release before landing. Gold earns 25% extra.":P,o.innerHTML=E.map(([M,S])=>`<button><span>${M}</span><kbd>${S}</kbd></button>`).join(""),[...o.children].forEach((M,S)=>M.onclick=()=>y(S)),y(w)}function v(){l.setAttribute("aria-label",g?"Pause demo":"Play demo"),l.innerHTML=`<svg><use href="#i-${g?"pause":"play"}"/></svg>`,cancelAnimationFrame(x),d=performance.now(),g&&(x=requestAnimationFrame(p))}return l.onclick=()=>{g=!g,v()},r.innerHTML=n.map(([b])=>"<button>"+b+"</button>").join(""),[...r.children].forEach((b,w)=>b.onclick=()=>_(w)),$s.refresh=$s.sky.onload=m,e?_(3):_(1,3),v(),{stop(){cancelAnimationFrame(x),$s.refresh=$s.sky.onload=null},key(b){let w=Number(b.match(/^(?:Digit|Numpad)([1-8])$/)?.[1]),E=["KeyZ","KeyX","KeyV","KeyC"].indexOf(b);if(e&&b==="KeyG")_(3);else if(w)_(1,w-1);else if(E!==-1)_(0,E);else if(b==="KeyB")_(1,u===1?(h+1)%8:3);else if(b==="ArrowDown"||b==="ArrowUp")y((h+(b==="ArrowDown"?1:7))%8);else if(b==="ArrowLeft"||b==="ArrowRight")_((u+(b==="ArrowRight"?1:n.length-1))%n.length);else return!1;return!0}}}var _0=Math.round(5/oi),Vr=3*_0+1,y0=(i,t)=>Object.assign(Object.create(Object.getPrototypeOf(i)),i,t),v0=(i,t)=>t?.size===i.size?t:new Set(i);function eu(i,t){let{air:e,grind:n,pipe:s}=i;return y0(i,{collected:v0(i.collected,t?.course===i.course?t.collected:null),flow:i.flow&&{...i.flow},taps:{...i.taps},spent:{...i.spent},stats:{...i.stats},bank:{...i.bank},parkStats:i.parkStats&&{...i.parkStats},ramp:i.ramp&&{...i.ramp},balance:i.balance&&{...i.balance},air:e&&{...e,spin:{...e.spin},flip:{...e.flip},grabs:e.grabs.slice(),tricks:e.tricks.slice(),queue:e.queue.slice(),...e.approach&&{approach:{...e.approach}}},grind:n&&{...n,spin:{...n.spin},moves:n.moves.slice(),...n.incoming&&{incoming:{...n.incoming,queue:n.incoming.queue.slice()}}},pipe:s&&y0(s,{visited:v0(s.visited,t?.pipe?.visited)})})}var iu=class{constructor(t,e){this.buffer=new Array(Vr),this.head=-1,this.size=0,this.record(t,e)}get steps(){return Math.min(_0,this.size-1)}at(t){return this.buffer[(this.head-Math.min(this.size-1,Math.max(0,t))+Vr)%Vr]}record(t,e){if(t.finished)return;let n=eu(t,this.buffer[this.head]?.ride);this.head=(this.head+1)%Vr,this.size=Math.min(Vr,this.size+1),this.buffer[this.head]={ride:n,start:e.start.slice(),flight:e.flight,flightEnd:e.flight?.length,last:e.last,lastEnd:e.last?.frames.length,best:e.best,bestEnd:e.best?.frames.length,longest:e.longest,remaining:e.remaining}}restore(t,e){let n=this.steps;if(!n)return 0;let s=this.at(n);Object.assign(t,eu(s.ride)),e.start=s.start.slice(),e.flight=s.flight,e.last=s.last,e.best=s.best,e.longest=s.longest,e.remaining=s.remaining,e.flight&&(e.flight.length=s.flightEnd),e.last&&(e.last.frames.length=s.lastEnd),e.best&&(e.best.frames.length=s.bestEnd);for(let r=0;r<n;r++)this.buffer[this.head]=void 0,this.head=(this.head+Vr-1)%Vr;return this.size-=n,n*oi}};function Ld(i){let{course:t,s:e,x:n,h:s,vh:r,time:o,turn:a,squat:l,brake:c,tuck:u,edge:h,yaw:f,skid:d,along:x,across:g,rail:m,air:p}=i,y=i.ramp?{...i.ramp}:null,_=p&&{t:p.t,remaining:p.remaining,line:p.line,landingGrade:p.landingGrade,landingCross:p.landingCross,hop:p.approach?.hop,railYaw:p.railYaw,kickTime:p.kickTime,grip:p.grip,gripPose:p.gripPose,spin:{...p.spin},flip:{...p.flip},special:p.special,specialTime:p.specialTime,specialLength:p.specialLength,boosted:p.boosted,transfer:p.transfer,alley:p.alley,combo:p.combo,move:p.move,entryPress:p.entryPress,edge:p.edge},v=i.grind&&{...i.grind,moves:[...i.grind.moves],spin:{...i.grind.spin}},b=i.pipe&&{angle:i.pipe.angle,crouch:i.pipe.crouch,height:i.pipe.height,direction:i.pipe.direction,lane:i.pipe.lane};return{course:t,first:i.first,s:e,x:n,h:s,vh:r,time:o,turn:a,squat:l,brake:c,tuck:u,edge:h,yaw:f,skid:d,along:x,across:g,rail:m,air:_,grind:v,ramp:y,pipe:b,balance:i.balance&&{angle:i.balance.angle,corrected:i.balance.corrected},preview:i.flow?.next,crash:i.crash,fall:i.fall}}var su=class{constructor(){this.start=[],this.flight=null,this.last=this.best=this.longest=null,this.remaining=0}event(t,e){if(t==="jump"||t==="stunt")this.flight=this.start,this.start=[],this.remaining=0;else if(t==="crash"){let n=(this.flight||this.start).slice(-Math.round(1.85/oi)),s=n.at(-1);s&&(this.last={frames:n,fall:e,wall:s.pipe?{side:s.pipe.direction,transfer:s.air?.transfer}:null}),this.start=[],this.flight=null,this.remaining=0}else t==="score"&&e.moves&&this.flight?.length&&(this.last={frames:this.flight,...e},(!this.best||this.last.pts>this.best.pts)&&(this.best=this.last),this.flight=null,this.remaining=e.wall?85:34)}playable(t){if(!t.fall||!this.last?.fall)return this.last;let e=eu(t);e.emit=()=>{};let n=this.last.frames.slice();for(;e.fall;)e.step(oi),e.fall&&n.push(Ld(e));return{...this.last,frames:n}}rememberFall(t){(!this.longest||t.frames.at(-1).fall.distance>this.longest.frames.at(-1).fall.distance||t.fall===this.longest.fall&&t.frames.length>this.longest.frames.length)&&(this.longest=t)}record(t){if(t.crash){this.last?.fall&&(this.last.frames.push(Ld(t)),this.longest!==this.last&&this.rememberFall(this.last));return}if(t.finished&&!this.remaining)return;let e=Ld(t);(t.air||t.balance||t.rail?.bridge||t.rail?.stunt)&&this.flight?this.flight.push(e):(this.flight=null,this.start.push(e),!t.rail&&this.start.length>(t.pipe?100:28)&&this.start.shift(),this.remaining>0&&(this.last.frames.push(e),this.remaining--))}},Je=i=>document.getElementById(i),b0=["Orbit","Side","Chase"],nu=[.25,.5,1],kM=["\xBC\xD7","\xBD\xD7","1\xD7"],M0=(i,t)=>{i.textContent!==t&&(i.textContent=t)},ru=class{constructor(t,e,n,s,r){this.mountain=t,this.clip=e,this.side=e.stunt?.hand||(e.wall?-e.wall.side:e.frames[0].x>0?-1:1),this.fallSide=e.fall&&e.frames.at(-1).pipe?.direction,this.exit=s,this.onImpact=r,this.camera=t.settings.lowMotion?1:0,this.speed=1,this.time=0,this.duration=(e.frames.length-1)*oi,this.scrub=Je("timeline"),this.scrub.max=e.frames.length-1,this.scrub.oninput=()=>{this.pause(),this.seek(this.scrub.valueAsNumber*oi)};let o=Je("filmParts");if(e.fall){let{reason:a,rail:l,bonus:c}=e.fall;Je("filmName").textContent=l?"Rail wipeout":"Wipeout",Je("filmStats").textContent=aa[a]+(e.fall.angle?"  \xB7  "+e.fall.angle+"\xB0":""),Je("filmPoints").textContent=c?"\u2212"+c.toLocaleString("en-US")+" bonus":"Combo broken";let u=e.frames.at(-1).fall,h=u?.stoppedAt?"  \xB7  "+u.stoppedAt.toFixed(2)+" s to stop":"";o.textContent=u?Math.round(u.distance)+" m tumble  \xB7  "+u.contacts.length+(u.contacts.length===1?" impact":" impacts")+h:"Rewind five seconds to try again"}else{let a=e.wall?.transfer,l=e.wall?.rail?.rails;Je("filmName").textContent=e.stunt?e.stunt.name:e.gap?e.gap.name+" \xB7 "+e.gap.width+" m":a?"Pipe "+(a.from+1)+" \u2192 "+(a.to+1)+" \xB7 "+(l>1?l+" rails":a.rail?a.rail.name:a.distance+" m"):n?"Best trick":"Last trick",Je("filmPoints").textContent="+"+e.pts.toLocaleString("en-US"),o.textContent=ha(e.parts).join(" + "),Je("filmStats").textContent=(e.saved?"Saved "+e.saved+"\xB0  \xB7  ":"")+e.moves+(e.moves===1?" move":" moves")+"  \xB7  "+e.time.toFixed(2)+" s air"+(e.wall?"  \xB7  "+e.wall.above.toFixed(1)+" m":"")}o.classList.toggle("long",o.textContent.length>130),o.scrollTop=0,Je("exitReplay").onclick=s,Je("replayPlay").onclick=()=>this.toggle(),Je("angle").onclick=()=>this.view(),Je("rate").onclick=()=>this.rate(),this.mountain.beginReplay(),this.buttons(),this.seek(0),this.play(),Je("replayPlay").focus({preventScroll:!0})}buttons(){let t=this.playing?"Pause replay":"Play replay";Je("replayPlay").setAttribute("aria-label",t),Je("replayPlay").innerHTML=`<svg><use href="#i-${this.playing?"pause":"play"}"/></svg>`,Je("angleName").textContent=b0[this.camera],Je("rate").textContent=kM[this.speed],Je("rate").setAttribute("aria-label","Playback speed, "+nu[this.speed]+" times")}seek(t){this.time=F(t,0,this.duration);let e=Math.round(this.time/oi);this.scrub.value=e,this.scrub.style.setProperty("--progress",this.time/this.duration*100+"%"),this.scrub.setAttribute("aria-valuetext",this.time.toFixed(2)+" seconds");let n=this.clip.frames[e],s=n.air,r=n.grind?ua(n.grind,!0).join(" + ")||"Boardslide":"";n.rail?.stunt&&(r=n.rail.name+" \xB7 "+Math.floor(n.grind.distance)+" m"+(r==="Boardslide"?"":" \xB7 "+r)),n.rail?.bridge&&(r=n.rail.name+" \xB7 "+Math.floor(n.grind.distance)+" m \xB7 "+r),s&&(r=[jr(s,!0),s.gripPose>.26?s.grip:"",s.special?.name].filter(Boolean).join(" + "),s.hop&&(r=(r?r+" \u2192 ":"Hop to ")+s.transfer.rail.name),!r&&s.transfer&&(r=s.transfer.steps===2?"Double transfer":"Transfer"),r||(r=s.combo?"Landing":"Takeoff")),n.balance?r=n.balance.corrected?"Countersteer":"Skid":this.clip.saved&&!s&&!n.rail&&this.time>this.clip.time&&(r="Saved!"),n.crash&&(r=n.fall.loose&&!n.fall.stoppedAt?"Board off!":"Wipeout!"),M0(Je("filmMove"),r),M0(Je("filmClock"),this.time.toFixed(2)+" s"),this.mountain.renderReplay(n,this.time/this.duration,this.camera,this.side,this.clip.wall?.transfer,this.clip.stunt,this.fallSide)}view(){this.camera=(this.camera+1)%b0.length,this.buttons(),this.seek(this.time)}rate(){this.speed=(this.speed+1)%nu.length,this.buttons()}play(){if(this.playing)return;this.time>=this.duration&&(this.time=0),this.playing=!0,this.buttons();let t=performance.now(),e=n=>{if(!this.playing)return;let s=this.time+F(n-t,0,100)*.001*nu[this.speed];if(t=n,this.clip.fall){let r=this.clip.frames.at(-1).fall;for(let o of r.impacts){let a=this.duration-r.age+o.time;this.time<a&&s>=a&&this.onImpact?.(o,nu[this.speed])}}this.seek(s),s>=this.duration?this.pause():this.raf=requestAnimationFrame(e)};this.raf=requestAnimationFrame(e)}pause(){this.playing=!1,cancelAnimationFrame(this.raf),this.buttons()}toggle(){this.playing?this.pause():this.play()}key(t){let e=t.code;if(!(e==="Tab"||e==="Enter"||e==="NumpadEnter")){if(t.preventDefault(),e==="ArrowLeft"||e==="ArrowRight"){this.pause(),this.seek(this.time+(e==="ArrowLeft"?-.075:.075));return}t.repeat||((e==="Escape"||e==="KeyY")&&this.exit(),(e==="Space"||e==="KeyP")&&this.toggle(),e==="KeyC"&&this.view(),e==="KeyS"&&this.rate(),(e==="Home"||e==="End")&&(this.pause(),this.seek(e==="Home"?0:this.duration)))}}close(){this.pause();for(let t of["exitReplay","replayPlay","angle","rate"])Je(t).onclick=null;this.scrub.oninput=null,this.mountain.endReplay()}};var sl=Math.PI/180,UM=i=>Math.max(-1,Math.min(1,i));function Dd(i,t,e){let n=e===90?t:e===270?-t:e===180?-i:i;return Math.asin(UM(n))/sl}function NM({beta:i,gamma:t},e){return Number.isFinite(i)?e===90||e===270?Dd(0,Math.sin(i*sl),e):Number.isFinite(t)?Dd(Math.cos(i*sl)*Math.sin(t*sl),Math.sin(i*sl),e):null:null}function S0(i,t,e=1){if(!i||![i.x,i.y,i.z].every(Number.isFinite))return null;let n=Math.hypot(i.x,i.y,i.z);return n<6||n>14?null:Dd(-e*i.x/n,e*i.y/n,t)}var Wo={relaxed:28,normal:20,quick:14};function FM(i,t){let e=2+t*.06,n=Math.min(1,Math.max(0,(Math.abs(i)-e)/(t-e)));return n?Math.sign(i)*n*(.68+.32*n):0}var ou=class{constructor(t,e,n,s=window){this.host=s,this.change=t,this.preview=e,this.range=Number(Wo[n])||Wo.normal,this.state="off",this.session=0,this.center=null,this.keys={},this.reset(),this.orient=r=>this.read(NM(r,this.angle()),"deviceorientation"),this.motion=r=>{let o=r.accelerationIncludingGravity;if(!this.polarity&&S0(o,0)!==null){let a=this.angle(),l=a===90?o.x:a===270?-o.x:a===180?-o.y:o.y;this.polarity=Math.sign(Math.abs(o.z)>5?o.z:l)}this.read(S0(o,this.angle(),this.polarity||1),"devicemotion")},this.rotate=()=>{this.reset(),this.center=null,this.rotation=this.angle(),this.preview(0),clearTimeout(this.turnTimer),this.timeout??(this.timeout=setTimeout(()=>this.stop("silent"),3e3)),this.turnTimer=setTimeout(()=>{this.turnTimer=null,this.value!==null&&this.read(this.value,this.source)},300)}}angle(){let t=this.host.screen.orientation?.angle??this.host.orientation;return t==null?this.host.innerWidth>this.host.innerHeight?90:0:(t+360)%360}get active(){return this.state==="on"}setState(t){this.state=t,this.change(t)}reset(){this.value=null,this.filtered=this.axis=this.side=0}async enable({prompt:t=!0}={}){let e=this.host;if(!e.isSecureContext||!(e.DeviceOrientationEvent||e.DeviceMotionEvent)){this.stop("unavailable");return}if(this.active||this.state==="waiting"){this.listen();return}if(this.state==="asking")return;let n=++this.session,s=e.DeviceOrientationEvent?.requestPermission?e.DeviceOrientationEvent:e.DeviceMotionEvent;if(typeof s?.requestPermission=="function"){if(!t){this.setState("auto");return}this.setState("asking");let r;try{r=await s.requestPermission()}catch{}if(this.session!==n)return;if(r!=="granted"){this.stop("denied");return}}this.setState("waiting"),this.listen()}listen({dropIn:t=!1}={}){if(t&&this.state==="silent"&&this.setState("waiting"),this.host.document?.hidden||!(this.active||this.state==="waiting")||((!this.listening||t&&this.timeout)&&(clearTimeout(this.timeout),this.timeout=setTimeout(()=>this.stop("silent"),3e3)),this.listening))return;let e=this.host;if(this.listening=!0,this.rotation!==this.angle()&&(this.center=null),this.rotation=this.angle(),e.screen.orientation?.addEventListener?.("change",this.rotate),e.addEventListener("orientationchange",this.rotate),e.DeviceOrientationEvent&&e.addEventListener("deviceorientation",this.orient),e.DeviceMotionEvent){let n=()=>e.addEventListener("devicemotion",this.motion);!e.DeviceOrientationEvent||this.source==="devicemotion"?n():this.fallback=setTimeout(n,1100)}}suspend(){let t=this.host;clearTimeout(this.timeout),clearTimeout(this.fallback),clearTimeout(this.turnTimer),this.timeout=this.turnTimer=null,this.listening=!1,this.reset(),t.removeEventListener("deviceorientation",this.orient),t.removeEventListener("devicemotion",this.motion),t.removeEventListener("orientationchange",this.rotate),t.screen.orientation?.removeEventListener?.("change",this.rotate)}stop(t="off"){this.session++,this.suspend(),this.center=this.polarity=this.source=null,this.setState(t)}read(t,e){if(this.listening){if(t===null){this.reset(),this.preview(0),this.timeout??(this.timeout=setTimeout(()=>this.stop("silent"),3e3));return}this.timeout&&(e==="deviceorientation"?this.host.removeEventListener("devicemotion",this.motion):this.host.removeEventListener("deviceorientation",this.orient),this.source=e),clearTimeout(this.timeout),clearTimeout(this.fallback),this.timeout=null,this.angle()!==this.rotation&&this.rotate(),this.value=t,!this.turnTimer&&(this.center===null&&(this.center=Math.abs(t)<(this.active?5:25)?t:0),this.active||this.setState("on"),this.preview(this.target))}}get target(){return this.center===null||this.value===null?0:FM(this.value-this.center,this.range)}recenter(){return this.value===null||this.turnTimer?!1:(this.center=this.value,this.filtered=this.axis=this.side=0,this.preview(0),!0)}sample(t,e,n){let s=this.target;this.filtered+=(s-this.filtered)*(1-Math.exp(-t*24));let r=this.filtered;Math.abs(r-this.axis)>.04&&(this.axis=Math.round(r*16)/16);let o=this.side;if(this.side=Math.abs(r)>.19?Math.sign(r):r*o>.09?o:0,e.left||e.right)return e;let a=Object.assign(this.keys,e);return a.axis=this.axis,a.left=this.side<0,a.right=this.side>0,this.side&&this.side!==o&&n.press(a.left?"left":"right",a),a}};var BM=[[5.6,4.7,-4.3],[-6,3.55,-3.3],[4.5,6,-3],[5.2,6,-3.7],[5.6,6,-3],[-5.8,4.6,-3.5],[-6,4.35,-3.6]],qo=i=>i.region?.light??i.index,Ys=i=>BM[qo(i)];function lu(i,t){let e=qo(t),n=e===1||e>=5,s=e===2||e===4,{key:r,back:o,ambient:a}=i;r.position.set(...Ys(t)),r.color.set(t.sun),r.intensity=s?2.36:n?3.67:3.12,a.color.set(s?"#bcdafe":n?"#ffedfc":"#eaf4ff"),a.groundColor.set(s?"#7c9adc":n?"#a6b6de":"#b6cefc"),a.intensity=s?1.63:1.94,o.position.set(-r.position.x,1.7,2.6),o.color.set(s?"#88eaff":n?"#c3d9ff":"#e2f3ff"),o.intensity=s?1.35:1.1}var OM=[[.8596,.7633,.54,"#ffecd2",.28],[.0752,.3644,.72,"#ffa056",.48],null,null,[.8492,.7179,.39,"#bed8ff",.25],[.1903,.4518,.61,"#ffad62",.45],[.0777,.7852,.6,"#ffb673",.37]],au=class{constructor(t){let e=Xe(128,128,s=>{let r=s.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"#fff"),r.addColorStop(.068,"#ffffffcb"),r.addColorStop(.18,"#ffffff6a"),r.addColorStop(.49,"#ffffff25"),r.addColorStop(1,"#ffffff00"),s.fillStyle=r,s.fillRect(0,0,128,128)}),n=new he({map:e,blending:yn,transparent:!0,depthWrite:!1,fog:!1});this.mist=new Te(new bi(1,1),n),this.mist.renderOrder=-2,t.add(this.mist)}update(t,e,n){let{mist:s}=this;s.visible=!1;let r=t.region?t.region.glow:OM[t.index];if(!r)return;let[o,a,l,c,u]=r,h=(o-n.offset.x)/n.repeat.x-.5,f=(a-n.offset.y)/n.repeat.y-.5;if(Math.abs(h)>.5+l*.5/e.aspect||Math.abs(f)>.5+l*.5)return;let d=68,x=2*d/e.projectionMatrix.elements[5];s.visible=!0,s.position.set(h*e.aspect*x,f*x,-d).applyQuaternion(e.quaternion).add(e.position),s.quaternion.copy(e.quaternion),s.scale.setScalar(x*l),s.material.color.set(c),s.material.opacity=u}};function w0(i,t,e){let n=Math.abs(t),s=F((n-12.7)*.165,0,1),r=Math.sign(t*Ys(i)[0]),o=.036*Math.sin(.31*t-.097*e)+.034*Math.sin(.17*t+.268*e),a=.5+.28*Math.cos(.181*t+.076*e)+.22*Math.sin(.114*t-.126*e),l=Ct(F((n-5)/14,0,1)),u=(qo(i)===2?.55:qo(i)===1?.22:.23)+o+a*(.11+.13*l);return u+=l*(.23+.077*Math.sin(e*.31))+(r>0?.44:-.35)*s,(i.index===1||i.megaPark)&&(u+=.26*Ct(F((a-.56)*2.6,0,1))),qo(i)===2&&(u-=.38*Math.exp(-((e%80-39)**2/250+t*t/110))),$t(i.snow,i.shade,F(u,0,1))}function T0(i,t,e,n,s){let[r,o]=Ys(i),a=e+(26-t*Math.sign(r))*o/Math.abs(r)-18,l=Ct(F((a+4)/8,0,1)),c=Math.cos(n)*o-Math.sin(n)*r,u=F(c/Math.hypot(r,o),0,1),h=qo(i)===4?.18*Math.cos(s*.157-t*.058):0,f=.92-(.2+.69*u)*l+h+.035*Math.sin(s*.32+t*.25);return $t(i.snow,i.shade,F(f,0,1))}function E0(i,t){i.uniforms.sunVector={value:t.position},i.vertexShader=`varying vec3 toCamera;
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
    `)}function A0(i,t){i.uniforms.sunVector={value:t.position},i.vertexShader=`varying vec3 parkPosition;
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
    `)}function zM(i,t,e){let n=4+e()*3,s=n*.85,r=17+e()*38,o=e()>.5?"#fa59e9":"#3cd9ff",a=$t("#161538","#4951aa",e()*.52),l=(c,u,h,f,d,x)=>{let g=(m,p)=>t(c+(u?m:0)*f,u?s+.05:m*f,h+p*d);i.quad(g(0,0),g(1,0),g(1,1),g(0,1),x)};i.box(...t(0,0,r*.5-24),2*n,r+48,2*s,{front:a,side:"#101b45",top:"#7686d1"}),i.box(...t(0,0,r+.83),1.37*n,1.72,1.39*s,"#182755"),l(-n,1,-8,.26,r+8,o),l(n-.29,1,-8,.26,r+8,o),l(-n,1,r-.51,2*n,.42,"#c2e8ff");for(let c=r-3;c>-9;c-=2.55){let u=e()<.3?$t(o,"#ffffff",e()*.48):"#3c53a2",h=n*e();l(-n+.48,1,c,n-.64+h,.46,u),h<n*.55&&l(h+.4,1,c,n-.8-h,.46,o),l(-n-.05,0,c,s-.23,.44,e()>.76?o:"#303b8b"),l(n+.05,0,c,s-.23,.44,e()>.76?o:"#303b8b")}r>36&&(i.box(...t(0,0,r+4),.25,7,.25,"#875c9a"),i.box(...t(0,0,r+7.5),.52,.71,.52,"#ff5b89"))}function HM(i,t,e){let n=4+e()*17;for(let s=-3;s<=3;s++){let r=n+e()*3-Math.abs(s)*2.7,o=e()*3,a=s*2.4,l=t(-o+e(),a,-10-e()*35),c=t(-o-1,a-1.34,r-.8),u=t(-o-1.6,a+.27,r+.48),h=t(-o-.74,a+1.29,r),f=t(-o+e()*2,a,r+e()*8);i.tri(c,u,l,s%2?"#9aedff":"#279bcd"),i.tri(u,h,l,s%2?"#178dc6":"#40cef9"),i.tri(c,u,f,"#effdff"),i.tri(u,h,f,"#71deff"),i.tri(c,l,t(3,a-1,r),"#206eb1"),i.tri(h,l,t(3,a+1,r),"#48ccf1")}}function VM(i,t,e){let n=1.4+e()*9;for(let s=-2;s<=2;s++){let r=n-Math.abs(s)*1.3+e()*3,o=s*3.42,a=e()*4,l=t(a,o,r),c=e()>.6?"#522335":"#2a2035",u=t(a-2,o-2.2,r-1.13),h=t(a-3.8,o+.27,r-1.85),f=t(a-2,o+2.23,r-2.28),d=t(a-6.4,o,-29);if(i.tri(u,h,d,c),i.tri(h,f,d,"#251a2e"),i.tri(u,h,l,"#9a4843"),i.tri(h,f,l,c),i.tri(u,d,t(a+5,o-1.5,-15),c),i.tri(f,d,t(a+6,o+1.45,-16),c),s%2){let x=a-3.98,g=o+.3,m=r-1.84;for(let p=0;p<6;p++){let y=x-.69,_=g+e()-.44,v=m-4.35;i.quad(t(x,g,m),t(x,g+.78,m),t(y,_+.76,v),t(y,_,v),"#ff410f"),i.quad(t(x-.04,g+.23,m),t(x-.04,g+.54,m),t(y-.04,_+.51,v),t(y-.04,_+.25,v),"#ffca49"),x=y,m=v,g=_}}}}var GM={afterglow:zM,icefalls:HM,caldera:VM};function cu(i,t,e,n,s){let r=GM[t.region?.sky];if(!r)return;let o=Oe(t.seed+e*607+s*37057);for(let a=e+10;a<e+n;a+=20){let l=t.pipe||t.routes.every(x=>x.hand!==s||a<x.s-10||a>x.s+x.len+10),c=!t.pipe&&t.inGap(a),u=t.pipe?68:l?c?36:31:60,h=t.pipe?17:c?-21:l?3:-14,f=u+o()*7;r(i,(x,g,m)=>[s*(f+x),t.slope(a)+h+m,-a+g],o)}}var Gr="#1d2c40",WM="#99aac2",rl="#ffb11b",qM="#55ffe0",R0={front:"#8492a7",side:"#374963",top:"#e3ecf7"},Ks=25;function ol(i,t,e){let{x:n,s,h:r}=Gi(t,e),{dx:o}=Kl(t,e),a=1/Math.hypot(1,o);return(l,c=0)=>[n+l*a,i.slope(s)+r+c,-s+l*o*a]}function XM(i,t,e,n){let s=ol(e,n,0),r=$t(n.color,Gr,.34),o=e.bank(n.mid),a=Ft.gap/2-(Ft.radius-o)/1.75-.04,[l,c,u]=Ys(e),h=(x,g)=>[n.mid+F(x-n.mid,-a,a),o+e.slope(g)+.055,-g],f=(x,g)=>{let{x:m,h:p,s:y}=Gi(n,x),_=(p-o)/(c+e.slope(u));return h(m-l*_+g*.64,y+u*_)},d="#2f3966";for(let x=1;x<=Ks;x++){let g=x/Ks,m=(x-1)/Ks,p=ol(e,n,g),y=m>=Wi,_=.43+.29*Math.cos((g-.5)*8+n.dir);i.finish("steel",s(-.34),s(.34),p(.34),p(-.34),y?rl:$t(Gr,"#abbaca",_),Si(x-1),Si(x));for(let v of[-1,1]){let b=v*.34,w=v*.44,E=v===1?WM:"#f4f7ff";i.quad(s(b),s(w,-.075),p(w,-.075),p(b),y?"#ffec8b":E),i.finish("paint",s(w,-.075),s(b,-.42),p(b,-.42),p(w,-.075),y?rl:r,Si(x-1),Si(x))}if(x===1||x===Ks){let v=x===1?s:p;i.quad(v(-.44),v(.44),v(.34,-.42),v(-.34,-.42),y?rl:Gr)}t.band(f(m,-1),f(m,1),f(g,1),f(g,-1),d),s=p}for(let x of[.04,.28,.5,.72,.96]){if(n.dir<0&&x===.5)continue;let{x:g,s:m,h:p}=Gi(n,x),y=e.slope(m)+e.bank(g),_=e.slope(m)+p-.31;i.box(g,(_+y)*.5,-m,.28,_-y,.3,R0),i.box(g,y+.08,-m,.83,.34,.82,Gr);let v=(E,P)=>h(g-l*E,m+u*E+P*.28),b=(p-o)/(c+e.slope(u));t.band(v(0,-1),v(0,1),v(b,1),v(b,-1),d);let w=_-.24;i.quad([g-.3,w,-m+.18],[g+.3,w,-m+.18],[g+.39,_,-m+.18],[g-.39,_,-m+.18],R0.side)}}function C0(i,t,e,n,s){for(let r=0;r<i.pipes-1;r++){let o=new Jt,a=new Jt;for(let l=t/Qi;l<(t+e)/Qi;l++)for(let c of[-1,1])XM(o,a,i,Yl(i,r,l,c));o.mesh(n.static,s),a.mesh(n.shade||n.static,s)}}function P0(i,t,e,n=!1){let s=n?"#ff52c6":qM,r=new Jt,o=ol(i,t,0);for(let a=1;a<=Ks;a++){let l=ol(i,t,a/Ks),c=!n&&(a-1)/Ks>=Wi,u=c?rl:s;r.finish("steel",o(-.33,.018),o(.33,.018),l(.33,.018),l(-.33,.018),c?"#ffb21b":n?"#cb1c98":"#1975a6",Si(a-1),Si(a));for(let h of[-1,1]){let f=h*.34,d=h*.47;r.quad(o(f,.028),o(d,.01),l(d,.01),l(f,.028),u),r.quad(o(d,.01),o(d,-.16),l(d,-.16),l(d,.01),c?"#fffdbc":s),r.quad(o(d,-.16),o(d,-.27),l(d,-.27),l(d,-.16),Gr)}if(a%2===0){let h=ol(i,t,(a-.5)/Ks),f=c?Gr:"#f7ffff";r.tri(o(-.31,.051),o(.31,.051),h(0,.051),f)}o=l}if(n){let a=i.slope(t.s)+Gi(t,0).h;for(let l=0;l<2;l++){let c=(u,h)=>[t.x+u,a+2.42+l*.89+h,-t.s];for(let u of[-1,1])r.quad(c(0,0),c(u*1.18,.55),c(u*1.18,.96),c(0,.42),l?"#fff1fb":s)}}for(let[a,l]of n?[[0,s]]:[[0,s],[Wi,rl]]){let{x:c,h:u,s:h}=Gi(t,a);for(let f of[-1,1]){let d=i.slope(h)+u,x=c+f*1.49;r.box(x,d+.35,-h,.18,1.65,.18,Gr),r.box(x,d+1.06,-h,.23,.99,.22,l),r.box(x,d+1.57,-h,.23,.12,.23,"#ffffff")}}return r.mesh(e)}var{radius:Tn,flat:wn,rim:En,arc:ln}=Ft,Oi="#0c1b49",al="#3065db",$M="#c9edff",kd="#ffdd09",Ud=(i,t)=>t>0?i.flags:i.second;function L0(){return Xe(1024,128,(i,t,e)=>{i.fillStyle="#0e1947",i.fillRect(0,0,t,e),i.font="italic 900 112px Race,sans-serif",i.textAlign="right",i.fillStyle="white",i.fillText("POWDER",535,103),i.textAlign="left",i.fillStyle=kd,i.fillText("RUSH",545,103);for(let n of[-1,1])for(let s=0;s<3;s++){let r=t*.5+n*(321+s*49);si(i,s===0?kd:"#7eb8ff",[r-16,0,r+14,0,r-11,128,r-41,128])}})}function YM(i,t,e,n,s){let r=[0,4,wn],o=t.colors?24:32;for(let l=1;l<=o;l++)r.push(wn+(ln-wn)*l/o);let a=r.map(l=>({...Li(l),q:l}));for(let l of[-1,1]){let c=[...a];if(s.includes(l))for(let h of[2,6,12,25,45,72,130,240])c.push({x:En+h,h:t.bank(En+h),q:ln+h,angle:0});let u;for(let h=e;h<=e+n;h+=t.colors?10:5){let f=c.map(({x:d,h:x,q:g,angle:m})=>{let p=F((d-En-5)/20,0,1),y=p*(Math.cos(h*.14+g)*.57-.15),_=d>En?$t(t.snow,t.shade,.17+.38*p):T0(t,l*d,x,l*m,h);return[[l*d,t.slope(h)+x+y,-h],_,[g*l/16,h/16]]});if(u)for(let d=1;d<f.length;d++)for(let x of[u[d-1],u[d],f[d],f[d],f[d-1],u[d-1]])i.vertex(...x);u=f}}}function KM(i,t,e,n,s){let r=Ud(t,s),o=(l,c,u=.038)=>{let{x:h,h:f,angle:d}=Li(l);return[s*(h-u*Math.sin(d)),t.slope(c)+f+u*Math.cos(d),-c]};function a(l,c,u,h=e,f=e+n){i.quad(o(l,h),o(l+c,h),o(l+c,f),o(l,f),u)}a(wn-.14,.19,"#7ab5f3"),a(wn+.22,.07,"#a6d0ff"),a(ln-1.05,.15,al),a(ln-.64,.63,r),a(ln-.68,.06,Oi),t.colors&&(a(ln-2.45,1.24,$t(r,t.shade,.14)),a(ln-2.65,.21,Oi),a(wn+.39,.14,r)),a(Ft.popLine-.28,.45,"#368fff"),a(Ft.popLine+.21,.13,"#f0fcff");for(let l=e;l<e+n;l+=20){let c=t.colors?2:1;for(let u=wn;u<ln-.9;u+=c){let h=Math.min(ln-.9,u+c),d=u<=wn+1||u>=ln-4?"#498af8":"#91c1ff";i.quad(o(u,l),o(u,l+.32),o(h,l+.32),o(h,l),$t(d,t.shade,.36))}for(let u=0;u<5;u++){let h=l+u*4;a(ln-1.52,.46,Oi,h,h+.17),a(wn-(u?.47:1.12),u?.3:.94,al,h,h+.16)}for(let u=0;u<3;u++){let h=wn+13.3+u*2.32,f=$t(u===2?r:al,t.shade,u===2?.12:.38),d=t.colors?3:8;for(let x=0;x<d;x++){let g=x/d,m=(x+1)/d,p=h-2.5*g,y=h-2.5*m;for(let _ of[-1,1]){let v=l+10+_*g*3.54,b=l+10+_*m*3.54;i.finish("paint",o(p,v,.062),o(y,b,.062),o(y+1.02,b,.062),o(p+1.02,v,.062),f)}}}if(!t.colors)for(let u=0;u<4;u++)a(.03,.15,"#87baf9",l+u*5,l+u*5+1.75)}}function ZM(i,t,e,n,s,r){let o=Ud(e,r),a=(l,c,u)=>[r*(En+l),e.slope(u)+Tn+c,-u];i.quad(a(0,.02,n),a(.7,.02,n),a(.7,.02,n+s),a(0,.02,n+s),o);for(let l=n;l<n+s;l+=10){let u=r>0?l+10:l,h=r>0?l:l+10;if(i.quad(a(4.45,-.09,u),a(4.45,-.09,h),a(4.45,1.29,h),a(4.45,1.29,u),Oi),i.quad(a(4.4,1.29,u),a(4.4,1.29,h),a(4.4,1.29+.12,h),a(4.4,1.29+.12,u),o),l/10%2===0)t.panel(a(4.4,.09,u),a(4.4,.09,h),a(4.4,1.24,h),a(4.4,1.24,u));else for(let f=0;f<7;f++){let d=l+f*1.36+.24;i.quad(a(4.39,.12,d),a(4.39,.12,d+.6),a(4.39,1.18,d+1.2),a(4.39,1.18,d+.6),f===3?kd:o)}if(i.pipe(a(4.36,0,l),a(4.36,1.41,l),.081,Oi,4),l/10%4===0){i.pipe(a(4.95,-.1,l),a(4.95,7.42,l),.062,Oi,4);let d=(x,g)=>a(4.95+x*.67,g,l+x*.81);i.quad(d(0,1.7),d(1.48,2.3),d(1.48,7.4),d(0,7.4),o);for(let x=0;x<3;x++){let g=x*.68+2.42;i.quad(d(.038,g),d(1.45,g+.69),d(1.45,g+.97),d(.038,g+.28),$M)}}}}function D0(){let i=Xe(256,160,e=>{let n=(s,r,o,a)=>{let l=e.createRadialGradient(s,r,0,s,r,o);l.addColorStop(0,a),l.addColorStop(.32,"#a2ceff84"),l.addColorStop(1,"#6294ff00"),e.fillStyle=l,e.fillRect(s-o,r-o,o*2,o*2)};e.globalCompositeOperation="lighter",n(104,80,78,"#c1e8ffa0"),n(152,80,78,"#c1e8ffa0");for(let s=-2;s<=2;s++)for(let r=-1;r<=1;r++){let o=128+s*20,a=80+r*18;n(o,a,15,"#fff"),e.fillStyle="#fffce8",e.beginPath(),e.arc(o,a,6.8,0,Math.PI*2),e.fill()}}),t=new he({map:i,transparent:!0,depthWrite:!1,fog:!1,side:pe,blending:yn});return t.forceSinglePass=!0,t.userData.lamp=!0,t}function JM(i,t,e,n){let s=n*(En+10.7),r=t.slope(e)+Tn,o=13.8,a=(u,h,f=0)=>[s+u,r+h,-e+f];i.pipe(a(0,-.9),a(0,o),.145,Oi,6),i.pipe(a(0,-.1),a(0,2.15),.43,Ud(t,n),6);for(let u of[-1,1])i.pipe(a(0,o-2.5),a(-.29*n,o,u*1.65),.072,Oi,5);let l=(u,h,f=0)=>a(u*.48-n*(f*.88+h*.22),o+.97*h-f*.25,n*u*.88+h*.12+f*.48);i.quad(l(-2.29,-1.32),l(2.29,-1.32),l(2.29,1.32),l(-2.29,1.32),Oi);let c=(u,h)=>l(u*5.57,h*3.48,.11);(i.lamps??(i.lamps=new Jt)).panel(c(-1,-1),c(1,-1),c(1,1),c(-1,1))}function jM(i,t,e,n,s){let r=(a,l,c)=>[n*(En+a),t.slope(e+c)+Tn+l,-e-c],o=i.crowd??(i.crowd=new Jt);for(let a=0;a<4;a++){let l=5.4+a*1.42,c=.75*a;i.finish("concrete",r(l,-.34,0),r(l,-.34,25),r(l,c+.54,25),r(l,c+.54,0),"#637496"),i.quad(r(l,c+.54,0),r(l+1.43,c+.54,0),r(l+1.43,c+.54,25),r(l,c+.54,25),"#90a2b6");let u=s()*.65;for(let h=0;h<4;h++){let f=h*6.06+u,d=f+5.78,x=(a+h)%2?.08:.546,g=x+.381,m=s()<.5?.003:.997,p=1-m,y=l+.26+s()*.25,_=c+1.97+s()*.097,v=$t("#93aaf2","#fff1eb",.25+s()*.61);o.panel(r(y,c+.51,f),r(y,c+.51,d),r(y,_,d),r(y,_,f),v,[m,x],[p,x],[p,g],[m,g])}}}function QM(i,t,e,n,s,r){let o=(l,c,u)=>[s*l,t.slope(c)+Tn+u,-c];for(let l of[0,1]){let c=86+l*46,u=h=>{let f=h*.066+l*4+s,d=-6+l*6+Math.sin(f*.58)*3+Math.sin(f*1.31)*4.3+Math.sin(f*3.4)*1.76;return o(c+6*Math.sin(f),h,d)};for(let h=e;h<e+n;h+=5){let f=u(h),d=u(h+5),x=f[1]<d[1],g=o(c-24,h,-12-l*10),m=o(c-24,h+5,-12-l*10),p=x?.23:.09,y=.11+r()*.3,_=(w,E,P)=>w.map((M,S)=>M+(E[S]-M)*P),v=_(f,g,y),b=_(d,m,p);i.quad(g,v,b,m,x?"#6080b1":"#36548b"),i.quad(f,d,b,v,x?"#cfdefb":"#83a4db")}}let a=i.forest??(i.forest=new Jt);for(let l=0;l<n*45/80;l++){let c=65+r()*15,u=e+n*r(),h=t.bank(c)-Tn-1.62,f=6+r()*9+Math.cos(u*.19)*2,d=f*(.21+r()*.08),x=r()>.5?.002:.502,g=x+.496,m=$t("#455384","#bbd2ff",r()*.8),p=(y,_)=>o(c+y*d*.54,u+y*d,h+f*_);a.panel(p(-1,0),p(1,0),p(1,1),p(-1,1),m,[x,0],[g,0],[g,1],[x,1])}}function tS(i,t,e,n,s,r){let o=(h,f,d=0)=>[r*(En+h),e.slope(f)+e.bank(r*(En+h))+d,-f],a=$t(e.flags,Oi,.08),l=5.5/1.75,c=(h,f,d,x=0)=>i.quad(o(h,n,x),o(f,n,x),o(f,n+s,x),o(h,n+s,x),d);c(0,.26,a),c(.32,.56,"#d5e4f4",.045),c(l,l+.38,Oi);let u=$t(e.shade,"#9daec4",.63);for(let h=n;h<n+s;h+=10){let f=l+.38,d=10,x=r===1?"#9fa8bb":"#8995ae";i.finish("concrete",o(l,h),o(l,h+10),o(.26,h+10),o(.26,h),x),t.panel(o(f,h),o(d,h),o(d,h+10),o(f,h+10),u,[f*r/16,h/16],[d*r/16,h/16],[d*r/16,(h+10)/16],[f*r/16,(h+10)/16]),i.quad(o(.56,h,.055),o(.56,h+.14,.055),o(l,h+.14,.055),o(l,h,.055),"#34455d"),i.quad(o(.59,h,.06),o(.59,h+2.7,.06),o(.79,h+2.7,.06),o(.79,h,.06),a)}c(9.86,10,"#849ab5",.024)}var Nd=i=>i.colors.map((t,e)=>eS(e+1,t));function eS(i,t){let e=Xe(512,384,(n,s,r)=>{n.fillStyle=Oi,si(n,Oi,[52,0,510,0,460,384,2,384]),si(n,t,[64,13,495,13,448,370,17,370]);for(let o=0;o<4;o++){let a=44+o*40;si(n,Oi,[a,370,a+13,370,a+63,309,a+50,309])}n.fillStyle="#fff",n.font="italic 900 363px Race,sans-serif",n.textAlign="center",n.fillText(String(i).padStart(2,"0"),261,285);for(let o=0;o<3;o++){let a=248+o*52;si(n,"#ffec6b",[a,349,a+24,349,a+56,303,a+32,303])}});return new he({map:e,side:pe,alphaTest:.42})}function iS(i,t,e,n,s,r,o){let a=new Jt,l=(u,h,f=.042)=>[u,i.slope(h)+f,-h],c=(u,h,f,d,x)=>r.quad(l(u,f),l(u+h,f),l(u+h,d),l(u,d),x);for(let u=t;u<t+e;u+=40){a.panel(l(-3.32,u+12),l(3.32,u+12),l(3.32,u+20),l(-3.32,u+20));for(let h of[-1,1]){c(h*4.67,.17,u+4,u+28,i.flags),c(h*4.99,.07,u+8,u+24,al),c(h*1.4,.19,u+26,u+36,i.flags);for(let p=0;p<3;p++)c(h*5.48,.33,u+10+p*4,u+11+p*4,al);let f=(p,y)=>{let{x:_,h:v,angle:b}=Li(p);return[h*(_-.068*Math.sin(b)),i.slope(y)+v+.068*Math.cos(b),-y]},d=u+15,x=h>0?d+4:d,g=x-h*4,m=ln-8.17;for(let p=0;p<5;p++){let y=p/5,_=(p+1)/5,v=m+4*y,b=m+4*_;a.panel(f(v,x),f(v,g),f(b,g),f(b,x),"#fff",[0,y],[1,y],[1,_],[0,_])}}}o.lanes??(o.lanes=Nd(i)),a.mesh(o.lanes[n],s)}function I0(i,t,e,n,s,r,o,a,l){let c=new Jt,u=new Jt,h=new Jt,f=t*n,d=Oe(i.seed+t*6793);YM(u,i,f,n,a),i.colors&&iS(i,f,n,o,l,c,e);for(let x of[-1,1]){if(KM(c,i,f,n,x),!a.includes(x)){tS(c,u,i,f,n,x);continue}ZM(c,h,i,f,n,x),QM(c,i,f,n,x,Oe(i.seed+t*413+x*13)),cu(c,i,f,n,x);let g=x===1?0:13;for(let p=7;p<n;p+=40)JM(c,i,f+p+g,x);let m=n<80;(t+x)%3!==0?jM(c,i,f+(m?6:14+g),x,d):r(c,i,x*45,f+(m?21:29+g),x);for(let p=0;p<n*18/80;p++){let y=f+n*d(),_=x*(43+d()*24);s(c,i,d,_,y,6+d()*13,!1)}}u.mesh(e.piste,l),c.mesh(e.static,l),c.forest?.mesh(e.pines,l),c.crowd?.mesh(e.crowd||e.pines,l),c.lamps?.mesh(e.lamps||e.static,l),h.p.length&&h.mesh(e.banner,l)}function k0(i,t,e,n,s,r){let o=new hi;if(i.pipes===1)return I0(i,t,e,n,s,r,0,[-1,1],o),o;i.centers.forEach((l,c)=>{let u=new hi;u.position.x=l,o.add(u);let h=c===0?[-1]:c===i.pipes-1?[1]:[],f=x=>i.bank(l+x),d={...i,bank:f,floor:(x,g)=>i.slope(g)+f(x),flags:i.colors[c],second:i.colors[c]};I0(d,t,e,n,s,r,c,h,u)}),C0(i,t*n,n,e,o);let a=[];for(let l of o.children)for(let c of l.isGroup?l.children:[l]){let u=c.geometry.attributes.position.array,h=1/0,f=-1/0,d=-1/0;for(let g=0;g<u.length;g+=3)h=Math.min(h,u[g]),f=Math.max(f,u[g]),d=Math.max(d,u[g+1]-i.slope(-u[g+2]));let x=l.position.x;a.push({node:c,left:h+x,right:f+x,top:d})}return o.userData.pipeBatches={batches:a,from:t*n,to:(t+1)*n,slope:i.slope,spacing:i.spacing,half:i.half},o}function U0(i,t){let e;for(let n of i.values()){let s=n.userData.pipeBatches;if(!s)continue;let r=n.position.z-t.z;if(r>=s.from&&r<s.to){e=n.userData.source;break}}for(let n of i.values()){let s=n.userData.pipeBatches;if(!s)continue;let{batches:r,slope:o,spacing:a,half:l}=s,c=t.x-n.position.x,u=t.y-n.position.y-o(n.position.z-t.z),h=a*Math.round(c/a),f=h-En,d=h+En,x=Math.max(0,Math.abs(c-h)-wn),g=e!==void 0&&n.userData.source===e&&Math.abs(c)<l&&u<Tn-.2&&x*x+(Tn-u)**2<Tn*Tn;for(let{node:m,left:p,right:y,top:_}of r)m.visible=!g||(p<d||(_-u)*(d-c)>=(Tn-u-.12)*(p-c))&&(y>f||(_-u)*(c-f)>=(Tn-u-.12)*(c-y))}}var ll="#12224b",Fd="#faffff",N0="#16e6fb",F0="#ffdf11";function B0(){return Xe(1024,384,(i,t)=>{for(let[e,n]of["PIPE CITY","MEGA PARK"].entries()){i.save(),i.translate(0,192*e),i.fillStyle=ll,i.fillRect(0,0,t,192),i.font="italic 900 152px Race,sans-serif",i.textAlign="center",i.fillStyle=Fd,i.fillText(n,t/2,148,631);for(let s of[-1,1]){i.save(),i.translate(s<0?0:t,0),i.scale(-s,1);for(let r=0;r<3;r++){let o=r*48;si(i,r===2?F0:e?"#ff4081":N0,[o,0,o+32,0,o+70,96,o+32,192,o,192,o+38,96])}i.restore()}i.restore()}})}function O0(i,t,e,n,s,r){let o=s>0,a=o?0:n.tail.x,l=o?2:n.tail.lane,c=n.colors[l],{arc:u,flat:h,rim:f}=Ft,d=(v,b,w=0)=>[v,n.floor(v,b)+w,-b],x=[0,4,h];for(let v=1;v<=24;v++)x.push(Li(h+(u-h)*v/24).x);let g=[];for(let v of n.centers)for(let b of[-1,1]){let E=v*b===n.centers.at(-1)?[2,6,12,25,45,72,130]:[.26,5.5/1.75,6,10];for(let P of[...x,...E.map(M=>M+f)]){let M=v-a+b*P,S=P>f?.41:.32+F((P-h)/Ft.radius,0,1)*(b<0?.5:-.16);g.push({x:M,face:S})}}g.sort((v,b)=>v.x-b.x);let m;for(let v=s;v<=s+r;v+=4){let b=n.blend(v),w=[];for(let{x:E,face:P}of g){let M=F(E,-32,32),S=Vt(M,E,b),C=M===E?n.bank(E,v):Vt(n.bank(M,o?s:s+r),n.city.bank(E+a),b),R=.045*Math.cos(v*.24+S*.34)+.04*Math.sin(v*.11-S*.16),L=Vt(.19+F((Math.abs(E)-12)/6,0,1)*(E>0?.55:.09),P,b);w.push([[S,n.slope(v)+C,-v],$t(n.snow,n.shade,F(L+R,0,1)),[E/16,v/16]])}if(m)for(let E=1;E<w.length;E++)for(let P of[m[E-1],m[E],w[E],w[E],w[E-1],m[E-1]])t.vertex(...P);m=w}for(let v of[-1,1]){for(let b=0;b<r;b+=4){let w=s+b,E=(M,S,C=.095)=>d(v*(Vt(15.6,7.86,n.blend(w+M))+S),w+M,C);i.quad(E(0,0),E(0,.33),E(4,.33),E(4,0),c),i.quad(E(0,.51),E(0,.63),E(4,.63),E(4,.51),ll),b%12===0&&i.quad(E(0,-.45),E(0,-1),E(3,-1),E(3,-.45),N0);let P=(M,S)=>{let{x:C,angle:R}=Li(S);return d(v*(C-.09*Math.sin(R)),w+M,.1)};for(let[M,S,C]of[[u-2.7,1.42,c],[u-.64,.63,ll],[Ft.popLine-.25,.39,"#428aff"]])i.quad(P(0,M),P(0,M+S),P(4,M+S),P(4,M),C)}for(let b=0;b<4;b++){let w=s+11+18*b,E=v*20.8,P=n.floor(E,w),M=(R,L,N=0)=>[E+v*R,P+L,-w+N],S=R=>R*.115,C=1.64;i.pipe(M(0,-1),M(S(9),9),.117,ll,5),i.quad(M(S(1),1),M(S(1)+C,1.4),M(S(9)+C,9.4),M(S(9),9),ll);for(let R=0;R<5;R++){let L=2.05+1.26*R;i.quad(M(S(L),L,.034),M(S(L)+C,L+.4,.034),M(S(L)+C,L+1.08,.034),M(S(L),L+.68,.034),R===4?F0:R%2?Fd:c)}}for(let b=0;b<3;b++){let w=s+54+b*6,E=(P,M)=>d(v*P,w+M,.065);i.quad(E(.12,1.62),E(3.4,0),E(3.4,1.04),E(.12,2.68),b===2?c:"#2680ed")}}let p=s+31,y=p+12,_=o?.5:0;e.panel(d(-6.1,p,.072),d(6.1,p,.072),d(6.1,y,.072),d(-6.1,y,.072),Fd,[0,_],[1,_],[1,_+.5],[0,_+.5])}var hu=class{constructor(t){this.m=t,this.ready=new Map,this.pending=new Map,this.prefetched=0;let e=Xe(32,32,o=>{let a=o.createRadialGradient(16,16,2,16,16,16);a.addColorStop(0,"white"),a.addColorStop(.5,"#ffffffbc"),a.addColorStop(1,"#fff0"),o.fillStyle=a,o.fillRect(0,0,32,32)}),n=new he({map:e,transparent:!0,depthWrite:!1,fog:!1}),s=this.flakes=new nn(new bi(1,1),n,320);s.frustumCulled=!1,s.renderOrder=3,s.visible=!1,t.scene.add(s),this.particle=new Ve;let r=Oe(43415);this.seeds=Array.from({length:320},()=>[r(),r(),r(),r()])}prepare(t,e){this.load=e,this.region=t.region,this.reflection=this.m.sky,this.ready.set(t.region.sky,this.m.sky),this.prefetched=0,this.m.scene.fog.far=t.region.sky==="whiteout"?130:232}warm(t){this.prefetched=t;let e=Rl(t+1).sky;if(this.ready.has(e))return;if(this.pending.has(e))return this.pending.get(e);let n=this.load(e).then(s=>{this.ready.set(e,s)}).catch(()=>{}).finally(()=>this.pending.delete(e));return this.pending.set(e,n),n}blend(t,e,n){let s=Math.round(n*30);if(s<=0)return t;if(s>=30)return e;if(!this.mix){let r=document.createElement("canvas");r.width=768,r.height=512,this.mix=new br(r),this.mix.colorSpace=ze,this.mix.generateMipmaps=!1,this.mix.minFilter=Ei}if(this.frame!==s||this.to!==e||this.from!==t){let r=this.mix.image.getContext("2d");r.globalAlpha=1,r.drawImage(t.image,0,0,768,512),r.globalAlpha=Ct(s/30),r.drawImage(e.image,0,0,768,512),this.mix.needsUpdate=!0,this.from=t,this.to=e,this.frame=s}return this.mix}update(t){let e=this.m,{course:n}=t;this.prefetched!==n.lap&&t.s>32&&this.warm(n.lap);let s=n.region.sky,r=n.tail?.city,o=this.ready.get(r?.region.sky),a=this.ready.get(s),l=r?F((t.s+27)/36,0,1):1,c=l<.5?r:n;this.region!==c.region&&(this.region=c.region,e.scene.fog.color.set(c.fog),e.scene.fog.far=c.region.sky==="whiteout"?130:232,lu(e,c));let u=this.ready.get(c.region.sky);u&&this.reflection!==u&&(this.reflection=u,e.rider.reflect(u));let h=a&&o&&l<1?this.blend(o,a,l):a||o;h&&e.sky!==h&&(h.repeat.copy(e.sky.repeat),h.offset.copy(e.sky.offset),h.updateMatrix(),e.sky=e.scene.background=e.skyMap.value=h,e.skyUV.value=h.matrix),this.flurry(t,this.region.sky)}flurry(t,e){let{m:n,flakes:s,particle:r}=this,o=t.grind?.progress,a=t.rail?.secret==="slide"&&o>.21&&o<.84,l=e==="whiteout"||a,c=e==="caldera"&&!a,u=l?320:c?76:e==="moonwood"?64:e==="icefalls"?42:0,h=t.rail?.secret==="ice"&&o>.27&&o<.8;if(s.visible=!!u&&!h&&!n.settings.lowMotion,!s.visible)return;let f=n.camera,d=t.time;s.material.color.set(c?"#ff9f32":"#efffff");let x=a?Math.sin(Math.PI*(o-.21)/.63):1;s.material.opacity=(l?.81:c?.9:.68)*x,s.count=u;for(let g=0;g<u;g++){let[m,p,y,_]=this.seeds[g],v=2+((y+12-d*(l?.36:.21))%1+1)%1*29,b=a&&g<44,w=b?t.rail.hand*v*(.74+m*1.19-.26*x+.13*Math.sin(d*4+p*12)):((m+d*(l?.26:.026)*(1+_))%1-.5)*v*3.05,E=b?v*(p*.68-.48+.2*Math.sin(d*3+_*12)):(((p+12-d*(c?-.2:.13)*(1+_))%1+1)%1-.5)*v*1.49;r.position.set(w,E,-v).applyQuaternion(f.quaternion).add(f.position),r.quaternion.copy(f.quaternion),r.rotateZ(l?1.02:.04);let P=b?v*(.39+_*.33):Math.min(.019*v,.042+_*.064);r.scale.set(P,P*(b?1:l?2:1.16),1),r.updateMatrix(),s.setMatrixAt(g,r.matrix)}s.instanceMatrix.needsUpdate=!0}};var Xo=112,cl=64,ds=new U,Zs=new U,uu=new U,hl=new U,fu=new U,Bd=new U,nS=new ge,du=class{constructor(t){this.bytes=new Uint8Array(Xo*cl*4).fill(255);let e=new So(this.bytes,Xo,cl);e.minFilter=e.magFilter=Ei,e.needsUpdate=!0;let n=new bi(1,1,7,4);this.indices=n.index.array,this.grid=n.attributes;let s=n.toNonIndexed();s.attributes.position.setUsage(Er),this.mesh=new Te(s,new he({map:e,transparent:!0,depthWrite:!1,color:"#24447b",side:pe})),this.mesh.material.forceSinglePass=!0,this.mesh.visible=!1,this.mesh.frustumCulled=!1,this.joints=Array.from({length:19},()=>new U),t.add(this.mesh)}stroke(t,e,n,s=1){let r=this.bytes,o=(e.x-t.x)/s,a=e.y-t.y,l=1/(o*o+a*a||1),c=.94+Math.min(3.4,.46*(t.z+e.z)),u=n+c,h=Math.max(0,Math.floor(Math.min(t.x,e.x)-u*s)),f=Math.min(Xo,Math.ceil(Math.max(t.x,e.x)+u*s)),d=Math.max(0,Math.floor(Math.min(t.y,e.y)-u)),x=Math.min(cl,Math.ceil(Math.max(t.y,e.y)+u));for(let g=d;g<x;g++)for(let m=h,p=(g*Xo+h)*4+3;m<f;m++,p+=4){let y=(m-t.x)/s,_=g-t.y,v=F((y*o+_*a)*l,0,1),b=(y-v*o)**2+(_-v*a)**2;if(b>=u*u)continue;let w=Math.min(1,(u-Math.sqrt(b))/(2*c));r[p]=Math.max(r[p],255*w*w*(3-2*w))}}update(t,e,n,s){let{mesh:r,joints:o}=this;if(r.visible=!1,!n.visible)return;ds.set(0,0,1).applyQuaternion(n.quaternion);let a=fu.copy(s.position).normalize(),l=ds.dot(a);if(l<.25)return;let c=t.course;hl.set(c.center(t.s)+t.x,n.position.y,-t.s),(t.pipe||t.fall)&&hl.copy(n.position);let u=Math.max(0,fu.subVectors(e.root.position,hl).dot(ds));if(u>=4.8)return;Zs.copy(s.position).normalize().negate().addScaledVector(ds,l);let h=Zs.length()/l;if(h<.001)return;Zs.normalize(),uu.crossVectors(ds,Zs);let f=3.5+1.92*h,d=(u+.84)*h,x=Xo/f,g=cl/3.42;Bd.copy(hl).addScaledVector(Zs,d),r.position.copy(Bd),r.quaternion.setFromRotationMatrix(nS.makeBasis(Zs,uu,ds));let{position:m,uv:p}=this.grid;for(let M=0;M<m.count;M++){let S=(p.getX(M)-.5)*f,C=(p.getY(M)-.5)*3.42,R=fu.copy(Bd).addScaledVector(Zs,S).addScaledVector(uu,C),L=0;if(t.pipe){let N=Math.max(0,Math.abs(R.x-c.centers[t.pipe.lane])-Ft.flat);L=Math.hypot(N,Ft.radius+c.slope(-R.z)-R.y)-Ft.radius+.068}else if(ds.y>.55){let N=hs(c,t.first,R.x,R.z);if(!Number.isFinite(N))return;L=(N+.069-R.y)*ds.y}m.setXYZ(M,S,C,F(L,-.29,.55))}let y=r.geometry.attributes.position;for(let M=0;M<this.indices.length;M++)y.copyAt(M,m,this.indices[M]);y.needsUpdate=!0;for(let M=3;M<this.bytes.length;M+=4)this.bytes[M]=0;e.root.updateWorldMatrix(!0,!0);let _=0,v=(M,S=0,C=0,R=0)=>{let L=fu.set(S,C,R).applyMatrix4(M.matrixWorld).sub(hl),N=Math.max(0,L.dot(ds));return o[_++].set((L.dot(Zs)+N*h-d)*x+Xo/2-.5,L.dot(uu)*g+cl/2-.5,N)},b=(M,S,C)=>this.stroke(M,S,C*g,x/g),w=v(e.head,0,.16,.02),E=v(e.body),P=v(e.body,0,.32);this.stroke(w,w,.168*g,x/g/l),b(P,w,.115),b(P,E,.213);for(let M of e.limbs){let S=v(M.upper),C=v(M.lower),R=v(M.calf),L=v(M.boot);b(P,S,.131),b(S,C,.111),b(C,v(M.glove,0,.11),.094);let N=v(M.top);b(E,N,.126),b(N,R,.139),b(R,L,.122),b(L,v(M.boot,0,-.079,.14),.106)}t.fall?.loose||b(v(e.deck,-.8,.064),v(e.deck,.8,.064),.147),r.material.map.needsUpdate=!0,r.material.opacity=(c.index===2?.34:.52)*Math.min(1,(l-.25)*5)*F(1-u/4.8,0,1),r.material.color.set(c.index===1||c.megaPark?"#362f66":c.pipe?"#142e6f":"#234875"),r.visible=!0}};var xi="#12214b",$o="#0c1430",An="#2cffe9",ul="#0079b8",z0="#ffbe0d",zi="#f7fcff",Yo="#566e8b",zd="#9cb7ce",Ue=(i,t,e)=>[i,e+We*t,-t],ke=(i,t=0,e=0)=>Ue(i.x+t,i.s,i.h+e),ps=(i,t,e=0)=>[i.x+t*i.side[0]+e*i.up[0],We*i.s+i.h+t*i.side[1]+e*i.up[1],-i.s+t*i.side[2]+e*i.up[2]];function H0(i,t,e,n,s){let r=(o,a)=>Ue(t+s*a*Math.sin(o*Math.PI/2),e,n+s*a*Math.cos(o*Math.PI/2));for(let o=0;o<4;o++){for(let[a,l,c]of[[1.1,.6,xi],[1,.75,An],[.74,.69,zi]]){let u=(h,f)=>{let d=r(h,f);return d[2]+=.1*(1.15-a),d};i.quad(u(o,a),u(o+1,a),u(o+1,l),u(o,l),c)}i.tri(r(o,.46),r(o+1,.46),Ue(t,e-.32,n),[An,ul,"#0e5fec",zi][o])}}function sS(i,t){let{s:e,x:n}=t;for(let s of[-1,1]){let r=n+4.6*s,o=Ue(r,e,-.15),a=Ue(r,e,5.2);i.pipe(o,a,.245,xi,6),i.pipe(Ue(r-s*.15,e-.14,.5),Ue(r-s*.15,e-.14,5.12),.12,An,5),i.pipe(a,Ue(n,e,6.9),.236,xi,6),i.pipe(Ue(r,e-.18,5.19),Ue(n,e-.18,6.89),.12,An,5),i.box(...a,.79,.34,.76,zi);let l=(c,u,h)=>Ue(r+s*c,e+u,h);i.finish("paint",l(-.1,-.21,1.15),l(.89,-.21,.7),l(.89,-.21,4.44),l(-.1,-.21,4.84),ul);for(let c=0;c<3;c++){let u=c*.85+1.42;i.quad(l(-.05,-.24,u),l(.89,-.24,u-.4),l(.89,-.24,u-.06),l(-.05,-.24,u+.34),An)}for(let c=0;c<5;c++){let u=e-24+c*5,h=n-1.7*s,f=(d,x)=>Ue(h-1.37*s*d,u+x,.11);i.quad(f(0,1),f(1,0),f(1,.61),f(0,1.58),ul),i.quad(f(0,1.57),f(1,.6),f(1,.87),f(0,1.84),An)}}H0(i,n,e-.42,6.17,1.95)}function rS(i,t){let{path:e,secret:n}=t,s=n==="lift",r=n==="ice",o=s?.27:r?.83:1.19;for(let a=0;a<100;a++){if(r&&a>=32&&a<76)continue;let l=e[a],c=e[a+1],u=a>=Cn*100?z0:a>=10&&a<=31?An:"#0399d6",h=x=>o+(4.5-o)*Jn(x.at),f=(x,g,m)=>ps(x,h(x)*g,m),d=(x,g,m,p,y)=>i.finish("steel",f(l,x,m),f(l,g,p),f(c,g,p),f(c,x,m),y,Si(a),Si(a+1));d(-1,1,0,0,a>=79?z0:s?zd:r?"#8dcded":"#d4eaff"),d(1,-1,-.42,-.42,xi);for(let x of[-1,1])if(d(.78*x,x,.022,.022,u),d(x,x,0,-.36,a%6?ul:zi),a<32||a>=79){let g=(m,p)=>ps(e[a+p],h(e[a+p])*m*x,.04);a%4===1&&a<98&&i.quad(g(.62,0),g(.62,1),g(0,2),g(0,1),a>=79?xi:zi)}s&&a>9&&a%3===0&&i.pipe(ke(l,0,-.22),ke(l,0,-.55),.32,$o,5,.23)}for(let a of[12,20,84,91]){let l=e[a];l.h<2||(i.pipe(ke(l,0,-.33),Ue(l.x,l.s,-.3),.34,Yo,5,.53),i.box(...ke(l,0,-.49),2.95,.24,1.05,xi))}}function oS(i,t,e){let n=e/2,s=(a,l,c)=>[a,l,c*n],r=[[-4.36,1.54,.81,xi],[-4.18,1.88,.94,"#b30f32"],[-3.29,2.08,1,"#ff3147"],[-2.98,2.11,1,$o],[-2.78,2.08,1,"#244665"],[-1.82,2.04,.98,"#6da8c3"],[-1.59,2.01,.97,"#163857"],[-.65,1.92,.93,"#ee173e"],[-.3,1.95,.94,xi],[-.16,2.14,1,zi],[0,2.12,1]],o=(a,l)=>{let[c,u,h]=r[l],f=a%8,d=[-.83,.83,1,1,.83,-.83,-1,-1][f],x=[1,1,.83,-.83,-1,-1,-.83,.83][f];return s(d*u,c,x*h)};for(let a=0;a<8;a++){for(let l=0;l<10;l++){let c=$t(r[l][3],$o,a===0?.02:a<=3?.21:.37);i.quad(o(a,l),o(a+1,l),o(a+1,l+1),o(a,l+1),c)}i.tri(o(a,0),o(a+1,0),s(0,-4.36,0),xi),i.tri(o(a,10),o(a+1,10),s(0,0,0),"#d8eaff")}for(let a of[-1,1]){i.box(...s(a*1.8,.056,0),.18,.1,.86*e,An);for(let l of[-.81,-.35,0,.35,.81])i.pipe(s(a*2.09,-3,l),s(a*1.94,-.61,l),.07,$o,4);for(let l of[-.76,.76])i.pipe(s(l,-3,a),s(l,-.62,.93*a),.074,xi,4);i.box(...s(a*1.11,-3.55,a),.59,.24,.13,"#ffef96")}i.pipe(s(t*2,-.1,0),s(t*2.83,4.5,0),.165,xi,6),i.box(...s(t*2.83,4.5,0),.41,.49,1.6,Yo)}function aS(i,t,e,n){let{s,len:r,hand:o,path:a}=t,l=o*37.6,c=24.8;for(let f of[28,65]){let d=a[f],x=o*41;i.pipe(Ue(x,d.s,-5),Ue(x,d.s,29.5),.55,Yo,6,.32),i.box(...Ue(x,d.s,29.5),3,.47,.94,xi),i.box(...Ue(x,d.s,29.83),3,.24,1,zi),i.pipe(Ue(d.x,d.s,0),ke(d,0,-.52),.54,Yo,7,.38),i.box(...ke(d,0,-.54),3.82,.39,1.43,$o);for(let g of[-1,1])i.pipe(ke(d,0,-3.4),ke(d,g*1.76,-.67),.126,zd,5),i.box(...ke(d,g*1.64,-.23),.41,.28,.87,ul)}for(let f of[0,.27])i.pipe(Ue(l+o*2.83,s-16,c+4.58+f),Ue(l+o*2.83,s+r+21,c+4.58+f),.079,$o,4);let u=new Jt;oS(u,o,r*.061);let h=u.mesh(n,e);h.rotation.x=Math.atan(We),e.userData.ride=f=>{let d=s+.54*r,x=d+F(f.s-d,-.67*r,.66*r)*.57;h.position.set(...Ue(l,x,c))}}function lS(i,t,e){let n=Oe(938),{s,len:r,hand:o}=e,a=(c,u,h)=>{let f=Ct(F((c-.62)/.38,0,1)),d=11*(1-Ct(F((c-.65)/.35,0,1)));return Ue(o*31*(1-f)+h*Math.sin(u),s+c*r,d+6.8-h*Math.cos(u))},l=24;for(let c=0;c<l;c++){let u=c*2*Math.PI/l,h=(c+1)*2*Math.PI/l,f=$t("#14588a","#6dc7fb",Math.abs(Math.cos(u*1.5))*.6);for(let x=0;x<12;x++){let g=.28+x*.044,m=g+.044,p=$t(f,"#91faff",x%3?.24:n()*.62),y=(M,S)=>a(M,S,7.09),_=y(g,u),v=y(g,h),b=y(m,h),w=y(m,u);i.quad(a(g,u,10.2),a(m,u,10.2),a(m,h,10.2),a(g,h,10.2),$t(f,"#cefbff",c*.03));let E=(M,S)=>[M/6,S*.42],P=$t(p,xi,.065+n()*.21);t.vertex(_,p,E(c,x)),t.vertex(v,p,E(c+1,x)),t.vertex(w,p,E(c,x+1)),t.vertex(v,P,E(c+1,x)),t.vertex(b,P,E(c+1,x+1)),t.vertex(w,P,E(c,x+1)),x%3||i.quad(a(g,u,7.04),a(g,h,7.04),a(g+.003,h,7.04),a(g+.003,u,7.04),x%2?An:zi)}let d=(x,g)=>a(.28,x,g);if(i.quad(d(u,7.1),d(u,10.2),d(h,10.2),d(h,7.1),f),c>=6&&c<=18){let x=a(.26+n()*.04,(u+h)*.5,11.6+n()*3);i.tri(d(u,8.1),d(h,8.1),x,c%2?zi:"#89edff"),i.tri(d(h,8.1),a(.39,h,10.4),x,f)}}for(let c of[e,e.high])for(let u=32;u<76;u+=2){let h=c.path[u],f=c.path[u+2];for(let d of[-1,1])i.quad(ps(h,d*.43),ps(h,d*.57),ps(f,d*.57),ps(f,d*.43),An)}}function Od(i,t,e,n,s,r){let o=([a,,l])=>[a/9,l/9];i.panel(t,e,n,s,r,o(t),o(e),o(n),o(s))}function cS(i,t,e){let{s:n,len:s,hand:r}=e;for(let l=0;l<4;l++){let c=.275+l*.11,u=31*r,h=n+c*s,f=s*.098,d=l===0?12.12:13,x=(m,p,y)=>Ue(u+m,h+p,d+y);for(let m of[-1,1]){let p=m*f/2;i.finish("timber",x(-6.2,p,-13),x(6.2,p,-13),x(6.2,p,-2.8),x(-6.2,p,-2.8),"#9d5740"),i.tri(x(-6.2,p,-2.8),x(6.2,p,-2.8),x(0,p,0),"#582439"),i.finish("timber",x(6.2*m,-f/2,-13),x(6.2*m,f/2,-13),x(6.2*m,f/2,-2.8),x(6.2*m,-f/2,-2.8),"#72423e");let y=(_,v,b)=>x(m*_,v*(f/2+.55),b);Od(t,y(0,-1,-.06),y(0,1,-.06),y(7,1,-3.08),y(7,-1,-3.08),m>0?"#c2d7f7":zi),i.quad(y(7,-1,-3.08),y(7,1,-3.08),y(7,1,-3.55),y(7,-1,-3.55),xi);for(let _ of[-5.06,-8.47])for(let v of[-4.4,-1.48,1.48,4.4]){let b=(w,E)=>x(v+w,p+m*.038,_+E);i.quad(b(-.77,-.96),b(.77,-.96),b(.77,.96),b(-.77,.96),"#ffcf7a"),i.pipe(x(v,p+m*.081,_-.96),x(v,p+m*.081,_+.96),.072,xi,4)}}let g=l===2?3.3:.81;i.box(...x(r*4.2,0,g-2.8),1.95,5.6,2.35,"#793f3d"),i.box(...x(r*4.2,0,g),2.25,.38,2.62,xi),i.box(...x(r*4.2,0,g+.21),2.38,.13,2.73,zi)}let o=e.high.path[50],a=e.high.path[58];Od(t,ke(o,-1.88),ke(o,1.88),ke(a,1.88),ke(a,-1.88),zi);for(let l of[-1.76,1.76]){i.pipe(ke(o,l),ke(a,l),.16,An,5),i.pipe(ke(o,l,-.23),ke(a,l,-.23),.24,xi,5);for(let c of[o,a])i.pipe(ke(c,l,-.23),ke(c,r*1.2,-2.1),.1,Yo,5)}for(let l of[o,a])i.pipe(ke(l,r*1.2,-2),ke(l,r*1.2,-9),.27,zd,6)}function hS(i,t,e,n,s){let r=Oe(2701),o=new Jt,{s:a,len:l,hand:c}=e;for(let h=0;h<40;h++){let f=1.2+r()*3.8,d=c*(r()*15+3.6),x=r()*6,g=r()*18;o.ball(d,x,g,f,f*1.41,f,(m,p)=>$t("#769ac7",zi,F(m*.34+.066*Math.sin(p),0,1)),7,4)}let u=o.mesh(s,n);n.userData.ride=h=>{let f=F((h.s-a)/l,.16,.87),d=h.grind?.shortcut&&h.rail?.secret==="slide",x=Ct(F((f-.32)*2.6,0,1)),g=a+f*l-7+24*Math.sin(f*Math.PI)-(d?23*x:0),m=c*(49-15*x+(d?12*Math.sin(Math.PI*x):0));u.position.set(...Ue(m,g,14+1.92*Math.sin(h.time*3.2))),u.rotation.x=Math.sin(8*f)*.42};for(let h=43;h<65;h+=2){let f=e.high.path[h],d=e.high.path[h+2];for(let x of[-1,1]){let g=b=>ps(b,x*1.72),m=b=>ke(b,x*(4.8+1.18*Math.cos(b.s)),-5.5+1.6*Math.sin(b.s)),p=g(f),y=g(d);Od(t,ps(f,0),ps(d,0),y,p,x>0?"#c1ddfc":zi);let _=m(f),v=m(d);i.tri(p,y,_,"#94c4ec"),i.tri(y,v,_,"#75acdf"),i.finish("concrete",_,v,ke(d,0,-26),ke(f,0,-26),Yo)}}}function V0(i,t,e,n,s){if(sS(i,e),rS(i,e),e.secret==="lift"&&aS(i,e,s,n.static),e.secret==="roofs"&&cS(i,t,e),e.secret==="ice"&&lS(i,t,e),e.secret==="slide"&&hS(i,t,e,s,n.static),e.secret!=="ice"){let r=e.high.path[54],o=new Jt;H0(o,r.x,r.s,r.h+2.25,1.17);let a=o.mesh(n.static,s),l=s.userData.ride;s.userData.ride=c=>{l?.(c),a.visible=c.s<r.s-2.7}}}var Js="#132450",G0="#425f8c",mu="#f8fcff",uS="#ffbc08",W0="#fff25a",fS=i=>i.loop?["#f92c62","#940863","#ff7c3e"]:["#15ffe3","#1851e8","#91fcff"],qr=(i,t,e=0)=>[i,t*We+e,-t],pu=(i,t,e)=>[i.x+t*i.side[0]+e*i.up[0],We*i.s+i.h+t*i.side[1]+e*i.up[1],-i.s+t*i.side[2]+e*i.up[2]];function X0(i,t,e){let{path:n,loop:s}=e,[r,o,a]=fS(e),l=s?2.54:.69,c=s?.63:.43,u=n.length-1,h=m=>(4.5-l)*Jn(m.at),f=i.shadows??(i.shadows=new Jt),d=(m,p)=>{let y=p*(l+h(m)+.32),_=Math.max(0,m.h+y*(m.side[1]+We*m.side[2])),v=m.x+y*m.side[0]+_*1.19;return qr(Math.min(13.5,v),m.s-y*m.side[2]-_*.715,.068)},x=(m,p,y)=>pu(m,p+Math.sign(p)*Math.min(Math.abs(p)/l,1)*h(m),y);for(let m=0;m<u;m++){let p=n[m],y=n[m+1],_=(S,C=0)=>x(p,S,C),v=(S,C=0)=>x(y,S,C),b=(S,C,R,L,N,G)=>G?i.finish(G,_(S,C),_(R,L),v(R,L),v(S,C),N,Si(m),Si(m+1)):i.quad(_(S,C),_(R,L),v(R,L),v(S,C),N),w=p.at/e.length>=Cn,E=w?uS:r,P=Math.min(1,Math.max(0,.39+.48*p.up[1]-.38*p.up[0]-.26*p.up[2])),M=w?"#ffc417":s?$t("#647faf","#fff2df",P):$t("#122058","#3b78af",P);if(s&&!w){let S=p.at/12,C=y.at/12;t.panel(_(-l),_(l),v(l),v(-l),M,[0,S],[.44,S],[.44,C],[0,C])}else b(-l,0,l,0,M,"steel");b(l,-c,-l,-c,m%9===0?"#4a5872":"#293958","steel");for(let S of[-1,1]){let C=S*l,R=C+S*(s?.38:.165);if(b(C,0,R,.045,E,"paint"),b(R,.045,R,-.095,m%7===0?mu:w?W0:a),b(R,-.095,R,-c,w?"#ff8209":m%9===0?E:o,"paint"),b(R,-c,C,-c,Js),s&&b(C,-.64,S*(l-.47),-.99,m%9===0?r:"#213970"),m%8<3&&b(C-S*.15,.014,C-S*.28,.014,w?Js:r),s&&m%4===0){let L=Math.min(m+4,u);i.quad(_(S*1.65,-.65),_(S*1.78,-.65),pu(n[L],S*.12,-1.19),pu(n[L],0,-1.19),G0)}}if(m%6===0||m===u-1){let S=s?l+.38:l+.165;i.quad(_(-S,-.12),_(S,-.12),_(S,-c),_(-S,-c),Js)}if(m%7===1&&m+2<=u){let S=w?Js:s?"#3263ce":mu,C=(R,L)=>x(n[m+2],R,L);for(let R of[-1,1]){let L=R*l*.51;i.finish("paint",_(L,.041),v(L,.041),C(0,.041),v(0,.041),S)}}(p.h<17||y.h<17)&&f.band(d(p,-1),d(p,1),d(y,1),d(y,-1),"#384478")}let g=s?[.082,.123,.88,.92]:e.turns===2?[.115,.5,.885]:[.154,.846];for(let m of g){let p=n[Math.round(u*m)];if(!(p.h<.35))for(let y of[-1,1]){let _=p.x+y*(s?2:1.4);i.pipe(qr(_,p.s,-.06),pu(p,y*l*.77,-c*.68),.17,G0,5),i.box(_,We*p.s+.13,-p.s,.69,.27,.95,Js)}}for(let m of[-1,1]){let p=m*4.9,y=(_,v,b=0)=>qr(p+m*_,e.s+b,v);i.pipe(y(0,0),y(.58,6.5),.17,Js,5),i.pipe(y(.08,.3),y(.58,6.1),.117,r,5),i.finish("paint",y(.12,1.1),y(1.35,1.76),y(1.76,6.4),y(.53,5.9),o);for(let _=0;_<4;_++){let v=1.68+_*.95,b=.2+_*.077;i.quad(y(b,v,-.05),y(b+1,.5+v,-.05),y(b+1,.85+v,-.05),y(b,.35+v,-.05),_===3?W0:mu)}i.quad(y(0,.12,-18),y(-.28,.12,-18),y(-1.8,.12),y(-1.4,.12),r)}}var fl=[0,3.5,11,26,50,85,152],js=[1,.956,.86,.715,.51,.27,0];function Wr(i,t,e){let n=fl[e],s=i+t*351,r=Math.sin(s*.177)+.7*Math.sin(s*.097)+.45*Math.sin(s*.438),o=.88*Math.sin(s*.82)+.53*Math.sin(s*2.33)+.94*Math.cos(s*.29),l=(3.1+Math.max(0,r+.74)**1.56*1.5+o)*(1-e/fl.length)**2-n,c=43+r*3.1+o+n*(.53+.071*r);return qr(t*c,i,l)}function q0(i,t,e,n){let s=n?e.end:e.s,r=n?-1:1,o=n?"#3edcfc":"#fa4070",a=(u,h,f)=>qr(u,s+f*r,h);function l(u,h){if(u<0||u>20)return Wr(s,Math.sign(u),h);let f=(u-10)/10,d=Math.cos(u*.78)*.67+Math.sin(u*1.7+.6+s*.37),x=Math.sin(s*.12+u*2+h)*.6+d,g=fl[h],m=Math.sqrt(g),p=f*(32+.33*g)+.39*m*x,y=f**6,_=m*(1+.82*x)+g*.12+y*(1.44+d)*Math.min(1,g);return a(p,-g+m*d*.43,_)}for(let u=-1;u<=20;u++)for(let h=0;h<fl.length-1;h++){let f=l(u,h),d=l(u+1,h),x=l(u+1,h+1),g=l(u,h+1),m=(u+1)/22,p=m+1/22,y=Math.sin(u*.7)>.36,_=h===0?"#fbf6ff":h>=4?"#b1a8cc":y?"#dcedff":"#b1cbf9";t.panel(f,d,x,g,_,[m,js[h]],[p,js[h]],[p,js[h+1]],[m,js[h+1]])}if(i.quad(a(-18,-.04,.035),a(18,-.04,.035),a(18,-.82,.89),a(-18,-.82,.89),o),!n)return;let c=(u,h,f)=>qr(u,s+h,f);for(let u=-8;u<8;u++){let h=u*2;i.quad(c(h,0,.09),c(h+2,0,.09),c(h+2,1.3,.09),c(h,1.3,.09),u%2?Js:o)}for(let u of[-1,1]){let h=u*14;i.pipe(c(h,1,-.2),c(h,1,7),.22,Js,6);for(let f=0;f<3;f++)i.box(h,s*We+3+f*1.23,-s-1,.69,.84,.68,f===1?mu:o);for(let f=0;f<5;f++){let d=8+f*5;i.quad(c(u*11,d,.1),c(u*8,d+2,.1),c(u*8,d+3,.1),c(u*11,d+1,.1),"#258dd9")}}}function $0(i,t,e,n,s,r,o,a,l,c){let u=n+s;for(let f of e.gaps)f.s>=n&&f.s<u&&q0(i,t,f,!1),f.end>=n&&f.end<u&&q0(i,t,f,!0);let h=(f,d)=>e.gaps.every(x=>f+d<x.s||f-d>x.end);for(let f of[-1,1]){cu(i,e,n,s,f);let d=(g,m)=>h(g,m)&&e.routes.every(p=>f!==p.hand||g+m<p.s||g-m>p.s+p.len),x=g=>qr(f*32,g,e.bank(f*32,g));for(let g=n;g<u;g+=2){if(e.inGap(g+1))continue;let m=(g-n)/s,p=m+2/s;t.panel(x(g),x(g+2),Wr(g+2,f,0),Wr(g,f,0),"#f8faff",[m,1],[p,1],[p,.88],[m,.88]);for(let y=0;y<fl.length-1;y++)t.panel(Wr(g,f,y),Wr(g+2,f,y),Wr(g+2,f,y+1),Wr(g,f,y+1),f>0?"#dbe4ff":"#a9bce8",[m,js[y]],[p,js[y]],[p,js[y+1]],[m,js[y+1]])}for(let g=0;g<6;g++){let m=n+7+g*13.1+3.6*Math.sin(g*13+f*3+n);d(m,5)&&a(i,e,()=>.5+.5*Math.cos(m*.9),f*(31+3.2*Math.cos(m)),m,3.1+1.5*Math.sin(m*.38),6.4+3.1*Math.cos(m*.47))}for(let g=0;g<17;g++){let m=n+(g+r())*s/17,p=f*(20.5+r()*9);d(m,6)&&(e.region&&["caldera","afterglow","icefalls"].includes(e.region.sky)&&g%3||(g%4===0?a(i,e,r,p,m,1.7+r()*1.7,3+r()*4.7):o(i,e,r,p,m,(4+r()*9.5)*(e.region?.sky==="moonwood"?1.39:1))))}for(let g=0;g<4;g++){let m=n+g*20;!d(m,4)||e.gaps.some(p=>p.s>m&&p.s-m<32)||(l(i,e,f*17.65,m,-f,g%2?e.flags:e.second,g%2===1),h(m+8,9)&&c(i,e,f*16.5,f*16.69,m+1,14,e.second,.13))}}}var ms="#fffef6",wi="#0b2343",dS="#ff4e16",Ko="#ffdf00";var xe=(i,t,e,n=0)=>[i.center(e)+t,i.slope(e)+n,-e],yi=(i,t,e,n=0)=>[i.center(e)+t,i.floor(t,e)+n,-e];function Z0(){let i=new De;return i.colorSpace=bn,i.wrapS=i.wrapT=Ns,i.anisotropy=4,i}function J0(){return Xe(1024,128,(i,t,e)=>{i.fillStyle=wi,i.fillRect(0,0,t,e);for(let n=0;n<32;n++)for(let s=0;s<4;s++)(n<9||n>22)&&(n+s)%2&&(i.fillStyle=ms,i.fillRect(n*32,s*32,32,32));i.fillStyle=Ko,i.textAlign="center",i.textBaseline="middle",i.font="italic 900 124px Race, sans-serif",i.fillText("FINISH",t/2,e/2-5,420)})}function pS(i,t,e){let n=t.megaPark?[-32,-27,-22,-20,-18,-17.9,-17.6,-17,-16,-15,-14,-13,-10,-5,0,5,10,13,14,15,16,17,17.6,17.9,18,20,22,27,32]:[-100,-60,-44,-32,-27,-22,-20,-19,-18,-17.9,-17.6,-17,-16,-15,-14,-13,-11,-8,-5,-2,1,4,7,10,12,13,14,15,16,17,17.6,17.9,18,19,20,22,27,32,44,60,100],s;for(let r=e;r<=e+qe;r+=2){let o=n.map(a=>{let l=Math.abs(a),c=F((l-19)/8,0,1),u=t.megaPark?0:c*(Math.sin(a*.33+r*.071)*.86+.54*Math.cos(a*.36-r*.193));return[yi(t,a,r,u),w0(t,a,r),[a/16,r/16]]});t.megaPark&&t.inGap(r-1)&&(s=null);for(let a=1;s&&a<n.length;a++)for(let l of[s[a-1],s[a],o[a],o[a],o[a-1],s[a-1]])i.vertex(...l);s=o}}function gu(i,t,e,n,s,r,o,a=.065){let l=Math.ceil(r/2);for(let c=0;c<l;c++){let u=s+c*r/l,h=s+(c+1)*r/l;i.quad(yi(t,e,u,a),yi(t,n,u,a),yi(t,n,h,a),yi(t,e,h,a),o)}}var Vd=i=>i.index===2?"#152955":i.index===0||i.index===3?"#2a5289":"#393266";function j0(i,t,e,n,s,r=s){let o=(a,l)=>yi(t,e+s*a,n+r*l,.059);(i.shadows??(i.shadows=new Jt)).panel(o(-1,-1),o(1,-1),o(1,1),o(-1,1),Vd(t),[.015,.004],[.265,.004],[.265,.254],[.015,.254])}function dl(i,t,e,n,s,r,o=!0){let[a,l,c]=yi(t,n,s,o?-.55:-1.35),u=r*(.188+e()*.068),h=e()<.5?.002:.502,f=h+.496,d=Math.sign(n)*(.37+e()*.51),[x,g,m]=Ys(t),p=t.region?t.region.light===6||t.region.light===1:t.index===1||t.megaPark,y=$t(t.snow,t.shade,o?.21:e()*.49+.22),_=$t(t.shade,t.shadeDeep,.39),v=p?"#ffd5ae":t.snow,b=i.forest??(i.forest=new Jt),w=(L,N,G)=>{let O=(gt,q)=>[a+gt*L,l+q*r,c+gt*N],J=$t(G,_,.69),V=(gt,q)=>{let Z=gt*L*x>0?v:G;return[O(gt,q),$t(J,Z,q),[h+(f-h)*(.5+.5*gt),q]]},j=V(-1,0),rt=V(1,0),ft=V(1,.31),Dt=V(-1,.31),Gt=V(h>.5?.25:.5,1),zt=V(h>.5?-.47:-.31,1);for(let gt of[j,rt,ft,ft,Dt,j,Dt,ft,Gt,Gt,zt,Dt])b.vertex(...gt)};if(w(u,u*d,y),o&&(Math.abs(n)<t.half||r>7)&&w(-u*d,u,$t(y,_,.18)),!o||Math.abs(n)>28||(j0(i,t,n,s,u*1.43),x*n<0&&Math.abs(n)>t.half))return;let E=(r+(Math.abs(n)>17?2:0))/(g-m*.145),P=-x*E,M=m*E,S=(L,N)=>yi(t,n+P*N+u*L*m/x,s+M*N+u*L,.087),C=Math.ceil(Math.abs(P)/1.44),R=i.shadows??(i.shadows=new Jt);for(let L=0;L<C;L++){let N=L/C,G=(L+1)/C;if(t.inGap?.(s+M*G-u))break;let O=.27+N*.723,J=.27+G*.723;R.panel(S(-1,N),S(1,N),S(1,G),S(-1,G),Vd(t),[h,O],[f,O],[f,J],[h,J])}}function Hd(i,t,e,n,s,r,o){let[a,l,c]=yi(t,n,s,-1.42),u=e()>.46,h=u?.522:.002,f=u?.999:.517,d=i.details??(i.details=new Jt),x=$t(t.snow,t.shade,.27);j0(i,t,n,s,r*1.41,r*.94);let g=(m,p)=>[a+m*r,l+p*o,c+Math.sign(n)*m*r*.48];d.panel(g(-1,0),g(1,0),g(1,1),g(-1,1),x,[h,.003],[f,.003],[f,.997],[h,.997])}function xu(i,t,e,n,s,r,o=!1){let[a,l,c]=yi(t,e,n),u=o?4.8:2.17;i.pipe([a,l-.12,c],[a,l+u,c],o?.055:.035,wi,4);let h=a+s*(o?.9:.88);if(o){let f=(d,x,g=.04)=>[a+s*d,l+x,c+g];i.finish("paint",f(0,1.01),f(.82,1.36),f(.82,u-.03),f(0,u),r);for(let d=0;d<3;d++){let x=1.4+.61*d;i.quad(f(.02,x,.062),f(.82,x+.44,.062),f(.82,x+.64,.062),f(.02,x+.2,.062),ms)}}else i.tri([a,l+u,c],[h,l+u-.32,c-.16],[a,l+u-.63,c],r)}function Y0(i,t,e,n,s){let[r,o,a]=yi(t,e,n,-1),l=(u,h,f)=>[r+u,o+h,a+f],c={front:"#87432a",side:"#602e29",top:"#af6a35"};for(let u of[-1,1]){i.finish("timber",l(-4,-1,3*u),l(4,-1,3*u),l(4,4.75,3*u),l(-4,4.75,3*u),"#e2dfeb"),i.finish("timber",l(4*u,-1,-3),l(4*u,-1,3),l(4*u,4.75,3),l(4*u,4.75,-3),"#c7c4de"),i.box(...l(u*4,4.54,0),.19,.3,6.31,"#4c2819");for(let h of[-1,1])i.box(...l(u*4,2,h*3),.27,5.86,.21,"#48292a")}i.box(...l(0,4.75,0),8.65,.25,6.42,wi);for(let u of[1,-1])i.tri(l(0,7.23,3*u),l(-4,4.75,3*u),l(4,4.75,3*u),c.side),i.quad(l(0,7.45,4),l(0,7.45,-4),l(4.83*u,4.92,-4),l(4.83*u,4.92,4),u>0?t.snow:t.shade),i.quad(l(4.83*u,4.92,4),l(4.83*u,4.92,-4),l(4.83*u,4.51,-4),l(4.83*u,4.51,4),t.shade),i.quad(l(4.83*u,4.92,4),l(0,7.45,4),l(0,7.11,4),l(4.83*u,4.51,4),t.snow);i.box(...l(-2.2,6.8,-1),.82,2.6,.87,c),i.box(...l(-2.2,8.1,-1),1.04,.18,1.04,ms);for(let u=-1;u<2;u++){let h=t.index===0?"#ffed98":"#ffc733";i.box(...l(u*2.6,3.35,3.1),1.36,1.36,.15,wi),i.box(...l(u*2.6,3.35,3.19),1.15,1.14,.14,h),i.box(...l(u*2.6,3.35,3.28),.074,1.23,.096,wi),i.box(...l(-4.12*s,2.9,u*1.7),.21,1.67,.97,h)}}function Q0(i,t,e,n,s,r,o){let a=(l,c)=>t(e+l*s,n+c*r);for(let l of[-1,1])i.finish("paint",a(0,.95),a(.5*l,.5),a(.5*l,.12),a(0,.57),o)}function mS(i,t,e,n){let{x:s,s:r,w:o,len:a,mega:l}=e,c=r-a,u=e.gap?"#ff2861":e.xl?"#6521d1":l?t.flags:t.second,h=(g,m,p=0)=>xe(t,g,m,ai(e,m)+p),f=(g,m)=>xe(t,g,m,ai(e,m,g)+.043),d=[0,.23,.77,1];for(let g=0;g<12;g++){let m=c+a*g/12,p=c+a*(g+1)/12,y=s-o*.5,_=s+o*.5,v=$t(t.snow,t.shade,.16+.2*g/12);n.panel(h(y,m,.04),h(_,m,.04),h(_,p,.04),h(y,p,.04),v,[y/16,m/16],[_/16,m/16],[_/16,p/16],[y/16,p/16]),g===11&&i.quad(h(y,p-.32,.058),h(_,p-.32,.058),h(_,p,.058),h(y,p,.058),u);for(let b of[-1,1]){let w=s+b*o*.5;for(let E=1;E<d.length;E++){let P=w+b*Pn*d[E-1],M=w+b*Pn*d[E];i.quad(f(P,m),f(P,p),f(M,p),f(M,m),g===11?u:E===2?t.shadeDeep:t.shade),g===11&&i.quad(xe(t,P,r),f(P,r),f(M,r),xe(t,M,r),t.shadeDeep)}i.quad(h(w,m,.064),h(w-b*.27,m,.064),h(w-b*.27,p,.064),h(w,p,.064),u),i.quad(h(w-b*.31,m,.065),h(w-b*.43,m,.065),h(w-b*.43,p,.065),h(w-b*.31,p,.065),ms),(g===2||g===6||g===9)&&i.quad(h(w-b*.02,m,.077),h(w-b*.27,m,.077),h(w-b*.27,m+.36,.077),h(w-b*.02,m+.36,.077),ms)}}let x=(g,m)=>h(g,m,.093);for(let g=0;g<(e.xl?4:l?3:2);g++)Q0(i,x,s,r-5.56-2.52*g,o*.4,2.63,$t(u,t.shade,.15));for(let g of[-1,1])xu(i,t,s+g*(o/2+.28),r-.35,g,u,!0);i.quad(h(s-o/2,r,.04),h(s+o/2,r,.04),xe(t,s+o/2,r),xe(t,s-o/2,r),t.shadeDeep)}function gS(i,t,e){let{x:n,s,len:r}=e,o=(f,d,x)=>xe(t,n+f,d,Di(e,d)+x);for(let f=0;f<16;f++){let d=s+r*f/16,x=s+r*(f+1)/16,g=f===0||f===15?Ko:t.rail;(f%4===0||f===15)&&(i.pipe(xe(t,n,d,-.22),o(0,d,-.1),.115,wi,5),i.pipe(xe(t,n-.58,d,.04),xe(t,n+.58,d,.04),.103,wi,5));for(let m of[-1,1])i.quad(o(.64*m,d,-.025),o(.64*m,x,-.025),o(.64*m,x,-.42),o(.64*m,d,-.42),g),i.quad(o(.64*m,d,0),o(.64*m,x,0),o(.64*m,x,-.08),o(.64*m,d,-.08),ms),i.quad(o(.44*m,d,.029),o(.44*m,x,.029),o(.64*m,x,.029),o(.64*m,d,.029),Ko);i.finish("steel",o(-.64,d,0),o(.64,d,0),o(.64,x,0),o(-.64,x,0),f===0?Ko:"#485875",Si(f),Si(f+1))}i.quad(o(-.64,s,0),o(.64,s,0),o(.64,s,-.42),o(-.64,s,-.42),t.rail);let a=i.shadows??(i.shadows=new Jt),[l,c,u]=Ys(t),h=(f,d)=>{let x=Di(e,d)/c;return yi(t,n+.97*f-l*x,d+u*x,.055)};for(let f=0;f<8;f++){let d=s+r*f/8,x=d+r/8;a.band(h(-1,d),h(1,d),h(1,x),h(-1,x),Vd(t))}for(let f of[-1,1])i.quad(xe(t,n+f*1.73,s-3.6,.08),xe(t,n+f*1.73,s,.08),xe(t,n+f*1.13,s,1.06),xe(t,n+f*1.13,s-3.6,.07),t.shade);i.quad(xe(t,n-1.16,s-3.6,.08),xe(t,n+1.16,s-3.6,.08),xe(t,n+1.16,s,1.06),xe(t,n-1.16,s,1.06),t.rail)}function xS(i,t,e){let{x:n,s,len:r,w:o}=e,a=(l,c)=>xe(t,l,c,.124);gu(i,t,n-o/2,n+o/2,s,r,"#0070db");for(let l=0;l<3;l++)Q0(i,a,n,s+r*l/3,o*.73,3.7,Ko);for(let l of[-1,1])gu(i,t,n+o*l/2,n+o*l*.43,s,r,"#2df7ff",.13)}function K0(i,t,e,n){let{x:s,s:r,type:o}=n;o==="pine"?(dl(i,t,e,s,r,n.height),i.pipe(xe(t,s,r,.04),xe(t,s,r,1.35),.44,dS,8)):(i.pipe(xe(t,s-3.5,r,.49),xe(t,s+3.5,r,.49),.54,"#783b28",8),i.pipe(xe(t,s-3.42,r,.89),xe(t,s+3.42,r,.89),.27,t.snow,8));let a=s,l=o==="pine"?1.15:.64,c=(u,h)=>xe(t,a+u,r-(o==="pine"?1.72:.59),h+l);i.quad(c(-1,-.52),c(1,-.52),c(1,.52),c(-1,.52),"#ff4e24");for(let u=-1;u<=1;u++)i.quad(c(u*.6-.25,-.37),c(u*.6,-.37),c(u*.6+.27,.37),c(u*.6+.02,.37),wi)}function yS(i,t,e){let n=t.length,s=(r,o,a=0)=>xe(t,r,n+a,o);for(let r of[-1,1]){i.box(...s(19*r,8.1),1.12,14,1.3,wi),i.box(...s(19*r,5.1),1.44,8.25,1.46,t.flags);for(let o=0;o<4;o++)i.box(...s(19*r,4.2+o*1.28),1.5,.46,1.55,ms);for(let o=0;o<7;o++)xu(i,t,(16+o*.55)*r,n+12-o*5,r,o%2?t.flags:t.second,!0)}for(let r=0;r<38;r++)for(let o=0;o<3;o++){let a=r-19,l=n+o;i.quad(yi(t,a,l,.19),yi(t,a+1,l,.19),yi(t,a+1,l+1,.19),yi(t,a,l+1,.19),(r+o)%2?wi:ms)}e.panel(s(-19,11,-.8),s(19,11,-.8),s(19,15,-.8),s(-19,15,-.8)),i.box(...s(0,13),39.3,4.24,1.16,Ko)}function vS(i,t,e,n,s){let r=t.center(e),o=(h,f=0,d=0)=>[r+h,t.slope(e)+16+2*(h/47)**2+f,-e-h*.26+d],a=h=>{let f=(m,p,y)=>[m,p,y];h.pipe(f(-.31,0,0),f(0,-1.27,0),.081,"#495761",5),h.pipe(f(-.32,-.06,0),f(-.11,-.86,0),.063,"#a4adc0",4),h.box(...f(-.31,0,0),.54,.24,.39,"#2c3c52");let d=[[-1.34,1],[1.34,1],[1.65,.65],[1.65,-.65],[1.34,-1],[-1.34,-1],[-1.65,-.65],[-1.65,.65]],x=[[-3.98,.74,"#102338"],[-3.86,.87,"#8b2028"],[-3.55,.986,"#c4322c"],[-3.02,1,"#131d2c"],[-2.94,1,"#182d45"],[-2.37,1,"#426680"],[-2.23,1,"#88adc2"],[-1.69,.946,"#13273b"],[-1.53,.94,"#d13d2f"],[-1.36,.97,"#22304a"],[-1.24,.92,"#e8f1fa"],[-1.16,.8]],g=(m,p)=>{let[y,_]=d[m%8],[v,b]=x[p];return f(y*b,v+(p===5?.147*Math.sin(m%8*1.3):0),_*b*1.19)};for(let m=0;m<8;m++){let p=m===0?.02:m===4?.34:m<4?.23:.52;for(let y=0;y<x.length-1;y++){let _=$t(x[y][2],wi,p);h.quad(g(m,y),g(m+1,y),g(m+1,y+1),g(m,y+1),_)}h.tri(g(m,0),g(m+1,0),f(0,-3.98,0),wi),h.tri(g(m,11),g(m+1,11),f(0,-1.16,0),ms)}for(let m of[-1,1]){for(let p of[-1,-.33,.33,1]){let y=p*1.34;h.quad(f(y-.056,-2.97,1.2*m),f(y+.056,-2.97,1.2*m),f(y*.94+.056,-1.55,1.14*m),f(y*.94-.056,-1.55,1.14*m),"#102032")}h.quad(f(-1.21,-3.28,m*1.2),f(1.21,-3.28,m*1.2),f(1.21,-3.23,m*1.2),f(-1.21,-3.23,m*1.2),"#ffd19f")}};for(let h of[-42,42])i.pipe(o(h,-26),o(h,.64),.38,wi),i.box(...o(h,.29),1.45,.43,4.7,wi);for(let h=-90;h<90;h+=9)i.pipe(o(h,0,0),o(h+9,0,0),.087,wi,3),i.pipe(o(h,.34,0),o(h+9,.34,0),.063,wi,3);let l=new Jt;a(l);let c=new nn(l.geometry(),n.static,8),u=new Ve;c.boundingSphere=new Nn(new U(...o(0)),95),s.add(c),s.userData.lift=h=>{for(let f=0;f<c.count;f++){let d=(f*22+h*4.2)%176-88;u.position.set(...o(d)),u.rotation.z=.016*Math.sin(h*1.88+f*4.3),u.updateMatrix(),c.setMatrixAt(f,u.matrix)}c.instanceMatrix.needsUpdate=!0},s.userData.lift(0)}function t1(i,t,e,n=qe){var f;if(i.pipe)return k0(i,t,e,n,dl,Y0);let s=t*qe,r=i.city&&(s===i.pipeStart-qe||i.tail&&t===0),o=Oe(i.seed+6394349*(t+5)),a=new hi,l=new Jt,c=new Jt,u=new Jt,h=i.megaPark?new Jt:null;if(r||pS(c,i,s),r)O0(l,c,u,i,s,qe);else if(h)$0(l,h,i,s,qe,o,dl,Hd,xu,gu);else for(let d of[-1,1]){for(let x=0;x<(i.index===3?5:13);x++){let g=s+(x+o())*qe/13,m=d*(19.8+o()*9.8),p=3.75+o()*8;x%5===2?Hd(l,i,o,m,g,1.3+o()*2,2.6+o()*3):dl(l,i,o,m,g,p)}for(let x=0;x<(i.index===3?11:36);x++){let g=s+o()*qe,m=d*(30+o()*34);dl(l,i,o,m,g,4+o()*11,!1)}i.index!==3&&(t+d)%4===0&&Y0(l,i,d*24,s+36,d),(t+d)%3===0&&Hd(l,i,o,d*31,s+64,8.3,11.3);for(let x=0;x<4;x++){let g=s+20*x;xu(l,i,d*17.65,g,-d,x%2?i.flags:i.second,x===0),gu(l,i,d*16.5,d*16.64,g+1,15,$t(i.second,i.shade,.42),.13)}if((t+d)%3===0)for(let x=0;x<7;x++){let g=s+6*x,m=d*18.15,p=(y,_)=>yi(i,m,g+y,_);l.pipe(p(0,-.2),p(0,1.52),.069,i.flags,5);for(let y=0;y<4;y++)l.quad(p(0,.18+y*.34),p(6,.18+y*.34),p(6,.27+y*.34),p(0,.27+y*.34),i.flags)}}!i.megaPark&&i.index!==3&&t>=0&&(t===0||t%5===0)&&s<i.length-130&&vS(l,i,s+73,e,a);for(let d of i.objects)if(!(d.s<s||d.s>=s+qe)){if(d.secret?V0(l,c,d,e,a):d.type==="stunt"&&X0(l,c,d),d.type==="ramp"&&mS(l,i,d,c),d.type==="rail"&&gS(l,i,d),d.type==="boost"&&xS(l,i,d),d.type==="log"&&K0(l,i,o,d),d.type==="pine"){let x=new Jt;K0(x,i,o,d);let g=x.forest.mesh(e.pines,a);((f=a.userData).canopies??(f.canopies=[])).push({tree:g,s:d.s}),x.mesh(e.static,a),x.shadows?.mesh(e.shade||e.static,a)}d.type==="finish"&&yS(l,i,u)}return c.mesh(e.piste,a),l.mesh(e.static,a),l.forest?.mesh(e.pines,a),l.details?.mesh(e.details,a),l.shadows?.mesh(e.shade||e.static,a),u.p.length&&u.mesh(r?e.junction:e.sign,a),h?.p.length&&h.mesh(e.cliff,a),a}function _S(){return Xe(160,160,i=>{let t=(s,...r)=>{let o=i.createLinearGradient(24,16,136,144);r.forEach((a,l)=>o.addColorStop(l/(r.length-1),a)),i.beginPath(),i.arc(80,80,s,0,Be),i.fillStyle=o,i.fill()};t(79,"#fff5ae","#b46808","#66330e"),t(77,"#ffbc11","#fffde7","#ffca36","#bd5904","#fffdb0","#fdb626"),t(69,"#ac4302","#ff9400","#fffebc"),t(64,"#f79404","#ffb400","#ffe160","#ffaf00","#ed7000","#ffdf2c");let e=Oe(724);for(let s=0;s<300;s++){let r=Be*e(),o=62*e();i.fillStyle=s%2?"#ffffff26":"#803e051c",i.fillRect(80+Math.cos(r)*o,80+Math.sin(r)*o,2,.75)}for(let s=0;s<40;s++)i.save(),i.translate(80,80),i.rotate(s*Be/40),i.fillStyle=s%5?"#b46c0b83":"#fff9c8",i.fillRect(-.8,69,1.6,5),i.restore();let n=[84,24,37,88,69,88,48,138,126,65,94,65,117,24];i.save(),i.translate(1,4),si(i,"#913c08",n),i.restore(),i.shadowColor="#d47409",i.shadowBlur=4,si(i,"#fffef0",n)})}function bS(){let i=new Jt,t=(e,n,s)=>[Math.sin(e)*n,Math.cos(e)*n,s];for(let e=0;e<48;e++){let n=e*Be/48,s=(e+1)*Be/48,r=(l,c,u,h,f)=>i.quad(t(n,l,c),t(s,l,c),t(s,u,h),t(n,u,h),f),o=.5+.5*Math.sin(3*n+1.15),a=$t("#be5b0a","#fff08a",o*o);r(2.56,-.23,2.56,-.036,$t("#8c3605","#ffb015",.5+.5*Math.cos(n))),r(2.56,-.036,2.64,.035,"#fff8da"),r(2.64,.035,2.91,.035,e%12<2?"#fff8ce":e%12===2?"#cf5300":$t("#ff8a00","#ffe324",o)),r(2.91,.035,2.98,-.038,a),r(2.98,-.038,2.98,-.23,$t("#572d0f","#b46600",o)),e%12===0&&i.tri(t(n-.081,2.61,.081),t(n+.081,2.61,.081),t(n,2.24,.081),"#fffeda")}return i}var yu=class{constructor(t,e){this.count=48;let n=new Da(.53,20),s=new he({map:_S(),side:pe,alphaTest:.4});this.tokens=new nn(n,s,this.count),this.tokens.frustumCulled=!1,this.tmp=new Ve,t.add(this.tokens);let r=bS().geometry();this.hoops=Array.from({length:7},()=>{let a=new Te(r,e);return t.add(a),a});let o=Xe(64,64,a=>{let l=a.createRadialGradient(32,32,0,32,32,31);l.addColorStop(0,"#fffcd3"),l.addColorStop(.24,"#ffed6999"),l.addColorStop(1,"#ffed5900"),a.fillStyle=l,a.fillRect(0,0,64,64)});this.glow=new nn(new bi(2.15,2.15),new he({map:o,depthWrite:!1,opacity:.196,transparent:!0,blending:yn}),this.count),this.glow.frustumCulled=!1,t.add(this.glow)}update(t){let e=0,n=0,s=t.course,r=t.fall?Math.min(6,t.crash*14,t.fall.age*14)-1.2:-1.2;for(let o=t.first;o<s.objects.length;o++){let a=s.objects[o];if(a.s-t.s>145)break;if(!(a.s-t.s<r||a.type!=="bolt"&&a.type!=="hoop"||t.collected.has(a.key))){if(a.type==="bolt"&&e<this.count){let l=t.time*4.5+a.key*.47,c=this.tmp;c.position.set(...xe(s,a.x,a.s,a.h+Math.sin(l)*.104)),c.rotation.set(-.3,.51*Math.sin(l),.03*Math.cos(l)),c.updateMatrix(),this.tokens.setMatrixAt(e,c.matrix),c.position.z-=.12,c.updateMatrix(),this.glow.setMatrixAt(e,c.matrix),e++}if(a.type==="hoop"&&n<this.hoops.length){let l=this.hoops[n++];l.position.set(...xe(s,a.x,a.s,a.h)),l.visible=!0,l.scale.setScalar(a.radius/2.85),l.rotation.set(-.18,-Math.atan((s.center(a.s+2)-s.center(a.s-2))*.25),t.time*.83,"YXZ")}}}for(;n<this.hoops.length;n++)this.hoops[n].visible=!1;this.tokens.count=this.glow.count=e,this.tokens.instanceMatrix.needsUpdate=this.glow.instanceMatrix.needsUpdate=!0}};function MS(){return Xe(96,96,(i,t,e)=>{let n=Oe(428),s=i.createLinearGradient(0,0,t,0);for(let[r,o]of[[0,"#fff0"],[.08,"#f6faffaa"],[.19,"#fff9"],[.24,"#56729b8a"],[.28,"#365079cd"],[.33,"#5975a17a"],[.66,"#58719855"],[.75,"#7a99b7aa"],[.79,"#fcfdffde"],[.84,"#e7f4ff6e"],[1,"#fff0"]])s.addColorStop(r,o);i.fillStyle=s,i.fillRect(0,0,t,e);for(let r=0;r<480;r++){let o=n()*3;i.fillStyle=r%3?"#ffffffe0":"#7396c386",i.fillRect((r%2?.19:.8)*t+(n()-.5)*23,e*n(),o,1+o)}})}var vu=class{constructor(t){this.max=350,this.seed=Oe(97),this.at=0,this.dust=[],this.tmp=new Ve;let e=Xe(64,64,r=>{let o=Oe(721),a=r.createRadialGradient(32,32,1,32,32,31);a.addColorStop(0,"#ffffff97"),a.addColorStop(.31,"#ffffff82"),a.addColorStop(.7,"#ffffff21"),a.addColorStop(1,"#ffffff00"),r.fillStyle=a,r.fillRect(0,0,64,64);for(let l=0;l<23;l++){let c=o()*Be,u=5+o()*15,h=32+Math.sin(c)*u,f=32+Math.cos(c)*u,d=r.createRadialGradient(h,f,1,h,f,3+o()*9);d.addColorStop(0,"#ffffffd0"),d.addColorStop(1,"#fff0"),r.fillStyle=d,r.fillRect(h-12,f-12,24,24)}for(let l=0;l<315;l++){let c=o()*Be,u=o()*29,h=.37+o()**2*1.52;r.fillStyle="rgba(255,255,255,"+(.12+o()*.7)+")",r.fillRect(32+Math.sin(c)*u,32+Math.cos(c)*u,h,h)}});this.puffs=new nn(new bi(2,2),new he({map:e,transparent:!0,depthWrite:!1}),this.max),this.puffs.frustumCulled=!1,this.puffs.renderOrder=2,t.add(this.puffs),this.fade=new _r(new Float32Array(this.max),1).setUsage(Er),this.puffs.geometry.setAttribute("fade",this.fade),this.impacts=new nn(new bi(2,2),this.puffs.material.clone(),240),this.puffs.material.onBeforeCompile=r=>{r.vertexShader=`attribute float fade; varying float density;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 density=fade;`),r.fragmentShader=`varying float density;
`+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.a*=density;`)},this.impacts.frustumCulled=this.impacts.visible=!1,this.impacts.renderOrder=2,t.add(this.impacts);let n=new Bi;this.trails=new Float32Array(1944),n.setAttribute("position",new ui(this.trails,3).setUsage(Er));let s=new Float32Array(1296);for(let r=0;r<s.length;r+=12)s.set([0,0,1,0,0,1,0,1,1,0,1,1],r);n.setAttribute("uv",new ui(s,2)),this.track=new Te(n,new he({map:MS(),transparent:!0,opacity:.56,side:pe,depthWrite:!1})),this.track.material.forceSinglePass=!0,this.track.frustumCulled=!1,t.add(this.track),this.last=null,this.pos=0,this.freq=0}reset(){this.dust.length=0,this.at=0,this.freq=0,this.last=null,this.impacts.visible=!1,this.trails.fill(0),this.track.geometry.attributes.position.needsUpdate=!0}rebase({city:t,x:e,s:n}){let s=t.slope(n);for(let o of this.dust)o.x-=e,o.y-=s,o.z+=n;this.last=null;let r=this.trails;for(let o=0;o<r.length;o+=3)r[o]-=e,r[o+1]-=s,r[o+2]+=n;this.track.geometry.attributes.position.needsUpdate=!0}spray(t,e,n,s="snow"){let r=this.seed,o=t.pipe?t.turn:t.edge??t.turn,a=-Math.sign(Math.abs(o)>.12?o:t.vx||1),l=t.course,c=l.center(t.s)+t.x,u=l.slope(t.s)+t.h,h=-t.s,f=t.pipe?.angle??Math.atan(t.across||0),d=-Math.sin(f),x=Math.cos(f);for(let g=0;g<e;g++){let m=s==="edge",p=s==="snow"||m,y=p&&r()<.52,_=p?(y?.012+r()*.048:.084+r()*.13)*n:.04+r()*.051,v=(m?.15:p?.31:.48)+r()*(m?.18:.29),b=r()-.5,w=this.dust[this.at];w||(this.dust[this.at]=w={});let E=s==="rail",P=p?0:E?.06:1.1;if(Object.assign(w,{x:c+b*.5-t.turn*.48-.1,y:u+P+.09+r()*.16,z:h+.32+r()*.43,dx:(b*7+(p?a*Math.abs(o)*3.1:0))*n,dy:(.62+r()*(E?2.62:4.1))*n,dz:-r()*2.6-(p?t.speed*.12:0),rot:r()*6.2,life:v,left:v,initial:_,color:p?$t(l.snow,l.shade,r()*.75):r()>.6?"#fffad0":s==="rush"?"#08edff":"#ffcb00",rail:E,edge:m,drift:p&&!y}),m){let M=Math.abs(o)>.08?a:Math.sign(b);w.dx+=M*(.9+r()*3.78)*n,w.dz=-t.speed*(.42+r()*.33),w.dx+=t.vx*.57,w.dy=(.72+r()*(y?4.9:2.9))*n,w.color=$t("#fbfdff",l.shade,r()*(y?.4:.36))}if(f){let M=w.y-u,S=b*.44;w.x=c+d*M+x*S,w.y=u+x*M-d*S;let C=w.dy,R=w.dx;w.dx=x*R+d*C,w.dy=x*C-d*R}this.at=(this.at+1)%this.max}}drawImpacts(t,e,n){let{impacts:s,tmp:r}=this,o=t.fall;if(s.visible=!1,!o)return;let a=0,l=o.impacts;for(let c=l.length-1;c>=0;c--){let u=l[c],h=o.age-u.time;if(h>.65)break;let f=Oe(273+c*73),d=u.power,x=(36+68*d)*(n?.36:1);for(let g=0;g<x&&a<s.instanceMatrix.count;g++){let m=u.rail&&g%3!==0,p=m||g%4===0,y=.24+f()*.4,_=f()-.5,v=f(),b=f(),w=f(),E=f()*Be;if(h>y)continue;let P=.57+d*.82;r.position.set(_*(.45+h*P*11),.09+h*(.8+v*P*(p?7:4)),-h*(1+b*10)),r.position.applyQuaternion(u.surface).add(u.position),r.position.y-=se*.5*h*h,r.quaternion.copy(e.quaternion),r.rotateZ(E+h*3);let M=(1-h/y)*P*(p?.038+w*.06:.1+w**2*.25+h*.45);r.scale.set(M,m?M*4:M,1),r.updateMatrix(),s.setMatrixAt(a,r.matrix),m?pl.set(g%2?"#ffae21":"#fff7b3"):pl.setRGB(.49+.51*w,.65+.35*w,1),s.setColorAt(a++,pl)}}s.visible=a>0,s.count=a,s.instanceMatrix.needsUpdate=!0,a&&(s.instanceColor.needsUpdate=!0)}update(t,e,n,s){let r=t.course;this.drawImpacts(t,s,n);let o=!t.air&&!t.rail&&!t.ramp&&(!t.fall||!t.fall.stoppedAt&&t.fall.centroid.y+t.fall.clearance<.5),a=t.skid||0,l=t.pipe?F(Math.abs(t.turn)+t.brake*.9+Math.abs(Math.sin(t.pipe.angle))*.35,0,1):F(Math.abs(t.edge)*.7+a,0,1),c=t.fall?Math.min(120,15*t.boardSpeed):(66+l*156)*F(t.speed/11,0,1),u=t.rail&&!t.grind.loft;if(this.freq+=e*(u?67:o?c:t.rush?22:0)*(n?.48:1),this.freq>1){let d=u?t.grind.snow?"snow":"rail":t.rush?"rush":"edge";this.spray(t,Math.floor(this.freq),u?.65:.79+l*.79,d),this.freq%=1}let h=t.fall?.44:t.pipe?.206+.18*l:.154+.05*l+.34*a;if(!o)this.last=null;else if(!this.last||this.last.s<t.s-.24){let d={s:t.s};if(t.pipe){let x=t.pipe.speed*t.pipe.direction,g=Math.hypot(x,t.speed)||1,m=p=>{let{x:y,h:_,angle:v}=Li(t.pipe.q+p*t.speed/g);return xe(r,t.pipe.offset+y-.048*Math.sin(v),t.s-p*x/g,_+.048*Math.cos(v))};d.a=m(-h),d.b=m(h)}else{let x=(r.center(t.s+1)-r.center(t.s-1))*.5,g=t.vx+x*t.speed,m=1/(Math.hypot(t.speed,g)||1),p=y=>{let _=t.s-y*g*m,v=t.x+y*t.speed*m+r.center(t.s)-r.center(_);return xe(r,v,_,r.bank(v,_)+.045)};d.a=p(-h),d.b=p(h)}this.last&&(this.trails.set([...this.last.a,...this.last.b,...d.a,...d.a,...this.last.b,...d.b],this.pos),this.pos=(this.pos+18)%this.trails.length,this.track.geometry.attributes.position.needsUpdate=!0),this.last=d}let f=0;for(let d of this.dust){if(d.left<=0)continue;if(d.left-=e,d.x+=e*d.dx,d.y+=e*d.dy,d.z+=e*d.dz,d.dy-=se*e,d.y<r.slope(-d.z)-.12){d.left=0;continue}let x=1-F(d.left/d.life,0,1),g=d.drift?(1-x)**2*(d.edge?.54:.63):1-x*.66;if(g<.025)continue;this.fade.setX(f,g);let m=d.initial*(d.drift?1+x*1.87:1-x),p=this.tmp;p.position.set(d.x,d.y,d.z),s?p.quaternion.copy(s.quaternion):p.quaternion.identity(),p.rotateZ(d.rot+d.left*(d.rail?.6:2.2)),d.rail?p.scale.set(m*.62,m*3.45,1):p.scale.set(m,m,1),p.updateMatrix(),this.puffs.setMatrixAt(f,p.matrix),this.puffs.setColorAt(f,Array.isArray(d.color)?pl.fromArray(d.color):pl.set(d.color)),f++}this.fade.needsUpdate=!0,this.puffs.count=f,this.puffs.instanceMatrix.needsUpdate=!0,f&&(this.puffs.instanceColor.needsUpdate=!0)}},pl=new ee;function e1(i){let t=Xe(128,128,n=>{let s=n.createRadialGradient(64,64,0,64,64,62);s.addColorStop(0,"#fff"),s.addColorStop(.33,"#ffffffb5"),s.addColorStop(.76,"#ffffff2a"),s.addColorStop(1,"#fff0"),n.fillStyle=s,n.fillRect(0,0,128,128),n.filter="blur(5px)",n.fillStyle="#ffffffd8",n.beginPath(),n.ellipse(64,64,11,45,0,0,Be),n.fill()}),e=new Te(new bi(1.65,2.68),new he({map:t,transparent:!0,opacity:.52,color:"#142c58",depthWrite:!1,side:pe}));return e.material.forceSinglePass=!0,i.add(e),e}var _u=class{constructor(t){this.verts=14,this.sides=[-1,1].map((e,n)=>{let s=new Bi,r=new Float32Array((this.verts-1)*18),o=new ui(r,3).setUsage(Er);s.setAttribute("position",o);let a=new he({color:n?"#ffde29":"#27f9fb",opacity:.83,transparent:!0,side:pe,depthWrite:!1}),l=new Te(s,a);return l.frustumCulled=!1,t.add(l),{side:e,pos:o,array:r,mesh:l,mat:a,dots:[]}}),this.clock=0}reset(){for(let t of this.sides)t.mesh.visible=!1,t.dots.length=0}update(t,e,n,s){let r=e.air,o=e.fall?.loose&&e.fall.age<.85,a=o||e.rail?.stunt||r&&(r.special||r.spin.duration||r.flip.duration||r.boosted);if(s||!a&&!e.rush){this.reset();return}this.clock+=n,t.deck.updateWorldMatrix(!0,!1);for(let{pos:l,array:c,mesh:u,mat:h,dots:f,side:d}of this.sides){let x=new U(d*.949,.12,0).applyMatrix4(t.deck.matrixWorld),g=f.at(-1);for((!g||this.clock-g.t>.009)&&f.push({p:x,t:this.clock});f.length>this.verts||this.clock-f[0].t>.163;)f.shift();if(u.visible=f.length>=2,!u.visible)continue;h.color.set(d<0?"#00eaff":r?.special?.color||"#ffbd0c"),h.opacity=.83*(o?F((.85-e.fall.age)/.36,0,1):1);let m=0;for(let p=1;p<f.length;p++){let y=f[p].p,_=f[p-1].p,v=.065*(p-1)/f.length,b=.065*p/f.length;c.set([_.x,_.y+v,_.z,y.x,y.y+b,y.z,y.x,y.y-b,y.z,y.x,y.y-b,y.z,_.x,_.y-v,_.z,_.x,_.y+v,_.z],m),m+=18}c.fill(0,m),l.needsUpdate=!0}}};var ml=new U,bu=new U;function i1(i){let t=i.fall;return ml.copy(t.centroid).applyQuaternion(t.surface),ml.x+=i.course.center(i.s)+i.x,ml.y+=i.course.slope(i.s)+i.h,ml.z-=i.s,ml}function n1(i,t){let e=i.fall;if(!e.loose||e.age>=2.4)return 0;let n=Ct(F((2.4-e.age)/1.05,0,1))*Ct(F(e.age/.28,0,1));return bu.subVectors(e.loose.position,t).clampLength(0,5.8),t.addScaledVector(bu,(i.pipe?.145:.34)*n),bu.length()*.54*n}function s1(i,t,e){for(let n=12;n>0;n--){let s=n/12,r=-Vt(e.z,t.z,s),o=Vt(e.x,t.x,s)-i.center(r),a=i.floor(o,r);t.y=Math.max(t.y,e.y+(a+.1-e.y)/s+.95)}}function r1(i,t){let{size:e,horizon:n,key:s}=t;for(let r of Object.values(i).flat()){let o=r===i.cliff,a=r===i.piste?"snow":r===i.static?"surfaces":o?"granite":r.userData.lamp?"lamps":"sky";r.customProgramCacheKey=()=>"park "+a,r.onBeforeCompile=l=>{r===i.piste&&E0(l,s),r===i.static&&A0(l,s),l.uniforms.parkSky=t.skyMap,l.uniforms.parkUV=t.skyUV,l.uniforms.parkSize={value:e},l.uniforms.horizon={value:n};let c=o?"varying float belowSnow;":"";if(l.vertexShader=c+`varying vec3 parkView;
`+l.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          parkView=mvPosition.xyz;
          ${o?`vec3 crag=(modelMatrix*vec4(transformed,1.)).xyz;
          belowSnow=-crag.y-crag.z*(${We});`:""}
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
      `)}}}var Mu=class{constructor(t,e,n){this.settings=e,this.media=n,this.canvas=t;let r=document.createElement("canvas").getContext("webgl2",{powerPreference:"high-performance"}),o=r?.getExtension("WEBGL_debug_renderer_info");this.software=!r||!!(o&&/swiftshader|llvmpipe|software renderer/i.test(r.getParameter(o.UNMASKED_RENDERER_WEBGL))),r?.getExtension("WEBGL_lose_context")?.loseContext(),this.software?this.renderer=new zo(t):this.renderer=new Bh({canvas:t,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.camera=new ci(60,1,.06,265),this.aim=new U,this.scene=new vr,this.materials={lamps:D0(),banner:new he({map:L0(),side:pe}),cliff:new he({vertexColors:!0,side:pe}),static:new he({vertexColors:!0,side:pe}),piste:new he({vertexColors:!0,side:pe,map:Z0()}),shade:new he({vertexColors:!0,side:pe,transparent:!0,depthWrite:!1,opacity:.53}),pines:new he({vertexColors:!0,side:pe,alphaTest:.39}),sign:new he({map:J0(),side:pe})},this.materials.static.userData.mipScale=1,this.materials.static.userData.finishes=!0,this.materials.shade.forceSinglePass=!0,this.materials.shade.userData.mask=!0,this.materials.pines.userData.mipScale=1,this.materials.cliff.userData.mipScale=4,this.materials.details=this.materials.pines.clone(),this.materials.crowd=this.materials.pines.clone(),this.ambient=new Na("#fffaf1","#bccaf7",1.9),this.key=new Vs("#fff2d0",2.2),this.back=new Vs("#d1f4ff",.89),this.back.position.set(-4,3,-3),this.scene.add(this.ambient,this.key,this.back),this.sections=new Map,this.backgrounds=new Map,this.rider=new Go(this.scene),this.software||(this.haze=new au(this.scene)),this.sunShadow=new du(this.scene),this.shadow=e1(this.scene),this.boardShadow=this.shadow.clone(),this.boardShadow.material=this.shadow.material.clone(),this.boardShadow.visible=!1,this.grindShadow=this.shadow.clone(),this.grindShadow.material=this.shadow.material.clone(),this.grindShadow.visible=!1,this.scene.add(this.boardShadow,this.grindShadow),this.collect=new yu(this.scene,this.materials.static),this.spray=new vu(this.scene),this.trails=new _u(this.scene),this.maxWidth=this.software?1190:1920,this.limit=this.maxWidth,this.count=0,this.average=0,this.smoothRuns=0,this.cameraState={},this.size=new oe,this.horizon=new oe(105,171),this.skyMap={value:null},this.skyUV={value:null},this.software||r1(this.materials,this),this.resize()}resize(){let t=this.canvas.clientWidth||innerWidth,e=this.canvas.clientHeight||innerHeight,n=this.settings.quality,s=n==="High"?2560:n==="Low"?950:this.limit,r=Math.min(devicePixelRatio||1,1.65,s/t,s*.78/e);this.renderer.setSize(Math.round(t*r),Math.round(e*r),!1),this.size.set(this.canvas.width,this.canvas.height),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.aspect=t/e}performance(t){if(!(this.settings.quality!=="Auto"||t>.24)&&(this.count++,this.average+=t,this.count>33)){let e=this.average/this.count;this.smoothRuns=e<1/58?this.smoothRuns+1:0;let s=e>1/(this.software?48:44)?Math.max(640,Math.round(this.limit*(e>1/34?.8:.9))):this.smoothRuns>=5?Math.min(this.maxWidth,this.limit+80):this.limit;s!==this.limit&&(this.smoothRuns=0),this.limit!==s&&(this.limit=s,this.resize()),this.count=0,this.average=0}}async prepare(t,e){let n=async l=>{let c=await e?.get(l),u=c?new De(c):await new Sr().loadAsync(this.media(l+".webp"));return c&&(u.needsUpdate=!0),u.colorSpace=ze,u};this.surfaces||(this.surfaces=Promise.all([n("snow"),n("pines"),n("shell"),n("surfaces")]).then(([l,c,u,h])=>{this.materials.static.map=h,this.rider.dress(u);let{piste:f,pines:d,shade:x}=this.materials;f.map.image=l.image,f.map.needsUpdate=!0,d.map=c,x.map=Xe(512,512,g=>{g.filter="blur(1.65px)",g.drawImage(d.map.image,0,0,512,372),g.filter="none",g.globalCompositeOperation="source-in",g.fillStyle="#fff",g.fillRect(0,0,512,379),g.globalCompositeOperation="source-over";let m=g.createRadialGradient(72,445,0,72,445,64);m.addColorStop(0,"#fffffff0"),m.addColorStop(.58,"#ffffff66"),m.addColorStop(1,"#fff0"),g.fillStyle=m,g.fillRect(4,381,136,131);let p=g.createLinearGradient(155,0,507,0);p.addColorStop(0,"#fff0"),p.addColorStop(.19,"#fffffff3"),p.addColorStop(.81,"#fffffff3"),p.addColorStop(1,"#fff0"),g.fillStyle=p,g.fillRect(155,389,352,121)})})),!t.pipe&&!this.details&&(this.details=n("rocks").then(l=>{this.materials.details.map=l})),t.megaPark&&!this.cliff&&(this.cliff=n("cliff").then(l=>{this.materials.cliff.map=l}));let s=t.pipe||t.city;s&&!this.crowd&&(this.crowd=n("crowd").then(l=>{this.materials.crowd.map=l}));let r=t.region?.sky||t.id;this.backgrounds.has(r)||this.backgrounds.set(r,n(r));try{[this.sky]=await Promise.all([this.backgrounds.get(r),this.surfaces,t.pipe?null:this.details,t.megaPark?this.cliff:null,s?this.crowd:null])}catch(l){throw this.backgrounds.delete(r),this.surfaces=this.details=null,t.megaPark&&(this.cliff=null),s&&(this.crowd=null),l}this.scene.background=this.skyMap.value=this.sky,this.skyUV.value=this.sky.matrix,this.rider.reflect(this.sky),this.scene.fog=new yr(t.fog,35,232),lu(this,t),t.region?(this.weather??(this.weather=new hu(this))).prepare(t,n):this.weather&&(this.weather.flakes.visible=!1),this.rider.tilt=this.rider.lean=this.rider.slide=this.rider.rise=0,this.spray.reset(),this.trails.reset(),this.cameraState={};let o=t.pipes>1;this.scene.userData.horizon=this.horizon,o?this.horizon.set(105,171):this.horizon.set(t.pipe?99:106,177);let a=t.city?"mixed":"park";if(o&&!this[a]){let{piste:l,banner:c,pines:u,static:h,details:f,cliff:d,shade:x,lamps:g,crowd:m}=this.materials,p=this[a]={piste:l.clone(),static:h.clone(),banner:c.clone(),pines:u.clone(),shade:x.clone(),crowd:m.clone(),lamps:g.clone(),lanes:Nd(t)};t.city&&Object.assign(p,{cliff:d.clone(),details:f.clone(),junction:new he({map:B0(),side:pe})}),this.software||r1(p,this)}this.track(t,0),this.resize()}removeSection(t){let e=this.sections.get(t);this.scene.remove(e),e.traverse(n=>{n.geometry?.dispose(),n.isInstancedMesh&&n.dispose()}),this.sections.delete(t)}range(t,e,n,s,r=qe,o=0,a=0){if(e>=n)return;let l=t.megaPark&&(t.city||t.pipe)?t:t.id;for(let c=Math.floor(e/r);c*r<n;c++){let u=(t.pipe?"wall":"slope")+c,h=this.sections.get(u);h&&h.userData.source!==l&&(this.removeSection(u),h=null),h||(h=t1(t,c,s,r),h.userData.source=l,this.sections.set(u,h),this.scene.add(h)),h.userData.active=!0,h.position.set(o,t.slope(a)-t.slope(0),-a)}}track(t,e,n=!1,s=null){s&&(t=s,e-=t.tail.s);let r=t.pipes>1,o=t.megaPark&&t.tracks.find(u=>e>=u.s&&e<=u.s+u.len+(t.city?48:16)),a=e-(t.city&&!n?34:r?182:n||t.pipe?156:16),l=o?Math.min(a,o.s):a,c=e+(n&&!r?150:182);if(t.city){let u=t.tail,h=s?u.x:0,f=s?u.s:0;u&&l<0&&this.range(u.city,l+u.s,Math.min(0,c)+u.s,this.mixed,Qi,h-u.x,f-u.s),this.range(t,u?Math.max(0,l):l,Math.min(t.pipeStart,c),this.mixed,qe,h,f),this.range(t.city,Math.max(t.pipeStart,l),c,this.mixed,Qi,h,f)}else this.range(t,l,c,r?this.park:this.materials);for(let[u,h]of this.sections){if(!h.userData.active){this.removeSection(u);continue}h.userData.active=!1;let f=h.userData.canopies;if(f)for(let d of f)d.tree.visible=e<d.s+.2||e>d.s+11}}pose(t,e){if(!t.flow)return this.follow(t,e);let n=this.camera,s=this.cameraState,r=!!t.pipe,o=t.x,a=t.h+t.course.slope(t.s),l=-t.s;s.wasPipe!==r&&(s.boom&&(s.change={boom:s.boom.clone(),rotation:n.quaternion.clone(),fov:n.fov,t:0}),s.y=s.lead=s.yaw=s.follow=s.lift=s.span=s.fly=void 0,s.wasPipe=r),this.follow(t,e);let c=s.change;if(c){c.t=Math.min(1,c.t+e/.66);let f=Ct(c.t),d=n.position;d.set(Vt(o+c.boom.x,d.x,f),Vt(a+c.boom.y,d.y,f),Vt(l+c.boom.z,d.z,f)),n.quaternion.slerp(c.rotation,1-f),n.fov=Vt(c.fov,n.fov,f),n.updateProjectionMatrix(),f>=1&&(s.change=null)}(s.boom??(s.boom=new U)).set(n.position.x-o,n.position.y-a,n.position.z-l);let u=F(.89*this.aspect/1.68,.33,.92),h=F(-n.rotation.y*.14,-(1-u)*.48,(1-u)*.48);this.sky.repeat.set(u,.824),this.sky.offset.set((1-u)*.5+h,F(.099+(n.rotation.x+.39)*.36,.002,.176))}follow(t,e){let n=this.camera,s=t.course,r=this.cameraState,o=(S,C,R=8)=>r[S]=r[S]===void 0?C:Xt(r[S],C,R,e);if(t.pipe)return this.pipeCamera(t,o);let a=this.settings.lowMotion?0:1,l=t.s,c=t.turn,u=o("fast",t.rush?1:t.boost?.6:0,3),h=Math.atan((s.center(l+9)-s.center(l-6))/15),f=o("head",h,9),d=Math.min(1,t.h/5),x=4.87+d*.48+Math.max(0,1.2-this.aspect)*1.4,g=-.398+((s.slope(l+9)-s.slope(l-7))/16+.218)*.5-.025*d,m=o("roll",.05*c*a,6),p=s.slope(l)+4.46+o("y",t.h*.885+Math.max(0,t.h-6)*.099,22)-(.25*u+.15*(t.squat||0))*a,y=s.center(l)+t.x,_=o("lead",c*.53,10);n.position.set(y-x*Math.sin(f)-_,p,-l+x*Math.cos(f));let v=o("pitch",g,6);n.rotation.set(v,-f-c*.066+F(t.x*.0045,-.07,.07),m,"YXZ"),n.fov=60+Math.max(0,1-this.aspect)*9+a*(u*5.25+t.tuck*1.8+d*1.75),s.megaPark&&this.parkCamera(t),t.fall&&this.tumbleCamera(t,h),n.updateProjectionMatrix();let b=this.sky,w=F(.89*(this.aspect/1.68),.33,.92),E=s.megaPark?.824:1.99+Math.max(0,1.5-this.aspect)*.19;b.repeat.set(w,E);let P=s.megaPark?-n.rotation.y*.14:-n.rotation.y*.105,M=s.megaPark?F(.099+(n.rotation.x+.39)*.36,.002,1-E):1-E-.131+(n.rotation.x+.397)*.63;b.offset.set((1-w)*.5+F(P,-(1-w)*.48,(1-w)*.48),M),this.placeShadow(t,h)}tumbleCamera(t,e){let{camera:n,aspect:s}=this,{fall:r,course:o}=t,a=Ct(F(r.age/.42,0,1))*Ct(F(t.crash/.57,0,1)),l=(t.pipe?t.pipe.direction:r.cameraSide)*(.7+.32*r.age/r.duration)-e,c=i1(t),u=n1(t,c),h=(4.36+.32*r.severity+u)*Math.max(1,.86/s),f=n.position,d=n.getWorldDirection(this.aim).multiplyScalar(6).add(f);if(this.settings.lowMotion){c.y+=.58,n.lookAt(d.lerp(c,.65*a));return}let x=n.rotation.z;f.x=Vt(f.x,c.x+h*Math.sin(l),a),f.z=Vt(f.z,c.z+h*Math.cos(l),a),f.y=Vt(f.y,c.y+h*.47-(r.centroid.y-.75)*.55,a),s1(o,f,c),c.y+=.43,d.lerp(c,a),n.lookAt(d);let g=r.contacts.at(-1),m=(r.age-g.time)*28,p=Math.sin(m)*Math.exp(-m*.43)*g.power;n.rotateZ(x*(1-a)+r.side*(.036*a+.105*p)),n.fov=Vt(n.fov,54+Math.max(0,1-s)*8,a)+p*4}parkCamera(t,e=null){let{camera:n,aspect:s}=this,{s:r,x:o,h:a,rail:l}=t;if(e===null&&(n.position.z+=.46),e===null&&!this.settings.lowMotion&&t.time<2.2){let j=1-Ct(F((t.time-.2)/2,0,1));n.position.z+=j*3.4,n.position.y+=j*1.45,n.rotation.x+=j*.145,n.fov+=j*9}if(t.air?.gap&&e===null){let j=Ct(F(t.air.t/.85,0,1))*Ct(F(a/12,0,1));n.position.z+=j*3.5,n.position.y+=j*2.8,n.rotation.x-=j*.152,n.fov+=j*5}if(!l?.stunt)return;let c=t.grind,u=Ct(F(Math.min(c.progress,1-c.progress)/.175,0,1)),{lo:h,t:f}=_s(l,c.distance),d=l.path[h].up,x=l.path[h+1].up,g=Vt(d[0],x[0],f),m=Vt(d[1],x[1],f),p=Vt(d[2],x[2],f),y=e!==null,_=(y?.82:1)*Math.max(1,.79/s),v=t.course.slope(r)+a,b=l.hand,w=y?e===0?Math.sin(c.progress*Math.PI*2)*.28:e===2?-.21:.1:0;if(l.secret){let j=l.secret==="ice",rt=j?4.8:7,ft=_s(l,Math.max(0,c.distance-rt)),Dt=_s(l,Math.min(l.length,c.distance+4.5)),Gt=(j?0:1.86)*b,zt=n.position,gt=this.aim;y?gt.set(o,v+.72,-r):n.getWorldDirection(gt).multiplyScalar(7).add(zt);let q=j?2.65:3.45,Z=j?0:Gt*(y?e===1?-1.77:e===0?1.32:-.48:.94);zt.x=Vt(zt.x,ft.x+Z+q*g,u),zt.y=Vt(zt.y,t.course.slope(ft.s)+ft.h+q*m+(j?.26:.84),u),zt.z=Vt(zt.z,-ft.s+q*p,u),gt.x=Vt(gt.x,Vt(o,Dt.x,.25)+g*.73,u),gt.y=Vt(gt.y,Vt(v,t.course.slope(Dt.s)+Dt.h,.21)+m*.7+.54,u),gt.z=Vt(gt.z,Vt(-r,-Dt.s,.25),u),n.lookAt(gt),n.fov=Vt(n.fov,(j?78:65)+Math.max(0,1-s)*10,u);return}let E=l.loop?1.47+w:.13+w,P=_*(l.loop?7.2:6.6),M=Math.sin(E)*b*P,S=Math.cos(E)*P,C=M*g+.45*m+S*p,R=l.loop?2.68-C*.81:Math.max(2.53,2.28-C),L=M+g*R,N=.45+m*R,G=S+p*R,O=n.position,J=y?this.aim.set(o,v+.79,-r):n.getWorldDirection(this.aim).multiplyScalar(6.1).add(O),V=n.rotation.z;O.x=Vt(O.x,o+L,u),O.y=Vt(O.y,v+N,u),O.z=Vt(O.z,-r+G,u),J.x=Vt(J.x,o+g*.78,u),J.y=Vt(J.y,v+m*.78+.45,u),J.z=Vt(J.z,-r+p*.78,u),n.lookAt(J),n.rotateZ(V*(1-u)),n.fov=Vt(n.fov,(y?49:62)+Math.max(0,1-s)*9,u)}syncRail(t){let e=t.rail?.bridge?t.rail:t.air?.transfer?.rail,n=t.grind?.next;e!==this.litRail&&(this.litRail=e,this.line=this.changeGuide(this.line,t.course,e,!1)),n!==this.previewRail&&(this.previewRail=n,this.preview=this.changeGuide(this.preview,t.course,n,!0))}changeGuide(t,e,n,s){if(t&&(this.scene.remove(t),t.geometry.dispose()),!n)return null;let r=P0(e,n,(e.city?this.mixed:this.park).static,s);return this.scene.add(r),r}pipeCamera(t,e){let{camera:n,sky:s,aspect:r}=this,{course:o,s:a,x:l,pipe:c}=t,u=Math.sin(c.angle),h=this.settings.lowMotion?0:1,f=Ct(F(c.height/19,0,1)),d=t.rail?.bridge,x=d?t.grind.incoming.transfer:t.air?.transfer,g=e("onLine",d?1:0,10),m=t.air?.approach?.hop,p=this.cameraState.drop=d||m?.44:x&&!t.air.approach?Math.max(this.cameraState.drop||0,1-Ct(F((t.remainingAir-.065)/.86,0,1))):0,y=x?c.direction*(1-2*p):F((l-c.offset)/Ft.rim,-1,1),_=y*y,v=h*(1-Ct(F((t.time-.32)/1.45,0,1))),b=e("fast",t.rush?1:0,4),w=e("span",f,7),E=h?w:0,P=c.multi&&h?1-Ct(F((t.time-.25)/1.03,0,1)):0;c.multi&&this.horizon.set(105+70*P,171+62*P);let M=e("fly",x?1:0,7)*h,S=6.45-_*.91+v*3.9+Math.max(0,1.25-r)*2.3+62*P**1.6-M*.24-g*.69,C=x?c.direction*Vt(-.52-.45*E,.39,p):y*(-.45*_+E*1.22);if(d){let Dt=Gi(t.rail,t.grind.progress+8/t.rail.len);C=Math.atan2(l-Dt.x,10)*(.34+h*.57)}else if(m){let Dt=t.air.approach.rail;C=Math.atan2(l-Dt.x,Math.max(17,Dt.s-a))*(.4+h*.6)}let R=e("yaw",C-t.turn*.091*h,d||m?5:8),L=l-u*.61,N=o.slope(a)+t.h+.68*Math.cos(c.angle),G=[1,3,7].includes(x?.rail?.shape),O=.615+w*(h?.219:.08)-_*.037+P*.16+M*.062+g*(G?.174:-.114),J=e("lift",O,10),V=e("follow",t.turn*.119-.075*y*_,6)*h;n.position.set(L+Math.sin(R)*S,N+Math.tan(J)*S,-a+Math.cos(R)*S);let j=.156+v*.065-w*.081+P*.037;n.rotation.set(-J+j,R-V,e("roll",t.turn*.052*h,6),"YXZ"),n.fov=64+Math.max(0,1-r)*8+h*(v*1.5+b*3.1+_*1.5+w*3+P*10+M),t.fall&&this.tumbleCamera(t,0),n.updateProjectionMatrix();let rt=F(.91*r/1.75,.29,.94),ft=c.multi?1.66:1.75;s.repeat.set(rt,ft),s.offset.set((1-rt)*.5+F(n.rotation.y*-.17,-(1-rt)*.49,(1-rt)*.49),1-ft-.165-w*.081),this.placeShadow(t,0)}looseShadow(t){let{boardShadow:e}=this;e.visible=!1;let n=t.fall?.loose;if(!n)return;let{x:s,y:r,z:o}=n.position,a=(d,x)=>hs(t.course,t.first||0,d,x),l=a(s,o),c=Math.max(0,r-l);if(c>7||r<l-.22)return;let u=Math.atan((a(s,o-.1)-a(s,o+.1))/.2),h=Math.atan((a(s+.1,o)-a(s-.1,o))/.2);if(!Number.isFinite(u+h))return;e.visible=!0,e.position.set(s,l+.065,o),e.rotation.set(u,0,h,"XYZ"),e.rotateX(-Math.PI/2);let f=bu.set(1,0,0).applyQuaternion(n.orientation);e.rotateZ(Math.atan2(f.x,f.z)),e.scale.set(.48+.08*c,.4+.55*Math.hypot(f.x,f.z),1),e.material.opacity=.47/(1+c)*(t.fall.recovery?.weight??1)}placeShadow(t,e){let{course:n,s}=t,r=n.center(s)+t.x;if(this.looseShadow(t),t.rail?.stunt||n.inGap?.(s)){this.shadow.visible=!1;return}if(t.fall){let{surface:h,centroid:f,clearance:d}=t.fall,x=Math.max(0,f.y+d-.47),g=1.23+x*.16;this.shadow.visible=!0,this.shadow.scale.set(g,g*.93,1),this.shadow.position.set(f.x,.063,f.z).applyQuaternion(h),this.shadow.position.add(this.aim.set(r,n.slope(s)+t.h-d,-s)),this.shadow.quaternion.copy(h),this.shadow.rotateX(-Math.PI/2),this.shadow.material.opacity=.56/(1+x*.8);return}if(t.pipe){if(this.shadow.visible=!t.air&&!t.rail,!this.shadow.visible)return;let h=t.pipe.angle,f=Math.atan((n.slope(s+1)-n.slope(s-1))*.5);this.shadow.position.set(r-Math.sin(h)*.055,n.slope(s)+t.h+Math.cos(h)*.06,-s),this.shadow.rotation.set(f,0,h,"XYZ"),this.shadow.rotateX(-Math.PI/2),this.shadow.rotateZ(-t.turn*1.12),this.shadow.scale.set(1,1,1),this.shadow.material.opacity=.51;return}let o=t.air||t.rail?n.bank(t.x,s):t.h,a=Math.max(0,t.h-o);this.shadow.scale.set(.73+a*.087,.76+a*.032,1),this.shadow.position.set(r-this.key.position.x*(.019+a*.032),n.slope(s)+o+.072,-s+.081+a*.11);let l=n.bank(t.x+.5,s)-n.bank(t.x-.5,s),c=n.floor(t.x,s+.5)-n.floor(t.x,s-.5);if(t.ramp){let h=n.objects[t.ramp.id];l=ai(h,s,t.x+.5)-ai(h,s,t.x-.5),c+=ai(h,s+.5,t.x)-ai(h,s-.5,t.x)}c-=l*Math.tan(e);let u=new U(-l,1,c).normalize();this.shadow.quaternion.setFromUnitVectors(new U(0,0,1),u),this.shadow.rotateZ(e+.22-(t.yaw??t.turn*.85)),this.shadow.material.opacity=.42-F(a*.054,0,.39),this.shadow.visible=!0}beginReplay(){let{tilt:t,rise:e,lean:n,slide:s}=this.rider;this.riderState={tilt:t,rise:e,lean:n,slide:s};let r=[this.spray.track,this.spray.puffs,this.collect.glow,this.collect.tokens,...this.collect.hoops,...this.trails.sides.map(o=>o.mesh)];this.filmHidden=r.filter(o=>o.visible);for(let o of this.filmHidden)o.visible=!1}endReplay(){for(let t of this.filmHidden)t.visible=!0;Object.assign(this.rider,this.riderState),this.filmHidden=this.riderState=null}renderReplay(t,e,n,s,r,o,a){let{course:l,s:c}=t;this.track(l,c,!0,t.preview),this.syncRail(t);let u=Math.atan((l.center(c+2)-l.center(c-2))*.25);this.placeShadow(t,u),this.rider.update(t,2);let h=this.camera,f=n===0?(.68+3.22*e)*s:n===1?1.24*s:.12;if(o&&n===0&&(f=s*(.36+1.52*e+1.93*Ct(F((e-.74)/.26,0,1)))),o&&t.rail?.stunt&&t.grind.distance<21&&(f=Vt(-Math.atan2(t.x-t.rail.x,5),f,Ct(F((t.grind.distance-8)/13,0,1)))),t.pipe&&(f=n===0?(.28+2.55*e)*s:n===1?1.45*s:.52*s),r){let P=r.rail?F((e-.095)/.81,0,1):F(1+(r.target-t.x)*s/r.distance,0,1),M=Ct(P);n===0&&(f=(1.4+(Math.PI*2-2.8)*M)*s),n===1&&(f=1.38*(1-2*Ct(F((P-.52)/.44,0,1)))*s),n===2&&(f=.36*(1-2*M)*s)}a&&(f=(n===0?.54+2.03*e:n===1?1.44:.58)*a);let d=f-u,x=t.pipe?.angle||0,g=this.aim.set(l.center(c)+t.x-.78*Math.sin(x),l.slope(c)+t.h+.85*Math.cos(x),-c),m=t.fall?Ct(F(t.fall.age/.18,0,1))*Ct(F(t.crash/.52,0,1)):0,p=0;if(m){let P=i1(t);p=n1(t,P),g.lerp(P,m)}let y=((n===2?5.5:5.1)+p)*Math.max(1,.79/this.aspect),_=(n===2?2.52:.7+.78*Math.cos(f))+(t.pipe?1.15*t.pipe.height/(t.pipe.height+9):0),v=y,b=_;if(o?.secret&&n===2&&(b+=Math.max(0,.82/this.aspect-1)*1.65),r?.rail){let P=t.rail||t.air?.transfer?.rail||r.rail,M=Ct(F(1+Math.min(c-P.s,P.s+P.len-c)/11,0,1))*(t.fall?1-Ct(F(t.fall.age/.65,0,1)):1),S=Ct(F((Ft.radius+.85-t.h)/3.6,0,1)),C=[1,3,7].includes(P.shape),R=Vt(Math.atan2(_,y),C?.71+.28*S:.38+.28*S,M),L=Math.hypot(y,_);v=L*Math.cos(R),b=L*Math.sin(R)}h.position.set(g.x+Math.sin(d)*v,g.y+b,g.z+Math.cos(d)*v),(t.fall||a||t.pipe&&!r&&!t.rail)&&s1(l,h.position,g),h.lookAt(g.x,g.y-.06,g.z),h.fov=(n===2?51:47)+m*3,t.rail?.stunt&&this.parkCamera(t,n),h.updateProjectionMatrix();let w=F(this.aspect*.42,.26,.87),E=l.megaPark?.69:n===2?1.85:1.3;this.sky.repeat.set(w,E),this.sky.offset.set((1-w)*(.5-.43*Math.sin(d)),l.megaPark?.25:1-E-.095),this.spray?.drawImpacts(t,h,this.settings.lowMotion),this.draw(t)}event(t,e,n){let s=this.spray;e==="rebase"&&(s.rebase(n),this.trails.reset()),e==="rail"&&t.rail?.bridge&&s.spray(t,43,1.26,"rail"),e==="railPop"&&s.spray(t,n.sweet?69:33,1.25,"rail"),e==="land"&&s.spray(t,Math.round(14+82*n.impact),.55+.96*n.impact),e==="jump"&&s.spray(t,29,.97),e==="airBoost"&&s.spray(t,68,1.22,"rush"),e==="linked"&&!this.settings.lowMotion&&s.spray(t,62,1.92,"gold"),e==="transfer"&&s.spray(t,n.steps===2?65:32,1.3,"rush"),e==="alley"&&s.spray(t,15,.99,"rush"),e==="specialDone"&&s.spray(t,12,.74,"gold"),e==="secretMove"&&s.spray(t,54,1.56,"rush"),e==="dareWin"&&s.spray(t,n.jackpot?90:32,1.45,"gold"),e==="hoop"&&s.spray(t,37,1.69,"gold"),e==="bolt"&&s.spray(t,14,.75,"gold"),e==="rush"&&s.spray(t,40,1.33,"rush")}grindContact(t){let e=this.grindShadow;if(e.visible=!!t.rail&&!t.grind.loft,!e.visible)return;let{stunt:n,bridge:s,loop:r}=t.rail,{root:o,slope:a}=this.rider;e.quaternion.copy(o.quaternion),n||e.rotateX(s?t.grind.pitch:a.rotation.x),e.position.copy(o.position),e.translateY(s?.019:.006),e.rotateX(-Math.PI/2),e.scale.set(r?1:s?.45:.74,r?.84:s?.35:.52,1),e.material.opacity=s?.85:.72}draw(t){if(t.course.region&&this.weather?.update(t),this.sections){t.course.pipes>1&&U0(this.sections,this.camera.position);for(let{userData:e}of this.sections.values())e.lift?.(t.time),e.ride?.(t)}this.grindShadow&&this.grindContact(t),this.sunShadow?.update(t,this.rider,this.shadow,this.key),this.haze?.update(t.course,this.camera,this.sky),this.renderer.render(this.scene,this.camera)}scrub(t){this.cameraState={},this.track(t.course,t.s,!1,t.flow?.next),this.syncRail(t),this.pose(t,2),this.rider.update(t,2),this.collect.update(t),this.spray.puffs.count=0,this.spray.drawImpacts(t,this.camera,this.settings.lowMotion),this.draw(t)}render(t,e){this.track(t.course,t.s,!1,t.flow?.next),this.syncRail(t),this.pose(t,e),this.rider.update(t,e),this.collect.update(t),this.spray.update(t,e,this.settings.lowMotion,this.camera),this.trails.update(this.rider,t,e,this.settings.lowMotion),this.draw(t)}};var it=i=>document.getElementById(i),Gn=i=>Math.round(i).toLocaleString("en-US"),gs=(i,t)=>i.style.setProperty("--fill",t.toFixed(3)),ie=(i,t)=>{i.textContent!==t&&(i.textContent=t)},Ae=(i,t)=>{i.hidden===!!t&&(i.hidden=!t)},Ye=i=>"<kbd>"+i+"</kbd>";function Zo(i,t="pop"){i.classList.remove(t),i.offsetWidth,i.classList.add(t)}function SS(i,t,e,n){let s=i.difficulty==="pro"?"Tap ":"Hold ";if(i.flow){if(i.pipe)return"";let r=i.course,o=r.routes.find(a=>a.s>=i.s&&a.s-i.s<=Cl);if(o&&!i.ramp){let a=o.hand<0?"\u2190":"\u2192";return(n?"Tilt ":e?"Carve ":"")+(e?a:Ye(a))+" for the cyan diamond"}return i.flow.pot&&!i.ramp&&i.s<r.pipeStart-115?(e?"Tap Bank":Ye("E")+" Bank")+" or risk the next landing":i.s>r.pipeStart-110?i.flow.armed||t.grind?"Rail lined up":e?"First rail lined up":"First rail automatic  \xB7  "+Ye("G")+" to hop":i.ramp&&r.objects[i.ramp.id].gap?"Aim through all three rings":r.tail&&i.s<qe?r.gaps[0]?.s<r.tracks[0].s?"Canyon ahead  \xB7  Hit all three rings":"Straight ahead  \xB7  "+r.tracks[0].name:r.tracks.some(a=>a.s>i.s&&a.s-i.s<55)?"Ride through the centre gate":r.gaps.some(a=>a.s>i.s&&a.s-i.s<88)?"Canyon ahead  \xB7  Aim for the rings":""}return i.course.megaPark?i.s<43?"Go straight for the loop":i.ramp&&i.course.objects[i.ramp.id].gap?"Aim through all three rings":i.s>176&&i.s<222?e?s+"Wild + Spin":s+Ye("B")+" + "+Ye("Z")+" through the jump":i.s>380&&i.s<443?e?"Tap Bank or keep linking":Ye("E")+" Bank bonus  \xB7  "+Ye("Q")+" Rewind 5s":i.s>817&&i.s<866?"Try a side jump or rail":"":i.course.id==="clouds"?i.s<38?e?s+"Wild as you take off":s+Ye("B")+" as you take off":i.s>131&&i.s<158?e?"Try Backflip and Spin together":"Try "+Ye("Z")+" + "+Ye("X")+" together":i.s>226&&i.s<267?e?"Tap Jump in the air to boost":Ye("Space")+" Boost again in the air":i.s>339&&i.s<377&&!e?Ye("1")+" \u2013 "+Ye("8")+" Pick your tricks":"":i.course.index!==0?"":i.s<39&&!e?Ye("\u2190")+Ye("\u2192")+" Carve  \xB7  "+Ye("Space")+" Jump":i.s<39&&e?n?"Tilt to carve  \xB7  Tap Center to reset":"Carve with the arrows or tap Tilt":i.s<56?e?"Tap Pop near the lip for more air":Ye("Space")+" Pop near the lip for more air":i.s>92&&i.s<132&&!i.rail?"Line up with the rail to slide":i.s>158&&i.s<195?e?"Tap Jump anywhere":Ye("Space")+" Jump anywhere":i.s>250&&i.s<287?"Ride up either bank for a wall air":i.s>390&&i.s<427?"Try a grab and a spin together":i.s>736&&i.s<772?e?"Tap Jump on a ramp for extra air":Ye("Space")+" On the ramp for extra air":""}var Su=class{constructor(t,e){this.touch=e,this.settings=t;let n=e?"Land":"\u2193";this.landingLabels={square:"Ease off arrows",hurry:"Release now!",loose:"Off balance",ride:"Release on green",prepare:"Release tricks",release:"Release tricks!",safe:"Board level",late:"Too late!",early:"Too early!",held:"Release first!",short:"Unfinished trick",finishing:"Finishing trick",rescue:e?"Boost now!":"Space \xB7 Boost!",ready:"Tap "+n+" on green",stomp:"Tap "+n+" now!",good:"Landing set",perfect:"Perfect!"},this.releaseAndTap="Let go, then "+n,this.progress=it("distance").querySelector(".progress"),this.bar=it("meter"),it("railTrack").style.setProperty("--gold",Wi*100+"%"),this.grindButton=document.querySelector("[data-hold=grind]"),this.jumpButton=document.querySelector("[data-hold=jump]"),this.railButtons=["flip","front","wild"].map(r=>document.querySelector("[data-hold="+r+"]")),this.spans=[...it("keyline").children],this.arrows=["left","right"].map(r=>document.querySelector("[data-hold="+r+"]")),this.reset();let s="";for(let r=0;r<52;r++){let o=Math.random()*52-26+r%2*180;s+=' <i style="--dir:'+o+"deg;--t:"+(Math.random()*.35+.32)+"s;--d:-"+Math.random()+'s"></i>'}it("rushFlash").innerHTML=s}reset(){this.holdUntil=0,this.pickupEnd=0,this.tipText="",this.flashUntil=this.noteEnd=this.jackpotEnd=0,this.offer=this.region=null,it("dare").hidden=it("region").hidden=!0,this.pipeMode=null,this.cue="",this.mapState="";for(let t of this.arrows)t.classList.remove("aim");this.fallUntil=0,it("landing").dataset.cue="",delete it("landing").dataset.balance,delete it("hud").dataset.counter;for(let t of["pipeHud","pumpCue","pipeCombo","landing","stomp"])it(t).hidden=!0;it("hud").classList.remove("fallen"),it("trick").classList.remove("wipeout");for(let t of["tip","pickup","trick","chain","rushLabel","bank","bankNote"])it(t).hidden=!0;it("rushFlash").classList.remove("active"),it("keyline").style.opacity="1"}popup(t,e,n,s=!1){let r=it("trick");r.hidden=!1,r.classList.toggle("air",!!s);let o=t.length>19?"true":"false";r.dataset.wide!==o&&(r.dataset.wide=o),ie(it("trickInfo"),e||""),ie(it("trickName"),t),ie(it("points"),n||""),s||Zo(r)}pickup(t,e){this.pickupEnd=e+.8;let n=it("pickup");n.hidden=!1,ie(n,t),Zo(n)}event(t,e,n){let s=t.time;if(e==="score"){this.holdUntil=s+(n.moves>=3?1.55:1.22);let r=n.ring?"Ring bonus":n.pop?"Super pop":n.style?"Fresh trick":n.clean?"Clean landing":"Landed",o=n.moves>=2?n.moves+" moves  \xB7  "+(n.clean?"Clean landing":"Landed"):r,a=n.name;if(n.stunt&&(o=(n.gold?"Gold exit":n.stunt.name)+"  \xB7  "+n.moves+" moves"),n.gap&&(o=n.gap.width+" m gap  \xB7  "+(n.rings===3?"Perfect rings":n.rings+"/3 rings")),n.wall){let l=n.wall.transfer;o=n.wall.complete?"All 5 pipes!":l?l.distance+" m gap":n.wall.above.toFixed(1)+" m air",n.wall.rail&&!n.wall.complete&&(o=Math.round(n.wall.rail.distance)+" m grind"),n.wall.complete&&this.pickup("Park bonus!",s),n.moves?(o+="  \xB7  "+n.moves+(n.moves===1?" move":" moves"),Zo(it("pipeCombo"),"linked")):n.wall.perfect&&(a="Perfect pop")}if(t.flow&&n.moves){let l=t.flow.moves;Math.floor(l/50)>Math.floor((l-n.moves)/50)&&(this.pickup(Gn(l)+" moves linked!",s),Zo(it("pipeCombo"),"linked"))}n.perfect&&(o="Perfect +"+ar*100+"%"+(n.moves?"  \xB7  "+n.moves+(n.moves===1?" move":" moves"):"")),n.saved&&(o="Saved!  \xB7  "+n.saved+"\xB0 skid"),this.popup(a,o+(n.multiplier>1?"  \xD7"+n.multiplier:""),"+"+Gn(n.pts))}else if(e==="skid")this.pickupEnd=this.holdUntil=0;else if(e==="save"&&this.holdUntil<=s)this.pickup("Saved!",s);else if(e==="banked"||e==="bankLost"){let r=e==="bankLost",o=it("bankNote");this.noteEnd=s+1.78,o.classList.toggle("lost",r),ie(o,r?this.touch?"Bonus lost \xB7 Rewind?":"Bonus lost \xB7 Q to retry":"Banked +"+Gn(n.pts)),Ae(o,!0),Zo(o)}else if(e==="dareWin"||e==="dareMiss"){let r=e==="dareWin";if(r||n.pts){let o=Gn(n.pts);n.jackpot&&(this.jackpotEnd=s+1.58),this.pickup(r?(n.jackpot?"Jackpot +":n.pts===5e3?"Prize ":"Doubled! ")+o:"Lost "+o,s),it("dare").dataset.result=r?"won":"lost",Zo(it("dare"),"resolved")}}else if(e==="stunt"&&n.secret)this.pickup("Secret route!",s);else if(e==="secretMove")this.pickup(n.move+"!",s);else if(e==="lap")this.pickup(t.course.region.name+"!",s);else if(e==="stuntCharge")this.pickup(n.sweet?"Gold exit!":"Pop loaded!",s);else if(e==="gap")this.pickup(n.width+" m gap!",s);else if(e==="perfectCatch")this.pickup("Perfect rail +"+ar*100+"%!",s);else if(e==="crash"){this.pickupEnd=this.flashUntil=0,this.holdUntil=this.fallUntil=s+Math.max(1.6,n.duration+.1);let r=n.reason==="missed"?this.touch?"Tap Land on green":"Tap \u2193 on green":aa[n.reason],o=n.lost&&(t.flow||t.pipe)?"  \xB7  "+Gn(n.lost)+(n.lost===1?" move":" moves")+" lost":"";n.bonus&&ie(it("bankNote"),"Lost "+Gn(n.bonus)+" bonus");let a=n.detached?"Board off!  \xB7  ":"",l=n.recover==null?"Straighten sooner":n.recover?(this.tilt?"Tilt ":"Tap ")+(n.recover<0?"\u2190":"\u2192")+" sooner":this.tilt?"Level your phone":"Let go of arrows";this.popup(n.reason==="edge"?"Caught an edge!":n.rail?"Rail wipeout!":"Wipeout!",a+(n.reason==="edge"?n.angle+"\xB0  \xB7  "+l:r)+o,this.touch?"Tap rewind to retry":"Q  Rewind   \xB7   Y  Replay")}else e==="pump"&&this.pickupEnd<=s?this.pickup("Pumped!",s):e==="alley"?this.pickup("Alley-oop!",s):e==="railAim"?this.pickup(n.name+"!",s):e==="railCharge"?this.pickup("Kicker charged!",s):e==="rail"&&n?.bridge?this.pickup(t.grind.number>1?"Rail "+t.grind.number+" linked!":"Locked on!",s):e==="railPop"?this.pickup(n.hop?n.sweet?"Gold hop!":"Rail hop!":n.sweet?"Perfect pop!":"Kick out!",s):e==="transfer"?this.pickup(n.steps===2?"Double transfer!":n.distance+" m transfer!",s):e==="linked"&&!n.complete&&(!t.flow||this.pickupEnd<=s)?this.pickup(n.count+" walls linked!",s):e==="perfectPop"||e==="pipePop"&&n.perfect?this.pickup("Perfect pop!",s):e==="bolt"?this.pickup("+"+n.pts,s):e==="airBoost"?this.pickup("Air boost!",s):e==="boost"?this.pickup("Boost!",s):e==="hoop"?this.pickup(t.air?.gap?t.air.rings===3?"Perfect rings!":t.air.rings+"/3 rings":"Ring +350",s):e==="rush"&&(this.pickup("Rush!",s),this.flashUntil=s+1.35)}setupMap(t){let e=it("cityMap").querySelector("svg");e.innerHTML=t.centers.map((n,s)=>`<g transform="translate(${90+n/2},0)">
      <path d="M-13 21Q-13 34 -4 34H4Q13 34 13 21" stroke="${t.colors[s]}"/>
      <text y="54">${s+1}</text><path class="tick" d="M7 47l2.5 2.5L14 44"/>
    </g>`).join("")+'<circle id="cityDot" r="5" fill="#ffdf00" stroke="#071938" />',this.mapLanes=[...e.querySelectorAll("g")]}cityMap(t){let e=t.pipe,n=t.air?.transfer||t.grind?.incoming?.transfer,s=[e.lane,n?.to,e.visited.size,e.direction,e.hits].join(",");if(this.mapState!==s){this.mapState=s,this.mapLanes.forEach((l,c)=>{l.classList.toggle("active",c===e.lane),l.classList.toggle("target",c===n?.to),l.classList.toggle("visited",e.visited.has(c))});let o=n?"Pipe "+(n.from+1)+" \u2192 "+(n.to+1)+" \xB7 "+n.distance+" m":"Pipe "+(e.lane+1)+" \xB7 "+e.visited.size+"/5 visited",a=e.ending?"Next lap":"Wall "+(e.hits+1)+" / "+e.walls;ie(it("cityRoute"),t.flow&&!n?a+" \xB7 Pipe "+(e.lane+1):o),it("pipeHud").dataset.direction=e.direction>0?"right":e.direction<0?"left":""}let r=it("cityDot");r.setAttribute("cx",(90+(t.x+(e.ending&&t.flow&&t.course.tail?t.course.tail.x:0))/2).toFixed(2)),r.setAttribute("cy",(34-13*Math.min(1,t.h/Ft.radius)-15*Math.sqrt(e.height/Ft.boostedMax)).toFixed(2))}pipe(t,e){let n=t.pipe,s=n.hits,r=!!t.air,o=Math.min(s+1,n.walls);if(!n.endless&&!t.flow&&gs(this.progress,s/n.walls),t.flow||ie(it("distanceText"),n.endless?"Endless  \xB7  Wall "+o:"Wall "+o+" / "+n.walls),n.multi)this.cityMap(t);else{let O=it("pipeDot");O.setAttribute("cx",(42+32*t.x/Ft.rim).toFixed(2)),O.setAttribute("cy",(60-22*Math.min(1,t.h/Ft.radius)-31*Math.sqrt(n.height/Ft.boostedMax)).toFixed(2)),it("pipeGuide").style.transform=n.direction>0?"translateX(64px)":"",it("pipeGuide").style.opacity=n.direction?"1":"0"}let a=r&&t.vh>0&&n.height===n.peak,l=t.rail?.bridge&&t.grind,c=t.air?.approach,u=n.armed||n.autoRail&&!e.left&&!e.right||!!(e.grind&&(!n.direction||n.hasLane())),h=l&&l.progress>=Wi,f=l?.next,d=f&&e.grind,x=f?.dir===1?"left":"right";ie(this.grindButton,l?f?"Hop":"Drop":"Grind");let g=this.spans[7].lastChild,m=l?f?" Hop":" Drop":" Grind";g.textContent!==m&&(g.textContent=m);let p=this.spans[0].lastChild,y=l?" Aim":" Transfer";n.multi&&p.textContent!==y&&(p.textContent=y),ie(it("heightLabel"),l?"Grind":a?"Above lip":r?"Peak air":s?"Last air":"Above lip"),ie(it("heightValue"),(l?l.distance:r?n.peak:n.lastPeak).toFixed(1));let _=n.moves+(l?l.incoming.combo+1+l.moves.length+l.spin.count:t.air?.combo||0);t.flow||Ae(it("pipeCombo"),_>0),_&&!t.flow&&(ie(it("linkCount"),n.streak?n.streak+(n.streak===1?" wall":" walls"):"Combo"),ie(it("linkMoves"),_+(_===1?" move":" moves")));let v=it("pumpCue"),b=r?n.transferOption(t):0,w=n.multi&&(!n.direction||n.canCatch(t)),E=w&&!c&&!l&&!u&&(r?b>0:!n.sweetSpot),P=this.settings.hints&&!t.crash&&!n.ending&&(l||(r?b>0||c||w:n.pop!==2));Ae(v,P);let M=it("grindOffer");if(Ae(M,(E||!!(f&&!d))&&!this.touch),!M.hidden){ie(M.firstElementChild,l?"Space":"G");let O=l?" Drop":" Grind";M.lastChild.textContent!==O&&(M.lastChild.textContent=O)}if(Ae(it("railTrack"),!!l),l&&gs(it("railTrack"),l.progress),this.grindButton.classList.toggle("aim",!!(w&&P&&!u)),this.grindButton.classList.toggle("active",!!(l||c||u&&!r)),this.spans[7].classList.toggle("ready",!!(l||c||u&&!r)),this.touch&&this.arrows.forEach((O,J)=>O.classList.toggle("aim",!!(P&&(f?f.dir===1-J*2:!l&&!c&&(b||(n.multi?n.hasLane():!n.pumped))&&n.direction===J*2-1)))),!P)return;let S=n.direction>0?"right":"left",C=n.direction>0?"\u2192":"\u2190",R=this.touch?"Pop":"Space",L,N,G;l?(L=h?"gold":"grinding",f?(N=this.touch?"Hop":d?"Space":"G",G=this.touch?(h?"Gold \xB7 ":"To the ")+x:(h?"Big hop ":"Hop ")+x):(N=this.touch?"Drop":"Space",G=h?"Gold drop!":(this.touch?"Into pipe ":"Drop into pipe ")+(l.incoming.transfer.to+1))):c?(L=t.air.charged?"charged":"charge",N=t.air.charged?"\u2713":this.touch?"Charge":"Space",G=t.air.charged?"Kicker ready":"Charge kicker"):n.multi&&r&&w&&!b?(L="grind",N=this.touch?"Grind":"G",G="Catch rail"):n.multi&&r?(L=b===2?"skip":S,N=C,G=(this.tilt?"Tilt":"Tap")+(b===2?" again \xB7 Skip to ":" to pipe ")+(n.lane+1+n.direction*b)):n.multi&&u&&!n.sweetSpot?(L="armed",N="\u2713",G=n.direction?"Rail to pipe "+(n.lane+1+n.direction):"Rail lined up"):n.multi&&!n.direction?(L="start",N=this.tilt?"Tilt":"\u2190 \u2192",G=this.tilt?"To transfer":"Hold to transfer"):n.multi&&!n.sweetSpot&&n.hasLane()?(L=S,N=C,G=(this.tilt?"Tilt":"Hold")+" to pipe "+(n.lane+1+n.direction)):n.multi&&!n.sweetSpot?(L="outer",N=this.touch?"Wild":"B",G="Outer wall \xB7 Trick"):(L=n.direction?n.sweetSpot?"pop":n.pumped?n.pop?"loaded":"pumped":S:"start",[N,G]={start:[this.tilt?"Tilt":"\u2190 \u2192","Choose a wall"],left:["\u2190","Pump left"],right:["\u2192","Pump right"],pumped:[R,this.touch?"At blue line":"Pop at blue line"],loaded:["\u2713","Pop ready"],pop:[R,this.touch?"Now!":"Pop now!"]}[L]),this.cue!==L&&(this.cue=v.dataset.cue=L),ie(v.firstElementChild,N),ie(it("cueText"),G)}double(t){let e=t.flow,n=it("dare");if(Ae(n,!t.crash),n.hidden)return;let{where:s,goals:r}=Ou(t),o=h=>h/1e3+"k",a=t.time<this.jackpotEnd;n.classList.toggle("jackpot",a),ie(it("dareTitle"),a?"Jackpot banked!":"Double or Nothing"),ie(it("prize"),a?"+"+o(64e4):e.pot?o(e.pot)+" \u2192 "+o(2*e.pot):"+"+o(5e3)),ie(it("darePlace"),s),this.offer!==r&&(this.offer=r,n.classList.toggle("long",r.map(h=>h.label).join(" + ").length>=19),this.tasks=r.map(h=>{let f=document.createElement("b");return f.textContent=h.label,f}),it("dareGoal").replaceChildren(...this.tasks));let l=t.air||t.balance?.air,c=l?.entry?.stunt||l?.gap||l?.wall||l?.kind==="mega"||t.rail?.stunt||t.rail?.bridge,u=zu(r,c?l:null,c?t.grind:null);this.tasks.forEach((h,f)=>h.classList.toggle("done",u[f])),n.classList.toggle("ready",u.every(Boolean))}endlessPark(t){this.double(t);let e=t.pipe?.ending&&t.course.tail?t.course.tail.city.region:t.course.region;if(this.region!==e){this.region=e;let c=it("region");ie(c,e.name),Ae(c,!0),c.style.color=e.accent}let n=t.grind,s=t.pipe,r=t.flow.moves+(t.air?.combo||0);n&&(r+=(n.incoming?.combo||0)+n.moves.length+n.spin.count),Ae(it("pipeCombo"),r>0),r&&(ie(it("linkCount"),"Combo"),ie(it("linkMoves"),Gn(r)+(r===1?" move":" moves")));let o=t.course.lap-+!!(s?.ending&&t.course.tail),a=t.flow.distance,l=a<1e3?Math.floor(a)+" m":(a/1e3).toFixed(2)+" km";ie(it("distanceText"),"Lap "+Gn(o)+"  \xB7  "+l)}stunt(t){let e=it("pumpCue");if(Ae(e,t.rail?.stunt&&this.settings.hints),e.hidden)return;let n=t.grind,s=n.progress>=Cn;Ae(it("grindOffer"),!1),Ae(it("railTrack"),!0),gs(it("railTrack"),n.progress);let r=!!t.rail.high&&n.progress<=jn,o=r?"secret":s?"gold":"grinding";this.cue!==o&&(this.cue=e.dataset.cue=o),ie(e.firstElementChild,n.sweet?"\u2713":this.touch?r?"Hop":"Pop":"Space"),ie(it("cueText"),r?t.rail.action:n.sweet?"Gold exit!":s?"Pop now!":n.pop?"Tap again on gold":"Pop on gold")}bank(t){let e=t.bank,n=it("bank"),s=!e.links&&!e.queued,r=t.rail?.stunt||t.rail?.bridge||t.air?.combo>0||t.balance?.air.combo>0||t.balance?.spin;if(Ae(it("bankNote"),this.noteEnd>t.time&&s),Ae(n,!t.finished&&(!s||r&&this.noteEnd<=t.time)),n.hidden)return;let o=e.queued?"true":"false";n.getAttribute("aria-pressed")!==o&&n.setAttribute("aria-pressed",o),ie(it("bankLabel"),t.flow?.pot?"Bank":t.balance?e.queued?"On save":"Bank on save":e.queued?"On landing":s?"Bank on landing":"Bank"),ie(it("stake"),t.atStake?"+"+Gn(t.atStake):""),ie(it("factor"),e.links?"\xD7"+t.bankMultiplier:"")}landing(t){let e=it("landing"),n=it("stomp"),s=t.difficulty==="pro",r=t.balance;if(r){let l=r.needsTap&&!r.corrected,c=l?r.side>0?"left":"right":r.leaning?"ease":"sliding";e.dataset.balance!==c&&(e.dataset.balance=c,e.dataset.cue="balance",it("hud").dataset.counter=c,l?it("landAction").innerHTML=(this.tilt?"Tilt ":"Tap ")+Ye(r.side>0?"\u2190":"\u2192")+" to save":ie(it("landAction"),r.leaning?this.tilt?"Level your phone":"Let go of arrows":"Straightening"));let u=l||r.leaning;return ie(it("landTime"),u?r.left.toFixed(2)+" s":Math.ceil(Math.abs(r.angle)*180/Math.PI)+"\xB0"),gs(e,.5+.48*r.angle/r.limit),Ae(e,!0),Ae(n,!1),Ae(it("pumpCue"),!1),!0}e.dataset.balance&&(delete e.dataset.balance,delete it("hud").dataset.counter);let o=Rp(t);if(t.air&&!t.air.approach&&!t.air.landingRail&&t.remainingAir<.65&&(!o||o==="safe"||o==="perfect"||o==="good")&&Math.abs(ql(t))>.27&&(o="square"),Ae(e,o||t.fall),Ae(n,this.touch&&s&&o&&o!=="square"),t.fall){let{contacts:l,distance:c,entrySpeed:u,stoppedAt:h}=t.fall;return e.dataset.cue!=="tumble"&&(e.dataset.cue="tumble"),ie(it("landAction"),Math.round(c)+" m tumble"),ie(it("landTime"),h?"Stopped":l.length+(l.length===1?" impact":" impacts")),gs(e,h?1:Math.min(.97,Math.max(0,1-t.boardSpeed/u))),Ae(it("pumpCue"),!1),!0}if(!o)return!1;e.dataset.cue!==o&&(e.dataset.cue=o,ie(it("landAction"),o==="square"&&this.tilt?"Level your phone":s&&o==="release"?this.releaseAndTap:this.landingLabels[o]),n.classList.toggle("now",o==="stomp"),ie(n,Ln(o)?"Miss":t.air.stomp?"Set":"Land"));let a=t.remainingAir;return gs(e,1-a/Jr),ie(it("landTime"),a.toFixed(2)+" s"),Ae(it("pumpCue"),!1),!0}update(t,e){let n=t.time;if(t.fall&&(this.fallUntil||this.event(t,"crash",t.fall.info),this.fallUntil=this.holdUntil=n+t.crash+.1),it("hud").classList.toggle("fallen",t.fall?.age<.45),it("trick").classList.toggle("wipeout",n<this.fallUntil&&!t.air&&!t.rail),ie(it("score"),Gn(t.score)),this.bank(t),ie(it("speed"),String(t.velocity)),Ae(it("chain"),!t.finished&&t.combo>=2),t.combo>=2&&(ie(it("combo"),"\xD7"+t.multiplier),gs(it("comboTime"),t.timer)),Ae(it("rushLabel"),t.rush),gs(this.bar,t.rush?t.rush/Md:t.energy),this.pipeMode!==!!t.pipe){this.pipeMode=!!t.pipe;let p=t.difficulty==="pro",y=b=>(100*(1-b/Jr)).toFixed(2)+"%",_=it("landing");_.style.setProperty("--green",y(p?Ms:oa)),_.style.setProperty("--gold",y(p?Bl:Ms)),_.style.setProperty("--end",y(p?0:fn)),it("railTrack").style.setProperty("--gold",(!t.pipe&&t.course.megaPark?Cn:Wi)*100+"%"),it("hud").classList.toggle("mega",!!t.course.megaPark),it("hud").classList.toggle("mixed",!!t.flow),Ae(it("pipeHud"),this.pipeMode||!!t.flow),Ae(it("pipeHeight"),this.pipeMode);for(let b of this.arrows)b.classList.remove("aim");this.mapState="";let v=!!t.pipe?.multi;Ae(it("cityMap"),v),it("soloMap").toggleAttribute("hidden",v),v&&this.setupMap(t.course),it("hud").classList.toggle("city",v),it("hud").classList.toggle("pipe",this.pipeMode),it("distance").classList.toggle("endless",t.endless),it("distance").querySelector("use").setAttribute("href",t.endless?"#i-infinity":v?"#i-city":t.pipe?"#i-pipe":t.course.megaPark?"#i-loop":"#i-peak"),this.spans[7].hidden=!v,this.spans[0].lastChild.textContent=v?" Transfer":t.pipe?" Pump":" Carve"}if(t.pipe)this.pipe(t,e);else if(t.course.megaPark&&this.stunt(t),!t.flow){let p=na(t);gs(this.progress,Math.min(1,p/t.course.length)),ie(it("distanceText"),Math.max(0,Math.ceil((t.course.length-p)/10)*10).toLocaleString("en-US")+" m")}t.flow&&this.endlessPark(t),it("rushFlash").classList.toggle("active",!this.settings.lowMotion&&!!(t.rush||t.boost)),Ae(it("pickup"),this.pickupEnd>n);let s=t.air,r=this.settings.hints&&(this.settings.plays<3||t.course.id==="clouds"||t.course.megaPark),o="";if(s&&!t.finished){let p=jr(s,!0);if(p||s.grip||s.tricks.length||s.special||s.entry?.count){let _=s.combo+(s.spin.duration?1:0)+(s.flip.duration?1:0)+(s.special?1:0),v=s.approach?.hop?"To rail "+(s.entry.rails+1)+"  \xB7  ":_>1?_+" moves  \xB7  ":s.pop?"Super pop  \xB7  ":"",b="",w=s.special?.name||(s.gripPose>.25?s.grip:"");if(w&&p?b=p:w&&s.gripPose>.25&&w!==s.grip&&(b=s.grip),s.queue.length){let P=s.queue[0]==="wild"?la[t.tour%la.length]:s.queue[0];b+=(b?"   \xB7   ":"")+"Next  "+ws[P].name}let E=s.gap?s.gap.width+" m gap  \xB7  "+s.rings+"/3 rings":s.t.toFixed(1)+" s airtime";this.popup(w||s.move,v+E,b,!0)}else it("trick").hidden=!0,this.settings.hints&&(t.difficulty==="chill"||t.remainingAir>Jr)&&(o=this.touch?"Tap Wild for tricks":Ye("B")+" Wild tricks",s.gap&&s.rings<3?o+="  \xB7  "+s.rings+"/3 rings":!s.boosted&&!s.approach&&(o+=this.touch?"  \xB7  Tap Boost":"  \xB7  "+Ye("Space")+" Air boost"));this.holdUntil=0}else if(t.balance){let p=t.balance;this.popup(p.air.move||"Landing",Math.round(p.start*180/Math.PI)+"\xB0 skid","",!0)}else if(t.rail){let p=t.rail.stunt?t.rail.name:t.rail.bridge?"Rail "+t.grind.number+"/"+ju+" \xB7 "+t.rail.name:t.rail.curve?"Rainbow slide":"Boardslide",y=ua(t.grind,!0),_=Math.floor(t.grind.distance??Math.max(0,t.s-t.rail.s))+" m",v=t.rail.secret,b=v&&t.grind.shortcut&&t.grind.progress<.74,w=b?t.rail.move:y.length?y.slice(-2).join(" + "):t.rail.bridge?"Boardslide":p,E=t.rail.bridge||t.rail.stunt?(t.grind.outFlip==="front"?"Frontflip":"Backflip")+" ready":"",P=v?(b?p:"Secret route")+"  \xB7  "+_:y.length||t.rail.bridge?p+"  \xB7  "+_:_;this.popup(w,P,E,!0)}else this.holdUntil<=n&&(it("trick").hidden=!0,this.flashUntil>n?this.popup("Rush!","Double points","",!0):r&&(o=SS(t,e,this.touch,this.tilt)));(this.landing(t)||t.crash)&&(o=""),this.tipText!==o&&(this.tipText=o,it("tip").innerHTML=o,it("tip").hidden=!o);let a=this.settings.hints&&(!!s||!!t.balance||!!t.rail||!!t.pipe||n<(this.settings.plays===0?30:10));it("keyline").style.opacity=a?"1":"0";let l=!!s?.approach,c=!!s&&(l?!s.charged:!s.boosted),u=this.jumpButton,h=!!t.rail;if(this.grinding!==h){this.grinding=h;let p=h?["Tail press","Nose press","Handplant"]:["Backflip","Frontflip","Wild"];[3,5,6].forEach((y,_)=>{this.spans[y].lastChild.textContent=" "+p[_],this.railButtons[_].textContent=p[_]})}let f=t.ramp&&!t.course.objects[t.ramp.id].gap,d=h||!!t.pipe||f,x=t.rail?.high&&t.grind.progress<=jn,g=x||c||f&&t.ramp.ready&&t.ramp.power<1||(t.rail?.stunt?t.grind.progress>=Cn:t.rail?.bridge?t.grind.progress>=Wi:!s&&t.pipe?.sweetSpot&&t.pipe.pop!==2),m=x?"Hop":t.rail?.bridge?t.grind.next&&e.grind?"Hop":"Drop":l?c?"Charge":"Ready":c?this.touch?"Boost":"Air boost":s?"Used":d?"Pop":"Jump";if(this.touch)ie(u,m),u.classList.toggle("ready",!!g);else{ie(it("spaceLabel"),m),this.spans[1].classList.toggle("ready",!!g);let p=[e.left||e.right,e.jump,e.spin,e.flip,e.grab,e.front,e.wild,e.grind];this.spans.forEach((y,_)=>y.classList.toggle("held",!!p[_]))}}};var wu=class{constructor(t,e){this.settings=t,this.url=e,this.playing=!1,this.windLevel=0,this.surfLevel=0,this.grindLevel=0}async unlock(){let t=window.AudioContext||window.webkitAudioContext;if(t){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{});return}try{let e=this.ctx=new t;this.master=e.createGain(),this.master.connect(e.destination),this.music=e.createGain(),this.music.connect(this.master),this.fx=e.createGain(),this.fx.connect(this.master),this.music.gain.value=0,this.noise=e.createBuffer(1,2*e.sampleRate,e.sampleRate);let n=this.noise.getChannelData(0);for(let s=0;s<n.length;s++)n[s]=Math.random()*2-1;this.wind=this.loop("lowpass",490,.2),this.surf=this.loop("bandpass",2600,.65),this.grind=this.loop("bandpass",5100,5.1),this.volume(),e.state==="suspended"&&await e.resume()}catch{this.ctx=null}}}loop(t,e,n){let s=this.ctx,r=s.createBufferSource();r.buffer=this.noise,r.loop=!0;let o=s.createBiquadFilter();o.type=t,o.frequency.value=e,o.Q.value=n;let a=s.createGain();return a.gain.value=0,r.connect(o).connect(a).connect(this.fx),r.start(0,Math.random()),{source:r,filter:o,level:a}}async load(){if(!(this.loading||!this.ctx)){this.loading=!0;try{let t=await(await fetch(this.url)).arrayBuffer();this.buffer=await this.ctx.decodeAudioData(t),this.musicStart()}catch{this.loading=!1}}}musicStart(){if(!this.ctx||!this.buffer||!this.playing||this.track)return;let t=this.ctx.createBufferSource();t.buffer=this.buffer,t.loop=!0,t.loopEnd=Math.min(72,this.buffer.duration),t.connect(this.music),this.track=t,this.offset=this.offset||0,t.start(0,this.offset%t.loopEnd),this.began=this.ctx.currentTime-this.offset,this.volume()}run(t,e=!1){this.playing=t,this.ctx&&((!t||e)&&(this.track&&(this.offset=this.ctx.currentTime-this.began,this.track.stop(this.ctx.currentTime+.04),this.track=null),e&&(this.offset=0),this.activity(0,0,0)),t&&(this.load(),this.musicStart()),this.volume())}volume(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this.settings;this.master.gain.setTargetAtTime(e.sound?.86:0,t,.012),this.fx.gain.setTargetAtTime(e.effects,t,.013),this.music.gain.setTargetAtTime(this.playing?e.music*.86:0,t,.023)}beep(t,e,n,s=.1,r=0,o="sine"){if(!this.ctx||!this.settings.sound)return;let a=this.ctx,l=a.currentTime+r,c=a.createOscillator(),u=a.createGain();c.type=o,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(e,l+n),u.gain.setValueAtTime(1e-4,l),u.gain.exponentialRampToValueAtTime(s,l+.007),u.gain.exponentialRampToValueAtTime(1e-4,l+n),c.connect(u).connect(this.fx),c.start(l),c.stop(l+n+.02)}swish(t,e,n,s=.22,r=0){if(!this.ctx||!this.settings.sound)return;let o=this.ctx,a=o.currentTime+r,l=o.createBufferSource();l.buffer=this.noise,l.loop=n>1;let c=o.createBiquadFilter(),u=o.createGain();c.type="bandpass",c.Q.value=1.3,c.frequency.setValueAtTime(t,a),c.frequency.exponentialRampToValueAtTime(e,a+n),u.gain.setValueAtTime(0,a),u.gain.linearRampToValueAtTime(s,a+.02),u.gain.exponentialRampToValueAtTime(1e-4,a+n),l.connect(c).connect(u).connect(this.fx),l.start(a,Math.random()),l.stop(a+n+.04)}play(t,e){if(e?.detached&&(t==="crash"||t==="tumble")){let n=1/Math.sqrt(e.rate||1);this.beep(1430/n,208,.076*n,.18,.032,"triangle"),this.swish(6100/n,820,.147*n,.41,.055),this.beep(971/n,165,.092*n,.13,.086,"triangle")}switch(t){case"ui":this.beep(590,850,.09,.096,0,"triangle");break;case"rewind":this.swish(6200,190,.4,.27),this.beep(1300,130,.35,.08,0,"triangle");break;case"dareWin":this.beep(630,e.jackpot?2650:1570,.3,.062,.08);break;case"dareMiss":e.pts&&this.beep(318,139,.27,.055,.06,"triangle");break;case"shortcut":this.swish(420,2900,.32,.26);break;case"secretMove":this.beep(510,1720,.25,.11),this.swish(1210,3500,.33,.13);break;case"banked":this.beep(530,1740,.22,.083),this.beep(950,2020,.24,.063,.081);break;case"bankLost":this.beep(280,92,.27,.077,0,"triangle");break;case"landNow":this.beep(570,920,.11,.072,0,"triangle");break;case"perfectCatch":this.beep(1400,2050,.22,.072,.04);break;case"stunt":this.swish(170,4100,.56,.31),e.secret==="slide"&&this.swish(62,380,2.6,.38,.4);break;case"stuntCharge":this.beep(340,e.sweet?1480:740,.23,.078);break;case"go":this.swish(250,4900,.42,.29),this.beep(127,560,.32,.13,0,"triangle");break;case"pump":this.swish(170,1400,.38,.23),this.beep(112,250,.24,.086,0,"triangle");break;case"transfer":this.swish(320,e.steps===2?6100:3100,.68,.22),this.beep(165,e.steps===2?1430:880,.39,.072,.06,"triangle");break;case"pipePop":this.swish(530,3700,.25,.23),this.beep(320,e.perfect?1300:650,.22,.085,0,"triangle"),e.perfect&&this.beep(580,1750,.27,.06,.049);break;case"jump":this.swish(800,6700,.45,.28),this.beep(149,76,.139,.093);break;case"linked":this.swish(175,2350,.63,.26,.12),this.beep(276,938,.29,.071,.16,"triangle"),this.beep(375,1550,.4,.053,.25,"triangle");break;case"alley":this.swish(400,3500,.45,.18);break;case"trick":this.swish(400,1850,.5,.12);break;case"special":this.swish(190,3800,e.duration*.8,.19),this.beep(355,1255,.27,.042,0,"triangle");break;case"specialDone":this.swish(2100,710,.2,.13),this.beep(1345,870,.147,.067);break;case"airBoost":this.swish(818,6110,.52,.33),this.beep(134,890,.31,.13,0,"triangle"),this.beep(369,960,.43,.064,.048);break;case"railAim":this.swish(260,2900,.41,.21),this.beep(320,980,.18,.07,0,"triangle");break;case"railCharge":this.swish(500,6300,.55,.24),this.beep(190,1200,.43,.064);break;case"railPop":this.beep(1890,440,.13,.093),this.swish(320,e.sweet?7100:4e3,.48,.34),e.hop&&this.swish(290,4650,.51,.22,.1),e.sweet&&this.beep(170,1330,.29,.078,.039,"triangle");break;case"rail":this.beep(1870,890,.23,.1),this.swish(6410,3025,.18,.18);break;case"land":{let n=e.impact;this.swish(1700+1200*n,180,.21+.27*n,.16+.28*n),this.beep(142,66-24*n,.11+.14*n,.045+.22*n),e.perfect&&this.beep(1400,2050,.22,.072,.04);break}case"skid":this.swish(5700,1120,.49,.27);break;case"save":this.swish(950,3700,.2,.16),this.beep(590,1540,.19,.066);break;case"score":this.beep(720,1100,.22,.04,.024),this.beep(980,1400,.23,.04,.09);break;case"bolt":{let n=710+e.seq*132;this.beep(n,n*1.24,.17,.098),this.beep(n*1.5,n*1.63,.26,.055,.031);break}case"hoop":this.beep(661,1490,.37,.11),this.swish(1200,5200,.51,.21);break;case"rush":case"boost":this.swish(185,1070,.74,.48),this.beep(92,439,.56,.135,0,"triangle"),this.beep(868,1710,.42,.038,.1);break;case"crash":this.swish(2750,91,.52+.38*e.severity,.37+.21*e.severity),this.swish(2940,164,.63,.21,.15),this.beep(e.rail?520:231,42,.29,.16+.1*e.severity,0,"triangle");break;case"tumble":{let n=e.power,s=1/Math.sqrt(e.rate||1);this.swish((e.board?3100:1780)/s,120,(.18+.29*n)*s,.13+.32*n),this.beep((e.rail?520:e.board?184:117)/s,41,(.084+.143*n)*s,.07+.15*n,0,"triangle");break}case"finish":this.swish(400,3100,.78,.29),this.beep(598,1350,.27,.1),this.beep(970,1810,.47,.07,.12),this.beep(1302,1783,.6,.058,.21);break}}activity(t,e,n){if(!this.ctx)return;let s=this.ctx.currentTime;this.wind.level.gain.setTargetAtTime(t*.195,s,.12),this.wind.filter.frequency.setTargetAtTime(370+464*t,s,.094),this.surf.level.gain.setTargetAtTime(e*.071,s,.04),this.surf.filter.frequency.setTargetAtTime(1800+1100*e,s,.04),this.grind.level.gain.setTargetAtTime(n*.13,s,.015),this.grind.filter.frequency.setTargetAtTime(3590+Math.random()*1307,s,.025)}update(t){if(!this.playing||!this.ctx)return;let e=Math.min(1.58,t.velocity/(t.pipe?106:80)),n=t.air||t.grind?.loft||t.fall&&t.fall.centroid.y+t.fall.clearance>.55,s=t.balance?.4+1.45*Math.abs(t.balance.angle):t.pipe?Math.abs(t.turn)+t.brake:.78*Math.abs(t.edge)+1.23*t.skid,r=t.rail&&!t.grind.snow;this.activity(e*(n?1.12:.82),n||r?0:e*(.38+s),r&&!n?1:0),this.music.gain.setTargetAtTime(this.settings.music*(t.air?.67:.86),this.ctx.currentTime,.14)}};var ut=i=>document.getElementById(i),ti=i=>Math.round(i).toLocaleString("en-US"),Sl=i=>window.embeddedMedia?.[i]||"media/"+i,ye=i=>'<svg aria-hidden="true"><use href="#i-'+i+'"/></svg>',Me=window.matchMedia("(pointer: coarse)").matches,TS=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Tt={sound:!0,music:.32,effects:.72,hints:!0,lowMotion:TS,quality:"Auto",trail:0,best:[],endlessBest:0,cityBest:0,megaBest:0,megaCombo:0,plays:0};try{let i=JSON.parse(localStorage.getItem("powder.rush.v1"));i&&Array.isArray(i.best)&&Le[i.trail]&&Object.assign(Tt,i)}catch{}function Xd(i){let t={best:Le.map((e,n)=>Number(i?.best?.[n])||0)};for(let e of["endlessBest","cityBest","megaBest","megaCombo"])t[e]=Number(i?.[e])||0;return t}Object.assign(Tt,Xd(Tt));Tt.records={sport:Xd(Tt.records?.sport),pro:Xd(Tt.records?.pro)};Qn.includes(Tt.difficulty)||(Tt.difficulty="sport");var Au=()=>Tt.difficulty==="chill"?Tt:Tt.records[Tt.difficulty],tr=i=>i[0].toUpperCase()+i.slice(1),ES={chill:"Assisted landings",sport:"Release tricks before landing",pro:Me?"Release tricks, tap Land on green":"Release tricks, tap \u2193 on green"},Kd={chill:"Tricks land automatically. You can still catch an edge or hit an obstacle.",sport:"Let go of all trick buttons before touchdown. Release in the gold zone for a 25% bonus.",pro:"Tap once per rotation and let it finish. Release tricks, then "+(Me?"tap Land":"tap \u2193 or S")+" on green. Your first tap counts."},AS=Le.findIndex(i=>i.id==="clouds"),h1=Le.findIndex(i=>i.id==="halfpipe"),Jo=Le.findIndex(i=>i.id==="pipe-city"),er=Le.findIndex(i=>i.id==="mega-park"),Tu=i=>i===er?"megaBest":i===Jo?"cityBest":"endlessBest",RS=["#mega-endless","#endless-mega-park","#mega-park-endless"].includes(location.hash),Ke=RS||!location.hash&&Tt.trail===er&&!!Tt.endlessMega,a1=Le.findIndex(i=>"#"+i.name.toLowerCase().replaceAll(" ","-")===location.hash),te="home",ae=Ke?er:a1<0?Tt.trail:a1,u1=i=>i.pipe?i.walls+" walls":i.length.toLocaleString("en-US")+" m",Kn=()=>{try{localStorage.setItem("powder.rush.v1",JSON.stringify(Tt))}catch{}};function Ru(){let i=Le[ae],t=Au();for(let[n,s]of Qn.entries())ut(s).setAttribute("aria-pressed",s===Tt.difficulty),ut(s).title=tr(s)+" ("+(n+1)+") \xB7 "+Kd[s];ut("app").dataset.level=Tt.difficulty,ut("rule").textContent=ES[Tt.difficulty],ut("modeLabel").textContent=tr(Tt.difficulty),ut("trailName").textContent=Ke?"Endless Mega Park":i.name,ut("app").classList.toggle("endlessMega",Ke),ut("trailIcon").innerHTML='<use href="#i-'+(Ke?"infinity":i.icon)+'"/>',ut("level").textContent=Ke?t.megaCombo?"Best combo":"5 pipes":i.level;for(let[n,s]of[["quickPipe",h1],["quickCity",Jo]]){let r=s===ae,o=Le[s],a=ut(n);a.innerHTML=r?ye("infinity")+"Endless":ye(o.icon)+o.name,a.title=r?"Endless "+o.name+" \xB7 Best "+ti(t[Tu(s)]):s===Jo?"Grind or jump between five giant halfpipes":"Ride the 18-wall halfpipe",a.setAttribute("aria-label",r?"Endless "+o.name:"Ride "+o.name)}let e=t.megaCombo?ti(t.megaCombo):Al.length+" regions";ut("length").textContent=Ke?e:i.pipe?u1(i):Number(i.length/1e3).toFixed(2).replace(/0$/,"")+" km",ut("best").textContent=ti(Ke?t.megaBest:t.best[ae]),ut("best").classList.toggle("long",ut("best").textContent.length>9),ut("app").dataset.trail=ae}function CS(){let i=Oe(782);for(let t=0;t<83;t++){let e=document.createElement("i"),n=i()**3;e.style.cssText="left:"+i()*121+"%;width:"+(2+5*n)+"px;height:"+(2+3*n)+"px;--a:"+(.25+i()*.65)+";animation-duration:"+(5+(1-n)*10+i()*3)+"s;animation-delay:-"+i()*18+"s",ut("drift").append(e)}}CS();Ru();var Re=new wu(Tt,Sl("first-chair.mp3")),hn=new Su(Tt,Me),Qt=Me?new ou(ep,tp,Tt.sensitivity):null,gl=ut("trim"),Wd=0,$d=!1,yl=!!Qt&&Tt.tilt!==!1;if(Qt){ut("tilt").hidden=!1,ut("tilt").onclick=g1;let i;gl.onclick=()=>{te!=="playing"||!Qt.recenter()||(clearTimeout(i),gl.firstElementChild.textContent="Centered",i=setTimeout(()=>gl.firstElementChild.textContent="Center",900))}}var jo=new Set,Qs=new Map,Zi={},cn=ut("panel"),PS=ut("panelTitle"),IS=ut("panelBody"),Ze=(i,t,e="primary",n="")=>`<button id="${i}" class="slab ${e}">${n?ye(n):""}${t}</button>`,LS=i=>"<kbd>"+i+"</kbd>",je="",vl,di,_t,ei,qn,xs,_l=0,xl=0,Xn,Eu,l1,Yd;window.addEventListener("load",()=>{let i=navigator.connection;if(!location.protocol.startsWith("http")||!Image.prototype.decode||i?.saveData||i?.effectiveType?.includes("2g"))return;let t=()=>{if(te!=="home"||document.hidden||di)return;let e=Le[ae],n=["snow","pines","shell","surfaces",e.id];(e.pipe||Ke)&&n.push("crowd"),e.pipe||n.push("rocks"),e.megaPark&&n.push("cliff"),Yd=new Map(n.map(s=>{let r=new Image;return r.fetchPriority="low",r.src=Sl(s+".webp"),[s,r.decode().then(()=>r,()=>null)]}))};window.requestIdleCallback?window.requestIdleCallback(t):setTimeout(t,100)},{once:!0});var $n={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"jump",KeyG:"grind",KeyZ:"spin",KeyJ:"spin",KeyX:"flip",KeyK:"flip",KeyC:"grab",KeyL:"grab",KeyV:"front",KeyI:"front",KeyB:"wild",KeyO:"wild"};Ss.forEach(({id:i},t)=>{$n["Digit"+(t+1)]=$n["Numpad"+(t+1)]=i});function Rn(i){let t=te==="loading";te=i,Qt&&(i==="playing"?Qt.listen({dropIn:t}):Qt.suspend()),ut("app").dataset.state=i,ut("home").hidden=!["home","loading"].includes(i),ut("replay").hidden=i!=="replay",ut("hud").hidden=!["playing","finishing"].includes(i),ut("mountain").hidden=i==="home",ut("pause").hidden=ut("rewind").hidden=i!=="playing",ut("rewindFx").hidden=i!=="rewinding",ut("toolbar").hidden=i!=="playing"&&i!=="home",ut("loading").hidden=i!=="loading"}function Zd(){ut("app").classList.toggle("reduced",!!Tt.lowMotion),ut("drift").hidden=Tt.lowMotion;let i=Tt.sound?"Mute sound":"Turn sound on";ut("sound").setAttribute("aria-label",i),ut("sound").title=i+" (M)",ut("sound").innerHTML=ye(Tt.sound?"sound":"mute"),ut("fullscreen").hidden=!document.fullscreenEnabled}Zd();function Jd(i){Tt.difficulty=i,Ru(),Kn()}for(let i of Qn)ut(i).onclick=()=>Jd(i);function f1(){let i=te==="paused";ys("difficulty","Difficulty",`
    <p class="intro">${i?"Changing difficulty restarts this ride.":"Each difficulty has its own personal bests. Original scores are saved in Chill."}</p>
    ${Qn.map(t=>`<button id="pick-${t}" class="difficultyChoice" aria-pressed="${t===Tt.difficulty}">
      <strong>${tr(t)}</strong><span>${Kd[t]}</span>${t===Tt.difficulty?ye("check"):""}
    </button>`).join("")}
    ${Ze("doneLevel",i?"Back":"Done","dark")}`,{doneLevel:Yn},"pick-"+Tt.difficulty);for(let t of Qn)ut("pick-"+t).onclick=()=>{if(t===Tt.difficulty){Yn();return}Jd(t),i?Qo():Yn()}}function Wn(i){Ke=Tt.endlessMega=!1,ae=Tt.trail=(Le.length+ae+i)%Le.length,Ru(),Kn();let t=ut("trailInfo");t.classList.remove("switch"),t.offsetWidth,t.classList.add("switch"),Re.play("ui")}function bl(i){clearTimeout(l1),ut("toast").textContent=i,ut("toast").hidden=!1,l1=setTimeout(()=>ut("toast").hidden=!0,2e3)}function Zn(i=!1){i||jo.clear(),Qs.clear(),x1();for(let t in Zi)Zi[t]=!1;if(i)for(let t of jo)Zi[$n[t]]=!0;if(_t)for(let t in _t.taps)_t.taps[t]=0;document.querySelectorAll("[data-hold]").forEach(t=>t.classList.remove("down"))}function DS(){vl?.stop(),vl=null}function d1(){DS(),je==="tilt"&&(Qt.active?Qt.suspend():Qt.state!=="off"&&Qt.stop())}function ta(){d1(),cn.open&&cn.close(),je=""}function ys(i,t,e,n,s){d1(),je=i,PS.textContent=t,IS.innerHTML=e,cn.dataset.mode=i,ut("close").hidden=i==="pause"||i==="results";for(let[r,o]of Object.entries(n))o&&(ut(r).onclick=o);cn.open||cn.showModal(),s?ut(s).focus({preventScroll:!0}):ut("close").focus({preventScroll:!0}),cn.scrollTop=0}function Yn(){te==="paused"?je==="pause"||je==="tilt"&&$d?ir():np():te==="results"?je==="results"?Cu():Iu():(ta(),ut("play").focus({preventScroll:!0}))}function Cu(){cancelAnimationFrame(Xn),ta(),Zn(),Re.run(!1,!0),xs=null,Ru(),Rn("home"),document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function Pu(){te==="playing"&&Xr();let i=te==="home",t=Le[ae].pipe||ae===er?ae:AS;ys("book","Trick book",`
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
      ${Ze("bookPlay",i?Ke?"Ride endless":"Ride "+Le[t].name:"Resume","primary",i?"bolt":"play")}
    </div>`,{bookPlay:i?()=>{ae!==t&&Wn(t-ae),nr()}:ir},"bookPlay"),vl=x0(Sl,Tt,ae===Jo||Ke)}function jd(){let i=(h,f)=>`<div><span>${h.map(LS).join("")}</span>${f}</div>`,t=Le[ae].pipe,e=ae===Jo||Ke,n=ae===er,s=Tt.difficulty==="pro",r=s?"Tap":"Hold",o=Qt?.active,a=Ke?`${r} ${Me?"Wild + Spin":"B + Z"} in the air. A new landscape starts after each set of halfpipes. Keep your combo across all six.`:n?"Ride straight through the pink gates for giant loops and the blue gates for corkscrews. Steer wide for side jumps and rails.":e?`Start in pipe 3. Tap ${Me?"Grind":"G"} to catch a rail. On the rail, aim with ${o?"a tilt":"\u2190 \u2192"} and tap ${Me?"Hop":"G again"} to flip onto the pink line. Chain up to five rails in one jump.`:t?`${o?"Tilt to choose a wall.":"Pick a wall with an arrow."} The board carries you across after each landing. ${o?"Tilt":"Press the arrow"} toward the next wall to pump for more height.`:`${o?"Tilt to carve. Level the phone to straighten out.":"Carve with the arrows. Ease off to straighten out."} Ramps launch you automatically. Tap ${Me?"Pop":"Space"} near the lip for extra air.`,l=Ke?`<p>${ye("loop")}<span><b>Double or Nothing.</b> Land the moves on the card for 5,000. Each win doubles the prize. Miss a goal and lose the prize. Eight wins pay 640,000 automatically.</span></p>
      <p>${ye("peak")}<span><b>Find four secret routes.</b> ${o?"Tilt":"Carve"} left at the first loop for the cyan diamond. ${Me?"Tap Hop":"Press Space"} at the entrance for the high line, then again on gold for a bigger exit.</span></p>
      <p>${ye("city")}<span><b>Chain the rails.</b> Ride straight for the first grind. ${Me?"Tap Hop":"Tap G"} on a rail to flip to the next one. ${Me?"Hold Grind":"Hold G"} to catch more as you cross the pipes.</span></p>
      <p>${ye("pipe")}<span><b>Pick a line.</b> Ride through the center gates for loops and spins. ${o?"Keep tilting":"Hold an arrow"} off a halfpipe lip to transfer.</span></p>`:n?`<p>${ye("loop")}<span><b>Time your exit.</b> Tap ${Me?"Pop":"Space"} when the track turns gold for extra air. Hold ${Me?"Nose press":"V"} to exit with a frontflip.</span></p>
      <p>${ye("bolt")}<span><b>Cross the canyon.</b> Stay centered to hit all three rings. ${r} ${Me?"Wild and Spin":"B + Z"} to stack tricks, then boost after the last ring.</span></p>`:e?`<p>${ye("bolt")}<span><b>Jump farther.</b> ${Me?"Tap Hop":"Tap G"} on gold to clear an extra crossing. ${Me?"Charge":"Space"} in the air powers up your next jump.</span></p>
      <p>${ye("pipe")}<span><b>Flip into the pipe.</b> Ride off the end, or ${Me?"tap Drop":"release G and tap Space"}. Press ${Me?"Nose press":"V"} for a frontflip. ${r} ${Me?"Spin + Wild":"Z + B"} to stack tricks.</span></p>
      <p>${ye("city")}<span><b>Keep going.</b> ${Me?"Hold Grind to take every rail.":"Hold G to catch each rail and tap Space to hop."} To fly straight across, ${o?"tilt off the lip. Level out and tilt again":"hold just an arrow off the lip. Tap again"} to skip a pipe.</span></p>`:t?`<p>${ye("pipe")}<span><b>Go higher.</b> Tap ${Me?"Pop":"Space"} as you cross the blue line. Tap ${Me?"Boost":"Space again"} in the air for extra lift.</span></p>
      <p>${ye("bolt")}<span><b>Link walls.</b> ${r} ${Me?"Wild":"B"} on takeoff and add ${Me?"a spin or flip":"Z + X"} in the air. Land a trick on every wall to keep your streak. Rush doubles your points.</span></p>
      <p>${ye("pipe")}<span><b>Alley-oop.</b> ${o?"Tilt":"Hold the arrow"} toward the opposite wall and tap ${Me?"Spin":"Z"} to spin uphill.</span></p>`:`<p>${ye("peak")}<span><b>Stack tricks.</b> ${r} ${Me?"Wild":"B"} to start a wild move. Add a flip or a spin. Release the buttons and try a new combination on the next jump.</span></p>
    <p>${ye("bolt")}<span><b>Build Rush.</b> Collect bolts, hit rings and mix up tricks for double points and a burst of speed. Try the same keys on rails.</span></p>`,c=Me,u=c?`<div class="controls">
    <div><h3>On the snow</h3>${i(o?["Tilt"]:["\u2190","\u2192"],Ke?"Carve / transfer":e?"Transfer":t?"Pump":"Carve")}${e?i(["Grind"],"Catch / hop"):t||n?i(["Pop"],"Extra height"):i(["Jump"],"Ollie")}</div>
    <div><h3>In the air</h3>${i(["Wild"],"Tricks")}${i(["Boost"],"More air")}${s?i(["Land"],"Touchdown"):""}</div>
  </div>`:`<div class="controls">
    <div><h3>On the snow</h3>
    ${i(["\u2190","\u2192"],Ke?"Carve / transfer":e?"Pump / transfer":t?"Pump left / right":"Carve")}
    ${e?i(["G"],"Catch / hop"):i(["\u2191","\u2193"],"Tuck / brake")}
    ${i(["Space"],t?"Pop off lip":n?"Pop on gold":"Jump")}
    ${i(["T"],"Trick book")}</div>
    <div><h3>In the air</h3>
    ${i(["X","V"],"Backflip / frontflip")}
    ${i(["Z","C"],"Spin / grab")}
    ${i(["B"],"Wild tricks")}
    ${i(["Space"],"Air boost")}${s?i(["\u2193","S"],"Land on green"):""}</div>
    </div>`;ys("help",Ke?"Endless Mega Park":n?"Ride Mega Park":e?"Ride Pipe City":t?"Ride the pipe":"How to play",`
    <p class="intro"><b>${tr(Tt.difficulty)} \xB7 ${Kd[Tt.difficulty]}</b> ${a}</p>
    ${u}
    <div class="advice">
      ${c?`<p>${ye("tilt")}<span><b>Ride with two thumbs.</b> ${o?`Tap Center in your usual riding position. ${r} Spin on the left and Backflip on the right for a cork. Slide your right thumb to Wild to add a trick.`:"Slide between arrows to steer. Slide from Spin to Backflip for a cork. Tap Tilt in the upper right to free both thumbs."} Lift your thumbs to release tricks.</span></p>`:""}
      <p>${ye("check")}<span><b>Save a skid.</b> ${Tt.difficulty==="chill"?"Your board straightens itself on most skids.":o?"Level your phone on a small skid. For a bigger one, tilt toward the highlighted arrow to save your combo.":"Let go of the arrows on a small skid. For a bigger one, tap the highlighted arrow to keep your combo."} Land too far sideways and you\u2019ll catch an edge.</span></p>
      ${l}
      <p>${ye("rewind")}<span><b>${Me?"Tap Bank":"Press E"} to save your bonus.</b> ${Ke?"Take the prize and your regular bonus together, even in midair. Your combo continues. A crash costs both.":"Land more tricks to grow it up to 8\xD7. Miss a trick and lose the bonus."} ${Me?"Tap the rewind button":"Press Q"} to retry the last five seconds.</span></p>
    </div>
    <p class="aliases">${c?"Pause to replay tricks or finish an endless ride.":"WASD to ride &nbsp; \xB7 &nbsp; 1\u20138 for specials &nbsp; \xB7 &nbsp; Y to replay &nbsp; \xB7 &nbsp; Esc to pause &nbsp; \xB7 &nbsp; R to restart"}</p>
    <div class="helpButtons">${Ze("helpBook","Trick book","light","book")}${Ze("okHow",te==="home"?"Drop in":"Resume","primary","play")}</div>
  `,{okHow:te==="home"?nr:ir,helpBook:Pu},"okHow")}function p1(i,t){return'<div class="medals">'+i.medals.map((e,n)=>`<span class="${t>=e?"achieved":""}">${ye("cup")}<strong>${ti(e)}</strong>${t>=e?ye("check"):""}</span>`).join("")+"</div>"}function Qd(){let i=Le[ae],t=i.pipe||i.megaPark,e=Le.map((n,s)=>`<button class="choice ${s===ae?"selected":""}" id="course${s}" aria-pressed="${s===ae}">
   <img src="${Sl(n.id+".webp")}" alt="">
   <span>${n.name}<small>${n.level} &nbsp; \xB7 &nbsp; ${u1(n)}</small></span>
   ${s===ae?ye("check"):""}</button>`).join("");ys("trails","Choose a trail",`<div class="courses">${e}</div>
    <h3>${tr(Tt.difficulty)} \xB7 Medal targets</h3>${p1(i,Au().best[ae])}
    <div class="trailActions">${Ze("goTrail","Drop in","primary","play")}${t?Ze("goEndless","Endless","light","infinity"):""}</div>`,{goTrail:()=>wl(!1),goEndless:t&&Du},Ke?"goEndless":"goTrail"),Le.forEach((n,s)=>ut("course"+s).onclick=()=>{Wn(s-ae),Qd()})}function m1(){let i=(e,n)=>`<label class="setting">${e}<input type="checkbox" id="opt-${n}" ${Tt[n]?"checked":""}></label>`,t=(e,n)=>`<label class="setting">${e}<input id="opt-${n}" type="range" min="0" max="100" value="${Math.round(Tt[n]*100)}"></label>`;ys("options","Settings",`
    <button class="setting" id="changeDifficulty">Difficulty<span>${tr(Tt.difficulty)} ${ye("next")}</span></button>
    ${Qt?'<button class="setting" id="tiltOption">Tilt steering<span>'+(Qt.active?"On":Qt.state==="auto"?"Auto":"Off")+" "+ye("next")+"</span></button>":""}
    ${i("Sound","sound")}
    ${t("Music","music")}
    ${t("Riding sounds","effects")}
    ${i("Control hints","hints")}
    ${i("Reduce motion","lowMotion")}
    <label class="setting">Graphics<select id="quality">${["Auto","Low","High"].map(e=>"<option "+(Tt.quality===e?"selected":"")+">"+e+"</option>").join("")}</select></label>
    ${Ze("saveOptions","Done")}
  `,{saveOptions:Yn,changeDifficulty:f1,tiltOption:Qt&&g1},"saveOptions");for(let e of["sound","music","effects","hints","lowMotion"]){let n=ut("opt-"+e);n.oninput=()=>{let s=n.type==="range";Tt[e]=s?n.valueAsNumber/100:n.checked,s&&Tt[e]>0&&(Tt.sound=ut("opt-sound").checked=!0),Re.volume(),Zd(),Kn()},e==="effects"&&(n.onchange=()=>Re.play("ui"))}ut("quality").onchange=()=>{Tt.quality=ut("quality").value,Kn(),di?.resize()}}function g1(){yl=!1,$d=te==="playing",$d&&b1(),ys("tilt","Tilt steering",`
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
      ${Object.keys(Wo).map(e=>'<button data-range="'+e+'">'+e+"</button>").join("")}
    </div>
    <div class="tiltActions">${Ze("tiltOff","Use arrows","dark")}${Ze("rideTilt","Drop in")}</div>
  `,{centerTilt:()=>Qt.recenter(),tiltOff:()=>{Tt.tilt=!1,Kn(),Qt.stop(),Yn()},rideTilt:()=>{Qt.active?te==="paused"?ir():nr():Qt.enable()}});let i=ut("tiltResponse").querySelectorAll("button"),t=()=>i.forEach(e=>e.setAttribute("aria-pressed",Wo[e.dataset.range]===Qt.range));for(let e of i)e.onclick=()=>{Tt.sensitivity=e.dataset.range,Qt.range=Wo[Tt.sensitivity],Kn(),t(),tp(Qt.target)};t(),Qt.active||Qt.state==="waiting"?(ep(Qt.state),Qt.listen()):Qt.enable()}function tp(i){if(je!=="tilt")return;let t=ut("tiltDial");t.setAttribute("aria-valuenow",Math.round(i*100)),t.style.setProperty("--lean",i.toFixed(3)),t.dataset.side=i<0?"left":i>0?"right":""}function x1(){!Qs.size&&Qt?.active&&!hn.tilt&&ep("on")}function ep(i){let t=Qt.active,e=hn.tilt,n=i==="auto";if(t&&!e&&Qs.size)return;if(t&&Tt.tilt===!1&&(Tt.tilt=!0,Kn()),ut("tilt").classList.toggle("enabled",t),ut("tilt").setAttribute("aria-label",t?"Tilt steering on":n?"Automatic tilt steering on drop-in":"Tilt steering"),ut("tilt").querySelector("span").textContent=t?"Tilt on":n?"Auto tilt":"Tilt",ut("hud").classList.toggle("tilting",t),gl.hidden=!t,e!==t&&(hn.tilt=t,ut("landing").dataset.cue="",delete ut("landing").dataset.balance,delete ut("hud").dataset.counter),je!=="tilt"){t&&te==="home"&&(Qt.suspend(),Qt.center=null),i==="silent"&&e&&te==="playing"&&(Zn(!0),bl("Motion unavailable \xB7 Use arrows"));return}let s=i==="asking"||i==="waiting";ut("tiltHelp").textContent={asking:"Allow motion access to steer. Readings stay on your phone.",waiting:"Hold your phone still in your riding position.",on:"Lower either edge to carve. Try Spin and Backflip together for a cork.",denied:"Motion access is off. Allow motion for this site in your browser, then try again.",silent:"No motion readings. Check motion access on your phone or use the arrows.",unavailable:"Tilt needs a phone with motion sensors and a secure page. You can still ride with arrows."}[i]||"",ut("tiltLive").hidden=ut("tiltResponse").hidden=!t,ut("rideTilt").hidden=s||i==="unavailable",ut("rideTilt").textContent=t?te==="paused"?"Resume":"Drop in":"Try again",tp(0)}function ip(){y1(te==="results"?ei.best||ei.longest:ei.playable(_t))}function y1(i){let t=te==="results";if(!i){bl("Land a trick to watch the replay");return}let e=te;e==="playing"&&(cancelAnimationFrame(Xn),Zn(),Re.run(!1)),ta(),Rn("replay"),qn=new ru(di,i,t,()=>{qn.close(),qn=null,Rn(t?"results":"paused"),di.render(_t,0),e==="playing"?ir():t?Iu():np()},(n,s)=>Re.play("tumble",{...n,rate:s}))}function v1(i){let t=Tt.secretRoutes|0|i.discovered;return Kr.filter((e,n)=>t&1<<n)}function np(){let i=_t.endless,t=_t.pipe?.ending&&_t.course.tail?_t.course.tail.city.region:_t.course.region;ys("pause","Paused",`
  <p class="runInfo"><button class="pauseLevel" id="pauseLevel" title="Change difficulty">${tr(_t.difficulty)}${ye("next")}</button>${ye(_t.course.icon)} ${(i?"Endless ":"")+_t.course.name} <b>\xB7</b> ${ti(_t.score)} pts</p>
  ${_t.flow?`<p class="parkLog">${t.name} \xB7 ${v1(_t.flow).length}/${Kr.length} secret routes \xB7 ${_t.flow.streak}/${8} wins</p>`:""}
  <div class="menuButtons">
   ${Ze("resume","Resume","primary","play")}
   <div>${Ze("rewindPaused","Rewind 5s","dark","rewind")}${ei.last?Ze("seeLast",ei.last.fall?"View wipeout":"Replay trick","dark","film"):""}</div>
   <div>${Ze("restart","Restart","dark","restart")}${Ze("pauseBook","Trick book","dark","book")}</div>
   <div>${Ze("pauseHelp","Controls","dark","keyboard")}${Ze("pauseSettings","Settings","dark","gear")}</div>
  </div>
  <button class="textBtn" id="quit">${i?"End ride & save score":"Back to main menu"}</button>`,{resume:ir,pauseLevel:f1,rewindPaused:sp,seeLast:ei.last&&ip,restart:Qo,pauseHelp:jd,pauseBook:Pu,pauseSettings:m1,quit:i?kS:Cu},"resume")}function _1(){let i=_t.endless,t=Au();Eu=_t.score>(i?t[Tu(ae)]:t.best[ae]),Eu&&(i?t[Tu(ae)]=_t.score:t.best[ae]=_t.score),_t.flow&&(t.megaCombo=Math.max(t.megaCombo,_t.flow.best),Tt.secretRoutes=Tt.secretRoutes|0|_t.flow.discovered),Tt.plays++,Kn()}function kS(){_t.settleBank("finish"),_t.fall&&ei.last?.fall&&ei.rememberFall(ei.playable(_t)),xs=null,_t.score=Math.round(_t.score),_1(),Rn("results"),Re.run(!1,!0),Re.play("finish"),Iu()}function Iu(){let i=_t.course,t=_t.stats,e=_t.pipe,{endless:n,flow:s}=_t,r=Au(),o=n?r[Tu(ae)]:r.best[ae],a=ei.best,l=ei.longest?.frames.at(-1).fall,c=l?`<button id="seeFall">${ye("film")} Replay ${ti(l.distance)} m tumble</button>`:"",u=ha(a?.parts||t.bestList).join(" + "),h=n?"Endless ride":["Run complete","Bronze run","Silver run","Gold run"][xp(i,_t.score)],f=Math.round(_t.time*10),d=Math.floor(f/600),x=(f%600/10).toFixed(1).padStart(4,"0"),g=s?[[ti(s.best),"Best combo"],[ti(t.tricks),"Tricks"],[ti(s.walls),"Walls"],[ti(s.hops),"Rail hops"]]:e?[[e.highest.toFixed(1)+" m","Peak air"],[e.bestWalls,"Walls linked"],[e.bestMoves,"Combo moves"],e.multi?[e.transfers,"Transfers"]:[e.perfect,"Perfect pops"]]:[[t.tricks,"Tricks"],[t.combo,"In one jump"],[t.airTime.toFixed(1)+"s","Air time"],[t.best+"\xD7","Best chain"]],m=i.megaPark?Ze("otherTrail",s?"Classic park":"Ride endless","dark",s?"loop":"infinity"):e?Ze("otherTrail",e.endless?Le[ae].walls+" walls":"Ride endless","dark",e.endless?i.icon:"infinity"):Ze("otherTrail","Next trail","dark","next"),p=!s&&e?.multi?[`${e.visited.size} / ${e.centers.length} pipes visited`,t.rails&&`${t.rails} grind${t.rails===1?"":"s"} (${ti(e.railDistance)} m)`,e.hops&&`${e.longestLine} rails in one jump`,e.railPops&&`${e.railPops} gold pop${e.railPops===1?"":"s"}`,(e.doubles||!t.rails)&&`${e.doubles} double transfer${e.doubles===1?"":"s"}`].filter(Boolean).join(" &nbsp; \xB7 &nbsp; "):"",y=_t.parkStats,_=(M,S)=>ti(M)+" "+S+(M===1?"":"s"),v=s?[_(y.loops+y.spirals+s.secrets,"stunt"),...s.shortcuts?[_(s.shortcuts,"high line")]:[],_(y.gaps,"gap"),_(s.rails,"crossing rail"),_(s.transfers,"transfer")].join(" &nbsp; \xB7 &nbsp; "):y?`${y.loops+y.spirals} / 6 stunts &nbsp; \xB7 &nbsp; ${y.gold} gold exits &nbsp; \xB7 &nbsp; ${y.gaps} / 4 gaps &nbsp; \xB7 &nbsp; ${y.perfect} perfect`:"",b=_t.bank,w=s&&v1(s),E=b.total+(s?.jackpots||0)*64e4,P=s&&r.megaCombo?"Combo record &nbsp; "+_(r.megaCombo,"move")+" &nbsp; \xB7 &nbsp; ":!s&&e?.bestPoints?"Best combo &nbsp; "+ti(e.bestPoints)+" &nbsp; \xB7 &nbsp; ":"";ys("results",h,`
    <p class="runInfo">${ye(i.icon)} ${i.name} <b>\xB7</b> ${s?(s.distance/1e3).toFixed(2)+" km <b>\xB7</b> ":e?e.hits+(e.hits===1?" wall":" walls")+" <b>\xB7</b> ":""}${d}:${x}</p>
    <div class="bigScore">${ti(_t.score)}</div>
    <span class="newBest">${tr(_t.difficulty)} &nbsp; \xB7 &nbsp; ${Eu?"New personal best!":"Best  "+ti(o)}</span>
    ${n?"":p1(i,_t.score)}
    <div class="stats">${g.map(([M,S])=>`<span><b>${M}</b>${S}</span>`).join("")}</div>
    <p class="landingStats">${_t.difficulty!=="chill"?_(t.perfectLandings,"perfect landing")+" &nbsp; \xB7 &nbsp; ":""}${t.saves?_(t.saves,"save")+" &nbsp; \xB7 &nbsp; ":""}${_(t.crashes,"wipeout")}${c}</p>
    ${p||v?`<p class="cityStats">${p||v}</p>`:""}
    ${s?`<div class="parkLog"><b>Double or Nothing</b> \xB7 ${_(s.wins,"win")} \xB7 Best streak ${s.bestStreak} \xB7 Secured +${ti(s.cashed)}
      <br><b>${w.length}/${Kr.length} secret routes</b> \xB7 ${w.map(M=>M.name).join(" \xB7 ")||"Find the cyan diamonds"}</div>`:""}
    ${E?`<p class="bankStats">${s?"Total bonuses":"Banked bonus"} &nbsp; <strong>+${ti(E)}</strong>${s?.jackpots?" &nbsp; \xB7 &nbsp; "+_(s.jackpots,"jackpot"):b.count>1?" &nbsp; \xB7 &nbsp; Best bank "+ti(b.best):""}</p>`:""}
    ${t.bestMove?'<p class="bestMove">'+P+"Best move &nbsp; +"+ti(a?.pts||t.bestMove)+"<b>"+u+"</b></p>":""}
    <div class="menuButtons">${Ze("retry","Ride again","primary","restart")}
      <div>${ei.best?Ze("seeBest","Replay best","dark","film"):""}${m}</div>
    </div>
    <button id="homeResults" class="textBtn">Main menu</button>`,{retry:Qo,seeBest:ei.best&&ip,seeFall:l&&(()=>y1(ei.longest)),otherTrail:i.megaPark||e?n?()=>wl(!1):Du:()=>{Wn(1),nr()},homeResults:Cu},"retry")}function b1(){cancelAnimationFrame(Xn),Zn(),Rn("paused"),Re.run(!1)}function Xr(){te==="playing"&&(b1(),np())}function ir(){te==="paused"&&(ta(),Zn(),Rn("playing"),Re.run(!0),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),_l=performance.now(),Xn=requestAnimationFrame(Lu))}function sp(){if(te!=="playing"&&je!=="pause")return;if(!xs.steps){bl("At the start of the run");return}cancelAnimationFrame(Xn),ta(),Zn(!0),Rn("rewinding"),Re.run(!1),Re.play("rewind"),di.spray.reset(),di.trails.reset();let i=performance.now(),t=xs.steps,e=!1,n=()=>{e=!0};window.addEventListener("blur",n);function s(r){let o=Tt.lowMotion?1:Math.max(0,Math.min(1,(r-i)/435));if(o<1){let l=Math.round(t*o);ut("rewindTime").textContent="\u2212"+(l*oi).toFixed(1)+" s",di.scrub(xs.at(l).ride),Xn=requestAnimationFrame(s);return}window.removeEventListener("blur",n);let a=xs.restore(_t,ei);xl=0,hn.reset(),Rn("playing"),di.scrub(_t),hn.update(_t,Zi),Re.run(!0),Tt.lowMotion&&bl("Rewound "+a.toFixed(1)+" s"),_l=performance.now(),Xn=requestAnimationFrame(Lu),(document.hidden||e)&&Xr()}s(i)}function US(i,t){ei.event(i,t),Re.play(i,t),di.event(_t,i,t),hn.event(_t,i,t),i==="finish"&&(te="finishing",Qt?.active&&Qt.suspend(),_1(),Zn(),hn.update(_t,Zi),ut("pumpCue").hidden=!0,ut("toolbar").hidden=!0,ut("tip").hidden=!0,hn.popup("Finish!",Eu?"New personal best":_t.course.name,ti(_t.score)))}function Lu(i){if(te!=="playing"&&te!=="finishing")return;let t=Math.max(0,(i-_l)*.001),e=Math.min(.12,t);_l=i;let n=Zi;for(hn.tilt&&te==="playing"&&(n=Qt.sample(e,Zi,_t),Qt.axis!==Wd&&(Wd=Qt.axis,gl.style.setProperty("--lean",Wd))),xl+=e;xl>=oi;)_t.step(oi,n),ei.record(_t),_t.finished?xs=null:xs.record(_t,ei),xl-=oi;if(te==="playing"&&di.performance(t),di.render(_t,e),Re.update(_t),te==="playing")hn.update(_t,n);else if(_t.tail>=1.15){Rn("results"),Re.run(!1,!0),Iu();return}Xn=requestAnimationFrame(Lu)}function nr(){return wl(Ke)}function Qo(){return wl(!!_t?.endless)}function Du(){return wl(!0)}function c1(i){if(ae===i)return Du();Wn(i-ae),nr()}async function wl(i){if(te==="loading")return;cancelAnimationFrame(Xn),ta(),Zn(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Re.unlock(),Re.run(!1,!0),Re.play("go"),Rn("loading");let t=yl&&!Qt.active?Qt.enable():null;yl=!1,Ke=Tt.endlessMega=ae===er&&i,Tt.trail=ae,Kn();let e=Ll(ae,{lap:Ke?1:0});e.pipe&&i&&(e.walls=1/0),ut("mountain").style.setProperty("--sky",e.sky),ei=new su,_t=new Bo(e,US,Tt.difficulty),xs=new iu(_t,ei),hn.reset();try{if(!di){let s=document.fonts.load("italic 900 112px Race").catch(()=>{});await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0))),await Promise.race([s,new Promise(r=>setTimeout(r,180))]),di=new Mu(ut("world"),Tt,Sl)}let n=Yd;Yd=null,await di.prepare(e,n),di.render(_t,.18),t&&await t}catch(n){console.error("Unable to start the run",n),Cu(),ys("error","Lift stopped",`<p class="intro">The mountain couldn\u2019t load. Check your connection and make sure your browser has hardware acceleration enabled.</p>${Ze("tryAgain","Try again")}`,{tryAgain:Qo},"tryAgain");return}Rn("playing"),hn.update(_t,Zi),Re.run(!0,!0),xl=0,_l=performance.now(),Xn=requestAnimationFrame(Lu),document.hidden&&Xr()}function M1(){Tt.sound=!Tt.sound,Kn(),Re.volume(),Zd(),Re.play("ui"),ut("opt-sound")&&(ut("opt-sound").checked=Tt.sound)}async function S1(){if(document.fullscreenEnabled)try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{bl("Full screen is unavailable here.")}}document.addEventListener("fullscreenchange",()=>{let i=!!document.fullscreenElement;ut("fullscreen").innerHTML=ye(i?"reduce":"full");let t=i?"Exit full screen":"Full screen";ut("fullscreen").title=t+" (F)",ut("fullscreen").setAttribute("aria-label",t)});function Ml(i){Zi[i]=[...jo].some(t=>$n[t]===i)||[...Qs.values()].includes(i),document.querySelector('[data-hold="'+i+'"]')?.classList.toggle("down",Zi[i])}function NS(i,t){let e=$n[i];e&&(jo.add(i),Ml(e),t.repeat||_t.press(e,Zi))}document.addEventListener("pointerdown",()=>Re.unlock(),{capture:!0});document.addEventListener("keydown",i=>{if(ut("app").inert||i.metaKey||i.ctrlKey||i.altKey||i.isComposing)return;let t=i.code;i.repeat||Re.unlock();let e=t==="Enter"||t==="NumpadEnter";if(t==="KeyM"){i.repeat||M1();return}if(t==="KeyF"&&!cn.open){i.repeat||S1();return}if(qn){qn.key(i);return}if(t==="KeyQ"&&(te==="playing"||je==="pause")){i.preventDefault(),i.repeat||sp();return}if(t==="KeyY"&&(te==="playing"||je==="pause"||je==="results")){i.preventDefault(),i.repeat||ip();return}if(t==="KeyT"&&(je==="book"||je==="pause"||je==="help"||!cn.open&&["home","playing"].includes(te))){i.preventDefault(),i.repeat||(je==="book"?te==="paused"?ir():Yn():Pu());return}if(cn.open){if(vl&&vl.key(t)){i.preventDefault();return}if(t==="Escape"){i.preventDefault(),i.repeat||Yn();return}if(i.repeat&&(e||t==="Space")){i.preventDefault();return}!i.repeat&&je==="trails"&&["ArrowLeft","ArrowRight"].includes(t)?(i.preventDefault(),Wn(t==="ArrowLeft"?-1:1),Qd()):!i.repeat&&je==="pause"&&t==="KeyP"?ir():!i.repeat&&["pause","results"].includes(je)&&t==="KeyR"&&Qo();return}if(te==="home"){if(i.repeat)return;if(e||t==="Space"){if(i.target instanceof HTMLButtonElement&&i.target.matches(":focus-visible"))return;i.preventDefault(),nr()}else t==="ArrowLeft"||t==="ArrowRight"?(i.preventDefault(),Wn(t==="ArrowLeft"?-1:1),document.activeElement.blur()):t==="KeyH"?jd():/^(Digit|Numpad)[1-3]$/.test(t)&&(i.preventDefault(),Jd(Qn[Number(t.at(-1))-1]),Re.play("ui"),document.activeElement.blur())}else if(te==="rewinding"&&$n[t])i.preventDefault(),jo.add(t),Ml($n[t]);else if(te==="playing"){if(t==="Escape"||t==="KeyP"){i.preventDefault(),i.repeat||Xr();return}if(t==="KeyE"){i.preventDefault(),i.repeat||_t.press("bank");return}if(t==="KeyR"){i.repeat||Qo();return}$n[t]&&(i.preventDefault(),i.repeat||NS(t,i))}});document.addEventListener("keyup",i=>{jo.delete(i.code),$n[i.code]&&Ml($n[i.code])});ut("stomp").onpointerdown=i=>{te==="playing"&&(i.preventDefault(),_t.press("down",Zi))};function qd(i,t){let e=Qs.get(i);e!==t&&(t?Qs.set(i,t):Qs.delete(i),e&&Ml(e),t?(Ml(t),_t.press(t,Zi)):x1())}for(let i of document.querySelectorAll("[data-hold]")){i.addEventListener("pointerdown",e=>{te==="playing"&&(e.preventDefault(),i.setPointerCapture(e.pointerId),qd(e.pointerId,i.dataset.hold))}),i.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"||!Qs.has(e.pointerId))return;let n=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-hold]");if(n?.parentElement!==i.parentElement)return;let s=n.dataset.hold;s!=="jump"&&s!=="grind"&&qd(e.pointerId,s)});let t=e=>qd(e.pointerId);i.addEventListener("pointerup",t),i.addEventListener("pointercancel",t),i.addEventListener("lostpointercapture",t),i.oncontextmenu=e=>e.preventDefault()}for(let[i,t]of Object.entries({bank:()=>{te==="playing"&&_t.press("bank")},rewind:sp,play:nr,quickMega:()=>{Wn(er-ae),nr()},quickEndless:()=>{Wn(er-ae),Du()},quickPipe:()=>c1(h1),quickCity:()=>c1(Jo),help:jd,guide:Pu,previous:()=>Wn(-1),next:()=>Wn(1),trailInfo:Qd,settings:m1,fullscreen:S1,sound:M1,close:Yn,pause:Xr}))ut(i).onclick=t;document.addEventListener("click",i=>{i.target.closest("button:not(#play,#sound,#previous,#next)")&&Re.play("ui"),i.detail&&i.target.closest("button:focus")&&i.target.closest("button").blur()});cn.addEventListener("cancel",i=>{i.preventDefault(),Yn()});cn.addEventListener("click",i=>{i.target===cn&&!["pause","results"].includes(je)&&Yn()});window.addEventListener("blur",()=>{Zn(),qn?.pause(),te==="playing"&&Xr()});document.addEventListener("visibilitychange",()=>{document.hidden?(Zn(),qn?.pause(),Xr(),Qt?.listening&&Qt.suspend()):(je==="tilt"||te==="home"&&yl&&!Qt.active)&&Qt.listen()});window.addEventListener("resize",()=>{di?.resize(),qn&&qn.seek(qn.time),di&&_t&&(te==="paused"||te==="results")&&di.render(_t,0)});ut("startup").dispatchEvent(new Event("ready"));yl&&Qt.enable({prompt:!1});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
