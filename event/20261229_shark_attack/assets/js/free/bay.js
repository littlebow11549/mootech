import {finishGLSL} from './finishes.js?v=sr20'
import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'

// Each solid carries its daylight and contact shadows in COLOR_0. No image or UV sampling.
export async function loadBay(loader){
  const {scene:coast}=await loader.loadAsync(EVENT_CONFIG.models.coast)
  return (scene,{tint,t,noiseTex,surfaceMap})=>{
    coast.name='Sunshine Bay'
    const visibility=coast.userData.visibility={value:1}
    scene.add(coast)
    coast.traverse(mesh=>{
      if(!mesh.isMesh)return
      mesh.material.dispose()
      const finish=['Wharves','Boathouses','Beacon','Palms','Breakwater','Headlands','Vault'].indexOf(mesh.name)
      if(surfaceMap&&finish>=0)mesh.layers.enable(5)
      // Draw the harbor before the transparent wake and weather. Keep depth
      // testing/writes for self-occlusion and fade continuously at both ends.
      mesh.renderOrder=-10
      mesh.material=new T.ShaderMaterial({
        transparent:true,forceSinglePass:true,
        side:T.DoubleSide,uniforms:{tint,t,noiseTex,visibility,...(surfaceMap?{surfaceMap}:{})},
        defines:{ROCK:+['Headlands','Vault'].includes(mesh.name),FALL:+(mesh.name==='Cascades'),CLOUD:+(mesh.name==='Cumulus'),FAR:+(mesh.name==='Horizon')},
        vertexShader:`
          uniform float t;
          attribute vec3 color;
          varying vec3 C,P;varying float depth;
          void main(){
            P=position;C=color;
            #if CLOUD
              P.x+=5.4*sin(.085*t+.042*position.z)+.48*sin(t*.17+.12*position.x);
              P.y+=.27*sin(.22*t+.13*position.x);
            #elif FALL
              P.z+=.062*sin(P.y*1.47+P.x*.87+t*7.);
            #endif
            vec4 view=modelViewMatrix*vec4(P,1.);
            depth=-view.z;
            gl_Position=projectionMatrix*view;
          }`,
        fragmentShader:`
          ${surfaceMap&&finish>=0?finishGLSL:''}
          uniform vec3 tint;uniform float t,visibility;uniform sampler2D noiseTex;
          varying vec3 C,P;varying float depth;
          void main(){
            vec3 col=pow(max(C,vec3(0.)),vec3(.4545));
            vec3 p=P*.29;
            vec2 n=texture2D(noiseTex,p.xy+p.zy*.61).rg;
            vec2 f=texture2D(noiseTex,p.xy*5.2+p.zy*2.3).rg;
            #if FALL
              vec2 jet=vec2(P.x*.55,P.y*.064+t*.64);
              float rushing=texture2D(noiseTex,jet).g*.54+texture2D(noiseTex,jet*vec2(2.21,1.5)+.06*n).r*.46;
              rushing+=.14*sin(P.x*19.+rushing*6.)+.18*(1.-smoothstep(0.,1.3,P.y));
              col=mix(vec3(.29,.72,.92),vec3(1.),smoothstep(.1,.81,rushing+C.g*.32));
            #elif CLOUD
              vec2 cloud=texture2D(noiseTex,P.xy*.026+P.zy*.008+vec2(.007*t,0.)).rg;
              col=mix(vec3(.27,.58,.94),vec3(1.,.975,.88),smoothstep(.17,.94,C.g+.63*(cloud.y-.49)+.24*(n.r-.5)));
              col=mix(col,vec3(.52,.8,1.),1.-smoothstep(16.,34.,P.y));
            #elif FAR
              col=vec3(.16,.53,.81)+vec3(.25)*C.r;
            #else
              col*=.69+.32*n.x+.25*f.r;
              #if ROCK
                vec2 uv=vec2(P.x-P.z*.63,P.y*.54);
                vec2 cell=uv*.64+.17*vec2(n.y,f.x);
                vec2 g=fract(cell);
                float line=min(min(g.x,1.-g.x),min(g.y,1.-g.y));
                float cracks=(1.-smoothstep(.0,.035,line))*smoothstep(.26,.53,n.r);
                if(col.r>col.g){
                  col*=.76+.31*f.g+.22*n.r-.27*cracks;
                  col*=vec3(1.09,1.02,.94);
                  col+=vec3(.15,.105,.072)*smoothstep(.57,.8,f.g);
                }
              #endif
              if(col.g>col.r*1.08&&col.g>col.b){
                col*=.46+.84*f.y+.46*n.y;
                col+=vec3(.23,.19,.0)*smoothstep(.54,.74,f.y);
              }
              ${surfaceMap&&finish>=0?`
              vec3 norm=normalize(cross(dFdx(P),dFdy(P)));
              bool plant=col.g>1.13*col.r&&col.g>1.06*col.b;
              float id=plant?2.:${[4,7,7,3,0,1,0][finish]}.;
              if(col.r>.6&&col.g<.52*col.r&&${finish===1?'true':'false'})id=6.;
              if(col.r>.65&&col.g>.38&&col.g<.85*col.r&&col.b<.34&&${finish===2?'true':'false'})id=5.;
              col=materialFinish(col,P,norm,normalize(vec3(-P.x,2.-P.y,-P.z)),id,depth);
              `:''}
              col=mix(col,vec3(.8,.99,1.),.78*(1.-smoothstep(.0,.28,P.y+.21*f.y)));
            #endif
            float fog=smoothstep(63.,265.,depth)*.23+.77*smoothstep(265.,445.,depth);
            #if CLOUD
              fog*=.25;
            #endif
            gl_FragColor=vec4(mix(col,vec3(.49,.83,1.),fog)*tint,visibility*visibility);
          }`
      })
    })
    return coast
  }
}
