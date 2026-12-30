// The trestle is yawed but level. Wheel radii and valve gear stroke are
// measured in metres along its centreline, not in display coordinates.
export const runningGear=`
  if((k>=105.&&k<=107.)||k==112.){
    float travel=mod(railTravel+67.,140.)-67.;
    vec3 along=vec3(cos(.446),.0,sin(.446));
    if(k==105.){
      float phase=-travel/local.z;
      mat2 spin=mat2(cos(phase),sin(phase),-sin(phase),cos(phase));
      vec2 delta=spin*local.xy-local.xy;
      p+=along*delta.x+vec3(0.,delta.y,0.);
      vec2 ns=vec2(dot(n,along),n.y);
      delta=spin*ns-ns;
      n+=along*delta.x+vec3(0.,delta.y,0.);
    }
    if(k==106.){
      float phase=-travel/.959+local.y;
      p+=along*(.377*cos(phase))+vec3(0.,.377*sin(phase)*local.x,0.);
    }
    if(k==112.){
      float cycle=fract(local.x+t*.439);
      float size=(.34+1.611*cycle)*(.83+.21*cos(13.31*normal.y+local.x*17.)+.19*sin(9.31*normal.x+local.x*23.17));
      p+=normal*size+vec3(.0,4.371*cycle,.531*cycle*cycle);
      p-=along*(cycle*10.361+1.61*cycle*sin(9.3*local.x+cycle));
      A.z=cycle;
    }
    p+=along*travel;
  }
`
export const rollingStock=`
  if((k>=105.&&k<=107.)||k==112.){
    float u=dot(P.xz-vec2(0.,-31.),vec2(cos(.446),sin(.446)));
    if(u< -48.71||u>31.41)discard;
    float reveal=smoothstep(-48.63,-43.11,u)*(1.-smoothstep(26.73,31.13,u));
    vec3 sky=mix(vec3(.254,.16,.271),vec3(1.,.443,.11),smoothstep(.13,.98,n.y));
    col=C*vec3(1.13,.996,1.076)*(.813+.36*nl+.311*max(0.,n.z));
    col+=vec3(.99,.697,.343)*(.34*back+.81*spec);
    col+=sky*(.31*max(0.,n.y)+.18*max(0.,-n.z));
    if(C.r>.8&&C.g>.621)col+=C*1.07;
    col=mix(vec3(.066,.024,.049),col,reveal);
    if(k==112.){
      float fade=1.-smoothstep(.53,.987,A.z);
      float body=smoothstep(-.09,.66,dot(E,n));
      opacity=fade*reveal*body*(.791+.431*tex.r);
      col=mix(vec3(.391,.241,.293),vec3(1.,.767,.54),.43*nl+.13+.27*fine.g+.21*tex.r);
    }
  }
`
