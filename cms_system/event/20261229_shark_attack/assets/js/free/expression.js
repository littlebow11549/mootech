import {restSeconds} from './challenge.mjs?v=sr16'
import {smooth} from './sea.js?v=sr23'

// Work in the bind coordinates of the approved 8.5 m shark. The underlying
// eye is part of the skinned face. Its pigment, lids and brow move with it.
export function createExpression(shark){
  const mesh=shark.getObjectByName('FatShark_Body')
  const face={value:[0,0,0,0]}
  const detail={value:[0,0,0]}
  mesh.material.onBeforeCompile=shader=>{
    shader.uniforms.sharkFace=face
    shader.uniforms.manner=detail
    const shared=`
      uniform vec4 sharkFace;
      uniform vec3 manner; // heavy lids, glance, asymmetric squint
      varying vec3 restFace;
      float lidLine(float x,float side){
        float focus=sharkFace.x, surprise=sharkFace.z;
        float u=x-1.15;
        return 1.245 - .568*focus + u*(.78*focus-.045) - .57*u*u
               + surprise*(.07+side*.09) - .91*sharkFace.w - .41*manner.x - max(0.,side*manner.z)*.24;
      }
    `
    shader.vertexShader=shared+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      restFace=position;
      float x=abs(position.x);
      if(position.z>2.1 && x<1.95 && position.y>.19){
        float band=smoothstep(.61,1.,x)*(1.-smoothstep(1.41,1.82,x))*smoothstep(2.1,2.65,position.z);
        float h=position.y-lidLine(x,sign(position.x));
        float ridge=exp(-32.*(h-.128)*(h-.128));
        transformed+=normal*(band*sharkFace.x*.093*ridge);
        transformed.y+=band*(position.y-.76)*(.205*sharkFace.z-.095*sharkFace.x)*(1.-smoothstep(1.1,1.64,position.y));
      }
    `)
    shader.fragmentShader=shared+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      float x=abs(restFace.x), y=restFace.y, z=restFace.z;
      if(x>.52 && x<1.93 && y>.15 && y<1.7 && z>2.15){
        float focus=sharkFace.x, fury=sharkFace.y, blink=sharkFace.w;
        float dx=x-1.14;
        float h=y-lidLine(x,sign(restFace.x));
        float bounds=smoothstep(.64,.95,x)*(1.-smoothstep(1.44,1.69,x))*smoothstep(2.28,2.72,z);
        float socket=smoothstep(.35,.53,y)*(1.-smoothstep(1.205,1.35,y))*bounds;
        vec2 iris=vec2((dx-.04+.17*(3.11-z))*1.16,y-.758+.109*focus);
        iris.x-=manner.y*.073*sign(restFace.x);
        float r=length(iris);
        float shock=sharkFace.z;
        vec2 startled=vec2((dx+.15*(3.11-z))*1.15,y-.752);
        startled.x-=manner.y*.087*sign(restFace.x);
        float pupil=length(startled);
        float glanced=abs(manner.y)*(1.-fury)*socket*(1.-smoothstep(.195,.272,pupil));
        vec3 tracker=mix(vec3(.002,.009,.035),vec3(.055,.30,.58),smoothstep(.115,.141,pupil));
        tracker=mix(tracker,vec3(.91,.98,1.),smoothstep(.154,.182,pupil));
        diffuseColor.rgb=mix(diffuseColor.rgb,tracker,glanced);
        totalEmissiveRadiance+=vec3(1.)*glanced*(1.-smoothstep(.016,.035,length(startled-vec2(.031,.066))));
        vec3 startledEye=mix(vec3(.001,.007,.026),vec3(.01,.102,.28),smoothstep(.082,.125,pupil));
        startledEye=mix(startledEye,vec3(.9,.96,1.),smoothstep(.126,.146,pupil));
        diffuseColor.rgb=mix(diffuseColor.rgb,startledEye,shock*socket*(1.-smoothstep(.225,.276,pupil)));
        totalEmissiveRadiance+=shock*vec3(1.)*(1.-smoothstep(.016,.031,length(startled-vec2(.047,.054))));
        float gold=smoothstep(.099,.165,r);
        vec3 ember=mix(vec3(1.,.105,.002),vec3(1.,.75,.04),smoothstep(-.08,.19,-iris.y+gold*.09));
        vec3 pigment=mix(vec3(.003,.003,.014),ember,smoothstep(.092,.108,r));
        pigment=mix(pigment,vec3(.012,.007,.033),smoothstep(.191,.217,r));
        float disk=1.-smoothstep(.209,.232,r);
        diffuseColor.rgb=mix(diffuseColor.rgb,pigment,fury*disk*socket);
        totalEmissiveRadiance+=fury*ember*.54*gold*disk*socket*smoothstep(.0,.05,-h);
        float glint=1.-smoothstep(.022,.045,length(iris-vec2(.041,.048)));
        totalEmissiveRadiance+=vec3(.98,1.,1.)*glint*socket*(1.-shock)*(1.-blink)*smoothstep(.0,.033,-h);
        // Raised lid, shaded lower rim and a tapered cobalt brow.
        float lidMix=max(smoothstep(.03,.36,focus),smoothstep(.0,.46,blink));
        lidMix=max(lidMix,max(manner.x,abs(manner.z)));
        float lid=smoothstep(-.01,.014,h)*socket*lidMix;
        float closed=smoothstep(.55,1.,blink);
        lid=max(lid,closed*socket);
        h=mix(h,y-.715+.9*dx*dx,closed);
        vec3 blue=vec3(.003,.19,.693);
        diffuseColor.rgb=mix(diffuseColor.rgb,blue,lid);
        float brow=smoothstep(.72,.968,x)*(1.-smoothstep(1.41,1.69,x))*smoothstep(2.16,2.67,z);
        float weight=(.122*focus+.027*closed+.036*manner.x+.032*abs(manner.z))*brow;
        float line=1.-smoothstep(weight,weight+.017,abs(h-.035));
        float crease=exp(-abs(h+.022)*13.)*brow;
        diffuseColor.rgb*=1.-crease*lidMix*.83;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.002,.012,.079),line*lidMix*brow);
        diffuseColor.rgb+=vec3(.023,.17,.23)*exp(-110.*(h-.22)*(h-.22))*focus*brow;
      }
    `)
  }
  mesh.material.customProgramCacheKey=()=> 'shark-face-v2'
  return (focus,fury,surprise,blink,tired=0,glance=0,squint=0)=>{
    detail.value[0]=tired;detail.value[1]=glance;detail.value[2]=squint
    face.value[0]=focus;face.value[1]=fury;face.value[2]=surprise;face.value[3]=blink
  }
}

export function expressionAt(g,time,review,crash){
  // Determine every pose from absolute clock values, without accumulating bone offsets.
  const age=g.last?g.time-g.last.at:99
  const t=review?.expressionTime
  const reaction=review?smooth(5.5,5.76,t)*(1-smooth(6.05,7.1,t)):
    g.ended?0:smooth(.14,.35,age)*(1-smooth(.49,.95,age))
  const lock=review?smooth(1.75,2.8,t)*(1-smooth(5.22,5.67,t)):
    g.ended?1-smooth(.25,.93,crash):Math.max(smooth(g.attack.window+.25,g.attack.window-.33,g.left),1-smooth(.03,.28,age))
  const fury=review?smooth(3.25,3.98,t)*(1-smooth(5.26,5.68,t)):
    g.fierce?smooth(.6,1.17,g.time-g.fierceAt+crash)*(1-reaction*.87):0
  const focus=lock*.58+fury*(.77-.35*lock)
  const blinkTime=review?t:time
  const blink=(1-smooth(.014,.112,Math.abs(blinkTime%4.9-1.25)))*(1-lock)*(1-fury)
  const exhausted=g.resting?smooth(.04,.8,g.rest)*(1-smooth(restSeconds-.64,restSeconds,g.rest)):0
  const pant=exhausted*(.65+.28*Math.sin(time*4.64))
  const glance=review?0:g.supply?g.supply.side*.94:g.attack.side*smooth(1.96,.84,g.left)*(1-reaction)
  const feint=!review&&g.attack.type==='fake'&&g.left>0?Math.sin(g.left*4)*smooth(1.92,1.21,g.left):0
  return [focus*(1-exhausted),fury,reaction,Math.max(blink,.36*pant),pant,glance,feint]
}
