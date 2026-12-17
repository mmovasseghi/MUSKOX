import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function turbulence(){
  const bytes=new Uint8Array(128*128);
  let seed=81;
  for(let i=0;i<bytes.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    bytes[i]=seed>>>24;
  }
  const texture=new THREE.DataTexture(bytes,128,128,THREE.RedFormat);
  texture.wrapS=texture.wrapT=THREE.RepeatWrapping;
  texture.minFilter=texture.magFilter=THREE.LinearFilter;
  texture.needsUpdate=true;
  return texture;
}

// Lens-space spindrift. Each cut traverses a different axis, lit by the
// winter sky, aurora or reactor. In the settled shot the fog hugs the ground.
export function Weather({stage}:{stage:RefObject<number>}){
  const ref=useRef<THREE.ShaderMaterial>(null!);
  const values=useMemo(()=>({noiseMap:{value:turbulence()},s:{value:0},t:{value:0},aspect:{value:1}}),[]);
  useEffect(()=>()=>values.noiseMap.value.dispose(),[values]);
  useFrame(({clock,size})=>{
    const u=ref.current.uniforms;
    u.s.value=stage.current;
    u.t.value=clock.elapsedTime;
    u.aspect.value=size.width/size.height;
  });
  return <mesh frustumCulled={false} renderOrder={5}>
    <planeGeometry args={[2,2]}/>
    <shaderMaterial ref={ref} depthTest={false} depthWrite={false} transparent uniforms={values}
      vertexShader={`
        uniform float aspect,s;
        varying vec2 v;
        void main(){
          v=uv;
          // Outside the sweep, the ground band is the entire non-zero
          // support of the fog. Preserve its screen UVs and skip empty tiles.
          if(s==floor(s)){
            float horizontal=step(1.,aspect);
            float land=mix(.138,.236,horizontal);
            float center=mix(.708,.5,horizontal)-land;
            v.y=center+(uv.y-.5)*1.64*land;
          }
          gl_Position=vec4(v*2.-1.,0.,1.);
        }`}
      fragmentShader={`
        uniform float aspect,s,t;
        uniform sampler2D noiseMap;
        varying vec2 v;
        float fog(vec2 p){
          vec2 q=p/128.;
          float r=texture2D(noiseMap,q).r*.52;
          q=mat2(1.8,-1.2,1.2,1.8)*q;
          r+=texture2D(noiseMap,q+vec2(.21,-.06*t/128.)).r*.27;
          r+=texture2D(noiseMap,2.45*q+.5).r*.14;
          return r+texture2D(noiseMap,5.7*q).r*.07;
        }
        void main(){
          float chapter=floor(s+.5);
          float a=floor(s)*2.38+.46;
          float p=fract(s)-.5;
          float gust=pow(max(0.,cos(3.141593*p)),5.);
          float horizontal=step(1.,aspect);
          vec2 center=mix(vec2(.5,.708),vec2(.707,.5),horizontal);
          vec2 q=(v-center)*vec2(aspect,1.);
          float land=mix(.138,.236,horizontal);
          float ground=1.-smoothstep(.0,land*.81,abs(q.y+land));
          float strength=ground*(1.-smoothstep(.08,.54,length(q*vec2(1.,.33))));
          if(chapter==4.)strength*=.16;
          strength*=mix(.16,1.,smoothstep(.16,.79,s));
          if(gust+strength<.003)discard;
          vec2 dir=vec2(cos(a),sin(a));
          float drift=0.;
          if(strength>.001){
            float mist=fog((q+vec2(t*.056,0.))*vec2(5.,18.)+vec2(0.,t*.13));
            drift=strength*smoothstep(.33,.77,mist);
          }
          vec3 shade=vec3(.47,.74,.96);
          shade=mix(shade,vec3(.37,.72,1.),1.-smoothstep(.14,.85,abs(s-1.)));
          if(chapter==3.)shade=vec3(.34,.87,.89);
          // With no camera sweep only the ground fog contributes.
          if(gust<.0001){gl_FragColor=vec4(shade,drift*.41);return;}
          vec2 sweep=(v-.5)*vec2(aspect,1.);
          vec2 x=vec2(dot(sweep,dir),dot(sweep,vec2(-dir.y,dir.x)));
          float f=fog(vec2(x.x*4.-p*9.,x.y*5.)+vec2(0.,t*.29));
          float light=1.-smoothstep(0.,.85,abs(x.x-p*3.+.6*(f-.5)));
          vec3 ice=mix(vec3(.085,.23,.39),vec3(.69,.92,1.),smoothstep(.19,.88,f));
          if(a<3.)ice+=vec3(.05,.16,.32)*light;
          else if(a<7.)ice+=vec3(.0,.23,.14)*light;
          // A rising curtain of light follows the ascent. The next cut
          // follows two crossing spectral bands into the vault.
          if(a>7.&&a<9.){
            float ribbon=x.y+sin(x.x*3.+p*7.)*.21-p*1.6;
            float curtain=exp(-abs(ribbon)*5.)*(.42+.58*f);
            ice=ice*.49+vec3(.08,1.,.87)*curtain*1.6;
          } else if(a>9.&&a<11.){
            float spectral=sweep.y-p*2.;
            vec3 hot=vec3(1.,.44,.10)*exp(-abs(spectral+sweep.x*.36)*7.);
            vec3 cold=vec3(.15,.58,1.)*exp(-abs(spectral-sweep.x*.36)*7.);
            ice=ice*.36+1.75*(hot+cold);
          } else if(a>11.){
            ice*=vec3(.79,.74,1.18);
          }
          ice+=light*light*.19;
          float veil=gust*(.29+.65*light)*smoothstep(.11,.63,f)*(.39+.61*smoothstep(.02,.24,min(v.y,1.-v.y)));
          // Leave some contrast in the eye of the storm for the twin streams.
          if(aspect<1.&&s<2.)veil*=.62+.24*smoothstep(.02,.44,length(q));
          gl_FragColor=vec4(mix(shade,ice,gust),min(.94,veil+drift*.41));
        }`}/>
  </mesh>;
}
