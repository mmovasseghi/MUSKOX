import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { sculpt } from "./ox";

import { beat } from "./score";
import { bodyFragment,bodyVertex,planeVertex,eyeFragment,coronaFragment,dustVertex,frostVertex,dustFragment,hairVertex,hairFragment } from "./oxShaders";

type Props={stage:RefObject<number>,mobile:boolean,tilt:THREE.Vector2};
export function Instinct({stage,mobile,tilt}:Props){
  const root=useRef<THREE.Group>(null!);
  const ice=useRef<THREE.Points>(null!);
  const skull=useRef<THREE.Group>(null!);
  const strands=useRef<THREE.LineSegments>(null!);
  const eyes=useRef<THREE.Group>(null!);
  const breath=useRef<THREE.Group>(null!);
  const corona=useRef<THREE.Mesh>(null!);
  const model=useMemo(()=>sculpt(mobile),[mobile]);
  const shaders=useMemo(()=>{
    const uniforms={t:{value:0},cut:{value:0},px:{value:1},blink:{value:1},portrait:{value:0}};
    const base={uniforms,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending};
    const body=new THREE.ShaderMaterial({uniforms,transparent:true,side:THREE.DoubleSide,
      forceSinglePass:true,vertexShader:bodyVertex,fragmentShader:bodyFragment});
    const hair=new THREE.ShaderMaterial({...base,vertexShader:hairVertex,fragmentShader:hairFragment});
    const dust=new THREE.ShaderMaterial({...base,premultipliedAlpha:true,vertexShader:dustVertex,fragmentShader:dustFragment});
    const frost=new THREE.ShaderMaterial({...base,premultipliedAlpha:true,vertexShader:frostVertex,fragmentShader:dustFragment});
    const halo=new THREE.ShaderMaterial({...base,premultipliedAlpha:true,vertexShader:planeVertex,fragmentShader:coronaFragment});
    const eye=new THREE.ShaderMaterial({...base,premultipliedAlpha:true,vertexShader:planeVertex,fragmentShader:eyeFragment});
    const breath=new THREE.ShaderMaterial({...base,vertexShader:planeVertex,
      fragmentShader:`varying vec2 st;uniform float cut,t;
        void main(){
          float mist=0.;
          for(int i=0;i<7;i++){
            float n=float(i),u=fract(t/6.+n*.032);
            vec2 q=st+vec2(.24*u+.075*u*sin(t*4.+n*6.5),u*.94-.18*u*u);
            float r=length(q*vec2(1.16,.74))/(.027+u*.31);
            mist+=exp(-r*r)*smoothstep(.0,.14,u)*(1.-smoothstep(.16,.72,u));
          }
          gl_FragColor=vec4(.39,.73,1.,mist*.158*(1.-smoothstep(.0,.36,abs(cut))));
        }`
    });
    return {body,hair,dust,frost,halo,eye,breath,uniforms};
  },[]);
  useEffect(()=>()=>Object.values(model).forEach(g=>g.dispose()),[model]);
  useEffect(()=>()=>Object.values(shaders).forEach(m=>{if(m instanceof THREE.Material)m.dispose();}),[shaders]);
  useFrame(({size,gl,camera})=>{
    const anchor=root.current,d=stage.current-1;
    const span=mobile?.62:.52;
    anchor.visible=Math.abs(d)<span;
    if(!anchor.visible)return;
    const t=beat()*.75,h=6.142,w=h*size.width/size.height;
    const scale=mobile?Math.min(w*.145,h*.073):Math.min(w*.066,h*.132);
    const inhale=Math.sin(t*Math.PI/3),cut=d/span;
    const parallax=mobile?camera.position.x*.78:0;
    anchor.position.set(mobile?parallax:w*.195,mobile?h*(size.height>size.width*2?.154:.19):0,-.18+(mobile?.53:1.14)*d);
    anchor.scale.setScalar(mobile?scale*(1-.11*Math.abs(d))*camera.position.z/8:scale*(1+.16*d));
    anchor.rotation.set(mobile?.156:0,-Math.atan(anchor.position.x/8),0,"YXZ");
    const head=skull.current;
    const bow=Math.pow(.5+.5*Math.cos((t-1.7)*Math.PI/3),9);
    // These shaders are fully transparent past their respective fade ends.
    const distance=Math.abs(cut);
    strands.current.visible=distance<.32;
    eyes.current.visible=distance<.43;
    breath.current.visible=distance<.36;
    corona.current.visible=distance<.74;
    ice.current.visible=distance>.008 && distance<.98;
    head.position.y=.065*inhale+.075-.13*bow;
    head.scale.setScalar(1+.025*inhale);
    head.rotation.set(tilt.y*.16+.066*inhale+.115*bow+.41*Math.max(0,-cut),
      .16*Math.sin(t*.524)+tilt.x*.46+(mobile?.57:.81)*cut,.031*Math.sin(t*1.05)+cut*.17);
    corona.current.position.z=-1.96+.26*Math.sin(t*1.047);
    const u=shaders.uniforms;
    u.t.value=t;
    u.cut.value=cut;
    u.portrait.value=mobile?1:0;
    u.px.value=gl.getPixelRatio();
    u.blink.value=1-.99*Math.exp(-(((t+1.73)%6-3.4)**2/.006));
  });
  return <group ref={root}>
    <mesh ref={corona} material={shaders.halo} renderOrder={-3}>
      <planeGeometry args={[9.27,9.27]}/>
    </mesh>
    <points frustumCulled={false} geometry={model.motes} material={shaders.dust} renderOrder={1}/>
    <group ref={skull}>
      <points ref={ice} frustumCulled={false} geometry={model.frost} material={shaders.frost} renderOrder={1}/>
      <lineSegments ref={strands} geometry={model.hairs} material={shaders.hair} renderOrder={1}/>
      <mesh frustumCulled={false} geometry={model.body} material={shaders.body} renderOrder={-2}/>
      <group ref={eyes}>{[-1,1].map(side=>
        <mesh key={side} material={shaders.eye} renderOrder={2} position={[.766*side,.22,.947]} rotation={[0,.32*side,.29*side]}>
          <planeGeometry args={[1.06,.746]}/>
        </mesh>)}</group>
      <group ref={breath}>{[-1,1].map(side=>
        <mesh key={side} material={shaders.breath} renderOrder={2} position={[.38*side,-.886,1.82]}>
          <planeGeometry args={[2.4,3.12]}/>
        </mesh>)}</group>
    </group>
  </group>;
}
