// A single drag previews the departure. Leave the camera crossing and
// the incoming sculpture for playback, even on a full-height flick.
export function dragPreview(dy:number, height:number) {
  return .24 * Math.tanh(dy / (height * .31));
}

export function travelSeconds(distance:number) {
  // Short corrections should settle promptly. A menu jump across several
  // chapters should not take the sum of the individual camera moves.
  if(distance < .07) return .28;
  if(distance > 1) return 2.45 + .14 * (distance - 1);
  return 2.45 * Math.pow(distance, .62);
}

export function travelProgress(elapsed:number, duration:number, opening=false) {
  if(elapsed >= duration) return 1;
  const u = elapsed / duration;
  if(opening){
    // Integrate a cosine ramp up, a steady glide through the subject,
    // then a longer cosine brake. Acceleration is continuous at both joins.
    const rise=.21, fall=.32, entry=.56;
    const span=1-(1-entry)*rise/2-fall/2;
    if(u<rise)return ((1+entry)*u-(1-entry)*rise/Math.PI*Math.sin(Math.PI*u/rise))/(2*span);
    if(u>1-fall){
      const v=1-u;
      return 1-(v-fall/Math.PI*Math.sin(Math.PI*v/fall))/(2*span);
    }
    return (u-(1-entry)*rise/2)/span;
  }
  // Cubic Hermite with immediate follow-through and zero arrival speed.
  return u * (.72 + u * (1.56 - 1.28 * u));
}
