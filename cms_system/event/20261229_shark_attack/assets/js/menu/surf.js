import * as T from '../../../../20261222_porters_surprise/assets/js/vendor/three.module.min.js'
import {dice} from '../free/sea.js?v=sr36'

// Two curved sheets and ballistic spray. The front ribbon hides the body's
// waterline while droplets in the back pass behind the waving fins.
export function surf(scene){
  const u={clock:{value:0},force:{value:0},px:{value:1},centre:{value:new T.Vector2()}}
  for(const side of [-1,1]){
    const geometry=new T.PlaneGeometry(1,1,66,14)
    const node=new T.Mesh(geometry,new T.ShaderMaterial({
      side:T.DoubleSide,transparent:true,depthWrite:false,uniforms:{...u,side:{value:side}},
      vertexShader:`
        uniform float side,force,clock;
        varying vec2 st;
        void main(){
          st=uv;
          float x=uv.x*18.,v=uv.y;
          float peak=exp(-.48*(x-3.4)*(x-3.4));
          float wave=sin(3.*x-clock*5.+side)*.14+sin(x*1.7+clock*3.)*.19;
          float height=peak*(1.45+force*.91)+.54+wave+.23*pow(max(0.,sin(x*2.41-clock*3.9)),4.);
          vec3 p=vec3(side*(x+v*v*(.62+peak)), -3.44+height*v+wave*.32,4.25-v*.32-x*.13);
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        }`,
      fragmentShader:`
        varying vec2 st;uniform float clock;
        float hash(vec2 a){return fract(sin(dot(a,vec2(28.19,37.23)))*44375.93);}
        float noise(vec2 x){
          vec2 p=floor(x),f=fract(x);f=f*f*(3.-2.*f);
          return mix(mix(hash(p),hash(p+vec2(1,0)),f.x),mix(hash(p+vec2(0,1)),hash(p+vec2(1,1)),f.x),f.y);
        }
        void main(){
          vec2 p=st*vec2(86.,4.4)+vec2(-clock*4.,clock);
          float froth=.53*noise(p)+.31*noise(p*2.5)+.16*noise(p*6.);
          float cap=smoothstep(.59,.87,st.y+froth*.46);
          vec3 color=mix(vec3(.018,.56,.87),vec3(.96,.995,1.),cap);
          float alpha=smoothstep(.0,.45,st.y)*(1.-smoothstep(.72,1.03,st.y-.31*froth+.06));
          gl_FragColor=vec4(color,alpha*.93);
        }`
    }))
    node.frustumCulled=false;scene.add(node)
  }
  const rng=dice(531),count=1350
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(Float32Array.from({length:count*3},rng),3))
  const drops=new T.Points(geo,new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:u,
    vertexShader:`
      uniform float clock,force,px;uniform vec2 centre;
      varying float alpha;
      void main(){
        float side=position.x<.5?-1.:1.;
        float age=fract(position.z+clock*(.66+position.y*.93));
        float farSide=step(.48,position.y);
        float angle=position.x*43.;
        float x=side*(1.37+.76*cos(angle)+age*(2.7+3.5*position.y))+centre.x;
        float y=-2.94+4.*age*(1.-age)*(.97+position.y*(2.+force)*(.6+position.z))+centre.y*.2;
        float z=mix(4.29,-.8,farSide)-1.24*age;
        vec4 eye=viewMatrix*vec4(x,y,z,1.);
        gl_Position=projectionMatrix*eye;
        gl_PointSize=clamp(px*(.017+.039*position.z)*(.46+position.y)/(-eye.z),1.,16.);
        alpha=sin(age*3.14159)*.93;
      }`,
    fragmentShader:`
      varying float alpha;
      void main(){
        float r=length(gl_PointCoord-.5);
        gl_FragColor=vec4(mix(vec3(1.),vec3(.49,.91,1.),r),alpha*(1.-smoothstep(.12,.5,r)));
      }`
  }))
  drops.frustumCulled=false;scene.add(drops)
  return (time,a,height)=>{
    u.clock.value=time;u.px.value=height*5.2
    u.force.value=Math.max(a.strike,Math.abs(a.water),a.tap*.5)
    u.centre.value.set(a.x,a.y)
  }
}
