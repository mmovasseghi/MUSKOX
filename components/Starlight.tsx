import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { beat } from "./score";

// One point buffer draws independent comet tails. Depth changes apparent
// size and parallax. Scroll drives the path, the score drives the glints.
export function Starlight({stage,mobile}:{stage:RefObject<number>,mobile:boolean}){
  const shader=useRef<THREE.ShaderMaterial>(null!);
  const points=useRef<THREE.Points>(null!);
  const stars=useMemo(()=>{
    const count=mobile?2800:5300;
    const p=new Float32Array(count*3);
    for(let i=0;i<count;i++){
      p[i*3]=i/count;
      p[i*3+1]=(i*.61803399)%1;
      p[i*3+2]=(i*.754877666)%1;
    }
    return new THREE.BufferGeometry().setAttribute("position",new THREE.BufferAttribute(p,3));
  },[mobile]);
  const values=useMemo(()=>({phase:{value:0},time:{value:0},aspect:{value:1},px:{value:1}}),[]);
  useFrame(({size,gl})=>{
    const u=shader.current.uniforms;
    const s=stage.current;
    points.current.visible=Math.abs(s-Math.round(s))>.065||s<.5||Math.abs(s-2)<.5||s>5.5;
    u.phase.value=s;
    u.time.value=beat();
    u.aspect.value=size.width/size.height;
    u.px.value=gl.getPixelRatio();
  });
  return <points ref={points} geometry={stars} renderOrder={7} frustumCulled={false}>
    <shaderMaterial uniforms={values} ref={shader} depthTest={false} depthWrite={false} transparent
      premultipliedAlpha blending={THREE.AdditiveBlending}
      vertexShader={`
        uniform float phase,time,aspect,px;
        varying vec3 light;
        void main(){
          float shot=floor(phase+.5);
          float edge=floor(phase);
          float f=fract(phase), d=abs(.5-f);
          float blend=1.-smoothstep(.11,.43,d);
          float side=mod(float(gl_VertexID),2.)*2.-1.;
          float tail=position.x, spark=position.y, seed=position.z;
          float depth=2.*seed-1.;
          float mobile=step(aspect,1.);
          float scale=min(.42,aspect*.32);
          vec2 anchor=mix(vec2(.707,.5),vec2(.5,.706),mobile);
          vec2 origin=(anchor-.5)*vec2(aspect,1.);
          vec3 ice=vec3(.21,.82,1.);
          vec3 warm=vec3(1.,.49,.13);
          vec3 color=side<0.?ice:vec3(.76,.94,1.);
          vec2 p=vec2(0.);
          float alpha=0.;
          float u=time*.3927-tail*3.2;
          if(shot==0.){
            // Snow picked up by a slow crosswind on each eighth beat.
            float age=fract(time/8.)-tail*.39;
            p=vec2((.59-age*1.47)*aspect,-.117+side*.027+.119*sin(age*6.2));
            alpha=.44*smoothstep(.0,.18,age)*(1.-smoothstep(.56,.84,age));
          } else if(shot==2.){
            p=origin+side*scale*vec2(cos(u)*.71,.43*sin(u)+.11*sin(2.*u));
            alpha=.55;
          } else if(shot==6.){
            // Interlaced arcs meet around the final crest.
            p=origin+scale*vec2(.68*cos(u*2.),side*.61*sin(u));
            alpha=.88;
            if(side>0.)color=vec3(.65,.47,1.);
          }
          float t=clamp((f-.085)*1.29,0.,1.)-tail*.53;
          float a=6.2832*t;
          vec2 trail=vec2((t-.5)*aspect,side*.34*sin(a));
          if(edge<1.)trail=vec2((t-.5)*aspect*1.65,side*.18+.26*sin(a*1.28));
          else if(edge<2.)trail=vec2(side*(.64-t)*aspect,.28*cos(a*1.6));
          else if(edge<3.)trail=vec2(side*.35*sin(a*1.6),t*1.6-.84);
          else if(edge<4.)trail=vec2(side*.44*cos(a),.38*side*sin(a));
          else if(edge<5.)trail=vec2((t-.5)*aspect*1.4,side*(t-.46)*.97);
          else trail=vec2(side*(.22+.18*sin(a)),t*1.6-.78);
          if(mobile>.5&&edge<2.){
            // Follow the two streams of frost through the upper frame.
            if(edge<1.)trail=vec2(side*aspect*.38*cos(a+.42),.18+.29*sin(a));
            else trail=vec2(side*aspect*(.48-.52*t),.14+.21*sin(t*3.14159));
          }
          if(edge>=2.&&edge<5.&&side>0.)color=mix(color,warm,blend);
          p=mix(p,trail,blend);
          p+=vec2(spark-.5,depth)*(.002+.093*tail*tail)*(.55+.45*sin(seed*61.));
          p*=1.+depth*tail*.07;
          alpha=mix(alpha,.89,blend)*pow(1.-tail,1.58);
          float pulse=.78+.22*cos(time*6.2832-tail*23.);
          light=color*alpha*pulse*(.36+.64*spark);
          gl_Position=vec4(p*2./vec2(aspect,1.),0.,1.);
          gl_PointSize=px*(1.3+2.*seed+exp(-tail*109.)*21.);
        }`}
      fragmentShader={`varying vec3 light;void main(){
        float r=length(gl_PointCoord-.5);
        float f=pow(max(0.,1.-r*2.),2.);
        gl_FragColor=vec4(light*f,.14*light.b*f);
      }`}/>
  </points>;
}
