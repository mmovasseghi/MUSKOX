// Budget the drawing buffer in physical pixels, independently of frame
// timing. A slow shader compile must never blur the next few chapters.
export function renderDensity(width:number,height:number,deviceScale:number){
  const area=Math.max(1,width*height);
  const limit=Math.sqrt(6*1024*1024/area);
  return Math.max(1,Math.min(Math.max(1.25,deviceScale),3,limit));
}
