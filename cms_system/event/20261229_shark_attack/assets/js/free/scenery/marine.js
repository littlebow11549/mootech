// A lateral tail beat drives the peduncle before the tips. Runoff is
// attached only at its birth. The lower drops trail the flukes by the
// ballistic flight time sqrt(2h/g).
export const flukeMotion=`
  if(k==48.||k==49.||k==50.){
    float drop=k==49.?local.x:0.;
    float reach=k==49.?local.y:0.;
    float age=sqrt(max(.0,drop*reach*.204));
    float now=t-age;
    float a=now*1.073;
    float y=p.y+drop*reach;
    float lever=smoothstep(-4.,12.7,y);
    float roll=lever*(.086*sin(a-.068*y)+.019*sin(a*2.31));
    float sweep=sin(a*.873+.369)-.43*sin(a*1.71);
    float lift=1.59*sin(a-.43)+.61*sin(2.*a+.87);
    float blade=abs(p.x-25.3);
    vec2 base=vec2(21.41,0.);
    mat2 M=mat2(cos(roll),sin(roll),-sin(roll),cos(roll));
    p.xy=M*(vec2(p.x,y)-base)+base;
    p.y+=lift*(.67+.33*lever)+.71*lever*sin(1.3*a-.22*blade)-drop*reach;
    p.x+=lever*sweep+.33*sin(a*1.13);
    p.z+=1.44*lever*sin(a-.074*y)+.026*blade*sin(.123*blade+a)*lever;
    n.xy=M*n.xy;
    if(k==49.){
      float strand=local.z+age*4.1;
      p.x+=age*(.14*sin(5.1*strand+t)+.17*sweep);
      p.z+=age*(.31*cos(3.*strand+t)+.16*lift);
    }
  }
`
export const marine=`
    if(k==48.){
      vec2 cell=vec2(P.x*.136-.062*P.z,.067*P.y);
      vec2 v=texture2D(noiseTex,cell+.11*fine.xy).rg;
      float speck=v.y*.42+.27*fine.g+.15*tex.r+.16*fine.r;
      float edge=smoothstep(.234,.354,A.y+.36*(v.x-.47)+.12*(fine.r-.5))*
        (1.-smoothstep(.63,.729,A.y+.38*(tex.g-.5)+.19*(fine.g-.47)));
      float mottle=smoothstep(.421,.52,speck+.18*v.x-.084);
      float white=mottle*edge*A.z;
      vec3 skin=vec3(.029,.047,.113)+vec3(.074,.107,.162)*speck;
      vec3 pale=vec3(.828,.783,.716)*(.83+.36*speck);
      float side=.51+.41*abs(n.x)+nl*.26;
      col=mix(skin,pale,white)*side;
      float edgeLight=pow(clamp(1.-dot(n,E),0.,1.),1.81);
      vec3 cold=vec3(.19,.361,.81)*(.11+smoothstep(.17,.77,n.y+.14*v.r));
      float line=pow(.5+.5*sin(18.*P.x-4.38*P.y+3.4*v.r+.58*tex.g),17.);
      col+=cold*(.39*speck+.77*edgeLight)+.067*line*vec3(.47,.69,1.);
      col+=vec3(.93,.706,.546)*edgeLight*(.41+.71*smoothstep(.41,.619,tex.x));
      col+=vec3(.181,.204,.286)*spec+vec3(.233,.319,.551)*smoothstep(.61,.74,speck);
      col*=.81+.27*smoothstep(-.26,1.89,P.y);
    }
    if(k==49.){
      float t0=A.z-2.94*seconds+8.*A.x+.74*tex.g;
      float v0=.5+.5*sin(9.9*t0+.67*cos(13.8*t0));
      float glitter=smoothstep(.41,.97,v0);
      opacity=(.56+.429*glitter)*(1.-smoothstep(.81,.976,A.x)*(1.-glitter));
      col=mix(vec3(.41,.731,.997),vec3(1.1,1.21,1.29),.1+.5*back+.69*glitter);
    }
    if(k==50.){
      col=C*(.61+.28*n.y+.17*nl+.18*fine.g)+.21*spec+.241*back;
    }
    if(k==51.){
      vec3 coat=mix(C,C*vec3(.31,.336,.38),smoothstep(.599,.696,tex.g+.19*fine.g-.123));
      col=coat*(.56+.23*n.y+.38*nl+.31*fine.r)+vec3(.987,.738,.523)*(.49*back+.151*spec);
    }
`
