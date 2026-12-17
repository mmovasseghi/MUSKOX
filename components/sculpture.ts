// The face is sampled from the owner's RGBA, including every inner cut.
// The raised ridge uses mesh UVs, avoiding vertex-stage mipmap sampling.
export const crestVertex=`
varying vec2 coords;
void main(){
  coords=uv;
  vec3 p=position;
  float ridge=1.-abs(uv.x-.5)*2.;
  p.z+=.16*ridge+.078*sin(uv.y*3.141593)*sin(6.283185*ridge);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`;
export const crestFragment=`
varying vec2 coords;
uniform sampler2D emblem;
uniform float time,opening,closing;
void main(){
  vec4 pixel=texture2D(emblem,coords,-.32);
  if(pixel.a<.02)discard;
  float x=abs(coords.x-.5)*1.7+coords.y*.21;
  float shine=exp(-pow(abs(x-(time-floor(time/5.)*5.)*.46+.34)*16.,2.));
  float front=opening*1.21-mix(x,1.06-x,closing);
  vec3 color=pixel.rgb+(shine*.82+exp(-abs(front)*38.)*4.)*vec3(.40,.82,1.)*(.18+pixel.b);
  gl_FragColor=vec4(color,pixel.a*smoothstep(-.07,.015,front));
  #include <colorspace_fragment>
}`;
