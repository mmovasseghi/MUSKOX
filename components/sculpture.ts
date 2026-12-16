import * as THREE from "three";
import crest from "../experience/v2/assets/emblem-contours.json";

function path(points: number[][]) {
  return points.map(([x,y])=>new THREE.Vector2((x-6.4)*.43,(3.49-y)*.43));
}
export function castMark() {
  const shapes = crest.shapes.map(({outline,holes})=>{
    const shape = new THREE.Shape(path(outline));
    shape.holes = holes.map(points=>new THREE.Path(path(points)));
    return shape;
  });
  const geometry = new THREE.ExtrudeGeometry(shapes,{depth:.26,bevelSize:.012,bevelThickness:.026,bevelSegments:3});
  // Project the owner's original painted metal onto the front of the extrusion.
  const {position,uv} = geometry.attributes;
  for(let i=0;i<position.count;i++){
    uv.setXY(i,position.getX(i)/5.504+.5,position.getY(i)/3.0014+.5);
  }
  geometry.translate(0,0,-.13);
  return geometry;
}

// Sample a volume in object space. Every point has a continuous trajectory
// through the horn, crest, rising curves, orbital exchange and twin crystals.
export function field(count:number) {
  let seed=33807;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  const tau=Math.PI*2;
  const geometry=new THREE.BufferGeometry();
  const columns = ["position","animal","signature","ribbon","orbit","prism","tint"];
  const buffers=columns.map(()=>new Float32Array(count*3));
  const contour=crest.shapes[0].outline;
  const horn = new THREE.CatmullRomCurve3([
    [.04,1.07,.75],[.58,1.18,.59],[1.04,.92,.42],[1.38,.27,.36],
    [1.83,.04,.56],[2.24,.18,.7],[2.31,.61,.78],[2.15,1,.81]
  ].map(p=>new THREE.Vector3(...p)));
  for(let i=0;i<count;i++){
    const u=random(),v=random(),k=random(),a=u*tau,side=i%2?1:-1;
    const put=(col:number,x:number,y:number,z:number)=>buffers[col].set([x,y,z],i*3);
    put(0,(random()-.5)*24,(random()-.5)*16,(random()-.5)*12);
    const kind=random();
    let intensity=.25+random()*.65;
    if(kind<.27){
      const point=horn.getPoint(u);
      const tangent=horn.getTangent(u);
      const normal=new THREE.Vector3(-tangent.y,tangent.x,0).normalize();
      const radius=.29*Math.pow(1-u,.78)*(.97+.03*Math.sin(u*280));
      point.addScaledVector(normal,Math.sin(v*tau)*radius).addScaledVector(normal.cross(tangent),Math.cos(v*tau)*radius);
      put(1,side*point.x,point.y,point.z);
      intensity=.78+random()*.22;
    } else if(kind<.29){
      put(1,side*(.54+.073*k*Math.cos(a)),.23+.035*k*Math.sin(a)+.028*k*Math.cos(a),.94);
      intensity=1.38;
    } else {
      const muzzle=kind<.41, mantle=kind>.69;
      const y=2*v-1, r=Math.sqrt(1-y*y);
      const x=r*Math.cos(a),z=r*Math.sin(a);
      const flow=k*k*(mantle?1.18:.45);
      if(muzzle){
        const nostril=Math.hypot((Math.abs(x)-.53)*4,(y-.28*Math.abs(x))*5)<1;
        const ridge=Math.pow(Math.abs(y),1.45);
        put(1,.53*x*(1-.4*y),-.49+.51*y,1.08+.23*z-.32*ridge);
        intensity*=nostril || z<0 ? .015 : .87;
      }else{
        const width=mantle?1.56:.94;
        put(1,x*(width+flow*.21),y*(mantle?1.56:1.07)+(mantle?.21:.06)-flow,
          z*(mantle?.97:.83)+(mantle?-.7:.23)+flow*.13);
        intensity*=mantle?.68:.94;
      }
    }
    const f=random()*contour.length, index=Math.floor(f);
    const p=contour[index], q=contour[(index+1)%contour.length];
    put(2,(p[0]+(q[0]-p[0])*(f-index)-6.4)*.43,(3.49-p[1]-(q[1]-p[1])*(f-index))*.43,(random()-.5)*.34);
    const turn=u*8.6+Math.floor(v*32)*.012+side*Math.PI*.5;
    put(3,Math.sin(turn)*(1.15+k*.4),u*4-2+.45*Math.sin(turn+v*.9),Math.cos(turn)*(1.25+v*.45));
    const theta=tau*Math.floor(12*v)/12;
    const s=1.88+.05*Math.sin(6*a+theta)+.045*k;
    const tilt=Math.sin(theta*2.5)*1.2;
    const ox=s*Math.cos(a)*Math.sin(theta), oy=s*Math.sin(a);
    put(4,ox*Math.cos(tilt)-oy*Math.sin(tilt),ox*Math.sin(tilt)+oy*Math.cos(tilt),s*Math.cos(a)*Math.cos(theta));
    const b=Math.floor(k*6)*tau/6;
    const radius=.85*Math.min(1,(1-Math.abs(2*u-1))*2);
    put(5,side*1.02+radius*(Math.sin(b)*v+Math.sin(b+tau/6)*(1-v)),(2*u-1)*1.75+side*.32,
      radius*(Math.cos(b)*v+Math.cos(b+tau/6)*(1-v)));
    put(6,intensity,random(),side);
  }
  columns.forEach((key,i)=>geometry.setAttribute(key,new THREE.BufferAttribute(buffers[i],3)));
  return geometry;
}

export const particleVertex = `
  uniform float t, stage, pixel;
  attribute vec3 animal,signature,ribbon,orbit,prism,tint;
  varying vec4 ink;
  void main(){
    float s=stage, seed=tint.y;
    vec3 p=animal;
    p.x+=.045*sin(t*1.4+p.y*2.)*smoothstep(.2,1.6,-p.y);
    p.y+=sin(t*1.42)*.037;
    p=mix(p,signature,smoothstep(1.,2.,s));
    p=mix(p,ribbon,smoothstep(2.,3.,s));
    p=mix(p,orbit,smoothstep(3.,4.,s));
    p=mix(p,prism,smoothstep(4.,5.,s));
    p=mix(p,signature,smoothstep(5.,6.,s));
    float blast=pow(abs(sin(s*3.141593)),3.);
    p+=position*blast*.14;
    p=mix(position,p,smoothstep(.22,.97,s));
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    gl_PointSize=clamp(pixel*(1.1+seed)*8./max(.5,-mv.z),1.,5.);
    float glow=mix(tint.x,.67,smoothstep(1.,2.,s));
    float mark=max(1.-smoothstep(0.,.56,abs(s-2.)),smoothstep(5.4,6.,s));
    float alpha=smoothstep(.18,.89,s)*(.61-.575*mark)*glow;
    vec3 ice=mix(vec3(.28,.65,1.),vec3(.92,.99,1.),seed);
    if(tint.z<0.)ice=mix(ice,vec3(1.,.55,.28),1.-smoothstep(0.,.6,abs(s-5.)));
    ink=vec4(ice,alpha*(.84+.16*sin(t*2.+seed*200.)));
  }
`;
export const particleFragment = `
  varying vec4 ink;
  void main(){gl_FragColor=vec4(ink.rgb,ink.a*(1.-smoothstep(.12,.5,length(gl_PointCoord-.5))));}
`;
