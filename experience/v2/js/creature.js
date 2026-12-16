/** MUSKOX original procedural creature model.
 *  Meshes, horns and fur are generated here; no stock 3D animal is used.
 *  This is an art-directed stylized sculpture, not a photogrammetric animal scan.
 */
import * as THREE from '../vendor/three.module.js';

const brown = new THREE.MeshStandardMaterial({ color:0x191b20, roughness:.96 });
const brownMid = new THREE.MeshStandardMaterial({ color:0x38302d, roughness:.95 });
const dark = new THREE.MeshStandardMaterial({ color:0x13191e, roughness:.93 });
const snoutMat = new THREE.MeshStandardMaterial({ color:0x353b3f, roughness:.8 });
const hoofMat = new THREE.MeshStandardMaterial({ color:0x121b24, metalness:.08, roughness:.48 });
const hornMat = new THREE.MeshPhysicalMaterial({ color:0xcad8d7, metalness:.19, roughness:.29, clearcoat:.56, clearcoatRoughness:.23 });
const bossMat = new THREE.MeshStandardMaterial({ color:0x8c9898, roughness:.4, metalness:.26 });
const eyeMat = new THREE.MeshPhysicalMaterial({ color:0x080d0f, roughness:.07, clearcoat:1 });
const catchMat = new THREE.MeshBasicMaterial({ color:0xf6fbff });
let seed = 7701;
const rnd=()=>{ seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};

function sphere(parent,mat,pos,scale,segments=32){
  const m=new THREE.Mesh(new THREE.SphereGeometry(1,segments,Math.floor(segments*.7)),mat);
  m.position.set(...pos); m.scale.set(...scale);parent.add(m);m.castShadow=true;m.receiveShadow=true;return m;
}
function taperedTube(points,radius,mat,segments=90,radial=12){
 const curve=new THREE.CatmullRomCurve3(points.map(a=>new THREE.Vector3(...a)),false,'catmullrom',.35);
 const frames=curve.computeFrenetFrames(segments,false),v=[],n=[],uv=[],ind=[];
 for(let i=0;i<=segments;i++){
  const t=i/segments,c=curve.getPointAt(t);
  const r=radius(t);
  for(let k=0;k<=radial;k++){
   const th=k/radial*Math.PI*2;
   const norm=frames.normals[i].clone().multiplyScalar(Math.cos(th)).addScaledVector(frames.binormals[i],Math.sin(th));
   v.push(c.x+norm.x*r,c.y+norm.y*r,c.z+norm.z*r);
   n.push(norm.x,norm.y,norm.z);uv.push(k/radial,t);
  }
 }
 for(let i=0;i<segments;i++) for(let j=0;j<radial;j++){
  const a=i*(radial+1)+j,b=a+(radial+1);ind.push(a,b,a+1,b,b+1,a+1);
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(ind);g.computeBoundingSphere();
 const mesh=new THREE.Mesh(g,mat);mesh.castShadow=true;mesh.receiveShadow=true;return mesh;
}
function furTufts(parent,center,radii,count,size,materialColors){
 const geom=new THREE.ConeGeometry(1,1,5,1);geom.translate(0,.47,0);
 const mat=new THREE.MeshStandardMaterial({color:0xffffff,roughness:1,side:THREE.DoubleSide});
 const inst=new THREE.InstancedMesh(geom,mat,count),obj=new THREE.Object3D(),normal=new THREE.Vector3(),quat=new THREE.Quaternion();
 for(let i=0;i<count;i++){
  const az=rnd()*Math.PI*2,yy=rnd()*2-1,rz=Math.sqrt(1-yy*yy);
  normal.set(Math.cos(az)*rz, yy,Math.sin(az)*rz);
  const pos=new THREE.Vector3(center[0]+normal.x*radii[0],center[1]+normal.y*radii[1],center[2]+normal.z*radii[2]);
  const down=new THREE.Vector3(normal.x*.35,normal.y*.30-1.1,normal.z*.35).normalize();
  quat.setFromUnitVectors(new THREE.Vector3(0,1,0),down);
  obj.position.copy(pos);obj.quaternion.copy(quat);
  const l=size*(.7+rnd()*1.6); obj.scale.set(size*(.07+rnd()*.04),l,size*(.06+rnd()*.05));obj.updateMatrix();inst.setMatrixAt(i,obj.matrix);
  const choice=materialColors[Math.floor(rnd()*materialColors.length)];
  const col=new THREE.Color(choice).multiplyScalar(.85+rnd()*.35);inst.setColorAt(i,col);
 }
 inst.instanceMatrix.needsUpdate=true;inst.instanceColor.needsUpdate=true;
 inst.castShadow=false;inst.receiveShadow=false;parent.add(inst);return inst;
}
export function createMuskOx(){
 const group=new THREE.Group();group.name='Original MUSKOX creature';
 const bodyRig=new THREE.Group();group.add(bodyRig);
 // barrel, upright neck and characteristic monumental shoulder hump
 sphere(bodyRig,brown,[0,2.4,-.45],[1.9,1.37,1.25],56);
 sphere(bodyRig,brownMid,[0,3.15,.15],[1.55,1.72,1.18],56);
 sphere(bodyRig,brown,[0,3.15,-1.05],[1.5,1.3,1.08],40);
 sphere(bodyRig,brown,[0,2.05,1.1],[1.04,1.18,.93],44);
 // sculpted long shaggy mantle with dark fur locks
 furTufts(bodyRig,[0,2.85,-.38],[1.9,1.6,1.32],1250,.45,[0x161c22,0x231f22,0x443832,0x28272b,0x5a4b40]);
 furTufts(bodyRig,[0,3.22,.13],[1.52,1.72,1.18],720,.35,[0x1a1c21,0x292324,0x48413a,0x30292a]);
 const headRig=new THREE.Group();headRig.position.set(0,2.77,1.42);bodyRig.add(headRig);
 sphere(headRig,brown,[0,0,.26],[.96,.95,.82],44);
 sphere(headRig,brownMid,[0,.27,-.12],[1.05,.96,.82],38);
 sphere(headRig,snoutMat,[0,-.47,1.00],[.60,.47,.51],38);
 sphere(headRig,snoutMat,[0,-.13,1.10],[.52,.42,.48],38);
 // muzzle bridge and prominent tufted chin
 sphere(headRig,brown,[0,-.25,.53],[.53,.64,.65],38);
 furTufts(headRig,[0,.0,.18],[.93,.92,.85],390,.28,[0x222024,0x3d3631,0x2c2524]);
 const beard=sphere(headRig,brown,[0,-.88,.78],[.45,.56,.39],20);beard.rotation.x=-.19;
 for(let i=0;i<16;i++){
   let a=(i/16)*Math.PI*2;
   const fur=sphere(headRig,brown,[Math.cos(a)*.28,-1.18-rnd()*.23,.8+Math.sin(a)*.17],[.06,.30,.06],8);fur.rotation.z=(rnd()-.5)*.6;
 }
 // eyes and ears
 const pupils=[];
 for(let side of [-1,1]){
   const ear=sphere(headRig,brownMid,[side*.84,.26,.29],[.39,.24,.16],22);ear.rotation.z=side*.25;
   sphere(headRig,dark,[side*.61,.12,.80],[.22,.19,.10],28);
   sphere(headRig,eyeMat,[side*.65,.11,.88],[.105,.095,.06],24);
   sphere(headRig,catchMat,[side*.68,.145,.942],[.023,.020,.012],12);
   const p=sphere(headRig,new THREE.MeshBasicMaterial({color:0x040608}),[side*.66,.10,.941],[.04,.057,.015],15);pupils.push(p);
   sphere(headRig,dark,[side*.34,-.46,1.46],[.135,.095,.046],20);
   const boss=sphere(headRig,bossMat,[side*.58,.55,.34],[.64,.32,.60],38);boss.rotation.z=side*.12;
   // Thick horn boss at forehead, sweeping down, curling outside, then a sharp high tip.
   const s=side;
   const pts=[ [s*.58,.54,.48],[s*.94,.61,.53],[s*1.29,.44,.60],
     [s*1.68,.08,.69],[s*1.92,-.40,.68],[s*2.1,-.34,.66],
     [s*2.31,.04,.55],[s*2.55,.67,.36],[s*2.86,1.22,.16] ];
   headRig.add(taperedTube(pts,t=>.30*Math.pow(1-t,.77)+.012,hornMat,102,14));
   const baseMetal=taperedTube([[s*.58,.54,.5],[s*.9,.62,.55],[s*1.25,.49,.6]],t=>.31-(t*.12),bossMat,30,12);
   headRig.add(baseMetal);
 }
 const legs=[];
 for(let x of [-1.1,1.1])for(let z of [-1.3,.95]){
  const rig=new THREE.Group();rig.position.set(x,1.55,z);bodyRig.add(rig);legs.push(rig);
  const leg=sphere(rig,brown,[0,-.18,0],[.49,.86,.43],26);
  sphere(rig,dark,[0,-.90,.05],[.30,.45,.29],24);
  const hoof=sphere(rig,hoofMat,[0,-1.23,.16],[.35,.19,.42],20);hoof.scale.z*=1.15;
 }
 // decorative frost flecks accumulated on shoulders
 const frost=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.027,0),new THREE.MeshBasicMaterial({color:0xa9e8f9,transparent:true,opacity:.7}),150);
 const dummy=new THREE.Object3D();for(let i=0;i<150;i++){
  const a=rnd()*Math.PI*2,t=rnd()*Math.PI*.65;
  dummy.position.set(Math.cos(a)*Math.sin(t)*1.47,3.15+Math.cos(t)*1.6,Math.sin(a)*Math.sin(t)*1.13+.14);
  dummy.scale.setScalar(.7+rnd()*2.4);dummy.rotation.set(rnd()*5,rnd()*5,rnd()*5);dummy.updateMatrix();frost.setMatrixAt(i,dummy.matrix)
 }frost.instanceMatrix.needsUpdate=true;bodyRig.add(frost);
 const breathGroup=new THREE.Group();headRig.add(breathGroup);
 const breath=[];for(let i=0;i<14;i++){
  const puff=sphere(breathGroup,new THREE.MeshBasicMaterial({color:0xd7f5fa,transparent:true,opacity:0,depthWrite:false}),[(rnd()-.5)*.2,-.48,1.65],[.06,.06,.06],8);breath.push({mesh:puff,t:rnd()});
 }
 group.userData.animate=(t,pointer={x:0,y:0},motion=true)=>{
   bodyRig.position.y=motion?Math.sin(t*1.18)*.047:0;
   bodyRig.scale.y=motion?1+Math.sin(t*1.18)*.009:1;
   headRig.rotation.y=motion?Math.sin(t*.63)*.09+pointer.x*.055:0;
   headRig.rotation.z=motion?Math.sin(t*.94)*.012:0;
   for(const [i,p] of pupils.entries()) p.position.x=(i?1:-1)*.66+pointer.x*.012;
   legs.forEach((rig,i)=>{rig.rotation.x=motion?Math.sin(t*.76+i*Math.PI)*.014:0;});
   breath.forEach(item=>{
    const k=(item.t+t*.13)%1;
    item.mesh.position.set((k-.5)*.30,-.54+k*.31,1.65+k*1.2);
    item.mesh.scale.setScalar(.02+.20*k);item.mesh.material.opacity=motion?Math.sin(k*Math.PI)*.12:0;
   });
 };
 return group;
}
