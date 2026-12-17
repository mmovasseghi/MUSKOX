import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sculpt } from "./ox";

const filament=`
  uniform float t,cut,px;
  attribute vec3 grain;
  varying vec3 light;
  void main(){
    float seed=grain.y, weight=grain.z;
    vec3 p=position;
    float h=sin(t*1.57+p.x*1.7+p.y*2.)+.33*sin(2.42*t+p.y*4.);
    p.x+=weight*(.082*h-.067);
    p.z+=weight*.073*sin(t*1.78+seed*17.+p.y);
    p.y+=weight*.052*cos(t*1.25+p.x);
    float k=abs(cut), side=sign(p.x);
    // A wave hits the outer horns ahead of the bridge of the nose.
    float loose=smoothstep(.095,1.,pow(k,1.36)*(.81+seed*.35+.108*abs(p.x)));
    float a=seed*123.+cut*3.4+p.y*.8;
    vec3 storm=vec3(cos(a)*3.7,sin(a)*2.8,6.*seed-3.);
    vec3 wind=vec3(-3.+side*(1.+seed)*2.,cos(a)*3.4+p.y*.6,seed*6.);
    p+=loose*mix(storm,wind,step(0.,cut));
    #ifdef DUST
      // A few crystals shed from the surface and trail in the wind.
      float age=fract(.18*t+seed*813.);
      if(seed>.91){
        p+=age*age*vec3(-1.11+.6*sin(122.*seed),sin(725.*seed)*.79,.9);
      }
    #endif
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    float flicker=.78+.22*sin(t*(1.+seed*2.)+seed*815.);
    float band=exp(-abs(position.y+position.x*.23-3.6+mod(t*1.85,9.))*5.);
    float trace=abs(position.x)+max(0.,1.1-position.y)*.13;
    float pulse=exp(-abs(trace+1.2-mod(t*1.85,9.))*7.)*smoothstep(.12,.83,position.y);
    float glow=1.+band*1.6+pulse*3.7+loose*1.55;
    float fade=1.-smoothstep(.73,1.,k);
    vec3 tint=mix(vec3(.09,.5,1.),vec3(.76,.94,1.),seed*.76+.18*band);
    #ifdef DUST
      float size=mix(.94,2.7,pow(seed,5.));
      gl_PointSize=clamp(size*px*8./max(1.,-mv.z)*(1.+loose*1.8),1.,9.);
      light=tint*grain.x*flicker*glow*fade*1.28*(seed>.91?1.-age:1.);
    #else
      light=tint*grain.x*flicker*glow*fade*(1.-smoothstep(.02,.19,loose))*.76;
    #endif
  }`;
const radiance=`
  varying vec3 light;
  void main(){
    float alpha=1.;
    #ifdef DUST
      alpha=1.-smoothstep(.06,.53,length(gl_PointCoord-.5));
    #endif
    gl_FragColor=vec4(light*alpha,alpha*min(.24,light.b*.31));
  }`;
const eyeVertex=`
  varying vec2 st;
  void main(){
    st=uv*2.-1.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`;

type Props={stage:RefObject<number>,mobile:boolean,tilt:THREE.Vector2};
export function Instinct({stage,mobile,tilt}:Props){
  const root=useRef<THREE.Group>(null!);
  const model=useMemo(()=>sculpt(mobile),[mobile]);
  const shaders=useMemo(()=>{
    const uniforms={t:{value:0},cut:{value:0},px:{value:1},blink:{value:1}};
    const base={uniforms,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending};
    const strands=new THREE.ShaderMaterial({...base,premultipliedAlpha:true,vertexShader:filament,fragmentShader:radiance});
    const dust=new THREE.ShaderMaterial({...base,premultipliedAlpha:true,defines:{DUST:1},vertexShader:filament,fragmentShader:radiance});
    const skin=new THREE.ShaderMaterial({
      uniforms,transparent:true,side:THREE.DoubleSide,forceSinglePass:true,
      vertexShader:`varying vec3 normalV;
        void main(){normalV=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec3 normalV;uniform float cut;
        void main(){
          float rim=pow(1.-min(abs(normalize(normalV).z),1.),3.);
          gl_FragColor=vec4(vec3(.002,.026,.064)+vec3(.018,.1,.19)*rim,1.-smoothstep(.095,.43,abs(cut)));
        }`
    });
    const eye=new THREE.ShaderMaterial({...base,premultipliedAlpha:true,vertexShader:eyeVertex,
      fragmentShader:`varying vec2 st;uniform float blink,cut,t;
        void main(){
          vec2 q=st*vec2(4.37,7.8);
          float r=length(q);
          float disk=1.-smoothstep(.67,1.,r);
          float lid=1.-smoothstep(.51,.92,abs(q.y+.18*q.x*q.x)/max(.01,blink)+q.x*q.x*.47);
          float spark=exp(-abs(st.y)*81.-abs(st.x)*4.);
          vec3 color=vec3(.18,.72,1.)*(exp(-r*.72)*.93+spark*.55);
          color+=vec3(.83,1.,1.)*lid*disk*2.;
          float power=blink*(1.-smoothstep(.11,.55,abs(cut)));
          gl_FragColor=vec4(color*power,min(color.b,.68)*power);
        }`
    });
    const breath=new THREE.ShaderMaterial({...base,vertexShader:eyeVertex,
      fragmentShader:`varying vec2 st;uniform float cut,t;
        void main(){
          float mist=0.;
          for(int i=0;i<7;i++){
            float n=float(i),u=fract(t*.237+n*.032);
            vec2 q=st+vec2(.24*u+.075*u*sin(t*4.+n*6.5),u*.94-.18*u*u);
            float r=length(q*vec2(1.16,.74))/(.027+u*.31);
            mist+=exp(-r*r)*smoothstep(.0,.14,u)*(1.-smoothstep(.16,.72,u));
          }
          gl_FragColor=vec4(.39,.73,1.,mist*.085*(1.-smoothstep(.0,.36,abs(cut))));
        }`
    });
    return {strands,dust,skin,eye,breath,uniforms};
  },[]);
  useEffect(()=>()=>Object.values(model).forEach(g=>g.dispose()),[model]);
  useEffect(()=>()=>Object.values(shaders).forEach(m=>{if(m instanceof THREE.Material)m.dispose();}),[shaders]);
  useFrame(({size,clock,gl})=>{
    const head=root.current, d=stage.current-1;
    head.visible=Math.abs(d)<.56;
    if(!head.visible)return;
    const t=clock.elapsedTime, h=6.142,w=h*size.width/size.height;
    const scale=mobile?Math.min(w*.146,h*.075):Math.min(w*.068,h*.136);
    const inhale=Math.sin(t*1.49);
    head.position.set(mobile?0:w*.699-w*.5,(mobile?h*.202:0)+scale*(.054*inhale-.08),-.18+1.26*d);
    head.scale.setScalar(scale*(1+.022*inhale+.24*d));
    const cut=d/.56, face=Math.atan(head.position.x/8);
    head.rotation.set((mobile?.138:0)+tilt.y*.19+.064*inhale+.51*Math.max(0,-cut),
      -face+.148*Math.sin(t*.67)+tilt.x*.31+.87*cut,.029*Math.sin(t*.83)+cut*.14);
    const u=shaders.uniforms;
    u.t.value=t;
    u.cut.value=cut;
    u.px.value=gl.getPixelRatio()*(mobile?.87:1);
    u.blink.value=1-.98*Math.exp(-(((t+2.1)%6.79-3.4)**2/.005));
  });
  return <group ref={root}>
    <mesh geometry={model.hide} material={shaders.skin} renderOrder={-2}/>
    <lineSegments frustumCulled={false} geometry={model.lines} material={shaders.strands}/>
    <points frustumCulled={false} geometry={model.motes} material={shaders.dust} renderOrder={1}/>
    {[-1,1].map(side=><group key={side}>
      <mesh material={shaders.eye} renderOrder={2} position={[.736*side,.476,.844]} rotation={[0,.36*side,.18*side]}>
        <planeGeometry args={[1.24,.87]}/>
      </mesh>
      <mesh material={shaders.breath} renderOrder={2} position={[.33*side,-.89,1.85]}>
        <planeGeometry args={[2.4,3.12]}/>
      </mesh>
    </group>)}
  </group>;
}
