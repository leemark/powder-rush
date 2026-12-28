import { FIXED } from './ride.js';

// At 120 Hz one tap always returns to the exact physics step five seconds
// earlier, even if the display drops frames. Three taps fit in the buffer.
export const SKIP=Math.round(5/FIXED);
const capacity=3*SKIP+1;
const instance=(source,fields)=>Object.assign(Object.create(Object.getPrototypeOf(source)),source,fields);
const setCopy=(live,previous)=>previous?.size===live.size?previous:new Set(live);

export function snapshot(r,prev) {
  const {air,grind,pipe}=r;
  // Course meshes, rail definitions and completed trick records never
  // change. Share those. Copy only the changing parts of the current line.
  return instance(r,{
    collected:setCopy(r.collected,prev?.course===r.course?prev.collected:null),
    flow:r.flow && {...r.flow},
    taps:{...r.taps},spent:{...r.spent},stats:{...r.stats},bank:{...r.bank},
    parkStats:r.parkStats && {...r.parkStats},
    ramp:r.ramp && {...r.ramp},
    balance:r.balance && {...r.balance},
    air:air && {...air,spin:{...air.spin},flip:{...air.flip},grabs:air.grabs.slice(),
      tricks:air.tricks.slice(),queue:air.queue.slice(),
      ...(air.approach && {approach:{...air.approach}})},
    grind:grind && {...grind,spin:{...grind.spin},moves:grind.moves.slice(),
      ...(grind.incoming && {incoming:{...grind.incoming,queue:grind.incoming.queue.slice()}})},
    pipe:pipe && instance(pipe,{visited:setCopy(pipe.visited,prev?.pipe?.visited)})
  });
}

export class Rewind {
  constructor(ride,highlights) {
    this.buffer=new Array(capacity);
    this.head=-1;
    this.size=0;
    this.record(ride,highlights);
  }
  get steps() {return Math.min(SKIP,this.size-1)}
  at(ticks) {return this.buffer[(this.head-Math.min(this.size-1,Math.max(0,ticks))+capacity)%capacity]}
  record(r,h) {
    if(r.finished)return;
    const state=snapshot(r,this.buffer[this.head]?.ride);
    this.head=(this.head+1)%capacity;
    this.size=Math.min(capacity,this.size+1);
    // Replay poses are immutable, but their arrays keep growing between
    // takeoff and touchdown. Save cursors so an abandoned future disappears.
    this.buffer[this.head]={ride:state,start:h.start.slice(),flight:h.flight,flightEnd:h.flight?.length,
      last:h.last,lastEnd:h.last?.frames.length,best:h.best,bestEnd:h.best?.frames.length,
      longest:h.longest,remaining:h.remaining};
  }
  restore(r,h) {
    const ticks=this.steps;
    if(!ticks)return 0;
    const mark=this.at(ticks);
    Object.assign(r,snapshot(mark.ride));
    h.start=mark.start.slice();
    h.flight=mark.flight;
    h.last=mark.last;
    h.best=mark.best;
    h.longest=mark.longest;
    h.remaining=mark.remaining;
    if(h.flight)h.flight.length=mark.flightEnd;
    if(h.last)h.last.frames.length=mark.lastEnd;
    if(h.best)h.best.frames.length=mark.bestEnd;
    for(let i=0;i<ticks;i++){
      this.buffer[this.head]=undefined;
      this.head=(this.head+capacity-1)%capacity;
    }
    this.size-=ticks;
    return ticks*FIXED;
  }
}
