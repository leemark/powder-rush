// One trajectory for the physical board, the landing forecast and the
// airborne rings. The downhill integral solves dv/dt = -drag * v².
export const GRAVITY=9.81;
export const drag=.00046;
export const distance=(speed,time)=>Math.log1p(drag*speed*time)/drag;
