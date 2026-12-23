// Third person: the pictures of the attacks go between the world and the cat, so the cat is never covered by its own palm.
// The 2D canvases are uploaded as they are (after depth.js of source/3d/meow_palm_SRC032_trial) and the cat is drawn again on top.
import { Mesh, MeshBasicMaterial } from './vendor/three-gltf.min.js';
import { GEO } from './stages.js';
const FX = 2, CAT = 1, CustomBlending = 5, One = 201, Zero = 200, OneMinusSrcAlpha = 205, Linear = 1006;
export function createOverlay({ renderer, scene, camera, props, canvases, palms }) {
  let Texture = null; for (const m of Object.values(props)) m && m.traverse(o => { const map = o.material && o.material.map; if (map && map.isTexture && !Texture) Texture = map.constructor; });
  if (!Texture) return null;
  const planes = canvases.filter(Boolean).map((canvas, i) => {
    const input = { value: null }, material = new MeshBasicMaterial({ transparent: true, depthWrite: false, depthTest: false, fog: false, toneMapped: false, blending: CustomBlending, blendSrc: One, blendDst: OneMinusSrcAlpha, blendSrcAlpha: Zero, blendDstAlpha: One });
    material.onBeforeCompile = s => {
      s.uniforms.frame = input;
      s.vertexShader = 'varying vec2 at; void main() { at = position.xy + .5; gl_Position = vec4(position.xy * 2., position.z * 0., 1.); }';
      s.fragmentShader = 'varying vec2 at; uniform sampler2D frame; void main() { vec4 c = texture2D(frame, at); gl_FragColor = vec4(c.rgb * c.a, c.a); }';
    };
    const mesh = new Mesh(GEO.box, material); mesh.name = 'Overlay' + i; mesh.frustumCulled = false; mesh.visible = false; mesh.renderOrder = 1000 + i; mesh.layers.set(FX); camera.add(mesh);
    let w = 0, h = 0;
    return { canvas, mesh, sync(on) {
      canvas.style.visibility = on ? 'hidden' : ''; mesh.visible = on && !canvas.hidden; if (!mesh.visible) return false;
      if (canvas.width !== w || canvas.height !== h) { if (input.value) input.value.dispose(); w = canvas.width; h = canvas.height; const t = input.value = new Texture(canvas); t.minFilter = t.magFilter = Linear; t.generateMipmaps = false; }
      input.value.needsUpdate = true; return true;
    } };
  });
  let shown = null;
  // `body`: the cat of the third-person view, or null in first person, where the canvases lie on the page as usual.
  return function render(body) {
    if (body !== shown) {
      shown = body; for (const p of palms) p.layers.set(body ? FX : 0);
      if (body) body.traverse(o => o.layers.enable(CAT));
    }
    const busy = planes.map(p => p.sync(!!body)).some(Boolean) || (body && palms.some(p => p.visible));
    renderer.render(scene, camera); if (!body || !busy) return;
    scene.traverse(o => { if (o.isLight) o.layers.enable(CAT); });
    const { background } = scene, auto = renderer.autoClear, shadows = renderer.shadowMap.autoUpdate, mask = camera.layers.mask;
    scene.background = null; renderer.autoClear = false; renderer.shadowMap.autoUpdate = false;
    camera.layers.set(FX); renderer.render(scene, camera);
    renderer.clearDepth(); camera.layers.set(CAT); renderer.render(scene, camera);
    camera.layers.mask = mask; scene.background = background; renderer.autoClear = auto; renderer.shadowMap.autoUpdate = shadows;
  };
}
