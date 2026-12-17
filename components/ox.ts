import * as THREE from "three";

const tau=2*Math.PI;
const {sin,cos,pow,abs,sqrt,exp}=Math;
const {smoothstep,lerp}=THREE.MathUtils;
type XYZ=[number,number,number];
type Sample=(u:number)=>XYZ;
const curve=(path:XYZ[])=>new THREE.CatmullRomCurve3(path.map(p=>new THREE.Vector3(...p)),false,"catmullrom",.44);

// The skull is lofted from horizontal sections. Each slice records the
// cheek radius, height and forward reach of the bridge of the nose.
const skull=curve([[.03,1.94,.45],[.83,1.77,.65],[1.22,1.21,.83],
  [1.16,.57,.91],[.93,.07,1.05],[.76,-.49,1.34],[.68,-.92,1.48],
  [.58,-1.35,1.30],[.18,-1.62,1.03]]);
function face(f:number,a:number,offset=0):XYZ{
  const section=skull.getPoint(f);
  const x=section.x*sin(a), y=section.y;
  const hollow=exp(-(((abs(x)-.735)/.295)**2+((y-.45)/.22)**2));
  const brow=exp(-(((abs(x)-.66)/.48)**2+((y-.74)/.17)**2));
  return [x+sin(a)*offset,y,(section.z+offset)*cos(a)-.16*hollow+.11*brow];
}

const boss=curve([[.054,1.45,.68],[.35,1.63,.7],[.78,1.66,.64],
  [1.16,1.43,.5],[1.44,.92,.38],[1.67,.42,.29],[2.04,.19,.36],
  [2.45,.31,.56],[2.70,.71,.84],[2.74,1.12,1.05],[2.63,1.52,1.24]]);
function horn(u:number,a:number,r:number,side:number):XYZ{
  // Flatten the boss at the midline, sweep down past the eye and taper
  // towards the upturned tip. Flutes and growth rings follow the bend.
  const p=boss.getPoint(u), v=boss.getTangent(u);
  const width=(.46+.08*sin(u*18))*(1-smoothstep(u,.08,.46))+.29*smoothstep(u,.08,.46);
  const radius=r*width*pow(1-u,.86)*(.99+.029*sin(256*u+2*sin(a*3))+.014*sin(37*a+12*u));
  const nx=-v.y*smoothstep(u,0,.16), ny=lerp(1,v.x,smoothstep(u,0,.16));
  return [side*(p.x+nx*radius*cos(a)),p.y+ny*radius*cos(a),p.z+radius*sin(a)*.85];
}

type Layer={positions:number[],data:number[]};
function geometry(layer:Layer){
  const g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.Float32BufferAttribute(layer.positions,3));
  g.setAttribute("grain",new THREE.Float32BufferAttribute(layer.data,3));
  return g;
}

export function sculpt(mobile:boolean){
  let state=721;
  function random(){state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;}
  const density=mobile?.57:1;
  const lines:Layer={positions:[],data:[]}, motes:Layer={positions:[],data:[]};
  const hide=new THREE.BufferGeometry();
  const surface:number[]=[], triangles:number[]=[];
  function skin(fn:(u:number,v:number)=>XYZ,rows:number,cols:number){
    const base=surface.length/3;
    for(let j=0;j<=rows;j++) for(let k=0;k<=cols;k++){
      surface.push(...fn(j/rows,k/cols));
      const i=base+j*(cols+1)+k;
      if(j*k>0) triangles.push(i-1,i,i-cols-1,i-1,i-cols-1,i-cols-2);
    }
  }
  skin((u,v)=>face(u,(v-.5)*Math.PI,-.025),56,58);
  function dust(p:XYZ,power:number,seed:number,wind:number){
    motes.positions.push(...p);
    motes.data.push(power,seed,wind);
  }
  function stroke(fn:Sample,steps:number,intensity:number,wind=0,fade=true){
    let last=fn(0);
    const seed=random();
    const value=(t:number)=>intensity*(fade?(.14+.86*sin(t*Math.PI)):1);
    for(let i=1;i<=steps;i++){
      const u=i/steps,p=fn(u);
      lines.positions.push(...last,...p);
      lines.data.push(value(u-1/steps),seed,wind*(u-1/steps),value(u),seed,wind*u);
      if(random()<.33)dust(p,(.16+random()**4*1.9)*sqrt(value(u)),random(),wind*u);
      last=p;
    }
  }
  for(const side of [-1,1]){
    skin((u,v)=>horn(u,v*tau,.947,side),148,48);
    for(let i=0;i<200*density;i++){
      const a=random()*Math.PI;
      stroke(u=>horn(u,a+.085*sin(8*u+a*2),1,side),100,
        (.025+.096*random()**3+.18*abs(cos(a))**12)*(1+.67*cos(a)),0,false);
    }
    for(let i=0;i<150*density;i++){
      const f=random()**1.32;
      stroke(u=>horn(Math.min(1,f+.003*sin(u*Math.PI)),u*Math.PI,1.01,side),19,.045+random()**4*.24);
    }
    // Outer guard hairs, longer along the cheeks, swept into separate locks.
    for(let i=0;i<1480*density;i++){
      const k=random(), x=.47+1.03*k, y=1.54-.73*k+.32*random();
      const length=1.28+1.92*random()+.75*(1-k);
      const phase=13*k+random()*.54, depth=random()*.49-.28;
      const shine=(.021+.12*random()**4)*(.7+.48*sin(phase*2));
      stroke(u=>{
        const wave=sin(u*9+phase)*.065+sin(u*16+phase)*.028;
        return [side*(x+(.62-.29*k)*sin(u*2.28)+wave*u*2.4),y-u*length,
          depth+.22*cos(u*4+phase)+.14*sin(Math.PI*u)];
      },17,shine,.35+random()*.75);
    }
    // Short down follows the contours of the forehead and nose. Preserve
    // negative space around the dark orbital sockets and the muzzle.
    for(let i=0;i<3920*density;i++){
      const f=.13+random()*.74,a=random()*1.55;
      const [x,y]=face(f,a);
      if((((x-.74)/.29)**2+((y-.46)/.174)**2)<1 || (y<-.48&&x<.6))continue;
      const l=.028+.073*random(),height=random()*.042;
      const stripe=sin(a*23+f*9)*.5+.5;
      const sheen=.66+.85*stripe+.48*sin(a)**6+1.42*exp(-((x-.52)**2/.038))*smoothstep(f,.37,.63);
      stroke(u=>face(f+u*l,side*(a+(.125+.12*cos(f*9))*u*sin(a*2)),height+.04*sin(u*2.3)),4,
        (.047+.21*random()**4)*sheen,.045);
    }
    // Long cheek locks turn forward from the temples, then break up at
    // different heights. Keep their roots behind the horn and the eye.
    for(let i=0;i<670*density;i++){
      const k=random(),l=.92+1.76*random(),phase=11*k+random()*.5;
      const x=.77+.63*k,y=.42+.86*k+.21*random(),z=.57-.37*k+.18*random();
      stroke(u=>[side*(x+.20*sin(4*u+.8*k)+.11*sin(u*8+phase)*u),
        y-u*l,z+.21*sin(u*3)-u*u*.3+.073*cos(u*7+phase)],15,
        (.012+.086*random()**4)*(.67+.56*cos(phase)),.46+random()*.49);
    }
    // Almond-shaped lids and heavy brow.
    for(let i=0;i<84*density;i++){
      const v=random(), upper=i%3!==0;
      stroke(u=>{
        const x=.51+.47*u, y=.414+.119*u+(upper?1:-1)*(.063+.19*v)*sin(u*Math.PI);
        return [side*x,y,.922-.342*u+.045*sin(u*Math.PI)+.045*v];
      },13,(upper?.14:.069)*(.28+random()));
    }
    // Chin fringe and whiskers below the muzzle.
    for(let i=0;i<750*density;i++){
      const a=random()*1.5,l=.24+.84*random(),phase=random()*5;
      stroke(u=>[side*(.61*sin(a)+.09*sin(u*4+phase)*u+.13*u),
        -.93-.22*cos(a)-u*l,1.04+.48*cos(a)-u*(.22+.27*u)],10,.028+.12*random()**3,.48);
    }
    for(let i=0;i<70*density;i++){
      const k=random(),l=random();
      stroke(u=>[side*(.29+k*.19+u*(.28+l*.3)),-1.03-.19*k-u*u*.24+u*.13*l,
        1.48-.17*k+.15*sin(u*2.6)],7,.038+.09*random(),.22);
    }
  }
  // Soft triangular nose pad. Two oblique flared nares hollow the surface.
  function nose(a:number,b:number):XYZ{
    const x=.62*a*(1+.16*b), y=-.91+.393*b;
    const z=1.28+.48*sqrt(Math.max(0,1-a*a-b*b))-.055*b;
    return [x,y,z];
  }
  function nostril(a:number,b:number){
    return ((abs(a)-.54)/.224)**2+((b-.05-(abs(a)-.54)*.68)/.236)**2;
  }
  skin((u,v)=>nose(cos(u*tau)*v,sin(u*tau)*v),66,20);
  for(let i=0;i<8000*density;i++){
    const a=random()*2-1,b=random()*2-1,r=a*a+b*b;
    if(r>1||nostril(a,b)<1)continue;
    const p=nose(a,b);p[2]+=.011;
    dust(p,(.03+.46*random()**4)*(.32+Math.max(0,b)+r*.57),random(),0);
  }
  for(const side of [-1,1]){
    for(let i=0;i<22*density;i++){
      const r=1.03+random()*.27;
      stroke(u=>{
        const a=.54+.224*r*cos(u*tau),b=.05+(a-.54)*.68+.236*r*sin(u*tau);
        const p=nose(a*side,b);p[2]+=.013;return p;
      },32,.045+random()*.088);
    }
    for(let i=0;i<21;i++){
      const k=random();
      stroke(u=>[side*.56*u,-1.26-.064*k+.095*u*u,1.526-.35*u*u],12,.098);
    }
  }
  for(let i=0;i<4500*density;i++){
    const a=random()*tau,r=1.18+random()*1.64;
    dust([cos(a)*r*1.23,sin(a)*r-.25,random()*2.8-1.6],.08+.62*random()**4,random(),1.4);
  }
  hide.setAttribute("position",new THREE.Float32BufferAttribute(surface,3));
  hide.setIndex(triangles);
  hide.computeVertexNormals();
  return {hide,lines:geometry(lines),motes:geometry(motes)};
}
