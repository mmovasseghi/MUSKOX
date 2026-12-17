// The face is sampled from the owner's RGBA, including every inner cut.
// Shallow relief follows its original luminance instead of a polygon trace.
export const crestVertex=`
uniform sampler2D emblem;
varying vec2 coords;
void main(){
  coords=uv;
  vec4 tex=textureLod(emblem,uv,5.);
  vec3 p=position;
  p.z+=.078*tex.b*tex.a+.16*(1.-abs(uv.x-.5)*2.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`;
export const crestFragment=`
varying vec2 coords;
uniform sampler2D emblem;
uniform float time,opening;
void main(){
  vec4 pixel=texture2D(emblem,coords);
  if(pixel.a<.02)discard;
  float x=abs(coords.x-.5)*1.7+coords.y*.21;
  float shine=exp(-pow(abs(x-(time-floor(time/5.)*5.)*.46+.34)*16.,2.));
  float front=opening*1.21-x;
  vec3 color=pixel.rgb+(shine*.82+exp(-abs(front)*38.)*4.)*vec3(.40,.82,1.)*(.18+pixel.b);
  gl_FragColor=vec4(color,pixel.a*smoothstep(-.07,.015,front));
  #include <colorspace_fragment>
}`;
