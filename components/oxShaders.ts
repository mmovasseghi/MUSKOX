// A travelling, reversible boundary shared by the mesh and its ice crystals.
const formation=`
  float front(vec3 p,float cut){
    float side=abs(p.x)*.038;
    float sweep=(1.-2.*smoothstep(-.12,.12,cut))*p.y*.055;
    return abs(cut)+side+sweep+.021*sin(8.*p.y+3.*p.x);
  }
`;

// Lighting in view space keeps the long cool softbox reflections moving
// across the metal when the visitor turns the sculpture.
export const bodyVertex=`${formation}
  attribute vec4 detail;
  uniform float t,cut;
  varying vec4 grain;
  varying vec3 n,view,local;
  varying float open;
  void main(){
    grain=detail;
    local=position;
    vec3 p=position;
    float u=detail.x,id=detail.w;
    float mane=1.-step(.5,abs(detail.z-2.));
    float gust=sin(t*2.1+p.y*2.8+id*4.)+.54*cos(3.1*t+p.x*4.+p.y);
    p.x+=mane*u*u*(.089*gust-.06);
    p.z+=mane*u*u*.13*sin(t*1.7+id*6.+p.y);
    float k=abs(cut);
    open=smoothstep(.18,.74,front(local,cut)+(.11*id-.065)*mane);
    float a=6.283*id+cut*2.;
    p+=open*open*mane*vec3(1.46*cos(a),1.4*sin(a),id*2.-.4);
    p.x+=sign(p.x)*open*open*step(.5,detail.z)*.25;
    float breath=sin(t*1.047);
    if(abs(detail.z-3.)<.5){
      p.x*=1.+.037*breath;
      p.z+=.024*breath;
    }
    p*=1.-smoothstep(.56,1.,k)*.34;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    view=-mv.xyz;
    n=normalMatrix*normal;
    gl_Position=projectionMatrix*mv;
  }`;

export const bodyFragment=`
  uniform float t,cut;
  varying vec4 grain;
  varying vec3 n,view,local;
  varying float open;
  float sq(float v){return v*v;}
  void main(){
    float u=grain.x,v=grain.y,id=grain.w;
    float dv=fwidth(v);
    vec2 footprint=fwidth(local.xy);
    if(open>.95)discard;
    float horn=1.-step(.5,abs(grain.z-1.));
    float mane=1.-step(.5,abs(grain.z-2.));
    float nose=1.-step(.5,abs(grain.z-3.));
    vec3 V=normalize(view),N=normalize(n);
    if(dot(V,N)<0.)N=-N;
    vec3 R=reflect(-V,N);
    float edge=pow(1.-clamp(dot(V,N),0.,1.),3.);
    float sun=max(0.,dot(N,normalize(vec3(-.65,.98,.35))));
    float sky=smoothstep(-.32,.88,R.y);
    float strip=exp(-sq((R.x+.56+.27*R.y)*7.))*sky;
    float bounce=exp(-sq((R.x-.69+.14*R.y)*6.))*(.9-.4*R.y);
    float kick=max(0.,dot(N,normalize(vec3(.72,.61,-.42))));
    float crown=pow(max(0.,dot(R,normalize(vec3(-.65,.66,.32)))),18.);
    // Fade frequencies above the screen sampling limit as locks recede.
    float thread=sin(488.*v+4.*sin(15.*u+v*19.))*(1.-smoothstep(.003,.007,dv))
                +sin(172.*v+u*6.)*(1.-smoothstep(.009,.019,dv));
    float weave=.83+.08*thread;
    vec3 steel=vec3(.015,.04,.078)+vec3(.17,.35,.51)*sun*sun
        +vec3(.11,.19,.26)*sky+vec3(.62,.82,1.)*(strip+.79*crown)
        +vec3(.06,.51,1.)*bounce+vec3(.32,.7,1.)*kick;
    vec3 rim=vec3(.39,.81,1.)*edge;
    vec3 color=steel*weave+rim;
    if(horn>.5){
      float rings=.5+.5*sin(280.*u+2.*sin(v*18.+u*10.));
      float gold=1.-smoothstep(.0,.0035,min(abs(u-.645),abs(u-.625)));
      gold=max(gold,1.-smoothstep(.004,.007,abs(u-.59)));
      float line=abs(v-.248-.038*sin(7.*u));
      float inlay=(1.-smoothstep(.0,.01,line))*smoothstep(.26,.52,u);
      // A pulse runs from the boss to each tip every four beats.
      float light=exp(-sq((u+.32-1.64*fract(t/3.))*8.));
      float groove=.5+.5*cos(v*75.398+u*8.);
      float carving=abs(v-.252-.029*sin(18.*u+v*15.));
      float tracing=exp(-carving*135.)*smoothstep(.15,.34,u);
      color=(steel*1.09+vec3(.018,.068,.124))*(.81+.09*weave+.13*rings)+rim;
      color+=vec3(.34,.68,.94)*(smoothstep(.73,1.,u)+.57*light);
      color=mix(color,vec3(1.,.61,.21)*(.56+.45*sun+.36*sky+.52*light),gold);
      color+=vec3(.36,.82,1.)*(inlay*(.4+light)+tracing*(.42+1.2*light)+.11*groove);
      color+=vec3(1.,.65,.35)*gold*light;
    }else if(nose>.5){
      float x=abs(local.x)/(.697*(1.+.14*(local.y+.877)/.395))-.55;
      float y=(local.y+.877)/.395-.075-x*.68;
      float holes=sq(x/.245)+sq(y/.28);
      float pore=sin(206.*x+cos(109.*y))+sin(152.*y+sin(x*134.));
      float grainLight=.5+.25*pore*(1.-smoothstep(.005,.013,max(footprint.x,footprint.y)));
      color=(steel*.42+rim*.54)*(.11+.89*smoothstep(.57,1.,holes))*(.81+.24*grainLight);
      color+=vec3(.28,.49,.6)*pow(sun,5.)*grainLight;
      color+=vec3(.11,.17,.21)*exp(-sq((holes-1.2)*5.));
    }else if(mane>.5){
      float band=exp(-sq((local.y-3.+mod(t*1.5,9.)+.37*local.x)*2.7));
      float fleck=pow(abs(sin(v*119.+u*6.)),10.);
      float silk=.82+.18*sin(255.*v+u*9.+sin(66.*v+u*4.))*(1.-smoothstep(.006,.013,dv));
      color=(steel*(.25+.58*id)+rim*.86)*weave*silk;
      color+=vec3(.07,.31,.51)*fleck*pow(max(0.,dot(R,normalize(vec3(-.15,.56,.81)))),5.);
      color+=vec3(.02,.36,.66)*(band*.6+pow(u,3.))*(.46+fleck)*id;
      color*=.4+.6*smoothstep(-2.8,-1.,local.y);
    }else{
      color*=.56;
      if(grain.z<.5){
        float socket=sq((abs(local.x)-.76)/.4)+sq((local.y-.24)/.27);
        color*=.16+.84*smoothstep(.27,1.4,socket);
      }
    }
    float seam=exp(-sq((open-.51)*5.3));
    color+=vec3(.29,.78,1.)*seam;
    gl_FragColor=vec4(color,1.-smoothstep(.39,.95,open));
  }`;

export const planeVertex=`
  varying vec2 st;
  void main(){ st=uv*2.-1.; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;

export const eyeFragment=`
  uniform float t,blink,cut;
  varying vec2 st;
  void main(){
    vec2 p=st*vec2(2.38,3.63);
    float r=length(p);
    float lid=1.-smoothstep(.77,1.,abs(p.y+.21*p.x*p.x)/max(.02,blink)+p.x*p.x);
    vec2 eye=(p-vec2(.075*sin(.86*t),.04*cos(t*.73)))*vec2(1.26,.89);
    float d=length(eye);
    float iris=1.-smoothstep(.69,.87,d);
    float fibers=.74+.18*sin(atan(eye.y,eye.x)*31.+d*3.);
    float pupil=1.-smoothstep(.36,.43,length(eye*vec2(.88,2.42)));
    vec3 c=vec3(1.,.31,.038)*(.49*exp(-1.77*r)+.13*exp(-abs(p.y)*14.-abs(p.x)*1.2));
    c+=vec3(1.,.55,.065)*lid*(.28+iris*1.48*fibers)*(1.-pupil);
    c+=vec3(.94,.86,.6)*exp(-abs(d-.52)*13.)*lid*.61;
    c+=vec3(.97,.99,1.)*exp(-length((eye-vec2(-.23,.24))*13.))*3.5*lid;
    float power=blink*(1.-smoothstep(.16,.43,abs(cut)))*(1.-smoothstep(.72,1.,length(st)));
    gl_FragColor=vec4(c*power,min(c.r,.82)*power);
  }`;

export const coronaFragment=`
  varying vec2 st;
  uniform float t,cut;
  void main(){
    vec2 p=st*1.62;
    float r=length(p),a=atan(p.y,p.x);
    float radius=1.+.018*sin(t*1.047)+.42*cut;
    float arc=abs(r-radius);
    float shock=fract((t-2.28)/3.);
    float wave=exp(-abs(r-radius-.47*shock)*81.)*pow(1.-shock,2.);
    float f=.48+.23*sin(61.*a-t)+.19*sin(145.*a+t)+.1*sin(91.*a+2.*t);
    float rays=exp(-arc*(8.+f*26.));
    float w=max(fwidth(r),.002);
    float light=pow(max(0.,sin(a+t*1.047)),28.);
    vec3 blue=vec3(.12,.51,1.);
    vec3 c=blue*(wave*.97+rays*.53+exp(-arc*4.)*.27);
    c+=vec3(.67,.89,1.)*exp(-arc/(w*1.45))*(.55+light);
    c+=blue*.22*exp(-abs(arc-.057)*130.);
    c+=vec3(.78,.93,1.)*light*exp(-arc*14.);
    c+=blue*exp(-abs(p.y-radius)*68.-abs(p.x)*2.8);
    float alpha=(1.-smoothstep(.22,.74,abs(cut)))*(1.-smoothstep(1.32,1.6,r));
    gl_FragColor=vec4(c*alpha,c.b*alpha*.63);
  }`;

export const frostVertex=`${formation}
  uniform float cut,t,px,portrait;
  attribute float seed;
  varying vec3 tint;
  void main(){
    float wave=front(position,cut);
    if(wave<=.19){gl_Position=vec4(2.,2.,0.,1.);gl_PointSize=1.;tint=vec3(0.);return;}
    float spread=smoothstep(.3,.94,wave+.085*seed);
    float a=seed*117.+spread*4.5*sign(cut)+.19*t;
    vec3 p=position;
    vec3 release=vec3(cos(a)*(1.2+seed*3.7),sin(a)*3.1,seed*4.-1.);
    release.x+=cut>0.?1.4:-1.4;
    p+=spread*release;
    p.z+=.027;
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    gl_PointSize=clamp(px*(1.3+2.7*seed*seed+spread*2.)*7./max(1.,-mv.z),1.,9.);
    float f=smoothstep(.19,.46,wave)*(1.-smoothstep(.62,.98,abs(cut)));
    if(portrait>.5){
      // The crystals follow two helical streams in view space. The incoming
      // sweep winds down onto the head, the outgoing one traces the M.
      float k=abs(cut), flow=smoothstep(.26,.83,k);
      float side=position.x<0.?-1.:1.;
      float u=fract(seed*53.17);
      float spin=6.283185*(u+1.17*k)+.44*t;
      float arc=sin(u*3.141593);
      vec2 trail=cut<0.?
        vec2(.76*cos(spin)+.11,.43+1.37*(u-.5)):
        vec2(.08+.74*u,.35+.39*arc-.19*u+.09*sin(spin));
      trail.x*=side;
      trail+=position.xy*vec2(.071,.053)*(1.3-arc*.65);
      vec3 path=vec3(trail.x/projectionMatrix[0][0],trail.y/projectionMatrix[1][1],-1.);
      mv.xyz=mix(mv.xyz,path*(6.+1.25*cos(spin)),flow);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=mix(gl_PointSize,px*(1.1+2.15*seed),flow);
      f*=1.-flow*.57;
    }
    tint=mix(vec3(.12,.56,.97),vec3(.83,.98,1.),seed)*f*(.56+.4*cos(t*4.+seed*47.));
  }`;

export const dustVertex=`
  uniform float t,cut,px;
  attribute float seed;
  varying vec3 tint;
  void main(){
    float k=abs(cut),u=fract(seed*473.+t*.127);
    vec3 p=position;
    float a=t*(.06+.2*seed)+cut*(1.+3.*seed);
    p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;
    p.xy*=1.+.06*sin(t+seed*100.)-k*.33;
    p.z+=u*.56+k*(seed*9.-2.);
    vec4 mv=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mv;
    gl_PointSize=clamp(px*(.8+2.9*pow(seed,8.))*(1.+k*3.)*8./max(1.,-mv.z),1.,13.);
    tint=mix(vec3(.28,.69,1.),vec3(1.,.56,.16),step(.92,seed));
    tint*=(.34+.54*seed)*sin(3.14159*u)*(1.-smoothstep(.6,1.,k));
  }`;
export const dustFragment=`
  varying vec3 tint;
  void main(){
    vec2 p=gl_PointCoord-.5;
    float sparkle=1.-smoothstep(.0,.48,abs(p.x)+abs(p.y));
    gl_FragColor=vec4(tint,smoothstep(.0,.85,max(tint.b,tint.r))*.42)*sparkle;
  }`;

export const hairVertex=`
  uniform float t,cut;
  attribute vec3 weight;
  varying float power;
  void main(){
    vec3 p=position;
    float u=weight.x,id=weight.z;
    float gust=sin(t*2.1+p.y*2.8+id*4.)+.54*cos(3.1*t+p.x*4.+p.y);
    p.x+=u*u*(.104*gust-.09);
    power=weight.y*(1.-smoothstep(.08,.32,abs(cut)))*sin(u*3.14159);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  }`;
export const hairFragment=`
  varying float power;
  void main(){gl_FragColor=vec4(.31,.75,1.,power);}
`;
