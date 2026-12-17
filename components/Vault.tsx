import { useLayoutEffect, useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { beat } from "./score";
import { Flare } from "./Flare";

const {PI,sin,cos}=Math;
const smooth=THREE.MathUtils.smoothstep;
const colors=["#ffae61","#77cdff"];

// Typographic tokens identify the two courses without claiming verification.
function lettering(i:number){
  const canvas=document.createElement("canvas");
  canvas.width=canvas.height=512;
  const c=canvas.getContext("2d")!;
  const ink=colors[i];
  const bg=c.createLinearGradient(0,0,512,512);
  bg.addColorStop(0,ink);bg.addColorStop(.38,i?"#133e80":"#843610");
  bg.addColorStop(.72,"#051425");bg.addColorStop(1,ink);
  c.fillStyle=bg;c.fillRect(0,0,512,512);
  c.translate(256,256);
  c.strokeStyle=ink;
  for(const r of [187,201,239]){
    c.lineWidth=r===201?5:2;
    c.beginPath();c.arc(0,0,r,0,PI*2);c.stroke();
  }
  c.fillStyle=ink;
  for(let k=0;k<72;k++){
    c.rotate(PI/36);c.fillRect(-2,-231,4,k%6?10:21);
  }
  c.textAlign="center";
  c.font="700 56px Arial";
  c.fillText(i?"OPENAI":"CLAUDE",0,-83);
  c.fillStyle="#fff";
  c.font="bold 152px Georgia";c.fillText("AI",0,54);
  c.font="700 44px Arial";c.fillText(i?"Foundations":"Fluency",0,121);
  const map=new THREE.CanvasTexture(canvas);
  map.anisotropy=4;
  map.colorSpace=THREE.SRGBColorSpace;
  return map;
}

function Medal({i}:{i:number}){
  const map=useMemo(()=>lettering(i),[i]);
  useEffect(()=>()=>map.dispose(),[map]);
  return <group>
    <mesh rotation-x={PI/2}><cylinderGeometry args={[.85,.85,.11,64]}/>
      <meshStandardMaterial color={colors[i]} metalness={.86} roughness={.15}/>
    </mesh>
    <mesh position-z={.059}><circleGeometry args={[.815,64]}/><meshBasicMaterial map={map} toneMapped={false}/></mesh>
    <mesh><torusGeometry args={[.855,.016,8,80]}/><meshBasicMaterial color={colors[i]}/></mesh>
    <group position-z={-.1}><Flare width={3.6} color={colors[i]}/></group>
  </group>;
}

function Leaf({index,stage}:{index:number;stage:RefObject<number>}){
  const mat=useRef<THREE.ShaderMaterial>(null!);
  const uniform=useMemo(()=>({angle:{value:0},arch:{value:0},level:{value:0},side:{value:1}}),[]);
  useFrame(()=>{
    if(Math.abs(stage.current-5)>.52)return;
    const u=mat.current.uniforms;
    const turning=index>=10;
    const f=turning?(beat()/4-(index-10)*.11+1)%1:Number(index%2);
    const bend=turning?smooth(f,.08,.86):f;
    u.angle.value=.088+bend*(PI-.176);
    u.arch.value=sin(PI*bend)*.48;
    u.level.value=turning?.214+.042*sin(PI*bend):.035+Math.floor(index/2)*.045;
    u.side.value=bend;
  });
  return <mesh frustumCulled={false}>
    <planeGeometry args={[1,1,30,5]}/>
    <shaderMaterial side={THREE.DoubleSide} uniforms={uniform} ref={mat}
      vertexShader={`
      uniform float angle,arch,level;
      varying vec2 paper;
      void main(){
        paper=uv;
        float x=uv.x;
        float a=angle+arch*(x-.49+.17*uv.y);
        vec3 p=vec3(cos(a)*x*2.08, level+sin(a)*x*2.08+.18*sin(x*3.14159), (uv.y-.5)*2.32);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`}
      fragmentShader={`
      uniform float side,level;
      varying vec2 paper;
      void main(){
        float x=paper.x, y=paper.y;
        vec3 ink=mix(vec3(.18,.67,1.),vec3(1.,.51,.18),side);
        vec3 page=mix(ink,vec3(.94,.99,1.),.68)*(.27+level*2.3+.25*sin(x*4.));
        float row=y*14.;
        float line=abs(fract(row)-.5);
        float aa=min(.4,.5*fwidth(row));
        float glyph=step(.13,x)*step(x,.87-.14*step(.6,sin(floor(row)*26.)))*step(.14,y)*step(y,.86)*(1.-smoothstep(.11-aa,.11+aa,line));
        page*=1.-glyph*.46;
        float edge=min(min(x,1.-x),min(y,1.-y));
        float width=.5*fwidth(edge);
        page=mix(ink,page,smoothstep(.014-width,.014+width,edge));
        gl_FragColor=vec4(page,1.);
      }`}/>
  </mesh>;
}

const sparks=168;
export function Vault({stage}:{stage:RefObject<number>}){
  const book=useRef<THREE.Group>(null!),medals=useRef<THREE.Group>(null!);
  const ink=useRef<THREE.InstancedMesh>(null!);
  const part=useMemo(()=>new THREE.Object3D(),[]);
  useLayoutEffect(()=>{
    const color=new THREE.Color();
    for(let j=0;j<sparks;j++)ink.current.setColorAt(j,color.set(colors[j%2]));
    ink.current.instanceColor!.needsUpdate=true;
  },[]);
  useFrame(()=>{
    const d=stage.current-5;
    if(Math.abs(d)>.51)return;
    const b=beat();
    const rise=smooth(-d,.04,.37);
    book.current.rotation.set(.38+.08*sin(b*PI/4),.19*sin(b*.48),.025*cos(b*.76));
      book.current.position.y=-1.53+.06*sin(b*.78)+rise*.83;
      book.current.scale.setScalar(1-.76*rise);
    medals.current.children.forEach((m,i)=>{
      const side=i*2-1, pulse=cos(b*PI/4)*side;
      const open=1-smooth(-d,.012+i*.055,.22+i*.06);
      m.position.set(side*(1.16+.12*pulse)*open,-1.02+open*(2.32+.23*pulse),.24+pulse*.32);
      m.rotation.set(.17*sin(b*.84),.29*pulse+(1-open)*PI*side,.055*sin(b*1.5+i));
      m.scale.setScalar(open*(1+pulse*.105));
    });
    for(let j=0;j<sparks;j++){
      const i=j%2, side=i*2-1;
      const f=(b/4+j*.618034)%1, a=f*PI*3+j*41+b*.45;
      const r=(.14+.74*sin(f*PI))*(.62+.38*sin(j*3.13));
      part.position.set(side*f*1.35+cos(a)*r,-1.16+f*2.64-rise,.15+sin(a)*r);
      part.rotation.set(0,a,side*-.48);
      const size=(.022+.021*cos(j))*sin(f*PI);
      part.scale.set(size,size*(j%9?1:4),size);
      part.updateMatrix();
      ink.current.setMatrixAt(j,part.matrix);
    }
    ink.current.instanceMatrix.needsUpdate=true;
  });
  return <>
    <group ref={book}>
      {[-1,1].map((s,i)=><group key={i} rotation-z={s*.095}>
        <mesh position-x={s*1.085}><boxGeometry args={[2.17,.116,2.5]}/>
          <meshStandardMaterial color="#09224d" metalness={.62} roughness={.29}/>
        </mesh>
        <mesh position={[s*1.086,.021,0]}><boxGeometry args={[2.188,.021,2.52]}/>
          <meshBasicMaterial color={colors[i]}/>
        </mesh>
      </group>)}
      {Array.from({length:13},(_,i)=><Leaf stage={stage} key={i} index={i}/>)}
      <group position={[0,.33,0]}><Flare color="#f9faff" width={2.3}/><Flare color="#ffb55c" width={4.4} height={.09}/></group>
    </group>
    <instancedMesh ref={ink} args={[undefined,undefined,sparks]} frustumCulled={false}>
      <octahedronGeometry/><meshBasicMaterial toneMapped={false}/>
    </instancedMesh>
    <group ref={medals}><Medal i={0}/><Medal i={1}/></group>
  </>;
}
