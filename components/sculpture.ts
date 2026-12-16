import * as THREE from "three";

// Staggered pavilion, girdle and crown. Each triangle has its own normal,
// as well as barycentric coordinates for the fine highlights on cut edges.
export function cutStone() {
  const vertices:number[]=[], bary:number[]=[];
  const rows=[[0,-1.65],[.84,-.34],[.91,-.13],[.88,.32],[.53,1.09],[0,1.62]];
  function point(k:number,i:number){
    const [r,y]=rows[k], a=(i+(k%2)*.5)*Math.PI/4;
    return [r*Math.cos(a),y,r*Math.sin(a)];
  }
  function face(a:number[],b:number[],c:number[]){
    vertices.push(...a,...b,...c);
    bary.push(1,0,0,0,1,0,0,0,1);
  }
  for(let k=0;k<rows.length-1;k++) for(let i=0;i<8;i++){
    const a=point(k,i), b=point(k,i+1), c=point(k+1,i), d=point(k+1,i+1);
    if(k%2){
      face(a,c,d);
      face(a,d,b);
    } else {
      if(k>0)face(a,c,b);
      if(k<4)face(b,c,d);
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute("position",new THREE.Float32BufferAttribute(vertices,3));
  geo.setAttribute("bary",new THREE.Float32BufferAttribute(bary,3));
  geo.computeVertexNormals();
  return geo;
}

export const crystalVertex=`
attribute vec3 bary;
varying vec3 n,v,p,edge;
void main(){
  vec4 mv=modelViewMatrix*vec4(position,1.);
  n=normalMatrix*normal;
  v=-mv.xyz;
  p=position;
  edge=bary;
  gl_Position=projectionMatrix*mv;
}`;

export const crystalFragment=`
uniform vec3 tint;
uniform float time;
varying vec3 n,v,p,edge;
void main(){
  vec3 N=normalize(n), V=normalize(v);
  vec3 ray=reflect(-V,N);
  float rim=pow(1.-abs(dot(V,N)),2.);
  float key=max(0.,dot(N,normalize(vec3(-.45,.8,.45))));
  // Internal caustics are anchored in the stone, with a moving key light.
  vec3 q=refract(-V,N,.61)*3.+p*1.36;
  float caustic=0.;
  for(int i=0;i<4;i++){
    q=abs(q)/clamp(dot(q,q),.31,1.3)-vec3(.79,1.05,.76);
    caustic+=.26*pow(max(0.,1.-abs(q.x+q.z*.6)),7.);
  }
  float beam=pow(.5+.5*cos(6.*ray.x+3.*ray.y+time*.7),8.);
  float fire=pow(.5+.5*sin(1.4*time+p.y*3.+ray.x*2.),4.);
  float heart=pow(max(0.,1.-length(p*vec3(.65,.74,.65))),2.);
  float line=1.-smoothstep(0.,1.25,min(min(edge.x/fwidth(edge.x),edge.y/fwidth(edge.y)),edge.z/fwidth(edge.z)));
  vec3 col=tint*(.016+key*.19+rim*1.27+beam*.56+caustic*caustic*2.4+fire*.24+heart*5.);
  col+=vec3(.7,.9,1.)*(pow(key,8.)*.28+rim*rim*.29+pow(beam,6.)*.64+line*.32);
  col+=sqrt(tint)*(pow(caustic,4.)*4.+heart*fire*2.8);
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
}`;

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
