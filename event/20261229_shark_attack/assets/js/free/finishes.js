import {engrave} from './surface-patterns.js?v=sr23'
import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'

// One packed map for the whole archipelago, built once from the same seeded
// wave noise as the ocean. RG encode relief, B albedo and A local gloss.
// The 16 finishes use metres, so the grain stays put as the ship moves.
let sharedPixels
const n=512
export function mapFinishes(noise){
  if(!sharedPixels)sharedPixels=globalThis.SharkAssets?.pattern?.('surface')||engrave(noise.image.data)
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
