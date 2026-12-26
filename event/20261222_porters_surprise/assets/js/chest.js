/*
 * 庭園寶箱（正式外觀；網址 ?ui=old 看回舊版）：算圖好的開蓋格圖，加上光芒與噴出的寶石、掌印金幣。
 * 背景載入，不擋進站；圖還沒到或載不到，就照舊演原本的寶箱。
 * PorterChest(T, orb, renderer) → { ready, start(still), frame(t, left, cam) }；t 是現身後的秒數、left 是剩餘秒數。
 */
(function () {
  'use strict';

  if (/[?&]ui=old(&|$)/.test(location.search)) return;
  var table = JSON.parse(document.getElementById('uiTable').textContent).chest;
  var SIZE = 2.45, LIFT = .70, OPEN = .74, CELLS = 5;
  var clamp = function (x) { return Math.min(1, Math.max(0, x)); };
  var back = function (x) { x = clamp(x) - 1; return 1 + 2.6 * x * x * x + 1.6 * x * x; };

  window.PorterChest = function (T, orb, renderer) {
    var root = new T.Group(), loader = new T.TextureLoader(), api = { ready: false, root: root };
    root.visible = false;
    root.position.y = LIFT;
    orb.add(root);

    // 場景是線性色，格圖先還原再疊；
    var LIN = 'vec4 lin(vec4 c){float a=max(c.a,.001);return vec4(pow(c.rgb/a,vec3(2.2))*c.a,c.a);}';
    // 顏色已含透明度（premultiplied），疊在庭園上不會有黑邊。
    var VERT = 'varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
    function material(uniforms, body, head) {
      return new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, premultipliedAlpha: true,
        uniforms: uniforms, vertexShader: VERT, fragmentShader: 'varying vec2 p;' + head + 'void main(){' + body + '}' });
    }
    function plane(mat, w, h, order) {
      var o = new T.Mesh(new T.PlaneGeometry(w, h), mat);
      o.renderOrder = order; o.frustumCulled = false; root.add(o);
      return o;
    }
    var clock = { value: 0 }, power = { value: 0 }, cell = { value: 0 }, gleam = { value: 0 };
    var chestMap = { value: null }, itemMap = { value: null };

    plane(material({ clock: clock, power: power }, [
      'vec2 q=(p-.5)*2.;float r=length(q),a=atan(q.y,q.x);',
      'float s=.5+.5*sin(a*9.+clock*.7),z=.5+.5*sin(a*14.-clock*.5+1.7);',
      'float ray=(pow(s,3.)*.75+pow(z,5.)*.6)*smoothstep(1.,.12,r)*smoothstep(.0,.25,r);',
      'float halo=exp(-r*r*5.5);',
      'vec3 c=mix(vec3(1.,.72,.26),vec3(.66,.36,1.),smoothstep(.25,.95,r))*(ray*.62+halo*.62)*power;',
      'gl_FragColor=vec4(c*smoothstep(1.,.8,r),0.);'].join(''), 'uniform float clock,power;'), SIZE * 1.62, SIZE * 1.62, 10).position.y = SIZE * .03;

    var body = plane(material({ map: chestMap, cell: cell, gleam: gleam }, [
      'float n=floor(cell+.5);vec2 g=vec2(mod(n,4.),3.-floor(n/4.));',
      'vec4 c=lin(texture2D(map,(g+clamp(p,.004,.996))*.25));',
      'float sweep=exp(-pow((p.x+p.y*.45-gleam)*9.,2.));',
      'c.rgb+=c.rgb*sweep*.9+c.a*sweep*vec3(.20,.17,.10);gl_FragColor=c;'].join(''), 'uniform sampler2D map;uniform float cell,gleam;' + LIN), SIZE, SIZE, 11);

    // 開蓋瞬間箱口的光
    var mouth = plane(material({ power: power }, 'vec2 q=(p-.5)*2.;float r=dot(q,q);vec3 c=vec3(1.,.80,.38)*exp(-r*4.5)*smoothstep(1.,.6,r)*power;gl_FragColor=vec4(c*.62,0.);',
      'uniform float power;'), SIZE * .92, SIZE * .5, 12);
    mouth.position.y = SIZE * .02;

    var itemMat = material({ map: itemMap }, 'gl_FragColor=lin(texture2D(map,p));', 'uniform sampler2D map;' + LIN);
    // 固定亂數：每次噴出的弧線都一樣好看，不影響任何抽獎亂數
    var items = [], n = 22, seed = 7, rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (var i = 0; i < n; i++) {
      var kind = i % 5 < 2 ? 1 + (i * 3 + (i % 5)) % 4 : 0, o = plane(itemMat, 1, 1, 13), uv = o.geometry.attributes.uv;
      for (var k = 0; k < uv.count; k++) uv.setX(k, (kind + uv.getX(k)) / CELLS);
      var side = ((i * 5 % n) + rnd()) / n * 2 - 1;
      items.push({ o: o, vx: side * (.75 + .75 * rnd()), vy: 2.1 + 1.5 * rnd(), at: OPEN + .08 + .5 * rnd(), life: 1.25 + .35 * rnd(),
        spin: 4 + 4 * rnd(), tilt: (rnd() - .5) * 6, s: (kind ? .24 : .19) + .13 * rnd(), x: side * SIZE * .17, gem: !!kind });
    }

    var still = false;
    api.openAt = OPEN;
    api.start = function (reduced) { still = reduced; root.visible = true; };
    // 箱底固定在波特頭上，畫面上方不夠高就等比縮小，箱蓋不會被切掉。
    var FOOT = LIFT - SIZE * .43, spot = new T.Vector3(), up = new T.Vector3();
    function room(cam) {
      up.set(0, 1, 0).applyQuaternion(cam.quaternion);
      var y = spot.copy(orb.position).project(cam).y, unit = spot.copy(orb.position).add(up).project(cam).y - y;
      return Math.max(.55, Math.min(1, ((.97 - y) / unit - FOOT) / (SIZE * .97)));
    }
    function aside(cam, half) {
      var x = spot.copy(orb.position).project(cam).x, unit = spot.copy(orb.position).add(up.set(1, 0, 0).applyQuaternion(cam.quaternion)).project(cam).x - x;
      var limit = Math.max(0, .96 / unit - half);
      return Math.min(limit, Math.max(-limit, x / unit)) - x / unit;
    }
    api.frame = function (t, left, cam) {
      var out = clamp(left * 4), open = still ? 1 : clamp((t - OPEN) / .36);
      var rise = still ? 1 : back(t / .42);
      clock.value = still ? 0 : t;
      power.value = (still ? .55 : clamp((t - .5) * 1.2) * .28 + clamp((t - OPEN) * 5) * (.55 + .5 * Math.exp(-(t - OPEN - .2) * 3 * (t > OPEN + .2 ? 1 : 0)))) * out;
      // 最後一格略微開過頭，再彈回一格
      cell.value = open < 1 ? 15 * (1 - Math.pow(1 - open, 2.2)) : still ? 14 : 14 + clamp(1 - (t - OPEN - .36) * 7);
      gleam.value = still ? -1 : (t - .30) * 2.6;
      var shake = still ? 0 : Math.sin(t * 46) * .045 * clamp((t - .42) * 6) * clamp((OPEN + .04 - t) * 14);
      var kick = still ? 0 : Math.exp(-Math.pow((t - OPEN - .12) * 9, 2)) * .07;
      body.rotation.z = shake;
      body.scale.set(rise * (1 + kick), rise * (1 - kick * .6), 1);
      body.position.y = (1 - clamp(t / .42)) * (still ? 0 : -.55) + (still ? 0 : Math.sin(t * 2.6) * .025);
      var fit = room(cam);
      root.scale.setScalar(Math.max(.001, out * fit));
      root.position.y = FOOT + fit * SIZE * .43;
      root.position.x = aside(cam, fit * SIZE * .46);
      for (var i = 0; i < items.length; i++) {
        var e = items[i], u = t - e.at, live = !still && u > 0 && u < e.life;
        e.o.visible = live;
        if (!live) continue;
        var s = e.s * clamp(u * 9) * clamp((e.life - u) * 4);
        e.o.position.set(e.x + e.vx * u, e.vy * u - 2.5 * u * u, 0);
        e.o.rotation.z = e.tilt * u * (e.gem ? .5 : .3);
        e.o.scale.set(s * (e.gem ? 1 : .22 + .78 * Math.abs(Math.cos(u * e.spin))), s, 1);
      }
    };
    api.hide = function () { root.visible = false; };

    function fetchMap(src, slot) {
      return loader.loadAsync(src).then(function (tex) {
        tex.premultiplyAlpha = true; tex.anisotropy = 2;
        slot.value = tex; renderer.initTexture(tex);
      });
    }
    Promise.all([fetchMap(table.frames, chestMap), fetchMap(table.items, itemMap)])
      .then(function () { api.ready = true; }, function () { /* 維持原本寶箱 */ });
    return api;
  };
})();
