// Mr mouse is one solid mesh, modelled with his arms straight out and no skeleton. The bends are done where his points are drawn: arms about the shoulders,
// head about the neck, tail and body with the beat. His two morphs, Blink and Startled, are played as well. The model itself is untouched.
const CODE = `
uniform float ratClock, ratAlarm;
mat2 ratTurn(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
void ratPose(vec3 at, inout vec3 p, inout vec3 n) {
  float side = at.x < 0. ? -1. : 1., beat = 7.0711 * ratClock, out_ = abs(at.x);
  float arm = smoothstep(.056, .092, out_) * smoothstep(.198, .212, at.y) * (1. - smoothstep(.2725, .2795, at.y));
  float head = smoothstep(.268, .3, at.y) * (1. - arm), tail = smoothstep(-.1, -.15, at.z) * (1. - smoothstep(.16, .2, at.y));
  float turn = fract(ratClock / 7.1097), span = side > 0. ? turn : fract(turn + .5), lift = smoothstep(.08, .15, span) * (1. - smoothstep(.36, .43, span));
  float down = mix(.98 + .16 * sin(beat * 2. + side * .8), -.3 + .3 * sin(ratClock * 15.), lift); down = mix(down, -.42 + .2 * sin(ratClock * 38.), ratAlarm);
  p.z += arm * (out_ - .07) * .4; vec2 shoulder = vec2(side * .07, .25); mat2 swing = ratTurn(-side * down * arm); p.xy = swing * (p.xy - shoulder) + shoulder; n.xy = swing * n.xy;
  mat2 tilt = ratTurn((.1 * sin(beat) + .05 * sin(ratClock * 34.) * ratAlarm) * head), look = ratTurn((.3 * sin(ratClock * .9) + .12 * sin(ratClock * 2.3)) * head * (1. - ratAlarm));
  p.xy = tilt * (p.xy - vec2(0., .275)) + vec2(0., .275); n.xy = tilt * n.xy; p.xz = look * p.xz; n.xz = look * n.xz;
  p.x += tail * .03 * sin(ratClock * 5.2 + at.z * 20.);
  float squash = .035 * sin(beat * 2.); p.y *= 1. + squash; p.xz *= 1. - squash * .6; p.x += .022 * sin(beat) * smoothstep(0., .3, at.y);
}
`;
export function enliven(root) {
  const clock = { value: 0 }, alarm = { value: 0 }, done = new Set();
  root.traverse(o => {
    const m = o.material; if (!o.isMesh || done.has(m)) return; done.add(m); const before = m.onBeforeCompile, key = m.customProgramCacheKey();
    m.onBeforeCompile = function (s, r) {
      before.call(this, s, r); s.uniforms.ratClock = clock; s.uniforms.ratAlarm = alarm;
      s.vertexShader = CODE + s.vertexShader.replace('#include <morphnormal_vertex>', '#include <morphnormal_vertex>\n{ vec3 ratSpare = position; ratPose(position, ratSpare, objectNormal); }').replace('#include <morphtarget_vertex>', '#include <morphtarget_vertex>\n{ vec3 ratSpare = vec3(0., 1., 0.); ratPose(position, transformed, ratSpare); }');
    };
    m.customProgramCacheKey = () => key + '|rat'; m.needsUpdate = true;
  });
  return {
    // `one`: the copy whose face is moved; `hurt`: just struck.
    step(dt, one, hurt = false) {
      clock.value += dt; alarm.value += ((hurt ? 1 : 0) - alarm.value) * Math.min(1, dt * 14); const p = clock.value % 3.3, blink = Math.max(0, 1 - Math.abs(p - 0.12) / 0.09);
      for (const r of one) if (r) r.traverse(o => { const f = o.morphTargetInfluences, names = o.morphTargetDictionary; if (!f || !names) return; if ('Blink' in names) f[names.Blink] = hurt ? 0 : blink; if ('Startled' in names) f[names.Startled] = alarm.value; });
    }
  };
}
