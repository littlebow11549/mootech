// 抽獎活動的開獎光效：每個主題各有自己的演出，畫在一張蓋住整頁的 WebGL2 畫布上，以加色疊在頁面上。
// 主題寫在 <script data-theme>：stage 舞台燈、neon 霓虹、treasure 寶箱、star 聖誕星、bubble 泡泡。
// EventGlow.charge(at, sec, o)、.hit(at, tier, o)、.settle()、.tick(at)；at 為元素或 {x, y, r}，tier 0 沒中到 4 頭獎。
// ?fx=old、減少動態或沒有 WebGL2 時全部不做事，活動流程不受影響。
window.EventGlow = (function () {
  'use strict';
  const theme = document.currentScript.dataset.theme || 'stage';
  const NAMES = ['stage', 'neon', 'treasure', 'star', 'bubble'];
  // 各級停留秒數與四周壓暗：越稀有留得越久，不靠變大或變白。
  const HOLD = [.7, 1.1, 1.5, 2, 2.6], DIM = [0, .18, .3, .42, .52];
  const TINT = { stage: ['#ffe2b0', '#ffd27a', '#ffc65a', '#ffb52e', '#ffcf4a'], neon: ['#8fe8dc', '#5af0dc', '#ff5a9c', '#ff3d8c', '#ff4f9a'], treasure: ['#e8c890', '#ffd58a', '#45e0b0', '#b98aff', '#ffc84a'], star: ['#ffe6bc', '#ffdc96', '#ffcf6a', '#ffc24a', '#ffd35e'], bubble: ['#cfe8ff', '#bfe4ff', '#9fd0ff', '#d0a8ff', '#ffcf6a'] };
  const VERT = `#version 300 es
  in vec2 p; void main(){gl_Position=vec4(p,0.,1.);}`;
  const FRAG = `#version 300 es
  precision highp float; out vec4 light;
  #define THEME ${Math.max(0, NAMES.indexOf(theme))}
  uniform vec2 view; uniform float ratio,time;
  uniform vec4 hit;   // 中心、半徑、秒數（負值為沒有）
  uniform vec4 wait;  // 蓄力中心、半徑、強度
  uniform vec4 form;  // 中獎扇形的偏角與半寬、輪盤半徑、停留秒數
  uniform vec2 home;  // 光的來源（樹頂）
  uniform float tier,run,calm; uniform vec3 tint;
  uniform vec4 spot[8]; // 中心、半徑、秒數
  const float TAU=6.28318;
  float h1(float n){return fract(sin(n*127.1)*43758.5453);}
  float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
  vec3 spectrum(float t){return .5+.5*cos(TAU*(t+vec3(0.,.33,.67)));}
  mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
  float wrap(float a){return mod(a+3.14159,TAU)-3.14159;}
  float seg(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}
  float neon(float d){d=abs(d);return exp(-d*d*1.1)+exp(-d/5.)*.32+exp(-d/18.)*.1;}
  /** 四芒星：核心小、芒尖細。 */
  float glint(vec2 v,float z){return exp(-dot(v,v)/(1.2*z*z))+.7*(exp(-abs(v.x)*1.9)*exp(-abs(v.y)/(3.6*z))+exp(-abs(v.y)*1.9)*exp(-abs(v.x)/(3.6*z)));}
  /** 進場快、停住、慢慢收。 */
  float hold(float t,float len){return smoothstep(0.,.14,t)*(1.-smoothstep(len*.55,len,t));}
  /** 由上往下的柔光柱，邊緣漸淡，末端不硬切。 */
  float cone(vec2 p,vec2 from,vec2 to,float wide){vec2 d=to-from;float l=length(d);d/=l;vec2 v=p-from;float u=dot(v,d)/l,w=abs(dot(v,vec2(-d.y,d.x)))/(wide*(.18+.82*clamp(u,0.,1.3)));
    return smoothstep(0.,.12,u)*(1.-smoothstep(.75,1.25,u))*exp(-w*w*2.6)*(.55+.45*n2(vec2(w*3.+time*.3,u*5.-time*.5)));}
  /** 飄動的細粒：cell 為間距，回傳每格一粒的位移與亂數。 */
  vec4 grain(vec2 p,float cell,float seed,vec2 flow){vec2 q=p-flow*time,i=floor(q/cell);float k=h2(i+seed),b=h2(i+seed+4.);return vec4((fract(q/cell)-.5-(vec2(k,b)-.5)*.62)*cell,k,h2(i+seed+9.));}

  void main(){
    vec2 p=vec2(gl_FragCoord.x,view.y*ratio-gl_FragCoord.y)/ratio;vec3 c=vec3(0.);
    float t=hit.w,all=t<0.?0.:hold(t,form.w),e=all*(THEME<2?calm:1.),w=wait.w;
    #if THEME==0
      if(w>0.){ // 舞台燈左右搖、跑馬光繞輪緣
        vec2 v=p-wait.xy;float r=length(v),a=atan(v.x,-v.y),go=run*TAU*2.2;
        for(int i=0;i<2;i++){float s=float(i)*2.-1.;c+=vec3(1.,.86,.6)*cone(p,vec2(wait.x+s*view.x*.0+s*wait.z*.95,-30.),wait.xy+vec2(sin(run*5.+float(i)*2.4)*wait.z*.75,-wait.z*.1),wait.z*.34)*.12*w;}
        float tail=fract(-(a-go)/TAU*2.);tail=pow(tail,7.)*smoothstep(1.,.95,tail);c+=vec3(1.,.8,.4)*exp(-abs(r-wait.z*1.055)/2.6)*tail*w*.9+vec3(1.,.6,.2)*exp(-abs(r-wait.z*1.055)/11.)*tail*w*.28;
      }
      if(t>=0.){
        vec2 v=p-hit.xy;float r=length(v),R=form.z,a=wrap(atan(v.x,-v.y)-form.x),edge=(form.y-abs(a))*r;
        if(form.y>0.){
          float in_=smoothstep(-1.,3.,edge)*smoothstep(R*.27,R*.33,r)*smoothstep(R*1.,R*.97,r),sweep=exp(-pow((r/R-t*1.5+.1)*5.,2.)),again=exp(-pow((r/R-(t-.7)*1.3)*6.,2.))*step(1.5,tier);
          c+=tint*in_*(.13+.4*sweep+.3*again+.07*sin(time*5.))*e;
          c+=vec3(1.,.9,.62)*exp(-abs(edge)/1.2)*smoothstep(R*.29,R*.36,r)*smoothstep(R*1.,R*.95,r)*(.35+sweep)*e;
          for(int i=0;i<24;i++){float k=float(i)-11.5,at=k/24.*TAU,lit=smoothstep(0.,.08,t*1.7-abs(k)/12.)*(.55+.45*sin(time*(5.+tier)-abs(k)*.9));vec2 b=vec2(sin(at),-cos(at))*R*1.055;float d=length(v-b);
            c+=vec3(1.,.82,.45)*(exp(-d*d*.22)+exp(-d/6.)*.3)*lit*e*(.45+tier*.13);}
        }
        for(int i=0;i<4;i++){float s=float(i)-1.5;if(abs(s)>tier-1.)continue;c+=mix(tint,vec3(1.,.95,.85),.4)*cone(p,vec2(hit.x+s*R*.78,-30.),form.y>0.?hit.xy+vec2(0.,-R*.6):hit.xy,R*(.2+.05*tier))*e*(.1+tier*.03);}
      }
      if(t>=0.&&tier>1.5)for(int l=0;l<2;l++){float f=float(l);vec4 g=grain(p,46.-f*14.,f*11.,vec2(sin(time*.6+f)*3.,34.+f*22.));vec2 q=turn(time*(1.+g.z*2.)+g.w*6.)*g.xy;float flip=cos(time*(3.+g.z*4.)+g.w*9.);
        c+=mix(tint,vec3(1.,.95,.8),g.z*.6)*smoothstep(1.,.3,max(abs(q.x)/2.6,abs(q.y)/(1.7*abs(flip)+.3)))*pow(abs(flip),3.)*step(1.-.12*tier,g.w)*all*.9;}
    #elif THEME==1
      if(w>0.){ // 兩盞巡邏探照燈在輪盤上交錯
        for(int i=0;i<2;i++){float s=float(i)*2.-1.;vec2 to=wait.xy+vec2(sin(run*7.+s*1.6)*.7,cos(run*5.4+s)*.45)*wait.z;c+=(i==0?vec3(1.,.36,.62):vec3(.3,.95,.86))*(cone(p,vec2(wait.x+s*wait.z*1.02,-30.),to,wait.z*.34)*.3+exp(-pow(length(p-to)/(wait.z*.3),4.))*.12)*w;}
      }
      if(t>=0.){
        vec2 v=p-hit.xy;float r=length(v),R=form.z;
        if(form.y>0.){ // 沿扇形邊描一圈霓虹管
          float a=atan(v.x,-v.y);a=wrap(a-form.x);float r0=R*.31,r1=R*.97,ang=form.y-.02;vec2 q=vec2(sin(abs(a))*r,cos(a)*r),n=vec2(sin(ang),cos(ang));
          float side=seg(q,n*r0,n*r1),arc=abs(a)<ang?min(abs(r-r1),abs(r-r0)):1e3,d=min(side,arc),go=(r-r0)/(r1-r0);
          float drawn=smoothstep(0.,.12,t*2.6-(abs(r-r1)<8.&&side>8.?1.+.6*(1.-abs(a)/ang):go)),blink=t<.55?step(.35,h1(floor(t*26.)))*.5+.5:1.;
          c+=mix(tint,vec3(1.),exp(-d*d*.9)*.75)*neon(d)*drawn*blink*e;
          c+=tint*(abs(a)<ang&&r<r1&&r>r0?.1+.12*exp(-pow((r/R-t*1.4)*5.,2.)):0.)*e;
        }
        for(int i=0;i<6;i++){float k=float(i);if(k>=(tier>3.5?6.:tier))break;float u=(t-.06-k*.11)/.8;if(u<=0.||u>=1.)continue; // ○ △ □ 依序由中心擴開
          float grow=1.-pow(1.-u,2.4),s=R*(.3+grow*(form.y>0.?1.05:.95)),d;vec2 q=v;int m=i%3;
          if(m==0)d=length(q)-s;
          else if(m==1){q.y=-q.y;q.y+=s*.18;q.x=abs(q.x)-s;q.y+=s/1.732;if(q.x+1.732*q.y>0.)q=vec2(q.x-1.732*q.y,-1.732*q.x-q.y)/2.;q.x-=clamp(q.x,-2.*s,0.);d=-length(q)*sign(q.y);}
          else{q=abs(q)-s*.86;d=length(max(q,0.))+min(max(q.x,q.y),0.);}
          vec3 hue=m==0?vec3(1.,.3,.6):m==1?vec3(.3,1.,.88):vec3(1.,.78,.9);float x=abs(d);
          c+=(mix(hue,vec3(1.),.45)*exp(-d*d*.8)+hue*(exp(-x/6.)*.26))*pow(1.-u,1.3)*smoothstep(0.,.08,u)*calm;}
      }
    #elif THEME==2
      if(w>0.){ // 箱蓋縫透光，金沙被光帶起
        vec2 v=(p-wait.xy)/wait.z;float up=-v.y,s=abs(v.x),line=exp(-abs(up)*34.)*smoothstep(.62,.3,s),fan=smoothstep(0.,.08,up)*exp(-up*1.5)*smoothstep(.36+up*.5,.05,s);
        float ray=.55+.45*n2(vec2(v.x/(.4+up)*7.+time*.35,time*.25));c+=vec3(1.,.74,.32)*(line*1.5+fan*ray*1.35)*w;
        for(int l=0;l<2;l++){float f=float(l);vec2 q=v+vec2(sin(up*5.-time*2.+f*2.)*.09,0.);vec4 g=grain(q*100.,15.-f*4.,f*7.,vec2(0.,-46.-f*24.));c+=vec3(1.,.82,.45)*exp(-dot(g.xy,g.xy)*(.7+f*.5))*step(.45,g.w)*fan*w*2.2;}
      }
      if(t>=0.){ // 寶石把光折成一片片切面，投在四周
        vec2 v=p-hit.xy;float R=min(hit.z,104.),r=length(v),a=atan(v.x,-v.y),q=r/R;vec3 gem=tint;
        float n=6.+tier*2.,s=a/TAU*n+time*.05,i=floor(s),f=abs(fract(s)-.5)*2.,k=h1(mod(i,n)+3.),reach=(1.15+k*.5)*smoothstep(0.,.45,t-k*.12);
        float facet=smoothstep(.9,.55,f+.25*k)*pow(clamp(1.-q/max(reach,.01),0.,1.),.8)*smoothstep(.3,.62,q)*1.6;
        c+=mix(gem,spectrum(k+q*.5),tier>2.5?.3:.12)*facet*(.2+.07*tier)*(.55+.45*sin(time*1.6+k*20.))*e;
        c+=gem*exp(-q*q*2.6)*(.1+tier*.045)*e;
        for(int l=0;l<2;l++){float o=float(l),lift=smoothstep(1.7,.2,q);vec2 z=p+vec2(sin(p.y*.025+time*1.3+o)*12.,0.);vec4 g=grain(z,28.-o*9.,o*5.+20.,vec2(0.,-24.-o*18.));float tw=pow(.5+.5*sin(time*(2.+g.z*3.)+g.z*30.),2.);c+=mix(vec3(1.,.8,.42),gem,g.z*.6)*exp(-dot(g.xy,g.xy)*(.45+o*.4))*step(.86-tier*.12,g.w)*lift*tw*e*1.1;}
        for(int i=0;i<9;i++){float b=float(i);if(b>=tier*2.+1.)break;float at=b*2.4+1.,z=fract(time*.42+h1(b)),on=pow(sin(z*3.14159),3.);vec2 o=vec2(sin(at),cos(at)*.85)*R*(.5+.36*h1(b+7.));c+=mix(gem,vec3(1.),.7)*glint(p-hit.xy-o,1.3+h1(b+2.)*1.3)*on*e;}
      }
    #elif THEME==3
      { float on=max(w,e*step(.5,tier)); // 樹頂的星
        if(on>0.){vec2 v=p-home;float d=length(v),a=atan(v.x,-v.y);c+=vec3(1.,.83,.45)*(exp(-d/22.)*.4+pow(.5+.5*cos(a*5.),18.)*exp(-d/26.)*.7+pow(.5+.5*cos(a*10.+time*.4),30.)*exp(-d/46.)*.25)*on*(.85+.15*sin(time*4.));}
      }
      for(int i=0;i<8;i++)if(spot[i].w>=0.){vec2 v=(p-spot[i].xy)/spot[i].z;float u=spot[i].w/.42;c+=(vec3(1.,.72,.34)*exp(-dot(v,v)*1.5)*.42+vec3(1.,.92,.7)*glint((v-vec2(.55,-.6))*spot[i].z,1.3)*.8)*(1.-u)*smoothstep(0.,.12,u);}
      if(t>=0.){
        // 星塵從樹頂繞著樹滑到中獎的禮物
        float go=clamp(t/.5,0.,1.);go=go*go*(3.-2.*go);vec2 d=hit.xy-home;
        for(int i=0;i<26;i++){float k=float(i),u=go-k*.022;if(u<=0.)break;vec2 s=home+d*vec2(u,u)+vec2(sin(u*9.4+1.2)*sin(u*3.14159)*hit.z*1.5,0.),j=(vec2(h1(k),h1(k+5.))-.5)*k*.55;float z=length(p-s-j);
          c+=mix(vec3(1.,.95,.8),vec3(1.,.72,.3),k/26.)*(exp(-z*z*.3)+exp(-z/5.)*.22)*(1.-k/26.)*(1.-smoothstep(.55,.95,t));}
        float land=t-.42;if(land>0.){float g=hold(land,form.w-.42);vec2 v=p-hit.xy;float r=length(v),z=hit.z;
          // 光從緞帶的十字縫透出來
          float seam=(exp(-abs(v.x)/1.6)*exp(-abs(v.y)/(z*(.3+tier*.12)))+exp(-abs(v.y)/1.6)*exp(-abs(v.x)/(z*(.24+tier*.08))));
          c+=(vec3(1.,.86,.52)*seam*.75+tint*exp(-r*r/(z*z*.32))*(.2+tier*.05))*g*step(.5,tier)+vec3(.8,.9,1.)*exp(-r/(z*.4))*.25*g*step(tier,.5);
          for(int i=0;i<14;i++){float k=float(i);if(k>=tier*3.5)break;float s=1.6+h1(k)*.8,u=land/s;if(u>=1.)continue; // 六角雪晶往外飄落
            float at=k*2.4+.5,o=1.-pow(1.-u,2.6);vec2 q=p-hit.xy-vec2(sin(at),-cos(at)*.8)*z*(1.+h1(k+3.)*1.1)*o-vec2(0.,u*u*34.);q=turn(time*(h1(k+1.)-.5)*1.4+k)*q;float R=4.5+h1(k+8.)*5.5,l=length(q);if(l>R*1.4)continue;
            float b=abs(mod(atan(q.x,q.y)+.5236,1.0472)-.5236);vec2 m=vec2(sin(b),cos(b))*l;float line=min(m.x+step(R,m.y)*9.,min(seg(m,vec2(0.,R*.5),vec2(R*.26,R*.78)),seg(m,vec2(0.,R*.28),vec2(R*.18,R*.46))));
            c+=mix(vec3(.82,.93,1.),vec3(1.,.88,.6),step(.66,h1(k+6.)))*(smoothstep(1.05,.2,line)+exp(-line*.9)*.16)*(1.-smoothstep(.6,1.,u))*smoothstep(0.,.1,u);}
          if(tier>2.5)for(int l=0;l<2;l++){float f=float(l);vec4 s=grain(p,40.-f*12.,f*6.,vec2(5.*sin(time*.5+f),26.+f*14.));c+=mix(vec3(.85,.94,1.),tint,s.z)*exp(-dot(s.xy,s.xy)*(.35+f*.35))*pow(.5+.5*sin(time*4.+s.z*30.),2.)*step(1.35-tier*.2,s.w)*g*.85;}
        }
      }
    #else
      for(int i=0;i<8;i++)if(spot[i].w>=0.){ // 泡膜先鼓起，破口擴開，再散成細水珠
        float u=spot[i].w/.72;vec2 v=p-spot[i].xy;float r=length(v),a=atan(v.x,-v.y),R=spot[i].z*(1.+.32*(1.-pow(1.-u,3.))),d=r-R;if(r>R*2.2)continue;
        float gone=smoothstep(u*2.1-.55,u*2.1-.3,n2(vec2(a*1.3+float(i)*7.,2.))),film=n2(vec2(a*1.6+time,r/R*3.));vec3 iris=spectrum(film*.9+r/R*.8+time*.2);
        c+=(iris*(exp(-abs(d)/1.3)*.95+smoothstep(R*.45,R,r)*step(r,R)*.3)+vec3(1.)*exp(-abs(d)/.7)*.35)*gone*(1.-u);
        c+=vec3(1.)*exp(-dot(v-vec2(-R*.42,-R*.5),v-vec2(-R*.42,-R*.5))/(R*R*.012))*(1.-u)*gone*.8;
        float n=11.,s=(a/TAU+.5)*n,j=floor(s),at=((j+.5)/n-.5)*TAU+(h1(j+float(i)*3.)-.5)*.3,far=R*(.85+(.55+.45*h1(j+9.))*(1.-pow(1.-u,2.4)));vec2 q=v-vec2(sin(at),-cos(at))*far-vec2(0.,u*u*16.);
        c+=mix(vec3(1.),spectrum(h1(j)),.5)*smoothstep(2.5*(1.-u)+.4,.0,length(q))*smoothstep(.12,.3,u);}
      if(w>0.){vec2 v=p-wait.xy;float r=length(v)/wait.z,f=n2(v*.022+vec2(time*.5,-time*.35)); // 泡泡表面的薄膜干涉緩緩流動
        c+=spectrum(f*1.3+r*.6+time*.12)*smoothstep(.55,1.,r)*smoothstep(1.06,1.,r)*w*.3+spectrum(f+time*.2)*exp(-abs(r-1.)*wait.z/1.5)*w*.6;}
      if(t>=0.){
        vec2 v=p-hit.xy;float r=length(v),R=hit.z;c+=tint*exp(-r*r/(R*R*.55))*(.06+tier*.045)*e;
        for(int l=0;l<2;l++){float f=float(l),cell=64.-f*20.;vec2 q=p+vec2(sin(p.y*.018+time*.8+f*2.)*10.,0.);vec4 g=grain(q,cell,f*13.,vec2(0.,-46.-f*20.));if(g.w<1.-.13*tier)continue;float z=cell*(.07+g.z*.09),d=length(g.xy);
          vec3 iris=spectrum(g.z+atan(g.x,g.y)/TAU+time*.15);float area=smoothstep(2.6,.7,r/R);
          if(tier>2.5&&g.z>.55){vec2 k=g.xy/(z*1.15);float paw=length((k-vec2(0.,.35))*vec2(.95,1.2))-.62;for(int i=0;i<4;i++){float o=float(i)-1.5;paw=min(paw,length(k-vec2(o*.5,-.42-.2*(1.-abs(o)*.55)))-.24);}c+=vec3(1.,.8,.4)*smoothstep(.12,-.08,paw)*area*e*.8;continue;}
          c+=(iris*(exp(-abs(d-z)/1.)*.9+smoothstep(z*.3,z,d)*step(d,z)*.2)+vec3(1.)*exp(-dot(g.xy+z*.4,g.xy+z*.4)/(z*z*.03))*.8)*area*e;}
        for(int i=0;i<8;i++){float b=float(i);if(b>=tier*2.)break;float at=b*2.4,on=pow(sin(fract(time*.5+h1(b))*3.14159),3.);c+=mix(tint,vec3(1.),.7)*glint(v-vec2(sin(at),cos(at))*R*(.6+.5*h1(b+7.)),1.2+h1(b+2.)*1.2)*on*e;}
      }
    #endif
    light=vec4(1.-exp(-c*1.25),1.);
  }`;

  let on = new URLSearchParams(location.search).get('fx') !== 'old';
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let gl = null, canvas, shade, at, raf = 0, before = 0, clock = 0, width = 0, height = 0;
  let shot = null, wait = null, spots = [], home = { x: 0, y: 0 }, dark = 0;
  const cache = {}, buffer = new Float32Array(32);

  function setup() {
    if (gl) return true;
    if (!on) return false;
    try {
      canvas = document.createElement('canvas');
      gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false });
      if (!gl) throw new Error('WebGL2 unavailable');
      const p = gl.createProgram();
      [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]].forEach(function (part) { const s = gl.createShader(part[0]); gl.shaderSource(s, part[1]); gl.compileShader(s); gl.attachShader(p, s); });
      gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn(gl.getAttachedShaders(p).map(function (s) { return gl.getShaderInfoLog(s); }).join('')); throw new Error('shader'); }
      gl.useProgram(p); at = function (name) { return name in cache ? cache[name] : cache[name] = gl.getUniformLocation(p, name); };
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    } catch (e) { on = false; gl = null; return false; }
    canvas.addEventListener('webglcontextlost', function () { on = false; clear(); canvas.remove(); shade.remove(); gl = null; });
    const css = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none;';
    shade = document.createElement('div'); shade.className = 'ev-glow-shade'; shade.setAttribute('aria-hidden', 'true'); shade.style.cssText = css + 'z-index:59;';
    canvas.className = 'ev-glow'; canvas.setAttribute('aria-hidden', 'true'); canvas.style.cssText = css + 'z-index:60;mix-blend-mode:screen;mix-blend-mode:plus-lighter;';
    document.body.append(shade, canvas);
    return true;
  }
  function ready() { return on && !still.matches && !document.hidden && setup(); }
  function rgb(hex) { return [1, 3, 5].map(function (i) { return (parseInt(hex.slice(i, i + 2), 16) / 255) ** 1.6; }); }
  function size() {
    width = innerWidth; height = innerHeight;
    const k = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1300000 / (width * height)));
    canvas.width = Math.round(width * k); canvas.height = Math.round(height * k);
  }
  function wake() { if (!raf) { before = 0; size(); canvas.style.display = shade.style.display = 'block'; raf = requestAnimationFrame(frame); } }
  function clear() { shot = wait = null; spots = []; dark = 0; if (raf) { cancelAnimationFrame(raf); raf = 0; } if (canvas) canvas.style.display = shade.style.display = 'none'; }
  /** 元素或座標 → 畫面中心與半徑。半徑設上限，桌機大畫面才不會整頁都是光。 */
  function place(o) {
    if (typeof o === 'function') o = o();
    if (!o.getBoundingClientRect) return { x: o.x, y: o.y, r: o.r || 90 };
    const b = o.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, r: Math.min(240, Math.max(20, Math.min(b.width, b.height) / 2)) };
  }

  function frame(now) {
    const dt = before ? Math.min(.05, (now - before) / 1000) : 0; before = now; clock += dt;
    if (width !== innerWidth || height !== innerHeight) size();
    if (shot && (shot.age += dt) >= shot.len) shot = null;
    if (shot && shot.settled) shot.calm = Math.max(0, shot.calm - dt / .22);
    if (wait) { wait.age += dt; if (wait.follow && !wait.gone) Object.assign(wait, place(wait.follow)); if (wait.gone) wait.out += dt / .25; if (wait.out >= 1) wait = null; }
    spots = spots.filter(function (s) { return (s.age += dt) < s.life; });
    if (!shot && !wait && !spots.length && dark < .01) { raf = 0; clear(); return; }
    // 壓暗只留主角周圍，光才看得清楚。
    const focus = shot && shot.age >= 0 ? shot : wait, level = shot && shot.age >= 0 ? shot.dim * Math.min(1, (shot.len - shot.age) * 2) * shot.calm : wait && !wait.gone ? .2 * Math.min(1, wait.age / wait.sec) : 0;
    dark += (level - dark) * (1 - Math.exp(-dt * 9)); shade.style.opacity = dark.toFixed(3);
    if (focus) { const s = focus.shade || focus; shade.style.background = 'radial-gradient(circle at ' + Math.round(s.x) + 'px ' + Math.round(s.y) + 'px, transparent ' + Math.round(s.r * .9) + 'px, rgb(8 5 20) ' + Math.round(s.r * 2.2 + 90) + 'px)'; }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(at('view'), width, height); gl.uniform1f(at('ratio'), canvas.width / width); gl.uniform1f(at('time'), clock); gl.uniform2f(at('home'), home.x, home.y);
    gl.uniform4f(at('hit'), shot ? shot.x : 0, shot ? shot.y : 0, shot ? shot.r : 1, shot ? shot.age : -1);
    if (shot) { gl.uniform1f(at('tier'), shot.tier); gl.uniform1f(at('calm'), shot.calm); gl.uniform3fv(at('tint'), shot.tint); gl.uniform4f(at('form'), shot.turn, shot.half, shot.wheel, shot.len); }
    const k = wait ? Math.min(1, wait.age / wait.sec) : 0;
    gl.uniform4f(at('wait'), wait ? wait.x : 0, wait ? wait.y : 0, wait ? wait.r : 1, wait ? Math.min(1, wait.age * 4) * (.45 + .55 * k) * (1 - wait.out) : 0);
    // 先快後慢，和輪盤減速同步。
    gl.uniform1f(at('run'), wait ? wait.sec * (1 - (1 - k) ** 2.6) / 2.6 : 0);
    for (let i = 0; i < 8; i++) { const s = spots[i]; buffer.set(s ? [s.x, s.y, s.r, s.age] : [0, 0, 1, -1], i * 4); }
    gl.uniform4fv(at('spot'), buffer);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    raf = requestAnimationFrame(frame);
  }

  // 進場後趁空檔先編譯著色器，第一次開獎才不會卡。
  addEventListener('load', function () { const warm = function () { if (on && !still.matches) setup(); }; if (window.requestIdleCallback) requestIdleCallback(warm, { timeout: 4000 }); else setTimeout(warm, 1500); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) clear(); });

  return {
    clear: clear,
    /** 獎品視窗打開時呼叫：壓暗與轉盤上的光退場，只留飄落的細閃。 */
    settle: function () { if (shot) shot.settled = true; },
    /** 短暫的一點光：聖誕禮物輪流亮、泡泡破掉。 */
    tick: function (o, delay) {
      if (!ready()) return; const p = place(o); if (spots.length > 7) spots.shift();
      spots.push(Object.assign(p, { age: -(delay || 0), life: theme === 'bubble' ? .72 : .42 })); wake();
    },
    /** 期待：回傳的 stop() 讓光在四分之一秒內收掉。o.home 為光的來源座標。 */
    charge: function (o, sec, more) {
      if (!ready() || sec < .25) return { stop: function () {} };
      const mine = wait = Object.assign(place(o), { sec: sec, age: 0, out: 0, gone: false, follow: typeof o === 'function' ? o : null }); if (more && more.home) home = more.home; wake();
      return { stop: function () { mine.gone = true; } };
    },
    /** 開獎：tier 0 沒中、1 一般、2 稀有、3 史詩、4 頭獎。o.half 為中獎扇形半角，o.turn 為扇形相對正上方的偏角。 */
    hit: function (o, tier, more) {
      if (!ready()) return; more = more || {}; tier = Math.max(0, Math.min(4, tier | 0));
      const p = place(o);
      shot = Object.assign(p, { tier: tier, age: 0, calm: 1, settled: false, len: HOLD[tier] + (theme === 'star' ? .42 : 0), dim: DIM[tier] * (more.dim === undefined ? 1 : more.dim), tint: rgb(more.tint || (TINT[theme] || TINT.stage)[tier]), half: more.half || 0, turn: more.turn || 0, wheel: p.r });
      // 轉盤只留中獎那一格在光裡。
      if (more.half) { shot.shade = { x: p.x + Math.sin(shot.turn) * p.r * .62, y: p.y - p.r * .62, r: p.r * .42 }; shot.dim = Math.min(.62, shot.dim + .22); }
      if (more.home) home = more.home; wake();
    }
  };
})();
