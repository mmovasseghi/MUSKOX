import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// Thin fragments in a crosswind, with a wider vortex around the signature.
// Absolute scroll depth drives travel so reversing a shot retraces the ice.
export function Drift({stage,mobile}:{stage:RefObject<number>,mobile:boolean}){
  const ref=useRef<THREE.InstancedMesh>(null!);
  const dummy=useMemo(()=>new THREE.Object3D(),[]);
  const total=mobile?78:164;
  const shards=useMemo(()=>Array.from({length:total},(_,j)=>{
    const u=(j*.761217)%1;
    return {
      width:.018+.12*u**5,
      x:(u-.5)*1.8,
      y:Math.cos(j*72)*4,
      z:(j*.13747+.127*Math.sin(j*43)+1)%1
    };
  }),[total]);
  useFrame(({clock,size})=>{
    const s=stage.current,t=clock.elapsedTime;
    const phase=s%1;
    const gust=Math.sin(Math.PI*phase)**4;
    const orbit=1-THREE.MathUtils.smoothstep(Math.abs(s-2),.08,.65);
    const m=ref.current;
    m.visible=gust+orbit>.001;
    if(!m.visible)return;
    const w=size.width/size.height*6.142;
    const scale=mobile?Math.min(w*.144,.41):Math.min(w*.073,.8);
    const dx=phase-.5, sign=Math.floor(s)%2?1:-1;
    const x=mobile?0:w*.207,y=mobile?1.24:0;
    for(let j=0;j<total;j++){
      const a=j*2.39996+.22*t;
      const shard=shards[j],z=shard.z;
      const radius=2.94+.87*Math.sin(t*.69+j*38)+.84*z;
      const size=shard.width*scale;
      const f=phase*.69+z*.58-.14;
      dummy.position.set(
        THREE.MathUtils.lerp(x+Math.cos(a)*radius*scale,shard.x*w+dx*sign*10,gust),
        THREE.MathUtils.lerp(y+Math.sin(a)*radius*.71*scale,shard.y+dx*5,gust),
        THREE.MathUtils.lerp(Math.sin(a*3)*.62,-6+f*13.6,gust)
      );
      // Phase wraps at the mark. Blend into a continuous orbit before then.
      dummy.rotation.set(t+j,t*.7+2*j,a+THREE.MathUtils.lerp(sign*f,z,orbit)*3.6);
      dummy.scale.set(.56,1.66+.65*z,.44).multiplyScalar(size*(orbit+gust*4));
      dummy.updateMatrix();
      m.setMatrixAt(j,dummy.matrix);
    }
    m.instanceMatrix.needsUpdate=true;
  });
  return <instancedMesh ref={ref} args={[undefined,undefined,total]} frustumCulled={false}>
    <octahedronGeometry args={[1,0]}/>
    <meshStandardMaterial metalness={.53} roughness={.14} color="#9cdfff" emissive="#205890" flatShading/>
  </instancedMesh>;
}
