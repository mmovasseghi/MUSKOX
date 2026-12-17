import * as THREE from "three";

const {sin,cos,exp,sqrt,PI}=Math;
const {smoothstep,lerp}=THREE.MathUtils;
const tau=2*PI;
type Point=[number,number,number];
type Patch=(u:number,v:number)=>Point;
const curve=(path:Point[])=>new THREE.CatmullRomCurve3(path.map(p=>new THREE.Vector3(...p)),false,"catmullrom",.46);

// Cross-sections of the forehead, zygoma, bridge and lower jaw.
const skull=curve([[.1,1.67,.53],[1.08,1.37,.94],[1.26,.82,.99],
  [1.19,.27,1.02],[.94,-.16,1.19],[.78,-.59,1.44],
  [.73,-1,1.46],[.59,-1.35,1.32],[.08,-1.52,1.08]]);
const sweep=curve([[.007,1.12,1.02],[.32,1.39,.97],[.74,1.51,.85],[1.18,1.32,.71],
  [1.49,.84,.59],[1.72,.36,.56],[2.08,.12,.65],[2.52,.22,.79],
  [2.83,.61,.96],[2.86,1.07,1.06],[2.63,1.56,1.13],[2.27,1.92,1.16]]);

export function sculpt(mobile:boolean){
  let state=991;
  function random(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;}
  const positions:number[]=[], detail:number[]=[], indices:number[]=[];
  // A single draw batches both horns, the skull, muzzle and every lock.
  // detail records longitudinal position, circumference, material and phase.
  function patch(side:number,kind:number,rows:number,cols:number,fn:Patch,phase=random()){
    const start=positions.length/3;
    for(let i=0;i<=rows;i++) for(let j=0;j<=cols;j++){
      const u=i/rows,v=j/cols,[x,y,z]=fn(u,v);
      positions.push(x*side,y,z);
      detail.push(u,v,kind,phase);
      if(i*j){
        const k=start+i*(cols+1)+j;
        indices.push(k-1,k,k-cols-1,k-1,k-cols-1,k-cols-2);
      }
    }
  }
  // All vertices in a ring share its centre and tangent.
  const centre=new THREE.Vector3(), tangent=new THREE.Vector3();
  patch(1,0,52,64,(u,v)=>{
    if(v===0)skull.getPoint(u,centre);
    const {x:w,y,z}=centre;
    const a=(v-.5)*tau,x=w*sin(a),r=Math.abs(x);
    const socket=exp(-(((r-.76)/.33)**2+((y-.24)/.255)**2));
    const ridge=.095*exp(-(((r-.38)/.22)**2+((y+.07)/.57)**2));
    return [x,y,(z+ridge-.21*socket)*cos(a)];
  },.5);

  // Nose pad with recessed oblique nostrils and a cleft down to the lip.
  patch(1,3,52,88,(u,v)=>{
    const b=sin((u-.5)*PI),a=cos((u-.5)*PI)*sin((v-.5)*PI);
    const r=(Math.abs(a)-.55);
    const q=(r/.245)**2+((b-.075-r*.68)/.28)**2;
    const z=1.24+.55*sqrt(Math.max(0,1-a*a-b*b))-.045*b
      -.19*(1-smoothstep(q,.34,1.04))+.046*exp(-((q-1.23)**2/.19))
      -.045*exp(-(a*a*390))*smoothstep(-b,0,.75);
    return [.697*a*(1+.14*b),-.877+.395*b,z];
  },.5);

  for(const side of [-1,1]){
    // Broad joined boss, downward sweep and a recurved, fluted ivory tip.
    patch(side,1,mobile?122:184,mobile?32:52,(u,v)=>{
      if(v===0){sweep.getPoint(u,centre);sweep.getTangent(u,tangent);}
      const p=centre,d=tangent;
      const a=v*tau, bend=smoothstep(u,.04,.2);
      const flute=.032*sin(a*12+u*9)+.009*sin(a*24+u*18);
      const thick=lerp(.61,.358,smoothstep(u,.09,.44));
      const r=thick*(.34+.66*smoothstep(u,-.055,.068))*(1-u**2)**.79*(1+flute+.009*cos(201*u+.9*sin(a*3)));
      return [p.x-d.y*r*cos(a)*bend,p.y+lerp(.91,d.x,bend)*r*cos(a),p.z+r*.83*sin(a)];
    },.5);

    // Swept elliptical blades with a twisted central ridge. The tip is
    // a free end, so it can flex independently without pulling the root.
    function lock(path:Point[],width:number,depth:number,phase=random(),kind=2){
      const axis=curve(path);
      const twist=(phase-.5)*1.85;
      patch(side,kind,mobile?9:13,mobile?8:12,(u,v)=>{
        if(v===0)axis.getPoint(u,centre);
        const p=centre,a=v*tau;
        const f=(.29+.71*smoothstep(u,0,.28))*(.87+.18*sin(u*PI))*(1-u**1.35)**.82;
        const x=cos(a)*width*f,z=(sin(a)+.19*Math.max(0,sin(a))**12)*depth*f;
        return [p.x+x*cos(twist*u)-z*sin(twist*u),p.y,p.z+z*cos(twist*u)+x*sin(twist*u)];
      },phase);
    }

    // Four ranks of overlapping mantle scales, from the nape to the beard.
    for(let rank=0;rank<4;rank++){
      const n=rank===0?14:11;
      for(let j=0;j<n;j++){
        const k=j/(n-1),q=random(),x=.14+1.26*k;
        const y=1.43-.42*k-.24*rank+.19*q;
        const z=-.7+.41*rank-.28*k+.09*q;
        const reach=x+.08+.72*k-.093*rank;
        const end=-2.65+.98*k-.065*rank+.69*q;
        lock([[x,y,z],[x+.36*k,lerp(y,end,.35),z+.22],
          [reach,lerp(y,end,.73),z+.39],[reach-.23+.64*q,end,z+.43-.39*k]],
          .24+.16*q,.22+.11*q);
      }
    }
    for(let j=0;j<14;j++){
      const k=j/13,q=random();
      lock([[.18+.83*k,-.45,.94-.35*k],[.12+.94*k,-1.23,1.03-.33*k],
        [.19+1.03*k,-1.64,1.13-.4*k],[1.31*k,-2.65+.54*k+.31*q,.94-.75*k]],.156+.07*q,.19);
    }
    for(let j=0;j<9;j++){
      const k=j/8;
      lock([[.59+.63*k,.25+.24*k,.64-.27*k],[.77+.47*k,-.12,.93-.39*k],
        [.8+.58*k,-.67,1.04-.44*k],[.69+1.02*k,-1.92+.67*k+.41*random(),.91-.64*k]],.19,.148);
    }
    // Overhanging brows slope down towards the bridge. Their lower
    // edges frame the eyes, leaving a shadowed bed for the irises.
    for(let j=0;j<4;j++){
      const k=j/3;
      lock([[1.19-.34*k,.89+.29*k,.63+.16*k],[.97-.27*k,.65+.14*k,.9+.12*k],
        [.68-.19*k,.452+.13*k,1+.1*k],[.36-.1*k,.16+.07*k,1.17]],.25,.122,.35+k*.25,4);
    }
    for(let j=0;j<5;j++){
      const k=j/4;
      lock([[.05+.3*k,1.22+.09*k,1.11],[.06+.33*k,.72,1.13],
        [.045+.24*k,.22,1.19],[.08+.35*k,-.72+.16*k,1.54-.16*k]],.135,.085,.32+.23*k,4);
    }
    lock([[.08,-1.29,1.41],[.3,-1.3,1.37],[.47,-1.25,1.28],[.62,-1.12,1.12]],.082,.051,.5,4);
  }
  // Fine guard hairs break up the silhouette of the thicker locks.
  const hairs=new THREE.BufferGeometry(),lines:number[]=[],weights:number[]=[],segments:number[]=[];
  function joinPrevious(){
    const i=lines.length/3;
    segments.push(i-1,i);
  }
  for(const side of [-1,1]){
    for(let j=0;j<(mobile?600:1150);j++){
      const k=random(),a=random(),r=random(),chin=j%4===0;
      const x=chin?.58*k:.78+.58*k,y=chin?-1.15:.46+k*.57;
      const end=chin?-2.67+.46*k+.49*r:-2.26+.93*k+.63*r;
      const z=chin?1.25-.28*k:.97-.68*k+.13*a;
      const gain=.034+.22*random()**5;
      for(let i=0;i<=12;i++){
        if(i)joinPrevious();
        const u=i/12;
        const sway=sin(u*8+8*k+2*r)*u*.13+u*u*.27*(a-.5);
        lines.push(side*(x+sway+u*(chin?.23:.11+.78*k)),lerp(y,end,u),z+.11*sin(u*5+2*k)-.23*u);
        weights.push(u,gain,a);
      }
    }
  }
  // Short, swept guard hairs around the muzzle catch the breathing light.
  for(const side of [-1,1])for(let j=0;j<82;j++){
    const k=random(),x=.43+.15*k,y=-.89-.29*k,length=.17+.36*random();
    const bend=.18*random(),gain=.04+.19*random();
    for(let i=0;i<=7;i++){
      if(i)joinPrevious();
      const t=i/7;
      lines.push(side*(x+t*length),y+t*(.04-t*bend),1.56-.26*k+.1*sin(t*PI));
      weights.push(t,gain,k);
    }
  }
  hairs.setIndex(segments);
  hairs.setAttribute("position",new THREE.Float32BufferAttribute(lines,3));
  hairs.setAttribute("weight",new THREE.Float32BufferAttribute(weights,3));
  const body=new THREE.BufferGeometry();
  body.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
  body.setAttribute("detail",new THREE.Float32BufferAttribute(detail,4));
  body.setIndex(indices);
  body.computeVertexNormals();

  // A loose shell of glints breaks into a vortex as the camera moves.
  const motes=new THREE.BufferGeometry();
  const points:number[]=[],seed:number[]=[];
  for(let j=0;j<(mobile?3600:7800);j++){
    const a=random()*tau,r=1.46+random()**2*1.87;
    points.push(r*cos(a),r*sin(a)-.19,random()*3.5-1.8);
    seed.push(random());
  }
  motes.setAttribute("position",new THREE.Float32BufferAttribute(points,3));
  motes.setAttribute("seed",new THREE.Float32BufferAttribute(seed,1));
  // Barycentric samples lie on the actual triangles. Both travel
  // directions use the same surface positions, with no CPU particle loop.
  const count=mobile?12000:24000;
  const frost=new THREE.BufferGeometry();
  const base=new Float32Array(count*3),keys=new Float32Array(count);
  for(let j=0;j<count;j++){
    const at=3*Math.floor(random()*(indices.length/3));
    const a=3*indices[at],b=3*indices[at+1],c=3*indices[at+2];
    const u=sqrt(random()),v=random()*u;
    for(let k=0;k<3;k++)base[j*3+k]=(1-u)*positions[a+k]+(u-v)*positions[b+k]+v*positions[c+k];
    keys[j]=random();
  }
  frost.setAttribute("position",new THREE.BufferAttribute(base,3));
  frost.setAttribute("seed",new THREE.BufferAttribute(keys,1));
  return {body,motes,hairs,frost};
}
