// A short original track, plus speed-sensitive wind, board and edge sounds.
// All nodes are created after a gesture. Gameplay also works without audio.
export class Sound {
  constructor(settings, url) {
    this.settings=settings;
    this.url=url;
    this.playing=false;
    this.windLevel=0;
    this.surfLevel=0;
    this.grindLevel=0;
  }
  async unlock() {
    const Context=window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    if (this.ctx) {
      if (this.ctx.state==='suspended') this.ctx.resume().catch(()=>{});
      return;
    }
    try {
      const c=this.ctx=new Context();
      this.master=c.createGain();this.master.connect(c.destination);
      this.music=c.createGain();this.music.connect(this.master);
      this.fx=c.createGain();this.fx.connect(this.master);
      this.music.gain.value=0;
      this.noise=c.createBuffer(1,2*c.sampleRate,c.sampleRate);
      const samples=this.noise.getChannelData(0);
      for(let j=0;j<samples.length;j++) samples[j]=Math.random()*2-1;
      this.wind=this.loop('lowpass',490,.2);
      this.surf=this.loop('bandpass',2600,.65);
      this.grind=this.loop('bandpass',5100,5.1);
      this.volume();
      if (c.state==='suspended') await c.resume();
    } catch { this.ctx=null; }
  }
  loop(type,freq,q) {
    const c=this.ctx;
    const source=c.createBufferSource();source.buffer=this.noise;source.loop=true;
    const filter=c.createBiquadFilter();filter.type=type;filter.frequency.value=freq;filter.Q.value=q;
    const level=c.createGain();level.gain.value=0;
    source.connect(filter).connect(level).connect(this.fx);
    source.start(0,Math.random());
    return {source,filter,level};
  }
  async load() {
    if (this.loading || !this.ctx) return;
    this.loading=true;
    try {
      const data=await (await fetch(this.url)).arrayBuffer();
      this.buffer=await this.ctx.decodeAudioData(data);
      this.musicStart();
    } catch { this.loading=false; }
  }
  musicStart() {
    if (!this.ctx || !this.buffer || !this.playing || this.track) return;
    const src=this.ctx.createBufferSource();
    src.buffer=this.buffer; src.loop=true;
    src.loopEnd=Math.min(72,this.buffer.duration);
    src.connect(this.music);
    this.track=src;
    this.offset=this.offset||0;
    src.start(0,this.offset%src.loopEnd);
    this.began=this.ctx.currentTime-this.offset;
    this.volume();
  }
  run(playing,reset=false) {
    this.playing=playing;
    if(!this.ctx)return;
    if(!playing || reset){
      if(this.track){
        this.offset=this.ctx.currentTime-this.began;
        this.track.stop(this.ctx.currentTime+.04);
        this.track=null;
      }
      if(reset)this.offset=0;
      this.activity(0,0,0);
    }
    if (playing) { this.load(); this.musicStart(); }
    this.volume();
  }
  volume() {
    if(!this.ctx)return;
    const t=this.ctx.currentTime;
    const s=this.settings;
    this.master.gain.setTargetAtTime(s.sound?.86:0,t,.012);
    this.fx.gain.setTargetAtTime(s.effects,t,.013);
    this.music.gain.setTargetAtTime(this.playing?s.music*.86:0,t,.023);
  }
  beep(hz,to,duration,g=.1,delay=0,type='sine') {
    if (!this.ctx || !this.settings.sound) return;
    const c=this.ctx,t=c.currentTime+delay;
    const osc=c.createOscillator(),level=c.createGain();
    osc.type=type;
    osc.frequency.setValueAtTime(hz,t);osc.frequency.exponentialRampToValueAtTime(to,t+duration);
    level.gain.setValueAtTime(.0001,t);level.gain.exponentialRampToValueAtTime(g,t+.007);
    level.gain.exponentialRampToValueAtTime(.0001,t+duration);
    osc.connect(level).connect(this.fx);osc.start(t);osc.stop(t+duration+.02);
  }
  swish(hz,to,duration,g=.22,delay=0) {
    if(!this.ctx || !this.settings.sound)return;
    const c=this.ctx,t=c.currentTime+delay;
    const src=c.createBufferSource();src.buffer=this.noise;
    src.loop=duration>1;
    const filt=c.createBiquadFilter(),level=c.createGain();
    filt.type='bandpass';filt.Q.value=1.3;
    filt.frequency.setValueAtTime(hz,t);filt.frequency.exponentialRampToValueAtTime(to,t+duration);
    level.gain.setValueAtTime(0,t);level.gain.linearRampToValueAtTime(g,t+.02);
    level.gain.exponentialRampToValueAtTime(.0001,t+duration);
    src.connect(filt).connect(level).connect(this.fx);
    src.start(t, Math.random());src.stop(t+duration+.04);
  }
  play(name,info) {
    if(info?.detached && (name==='crash'||name==='tumble')){
      const stretch=1/Math.sqrt(info.rate||1);
      this.beep(1430/stretch,208,.076*stretch,.18,.032,'triangle');
      this.swish(6100/stretch,820,.147*stretch,.41,.055);
      this.beep(971/stretch,165,.092*stretch,.13,.086,'triangle');
    }
    switch(name) {
      case 'ui': this.beep(590,850,.09,.096,0,'triangle');break;
      case 'rewind': this.swish(6200,190,.4,.27);this.beep(1300,130,.35,.08,0,'triangle');break;
      case 'dareWin': this.beep(630,info.jackpot?2650:1570,.3,.062,.08);break;
      case 'dareMiss': if(info.pts)this.beep(318,139,.27,.055,.06,'triangle');break;
      case 'shortcut': this.swish(420,2900,.32,.26);break;
      case 'secretMove': this.beep(510,1720,.25,.11);this.swish(1210,3500,.33,.13);break;
      case 'banked': this.beep(530,1740,.22,.083);this.beep(950,2020,.24,.063,.081);break;
      case 'bankLost': this.beep(280,92,.27,.077,0,'triangle');break;
      case 'landNow': this.beep(570,920,.11,.072,0,'triangle');break;
      case 'perfectCatch': this.beep(1400,2050,.22,.072,.04);break;
      case 'stunt':
        this.swish(170,4100,.56,.31);
        if(info.secret==='slide')this.swish(62,380,2.6,.38,.4);
        if(info.runIn?.jump.id==='falls'){
          this.swish(2400,120,2.4,.46,1.99);
          this.beep(1720,150,.34,.097,2.16,'triangle');
        }
        if(info.runIn?.jump.id==='timber')this.swish(380,65,.55,.28);
        break;
      case 'gap':
        if(info.jump?.id==='express'){
          this.swish(110,970,1.92,.37,.98);
          this.beep(324,245,.85,.057,1.21,'sawtooth');
          this.beep(391,285,.85,.035,1.21,'sawtooth');
        }
        if(info.jump?.id==='cyclone')this.swish(240,2400,2.6,.42,1.44);
        if(info.jump?.id==='lava')this.swish(150,71,3.6,.51);
        break;
      case 'signature':
        this.beep(520,2240,.31,.081,.014,'triangle');
        if(info==='Pixel smash')this.swish(5800,240,.51,.52);
        if(info==='Eruption'){
          this.swish(420,85,1.42,.6);
          this.beep(109,33,.94,.29);
        }
        break;
      case 'gust': this.swish(113,3200,.85,.38);break;
      case 'clipGate':
        this.swish(2240,234,.37,.41);
        this.beep(249,81,.21,.21,0,'triangle');break;
      case 'stuntCharge': this.beep(340,info.sweet?1480:740,.23,.078);break;
      case 'go': this.swish(250,4900,.42,.29);this.beep(127,560,.32,.13,0,'triangle');break;
      case 'pump': this.swish(170,1400,.38,.23);this.beep(112,250,.24,.086,0,'triangle');break;
      case 'transfer':
        this.swish(320,info.steps===2?6100:3100,.68,.22);
        this.beep(165,info.steps===2?1430:880,.39,.072,.06,'triangle');break;
      case 'pipePop':
        this.swish(530,3700,.25,.23);
        this.beep(320,info.perfect?1300:650,.22,.085,0,'triangle');
        if(info.perfect)this.beep(580,1750,.27,.06,.049);break;
      case 'jump': this.swish(800,6700,.45,.28);this.beep(149,76,.139,.093);break;
      case 'linked':
        this.swish(175,2350,.63,.26,.12);
        this.beep(276,938,.29,.071,.16,'triangle');
        this.beep(375,1550,.4,.053,.25,'triangle');break;
      case 'alley': this.swish(400,3500,.45,.18);break;
      case 'trick': this.swish(400,1850,.5,.12); break;
      case 'special':
        this.swish(190,3800,info.duration*.8,.19);
        this.beep(355,1255,.27,.042,0,'triangle');break;
      case 'specialDone':
        this.swish(2100,710,.2,.13);this.beep(1345,870,.147,.067);break;
      case 'airBoost':
        this.swish(818,6110,.52,.33);
        this.beep(134,890,.31,.13,0,'triangle');this.beep(369,960,.43,.064,.048);break;
      case 'railAim': this.swish(260,2900,.41,.21);this.beep(320,980,.18,.07,0,'triangle');break;
      case 'railCharge': this.swish(500,6300,.55,.24);this.beep(190,1200,.43,.064);break;
      case 'railPop':
        this.beep(1890,440,.13,.093);this.swish(320,info.sweet?7100:4000,.48,.34);
        if(info.hop)this.swish(290,4650,.51,.22,.1);
        if(info.sweet)this.beep(170,1330,.29,.078,.039,'triangle');break;
      case 'rail': this.beep(1870,890,.23,.1);this.swish(6410,3025,.18,.18);break;
      case 'land': {
        const weight=info.impact;
        this.swish(1700+1200*weight,180,.21+.27*weight,.16+.28*weight);
        this.beep(142,66-24*weight,.11+.14*weight,.045+.22*weight);
        if(info.perfect)this.beep(1400,2050,.22,.072,.04);
        break;
      }
      case 'skid': this.swish(5700,1120,.49,.27);break;
      case 'save': this.swish(950,3700,.2,.16);this.beep(590,1540,.19,.066);break;
      case 'score': this.beep(720,1100,.22,.04,.024);this.beep(980,1400,.23,.04,.09);break;
      case 'bolt': {
        const freq=710+info.seq*132;
        this.beep(freq,freq*1.24,.17,.098);this.beep(freq*1.5,freq*1.63,.26,.055,.031);
        break;
      }
      case 'hoop': this.beep(661,1490,.37,.11);this.swish(1200,5200,.51,.21);break;
      case 'rush': case 'boost':
        this.swish(185,1070,.74,.48);
        this.beep(92,439,.56,.135,0,'triangle'); this.beep(868,1710,.42,.038,.1);break;
      case 'crash':
        this.swish(2750,91,.52+.38*info.severity,.37+.21*info.severity);
        this.swish(2940,164,.63,.21,.15);
        this.beep(info.rail?520:231,42,.29,.16+.1*info.severity,0,'triangle');break;
      case 'tumble': {
        const p=info.power,stretch=1/Math.sqrt(info.rate||1);
        this.swish((info.board?3100:1780)/stretch,120,(.18+.29*p)*stretch,.13+.32*p);
        this.beep((info.rail?520:info.board?184:117)/stretch,41,(.084+.143*p)*stretch,.07+.15*p,0,'triangle');
        break;
      }
      case 'finish':
        this.swish(400,3100,.78,.29); this.beep(598,1350,.27,.1);
        this.beep(970,1810,.47,.07,.12);this.beep(1302,1783,.6,.058,.21);break;
    }
  }
  activity(wind,surf,rail) {
    if (!this.ctx) return;
    const t=this.ctx.currentTime;
    this.wind.level.gain.setTargetAtTime(wind*.195,t,.12);
    this.wind.filter.frequency.setTargetAtTime(370+464*wind,t,.094);
    this.surf.level.gain.setTargetAtTime(surf*.071,t,.04);
    this.surf.filter.frequency.setTargetAtTime(1800+1100*surf,t,.04);
    this.grind.level.gain.setTargetAtTime(rail*.13,t,.015);
    this.grind.filter.frequency.setTargetAtTime(3590+Math.random()*1307,t,.025);
  }
  update(r) {
    if(!this.playing || !this.ctx)return;
    const v=Math.min(1.58,r.velocity/(r.pipe?106:80));
    const airborne=r.air || r.grind?.loft || (r.fall && r.fall.centroid.y+r.fall.clearance>.55);
    const texture=r.balance?.4+1.45*Math.abs(r.balance.angle):r.pipe?Math.abs(r.turn)+r.brake:.78*Math.abs(r.edge)+1.23*r.skid;
    const grind=r.rail && !r.grind.snow;
    this.activity(v*(airborne?1.12:.82),airborne||grind?0:v*(.38+texture),grind&&!airborne?1:0);
    this.music.gain.setTargetAtTime(this.settings.music*(r.air?.67:.86),this.ctx.currentTime,.14);
  }
}
