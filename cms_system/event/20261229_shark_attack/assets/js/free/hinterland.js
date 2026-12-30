import {route} from './course.mjs?v=sr36'
import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {mix,smooth,tau} from './sea.js?v=sr36'

// A continuous mountain belt beyond the individual coastal sets. Three rows of
// folded ridges move at different apparent speeds in the plane of the shore.
// Each row has a front slope and a back slope, both lit by the weather system.
// Height fields overlap during the final bend. Nothing is mapped from a picture.
const {sin,cos,abs,pow,floor,exp,min,max}=Math
const land={
  ridge:[52,2.1,0x359478,.61], lagoon:[42,2.97,0x249876,.54],
  caldera:[71,1.4,0x764046,.91], lunar:[64,2.3,0x563982,.88],
  glacier:[96,1.88,0x5db7d7,.58], alps:[113,1.47,0x3e688b,.74],
  karst:[71,2.93,0x186e53,.5], limestone:[37,2.51,0x767f70,.67],
  desert:[57,2.1,0xbf6240,.61],jungle:[76,3.94,0x126853,.64],
  skyline:[68,2.44,0x3c5d83,.68]
}
const nx=298,nz=16,layers=3
function rangeAt(area){
  const {horizon:kind,index}=area,[height,count,color,profile]=land[kind]
  const r=(color>>16)/255,g=(color>>8&255)/255,b=(color&255)/255
  const glacier=kind==='alps'||kind==='glacier',strata=kind==='desert'&&index!==16
  const mass=new Float32Array((nx+1)*(nz+1)*layers*4)
  for(let l=0,pt=0;l<layers;l++){
    const phase=2.36*l+index*.57
    for(let i=0;i<=nx;i++){
      const t=(i/nx-.5)*2,a=t*count*8.03+phase
      let crest=.42+.16*sin(a*.49)+.23*cos(a*1.73)+.123*sin(3.51*a)+.056*cos(7.1*a)
      crest+=.028*sin(a*13.3+.6*cos(a))+.014*cos(a*29.6-phase)+.008*sin(a*56.8+phase)
      if(glacier)crest+=.029*sin(a*6.73)+.016*cos(a*14.13)+.01*cos(a*29.7)
      if(strata)crest=.08+.175*floor(crest*5.4)+.007*sin(23*a)
      // Near hills peel away at the centre to reveal much farther silhouettes.
      const gap=smooth(.017,.25+.019*l,abs(t-.03*sin(phase)))
      const gully=l===2?.92-.31*(1-gap):l?.33+.55*gap:.12+.64*gap
      let h=height*(.81+.36*l)*pow(max(.032,crest),profile)*gully
      // A single isolated summit rises beyond the cherry terraces. The
      // foothills open out to a much wider inlet under the kitsune gate.
      if(index===10){
        h=5.81+l*5.61+height*crest*(.21+.13*l)+(.14+.39*l)*height*smooth(.14,.49,abs(t))
      }
      if(index===8){
        const x=t*(344+139*l),q=x/(323+l*119)
        h=6.73+(.13+.051*l)*height*crest+(35.91+27.41*l)*smooth(.017,.151+.047*l,abs(q-.058*sin(phase)))
        h+=sin(24*t+.1*l)*4.31+cos(157*t)*1.31
      }
      if(index===9){
        h=2.13+l*5.31+(.191+.101*l)*height*crest+(.71+.39*l)*height*smooth(.114,.453,abs(t-.027))
        h+=sin(43*t+3.11*l)*1.84+sin(91*t*2+phase)*.83
      }
      if(index>=11&&index<=13){
        const inlet=.23+.77*smooth(.018,.17,abs(t+.04*sin(phase)))
        h=3.81+l*4.96+(.413+.17*l)*height*pow(max(.001,crest),1.27)*inlet
        h+=2.13*sin(a*3.51)+1.37*cos(a*6.53)
      }
      if(area.id==='regatta'){
        const rim=42.71*exp(-21*abs(t-.164))+27.67*exp(-17*abs(t+.117))
        h=l===2?14+22*crest+rim:l===1?6.831+crest*16+rim*.391:2.37+(.511+crest)*13.14*gap+rim*.13
        h+=1.939*sin(5.92*a)+.717*sin(14*a)
      }
      if(index===18)h*=.23+.77*smooth(.047,.35,abs(t))
      if(index===7||index===8||index===27)h*=.89+.13*gap
      if(index===0){
        // A volcanic ridge beyond the channel, with low terraced islets below it.
        const x=t*(344+139*l)
        const q=x/(323+l*119)
        const ridgeline=exp(-16*abs(q+.013))*34+13*exp(-4*abs(q+.013))
        const A=40*exp(-(((q-.364)*12)**2))+21*exp(-(((q+.27)*11)**2))
        h=l===2?12+ridgeline+.108*A+crest*8:l===1?7+crest*18+.21*ridgeline+.26*A:1.51+(.36+crest)*.58*A+11*exp(-155*(q+.14)*(q+.14))
        h+=1.96*sin(a*3.47)+.78*sin(22*a)
      }
      if(index===1){
        const peak=exp(-15*abs(t-.076))
        h=l===2?26+crest*16+26*peak:l===1?10+21*crest+8*peak:1.31+crest*16*gap
      }
      if(index===3)h*=smooth(.043,.35,abs(t-.075))*.55
      if(index===16)h*=.45
      if(kind==='skyline')h*=.51
      if(index===5)h=l===2?12+4.*crest+67*exp(-23*abs(t-.01))+54*exp(-16*abs(t-.149))+8*sin(147*t):3+crest*19+11.*gap
      if(index===6)h*=.68
      for(let j=0;j<=nz;j++){
        const v=j/nz
        const rise=pow(sin(Math.PI*v),1.16+.47*cos(phase+t*52))
        const fold=.94+.061*sin(a*3.7+v*6)+.076*cos(a*2.2-12*v)+.019*sin(a*8+v*44)
        const rough=1+.032*cos(a*9.62+v*5)+.023*sin(15*a-12*v+sin(a*23))
        // The cone has a low crater rim with radial snow gullies and
        // exposed dark basalt. The two lower ridges hide its broad foot.
        if(index===10&&l===2){
          const x=(t+.176)*622,z=(v-.531)*391
          const distance=Math.hypot(x,z)
          const phi=Math.atan2(x,z)
          const gorge=.47*cos(31*phi+.37*t)+.26*cos(67*phi-.311*z)+.271*sin(53*phi+.13*z)
          const height=11.1+max(0,1-max(0,distance-15)/216)**1.74*91.17
          const y=height+(2.41*gorge+.74*sin(phi*14))*smooth(0,28,distance)
          const rock=.713+.241*gorge-.071*sin(phi*21)+.149*x/(distance+1)
          const snow=smooth(63,83,y+21*gorge+3.91*cos(phi*13))
          const brightness=1.13+.169*gorge
          mass[pt++]=y
          mass[pt++]=mix(.16*rock,.91*brightness,snow)
          mass[pt++]=mix(.436*rock,.981*brightness,snow)
          mass[pt++]=mix(.881*rock,1,snow)
          continue
        }
        const y=rise*h*fold*rough
        let e=strata?.61+.055*floor(y*.143)+.1*sin(2.84*y):.65+.38*rise
        const snow=glacier?smooth(.54,.69,y/max(46,h)+.096*sin(5*a)-.18*(l===0)):0
        e*=.93+.079*sin(a*7.88+v*2.1)+.041*sin(a*16+22*v)
        if(index===10){
          const c=l===1?[.213,.48,.71]:[.077,.33,.473]
          mass[pt++]=y-1.41
          for(let k=0;k<3;k++)mass[pt++]=c[k]*(.94+.27*e+.096*cos(21*a+v*4))
          continue
        }
        if(index===8||index===9){
          const c=index===8?(l===2?[.299,.53,.69]:l===1?[.144,.371,.49]:[.162,.314,.353]):
            (l===2?[.701,.531,.722]:l===1?[.48,.353,.507]:[.266,.241,.317])
          mass[pt++]=y-.57
          for(let k=0;k<3;k++)mass[pt++]=c[k]*(.84+.32*e+.083*cos(17*a+v*4))
          continue
        }
        if(index===0||index===1||area.id==='regatta'){
          const c=l===2?[.16,.44,.84]:l===1?[.14,.53,.78]:[.28,.59,.34]
          const lit=e*(.93+.15*cos(a*3.2+5*v)+.049*sin(9*a+v*4))
          mass[pt++]=y-.64
          for(let i=0;i<3;i++)mass[pt++]=c[i]*lit
          continue
        }
        mass[pt++]=y-1.58
        mass[pt++]=mix(r*e,.89,snow)
        mass[pt++]=mix(g*e,.97,snow)
        mass[pt++]=mix(b*e,1,snow)
      }
    }
  }
  return mass
}
export function distantShore(scene,uniforms){
  const geo=new T.BufferGeometry(),indices=[],N=(nx+1)*(nz+1)*layers
  const pos=new T.BufferAttribute(new Float32Array(N*3),3)
  const rgb=new T.BufferAttribute(new Float32Array(N*3),3)
  for(let l=0,n=0;l<layers;l++){
    for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++,n++){
      const x=i/nx*2-1
      pos.setXYZ(n,x*(344+139*l)+1.43*sin(j*1.28+l+i*.92),0,-276-l*119-6.1*j+5*sin(i*.34+l*.68+j*.74))
      if(i*j)indices.push(n-nz-2,n-nz-1,n,n-nz-2,n,n-1)
    }
  }
  geo.setAttribute('position',pos);geo.setAttribute('pigment',rgb);geo.setIndex(indices)
  const material=new T.ShaderMaterial({
    uniforms,side:T.DoubleSide,
    vertexShader:`
      attribute vec3 pigment;
      uniform vec3 haze,tint;
      uniform vec4 optics,cloudTop;
      uniform float flash;
      varying vec3 col,point,rock;
      varying float mist;
      void main(){
        vec3 n=normalize(normal);
        point=position;rock=n;
        n*=n.y<0.?-1.:1.;rock=n;
        float sun=.73+.66*max(0.,dot(n,normalize(vec3(.61,.74,.28))));
        float d=-position.z;
        float fog=clamp(.23+.28*smoothstep(282.,615.,d)+.11*optics.w
          +.17*(1.-smoothstep(0.,36.,position.y)),0.,.93);
        mist=fog;
        col=pigment*tint*sun+flash*.23;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 col,point,rock;
      varying float mist;
      uniform vec3 haze,tint;
      uniform vec4 cloudTop,harborLight,estuary,terrainLight;
      uniform sampler2D noiseTex;
      uniform float seconds;
      void main(){
        vec2 p=point.xy+.39*point.zy;
        vec2 n=texture2D(noiseTex,p*vec2(.017,.041)+vec2(seconds*.0012,0.)).rg;
        float f=texture2D(noiseTex,p*vec2(.032,.009)+n*.091).g;
        float drift=texture2D(noiseTex,p*vec2(.003,.012)+vec2(.0015*seconds,0.)).r;
        float belt=(1.-smoothstep(31.,113.,point.y))*smoothstep(.41,.76,.61*drift+.39*n.y);
        vec3 ridge=col*(.72+.53*f+.54*(n.y-.5));
        ridge+=vec3(.21,.25,.33)*max(0.,rock.y-.57)*max(0.,n.r-.36);
        vec3 result=mix(ridge,haze,mist);
        result=mix(result,haze*.79+tint*.21,belt*.96*cloudTop.w);
        float mistLight=(1.-smoothstep(.0,71.,point.y))*.23;
        result=mix(result,haze*.55+tint*.45,mistLight*(.81+.27*n.r));
        if(harborLight.y>.01){
          float bank=1.-smoothstep(-.3,31.,point.y+.71*(n.g-.45));
          vec3 evening=mix(ridge,vec3(.884,.637,.763),mist*.98);
          evening=mix(evening,vec3(.967,.804,.836),bank*.791);
          result=mix(result,evening,harborLight.y);
        }
        if(harborLight.x>.01){
          float belt=(1.-smoothstep(.0,41.,point.y+17.13*(n.g-.46)))*.59+.174;
          result=mix(result,vec3(.761,.871,.96),belt*harborLight.x);
        }
        if(terrainLight.w>.001){
          float top=smoothstep(.0,62.,point.y+15.1*(n.r-.5));
          vec3 shelf=mix(vec3(.453,.773,.964),vec3(.117,.436,.841),top);
          vec3 shadow=mix(ridge,shelf,.57+.21*mist);
          result=mix(result,shadow+.073*f+.044*rock.y,terrainLight.w);
        }
        if(terrainLight.y+terrainLight.z+terrainLight.x>.001){
          float rise=smoothstep(.0,87.,point.y+6.11*(n.g-.61));
          vec3 dusk=mix(vec3(.957,.693,.641),vec3(.419,.419,.673),rise);
          vec3 heat=mix(vec3(.933,.768,.811),vec3(.569,.494,.767),rise);
          vec3 sand=mix(vec3(.957,.746,.511),vec3(.611,.476,.483),rise);
          vec3 back=mix(mix(heat,dusk,terrainLight.z),sand,terrainLight.x);
          result=mix(result,back*(.941+.093*f),min(1.,terrainLight.y+terrainLight.z+terrainLight.x));
        }
        if(estuary.z+estuary.w>.0){
          vec3 backdrop=mix(vec3(.169,.343,.643),vec3(.667,.769,.926),.16+.81*mist);
          float cliff=smoothstep(.0,27.,point.y+6.17*(n.r-.61));
          result=mix(result,backdrop*(1.076-.167*cliff)+.073*f,min(1.,estuary.z+estuary.w));
        }
        if(estuary.x+estuary.y>.0){
          vec3 range=mix(vec3(.221,.376,.461),vec3(.69,.851,.974),.41+.53*mist);
          float sea=1.-smoothstep(-.3,24.,point.y+13.*(n.g-.51));
          result=mix(result,mix(range,vec3(.763,.926,1.),sea*.63),min(1.,estuary.x+estuary.y));
        }
        if(harborLight.z>.0){
          vec3 foothills=mix(ridge,vec3(.511,.766,1.),mist*.76);
          float high=smoothstep(491.,511.,-point.z);
          if(high>.1){
            vec2 cone=vec2(point.x+109.,(point.z+563.)*3.96);
            float a=atan(cone.x,cone.y);
            float g=.34*sin(31.*a+.41*n.x)+.26*cos(56.*a+.029*point.y)+.13*sin(71.*a)+.288*f;
            g+=.87*(texture2D(noiseTex,vec2(a*1.31,.024*point.y)).r-.5);
            float cap=smoothstep(69.,93.,point.y+23.3*g+2.13*sin(17.*a));
            vec3 side=mix(vec3(.189,.424,.786),vec3(.443,.647,.874),.51+.31*g);
            foothills=mix(side,vec3(.923,.968,1.)+.061*g,cap);
          }
          float remnant=1.-smoothstep(38.,77.,point.y+(drift-.5)*27.+(n.r-.5)*19.);
          foothills=mix(foothills,vec3(.781,.886,1.),(.441+.39*high)*remnant);
          result=mix(result,foothills,harborLight.z);
        }
        gl_FragColor=vec4(result,1.);
      }`
  })
  geo.boundingSphere=new T.Sphere(new T.Vector3(0,50,-430),778)
  const mountains=new T.Mesh(geo,material)
  mountains.name='Hinterland';scene.add(mountains)
  let a,b,current=null,p=-1
  return (area,next,blend,lap)=>{
    if(current!==area.index){
      a=current!==null&&area.index===(current+1)%route.length?b:rangeAt(area)
      b=rangeAt(next);current=area.index;p=-1
    }
    mountains.position.x=31*sin(lap*tau*12)+9*sin(lap*tau*37)
    if(p===blend)return
    p=blend
    for(let k=0,j=0;k<N;k++,j+=4){
      pos.setY(k,mix(a[j],b[j],p))
      rgb.setXYZ(k,mix(a[j+1],b[j+1],p),mix(a[j+2],b[j+2],p),mix(a[j+3],b[j+3],p))
    }
    pos.needsUpdate=rgb.needsUpdate=true;geo.computeVertexNormals()
  }
}
