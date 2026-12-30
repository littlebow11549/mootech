import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'

// One packed map for the whole archipelago, built once from the same seeded
// wave noise as the ocean. RG encode relief, B albedo and A local gloss.
// The 16 finishes use metres, so the grain stays put as the ship moves.
let sharedPixels
const cell=128,n=cell*4
const sat=x=>Math.min(1,Math.max(0,x))
const fract=x=>x-Math.floor(x)
const edge=x=>Math.abs(fract(x)-.5)
function engrave(noise){
  const data=new Uint8Array(n*n*4)
  const high=new Float32Array(cell*cell)
  const {sin,cos,abs,pow}=Math
  for(let k=0;k<16;k++){
    const off=(k%4+(k>>2)*n)*cell
    for(let j=0;j<cell;j++)for(let i=0;i<cell;i++){
      const u=i/cell,v=j/cell,at=(off+i+j*n)*4
      const a=noise[at]/255,b=noise[at+1]/255,s=noise[at+2]/255
      const rough=(b-.5)*.54+(s-.5)*.18
      const f=v+.068*a+.026*b+.014*sin(u*9+v)
      const vein=pow(abs(sin(f*32+2.2*a)),9)
      const fault=sat((edge((u+b*.063)*3+.48*Math.floor(f*3))-.452)*23)
      let h=a,l=.53+rough,g=.105
      if(k===0){ // salt-cracked rock
        const cut=Math.max(fault,sat((edge(f*3)-.451)*28))
        h=.7*a+.3*b-.32*cut
        l=.36+.29*b+rough-.28*cut-.085*vein
      }else if(k===1){ // layered sandstone
        h=a*.54+.24*b+.19*vein-.14*fault
        l=.44+.25*b+.72*rough+.082*sin(f*66)-.14*vein-.13*fault
      }else if(k===2){ // leaflets, chevron veins and central rib
        const x=abs(u-.5)
        const veins=pow(abs(sin(51*(v+x*.61)+a*2)),7)
        h=.62-.48*x+.19*veins+.21*b
        l=.44+.16*veins+.19*sat(1-x*22)+.7*rough
        g=.32
      }else if(k===3||k===4){ // growth rings with knots, sawn planks
        const knot=Math.hypot((u-.37)*.61,v-.68)
        const y=v+.04*b+.08*a+.107*Math.exp(-83*knot*knot)
        const fiber=sin(89*y+.87*sin(163*y)+3*a)
        const seam=k===4?sat((edge(4*v)-.455)*28):0
        h=.59+.068*fiber-.35*seam+.1*s
        l=.43+.28*a+.097*fiber-.34*seam+.103*(s-.5)
        g=k===4?.29:.115
      }else if(k===5||k===10){ // hammered brass or painted iron
        const score=pow(abs(sin(v*219+13*a)),14)
        const oxide=sat((b+.35*s-.81)*8)
        h=.58+.07*a+.075*s-.073*score
        l=.53+.38*rough-.1*score-.23*oxide
        g=(k===5?.92:.65)-.56*oxide
      }else if(k===6||k===11){ // pantiles and staggered slate
        const row=Math.floor(v*6),p=fract(9*u+row*.5),q=fract(v*6)
        const ridge=k===6?sin(p*Math.PI):.55
        const seam=sat((Math.max(abs(p-.5),abs(q-.5))-.445)*22)
        h=.3+.37*q+.25*ridge-.2*seam
        l=.25+.3*ridge+.16*q-.21*seam+.46*rough
        g=.27
      }else if(k===7){ // lime plaster with worn corners
        h=.4+.29*b+.15*s
        l=.58+rough-.17*sat((.4-a)*6)
      }else if(k===8){ // ice, etched bands in the fracture planes
        const fissure=pow(abs(sin(7*u+2*v+3*b+a*2)),32)
        h=.45+.28*a+.21*vein-.15*fissure
        l=.48+.27*fissure+.16*vein+.34*rough
        g=.81
      }else if(k===9){ // cotton sailcloth
        const thread=cos(i*Math.PI*.49)*cos(j*Math.PI*.49)
        h=.52+.11*thread
        l=.5+.07*thread+.046*sin(26*u)+.25*rough
      }else if(k===12){ // snow crust
        h=.56+.18*b+.02*s
        l=.58+.42*rough
        g=.22+.67*sat((s-.917)*16)
      }else if(k===13){ // clinker
        const dark=pow(abs(sin(11*a+6*b)),10)
        h=.28+.58*b-.2*dark
        l=.42+.19*b-.16*dark+rough
        g=.31
      }else if(k===14){ // porous living coral
        const pore=pow(abs(sin(u*97+8*b)*cos(v*87+3*a)),6)
        h=.57+.32*b-.48*pore
        l=.58-.41*pore+.73*rough
        g=.28
      }else{
        h=.5+.06*sin(u*52+.9*v)+.04*b
        l=.54+.16*rough
        g=.86
      }
      high[i+j*cell]=h
      data[at+2]=sat(l)*255
      data[at+3]=sat(g)*255
    }
    for(let y=0,q=0;y<cell;y++)for(let x=0;x<cell;x++,q++){
      const at=(off+x+y*n)*4
      data[at]=sat(.5+.88*(high[q+(x? -1:0)]-high[q+(x+1<cell?1:0)]))*255
      data[at+1]=sat(.5+.88*(high[q+(y? -cell:0)]-high[q+(y+1<cell?cell:0)]))*255
    }
  }
  return data
}
export function mapFinishes(noise){
  if(!sharedPixels)sharedPixels=engrave(noise.image.data)
  const tex=new T.DataTexture(sharedPixels,n,n)
  tex.magFilter=T.LinearFilter
  tex.minFilter=T.LinearMipmapLinearFilter
  tex.generateMipmaps=true
  tex.needsUpdate=true
  return tex
}
export const finishGLSL=`
  uniform sampler2D surfaceMap;
  vec3 materialFinish(vec3 base,vec3 pos,vec3 n,vec3 E,float id,float distanceToEye){
    if(id<0.||distanceToEye>235.)return base;
    vec3 axis=abs(n);
    bool top=axis.y>max(axis.x,axis.z);
    bool front=axis.z>axis.x;
    vec2 uv=top?pos.xz:(front?pos.xy:pos.zy);
    if(id==2.)uv=vec2(uv.y,uv.x);
    float span=(id<2.||id==8.||id==13.)?8.:(id==2.||id==5.||id==14.)?1.9:3.66;
    vec2 tile=vec2(mod(id,4.),floor(id*.25));
    // Mirrored edges prevent a change of value at tile boundaries.
    vec2 p=abs(fract(uv*(.5/span))*2.-1.);
    vec4 relief=texture2D(surfaceMap,(tile+.055+p*.89)*.25);
    vec2 g=(relief.rg-.5)*sign(fract(uv*(.5/span))-.5);
    vec3 perturbed=normalize(n+.64*(top?vec3(g.x,0.,g.y):(front?vec3(g,0.):vec3(0.,g.y,g.x))));
    vec3 light=normalize(vec3(.57,.79,.41));
    float detail=1.-smoothstep(66.,235.,distanceToEye);
    float tilt=dot(perturbed-n,light);
    float spec=pow(max(0.,dot(perturbed,normalize(E+light))),mix(8.,51.,relief.a));
    float edge=pow(1.-clamp(dot(n,E),0.,1.),3.);
    vec3 c=base*(1.+detail*(.97*(relief.b-.51)+.72*tilt));
    c+=vec3(1.,.91,.72)*relief.a*relief.a*detail*(.17*edge+.74*spec);
    if(id==5.)c+=vec3(.25,.13,.035)*smoothstep(.36,.74,n.y);
    if(id==8.)c+=vec3(.02,.15,.25)*(.67*edge+relief.b);
    if(id==15.)c=mix(c,vec3(.48,.81,1.)*(.58+.42*n.y),.24*detail);
    return max(c,vec3(0.));
  }
`
