// The half-moon of the kick as a thing in the world: it leaves the foot, flies along the ground to the row it cuts and on past it.
// Crates in front hide it and it hides what is behind; two multiplying sheets of light travel along, so floor, crates and walls brighten.
// Colours and layers follow source/3d/meow_palm_SRC032_trial/meteor.js.
import { Mesh, MeshBasicMaterial, CircleGeometry, Vector3 } from './vendor/three-gltf.min.js';
const CustomBlending = 5, One = 201, Zero = 200, OneMinusSrcAlpha = 205, DstColor = 208, BOTH = 2;
const sat = x => Math.min(1, Math.max(0, x)), smooth = x => sat(x) ** 2 * (3 - 2 * sat(x));
export function createWave(scene, camera) {
  const disc = new CircleGeometry(1.45, 28);
  function sheet(order, blendSrc, blendDst, depthTest, uniforms, body) {
    const m = new MeshBasicMaterial({ transparent: true, depthWrite: false, depthTest, fog: false, toneMapped: false, side: BOTH, blending: CustomBlending, blendSrc, blendDst, blendSrcAlpha: Zero, blendDstAlpha: One });
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, uniforms);
      s.vertexShader = 'varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
      s.fragmentShader = 'varying vec2 q; uniform float power, time;\n' + body;
    };
    m.customProgramCacheKey = () => 'wave' + order;
    const mesh = new Mesh(disc, m); mesh.visible = false; mesh.frustumCulled = false; mesh.renderOrder = order; scene.add(mesh); return mesh;
  }
  const time = { value: 0 };
  const BLADE = `
    void main() {
      float u = q.x, edge = .62 - .8 * u * u, e = edge - q.y, body = max(0., 1. - u * u), thick = .86 * pow(body, .7);
      float tip = 1. - smoothstep(.86, 1., abs(u)), d = e / max(thick, .001);
      float grain = fract(sin(floor(u * 90.) * 12.98) * 43758.5), tail = (1. - smoothstep(.62 + .2 * grain, 1., d)) * step(0., e) * tip;
      vec3 c = mix(vec3(.01, .16, 1.), vec3(0., .42, 1.), 1. - smoothstep(.5, .95, d)); c = mix(c, vec3(0., .78, 1.), 1. - smoothstep(.34, .62, d));
      c = mix(c, vec3(.55, 1., 1.), 1. - smoothstep(.14, .3, d)); c = mix(c, vec3(1.), 1. - smoothstep(.07, .16, d));
      float run = fract(e * 1.6 - time * 5. + grain); c += vec3(.2, .7, 1.) * smoothstep(.8, 1., run) * step(.45, grain) * (1. - d) * .8;
      float halo = exp(-abs(e) * 9.) * (1. - smoothstep(.7, 1.12, abs(u))) + .5 * exp(-abs(e) * 3.2) * (1. - smoothstep(.3, 1.2, abs(u)));
      vec3 glow = vec3(.02, .5, 1.) * halo; float a = clamp(tail, 0., 1.) * .96;
      gl_FragColor = vec4((c * a + glow * (1. - a * .5)) * power, a * power);
    }`;
  const LIGHT = 'void main() { float r = dot(q, q) / 2.1; float k = pow(max(0., 1. - r), 2.2) * power; gl_FragColor = vec4(vec3(.1, .95, 2.) * k, 1.); }';
  const pow = () => ({ power: { value: 0 }, time }), parts = [];
  const add = (order, src, dst, test, code) => { const u = pow(), mesh = sheet(order, src, dst, test, u, code); const p = { mesh, power: u.power }; parts.push(p); return p; };
  // Two older images of the blade follow it and make the speed visible.
  const ghosts = [2, 1].map(i => ({ ...add(990 + 2 - i, One, OneMinusSrcAlpha, true, BLADE), lag: i * 0.045, dim: i === 1 ? 0.38 : 0.17 })), blade = add(993, One, OneMinusSrcAlpha, true, BLADE);
  const floor = add(980, DstColor, One, true, LIGHT), air = add(981, DstColor, One, false, LIGHT);
  floor.mesh.rotation.x = -Math.PI / 2;
  const from = new Vector3(), way = new Vector3(); let s = null;
  const hide = () => { for (const p of parts) p.mesh.visible = false; };
  function put(p, t, strength) {
    const go = t - s.leave; if (go < 0) { p.mesh.visible = false; return 0; }
    const run = go * s.speed, grow = smooth(run / Math.max(1.5, s.reach)), size = 0.5 + (s.reach * 0.5 + 0.6) * grow + 0.16 * Math.max(0, run - s.reach);
    const gone = 1 - smooth((run - s.reach - 0.6) / 4.6), k = Math.min(1, go / 0.05) * gone * strength;
    p.mesh.visible = k > 0.004; p.power.value = k; p.mesh.position.copy(from).addScaledVector(way, run); p.mesh.position.y = from.y + (0.95 - from.y) * smooth(run / 2.2);
    p.mesh.scale.set(size, size * 0.78, 1); return size * (k > 0.004 ? 1 : 0);
  }
  return {
    // origin: where it leaves; yaw: heading; leave and arrive: seconds; reach: metres to the row.
    fire(origin, yaw, leave, arrive, reach) {
      from.copy(origin); way.set(Math.sin(yaw), 0, -Math.cos(yaw)); s = { t: 0, leave, reach, speed: reach / Math.max(0.12, arrive - leave), origin };
      for (const p of [...ghosts, blade]) { p.mesh.rotation.order = 'YXZ'; p.mesh.rotation.set(-0.62, -yaw, 0.1); }
    },
    // `foot` moves until the blade has left it.
    advance(dt, foot) {
      if (!s) return; s.t += dt; time.value = s.t; if (s.t < s.leave && foot) from.copy(foot);
      const size = put(blade, s.t, 1); for (const g of ghosts) put(g, s.t - g.lag, g.dim); const k = blade.power.value;
      floor.mesh.visible = air.mesh.visible = size > 0; if (size) {
        floor.mesh.position.set(blade.mesh.position.x, 0.115, blade.mesh.position.z); floor.mesh.scale.setScalar(size * 1.5 + 0.6); floor.power.value = 1.7 * k;
        air.mesh.position.copy(blade.mesh.position); air.mesh.quaternion.copy(camera.quaternion); air.mesh.scale.setScalar(size * 1.25 + 0.7); air.power.value = 0.75 * k;
      }
      if (s.t > s.leave + 0.1 && !size) { s = null; hide(); }
    },
    // A point of the leading edge, u from -1 to 1, in the world; age: seconds since the blade left.
    get age() { return s ? s.t - s.leave : -1; }, get power() { return blade.mesh.visible ? blade.power.value : 0; },
    edge(u, out) { blade.mesh.updateMatrixWorld(true); return blade.mesh.localToWorld(out.set(u, 0.62 - 0.8 * u * u, 0)); },
    clear() { s = null; hide(); }, get flying() { return !!s && blade.mesh.visible; }, get at() { return blade.mesh.position; },
    warm(draw) { for (const p of parts) p.mesh.visible = true; draw(); hide(); }
  };
}
