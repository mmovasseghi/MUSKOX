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

export function travelProgress(elapsed:number, duration:number) {
  // Cubic Hermite with immediate follow-through and zero arrival speed.
  if(elapsed >= duration) return 1;
  const u = elapsed / duration;
  return u * (.72 + u * (1.56 - 1.28 * u));
}
