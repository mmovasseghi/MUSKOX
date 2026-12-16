import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { crestFragment, crestVertex, crystalFragment, crystalVertex, cutStone } from "./sculpture";

type Shot={stage:RefObject<number>};
const tau=Math.PI*2;
const smooth=THREE.MathUtils.smoothstep;
const teal="#74fff9", blue="#42c5ff", amber="#ffa24c";

function Flare({color,width,height=width}:{color:string,width:number,height?:number}){
  const uniforms=useMemo(()=>({tint:{value:new THREE.Color(color)}}),[color]);
  return <mesh scale={[width,height,1]} renderOrder={3}>
    <planeGeometry/>
    <shaderMaterial transparent depthWrite={false} toneMapped={false} blending={THREE.AdditiveBlending} uniforms={uniforms}
      vertexShader={`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}
      fragmentShader={`uniform vec3 tint;varying vec2 v;void main(){
        float r=max(0.,1.-length(v));
        gl_FragColor=vec4(tint,r*r*r);
      }`}/>
  </mesh>;
}

export function Signature({stage}:Shot){
  const map=useTexture("/mark.webp");
  map.colorSpace=THREE.SRGBColorSpace;
  const mat=useRef<THREE.ShaderMaterial>(null!);
  const uniforms=useMemo(()=>({emblem:{value:map},time:{value:0},opening:{value:0}}),[map]);
  const rays=useRef<THREE.Group>(null!);
  useFrame(({clock})=>{
    const d=Math.min(Math.abs(stage.current-2),Math.abs(stage.current-6));
    if(d>.7)return;
    const t=clock.elapsedTime;
    mat.current.uniforms.time.value=t;
    mat.current.uniforms.opening.value=1-smooth(d,.04,.58);
    rays.current.position.y=.76+.53*Math.sin(t*.74);
    rays.current.scale.x=.74+.26*Math.cos(t*1.45);
  });
  return <>
    <group position={[0,0,-.6]}><Flare width={8.1} height={5} color="#227dde"/></group>
    <mesh>
      <planeGeometry args={[5.48,2.99,190,104]}/>
      <shaderMaterial ref={mat} transparent depthWrite={false} uniforms={uniforms} vertexShader={crestVertex} fragmentShader={crestFragment}/>
    </mesh>
    <group ref={rays} position={[0,0,.27]}>
      {[-1,1].map(i=><group key={i} position={[i*1.5,0,0]}>
        <Flare width={3.3} height={.035} color={blue}/><Flare width={.92} color={blue}/>
      </group>)}
    </group>
  </>;
}

// A sweep of suspended ice steps. Reuse the same four meshes for the
// entire flight. Adjacent risers approach the light at different times.
const count=36;
export function Ascent({stage}:Shot){
  const slabs=useRef<THREE.InstancedMesh>(null!), lips=useRef<THREE.InstancedMesh>(null!);
  const fronts=useRef<THREE.InstancedMesh>(null!);
  const step=useMemo(()=>new RoundedBoxGeometry(1.68,.11,.37,2,.025),[]);
  const dummy=useMemo(()=>new THREE.Object3D(),[]);
  const tint=useMemo(()=>new THREE.Color(),[]);
  const beacon=useRef<THREE.Group>(null!);
  useEffect(()=>()=>step.dispose(),[step]);
  useFrame(({clock})=>{
    const d=stage.current-3;
    if(Math.abs(d)>.7)return;
    const t=clock.elapsedTime;
    for(let i=0;i<count;i++){
      const f=i/(count-1), a=f*7.45-.95;
      const birth=1-smooth(-d,.03+.21*(1-f),.31+.26*(1-f));
      const pulse=Math.exp(-Math.pow((i-((t*9)%(count+9)-4))*.39,2));
      const w=(1-f*.68);
      dummy.position.set(Math.sin(a)*1.25*w-.48*f,-1.77+f*4.4+.04*Math.sin(t*1.5-i*.41)-3*(1-birth),2.16-i*.27);
      dummy.rotation.y=-Math.atan(Math.cos(a)*.94*w)+.05;
      dummy.scale.set(w*birth,birth,birth);
      dummy.updateMatrix();
      slabs.current.setMatrixAt(i,dummy.matrix);
      dummy.translateZ(.186*birth);
      dummy.updateMatrix();
      fronts.current.setMatrixAt(i,dummy.matrix);
      dummy.translateY(.044*birth);
      dummy.updateMatrix();
      lips.current.setMatrixAt(i,dummy.matrix);
      fronts.current.setColorAt(i,tint.set(teal).multiplyScalar(.048+.24*pulse+.05*f + .21*Math.exp(-Math.pow((t*1.8)%8-f*7,2))));
      lips.current.setColorAt(i,tint.set(teal).multiplyScalar(.7+pulse*3));
    }
    for(const m of [slabs.current,fronts.current,lips.current]){
      m.instanceMatrix.needsUpdate=true;
      if(m.instanceColor)m.instanceColor.needsUpdate=true;
    }
    beacon.current.scale.setScalar((.86+Math.sin(t*2)*.13)*(1-smooth(-d,.07,.31)));
  });
  return <>
    <instancedMesh ref={slabs} args={[step,undefined,count]} frustumCulled={false}>
      <meshStandardMaterial color="#7ee0ec" metalness={.76} roughness={.17}/>
    </instancedMesh>
    <instancedMesh ref={fronts} args={[undefined,undefined,count]} frustumCulled={false}>
      <boxGeometry args={[1.635,.079,.006]}/><meshBasicMaterial/>
    </instancedMesh>
    <instancedMesh ref={lips} args={[undefined,undefined,count]} frustumCulled={false}>
      <boxGeometry args={[1.64,.018,.012]}/><meshBasicMaterial toneMapped={false}/>
    </instancedMesh>
    <group ref={beacon} position={[-.41,2.75,-7.28]}>
      <Flare width={6} color={teal}/><Flare width={12} height={.14} color="#ffffff"/>
      <Flare width={1.5} color="#ffffff"/>
    </group>
  </>;
}

function Dial({radius:r, color, index}:{radius:number,color:string,index:number}){
  const rot=useRef<THREE.Group>(null!), ticks=useRef<THREE.InstancedMesh>(null!);
  const N=index===0?144:72;
  useEffect(()=>{
    const tick=new THREE.Object3D();
    for(let i=0;i<N;i++){
      const a=i*tau/N;
      tick.position.set((r-.086)*Math.sin(a),(r-.086)*Math.cos(a),.016);
      tick.rotation.z=-a;
      tick.scale.set(i%6?.014:.027,i%6?.047:.12,.013);
      tick.updateMatrix();
      ticks.current.setMatrixAt(i,tick.matrix);
    }
    ticks.current.instanceMatrix.needsUpdate=true;
  },[N,r]);
  useFrame(({clock})=>{
    if(!rot.current.parent?.visible)return;
    const t=clock.elapsedTime;
    rot.current.rotation.set([.39,1,-.83][index]+.46*Math.sin(t*.54+index),
      [.58,-.86,.66][index]*Math.cos(t*.46+index),t*(index===1?-.68:.32+index*.21));
  });
  return <group ref={rot}>
    <mesh rotation-x={Math.PI/2}>
      <cylinderGeometry args={[r,r,.135,128,1,true]}/>
      <meshStandardMaterial metalness={.9} roughness={.24} color="#7d90a3" side={THREE.DoubleSide}/>
    </mesh>
    <mesh>
      <ringGeometry args={[r-.16,r-.029,128]}/>
      <meshStandardMaterial color="#366080" metalness={.9} roughness={.27} side={THREE.DoubleSide}/>
    </mesh>
    <mesh>
      <torusGeometry args={[r-.16,.022,6,128]}/>
      <meshStandardMaterial color="#accbe9" metalness={.83} roughness={.2}/>
    </mesh>
    {[-1,1].map(v=><mesh key={v} position-z={v*.064}>
      <torusGeometry args={[r,.042,8,128]}/>
      <meshStandardMaterial metalness={.88} roughness={.18} color="#daf1ff"/>
    </mesh>)}
    <instancedMesh ref={ticks} args={[undefined,undefined,N]} frustumCulled={false}>
      <boxGeometry/><meshBasicMaterial color={color} toneMapped={false}/>
    </instancedMesh>
    {[0,1,2].map(i=><group key={i} rotation-z={tau*i/3}>
      <mesh>
        <torusGeometry args={[r+.043,.026,6,54,1.69]}/>
        <meshBasicMaterial color={color} toneMapped={false}/>
      </mesh>
      <group position={[r,0,.108]}>
        <mesh position-z={-.105}>
          <cylinderGeometry args={[.123,.123,.34,12]}/>
          <meshStandardMaterial metalness={.85} roughness={.24} color="#739bbc"/>
        </mesh>
        <mesh><sphereGeometry args={[.068,12,10]}/><meshBasicMaterial color="white"/></mesh>
        <Flare color={color} width={1.15}/>
      </group>
    </group>)}
  </group>;
}

function Jewel({color}:{color:string}){
  const geometry=useMemo(cutStone,[]);
  useEffect(()=>()=>geometry.dispose(),[geometry]);
  const mat=useRef<THREE.ShaderMaterial>(null!);
  const uniforms=useMemo(()=>({tint:{value:new THREE.Color(color)},time:{value:0}}),[color]);
  useFrame(({clock})=>{mat.current.uniforms.time.value=clock.elapsedTime;});
  return <mesh geometry={geometry}>
    <shaderMaterial ref={mat} uniforms={uniforms} vertexShader={crystalVertex} fragmentShader={crystalFragment}/>
  </mesh>;
}

export function Exchange({stage}:Shot){
  const core=useRef<THREE.Group>(null!);
  useFrame(({clock})=>{
    if(Math.abs(stage.current-4)>.7)return;
    const t=clock.elapsedTime;
    core.current.rotation.set(.52,t*.82,t*.44);
    core.current.scale.setScalar(.75+Math.sin(t*2.65)*.055);
  });
  return <>
    <Dial radius={2.39} color={blue} index={0}/>
    <Dial radius={1.97} color={amber} index={1}/>
    <Dial radius={1.54} color={blue} index={2}/>
    <group ref={core}><Jewel color="#005dea"/>
      <mesh><icosahedronGeometry args={[1.69,0]}/><meshBasicMaterial wireframe color="#99eaff"/></mesh>
    </group>
    <group position-z={1.15}><Flare color="#117fff" width={3}/><Flare color={blue} width={5.8} height={.043}/></group>
  </>;
}

export function Vault({stage}:Shot){
  const jewels=useRef<THREE.Group>(null!);
  useFrame(({clock})=>{
    const d=stage.current-5;
    if(Math.abs(d)>.7)return;
    jewels.current.children.forEach((g,i)=>{
      const sign=2*i-1,t=clock.elapsedTime+i*2.16;
      const launch=smooth(-d,.04+i*.1,.49+i*.09);
      g.position.set(sign*(1.1-.42*launch),.21*Math.sin(t*1.37)+sign*.25-launch*5,.38*sign);
      g.rotation.z=-sign*(.26+launch*.91+.1*Math.sin(t));
      g.children[0].rotation.y=t*.65*sign;
      g.children[1].rotation.set(1.19+.28*Math.sin(t*.89),.22,t*sign);
    });
  });
  return <group ref={jewels}>
    {["#ff5506","#1d38ff"].map((color,i)=><group key={color}>
      <group><Jewel color={color}/></group>
      <group>
        {[1.1,1.17].map(r=><mesh key={r}>
          <torusGeometry args={[r,.013,6,96]}/><meshBasicMaterial color={i?blue:amber}/>
        </mesh>)}
        <group position={[1.17,0,0]}><Flare color={i?blue:amber} width={1.5}/>
          <mesh><sphereGeometry args={[.045,10,10]}/><meshBasicMaterial/></mesh>
        </group>
      </group>
      <group position-z={-.9}><Flare color={color} width={4} height={5}/></group>
      <group position-z={.87}><Flare color={i?blue:amber} width={1.4} height={.09}/></group>
    </group>)}
  </group>;
}
