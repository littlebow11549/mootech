// The world-space window pattern is shared by the mat and the painted lines.
function light24(name,mat) {
  let vertex='',frag='';
  if (name==='Motes') {
    vertex='transformed.x+=.26*sin(time14*.57+position.z);transformed.y+=.21*cos(time14*.37+position.x);';
    frag='diffuseColor.rgb*=.62+.36*sin(time14+pos14.z);';
  }
  if(/^Indigo mat/.test(mat.name)||name==='ReturnMat')frag+=`
    vec2 p24=pos14.xz;
    vec2 pane=vec2(p24.x*1.03,p24.y-.61*p24.x+6.5);
    vec2 f=abs(fract(pane/vec2(1.2,1.37))-.5);
    vec2 bar=smoothstep(vec2(.012),vec2(.079),f);
    vec2 edge=abs(fract(pane/vec2(3.6,2.74))-.5);
    float sun=smoothstep(-1.2,4.3,p24.x)*(1.-smoothstep(3.3,6.,abs(pane.y)));
    float grate=bar.x*bar.y*smoothstep(.0,.055,min(edge.x,edge.y));
    float texture24=clamp(diffuseColor.b*4.,.16,1.);
    vec3 e=normalize(cameraPosition-pos14);
    float shine=pow(max(0.,dot(e,normalize(vec3(-.69,.31,.69)))),9.);
    float fleck=fract(52.982*fract(dot(floor(pos14.xz*246.),vec2(.06711,.00584))));
    diffuseColor.rgb=diffuseColor.rgb*vec3(.81,.97,1.21)*(.81+.24*fleck);
    diffuseColor.rgb+=vec3(1.,.67,.34)*sun*(.023+grate*.76)*(.21+texture24*.72+shine*.8)*(.78+.36*fleck);
    diffuseColor.rgb+=vec3(.116,.115,.169)*shine*texture24;
    diffuseColor.rgb*=1.-.47*smoothstep(4.8,7.8,pos14.z);
  `;
  if(name==='SpeedBag')frag+=`
    float h=pos14.x+2.87;
    diffuseColor.rgb+=vec3(.86,.26,.14)*exp(-900.*(h-.155)*(h-.155));
  `;
  if(name==='Sunroom')frag+=`
    diffuseColor.rgb*=.93+.07*sin(pos14.y*101.+sin(pos14.z*59.));
    diffuseColor.rgb+=vec3(.17,.14,.08)*smoothstep(2.6,4.8,pos14.y);
  `;
  if (mat.name==='Hide'||mat.name==='Cloth')frag+=`
    diffuseColor.rgb=pow(diffuseColor.rgb,vec3(1.13))*1.23;
  `;
  if(!mat.transparent && !/^Indigo mat/.test(mat.name))frag+=`
    vec3 ray24=pos14-cameraPosition;
    vec3 mid=cameraPosition+.7*ray24;
    float shaft24=mid.z-.61*mid.x+6.5;
    float side24=smoothstep(.1,4.8,mid.x+mid.y*.49);
    float bloom24=exp(-.023*shaft24*shaft24)*side24;
    float lines24=.62+.38*pow(.5+.5*sin(shaft24*4.58),4.);
    diffuseColor.rgb+=vec3(.21,.112,.034)*bloom24*lines24*smoothstep(0.,14.,length(ray24));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.066,.071,.129),smoothstep(14.,29.,length(ray24))*.41);
  `;
  return [vertex,frag];
}
