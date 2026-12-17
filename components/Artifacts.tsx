import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Flare } from "./Flare";
import { Wordmark } from "./Wordmark";
import { beat } from "./score";
import { crestFragment, crestVertex } from "./sculpture";

type Shot={stage:RefObject<number>};
const tau=Math.PI*2;
const smooth=THREE.MathUtils.smoothstep;
const blue="#42c5ff", amber="#ffa24c";

export function Signature({stage}:Shot){
  // Use the same decoded pixels as the header. Avoid a second loader and
  // a suspended canvas while the crest is being fetched on mobile.
  const gl=useThree(state=>state.gl);
  const map=useMemo(()=>{
    const image=document.querySelector<HTMLImageElement>(".brand img")!;
    const texture=new THREE.Texture(image);
    texture.colorSpace=THREE.SRGBColorSpace;
    texture.anisotropy=Math.min(4,gl.capabilities.getMaxAnisotropy());
    return texture;
  },[gl]);
  useEffect(()=>{
    const image=map.image as HTMLImageElement;
    function upload(){map.needsUpdate=true;gl.initTexture(map);}
    if(image.complete&&image.naturalWidth)upload();
    else image.addEventListener("load",upload,{once:true});
    return ()=>{image.removeEventListener("load",upload);map.dispose();};
  },[map,gl]);
  const mat=useRef<THREE.ShaderMaterial>(null!);
  const uniforms=useMemo(()=>({emblem:{value:map},time:{value:0},opening:{value:0},closing:{value:0}}),[map]);
  const rays=useRef<THREE.Group>(null!);
  useFrame(()=>{
    const d=Math.min(Math.abs(stage.current-2),Math.abs(stage.current-6));
    if(d>.7)return;
    const t=beat()*.625;
    mat.current.uniforms.time.value=t;
    // The final signature starts at the tips and closes on the centre.
    mat.current.uniforms.closing.value=stage.current>5?1:0;
    mat.current.uniforms.opening.value=1-smooth(d,.025,.47);
    rays.current.position.y=.76+.53*Math.sin(t*.74);
    rays.current.scale.x=.74+.26*Math.cos(t*1.45);
  });
  return <>
    <group position={[0,0,-.6]}><Flare width={8.1} height={5} color="#227dde"/></group>
    <mesh frustumCulled={false}>
      <planeGeometry args={[5.48,2.99,80,44]}/>
      <shaderMaterial ref={mat} transparent depthWrite={false} uniforms={uniforms} vertexShader={crestVertex} fragmentShader={crestFragment}/>
    </mesh>
    <group ref={rays} position={[0,0,.27]}>
      {[-1,1].map(i=><group key={i} position={[i*1.5,0,0]}>
        <Flare width={3.3} height={.035} color={blue}/><Flare width={.92} color={blue}/>
      </group>)}
    </group>
  </>;
}

function Dial({radius:r, color, index,stage}:{radius:number,color:string,index:number}&Shot){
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
  useFrame(()=>{
    if(!rot.current.parent?.parent?.visible)return;
    const t=beat()*.75;
    const fan=smooth(Math.abs(stage.current-4),.085+.055*index,.36+.055*index);
    rot.current.scale.setScalar(1-.93*fan);
    rot.current.position.z=-.52*fan;
    const align=.42+.58*Math.pow(Math.sin(t*Math.PI/6),4);
    rot.current.rotation.set(([.39,1,-.83][index]+.46*Math.sin(t*.54+index))*align,
      [.58,-.86,.66][index]*Math.cos(t*.46+index)*align+fan*1.4,t*(index===1?-.68:.32+index*.21));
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


export function Exchange({stage}:Shot){
  const core=useRef<THREE.Group>(null!);
  useFrame(()=>{
    const d=stage.current-4;
    if(Math.abs(d)>.55)return;
    const b=beat();
    core.current.rotation.set(.44*Math.sin(b*.39),d*2.2,b*.39);
    core.current.scale.setScalar(1+.04*Math.cos(b*Math.PI));
  });
  return <>
    <group ref={core} position-z={-.95}>
      <Dial stage={stage} radius={2.39} color={blue} index={0}/>
      <Dial stage={stage} radius={1.97} color={amber} index={1}/>
      <Dial stage={stage} radius={1.54} color={blue} index={2}/>
      <mesh><icosahedronGeometry args={[1.27,1]}/><meshBasicMaterial wireframe transparent opacity={.21} color="#7abfff"/></mesh>
    </group>
    <group position-z={-.28}><Flare color="#117fff" width={3.4}/><Flare color={blue} width={5.8} height={.044}/></group>
    <Wordmark stage={stage}/>
  </>;
}
