import { useLayoutEffect, useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { beat } from "./score";
import { Flare } from "./Flare";

const length=72, count=length*2;
const {sin,cos,PI}=Math;
const {smoothstep}=THREE.MathUtils;
const colors=["#6bfff4","#ffbc64"];

// Two staircases share a summit. Calculate tangent and heading in the XZ
// plane, so each tread stays crosswise as the two flights wind together.
function path(p:THREE.Vector3,f:number,arm:number,b:number){
  const turn=b*PI/16+PI*arm;
  const a=turn+f*(PI*3.27+.62*sin(b*PI/8));
  const r=(1.75-.7*f)*(1-smoothstep(f,.69,1))+.17;
  p.set(r*cos(a),-2.13+f*3.72+.074*sin(12*f-b*PI/2),r*sin(a)-.41*f);
}

function CodeGate({stage}:{stage:RefObject<number>}){
  const portal=useRef<THREE.Group>(null!);
  useFrame(()=>{
    if(Math.abs(stage.current-3)>.52)return;
    const b=beat();
    portal.current.rotation.y=.27*sin(b*PI/4);
    portal.current.children[0].rotation.z=b*PI/4;
    const light=1-smoothstep(3-stage.current,.01,.17);
    portal.current.scale.setScalar(light*(1+.05*cos(b*2*PI)));
  });
  return <group ref={portal} position={[0,2.21,.014]}>
    <group>
      {[0,1,2].map(i=><mesh key={i} rotation-z={i*2*PI/3}>
        <torusGeometry args={[.73,.017,6,42,1.75]}/><meshBasicMaterial color={colors[i%2]}/>
      </mesh>)}
    </group>
    <mesh><circleGeometry args={[.59,56]}/><meshBasicMaterial color="#032233"/></mesh>
    {[-1,1].flatMap(x=>[-1,1].map(y=><mesh key={x+"-"+y} position={[x*.32,y*.09,.033]} rotation-z={-x*y*.77}>
      <boxGeometry args={[.29,.055,.054]}/><meshBasicMaterial color="#e6ffff"/>
    </mesh>))}
    <mesh position-z={.04} rotation-z={-.36}><boxGeometry args={[.052,.59,.06]}/><meshBasicMaterial color="#8cffff"/></mesh>
    <group position-z={-.3}><Flare width={3.6} color="#22ffdc"/><Flare width={6} height={.084} color="#acfff3"/></group>
  </group>;
}

export function Ascent({stage}:{stage:RefObject<number>}){
  const stairs=useRef<THREE.InstancedMesh>(null!),rims=useRef<THREE.InstancedMesh>(null!);
  const comets=useRef<THREE.InstancedMesh>(null!),runners=useRef<THREE.Group>(null!);
  const step=useMemo(()=>new RoundedBoxGeometry(1.04,.073,.242,2,.018),[]);
  useEffect(()=>()=>step.dispose(),[step]);
  // Allocate instanceColor before the hidden shader warm-up so the
  // first visible frame uses the already compiled instanced program.
  useLayoutEffect(()=>{
    const white=new THREE.Color();
    for(const ref of [stairs,rims,comets])ref.current.setColorAt(0,white);
  },[]);
  const calc=useMemo(()=>({part:new THREE.Object3D(),ahead:new THREE.Vector3(),color:new THREE.Color()}),[]);
  useFrame(()=>{
    const d=stage.current-3;
    if(Math.abs(d)>.51)return;
    const {part,ahead,color}=calc;
    const b=beat();
    for(let i=0;i<count;i++){
      const arm=Number(i>=length),f=(i%length)/(length-1);
      const pulse=(b/8+arm*.5)%1;
      const wave=Math.exp(-(((f-pulse)*17)**2));
      const open=1-smoothstep(-d,.02+.18*(1-f),.25+.23*(1-f));
      const fly=smoothstep(d,.04+.18*f,.27+.18*f);
      path(part.position,f,arm,b);
      path(ahead,f+.001,arm,b);
      ahead.sub(part.position);
      const loose=1-open+fly;
      // Wind each tread from the central shaft into its final radius.
      const radius=.14+.86*open;
      part.position.x*=radius;
      part.position.z*=radius;
      part.position.y+=.48*(fly+open-1)+wave*.073;
      part.rotation.set(loose*PI,Math.atan2(ahead.x,ahead.z)+loose*PI,.11*sin(f*13+b*.5)+loose*2.4);
      const size=(1-.45*f)*open*(1-fly);
      part.scale.set((1+wave*.18)*size,size,size*(1.25-.55*f));
      part.updateMatrix();
      stairs.current.setMatrixAt(i,part.matrix);
      stairs.current.setColorAt(i,color.set(arm?"#906743":"#387785").multiplyScalar(.78+wave));
      part.translateY(.043*size);
      part.scale.y*=.18;
      part.scale.z*=.95;
      part.updateMatrix();
      rims.current.setMatrixAt(i,part.matrix);
      rims.current.setColorAt(i,color.set(colors[arm]).multiplyScalar(.32+.26*sin(f*24-b*.8)+2.5*wave));
      const tail=(i%length)/(length-1);
      path(part.position,pulse-tail*.159,arm,b);
      part.position.y+=.21;
      part.scale.setScalar((tail===0?.104:.048)*(1-tail)*smoothstep(pulse-tail*.159,0,.03)*(1-smoothstep(pulse,.94,1)));
      if(!tail)runners.current.children[arm].position.copy(part.position);
      part.updateMatrix();
      comets.current.setMatrixAt(i,part.matrix);
      comets.current.setColorAt(i,color.set(tail===0?"#ffffff":colors[arm]));
    }
    for(const m of [stairs.current,rims.current,comets.current]){
      m.instanceMatrix.needsUpdate=true;
      if(m.instanceColor)m.instanceColor.needsUpdate=true;
    }
  });
  return <group rotation-x={.19}>
    <instancedMesh ref={stairs} args={[step,undefined,count]} frustumCulled={false}>
      <meshStandardMaterial metalness={.78} roughness={.21}/>
    </instancedMesh>
    <instancedMesh ref={rims} args={[undefined,undefined,count]} frustumCulled={false}>
      <boxGeometry args={[1.045,.072,.245]}/>
      <shaderMaterial toneMapped={false}
        vertexShader={`varying vec3 tint;varying vec2 face;
          void main(){
            tint=instanceColor;
            face=uv;
            gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
          }`}
        fragmentShader={`varying vec3 tint;varying vec2 face;
          void main(){
            vec2 edge=min(face,1.-face);
            float rim=1.-smoothstep(.0,1.2,min(edge.x/max(fwidth(face.x),.0001),edge.y/max(fwidth(face.y),.0001)));
            gl_FragColor=vec4(tint*(.76+.24*face.y)+rim*(tint+.16),1.);
            #include <colorspace_fragment>
          }`}/>
    </instancedMesh>
    <instancedMesh ref={comets} args={[undefined,undefined,count]} frustumCulled={false}>
      <sphereGeometry args={[1,8,6]}/><meshBasicMaterial toneMapped={false}/>
    </instancedMesh>
    <group ref={runners}>{colors.map(c=><group key={c}><Flare width={1.65} color={c}/><Flare width={2.85} height={.064} color={c}/></group>)}</group>
    <mesh position-y={-.23}><cylinderGeometry args={[.006,.013,3.89,8]}/><meshBasicMaterial color="#8cfffb"/></mesh>
    <Flare width={.47} height={5.6} color="#21ffce"/>
    <CodeGate stage={stage}/>
  </group>;
}
