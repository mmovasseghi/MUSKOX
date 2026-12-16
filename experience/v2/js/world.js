/** MUSKOX Arctic World Engine — original procedural scenery, no tunnel. */
import * as THREE from '../vendor/three.module.js';
import { createMuskOx } from './creature.js';
import { createEmblem } from './emblem.js';

const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const smooth=x=>{x=clamp(x);return x*x*(3-2*x)};
function fract(x){return x-Math.floor(x)}
function hash(x){return fract(Math.sin(x*93.817+21.617)*43758.5453)}
function hills(x,z){
 let v=Math.sin(x*.031+1.5*Math.cos(z*.06))*1.25+Math.cos(z*.057+x*.025)*1.06;
 v+=Math.sin(x*.12-z*.085)*.30+Math.cos(x*.21+z*.13)*.15;
 return v*.48;
}
function terrain(sizeX,sizeZ){
 const g=new THREE.PlaneGeometry(sizeX,sizeZ,290,95);g.rotateX(-Math.PI/2);
 const pos=g.attributes.position;
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i);
  const offset=hills(x,z);
  pos.setY(i,offset+(Math.cos(x*.045+z*.017)*.17));
 }
 g.computeVertexNormals();return g;
}
function mountainRidge(xOffset,zBase,spread,height,seed,color){
 // Authored sweeping rock mass: five facing strips, carved ridge line and granular snow caps.
 const slices=240, strips=5, vertices=[],colors=[],indices=[];
 const c0=new THREE.Color(color), dark=new THREE.Color(0x071d30),snow=new THREE.Color(0xd6eff7);
 for(let i=0;i<=slices;i++){
  const t=i/slices, x=xOffset+spread*(t-.5);
  const big=Math.pow(Math.abs(Math.sin(i*.062+seed*.77)*Math.cos(i*.025+seed*.3)),1.9);
  const crag=Math.pow(Math.abs(Math.sin(i*.193+seed*1.7)),4.4);
  const high=height*(.15+big*.85+crag*.29+Math.sin(i*.83+seed)*.028);
  for(let j=0;j<strips;j++){
   const f=j/(strips-1);
   const y=high*(1-f*.96),z=zBase+f*22+Math.sin(t*60+seed+j*.45)*(.24+j*.16);
   const shadow=Math.max(0,Math.sin(i*.073+seed*1.4+j*.72)*.18+.41-j*.06);
   let col=c0.clone().lerp(dark,shadow);
   const cap=Math.max(0,1-(j*.72))*.55+Math.max(0,Math.cos(i*.041+seed*.7))*.09;
   col.lerp(snow,cap);
   vertices.push(x+Math.sin(t*31+seed)*.8*f,y,z);
   colors.push(col.r,col.g,col.b);
  }
  if(i<slices)for(let j=0;j<strips-1;j++){
   const a=i*strips+j,b=a+strips;indices.push(a,a+1,b,a+1,b+1,b)
  }
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.setIndex(indices);g.computeVertexNormals();
 const mesh=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,metalness:.08,roughness:.92,side:THREE.DoubleSide,flatShading:true}));mesh.receiveShadow=true;return mesh;
}
function createSky(){
 // No neon ribbons / travel tunnel. Dark photographic twilight, slowly evolving storm clouds.
 const m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
 uniforms:{uTime:{value:0},uScene:{value:0}},
 vertexShader:`varying vec3 vRay;void main(){vRay=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`precision highp float;uniform float uTime;uniform float uScene;varying vec3 vRay;
 float hash2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float noise2(vec2 x){vec2 p=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(hash2(p),hash2(p+vec2(1.,0.)),f.x),mix(hash2(p+vec2(0.,1.)),hash2(p+vec2(1.,1.)),f.x),f.y);}
 float fbm(vec2 p){float n=0.,a=.52;for(int i=0;i<5;i++){n+=a*noise2(p);p=p*2.09+2.4;a*=.51;}return n;}
 void main(){vec3 d=normalize(vRay);float h=clamp(d.y*.5+.5,0.,1.);
 vec3 top=vec3(.005,.022,.046),horizon=vec3(.052,.14,.22);
 vec3 col=mix(horizon,top,smoothstep(.30,.95,h));
 float cloud=fbm(d.xz*3.4+d.xy*2.2+vec2(uTime*.003,.0));
 float mass=smoothstep(.44,.83,cloud+.13*sin(d.x*3.1+uTime*.006));
 col=mix(col,vec3(.085,.16,.21),mass*.44*smoothstep(.45,.93,h));
 float moon=max(dot(d,normalize(vec3(.67,.24,-.65))),0.);
 col+=vec3(.32,.55,.69)*pow(moon,45.)*.17+vec3(.75,.86,.95)*pow(moon,900.)*.65;
 float aurora=exp(-pow((d.y-.24-sin(d.x*4.0+uTime*.027)*.024)/.075,2.))*sin(d.x*9.0+uTime*.016)*sin(d.z*4.0+uTime*.013);
 col+=vec3(.015,.065,.074)*aurora*.46;
 float stars=hash2(floor(d.xz*830.+d.y*410.));col+=vec3(.45,.74,.91)*step(.9983,stars)*smoothstep(.50,.77,h)*.55;
 col=mix(col,vec3(.004,.018,.035),clamp(uScene*.016,0.,.11));gl_FragColor=vec4(col,1.);}`});
 return new THREE.Mesh(new THREE.SphereGeometry(700,56,32),m);
}
function createSnow(n){
 const g=new THREE.BufferGeometry(),p=new Float32Array(n*3),sz=new Float32Array(n),sp=new Float32Array(n);
 for(let i=0;i<n;i++){p[i*3]=(hash(i*13+1)-.5)*150;p[i*3+1]=hash(i*7+88)*70-7;p[i*3+2]=(hash(i*19+21)-.5)*110;sz[i]=.6+hash(i*29+27)*3;sp[i]=.5+hash(i*89+5)*2}
 g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('aSize',new THREE.BufferAttribute(sz,1));g.setAttribute('aSpeed',new THREE.BufferAttribute(sp,1));
 const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uTime:{value:0},uMotion:{value:1},uPixel:{value:1}},vertexShader:`uniform float uTime;uniform float uMotion;uniform float uPixel;attribute float aSize;attribute float aSpeed;varying float vAlpha;void main(){vec3 p=position;p.y=mod(p.y-uTime*uMotion*aSpeed*2.+100.,75.)-10.;p.x+=sin(uTime*.7*aSpeed+p.y*.13)*uMotion*2.;vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(aSize*uPixel*65./max(6.,-mv.z),1.,6.);vAlpha=clamp((80.-abs(mv.z))/70.,.0,.78);}`,fragmentShader:`varying float vAlpha;void main(){float r=length(gl_PointCoord-.5);float alpha=smoothstep(.50,.08,r)*vAlpha;gl_FragColor=vec4(.76,.95,1.,alpha);}`});
 return new THREE.Points(g,m);
}
function createIceShard(w,h,depth,light=0x71d1e6){
 const material=new THREE.MeshPhysicalMaterial({color:light,metalness:.18,roughness:.23,transparent:true,opacity:.39,transmission:.20,thickness:1,side:THREE.DoubleSide,clearcoat:.9});
 const shape=new THREE.ConeGeometry(w,h,5,1);
 for(let i=0;i<shape.attributes.position.count;i++){
  let x=shape.attributes.position.getX(i),z=shape.attributes.position.getZ(i);shape.attributes.position.setX(i,x*Math.cos(i*.9)*.7);shape.attributes.position.setZ(i,z*.82);
 }shape.computeVertexNormals();
 const m=new THREE.Mesh(shape,material);m.scale.z=depth;m.castShadow=false;return m;
}
function addGlacierShards(scene,origin,count){
 const group=new THREE.Group();group.position.x=origin;
 for(let i=0;i<count;i++){
  const a=i*2.399,r=7+Math.sqrt(i)*2.1;
  const shard=createIceShard(.35+hash(i*4)*1.5,1.1+hash(i*5+3)*6,.4+hash(i*14)*1.3,i%3?0x74b5d1:0xade9ed);
  shard.position.set(Math.cos(a)*r,.55+shard.geometry.parameters.height*.43,Math.sin(a)*r-6);
  shard.rotation.set(hash(i*3)*.24,hash(i*8)*6.28,(hash(i*17)-.5)*.35);group.add(shard);
 }scene.add(group);return group;
}
function createObelisk(){
 const group=new THREE.Group();
 const mat=new THREE.MeshPhysicalMaterial({color:0x4c8bb5,metalness:.73,roughness:.14,clearcoat:.9,clearcoatRoughness:.18});
 const edge=new THREE.LineBasicMaterial({color:0x9de7fa,transparent:true,opacity:.7});
 const shape=new THREE.CylinderGeometry(.92,1.25,13,6,1);
 const core=new THREE.Mesh(shape,mat);core.position.y=6.5;group.add(core);
 const edges=new THREE.LineSegments(new THREE.EdgesGeometry(shape),edge);core.add(edges);
 const light=new THREE.Mesh(new THREE.BoxGeometry(1.3,.18,1.3),new THREE.MeshBasicMaterial({color:0x99eafb}));light.position.y=8.8;group.add(light);
 const plinth=new THREE.Mesh(new THREE.CylinderGeometry(2.6,3.8,.8,8),new THREE.MeshStandardMaterial({color:0x10273b,metalness:.65,roughness:.32}));group.add(plinth);
 return group;
}
function createMechanicalMind(){
 const g=new THREE.Group();g.name='mechanical precision core';
 const m=new THREE.MeshPhysicalMaterial({color:0x8dcfe2,metalness:.92,roughness:.17,clearcoat:1});
 const m2=new THREE.MeshStandardMaterial({color:0x13577d,metalness:.85,roughness:.2,emissive:0x05456e,emissiveIntensity:.3});
 const glow=new THREE.MeshBasicMaterial({color:0x75ddff,transparent:true,opacity:.45,side:THREE.DoubleSide,depthWrite:false});
 const rings=[];
 for(let i=0;i<8;i++){
  const radius=5.2+i*.77;
  const tor=new THREE.Mesh(new THREE.TorusGeometry(radius,i%2?.095:.16,10,150),i%3===0?m:m2);
  tor.rotation.set(i*.41,i*.72,i*.32);g.add(tor);rings.push(tor);
  if(i<5){const halo=new THREE.Mesh(new THREE.TorusGeometry(radius,.024,5,150),glow);halo.rotation.copy(tor.rotation);g.add(halo);rings.push(halo)}
 }
 const core=new THREE.Mesh(new THREE.IcosahedronGeometry(2.6,2),m);g.add(core);
 const gem=new THREE.Mesh(new THREE.IcosahedronGeometry(2.2,2),new THREE.MeshPhysicalMaterial({color:0x11bde1,metalness:.40,roughness:.12,transmission:.33,transparent:true,opacity:.55}));g.add(gem);
 const units=new THREE.InstancedMesh(new THREE.BoxGeometry(.3,.3,.75),m,140),dummy=new THREE.Object3D();
 for(let i=0;i<140;i++){
  const a=i*2.399,r=10+(i%7)*.32;dummy.position.set(Math.cos(a)*r,Math.sin(a)*r,Math.sin(i*.12)*3);
  dummy.rotation.set(i*.31,i*.28,i*.18);dummy.scale.set(1,1,.8+hash(i)*2.4);dummy.updateMatrix();units.setMatrixAt(i,dummy.matrix)
 }units.instanceMatrix.needsUpdate=true;g.add(units);
 g.userData.animate=(t,p=0,motion=true)=>{
  rings.forEach((ring,i)=>{ring.rotation.x+=motion?(.00015+(i%3)*.00008):0;ring.rotation.y+=motion?(.0002+(i%2)*.00005):0;});
  core.rotation.set(t*.09,t*.12,t*.055);gem.rotation.set(-t*.13,t*.075,t*.13);
  const sc=1+Math.sin(t*.7)*.015;g.scale.setScalar(sc);
 };
 return g;
}
function createNetworkSphere(){
 const group=new THREE.Group();group.name='WeSwapX abstract constellation';
 const cyan=new THREE.MeshBasicMaterial({color:0x9feaff,transparent:true,opacity:.9});
 const glow=new THREE.MeshBasicMaterial({color:0x42c9e9,transparent:true,opacity:.28});
 const globe=new THREE.Mesh(new THREE.IcosahedronGeometry(7.8,2),new THREE.MeshBasicMaterial({color:0x0b80ac,wireframe:true,transparent:true,opacity:.24}));group.add(globe);
 const core=new THREE.Mesh(new THREE.IcosahedronGeometry(4.9,2),new THREE.MeshPhysicalMaterial({color:0x0a5a83,metalness:.7,roughness:.14,transparent:true,opacity:.56,transmission:.15}));group.add(core);
 const inner=new THREE.Mesh(new THREE.IcosahedronGeometry(2.5,1),new THREE.MeshBasicMaterial({color:0x46deff,transparent:true,opacity:.33}));group.add(inner);
 const nodes=new THREE.InstancedMesh(new THREE.SphereGeometry(.14,8,6),cyan,140),dummy=new THREE.Object3D(),coords=[];
 for(let i=0;i<140;i++){
  const phi=Math.acos(1-2*(i+.5)/140),th=Math.PI*(1+Math.sqrt(5))*i;
  const pt=new THREE.Vector3(Math.cos(th)*Math.sin(phi),Math.cos(phi),Math.sin(th)*Math.sin(phi)).multiplyScalar(9.4+hash(i*8)*.5);coords.push(pt);
  dummy.position.copy(pt);dummy.scale.setScalar(.5+hash(i*4)*2.2);dummy.updateMatrix();nodes.setMatrixAt(i,dummy.matrix)
 }nodes.instanceMatrix.needsUpdate=true;group.add(nodes);
 const lines=[];for(let i=0;i<coords.length;i++)for(let j=i+1;j<coords.length;j++){if(coords[i].distanceToSquared(coords[j])<18.5){lines.push(...coords[i].toArray(),...coords[j].toArray())}}
 const edgeg=new THREE.BufferGeometry();edgeg.setAttribute('position',new THREE.Float32BufferAttribute(lines,3));
 const edge=new THREE.LineSegments(edgeg,new THREE.LineBasicMaterial({color:0x4ebfda,transparent:true,opacity:.31}));group.add(edge);
 const orbit=[];for(let i=0;i<5;i++){
  const tor=new THREE.Mesh(new THREE.TorusGeometry(10.5+i*.35,.045,8,150),i%2?glow:cyan);
  tor.rotation.set(.2+i*.55,.15+i*.78,i*.35);group.add(tor);orbit.push(tor);
 }
 const strands=new THREE.Group();for(let i=0;i<45;i++){
  const a=i*2.399,r=11+hash(i)*7;
  const p=new THREE.Mesh(new THREE.OctahedronGeometry(.25+hash(i)*.5,0),new THREE.MeshPhysicalMaterial({color:0x66c3dc,metalness:.57,roughness:.12,transparent:true,opacity:.48}));
  p.position.set(Math.cos(a)*r,Math.sin(a)*r,Math.sin(i)*8);p.rotation.y=i;strands.add(p)
 }group.add(strands);
 group.userData.animate=(t,p=0,motion=true)=>{
  globe.rotation.set(t*.025,t*.058,t*.013);core.rotation.set(-t*.035,t*.064,t*.019);
  nodes.rotation.y=motion?t*.035:0;edge.rotation.y=nodes.rotation.y;
  orbit.forEach((o,i)=>{o.rotation.y+=(motion?.0005:0)*(i%2?1:-1);});
  strands.rotation.y=motion?t*.036:0;inner.scale.setScalar(1+.14*Math.sin(t*1.1));
 };
 return group;
}
function createVault(){
 const group=new THREE.Group();group.name='the vault of learning';
 const mat=new THREE.MeshPhysicalMaterial({color:0xa2ebf9,metalness:.28,roughness:.06,transparent:true,opacity:.49,transmission:.4,thickness:2,clearcoat:1});
 const metal=new THREE.MeshStandardMaterial({color:0x244c70,metalness:.85,roughness:.21});
 for(let i=0;i<2;i++){
  const obj=new THREE.Group();obj.position.set(i?5.8:-5.8,0,i?-1:1);
  const slab=new THREE.Mesh(new THREE.BoxGeometry(6,8.4,.32),mat);obj.add(slab);
  const edges=new THREE.LineSegments(new THREE.EdgesGeometry(slab.geometry),new THREE.LineBasicMaterial({color:i?0xaec5ff:0xffce99,transparent:true,opacity:.8}));obj.add(edges);
  const glow=new THREE.Mesh(new THREE.BoxGeometry(5.55,7.95,.08),new THREE.MeshBasicMaterial({color:i?0x456acc:0xd08438,transparent:true,opacity:.07}));glow.position.z=.2;obj.add(glow);
  for(let k=0;k<4;k++){
   const line=new THREE.Mesh(new THREE.BoxGeometry(4.0-k*.28,.025,.065),new THREE.MeshBasicMaterial({color:i?0x9cb4fb:0xecc49d,transparent:true,opacity:.60-k*.11}));
   line.position.set(0,-1.0-k*.57,.24);obj.add(line);
  }
  const base=new THREE.Mesh(new THREE.CylinderGeometry(3.2,4.1,.7,7),metal);base.position.y=-4.45;obj.add(base);
  obj.rotation.y=i?-.16:.16;group.add(obj);
 }
 group.userData.animate=(t,p=0,motion=true)=>{
  group.children.forEach((o,i)=>{o.position.y=motion?Math.sin(t*.8+i*1.8)*.27:0;o.rotation.y=(i?-.16:.16)+Math.sin(t*.31+i)*.045});
 };
 return group;
}

export function createWorld(canvas){
 const renderer=new THREE.WebGLRenderer({canvas,antialias:innerWidth>800,alpha:true,powerPreference:'high-performance',stencil:false});
 renderer.setClearColor(0x000000,0);renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.4;
 const scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x0a2237,.0046);
 const camera=new THREE.PerspectiveCamera(46,1,.1,750);camera.position.set(-5,18,54);
 const light=new THREE.HemisphereLight(0xbce5f9,0x132438,2.3);scene.add(light);
 const sun=new THREE.DirectionalLight(0xe4f5ff,3.5);sun.position.set(160,95,-45);scene.add(sun);
 const blue=new THREE.PointLight(0x4aaeff,140,64);blue.position.set(5,11,13);scene.add(blue);
 const sky=createSky();scene.add(sky);
 const floor=new THREE.Mesh(terrain(940,240),new THREE.MeshPhysicalMaterial({color:0x8ab6c9,roughness:.77,metalness:.13,clearcoat:.12,flatShading:false}));
 floor.position.set(320,-.5,-18);floor.receiveShadow=true;scene.add(floor);
 const horizon=new THREE.Group();
 for(let i=0;i<4;i++){
  const ridge=mountainRidge(325,-145+i*22,1050,27+i*2.1,i*2.8,[0x244f72,0x325c77,0x426f89,0x83b2c6][i]);horizon.add(ridge)
 }scene.add(horizon);
 const iceberg=createIceShard(14,30,1.0,0x4e9cc6);iceberg.position.set(60,3,-59);iceberg.rotation.z=.22;scene.add(iceberg);
 const emblem0=createEmblem({scale:1.30});emblem0.position.set(4,16,-8);scene.add(emblem0);
 const beast=createMuskOx();beast.position.set(112,2.1,0);beast.scale.setScalar(2.14);beast.rotation.y=-.16;scene.add(beast);
 const beastBase=new THREE.Mesh(new THREE.CylinderGeometry(12.5,17,4,7),new THREE.MeshStandardMaterial({color:0x397090,roughness:.72,metalness:.12}));beastBase.position.set(112,.0,0);scene.add(beastBase);
 const shards=addGlacierShards(scene,107,33); // open landscape ice, not corridor
 const yearstones=new THREE.Group();yearstones.position.set(220,0,-10);for(let i=0;i<6;i++){
  const p=createObelisk();p.position.set((i-2.5)*9,0,Math.sin(i*1.5)*6);p.scale.setScalar(.6+Math.abs(i-2.5)*.06);yearstones.add(p)
 }scene.add(yearstones);
 const mind=createMechanicalMind();mind.position.set(330,13,-9);scene.add(mind);
 const finance=createNetworkSphere();finance.position.set(440,13,-8);scene.add(finance);
 const vault=createVault();vault.position.set(548,11,-8);scene.add(vault);
 const emblemEnd=createEmblem({scale:1.6});emblemEnd.position.set(650,21,-24);scene.add(emblemEnd);
 const finaleBeast=createMuskOx();finaleBeast.position.set(638,-1,-22);finaleBeast.scale.setScalar(.85);finaleBeast.rotation.y=-.28;scene.add(finaleBeast);
 const endShards=addGlacierShards(scene,654,50);
 const snow=createSnow(innerWidth<650?1050:2700);snow.renderOrder=100;scene.add(snow);
 let width=0,height=0,ratio=1,frame=0,lastFrame=0,targetQuality=1,lowFrames=0;
 const look=new THREE.Vector3(0,8,0),desired=new THREE.Vector3(),desLook=new THREE.Vector3();
 const shots=[
  {x:-11,y:18,z:51,lx:2,ly:15,lz:-8},    // epic reveal
  {x:101,y:13,z:33,lx:112,ly:9,lz:0},   // orbit around ox
  {x:205,y:16,z:52,lx:220,ly:8,lz:-10},// origin monoliths
  {x:318,y:17,z:43,lx:330,ly:13,lz:-9},// precision core
  {x:430,y:17,z:39,lx:440,ly:13,lz:-8},// network
  {x:548,y:14,z:37,lx:548,ly:11,lz:-8},// vault
  {x:647,y:23,z:45,lx:650,ly:17,lz:-24}// summit
 ];
 function resize(){const w=innerWidth,h=innerHeight;if(w===width&&h===height)return;width=w;height=h;ratio=Math.min(devicePixelRatio||1,w<850?1.35:1.65);renderer.setPixelRatio(ratio*targetQuality);renderer.setSize(w,h,false);camera.aspect=w/h;camera.fov=w<640?63:w<900?55:46;camera.updateProjectionMatrix();snow.material.uniforms.uPixel.value=ratio*targetQuality}
 function animate(progress,pointer={x:0,y:0},motion=true){
  resize();let stage=clamp(progress,0,6),k=Math.floor(stage),mix=smooth(stage-k),a=shots[k],b=shots[Math.min(k+1,6)];
  desired.set(a.x+(b.x-a.x)*mix,a.y+(b.y-a.y)*mix,a.z+(b.z-a.z)*mix);
  desLook.set(a.lx+(b.lx-a.lx)*mix,a.ly+(b.ly-a.ly)*mix,a.lz+(b.lz-a.lz)*mix);
  if(stage>.7&&stage<1.9){const o=Math.sin(clamp((stage-.75)/1.15)*Math.PI);desired.x+=o*9;desired.z-=o*7;desired.y+=o*3;}
  if(motion){desired.x+=pointer.x*1.75;desired.y+=pointer.y*.83;desired.z+=Math.sin(stage*Math.PI*2)*2.2;desired.y+=Math.sin(stage*Math.PI*1.13)*1.4}
  if(width<700){desired.z+=13;desired.y+=3;desLook.x+=k===1?-1:0}
  const follow=motion?.083:.24;camera.position.lerp(desired,follow);look.lerp(desLook,follow*.8);camera.lookAt(look);
  const tt=performance.now()/1000;
  sky.position.copy(camera.position);sky.material.uniforms.uTime.value=tt;sky.material.uniforms.uScene.value=stage;
  snow.position.set(camera.position.x,camera.position.y-8,camera.position.z-8);
  snow.material.uniforms.uTime.value=tt;snow.material.uniforms.uMotion.value=motion?1:0;
  sun.position.x=camera.position.x+160;blue.position.x=camera.position.x+15;
  emblem0.userData.animate(tt,stage,motion);emblemEnd.userData.animate(tt,stage,motion);
  beast.userData.animate(tt,pointer,motion);finaleBeast.userData.animate(tt,pointer,motion);
  mind.userData.animate(tt,stage,motion);finance.userData.animate(tt,stage,motion);vault.userData.animate(tt,stage,motion);
  shards.rotation.y=Math.sin(tt*.1)*.025;endShards.rotation.y=Math.sin(tt*.08)*.01;
  // intentional adaptive quality; cheaper than allowing continuous jank
  if(++frame%90===0){const dt=performance.now()-lastFrame;lastFrame=performance.now();if(frame>100){if(dt>2100&&targetQuality>.7){lowFrames++;if(lowFrames>2){targetQuality=.76;renderer.setPixelRatio(ratio*targetQuality);snow.material.uniforms.uPixel.value=ratio*targetQuality;}}else lowFrames=0;}}
  renderer.render(scene,camera);
 }
 resize();look.copy(new THREE.Vector3(shots[0].lx,shots[0].ly,shots[0].lz));
 return {animate,resize,dispose:()=>{renderer.dispose();}};
}
