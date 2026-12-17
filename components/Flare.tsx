import { useMemo } from "react";
import * as THREE from "three";

export function Flare({color,width,height=width}:{color:string,width:number,height?:number}){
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
