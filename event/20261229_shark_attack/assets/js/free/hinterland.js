import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {mix,smooth,tau} from './sea.js?v=sr23'

// A continuous mountain belt beyond the individual coastal sets. Three rows of
// folded ridges move at different apparent speeds in the plane of the shore.
// Each row has a front slope and a back slope, both lit by the weather system.
// Height fields overlap during the final bend. Nothing is mapped from a picture.
const {sin,cos,abs,pow,floor,exp,min,max}=Math
const land={
  ridge:[33,2.1,0x327d76,.61], lagoon:[21,2.4,0x249876,.54],
  caldera:[71,1.4,0x764046,.91], lunar:[64,2.3,0x563982,.88],
  glacier:[79,3.1,0x5db7d7,.58], alps:[95,1.9,0x3e688b,.74],
  karst:[62,3.7,0x186e53,.5], limestone:[37,2.51,0x767f70,.67],
  desert:[57,2.1,0xbf6240,.61],jungle:[76,3.94,0x126853,.64],
  skyline:[44,2.44,0x3c5d83,.68]
}
const nx=176,nz=10,layers=3
function rangeAt(area){
  const {horizon:kind,index}=area,[height,count,color,profile]=land[kind]
  const r=(color>>16)/255,g=(color>>8&255)/255,b=(color&255)/255
  const glacier=kind==='alps'||kind==='glacier',strata=kind==='desert'&&index!==16
  const mass=new Float32Array((nx+1)*(nz+1)*layers*4)
  for(let l=0,pt=0;l<layers;l++){
    const phase=2.36*l+index*.57
    for(let i=0;i<=nx;i++){
      const t=(i/nx-.5)*2,a=t*count*8.03+phase
      const crest=.42+.16*sin(a*.49)+.23*cos(a*1.73)+.123*sin(3.51*a)+.056*cos(7.1*a)
      // Near hills peel away at the centre to reveal much farther silhouettes.
      const gap=smooth(.017,.25+.019*l,abs(t-.03*sin(phase)))
      const gully=l===2?.92-.31*(1-gap):l?.33+.55*gap:.12+.64*gap
      let h=height*(.81+.36*l)*pow(max(.032,crest),profile)*gully
      if(index===10&&l===2)h+=48*exp(-92*t*t)
      for(let j=0;j<=nz;j++){
        const v=j/nz
        const rise=pow(sin(Math.PI*v),1.16+.47*cos(phase+t*52))
        const fold=.88+.118*sin(a*3.7+v*6)+.133*cos(a*2.2-12*v)+.052*sin(a*8+v*44)
        const y=rise*h*fold
        let e=strata?.61+.055*floor(y*.143)+.1*sin(2.84*y):.65+.38*rise
        const snow=(glacier||index===10&&l===2)?smooth(.58,.7,y/max(23,h)+.12*sin(5*a)-.19*(l===0)):0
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
      pos.setXYZ(n,x*(336+139*l)+4.63*sin(j*1.6+l+i),0,-274-l*123-9.6*j+11*sin(i*.34+l*.68+j*1.44))
      if(i*j)indices.push(n-nz-2,n-nz-1,n,n-nz-2,n,n-1)
    }
  }
  geo.setAttribute('position',pos);geo.setAttribute('pigment',rgb);geo.setIndex(indices)
  const material=new T.ShaderMaterial({
    uniforms,side:T.DoubleSide,
    vertexShader:`
      attribute vec3 pigment;
      uniform vec3 haze,tint;
      uniform vec4 optics;
      uniform float flash;
      varying vec3 col;
      void main(){
        vec3 n=normalize(normal);
        float sun=.56+.61*max(0.,dot(n,normalize(vec3(.61,.88,.23))));
        float d=-position.z;
        float fog=clamp(.27+.41*smoothstep(282.,615.,d)+.23*optics.w
          +.17*(1.-smoothstep(0.,36.,position.y)),0.,.93);
        col=mix(pigment*tint*sun+flash*.23,haze,fog);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`varying vec3 col;void main(){gl_FragColor=vec4(col,1.);}`
  })
  geo.boundingSphere=new T.Sphere(new T.Vector3(0,50,-430),778)
  const mountains=new T.Mesh(geo,material)
  mountains.name='Hinterland';scene.add(mountains)
  let a,b,current=null,p=-1
  return (area,next,blend,lap)=>{
    if(current!==area.index){
      a=current!==null&&area.index===(current+1)%30?b:rangeAt(area)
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
