// Chapter coordinates belong to navigation. The camera finishes its arc
// before the subject starts to assemble, even on a reverse swipe.
export const landing = .2;
const durations = [1.2, 1.66, 1.45, 1.74, 1.58, 1.72, 1.52];
const clamp = (u:number)=>Math.min(1,Math.max(0,u));
export function smooth(u:number){
  const x=clamp(u);
  return x*x*x*(10+x*(6*x-15));
}

export function advanceReveal(value:number, stage:number, dt:number) {
  const chapter=Math.round(stage);
  if(Math.abs(stage-chapter)>landing)return value;
  return Math.min(1,value+Math.min(.08,dt)/durations[chapter]);
}

// Smooth position, velocity and acceleration at each end of the arc.
// Interpolate by the fractional crossing, never by a rounded chapter.
const paths=[
  [-.30,.51,2.32,-.055], [.32,.42,2.15,.056],
  [-.22,.86,2.48,-.061], [.45,.32,2.34,.078],
  [-.43,.64,2.17,-.065], [.21,.57,2.45,.048]
];
export function cameraPose(stage:number,portrait:boolean,focusX:number){
  const edge=Math.min(5,Math.floor(stage));
  const [side,lift,push,roll]=paths[edge];
  const v=clamp((stage-edge-landing)/(1-2*landing));
  const arc=smooth(1-Math.abs(2*v-1));
  const orbit=arc*Math.sin(2*Math.PI*v);
  return {
    x:portrait ? side*(arc+1.15*orbit) : (focusX*.38+side*1.55)*arc+.46*orbit,
    y:lift*arc+(portrait?.17:.33)*orbit,
    z:8-push*arc,
    roll:roll*(arc+1.18*orbit)
  };
}

export function subjectOffset(distance:number, reveal:number) {
  // Always build in the authored order. A second gesture can take over
  // the pose before the build ends, without a jump to the finished model.
  const assembly=(1-reveal)*(1-reveal*reveal);
  return -.499*assembly+distance*smooth((reveal-.72)/.28);
}
