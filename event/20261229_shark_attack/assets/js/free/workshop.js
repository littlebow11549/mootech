import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'

// Small physical props in metres. Each rigid assembly is fused once, with a
// separate group only for a real joint (turbine axle, chest hinge, tail…).
const {sin,cos,PI}=Math,tau=PI*2
export function lacquer(){
  return new T.ShaderMaterial({
    side:T.DoubleSide,
    vertexShader:`
      attribute vec3 pigment;
      attribute vec2 finish;
      varying vec3 C,N,W,L;varying vec2 S;
      void main(){
        C=pigment;S=finish;L=position;
        N=normalMatrix*normal;
        vec4 eye=modelViewMatrix*vec4(position,1.);
        W=eye.xyz;gl_Position=projectionMatrix*eye;
      }`,
    fragmentShader:`
      varying vec3 C,N,W,L;varying vec2 S;
      void main(){
        vec3 n=normalize(N),E=normalize(-W);
        if(dot(n,E)<0.)n=-n;
        vec3 key=normalize(vec3(-.42,.83,.44)),rim=normalize(vec3(.83,.51,-.31));
        float sun=max(0.,dot(n,key));
        float edge=pow(1.-clamp(dot(n,E),0.,1.),3.);
        float glint=pow(max(0.,dot(n,normalize(E+key))),45.);
        float soft=pow(max(0.,dot(n,normalize(E+rim))),23.);
        vec3 R=reflect(-E,n);
        float strip=exp(-pow(9.*abs(.52*R.x+.87*R.y-.32),2.));
        float band=smoothstep(.12,.33,R.y)-smoothstep(.66,.77,R.y);
        vec3 base=C*(.67+.46*sun+.093*n.y);
        vec3 polish=C*(.47+.51*band+.39*sun+.26*n.y+strip*.92);
        vec3 highlight=vec3(1.,.91,.78)*glint+vec3(.3,.75,1.)*soft;
        vec3 c=mix(base,polish,S.x)+highlight*(.57+.48*S.x)+edge*vec3(.13,.29,.39);
        c+=S.x*(.09+.26*strip)*vec3(.74,.85,1.);
        c*=1.+.018*sin(L.x*91.+sin(L.z*46.)*4.);
        gl_FragColor=vec4(mix(c,C*1.11+vec3(.07),S.y),1.);
      }`
  })
}
export const paints={
  ink:0x091333,white:0xf9fbff,ivory:0xffedcc,steel:0x677898,chrome:0xbddaff,gold:0xffb324,
  pale:0xffea79,red:0xf10821,shade:0x921137,blue:0x0752d8,teal:0x03dcf9,aqua:0x14e7cc,
  tangerine:0xff7407,plum:0x5209b0,pink:0xff0694,grape:0x2a0552,oak:0x74300e
}
export function workshop(parent,material,name){
  const positions=[],normals=[],pigments=[],indices=[],finish=[]
  const transform=new T.Matrix4(),q=new T.Quaternion(),order=new T.Euler(),loc=new T.Vector3()
  const vec=a=>new T.Vector3(...a)
  function part(g,c,x=0,y=0,z=0,metal=0,lit=0,angle=null){
    if(angle){
      q.setFromEuler(order.set(...angle))
      transform.makeRotationFromQuaternion(q);g.applyMatrix4(transform)
    }
    const first=positions.length/3,a=g.attributes.position,n=g.attributes.normal
    const red=(c>>16)/255,green=(c>>8&255)/255,blue=(c&255)/255
    for(let j=0;j<a.count;j++){
      positions.push(a.getX(j)+x,a.getY(j)+y,a.getZ(j)+z)
      normals.push(n.getX(j),n.getY(j),n.getZ(j))
      pigments.push(red,green,blue);finish.push(metal,lit)
    }
    if(g.index)for(let k of g.index.array)indices.push(first+k)
    else for(let j=0;j<a.count;j++)indices.push(first+j)
    g.dispose()
  }
  const ball=(x,y,z,w,h,d,c,m=0,l=0,n=15)=>
    part(new T.SphereGeometry(1,n,Math.max(5,Math.ceil(n*.66))).scale(w,h,d),c,x,y,z,m,l)
  const pin=(x,y,z,r,c,m=1,l=0,n=8)=>ball(x,y,z,r,r,r,c,m,l,n)
  const box=(x,y,z,w,h,d,c,m=0,a=null,l=0)=>part(new T.BoxGeometry(w,h,d),c,x,y,z,m,l,a)
  const can=(x,y,z,top,foot,h,c,m=0,a=null,l=0,n=24)=>part(new T.CylinderGeometry(top,foot,h,n),c,x,y,z,m,l,a)
  const wheel=(x,y,z,r,h,c,m=0,l=0)=>can(x,y,z,r,r,h,c,m,[PI*.5,0,0],l,32)
  const ring=(x,y,z,r,d,c,m=1,a=null,l=0,arc=tau,n=32)=>
    part(new T.TorusGeometry(r,d,8,n,arc),c,x,y,z,m,l,a)
  function tube(points,r,c,m=0,l=0,n=15){
    const path=new T.CatmullRomCurve3(points.map(vec))
    part(new T.TubeGeometry(path,n,r,7,false),c,0,0,0,m,l)
  }
  function bar(a,b,r,c,m=0,tip=r,l=0,n=9){
    const p=vec(a),dir=vec(b).sub(p),h=dir.length()
    if(!h)return
    loc.copy(p).addScaledVector(dir,.5)
    const g=new T.CylinderGeometry(tip,r,h,n)
    q.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize())
    g.applyQuaternion(q);part(g,c,loc.x,loc.y,loc.z,m,l)
  }
  function stamp(points,x,y,z,d,c,m=.32,bevel=.018,a=null,l=0){
    const shape=new T.Shape()
    points.forEach(([u,v],j)=>shape[j?'lineTo':'moveTo'](u,v))
    shape.closePath()
    const g=new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:bevel>0,bevelSize:bevel,bevelThickness:bevel,bevelSegments:2,curveSegments:4})
    part(g.translate(0,0,-d*.5),c,x,y,z,m,l,a)
  }
  function plate(x,y,z,w,h,d,r,c,m=.14,a=null){
    const pts=[]
    for(let j=0;j<4;j++)for(let k=0;k<4;k++){
      const t=(j+k/3)*PI*.5
      pts.push([(j===0||j===3?1:-1)*(w/2-r)+r*cos(t),(j<2?1:-1)*(h/2-r)+r*sin(t)])
    }
    stamp(pts,x,y,z,d,c,m,Math.min(d*.21,r*.42,.025),a)
  }
  function gem(x,y,z,r,c,m=.68){
    const g=new T.OctahedronGeometry(r)
    g.scale(1,1,.61)
    part(g,c,x,y,z,m,.07)
  }
  function star(x,y,z,r,c,m=.65,n=5){
    stamp(Array.from({length:2*n},(_,j)=>{
      const a=j*PI/n,h=(j%2?.43:1)*r
      return [h*sin(a),h*cos(a)]
    }),x,y,z,.19*r,c,m,.069*r)
  }
  function mesh(){
    if(!positions.length)throw Error('Empty assembly '+name)
    const g=new T.BufferGeometry()
    for(const [key,data,stride] of [['position',positions,3],['normal',normals,3],['pigment',pigments,3],['finish',finish,2]])
      g.setAttribute(key,new T.Float32BufferAttribute(data,stride))
    g.setIndex(indices);g.computeBoundingSphere()
    const part=new T.Mesh(g,material);part.name=name;parent.add(part)
    return part
  }
  return {part,bar,gem,pin,box,can,wheel,plate,ring,tube,stamp,ball,star,mesh}
}
