// Only gravity across the *display* matters. Sensor coordinates stay fixed
// to the device's natural orientation even when the browser turns sideways.
// Project the unit gravity vector onto the right edge. Positive = right down.
const rad=Math.PI/180;
const clip=x=>Math.max(-1,Math.min(1,x));
function rightEdge(x,y,angle) {
  const sine=angle===90?y:angle===270?-y:angle===180?-x:x;
  return Math.asin(clip(sine))/rad;
}
export function roll({beta,gamma},angle) {
  if(!Number.isFinite(beta))return null;
  if(angle===90 || angle===270)return rightEdge(0,Math.sin(beta*rad),angle);
  if(!Number.isFinite(gamma))return null;
  return rightEdge(Math.cos(beta*rad)*Math.sin(gamma*rad),Math.sin(beta*rad),angle);
}

// A few phones have an accelerometer but no orientation data. Reject
// free fall and jolts. A stationary accelerometer normally points up.
export function gravityRoll(g,angle,sign=1) {
  if(!g || ![g.x,g.y,g.z].every(Number.isFinite))return null;
  const length=Math.hypot(g.x,g.y,g.z);
  if(length<6 || length>14)return null;
  return rightEdge(-sign*g.x/length,sign*g.y/length,angle);
}

export const ranges={relaxed:28,normal:20,quick:14};
export function pressure(degrees,range) {
  const dead=2+range*.06;
  const t=Math.min(1,Math.max(0,(Math.abs(degrees)-dead)/(range-dead)));
  return t?Math.sign(degrees)*t*(.68+.32*t):0;
}

export class Tilt {
  constructor(change,preview,sensitivity,host=window) {
    this.host=host;
    this.change=change;
    this.preview=preview;
    this.range=Number(ranges[sensitivity])||ranges.normal;
    this.state='off';
    this.session=0;
    this.center=null;
    this.keys={};
    this.reset();
    this.orient=e=>this.read(roll(e,this.angle()),'deviceorientation');
    this.motion=e=>{
      const g=e.accelerationIncludingGravity;
      if(!this.polarity && gravityRoll(g,0)!==null) {
        // Older iOS accelerometers report gravity with the opposite sign.
        const angle=this.angle();
        const up=angle===90?g.x:angle===270?-g.x:angle===180?-g.y:g.y;
        this.polarity=Math.sign(Math.abs(g.z)>5?g.z:up);
      }
      this.read(gravityRoll(g,this.angle(),this.polarity||1),'devicemotion');
    };
    this.rotate=()=>{
      this.reset();
      this.center=null;
      this.rotation=this.angle();
      this.preview(0);
      // Ignore the diagonal readings while the phone is turning.
      clearTimeout(this.turnTimer);
      this.timeout??=setTimeout(()=>this.stop('silent'),3000);
      this.turnTimer=setTimeout(()=>{
        this.turnTimer=null;
        if(this.value!==null)this.read(this.value,this.source);
      },300);
    };
  }
  angle() {
    const a=this.host.screen.orientation?.angle??this.host.orientation;
    return a==null?(this.host.innerWidth>this.host.innerHeight?90:0):(a+360)%360;
  }
  get active() {return this.state==='on'}
  setState(state) {
    this.state=state;
    this.change(state);
  }
  reset() {
    this.value=null;
    this.filtered=this.axis=this.side=0;
  }
  async enable({prompt=true}={}) {
    const w=this.host;
    if(!w.isSecureContext || !(w.DeviceOrientationEvent||w.DeviceMotionEvent)){this.stop('unavailable');return}
    if(this.active || this.state==='waiting'){this.listen();return}
    if(this.state==='asking')return;
    const session=++this.session;
    // A passive home-screen check must never consume a permission prompt.
    // iOS requires requestPermission itself to run in the initiating tap.
    const sensor=w.DeviceOrientationEvent?.requestPermission?w.DeviceOrientationEvent:w.DeviceMotionEvent;
    if(typeof sensor?.requestPermission==='function'){
      if(!prompt){this.setState('auto');return}
      this.setState('asking');
      let granted;
      try{granted=await sensor.requestPermission()}catch{/* denied or blocked */}
      if(this.session!==session)return;
      if(granted!=='granted'){this.stop('denied');return}
    }
    this.setState('waiting');
    this.listen();
  }
  listen({dropIn=false}={}) {
    // A slow first render can outlast the sensor timeout. Give an already
    // authorized stream a full window once the course is actually playable.
    if(dropIn && this.state==='silent')this.setState('waiting');
    if(this.host.document?.hidden || !(this.active || this.state==='waiting'))return;
    if(!this.listening || (dropIn && this.timeout)){
      clearTimeout(this.timeout);
      this.timeout=setTimeout(()=>this.stop('silent'),3000);
    }
    if(this.listening)return;
    const w=this.host;
    this.listening=true;
    if(this.rotation!==this.angle())this.center=null;
    this.rotation=this.angle();
    w.screen.orientation?.addEventListener?.('change',this.rotate);
    w.addEventListener('orientationchange',this.rotate);
    if(w.DeviceOrientationEvent)w.addEventListener('deviceorientation',this.orient);
    // Prefer orientation, but don't spend the first second of every run
    // waiting for it on phones that already needed the accelerometer.
    if(w.DeviceMotionEvent){
      const listenMotion=()=>w.addEventListener('devicemotion',this.motion);
      if(!w.DeviceOrientationEvent || this.source==='devicemotion')listenMotion();
      else this.fallback=setTimeout(listenMotion,1100);
    }
  }
  suspend() {
    const w=this.host;
    clearTimeout(this.timeout);
    clearTimeout(this.fallback);
    clearTimeout(this.turnTimer);
    this.timeout=this.turnTimer=null;
    this.listening=false;
    this.reset();
    w.removeEventListener('deviceorientation',this.orient);
    w.removeEventListener('devicemotion',this.motion);
    w.removeEventListener('orientationchange',this.rotate);
    w.screen.orientation?.removeEventListener?.('change',this.rotate);
  }
  stop(reason='off') {
    this.session++;
    this.suspend();
    this.center=this.polarity=this.source=null;
    this.setState(reason);
  }
  read(value,source) {
    if(!this.listening)return;
    if(value===null){
      this.reset();
      this.preview(0);
      this.timeout??=setTimeout(()=>this.stop('silent'),3000);
      return;
    }
    if(this.timeout){
      // Keep the first working stream. Mixing coordinate sources during
      // a single turn would add accelerometer noise to the board.
      if(source==='deviceorientation')this.host.removeEventListener('devicemotion',this.motion);
      else this.host.removeEventListener('deviceorientation',this.orient);
      this.source=source;
    }
    clearTimeout(this.timeout);
    clearTimeout(this.fallback);
    this.timeout=null;
    if(this.angle()!==this.rotation)this.rotate();
    this.value=value;
    if(this.turnTimer)return;
    // An intentional grip during setup can be off level. During a
    // rotation don't learn a passing angle as a permanent steering bias.
    if(this.center===null)this.center=Math.abs(value)<(this.active?5:25)?value:0;
    if(!this.active)this.setState('on');
    this.preview(this.target);
  }
  get target() {
    return this.center===null || this.value===null?0:pressure(this.value-this.center,this.range);
  }
  recenter() {
    if(this.value===null || this.turnTimer)return false;
    this.center=this.value;
    this.filtered=this.axis=this.side=0;
    this.preview(0);
    return true;
  }
  // Keep manual steering independent. Copy trick holds into a reusable
  // input frame so resetting the sensor can never release a thumb.
  sample(dt,buttons,ride) {
    const target=this.target;
    this.filtered+=(target-this.filtered)*(1-Math.exp(-dt*24));
    const value=this.filtered;
    // Quantize with hysteresis. A steady hand shouldn't continuously
    // invalidate the jump's trajectory forecast or tap twice on a lip.
    if(Math.abs(value-this.axis)>.04)this.axis=Math.round(value*16)/16;
    const previous=this.side;
    this.side=Math.abs(value)>.19?Math.sign(value):value*previous>.09?previous:0;
    if(buttons.left||buttons.right)return buttons;
    const k=Object.assign(this.keys,buttons);
    k.axis=this.axis;
    k.left=this.side<0;
    k.right=this.side>0;
    if(this.side && this.side!==previous)ride.press(k.left?'left':'right',k);
    return k;
  }
}
