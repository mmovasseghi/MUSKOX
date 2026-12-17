"use client";
import { memo, useEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { Signature, Exchange } from "./Artifacts";
import { Ascent } from "./Ascent";
import { Vault } from "./Vault";
import { Weather } from "./Weather";
import { Instinct } from "./Instinct";
import { Starlight } from "./Starlight";
import { beat as audioBeat } from "./score";
import { Drift } from "./Drift";
import { cameraPose, smooth, subjectOffset } from "./choreography";

type Props = {stage: RefObject<number>, reveal: RefObject<number>, onFailure:()=>void, onReady:()=>void};

// Keep input and text moving on slow GPUs. Never queue a third frame
// behind two unfinished ones. The next draw uses the newest camera pose.
function FrameQueue({stage,reveal}:Pick<Props,"stage"|"reveal">){
  const pending=useRef<WebGLSync[]>([]);
  const gl=useThree(state=>state.gl);
  useEffect(()=>{
    const context=gl.getContext() as WebGL2RenderingContext;
    const queue=pending.current;
    return ()=>{for(const fence of queue.splice(0))context.deleteSync(fence);};
  },[gl]);
  const stats=useRef({frames:0,elapsed:0,fast:0});
  useFrame(({scene,camera,setDpr,size},dt)=>{
    const context=gl.getContext() as WebGL2RenderingContext;
    const queue=pending.current;
    const sample=stats.current;
    if(!document.hidden)sample.elapsed+=Math.min(dt,.25);
    if(queue.length>=2){
      if(context.clientWaitSync(queue[0],0,0)===context.TIMEOUT_EXPIRED)return;
      context.deleteSync(queue.shift()!);
    }
    // Only count frames submitted to the GPU. A busy fence can otherwise
    // look like 60 fps and raise resolution during a heavy shot.
    sample.frames++;
    if(sample.elapsed>1.4 && Number.isInteger(stage.current) && reveal.current===1){
      const dpr=gl.getPixelRatio(),fps=sample.frames/sample.elapsed;
      const portrait=size.width<=size.height;
      const min=portrait?.85:1, max=portrait?1.5:1.55;
      sample.fast=fps>56?sample.fast+1:0;
      if(fps<46&&dpr>min)setDpr(Math.max(min,dpr-(fps<30?.35:.2)));
      else if(sample.fast>=3&&dpr<max&&dpr<window.devicePixelRatio){
        setDpr(Math.min(max,window.devicePixelRatio,dpr+.1));
        sample.fast=0;
      }
      sample.frames=sample.elapsed=0;
    }
    gl.render(scene,camera);
    const fence=context.fenceSync(context.SYNC_GPU_COMMANDS_COMPLETE,0);
    if(fence)queue.push(fence);
  },1);
  return null;
}
function Flurry({mobile,stage}:{mobile:boolean,stage:RefObject<number>}) {
  const snow=useMemo(()=>{
    const count=mobile?420:1170;
    const attrs=Float32Array.from({length:count*3},()=>Math.random());
    return new THREE.BufferGeometry().setAttribute("position",new THREE.BufferAttribute(attrs,3));
  },[mobile]);
  const material=useRef<THREE.ShaderMaterial>(null!);
  const uniforms=useMemo(()=>({t:{value:0},px:{value:1},arrival:{value:1},rush:{value:0},muzzle:{value:new THREE.Vector2()},span:{value:1}}),[]);
  useFrame(({gl,size})=>{
    const shader=material.current.uniforms;
    shader.t.value=audioBeat()*.75;
    shader.px.value=gl.getPixelRatio();
    const s=stage.current;
    shader.rush.value=Math.sin(Math.PI*s)**4;
    shader.arrival.value=1-THREE.MathUtils.smoothstep(s,0,.35);
    const frameH=size.height*(mobile?.69:1);
    const h=Math.max(frameH,size.width*941/1672), w=h*1672/941;
    const align=mobile?.76:size.width/size.height<=1.4?.37:.4;
    const x=(size.width-w)*align+w*.636;
    const y=(frameH-h)*(mobile?.42:.46)+h*.656;
    shader.muzzle.value.set(x/size.width,1-y/size.height);
    shader.span.value=Math.min(size.width,size.height)*gl.getPixelRatio();
  });
  return <points renderOrder={6} geometry={snow} frustumCulled={false}>
    <shaderMaterial ref={material} transparent depthWrite={false} depthTest={false} uniforms={uniforms}
      vertexShader={`
        uniform float t, px, arrival, span, rush;
        uniform vec2 muzzle;
        varying float fog;
        varying float strength;
        void main(){
          float depth=pow(position.z,4.);
          float speed=.022+.1*depth;
          float blow=pow(.5+.5*cos(t*1.0472),5.)*arrival;
          vec2 drift=vec2(-1.4,-.96)*t*speed;
          drift+=vec2(-.28,.11)*depth*blow;
          drift.x+=.014*sin(t*1.1+position.y*50.);
          gl_Position=vec4((fract(position.xy+drift)-.5)*2.1,0.,1.);
          gl_PointSize=px*(1.3+11.*depth)*(1.+rush*1.8);
          strength=(.21+.29*depth+rush*.38+blow*.23)*(.7+.3*sin(t+position.x*500.));
          fog=0.;
          // Individual translucent puffs disperse downwind on each breath.
          if(gl_VertexID<72) {
            if(arrival<=0.){gl_Position=vec4(2.,2.,0.,1.);return;}
            fog=1.;
            float age=fract(t/6.+position.x*.27);
            float side=mod(float(gl_VertexID),2.)*2.-1.;
            vec2 turbulence=vec2(sin(t*2.+position.z*140.),cos(t*1.6+position.y*50.));
            vec2 pos=muzzle+vec2(side*.034,-.012);
            pos+=vec2(-.18*age,-.17*age+.205*age*age)+turbulence*age*.047;
            gl_Position=vec4(pos*2.-1.,0.,1.);
            gl_PointSize=span*(.026+.26*age)*(.7+.5*position.z);
            strength=arrival*.031*smoothstep(.0,.18,age)*(1.-smoothstep(.2,.76,age));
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

function Scene({stage,reveal,onFailure,onReady}: Props) {
  const {size,gl,scene,camera}=useThree();
  useEffect(()=>{
    let disposed=false;
    const frame=requestAnimationFrame(async()=>{
      try{
        if(gl.extensions.has("KHR_parallel_shader_compile"))await gl.compileAsync(scene,camera);
        if(disposed)return;
        // Compile alone leaves buffer uploads until the first swipe.
        const hidden:THREE.Object3D[]=[];
        const rect=gl.getScissor(new THREE.Vector4()), scissor=gl.getScissorTest();
        scene.traverse(obj=>{if(!obj.visible){hidden.push(obj);obj.visible=true;}});
        try{
          // Exercise actual fragments at the centre of the model. A corner
          // scissor misses the head, leaving first-use work for the swipe.
          gl.setScissor(size.width*.5-12,size.height*.5-12,24,24);
          gl.setScissorTest(true);
          gl.render(scene,camera);
        }finally{
          hidden.forEach(obj=>{obj.visible=false;});
          gl.setScissor(rect);
          gl.setScissorTest(scissor);
        }
        const ctx=gl.getContext() as WebGL2RenderingContext;
        const fence=ctx.fenceSync(ctx.SYNC_GPU_COMMANDS_COMPLETE,0);
        const check=()=>{
          if(!disposed&&fence&&ctx.clientWaitSync(fence,0,0)===ctx.TIMEOUT_EXPIRED){
            requestAnimationFrame(check);
            return;
          }
          if(fence)ctx.deleteSync(fence);
          if(!disposed)onReady();
        };
        requestAnimationFrame(check);
      }catch{if(!disposed)onFailure();}
    });
    return ()=>{disposed=true;cancelAnimationFrame(frame);};
  },[gl,scene,camera,onReady,onFailure]);
  const mobile=size.width<=size.height;
  const rig=useRef<THREE.Group>(null!);
  const hero=useRef(0),ox=useRef(0);
  const aim=useRef(new THREE.Vector2());
  const tilt=useMemo(()=>new THREE.Vector2(),[]);
  useEffect(()=>{
    const move=(e:PointerEvent)=>{if(e.pointerType!=="touch")aim.current.set(e.clientX/innerWidth-.5,e.clientY/innerHeight-.5);};
    const canvas=gl.domElement;
    canvas.addEventListener("webglcontextlost",onFailure);
    window.addEventListener("pointermove",move);
    return ()=>{window.removeEventListener("pointermove",move);canvas.removeEventListener("webglcontextlost",onFailure);};
  },[gl,onFailure]);
  useFrame(({camera,clock},dt)=>{
    const s=stage.current, t=clock.elapsedTime, i=Math.round(s), distance=s-i;
    const build=reveal.current;
    const d=subjectOffset(distance,build);
    const exit=1-smooth((Math.abs(distance)-.3)/.2);
    hero.current=i>=2&&build>0?i+d:0;
    ox.current=i===1&&build>0?1+d*(mobile?1.24:1.04):0;
    const h=6.142,w=h*size.width/size.height;
    const short=mobile&&size.height<735;
    const x=mobile?0:w*.207, y=mobile?h*(i===5||i===6?(short?.259:.229):i===3?.176:.204):0;
    const scale=mobile?Math.min(w*.153,h*(i===5?(short?.049:.058):.069)):Math.min(w*.073,h*.13);
    tilt.lerp(aim.current,1-Math.exp(-dt*4));
    const pose=cameraPose(s,mobile,x);
    camera.position.set(pose.x,pose.y,pose.z);
    camera.rotation.z=pose.roll;
    const group=rig.current;
    group.position.set(x,y+scale*.064*Math.sin(t*1.26),0);
    group.scale.setScalar(scale);
    group.rotation.set(.09*tilt.y+(mobile?.11:0),-Math.atan(x/8)+.12*tilt.x,.015*Math.sin(t*.72));
    group.children.forEach((obj,k)=>{
      obj.visible=build>0 && (k+2===i||(k===0&&i===6));
      if(!obj.visible) return;
      const entry=1-smooth(build);
      const leaving=1-exit;
      // Let the individual parts do the building at nearly their final
      // scale. A short light-up at the start prevents a hard visibility cut.
      const size=smooth(build/.19)*(1-.14*entry)*exit;
      obj.scale.setScalar(size*(i===6?.81:1));
      obj.rotation.set(.06*Math.sin(t*.84)+entry*.085,
        Math.sin(t*.63)*.11+entry*(i===4?-.26:.14)+leaving*.36,
        (entry-leaving)*(i===4?.08:-.04));
      obj.position.set(0,-entry*.13,-.52*entry+leaving*.5);
    });
  },-1);
  return <>
    <Environment frames={1} resolution={64}>
      <Lightformer intensity={7} position={[0,4,0]} rotation-x={Math.PI/2} scale={[9,3,1]}/>
      <Lightformer intensity={5} color="#52baff" position={[-4,1,0]} rotation-y={Math.PI/2} scale={[2,8,1]}/>
      <Lightformer intensity={7} position={[4,0,0]} rotation-y={-Math.PI/2} scale={[1,7,1]}/>
      <Lightformer intensity={3} color="#98ddff" position={[0,-1,-4]} scale={[10,2,1]}/>
    </Environment>
    <ambientLight intensity={.74}/>
    <directionalLight position={[-2,4,5]} intensity={2.2} color="#d4f5ff"/>
    <directionalLight position={[3,1,-2]} intensity={4} color="#31abff"/>
    <group ref={rig}>
      <group><Signature stage={hero}/></group>
      <group><Ascent stage={hero}/></group>
      <group><Exchange stage={hero}/></group>
      <group><Vault stage={hero}/></group>
    </group>
    <Instinct stage={ox} tilt={tilt} mobile={mobile}/>
    <Drift stage={stage} mobile={mobile}/>
    <Weather stage={stage}/>
    <Starlight stage={stage} mobile={mobile}/>
    <Flurry mobile={mobile} stage={stage}/>
  </>;
}

function World(props:Props){
  const touch=useMemo(()=>navigator.maxTouchPoints>0,[]);
  return <Canvas camera={{position:[0,0,8],fov:42}} dpr={touch?[1,1.15]:[1,1.55]} gl={{alpha:true,antialias:!touch,powerPreference:"high-performance"}}>
      <Scene {...props}/>
      <FrameQueue stage={props.stage} reveal={props.reveal}/>
    </Canvas>;
}

export default memo(World);
