/** Original MUSKOX signature: user artwork, alpha-extracted and extruded from traced silhouette. */
import * as THREE from '../vendor/three.module.js';
export function createEmblem({scale=1, image='assets/muskox-emblem.webp', contours='assets/emblem-contours.json'}={}){
 const root=new THREE.Group();root.name='MUSKOX original traced dimensional crest';root.scale.setScalar(scale);
 const structure=new THREE.Group();root.add(structure);
 const silver=new THREE.MeshPhysicalMaterial({color:0x6ad8ff,metalness:.87,roughness:.14,clearcoat:1,clearcoatRoughness:.14,emissive:0x0474a3,emissiveIntensity:.14,side:THREE.DoubleSide});
 const backmetal=new THREE.MeshStandardMaterial({color:0x0a4569,metalness:.8,roughness:.24,side:THREE.DoubleSide});
 const frame=new THREE.Group();root.add(frame);
 // open luminous ring behind the silhouette; not a travel tunnel
 for(let i=0;i<3;i++){
  const r=5.9+i*.20;
  const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.012+i*.006,7,160),new THREE.MeshBasicMaterial({color:i?0x2b88b2:0x9ceaff,transparent:true,opacity:i===0?.6:.18,depthWrite:false}));
  ring.position.set(0,0,-.4-i*.09);ring.scale.y=.91;frame.add(ring);
 }
 const tex=new THREE.TextureLoader().load(image);
 tex.colorSpace=THREE.SRGBColorSpace;
 const overlay=new THREE.Mesh(new THREE.PlaneGeometry(12.8,6.98),new THREE.MeshBasicMaterial({map:tex,transparent:true,opacity:1,depthWrite:false,side:THREE.DoubleSide}));
 overlay.position.z=.48;structure.add(overlay);
 fetch(contours).then(r=>{if(!r.ok)throw Error('contour asset');return r.json()}).then(data=>{
  for(const contour of data.shapes){
   const p=new THREE.Shape();
   contour.outline.forEach(([x,y],i)=>i?p.lineTo(x-6.4,3.49-y):p.moveTo(x-6.4,3.49-y));p.closePath();
   for(const poly of contour.holes){const hole=new THREE.Path();poly.forEach(([x,y],i)=>i?hole.lineTo(x-6.4,3.49-y):hole.moveTo(x-6.4,3.49-y));hole.closePath();p.holes.push(hole)}
   const geom=new THREE.ExtrudeGeometry(p,{depth:.31,steps:1,bevelEnabled:true,bevelThickness:.045,bevelSize:.065,bevelSegments:3,curveSegments:5});
   const mesh=new THREE.Mesh(geom,[silver,backmetal]);mesh.position.z=-.08;mesh.castShadow=true;structure.add(mesh);
  }
 }).catch(()=>{ /* original art remains visible on any failed vector trace */ });
 const starMat=new THREE.MeshBasicMaterial({color:0xc6f5ff,transparent:true,opacity:.73,depthWrite:false});
 for(let i=0;i<15;i++){
  const s=new THREE.Mesh(new THREE.SphereGeometry(.014+i%4*.01,8,8),starMat);
  const a=i*2.399;radiansPosition(s,a,(i%5)*.48+4.15);frame.add(s);
 }
 const halo=new THREE.Mesh(new THREE.CircleGeometry(6.1,100),new THREE.MeshBasicMaterial({color:0x2aafef,transparent:true,opacity:.018,depthWrite:false,side:THREE.DoubleSide}));halo.position.z=-.47;frame.add(halo);
 root.userData.animate=(t,progress=0,motion=true)=>{
  structure.rotation.y=motion?Math.sin(t*.21)*.07+Math.sin(progress*Math.PI*2)*.13:0;
  structure.rotation.z=motion?Math.sin(t*.16)*.012:0;
  structure.position.y=motion?Math.sin(t*.58)*.13:0;
  frame.rotation.z=motion?t*.017:0;
 };
 return root;
}
function radiansPosition(obj,a,r){obj.position.set(Math.cos(a)*r,Math.sin(a)*r,-.15);}
