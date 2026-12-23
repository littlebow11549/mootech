// The light around an item: a soft halo with turning rays behind it and a few sparks in front, always facing the camera.
// Laid over the scene rather than added to it, so that it still shows against the pale sky of the street.
import { Mesh, MeshBasicMaterial, CircleGeometry, Color, Vector3 } from './vendor/three-gltf.min.js';
const CustomBlending = 5, One = 201, Zero = 200, OneMinusSrcAlpha = 205;
export function createGlow(scene, camera) {
  const disc = new CircleGeometry(1, 40), tint = { value: new Color(0xffffff) }, time = { value: 0 }, power = { value: 0 }, away = new Vector3();
  function sheet(name, body) {
    const m = new MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false, toneMapped: false, blending: CustomBlending, blendSrc: One, blendDst: OneMinusSrcAlpha, blendSrcAlpha: Zero, blendDstAlpha: One });
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, { tint, time, power });
      s.vertexShader = 'varying vec2 q; void main() { q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
      s.fragmentShader = 'varying vec2 q; uniform vec3 tint; uniform float time, power;\n' + body;
    };
    m.customProgramCacheKey = () => name;
    const mesh = new Mesh(disc, m); mesh.name = name; mesh.visible = false; mesh.frustumCulled = false; scene.add(mesh); return mesh;
  }
  const halo = sheet('ItemHalo', `
    void main() {
      float r = length(q), a = atan(q.y, q.x), edge = 1. - smoothstep(.55, 1., r), beat = .86 + .14 * sin(time * 4.2);
      float rays = pow(max(0., cos(a * 6. + time * .7)), 6.) + .6 * pow(max(0., cos(a * 9. - time * .45)), 10.);
      float core = exp(-r * r * 6.5), soft = exp(-r * r * 2.6) * .55, k = (core + soft + rays * .5 * exp(-r * 2.2)) * edge * beat * power;
      vec3 c = mix(tint, vec3(1.), .62 * core * core);
      gl_FragColor = vec4(c * min(k * 1.15, 1.), min(k * .72, .85));
    }`);
  const sparks = sheet('ItemSparks', `
    float star(vec2 p, float s) { p = abs(p) / s; return max(0., 1. - length(p)) * .6 + max(0., 1. - p.x * 7. - p.y) + max(0., 1. - p.y * 7. - p.x); }
    void main() {
      float k = 0.;
      for (int i = 0; i < 5; i++) {
        float n = float(i), t = time * .75 + n * .2, turn = floor(t), life = fract(t), a = fract(sin((turn + n * 7.) * 12.98) * 43758.5) * 6.283, d = .42 + .3 * fract(sin((turn + n * 3.) * 78.2) * 9631.7);
        k += star(q - vec2(cos(a), sin(a)) * d - vec2(0., life * .16), .17 * sin(life * 3.1416) + .001);
      }
      k = min(k, 1.) * power; gl_FragColor = vec4(mix(tint, vec3(1.), .7) * k, k);
    }`);
  return {
    // at: middle of the item; size: metres from there to the rim; k: 0..1.
    show(at, color, size, k, dt) {
      time.value += dt; power.value = k; tint.value.set(color);
      away.copy(at).sub(camera.position).normalize();
      halo.position.copy(at).addScaledVector(away, 0.3); sparks.position.copy(at).addScaledVector(away, -0.35);
      for (const m of [halo, sparks]) { m.quaternion.copy(camera.quaternion); m.scale.setScalar(size); m.visible = k > 0.01; }
    },
    hide() { halo.visible = sparks.visible = false; }
  };
}
