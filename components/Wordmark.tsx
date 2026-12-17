import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import paths from "./weswap.json";
import { beat } from "./score";

// Six closed contours extracted from the alpha of Sina's 1024 x 341 mark.
// Keep the counter in 'a'. Pivot each extrusion at its own centre.
function trace(){
  const contour=(i:number)=>paths[i].map(([x,y])=>new THREE.Vector2((x-512)*.00436,(169-y)*.00436));
  return [1,3,0,4,5,2].map(id=>{
    const shape=new THREE.Shape(contour(id));
    if(id===5)shape.holes.push(new THREE.Path(contour(6)));
    const geo=new THREE.ExtrudeGeometry(shape,{depth:.12,bevelSegments:3,bevelSize:.006,bevelThickness:.012});
    geo.computeBoundingBox();
    const center=geo.boundingBox!.getCenter(new THREE.Vector3());
    geo.translate(-center.x,-center.y,-center.z);
    return {geo,center};
  });
}

export function Wordmark({stage}:{stage:RefObject<number>}){
  const letters=useMemo(trace,[]);
  const group=useRef<THREE.Group>(null!);
  const finish=useMemo(()=>[0,1,2].map(i=>new THREE.ShaderMaterial({
    uniforms:{time:{value:0},steel:{value:Math.min(1,i)},swap:{value:Number(i===2)}},
    vertexShader:`varying vec3 p;void main(){
      p=position;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader:`varying vec3 p;uniform float time,steel,swap;
      void main(){
        float y=clamp(.47+p.y*1.38,0.,1.);
        float glint=exp(-abs(fract(time*.25)*3.-1.43-p.x-.29*p.y)*15.);
        float arrow=exp(-abs(fract(time*.5)*1.8-.9-p.x*sign(p.y))*12.);
        vec3 blue=mix(vec3(.02,.37,1.),vec3(.08,.95,1.),y);
        vec3 chrome=mix(vec3(.22,.37,.54),vec3(.89,.96,1.),.45+.46*sin(y*7.+1.9));
        chrome+=.28*y+swap*arrow*vec3(.26,.8,.99);
        gl_FragColor=vec4(mix(blue,chrome,steel)+glint*.63+pow(y,9.)*.53,1.);
      }`
  })),[]);
  useEffect(()=>()=>{letters.forEach(l=>l.geo.dispose());finish.forEach(m=>m.dispose());},[letters,finish]);
  useFrame(()=>{
    const d=stage.current-4;
    if(Math.abs(d)>.56)return;
    const t=beat(), r=group.current;
    finish.forEach(m=>m.uniforms.time.value=t);
    r.position.set(0,.045*Math.sin(t*1.57),.95+.11*Math.cos(t*1.57));
    r.rotation.y=.13*Math.sin(t*.785);
    r.children.forEach((letter,i)=>{
      const {center}=letters[i];
      const side=i<3?-1:1;
      const opening=THREE.MathUtils.smoothstep(Math.abs(d),.025+.015*Math.abs(i-2),.29+.021*i);
      const flip=Math.max(0,Math.sin((t-i*.18)*Math.PI/8))**32;
      letter.position.copy(center);
      const angle=i*Math.PI/3+side*opening*1.23;
      letter.position.x+=(2.08*Math.cos(angle)-center.x)*opening;
      letter.position.y+=(1.62*Math.sin(angle)-center.y)*opening;
      letter.position.z+=flip*.24-opening*1.58;
      letter.rotation.set(side*opening*3.4+flip*.29,side*opening*2.2,side*opening*.64);
      letter.scale.setScalar(1-opening*.77);
    });
  });
  return <group ref={group}>{letters.map(({geo},i)=>
    <mesh key={i} geometry={geo}>
      <primitive attach="material-0" object={finish[i===2?2:Number(i>1)]}/>
      <meshStandardMaterial attach="material-1" color={i<2?"#0085fe":"#759ab9"} emissive={i<2?"#052670":"#071529"} metalness={.75} roughness={.23}/>
    </mesh>)}</group>;
}
