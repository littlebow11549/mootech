// 卡面鐳射箔與卡外星光。箔光讀取卡面原圖：雕花金屬、星雲窗與邊框各自反光，隨卡片角度流動。
// 一個離屏 WebGL2 畫布輪流畫各層，再貼到各自的 2D 畫布，翻三張牌也只用一個 GL 環境。
const TINT = [[.72, .8, .95], [.25, .78, 1], [.72, .38, 1], [1, .76, .32]];
const CANDY = [[1, .5, .68], [.3, .68, 1], [.68, .4, 1], [1, .68, .16]];
const STARS = [0, 6, 12, 24];
const VERT = `#version 300 es
  in vec2 p; out vec2 uv; void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const COMMON = `#version 300 es
  precision highp float; in vec2 uv; out vec4 light; uniform float time,tier,power; uniform vec2 tilt,size; uniform vec3 tint;
  float h(float n){return fract(sin(n*127.1)*43758.5453);}
  float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
  vec3 spectrum(float t){return .5+.5*cos(6.28318*(t+vec3(0.,.33,.67)));}
`;
const FOIL = COMMON + `
  uniform sampler2D art;
  // 亮片：每片有自己的朝向，只有角度對上時才亮。
  vec3 glitter(vec2 p,float n,float seed,float sharp){
    vec2 g=p*n,i=floor(g),f=fract(g)-.5;float k=h2(i+seed),b=h2(i+seed+7.);
    vec2 o=(vec2(h2(i+seed+3.),h2(i+seed+5.))-.5)*.6;vec2 d=f-o;
    float face=pow(max(0.,cos(6.28318*(k+tilt.x*1.9+tilt.y*1.3+time*.035))),sharp);
    float dotty=exp(-dot(d,d)*70.),cross_=exp(-abs(d.x)*34.)*exp(-abs(d.y)*7.)+exp(-abs(d.y)*34.)*exp(-abs(d.x)*7.);
    return mix(vec3(1.),spectrum(b+tilt.x),.55)*(dotty+cross_*.5*step(.82,b))*face*step(.35,b);}
  void main(){
    vec3 a=texture(art,uv).rgb;float lum=dot(a,vec3(.3,.55,.15)),mx=max(a.r,max(a.g,a.b)),mn=min(a.r,min(a.g,a.b));
    vec2 p=(uv-.5)*vec2(1.,1.5);
    float metal=smoothstep(.4,.78,lum)*(1.-smoothstep(.45,.8,(mx-mn)/max(mx,.01)));
    vec2 e=min(uv,1.-uv)*vec2(1.,1.5);float rim=1.-smoothstep(.012,.03,min(e.x,e.y));
    float window=1.-smoothstep(.385,.4,length(p-vec2(0.,.225)));
    float panel=smoothstep(.055,.075,min(e.x,e.y))*(1.-smoothstep(.355,.375,uv.y)); // 文字區保持乾淨
    float along=dot(p,normalize(vec2(1.,.62))),phase=along*1.15-tilt.x*1.5+tilt.y*.8;
    // 掃過卡面的高光：一道寬、一道細。
    float g=along-tilt.x*1.55,sheen=exp(-g*g*26.),thin=exp(-pow(g-.2,2.)*420.);
    vec3 c=vec3(0.);
    c+=(vec3(.9,.95,1.)*(sheen*.13+thin*.16))*(1.-panel*.6);
    vec3 iris=mix(tint,spectrum(phase*1.4),tier<.5?.15:tier<2.5?.5:.62);
    c+=metal*iris*(.12+sheen*1.15+.35*pow(.5+.5*sin(phase*13.),4.))*(.45+tier*.22);
    c+=rim*spectrum(phase*1.8+uv.y)*(.1+sheen*.7)*(.4+tier*.2);
    if(tier>.5){ // 稀有：星雲窗內的斜向光帶
      float band=pow(.5+.5*sin(phase*17.),3.);
      c+=window*(a*1.7+.05)*mix(tint,spectrum(phase*1.9),.6)*band*(.3+sheen*1.1)*(.5+tier*.28);
    }
    if(tier>1.5){ // 史詩：整張卡的星塵亮片
      float area=(1.-panel*.85)*(window*.6+.55);
      c+=(glitter(p,17.,1.,10.)*1.0+glitter(p+.3,31.,4.,14.)*.75)*area*(.5+sheen*1.3)*(tier-.9)*.75;
    }
    if(tier>2.5){ // 頭獎：由中央星芒放射的細刻紋，反光扇面隨角度旋轉
      vec2 s=p-vec2(0.,-.165);float r=length(s),t=atan(s.x,s.y);
      float cut=.45+.55*pow(.5+.5*sin(t*150.),2.),fan=pow(.5+.5*cos(t*5.-tilt.x*9.+tilt.y*4.),7.)+.6*pow(.5+.5*cos(t*3.+tilt.x*7.),12.);
      c+=mix(vec3(1.,.74,.3),spectrum(r*1.7-tilt.x*1.6+t*.3),.5)*cut*fan*smoothstep(.03,.14,r)*(1.-panel*.82)*.42*(.35+a*1.3+sheen*.5);
    }
    light=vec4(c*power,1.);
  }`;
// 珍珠糖果卡：卡面是奶白色，箔光改用粉彩薄膜疊上去，不靠加亮。
const PEARL = COMMON + `
  uniform sampler2D art;
  float heart(vec2 p){p.x=abs(p.x);p.y+=.1;if(p.y+p.x>1.)return length(p-vec2(.25,.75))-.354;vec2 a=p-vec2(0.,1.),b=p-.5*max(p.x+p.y,0.);return sqrt(min(dot(a,a),dot(b,b)))*sign(p.x-p.y);}
  void main(){
    vec3 a=texture(art,uv).rgb;float mx=max(a.r,max(a.g,a.b)),mn=min(a.r,min(a.g,a.b)),sat=(mx-mn)/max(mx,.01);
    vec2 p=(uv-.5)*vec2(1.,1.5);float gold=smoothstep(.35,.6,sat)*smoothstep(.02,.16,a.g-a.b),gem=smoothstep(.35,.6,sat)*(1.-gold);
    float along=dot(p,normalize(vec2(1.,.62))),g=along-tilt.x*1.55,sheen=exp(-g*g*16.),thin=exp(-pow(g-.24,2.)*520.);
    float milk=n2(p*3.+vec2(tilt.x*1.2,tilt.y+time*.05)),phase=along*.9+milk*.55-tilt.x*1.1+tilt.y*.7;
    vec3 pastel=mix(vec3(1.),mix(spectrum(phase),mix(vec3(1.,.62,.8),vec3(.62,.8,1.),.5+.5*sin(phase*6.28)),.55),.6);
    float area=(1.-gold)*(1.-gem);
    // 粉彩薄膜：一般淡淡一層，稀有度越高越飽滿。
    float film=area*(.16+tier*.1+sheen*(.16+tier*.06))*(1.-.35*smoothstep(.36,.3,uv.y));
    vec3 c=pastel*film;float k=film;
    float add=(gold+gem*.7)*(sheen*.75+.22*pow(.5+.5*sin(phase*22.),6.)*(.5+tier*.3))+thin*.6*(1.-area*.4)+sheen*.05;c+=add*vec3(1.,.96,.86);k=max(k,min(add,1.));
    if(tier>1.5)for(int l=0;l<2;l++){float n=l==0?9.:15.;vec2 q=p*n,i=floor(q);float s=h2(i+float(l)*7.),face=pow(max(0.,cos(6.28318*(s+tilt.x*1.6+tilt.y+time*.04))),6.);
      vec2 v=(fract(q)-.5-(vec2(s,h2(i+3.))-.5)*.4)*5.2;float d=heart(v/(.55+.35*s)),m=smoothstep(.12,-.08,d)*face*step(.5,h2(i+11.))*(.35+sheen)*(tier-1.)*area*.6;
      c=c*(1.-m)+mix(tint,spectrum(s),.35)*m;k=k+m*(1.-k);}
    if(tier>2.5){vec2 s=p-vec2(0.,.02);float r=length(s),t=atan(s.x,s.y),fan=pow(.5+.5*cos(t*8.-tilt.x*8.+tilt.y*4.),4.)*smoothstep(.1,.3,r)*area*.34;c=c*(1.-fan)+mix(vec3(1.,.8,.4),mix(vec3(1.,.56,.78),vec3(.55,.78,1.),.5+.5*sin(r*9.-tilt.x*6.+t*2.)),.6)*fan;k=k+fan*(1.-k);}
    light=vec4(min(c*power,1.),min(k*power,1.));light.rgb=min(light.rgb,light.a);
  }`;
const HEARTS = COMMON + `
  uniform vec2 card; uniform float pulse,open;
  float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
  float heart(vec2 p){p.x=abs(p.x);p.y+=.1;if(p.y+p.x>1.)return length(p-vec2(.25,.75))-.354;vec2 a=p-vec2(0.,1.),b=p-.5*max(p.x+p.y,0.);return sqrt(min(dot(a,a),dot(b,b)))*sign(p.x-p.y);}
  void main(){
    vec2 p=(uv-.5)*size;float o=max(box(p,card,12.),0.);
    float mist=(exp(-o/8.)*.5+exp(-o/36.)*(.2+tier*.1))*(.6+pulse*.8)*min(1.,.35+open);vec3 c=mix(tint,vec3(1.,.55,.72),.2)*mist;float k=mist;
    // 糖霜愛心與方糖星緩緩上飄
    for(int l=0;l<3;l++){float f=float(l),n=66.-f*15.;vec2 q=p+vec2(sin(p.y*.02+time*.7+f*2.)*9.,-time*(11.+f*7.))*vec2(1.,1.),i=floor(q/n),v=(fract(q/n)-.5)*n;float s=h2(i+f*13.);
      v-=(vec2(h2(i+3.+f),h2(i+9.+f))-.5)*n*.5;if(s<1.-.1-tier*.15)continue;float z=n*(.13+.1*h2(i+5.)),near=smoothstep(130.,30.,o)*open,w=sin(time*.8+s*40.)*.4;v=mat2(cos(w),-sin(w),sin(w),cos(w))*v;
      vec3 hue=mix(tint,mix(vec3(1.,.42,.66),vec3(.62,.5,1.),step(.6,h2(i+21.))),.6);float d=f>1.5?9.:heart(v/z)*z,m=smoothstep(.8,-.8,d);vec3 body=mix(hue,vec3(1.),.35+.45*smoothstep(z*.9,0.,length(v-vec2(-z*.28,z*.68))));
      if(f>1.5){m=min(1.,exp(-dot(v,v)*.5)+exp(-abs(v.x)*1.6)*exp(-abs(v.y)*.32)+exp(-abs(v.y)*1.6)*exp(-abs(v.x)*.32))*pow(.5+.5*sin(time*2.4+s*50.),2.);body=mix(vec3(1.,.78,.3),vec3(1.),.35);}
      m*=near;c=c*(1.-m)+body*m;k=k+m*(1.-k);}
    vec2 fade=smoothstep(vec2(0.),vec2(.12,.2),uv)*smoothstep(vec2(0.),vec2(.12,.2),1.-uv);float g=fade.x*fade.y*power;light=vec4(c,k)*g;light=min(light,1.);
  }`;
const AURA = COMMON + `
  uniform vec2 card; uniform vec3 star[24]; uniform float count,drawn,pulse;
  float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
  void main(){
    vec2 p=(uv-.5)*size;float d=box(p,card,12.),o=max(d,0.);vec2 dir=normalize(p+1e-4);vec3 c=vec3(0.);
    float cloud=n2(dir*2.6+vec2(time*.12+9.,9.-time*.1))*.6+n2(p*.018+time*.08)*.4;
    // 卡緣透光：貼著卡片輪廓，不是圓形光球。
    c+=tint*(exp(-o/7.)*.42+exp(-o/34.)*(.18+.3*cloud)*(.5+tier*.22))*(.55+pulse*1.1);
    if(tier>1.5)c+=mix(tint,vec3(.55,.5,1.),.35)*pow(cloud,2.2)*exp(-o/52.)*(tier-1.)*(.34+pulse*.5);
    // 星塵：緩慢上飄，翻牌瞬間被往外推開。
    for(int l=0;l<3;l++){float f=float(l),n=34.+f*17.;vec2 q=p*(1.-pulse*.16*(1.+f*.4))+vec2(sin(time*.2+f)*7.,-time*(7.+f*5.));vec2 i=floor(q/n),v=(fract(q/n)-.5)*n;float k=h2(i+f*19.);
      vec2 w=v-(vec2(h2(i+3.+f),h2(i+9.+f))-.5)*n*.6;float tw=pow(.5+.5*sin(time*(1.2+k*2.)+k*40.),3.),on=step(1.-.1-tier*.11,k);
      c+=mix(vec3(1.),tint,.45)*(exp(-dot(w,w)*(.9-f*.18))+.35*exp(-abs(w.x)*2.2)*exp(-abs(w.y)*.42)*step(.93,k))*tw*on*exp(-o/(60.+tier*28.))*(.55+pulse*.6);}
    // 星座：星點依序亮起，細線把它們連起來。
    for(int i=0;i<24;i++){float k=float(i);if(k>=count)break;float s=clamp(drawn-k,0.,1.);if(s<=0.)break;vec2 v=p-star[i].xy;float r=length(v),t=.75+.25*sin(time*2.+k*1.7),z=abs(star[i].z);
      c+=(mix(tint,vec3(1.),.75)*(exp(-r*r/(1.6*z))+.7*(exp(-abs(v.x)*1.8)*exp(-abs(v.y)/(3.4*z))+exp(-abs(v.y)*1.8)*exp(-abs(v.x)/(3.4*z))))+tint*exp(-r/(3.*z))*.3)*s*t*(1.+exp(-(drawn-k)*1.2)*1.4);
      float j=drawn-k-1.;if(k+1.<count&&j>0.&&star[i].z>0.){vec2 b=star[i+1].xy-star[i].xy;float u=clamp(dot(v,b)/dot(b,b),0.,1.),q=length(v-b*u);float gap=smoothstep(0.,.1,u)*smoothstep(1.,.9,u);
        c+=mix(tint,vec3(1.),.3)*(1.-smoothstep(.35,1.05,q))*step(u,min(j,1.))*gap*.6;}}
    vec2 fade=smoothstep(vec2(0.),vec2(.12,.2),uv)*smoothstep(vec2(0.),vec2(.12,.2),1.-uv);
    c=min(c*power*fade.x*fade.y,1.);light=vec4(c,max(c.r,max(c.g,c.b)));
  }`;

export function createFoil(options) {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: true });
  if (!gl) return null;
  function program(source) {
    const p = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, source]]) {
      const s = gl.createShader(type); gl.shaderSource(s, code); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    }
    gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p);
    const cache = {};
    return { p, at: name => name in cache ? cache[name] : cache[name] = gl.getUniformLocation(p, name) };
  }
  const candy = options.theme === 'candy', tints = candy ? CANDY : TINT;
  let foil, aura;
  try { foil = program(candy ? PEARL : FOIL); aura = program(candy ? HEARTS : AURA); } catch (e) { return null; }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const arts = {};
  function art(url) {
    if (!url || arts[url]) return;
    const t = arts[url] = gl.createTexture(), img = new Image();
    gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([20, 14, 60, 255]));
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); wake();
    };
    img.src = url;
  }
  Object.values(options.art).forEach(art);

  let cards = [], raf = 0, before = 0, clock = 0, pointer = null, halo = null;
  function wake() { if (!raf && (cards.length || halo)) { before = 0; raf = requestAnimationFrame(frame); } }
  function paint(prog, target, w, h, set) {
    const u = prog.at;
    if (canvas.width < w || canvas.height < h) { canvas.width = Math.max(canvas.width, w); canvas.height = Math.max(canvas.height, h); }
    if (target.width !== w || target.height !== h) { target.width = w; target.height = h; }
    gl.viewport(0, 0, w, h); gl.useProgram(prog.p); gl.uniform1f(u('time'), clock); set(u);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    const ctx = target.getContext('2d'); ctx.globalCompositeOperation = 'copy'; ctx.drawImage(canvas, 0, canvas.height - h, w, h, 0, 0, w, h);
  }
  function frame(now) {
    raf = 0;
    const dt = before ? Math.min(.05, (now - before) / 1000) : 0; before = now; if (!still.matches) clock += dt;
    cards = cards.filter(c => c.el.isConnected && !c.el.hidden && c.canvas.isConnected);
    if (options.host.hidden) { cards.forEach(c => { c.el.style.transform = ''; }); cards = []; halo = null; layer.remove(); return; }
    for (const c of cards) {
      c.age += dt;
      const held = pointer && pointer.el === c.el, turn = still.matches ? 0 : Math.PI * (1 - Math.min(1, c.age / .6)) ** 3;
      const sway = still.matches ? [.12, .05] : [Math.sin(c.age * .9 + 2.4) * .26, Math.sin(c.age * .63) * .16];
      const goal = held ? [pointer.x, pointer.y] : sway, k = held || c.age > 1 ? 1 - Math.exp(-dt * 9) : 1;
      c.tilt[0] += (goal[0] - c.tilt[0]) * k; c.tilt[1] += (goal[1] - c.tilt[1]) * k;
      if (c.lean && !still.matches) c.el.style.transform = `perspective(900px) rotateY(${(c.tilt[0] * 16).toFixed(2)}deg) rotateX(${(c.tilt[1] * 14).toFixed(2)}deg)`;
      const scale = Math.min(devicePixelRatio || 1, 2), w = Math.round(c.canvas.clientWidth * scale), h = Math.round(c.canvas.clientHeight * scale);
      if (!w || !h) continue;
      paint(foil, c.canvas, w, h, u => {
        gl.bindTexture(gl.TEXTURE_2D, arts[c.art]); gl.uniform1f(u('tier'), c.tier); gl.uniform3fv(u('tint'), tints[c.tier]);
        gl.uniform2f(u('tilt'), c.tilt[0] - turn * .42, c.tilt[1]); gl.uniform1f(u('power'), 1 + Math.exp(-c.age * 2.2) * .35 * c.tier);
      });
    }
    if (halo) {
      halo.age += dt; if (halo.open) halo.since += dt;
      const w = layer.clientWidth, h = layer.clientHeight, box = halo.el.offsetWidth ? halo.el : halo.el.parentElement;
      halo.power += ((halo.open ? 1 : .38) - halo.power) * (still.matches ? 1 : 1 - Math.exp(-dt * 5));
      const pulse = halo.open && !still.matches ? Math.exp(-halo.since * 2) * Math.min(1, halo.since * 9) * (.35 + halo.tier * .3) : 0;
      if (w && h) paint(aura, layer, w, h, u => {
        gl.uniform2f(u('size'), w, h); gl.uniform2f(u('card'), box.offsetWidth / 2, box.offsetHeight / 2); gl.uniform1f(u('tier'), halo.tier); gl.uniform3fv(u('tint'), tints[halo.tier]);
        gl.uniform1f(u('power'), halo.power); gl.uniform1f(u('pulse'), pulse); gl.uniform1f(u('open'), halo.open ? still.matches ? 1 : Math.min(1, halo.since * 2) : 0); gl.uniform1f(u('count'), STARS[halo.tier]); gl.uniform3fv(u('star'), halo.stars);
        gl.uniform1f(u('drawn'), halo.open ? (still.matches ? 99 : Math.max(0, halo.since - .3) * (6 + halo.tier * 4)) : 0);
      });
    }
    if (!still.matches && !document.hidden && (cards.length || halo)) raf = requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });

  const layer = document.createElement('canvas');
  layer.className = 'ev-foil-aura'; layer.setAttribute('aria-hidden', 'true');
  /** 六顆星一組，散在卡片左右兩側；同一級每次的形狀不同。 */
  function ring(el, tier) {
    const out = new Float32Array(72), groups = STARS[tier] / 6, w = el.offsetWidth / 2, h = el.offsetHeight / 2, first = Math.random() < .5 ? 1 : -1;
    const room = Math.max(14, Math.min(74, layer.clientWidth / 2 - w - 14)), tall = tier > 2 ? h * .8 : h * 1.15;
    for (let g = 0; g < groups; g++) {
      const side = g % 2 ? -first : first, top = tier > 2 ? (g === 0 || g === 3 ? h * .98 : -h * .16) : h * (.55 + Math.random() * .3);
      let lane = Math.random();
      for (let k = 0; k < 6; k++) {
        lane = Math.max(0, Math.min(1, lane + (Math.random() - .5) * 1.3));
        out.set([side * (w + 12 + lane * (room - 6)), top - (k + (Math.random() - .5) * .75) / 5 * tall, (k === 1 || k === 4 ? 2.6 : .8 + Math.random() * .8) * (k === 5 ? -1 : 1)], (g * 6 + k) * 3);
      }
    }
    return out;
  }

  return {
    /** 卡背階段：只透出卡緣的光。 */
    wait(el, tier) {
      cards = cards.filter(c => c.el !== el); el.style.transform = ''; el.parentElement.prepend(layer);
      halo = { el, tier, open: false, age: 0, since: 0, power: 0, stars: ring(el, tier) }; wake();
    },
    /** 翻到正面：箔光隨翻轉角度掃過，星座依稀有度連成。 */
    show(el, tier, name) {
      const face = el.querySelector('.ev-prize-front'), sheet = document.createElement('canvas');
      sheet.className = 'ev-foil'; sheet.setAttribute('aria-hidden', 'true'); face.querySelector('.ev-prize-frame').after(sheet);
      const single = halo && halo.el === el;
      cards.push({ el, canvas: sheet, tier, art: options.art[name] || options.art.front, age: 0, tilt: [0, 0], lean: single });
      if (single) { halo.open = true; halo.stars = ring(el, tier); }
      if (!el.dataset.foil) {
        el.dataset.foil = '1';
        const move = e => { const b = el.getBoundingClientRect(); pointer = { el, x: Math.max(-1, Math.min(1, (e.clientX - b.left) / b.width * 2 - 1)) * .8, y: Math.max(-1, Math.min(1, (e.clientY - b.top) / b.height * 2 - 1)) * -.7 }; };
        el.addEventListener('pointermove', move); el.addEventListener('pointerdown', move);
        for (const end of ['pointerleave', 'pointercancel', 'pointerup']) el.addEventListener(end, () => { pointer = null; });
      }
      wake();
    },
    clear() { cards.forEach(c => { c.el.style.transform = ''; }); cards = []; halo = null; layer.remove(); }
  };
}
