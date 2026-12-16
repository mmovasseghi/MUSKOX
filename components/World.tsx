"use client";
import { Component, useEffect, useMemo, useRef, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { castMark, field, particleFragment, particleVertex } from "./sculpture";

type Props = {stage: RefObject<number>, onFailure:()=>void};
class Guard extends Component<{children:ReactNode,fail:()=>void},{error:boolean}> {
  state={error:false};
  static getDerivedStateFromError(){return {error:true};}
  componentDidCatch(){this.props.fail();}
  render(){return this.state.error?null:this.props.children;}
}

function Flurry({mobile,stage}:{mobile:boolean,stage:RefObject<number>}) {
  const snow=useMemo(()=>{
    const count=mobile?420:1170;
    const attrs=Float32Array.from({length:count*3},()=>Math.random());
    return new THREE.BufferGeometry().setAttribute("position",new THREE.BufferAttribute(attrs,3));
  },[mobile]);
  const material=useRef<THREE.ShaderMaterial>(null!);
  const uniforms=useMemo(()=>({t:{value:0},px:{value:1},arrival:{value:1},muzzle:{value:new THREE.Vector2()},span:{value:1}}),[]);
  useFrame(({clock,gl,size})=>{
    const shader=material.current.uniforms;
    shader.t.value=clock.elapsedTime;
    shader.px.value=gl.getPixelRatio();
    shader.arrival.value=1-THREE.MathUtils.smoothstep(stage.current,0,.42);
    // Project the nose through the same object-fit crop as the photographic plate.
    const frameH=size.height*(mobile?.69:1);
    const h=Math.max(frameH,size.width*941/1672), w=h*1672/941;
    const align=mobile?.76:size.width/size.height<=1.4?.37:.4;
    const x=(size.width-w)*align+w*.636;
    const y=(frameH-h)*(mobile?.42:.46)+h*.656;
    shader.muzzle.value.set(x/size.width,1-y/size.height);
    shader.span.value=Math.min(size.width,size.height)*gl.getPixelRatio();
  });
  return <points geometry={snow} frustumCulled={false}>
    <shaderMaterial ref={material} transparent depthWrite={false} depthTest={false} uniforms={uniforms}
      vertexShader={`
        uniform float t, px, arrival, span;
        uniform vec2 muzzle;
        varying float fog;
        varying float strength;
        void main(){
          float depth=pow(position.z,4.);
          float speed=.022+.1*depth;
          vec2 drift=vec2(-1.4,-.96)*t*speed;
          drift.x+=.014*sin(t*1.1+position.y*50.);
          gl_Position=vec4((fract(position.xy+drift)-.5)*2.1,0.,1.);
          gl_PointSize=px*(1.3+11.*depth);
          strength=(.23+.28*depth)*(.7+.3*sin(t+position.x*500.));
          fog=0.;
          // Individual translucent puffs disperse downwind on each breath.
          if(gl_VertexID<72) {
            fog=1.;
            float age=fract(t*.236+position.x*.27);
            float side=mod(float(gl_VertexID),2.)*2.-1.;
            vec2 turbulence=vec2(sin(t*2.+position.z*140.),cos(t*1.6+position.y*50.));
            vec2 pos=muzzle+vec2(side*.034,-.012);
            pos+=vec2(-.18*age,-.17*age+.205*age*age)+turbulence*age*.047;
            gl_Position=vec4(pos*2.-1.,0.,1.);
            gl_PointSize=span*(.026+.26*age)*(.7+.5*position.z);
            strength=arrival*.036*smoothstep(.0,.18,age)*(1.-smoothstep(.2,.76,age));
          }
        }`}
      fragmentShader={`
        varying float fog, strength;
        void main(){
          vec2 p=gl_PointCoord-.5;
          float d=length(vec2((p.x+p.y)*2.,(p.x-p.y)*.83));
          d=mix(d,length(p),fog);
          gl_FragColor=vec4(.8,.92,1.,strength*(1.-smoothstep(.01,.56,d)));
        }`}/>
  </points>;
}

function Scene({stage,onFailure}: Props) {
  const {size,gl}=useThree();
  const mobile=size.width<=size.height;
  const shape=useMemo(castMark,[]);
  const texture=useTexture("/mark.webp");
  texture.colorSpace=THREE.SRGBColorSpace;
  const cloud=useMemo(()=>field(mobile?19000:41000),[mobile]);
  const particles=useRef<THREE.ShaderMaterial>(null!);
  const uniform=useMemo(()=>({stage:{value:0},t:{value:0},pixel:{value:1}}),[]);
  const object=useRef<THREE.Group>(null!);
  const emblem=useRef<THREE.Group>(null!);
  const aim=useRef(new THREE.Vector2());
  useEffect(()=>{
    const move=(e:PointerEvent)=>aim.current.set(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5);
    const canvas=gl.domElement;
    canvas.addEventListener("webglcontextlost",onFailure);
    window.addEventListener("pointermove",move);
    return ()=>{window.removeEventListener("pointermove",move);canvas.removeEventListener("webglcontextlost",onFailure);};
  },[gl,onFailure]);
  useFrame(({camera,clock,viewport},dt)=>{
    const t=clock.elapsedTime;
    const params=particles.current.uniforms;
    const s=params.stage.value=THREE.MathUtils.damp(params.stage.value,stage.current,9,dt);
    params.t.value=t;
    params.pixel.value=gl.getPixelRatio();
    const transition=Math.sin(s*Math.PI);
    camera.position.z=8-1.6*transition*transition;
    camera.position.x=THREE.MathUtils.damp(camera.position.x,aim.current.x*.72,4,dt);
    camera.position.y=THREE.MathUtils.damp(camera.position.y,-aim.current.y*.54,4,dt);
    camera.lookAt(0,0,0);
    const group=object.current;
    group.visible=s>.14;
    group.position.set(mobile?0:viewport.width*.21,mobile?viewport.height*.202:0,0);
    group.scale.setScalar(mobile?Math.min(viewport.width*.15,viewport.height*.08):Math.min(viewport.width*.083,viewport.height*.132));
    const spin=THREE.MathUtils.smoothstep(s,2.1,2.9)-THREE.MathUtils.smoothstep(s,4.95,5.9);
    group.rotation.y=transition*1.45+Math.sin(t*.56)*.13+aim.current.x*.33+spin*Math.sin(t*.26)*1.25;
    group.rotation.x=-.06+aim.current.y*.17+Math.sin(s*Math.PI*2)*.21;
    const show=Math.max(1-THREE.MathUtils.smoothstep(Math.abs(s-2),.04,.55),THREE.MathUtils.smoothstep(s,5.5,5.99));
    emblem.current.visible=show>.001;
    emblem.current.scale.setScalar(show);
    emblem.current.rotation.y=(1-show)*1.3;
  });
  return <>
    <ambientLight intensity={1.8}/>
    <directionalLight position={[-2,4,5]} intensity={2.2} color="#d4f5ff"/>
    <directionalLight position={[3,1,-2]} intensity={4} color="#31abff"/>
    <group ref={object}>
      <Float speed={1.6} rotationIntensity={.08} floatIntensity={.5}>
        <group ref={emblem}>
          <mesh geometry={shape}>
            <meshBasicMaterial attach="material-0" map={texture} color="#c6e4ff" toneMapped={false}/>
            <meshStandardMaterial attach="material-1" color="#3d97ce" roughness={.26} metalness={.46}/>
          </mesh>
          <mesh position={[0,0,.159]}>
            <planeGeometry args={[5.504,3.0014]}/>
            <meshBasicMaterial transparent map={texture} depthWrite={false} toneMapped={false}/>
          </mesh>
        </group>
        <points geometry={cloud} frustumCulled={false}>
          <shaderMaterial ref={particles} transparent blending={THREE.AdditiveBlending} depthWrite={false} uniforms={uniform} vertexShader={particleVertex} fragmentShader={particleFragment}/>
        </points>
      </Float>
    </group>
    <Flurry mobile={mobile} stage={stage}/>
  </>;
}

export default function World(props:Props){
  return <Guard fail={props.onFailure}>
    <Canvas camera={{position:[0,0,8],fov:42}} dpr={[1,1.6]} gl={{alpha:true,antialias:true,powerPreference:"low-power"}}>
      <Scene {...props}/>
    </Canvas>
  </Guard>;
}
