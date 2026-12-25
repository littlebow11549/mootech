// 活動共用的疊加發光特效：一張蓋在整頁最上層的 WebGL2 畫布，以加色混合疊在頁面上，只在演出時顯示。
// 造型著色器與勇氣超人 glow-fx.js 同源；這裡改用螢幕像素座標，不依賴 Three.js。
// 主題色寫在 <script data-pal data-alt>。EventGlow.press(at)、.charge(at, sec)、.hit(at, tier)；at 為元素或 {x, y, r}，tier 0 沒中到 4 頭獎。
// 網址加 ?fx=old、減少動態或沒有 WebGL2 時全部不做事，活動流程不受影響。
window.EventGlow = (function () {
  'use strict';
  const FLAME = 0, STAR = 2, SHARD = 3, BOLT = 5, RING = 6, SLASH = 8, LANCE = 9, BEAM = 14, HIT = 16;
  const CAP = 320, TAU = Math.PI * 2, GOLDEN = 2.39996;
  const here = document.currentScript.src, theme = document.currentScript.dataset;
  const PALETTES = {
    fire: ['#2a0610', '#d81400', '#ff4a00', '#ff9c14'],
    gold: ['#472208', '#cb7a10', '#ffbe38', '#fff2b4'],
    night: ['#160433', '#6a16d8', '#a04cff', '#e0a8ff'],
    frost: ['#04163c', '#1668e0', '#4cc4ff', '#dcf8ff'],
    rose: ['#2c0318', '#d8125e', '#ff4c94', '#ffc2dc'],
    jade: ['#032c28', '#0a8a58', '#2ee68a', '#d0ffdc'],
    volt: ['#120a40', '#3418f0', '#4a6cff', '#8ccaff']
  };
  const PAL = Object.fromEntries(Object.keys(PALETTES).map(function (k, i) { return [k, i]; }));
  // 各級開獎強度：壓暗、速度線、爆擊大小（相對於目標半徑）、次爆數、光柱數、震動像素。
  const TIERS = [
    { dim: 0, lines: 0, boom: .55, chain: 0, beams: 0, shake: 0, sparks: 6 },
    { dim: .3, lines: .4, boom: 1, chain: 0, beams: 0, shake: 4, sparks: 14 },
    { dim: .46, lines: .6, boom: 1.3, chain: 4, beams: 1, shake: 7, sparks: 22 },
    { dim: .6, lines: .85, boom: 1.6, chain: 8, beams: 3, shake: 11, sparks: 30 },
    { dim: .74, lines: 1.1, boom: 1.85, chain: 14, beams: 7, shake: 16, sparks: 40 }
  ];
  const VERT = `#version 300 es
  layout(location=0) in vec2 corner;
  layout(location=1) in vec4 iPos;  // 中心、旋轉、模式（1 為沿軸線）
  layout(location=2) in vec4 iForm; // 半寬高；軸線模式時 zw 為軸向
  layout(location=3) in vec4 iLook; // 造型、進度、亂數、色盤
  layout(location=4) in vec4 iMisc;
  uniform vec2 view; uniform vec3 pal[PAL_SIZE];
  out vec2 q; flat out vec4 look, misc; flat out vec3 c0, c1, c2, c3;
  void main() {
    q = corner; look = iLook; misc = iMisc;
    int k = int(iLook.w + .5) * 4; c0 = pal[k]; c1 = pal[k+1]; c2 = pal[k+2]; c3 = pal[k+3];
    vec2 at;
    if (iPos.w > .5) { vec2 n = normalize(vec2(-iForm.w, iForm.z) + 1e-6); at = iPos.xy + iForm.zw*(q.y*.5+.5) - n*q.x*iForm.x; }
    else { float c = cos(iPos.z), s = sin(iPos.z); vec2 v = vec2(q.x*iForm.x, -q.y*iForm.y); at = iPos.xy + vec2(c*v.x - s*v.y, s*v.x + c*v.y); }
    gl_Position = vec4(at.x/view.x*2. - 1., 1. - at.y/view.y*2., 0., 1.);
  }`.replace('PAL_SIZE', Object.keys(PALETTES).length * 4);
  const FRAG = `#version 300 es
  precision highp float;
  out vec4 light;
  uniform sampler2D tex, hits;
  in vec2 q;
  flat in vec4 look, misc;
  flat in vec3 c0, c1, c2, c3;
  #define PI 3.14159265
  float hash(float n) { return fract(sin(n*127.1)*43758.5453); }
  float ease(float t) { t = clamp(t, 0., 1.); return 1. - (1.-t)*(1.-t)*(1.-t); }
  // h：0 為輪廓邊緣，1 為最熱的中心。輸出為要加進畫面的光量。
  vec3 glowRamp(float h, float rim, float glow) {
    float w = clamp(fwidth(h), .004, .12);
    vec3 c = c1 * .62 * smoothstep(-w, rim+w, h);
    c += c2 * .5 * smoothstep(rim-w, rim+.16+w, h);
    c += c3 * .42 * smoothstep(rim+.26-w, rim+.42+w, h);
    c += (c3*.45 + .5) * .5 * smoothstep(rim+.5-w, rim+.72+w, h);
    return c + c1 * glow * exp(min(0., h) * 5.) * step(h, 0.) ;
  }
  vec4 toon(float h, float rim, float glow) { return vec4(glowRamp(h, rim, glow), 0.); }
  // 細線：d 為距離、w 為半寬；不足一個像素時改以亮度淡出，避免斷線與閃爍。
  float hair(float d, float w, float px) { float k = max(w, px*.7); return (1.-smoothstep(k*.3, k, abs(d))) * min(1., .45 + w/k*.55); }
  // 流線：沿 along 拉長的細絲，across 每單位約 n 條。
  float strands(vec2 st, float n) { float a_ = texture(tex, vec2(st.x, st.y*n*.055)).g, b_ = texture(tex, vec2(st.x*1.7+.37, st.y*n*.11)).r; return smoothstep(.52, .8, a_*.62+b_*.42); }
  float zig(float u, float n, float s) {
    float k = u*n, i = floor(k), f = k-i;
    return mix(hash(i+s)-.5, hash(i+1.+s)-.5, f);
  }
  void main() {
    int type = int(look.x+.5);
    float p = look.y, sd = look.z, r = length(q), a = atan(q.x, q.y);
    vec4 o = vec4(0.);
    float edge = 1. - smoothstep(.9, 1., max(abs(q.x), abs(q.y)));
    if (type == 0) { // 火團：尖端朝上，中心先燒空
      vec2 d = q; d.x *= 1. + .55*max(0., d.y); d.y = d.y*.86 + .1;
      float n = texture(tex, q*.34 + vec2(sd, sd*1.7 - p*.75)).r, m = texture(tex, q*.62 + vec2(sd*2.3, -p*1.3)).g;
      float h = .98 - length(d)*1.12 - (n*.62 + m*.2) * mix(.5, 1.5, p);
      h -= smoothstep(.45, 1., p) * (.55 + .7*(1.-length(d - vec2(0., -.25))));
      float px = fwidth(h), body = smoothstep(0., .3, h), lick = strands(vec2(q.y*.3 - p*.9 + sd, q.x*1.3 + (n-.5)*1.6 + sd*3.), 5.);
      o = vec4((c1*.42*body + c2*.3*body*(.25+lick) + c3*.5*body*lick*smoothstep(.12, .4, h) + (c2+c3)*.36*hair(h-.03, .035, px) + (c3+.3)*.45*smoothstep(.42, .75, h)*lick + c1*.22*exp(min(0., h)*6.)*step(h, 0.))*(1.-p*.35), 0.);
    } else if (type == 2) { // 爆芒：長短不一的尖刺，淡出時中央鏤空
      float n = misc.x, k = (a/(2.*PI)+.5)*n + sd*7., i = floor(k), f = abs(fract(k)-.5)*2.;
      float id = mod(i, n), len = mix(.35, .98, hash(id+sd*31.))*ease(p*5.), px = fwidth(r), side = f*PI/n*r;
      float w = (.006 + .022*pow(hash(id*3.+sd), 2.))*pow(max(0., 1.-r/max(.02, len)), .7), gap = smoothstep(.3, 1., p)*len;
      float l = r < len ? hair(side, w, px)*smoothstep(gap*.6, gap+.02, r) : 0., core = exp(-r*r*70.)*(1.-smoothstep(.15, .7, p)), g = exp(-r*5.5)*(1.-p);
      o = vec4((c2*.5+c3*.55+.12)*l*(1.-p*.6) + (c3*.6+.55)*core + c1*.55*g + c2*.18*g, 0.);
    } else if (type == 3) { // 碎片
      float u = q.y*.5+.5, w = .3*smoothstep(0., .8, u)*(1.-smoothstep(.86, 1., u)), px = fwidth(q.x);
      o = vec4(((c2*.45+c3*.55+.2)*hair(q.x, w, px) + c1*.5*exp(-abs(q.x)*4.)*u)*(1.-p*p)*smoothstep(0., .25, u), 0.);
    } else if (type == 5) { // 電弧：髮絲粗細的主弧、兩條游絲、五根帶折角的分岔
      float u = q.y*.5+.5, fr = floor(misc.w), S = fr*13.+sd*50., N = misc.x, pin = min(1., min(u, 1.-u)*6.);
      float px = fwidth(q.x), W = max(misc.y*.2, px*.75), fade = 1.-smoothstep(.45, 1., p);
      float path = zig(u, N, S)*.78 + zig(u, N*2.6, S+31.)*.3 + zig(u, N*7., S+67.)*.12, X = path*pin;
      float d = abs(q.x-X), core = 1.-smoothstep(W*.35, W, d), thin = 0., halo = exp(-d/(misc.y*.62));
      for (int i = 0; i < 2; i++) {
        float k = float(i), sg = k*2.-1., y = X + sg*(.1+.16*abs(zig(u, 3., S+k*9.)))*pin + zig(u, N*3.2, S+k*17.+5.)*.3*pin;
        float gate = smoothstep(.35, .6, texture(tex, vec2(u*1.3+k*.4+sd, fr*.17)).r + .12), e = abs(q.x-y), w = max(W*.42, px*.6);
        thin = max(thin, (1.-smoothstep(w*.3, w, e))*gate*.75); halo += .3*gate*exp(-e/(misc.y*.3));
      }
      for (int i = 0; i < 5; i++) {
        float k = float(i), b = .08 + .17*k + .1*hash(fr+k*3.+sd), L = .16+.16*hash(fr*2.+k+sd), t = (u-b)/L, sg = mod(k, 2.)*2.-1.;
        if (t > 0. && t < 1.) {
          float bp = min(1., min(b, 1.-b)*6.), root = (zig(b, N, S)*.78 + zig(b, N*2.6, S+31.)*.3)*bp;
          float x = root + sg*t*(.35+.4*hash(k+fr)) + zig(t, 5., S+k*7.)*.2 + zig(t, 13., S+k*11.)*.07, w = max(W*.6*(1.-t), px*.55), e = abs(q.x-x);
          thin = max(thin, (1.-smoothstep(w*.3, w, e))*(1.-t*.55)); halo += .3*(1.-t)*exp(-e/(misc.y*.3));
        }
      }
      o = vec4((c1*.62*min(1.3, halo) + (c2*.55+c3*.4)*max(core, thin) + vec3(.8, .88, 1.)*.75*core)*fade, 0.);
      o *= (1.-smoothstep(.8, .98, abs(q.x)))*(misc.z > .5 ? smoothstep(0., .22, u) : 1.); // 從天而降時源頭淡入
    } else if (type == 6) { // 地面衝擊波：毛筆邊
      float R = mix(.2, .9, ease(p*1.15)), n = texture(tex, vec2(a/PI*1.5 + sd, r*.5 - p*.6)).r, m = texture(tex, vec2(a/PI*4. + sd, .3)).g;
      if (misc.y > .5) { // 電環：細折線繞圈
        float t = a/(2.*PI)+.5, f = floor(p*10.), px = fwidth(r), W = max(.0055, px*.8), seam = min(1., min(t, 1.-t)*18.), l = 0., g = 0.;
        for (int i = 0; i < 3; i++) { float k = float(i), e = abs(r - R - (zig(t, 26.+k*9., f*7.+k*13.+sd*40.)*.13 + zig(t, 71., f*3.+k*5.+sd*9.)*.05)*seam), on = k < .5 ? 1. : smoothstep(.4, .6, texture(tex, vec2(t*2.+k*.3, f*.13+sd)).r+.08); l = max(l, (1.-smoothstep(W*.3, W*(k < .5 ? 1. : .7), e))*on*(1.-k*.25)); g += on*exp(-e*(k < .5 ? 22. : 40.))*.6; }
        light = vec4((c1*.55*g + (c2*.55+c3*.4+vec3(.45))*l)*(1.-p*p)*edge, 0.); return;
      }
      // 前緣一條細線，後方拖三到五道被氣流扯開的游絲
      float T = misc.x*(1.7-ease(p)*.9), px = fwidth(r), d = R - r + (n-.5)*.05, back = clamp(d/T, 0., 1.), in_ = step(0., d)*(1.-back);
      float line = hair(d, .009, px)*(.55+.6*m), second = hair(d - T*.22 - (m-.5)*.05, .005, px)*smoothstep(.35, .6, n);
      float st = strands(vec2(a/PI*.9 + sd - p*.15, d/T*1.6 + n*.7), 6.)*in_;
      float keep = 1.-smoothstep(.3, 1., p*(.7+n*.6));
      float gust = smoothstep(.42, .72, n*.6+m*.45);
      o = vec4((c1*.09*in_*in_*gust + (c2*.7+c3*.2)*st*in_*(.12+gust) + (c2*.5+c3*.6+.08)*line*(.35+.65*gust) + c3*.6*second + c1*.28*exp(-abs(d)*20.)*(.4+.6*gust))*keep, 0.);
    } else if (type == 8) { // 斬擊：外緣最亮，內側沿刀路撕裂
      float arc = misc.x, sg = misc.y, t = (a*sg + arc*.5)/arc;
      float head = ease(p*2.6)*1.04, tail = smoothstep(.3, 1., p)*1.02;
      if (t > -.02 && t < 1.02 && r > .12) {
        float s = clamp((t-tail)/max(.02, head-tail), 0., 1.);
        float taper = pow(s, .85)*smoothstep(0., .09, 1.-s)*step(tail, t)*step(t, head);
        float out_ = .93 - .05*(1.-s), T = (.2+.42*misc.z)*taper + .001;
        float d = out_ - r, v = d/T, px = fwidth(r);
        float st = strands(vec2(t*.32*arc - p*.4 + sd, v*1.5 + sd*4.), 6.5), tear = texture(tex, vec2(t*.5*arc + sd, .3+v*.2)).r;
        float in_ = step(0., d)*max(0., 1.-v*(.75+tear*.6))*smoothstep(0., .02, taper);
        float line = hair(d, .011*taper+.002, px), second = hair(d - T*.16 - (tear-.5)*.04, .005, px)*smoothstep(.3, .55, tear), live = 1.-p*p;
        o = vec4((c1*.42*in_*in_ + (c2*.65+c3*.22)*st*in_ + (c3*.75+.15)*line*smoothstep(0., .15, taper) + c3*.7*second*in_ + c1*.4*exp(-abs(d)*24.)*smoothstep(0., .2, taper))*live, 0.);
      }
    } else if (type == 9) { // 突刺：槍形光錐
      float u = q.y*.5+.5, n = texture(tex, vec2(q.x*.5+sd, u*.7 - p*1.6)).r;
      float hd = ease(p*3.2), tl = smoothstep(.28, 1., p);
      float s = (u-tl)/max(.02, hd-tl);
      float W = s > 0. && s < 1. ? .8*pow(s, .8)*pow(max(0., 1.-s), .5)*1.55 : 0., px = fwidth(q.x);
      if (W > .01) {
        float v = q.x/W, st = strands(vec2(u*.45 - p*1.1 + sd, v*1.2 + (n-.5)*.7 + sd*5.), 6.), in_ = max(0., 1.-abs(v)-n*.2);
        o = vec4((c1*.42*in_ + (c2*.6+c3*.25)*st*in_ + (c3*.7+.45)*hair(q.x + zig(u, 11., floor(p*14.)+sd*40.)*.07, .045*W+.006, px) + c3*.5*hair(abs(v)-.62-n*.25, .05, fwidth(v))*s)*(1.-p*p), 0.);
      }
    } else if (type == 14) { // 光束：平直光柱，芯細邊柔，內有上行流線
      // misc.x 為頂端消散段佔全長的比例：中央最高、兩側漸低，再被上行氣流扯成細絲。
      float u = q.y*.5+.5, grow = ease(p*5.), tip = misc.x > 0. ? misc.x : .16, e = 1.-u/max(.02, grow);
      float wisp = texture(tex, vec2(q.x*1.5+sd*3., u*.16 - p*.55)).r, fine = texture(tex, vec2(q.x*3.1+sd, u*.3 - p*.8)).g;
      float top = clamp((e/tip - abs(q.x)*.7 - (wisp*.7+fine*.35)*.55)/.75, 0., 1.), ends = top*top*(3.-2.*top);
      float thin = (1.-smoothstep(.3, 1., p)*.85)*mix(.3, 1., pow(clamp(e/tip, 0., 1.), .7)), fray = smoothstep(.38, .7, wisp*.55+fine*.5)*(1.-top)*smoothstep(0., .3, e/tip)*pow(max(0., 1.-abs(q.x)*1.5), 2.)*smoothstep(.15, .5, u), foot = smoothstep(0., .1, u - q.x*q.x*.25);
      float x = abs(q.x)/thin, st = texture(tex, vec2(q.x*.8+sd, u*.22 - p*.9)).g, W = .3;
      float l = (1.-smoothstep(W*.12, W*.34, x)), b = 1.-smoothstep(W*.5, W*1.5, x), g = exp(-x*5.)*(1.-smoothstep(.55, 1., abs(q.x)));
      o = vec4(((c1*.55*g + c2*.4*b*(.4+st) + (c3*.5+.4)*l + c3*.45*smoothstep(.62, .8, st)*g)*ends*foot + (c1*.4+c2*.45)*fray)*(1.-p*p), 0.);
    }
    if (type == 16) { // 爆擊貼圖：misc.x 為列，影格之間交疊播放
      float t = min(p*6., 5.999), i = floor(t); vec2 uv = clamp(q*.5+.5, .006, .994);
      vec2 at = vec2(uv.x, 4. - misc.x + uv.y), s = vec2(1./6., .2);
      vec3 a_ = texture(hits, (at + vec2(i, 0.))*s).rgb, b_ = texture(hits, (at + vec2(min(i+1., 5.), 0.))*s).rgb;
      vec3 e_ = mix(a_, b_, smoothstep(.35, 1., t-i));
      // misc.z 為 1 時依亮度換成色盤顏色，保留白芯與原本的火花細節。
      float l_ = clamp(max(e_.r, e_.g*.9 + e_.b*.3), 0., 1.);
      if (misc.z > .5) e_ = c1*1.1*smoothstep(0., .5, l_)*l_ + c2*.75*l_*l_ + (c3*.5+.12)*smoothstep(.82, 1., l_);
      o = vec4(e_ * misc.y * (1.-smoothstep(.82, 1., p)), 0.);
    }
    o *= edge;
    if (max(o.r, max(o.g, o.b)) < .008) discard;
    light = vec4(o.rgb, 0.);
  }`;
  const LINES_VERT = `#version 300 es
  layout(location=0) in vec2 corner; uniform vec2 view, at; out vec2 d, e;
  void main() { e = corner; vec2 p = vec2(corner.x*.5+.5, .5-corner.y*.5)*view; d = (p - at)/max(min(view.x, view.y)*.62, max(view.x, view.y)*.42); gl_Position = vec4(corner, 0., 1.); }`;
  // 速度線：針形細線匯聚到 at，每秒換 14 次；flash 只亮畫面邊緣，不蓋住獎品。
  const LINES_FRAG = `#version 300 es
  precision highp float; in vec2 d, e; out vec4 light; uniform float k, beat, inner, flash; uniform vec3 tint;
  float h(float n) { return fract(sin(n*91.7 + beat*13.1)*43758.5453); }
  float fan(float a, float n, float r, float w) { float u = a*n, i = floor(u), f = abs(fract(u)-.5), s = h(i+n), from = inner + s*.55, px = w*(.35+.65*h(i+7.));
    float grow = smoothstep(from, from+.9, r); return step(.42, h(i+3.))*(1.-smoothstep(px*grow*.5, px*grow+.02, f))*smoothstep(from, from+.25, r); }
  void main() { float r = length(d), a = atan(d.y, d.x)/6.2831853 + .5, l = fan(a, 90., r, .16)*.8 + fan(a, 170., r, .12)*.5;
    float rim = pow(clamp(max(abs(e.x), abs(e.y)), 0., 1.), 3.);
    light = vec4((tint*.75 + .2)*l*k + tint*flash*(rim*.5 + .06), 0.); }`;

  let on = new URLSearchParams(location.search).get('fx') !== 'old';
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let gl, canvas, shade, sprite, lines, buffer, data, noiseTex, hitTex;
  let items = [], fields = [], dims = [], focus = null, flash = 0, flashAt = -9, clock = 0, raf = 0, before = 0, seed = 7, width = 0, height = 0;
  const base = theme.pal || 'gold', accent = theme.alt || 'fire';

  function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
  function span(a, b) { return a + (b - a) * rnd(); }
  function rgb(hex) { const n = parseInt(hex.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; }

  function program(vs, fs) {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(function (s) {
      const sh = gl.createShader(s[0]); gl.shaderSource(sh, s[1]); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
      gl.attachShader(p, sh);
    });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const names = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const u = gl.getActiveUniform(p, i).name; names[u.replace('[0]', '')] = gl.getUniformLocation(p, u); }
    return { p: p, u: names };
  }
  /** 128² 可拼接雜訊：R 雲狀、G 脊線、B 細碎。 */
  function noise() {
    const n = 128, px = new Uint8Array(n * n * 4);
    const L = [[4, 11], [8, 23], [16, 37], [32, 51]].map(function (o) { const a = new Float32Array(o[0] * o[0]); let s = o[1]; for (let i = 0; i < a.length; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; a[i] = s / 0x7fffffff; } return [o[0], a]; });
    function sample(p, a, x, y) {
      const fx = x * p, fy = y * p, ix = Math.floor(fx), iy = Math.floor(fy), u = fx - ix, v = fy - iy, s = function (t) { return t * t * (3 - 2 * t); }, g = function (i, j) { return a[(j % p) * p + i % p]; };
      return (g(ix, iy) * (1 - s(u)) + g(ix + 1, iy) * s(u)) * (1 - s(v)) + (g(ix, iy + 1) * (1 - s(u)) + g(ix + 1, iy + 1) * s(u)) * s(v);
    }
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const o = L.map(function (l) { return sample(l[0], l[1], i / n, j / n); }), k = 4 * (j * n + i);
      px[k] = 255 * Math.min(1, Math.max(0, (o[0] * .5 + o[1] * .3 + o[2] * .2 - .22) * 1.75)); px[k + 1] = 255 * (1 - Math.abs(o[1] * .65 + o[2] * .35 - .5) * 2); px[k + 2] = 255 * (o[2] * .5 + o[3] * .5); px[k + 3] = 255;
    }
    return px;
  }
  function texture(repeat) {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, repeat ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    return t;
  }
  function setup() {
    if (gl) return true;
    if (!on) return false;
    try {
      canvas = document.createElement('canvas');
      gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
      if (!gl) throw new Error('WebGL2 unavailable');
      sprite = program(VERT, FRAG); lines = program(LINES_VERT, LINES_FRAG);
      data = new Float32Array(CAP * 16);
      const quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
      for (let i = 1; i < 5; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 64, (i - 1) * 16); gl.vertexAttribDivisor(i, 1); }
      noiseTex = texture(true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 128, 128, 0, gl.RGBA, gl.UNSIGNED_BYTE, noise()); gl.generateMipmap(gl.TEXTURE_2D);
      hitTex = texture(false);
      const img = new Image();
      img.onload = function () { if (!gl) return; gl.bindTexture(gl.TEXTURE_2D, hitTex); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); };
      img.src = new URL('../assets/effects/shared_VFX001_glow-hits-6x5.webp', here).href;
      gl.useProgram(sprite.p); gl.uniform1i(sprite.u.tex, 0); gl.uniform1i(sprite.u.hits, 1);
      gl.uniform3fv(sprite.u.pal, Object.values(PALETTES).flat().flatMap(rgb));
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.clearColor(0, 0, 0, 1);
    } catch (e) { on = false; gl = null; return false; }
    canvas.addEventListener('webglcontextlost', function () { on = false; clear(); canvas.remove(); shade.remove(); gl = null; });
    const css = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;display:none;';
    shade = document.createElement('div'); shade.className = 'ev-glow-shade'; shade.setAttribute('aria-hidden', 'true'); shade.style.cssText = css + 'z-index:59;';
    canvas.className = 'ev-glow'; canvas.setAttribute('aria-hidden', 'true'); canvas.style.cssText = css + 'z-index:60;mix-blend-mode:screen;mix-blend-mode:plus-lighter;';
    document.body.append(shade, canvas);
    return true;
  }
  function ready() { return on && !still.matches && !document.hidden && setup(); }

  function add(type, pal, o) {
    if (items.length >= CAP) { const i = items.findIndex(function (e) { return e.type === SHARD; }); if (i < 0 || type === SHARD) return; items.splice(i, 1); }
    items.push(Object.assign({ type: type, pal: PAL[pal] || 0, x: 0, y: 0, vx: 0, vy: 0, g: 0, drag: 0, w: 10, h: o.w || 10, rot: 0, spin: 0, from: 1, to: 1, life: .4, sd: rnd(), misc: [0, 0, 0, 0], axis: null, along: false, on: null }, o, { age: -(o.at || 0) }));
    wake();
  }
  function wake() { if (!raf) { before = 0; size(); canvas.style.display = shade.style.display = 'block'; raf = requestAnimationFrame(frame); } }
  function size() {
    width = innerWidth; height = innerHeight;
    const k = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1500000 / (width * height))), w = Math.round(width * k), h = Math.round(height * k);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  }
  function clear() { items = []; fields = []; dims = []; focus = null; flash = 0; if (raf) { cancelAnimationFrame(raf); raf = 0; } if (canvas) canvas.style.display = shade.style.display = 'none'; }

  function frame(now) {
    const dt = before ? Math.min(.05, (now - before) / 1000) : 1 / 60; before = now; clock += dt;
    if (width !== innerWidth || height !== innerHeight) size();
    let dark = 0, spot = null;
    dims = dims.filter(function (d) {
      d.age += dt; const t = Math.max(0, d.age - d.hold) / d.fade, v = d.level * Math.min(1, d.age / d.rise) * (1 - Math.min(1, t) ** 2);
      if (v >= dark) { dark = v; spot = d; } return t < 1;
    });
    shade.style.opacity = dark.toFixed(3);
    if (spot) shade.style.background = 'radial-gradient(circle at ' + Math.round(spot.p.x) + 'px ' + Math.round(spot.p.y) + 'px, rgb(6 4 18 / .8) 0, rgb(6 4 18 / .8) ' + Math.round(spot.p.r) + 'px, rgb(4 3 12) ' + Math.round(spot.p.r * 2.6 + 160) + 'px)';
    fields = fields.filter(function (f) { if (f.gone || (f.age += dt) >= f.life) return false; for (f.next -= dt; f.next <= 0; f.next += f.every) f.emit(f.age / f.life); return true; });
    items = items.filter(function (e) { return (e.age += dt) < e.life && !(e.on && e.on.gone); });
    let n = 0;
    items.forEach(function (e) {
      if (e.age < 0) return;
      const p = e.age / e.life, k = Math.exp(-e.drag * dt), s = e.from + (e.to - e.from) * (1 - (1 - Math.min(1, p * 1.6)) ** 3);
      e.vx *= k; e.vy = e.vy * k + e.g * dt; e.x += e.vx * dt; e.y += e.vy * dt; e.rot += e.spin * dt;
      let ax = e.axis, x = e.x, y = e.y, w = e.w * s;
      if (e.along) { const v = Math.hypot(e.vx, e.vy) || 1, l = e.h * (1 - p * .5); ax = [e.vx / v * l, e.vy / v * l]; x -= ax[0] / 2; y -= ax[1] / 2; w *= 1 - p * .6; }
      data.set([x, y, e.rot, ax ? 1 : 0, w, e.h * s, ax ? ax[0] : 0, ax ? ax[1] : 0, e.type, p, e.sd, e.pal, e.misc[0], e.misc[1], e.misc[2], e.type === BOLT ? Math.floor(e.age * 20) : e.misc[3]], n * 16); n++;
    });
    gl.viewport(0, 0, canvas.width, canvas.height); gl.clear(gl.COLOR_BUFFER_BIT);
    if (n) {
      gl.useProgram(sprite.p); gl.uniform2f(sprite.u.view, width, height);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, hitTex); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, noiseTex);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferSubData(gl.ARRAY_BUFFER, 0, data, 0, n * 16); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
    }
    flash *= Math.exp(-dt * 11); if (flash < .02) flash = 0;
    let k = 0;
    if (focus) { focus.age += dt; const out = 1 - Math.max(0, focus.age - focus.hold) / focus.fade; k = (focus.from + (focus.level - focus.from) * Math.min(1, focus.age / focus.rise)) * Math.max(0, out); if (out <= 0) focus = null; }
    if (k > .01 || flash) {
      const f = focus || { p: { x: width / 2, y: height / 2 }, tint: [1, .6, .2], inner: .5 };
      gl.useProgram(lines.p); gl.uniform2f(lines.u.view, width, height); gl.uniform2f(lines.u.at, f.p.x, f.p.y); gl.uniform1f(lines.u.k, k); gl.uniform1f(lines.u.beat, Math.floor(clock * 14)); gl.uniform1f(lines.u.inner, f.inner); gl.uniform1f(lines.u.flash, flash); gl.uniform3fv(lines.u.tint, f.tint);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, 1);
    }
    if (items.length || fields.length || dims.length || focus || flash) raf = requestAnimationFrame(frame); else { raf = 0; clear(); }
  }

  /** 元素或座標 → 畫面中心與半徑。半徑設上限，桌機大畫面才不會整頁都是光。 */
  function place(at) {
    if (at && at.getBoundingClientRect) { const b = at.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2, r: Math.min(240, Math.max(36, Math.min(b.width, b.height) / 2)) }; }
    return { x: at.x, y: at.y, r: at.r || 90 };
  }
  function tones(o) { return { a: o && PAL[o.pal] !== undefined ? o.pal : base, b: o && PAL[o.alt] !== undefined ? o.alt : accent }; }
  function sparks(pal, p, n, speed, o) {
    o = o || {};
    for (let i = 0; i < n; i++) { const a = i / n * TAU + span(-.3, .3), v = speed * span(.45, 1.15); add(SHARD, pal, { x: p.x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - speed * .15, g: o.g === undefined ? speed * 1.1 : o.g, drag: 2, w: span(1.6, 3.4) * (o.scale || 1), h: span(26, 60) * (o.scale || 1), along: true, life: span(.4, .85), at: o.at }); }
  }
  // recolor 為真時把橘紅爆擊換成色盤顏色。
  function blast(pal, x, y, r, row, at, recolor, gain) { add(HIT, pal, { x: x, y: y, w: r, from: .7, to: 1.15, rot: span(0, TAU), life: .5, at: at, misc: [row, gain || .85, recolor ? 1 : 0, 0] }); }
  function ring(pal, x, y, r, life, at, thick) { add(RING, pal, { x: x, y: y, w: r / .9, life: life, at: at, misc: [thick || .14, pal === 'volt' ? 1 : 0, 0, 0] }); }
  function star(pal, x, y, r, n, at, life) { add(STAR, pal, { x: x, y: y, w: r, from: .5, to: 1.1, rot: span(0, TAU), life: life || .32, at: at, misc: [n, 0, 0, 0] }); }
  function dim(p, level, hold, fade, rise) { if (level) dims.push({ p: p, level: level, hold: hold, fade: fade, rise: rise || .06, age: 0 }); }
  function speed(p, level, hold, o) { if (level) focus = Object.assign({ p: p, level: level, from: level, hold: hold, fade: .35, rise: .05, inner: .5, tint: rgb(PALETTES[o.pal][2]), age: 0 }, o); }
  function lash() { if (clock - flashAt > .4) { flash = 1; flashAt = clock; } } // 每秒最多兩次半
  /** 震動疊加在既有 transform 上，不會蓋掉活動自己的位移。 */
  function shake(target, px, ms) {
    if (!px || !target || !target.animate) return;
    const steps = Math.max(5, Math.round(ms / 45)), keys = [];
    for (let i = 0; i <= steps; i++) { const k = px * (1 - i / steps) ** 1.6; keys.push({ transform: 'translate(' + (i % 2 ? 1 : -1) * k + 'px,' + (i % 3 - 1) * k * .8 + 'px) scale(' + (1 + k * .0022) + ')' }); }
    try { target.animate(keys, { duration: ms, composite: 'add' }); } catch (e) { /* 震動為選配 */ }
  }

  // 進場後趁空檔先編譯著色器，第一次開獎才不會卡。
  addEventListener('load', function () { const warm = function () { if (on && !still.matches) setup(); }; if (window.requestIdleCallback) requestIdleCallback(warm, { timeout: 4000 }); else setTimeout(warm, 1500); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) clear(); });

  return {
    clear: clear,
    /** 按下或選定：一圈細光與幾點火花。 */
    press: function (at, o) {
      if (!ready()) return; const p = place(at), c = tones(o), r = Math.min(p.r, 110);
      ring(c.a, p.x, p.y, r * 1.15, .4); star(c.a, p.x, p.y, r * .55, 9, 0, .22); sparks(c.a, p, 8, r * 3, { scale: .7 });
    },
    /** 小閃光：逐格點亮時用。 */
    tick: function (at, o) { if (!ready()) return; const p = place(at), c = tones(o); star(c.a, p.x, p.y, p.r * 1.25, 7, 0, .2); ring(c.b, p.x, p.y, p.r * 1.2, .26); },
    /** 期待：光往中心收、繞著目標轉，越接近開獎越快越亮。回傳的 stop() 立即收掉。 */
    charge: function (at, sec, o) {
      const none = { stop: function () {} };
      if (!ready() || sec < .25) return none;
      const p = place(at), c = tones(o), group = { gone: false }, power = o && o.power || 1; let i = 0;
      dim(p, .5 * power, Math.max(0, sec - .1), .25, sec * .8); const d = dims[dims.length - 1];
      speed(p, .75 * power, Math.max(0, sec - .1), { pal: c.a, from: .08, rise: sec, inner: .62, fade: .2 }); const f = focus;
      ring(c.a, p.x, p.y, p.r * 1.2, .5);
      const field = { age: 0, next: 0, life: sec, every: .05, gone: false, emit: function (k) {
        const a = i++ * GOLDEN, out = p.r * span(1.5, 2.3), v = p.r * (2.2 + k * 3.4), cs = Math.cos(a), sn = Math.sin(a), hot = k * k;
        field.every = .075 - hot * .04;
        add(SHARD, i % 4 ? c.a : c.b, { on: group, x: p.x + cs * out, y: p.y + sn * out, vx: -cs * v - sn * v * .35, vy: -sn * v + cs * v * .35, w: 1.6 + k * 1.6, h: 30 + k * 60, along: true, life: Math.min(.6, out * .62 / v) });
        if (i % 4 === 0) add(SLASH, i % 8 ? c.a : c.b, { on: group, x: p.x, y: p.y, w: p.r * span(1.02, 1.3), rot: a, spin: 3 + k * 7, life: .55, misc: [2.4 + k * 1.6, 1, .07 + hot * .2, 0] });
        if (k > .55 && i % 6 === 0) { const b = a + span(-.4, .4); add(BOLT, c.b, { on: group, x: p.x + Math.cos(b) * p.r * 1.25, y: p.y + Math.sin(b) * p.r * 1.25, axis: [-Math.cos(b + .5) * p.r * .8, -Math.sin(b + .5) * p.r * .8], w: 16, life: .2, misc: [7, .13, 0, 0] }); }
      } };
      fields.push(field); wake();
      return { stop: function () { if (field.gone) return; field.gone = group.gone = true; if (focus === f) focus = null; d.hold = Math.min(d.hold, d.age); d.fade = .2; } };
    },
    /** 開獎爆發：tier 0 沒中，1 一般，2 稀有，3 史詩，4 頭獎。 */
    hit: function (at, tier, o) {
      if (!ready()) return; tier = Math.max(0, Math.min(4, tier | 0));
      const T = TIERS[tier], p = place(at), c = tones(o), r = p.r = Math.min(p.r, 100), R = r * T.boom;
      if (!tier) { ring('frost', p.x, p.y, r, .5, 0, .08); sparks('frost', p, T.sparks, r * 1.6, { scale: .6 }); return; }
      dim(p, T.dim, .1 + tier * .12, .35 + tier * .12); speed(p, T.lines, .1 + tier * .13, { pal: c.a, inner: .66 - tier * .07, fade: .3 + tier * .08 });
      blast('fire', p.x, p.y, R, tier % 3, 0, false, .74 - tier * .06); star(c.a, p.x, p.y, r * (.7 + tier * .12), 11 + tier * 2, 0, .3 + tier * .05);
      ring(c.a, p.x, p.y, r * (1.2 + tier * .35), .5 + tier * .08); if (tier > 1) ring(c.b, p.x, p.y, r * (.9 + tier * .5), .7, .09, .07);
      if (tier > 1) blast(c.a, p.x, p.y, R * 1.25, 4, .07, true, .4 - tier * .04);
      sparks(c.a, p, T.sparks, r * (3 + tier)); sparks(c.b, p, T.sparks >> 1, r * (2 + tier), { at: .06 });
      for (let i = 0; i < tier * 5; i++) { const a = i * GOLDEN, l = r * span(1.2, 1.8 + tier * .4); add(LANCE, i % 3 ? c.a : c.b, { x: p.x + Math.cos(a) * r * .35, y: p.y + Math.sin(a) * r * .35, axis: [Math.cos(a) * l, Math.sin(a) * l], w: 3 + tier * 1.4, life: span(.35, .55) }); }
      // 次爆由內往外依序炸開。
      for (let i = 0; i < T.chain; i++) { const a = i * GOLDEN + .4, d = r * (.8 + 1.3 * Math.sqrt((i + 1) / T.chain)), x = p.x + Math.cos(a) * d, y = p.y + Math.sin(a) * d, t = .1 + d / r * .11; blast(i % 3 ? c.a : c.b, x, y, r * span(.34, .55), i % 5, t, true, .6); ring(i % 2 ? c.a : c.b, x, y, r * .5, .4, t, .08); }
      for (let i = 0; i < T.beams; i++) { const k = i - (T.beams - 1) / 2, x = p.x + k * r * .42, l = p.y + height * .15; add(BEAM, i % 2 ? c.b : c.a, { x: x, y: p.y + r * .7, axis: [k * r * .12, -l], w: (tier * 9 + 8) * (1 - Math.abs(k) * .16), life: .6 + tier * .1, at: .05 + Math.abs(k) * .05, misc: [.35, 0, 0, 0] }); }
      if (tier > 2) for (let i = 0; i < tier * 2; i++) { const a = i / (tier * 2) * TAU + .3, l = r * span(1.5, 2.3); add(BOLT, c.b, { x: p.x, y: p.y, axis: [Math.cos(a) * l, Math.sin(a) * l], w: 22, life: .34, at: .04 * (i % 3), misc: [8, .13, 0, 0] }); }
      if (tier > 2) fields.push({ age: 0, next: .3, life: tier === 4 ? 2.2 : 1, every: .09, emit: function () { add(SHARD, rnd() < .4 ? c.b : c.a, { x: p.x + span(-1, 1) * width * .5, y: p.y + span(.2, 1) * r * 1.6, vy: -span(90, 220), w: 1.8, h: span(18, 44), along: true, life: span(.6, 1) }); } });
      if (tier > 1) lash();
      shake(document.getElementById('stage'), T.shake, 220 + tier * 90);
    }
  };
})();
