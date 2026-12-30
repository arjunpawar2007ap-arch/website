import { useEffect, useRef, useState } from 'react';

const FRAG = `precision highp float;
uniform vec2 res, cam, c; uniform float t, roll, dist, light, mask;
void main(){
  bool wide = res.x > res.y;
  vec2 uv = (gl_FragCoord.xy - res * (wide ? c : vec2(.5, mix(c.y, .7, step(.69, c.y))))) / res.y;
  uv = mat2(cos(roll), sin(roll), -sin(roll), cos(roll)) * uv;
  float tilt = cam.y, yaw = cam.x;
  vec3 p = dist * vec3(sin(yaw)*cos(tilt), sin(tilt), cos(yaw)*cos(tilt));
  vec3 f = -normalize(p), r = normalize(cross(f, vec3(0,1,0))), u = cross(r, f);
  vec3 v = normalize(f * (wide ? 1.15 : .75) + r * uv.x + u * uv.y);
  float h2 = dot(cross(p, v), cross(p, v)), alpha = 0.;
  vec3 col = vec3(0);
  for (int i = 0; i < 180; i++) {
    float d = length(p);
    if (d < 1. || d > dist + 10.) break;
    float dt = clamp(d * .07, .04, .8);
    v += -1.5 * h2 * p / pow(d, 5.) * dt;
    vec3 q = p + v * dt;
    if (p.y * q.y < 0.) {
      vec3 x = mix(p, q, p.y / (p.y - q.y));
      float R = length(x.xz);
      if (R > 2.4 && R < 9.) {
        float a = atan(x.z, x.x) + t * 2.5 / pow(R, 1.5);
        float s = .65 + .35 * sin(R * 7. + sin(a * 3.) * 2.) * sin(R * 2.3 - a * 2.);
        float k = smoothstep(2.4, 3., R) * (1. - smoothstep(5., 9., R)) * s;
        vec3 c = mix(vec3(.75,.2,.03), vec3(1.,.82,.55), pow(2.6 / R, 2.)) * (1.25 - .45 * x.x / R);
        col += (1. - alpha) * c * k * 1.3;
        alpha += (1. - alpha) * k * .85;
      }
    }
    p = q;
  }
  vec2 s = gl_FragCoord.xy / res;
  float shade = wide ? mix(.14, 1., smoothstep(.45, .9, s.y + s.x * .25)) : smoothstep(.35, .62, s.y);
  gl_FragColor = vec4(vec3(.039,.031,.027) + col / (1. + col * .4) * 1.15 * mix(1., shade, mask) * light, 1);
}`;

export default function BlackHole() {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const cv = ref.current, gl = cv.getContext('webgl');
    if (!gl) { setFailed(true); return; }
    const prog = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, 'attribute vec2 a; void main(){gl_Position=vec4(a,0,1);}'], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { setFailed(true); return; }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const U = (n) => gl.getUniformLocation(prog, n);
    const res = U('res'), time = U('t'), cam = U('cam'), center = U('c'), [roll, dist, light, mask] = ['roll', 'dist', 'light', 'mask'].map(U);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const story = document.querySelector('.story');
    // one pose per section: x, y, tilt, yaw, roll, distance, light, text mask
    const POSES = [
      [.7, .72, .11, 0, -.16, 15, 1, 1],
      [.68, .52, .6, .3, -.16, 15, 1, 1],
      [.88, .5, .03, 1.4, .5, 17, .2, 0],
      [.18, .48, .35, 2.6, -.55, 13, .18, 0],
      [.5, .5, 1.25, 3.6, 0, 22, .2, 0],
      [.5, .62, .14, 6.28, .08, 11, .16, 0],
    ];
    const cur = [...POSES[0]];
    let raf = 0, last = 0, p = 0, yaw = 0, tilt = 0, lean = 0, turn = 0, lift = 0, drag = null, scale = Math.min(window.devicePixelRatio, 1), slow = 0;

    const size = () => {
      cv.width = cv.clientWidth * scale; cv.height = cv.clientHeight * scale;
      gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(res, cv.width, cv.height);
      draw(performance.now());
    };
    function draw(ms) {
      const dt = Math.min((ms - last) / 1000, .05); last = ms;
      const k = 1 - Math.exp(-Math.max(dt, 0) * 5);
      const max = document.documentElement.scrollHeight - innerHeight;
      const end = story.offsetHeight - innerHeight;
      const stops = [0, end, ...['experience', 'systems', 'projects'].map((id) => document.getElementById(id).offsetTop), max];
      const at = still ? 0 : window.scrollY;
      let i = 0;
      while (i < stops.length - 2 && at > stops[i + 1]) i++;
      let f = Math.min(1, Math.max(0, (at - stops[i]) / (stops[i + 1] - stops[i] || 1)));
      f = f * f * (3 - 2 * f);
      cur.forEach((v, n) => { cur[n] = v + (POSES[i][n] + (POSES[i + 1][n] - POSES[i][n]) * f - v) * (still ? 1 : k); });
      p += ((still ? 0 : Math.min(1, at / (end || 1))) - p) * k;
      yaw += (turn + lean - yaw) * k;
      tilt += (lift - tilt) * k;
      story.style.setProperty('--p', p.toFixed(3));
      story.dataset.later = p > .5;
      const [cx, cy, baseTilt, baseYaw, r, d, l, m] = cur;
      gl.uniform1f(time, still ? 0 : ms / 1000);
      gl.uniform2f(center, cx, cy); gl.uniform2f(cam, baseYaw + yaw, baseTilt + tilt);
      gl.uniform1f(roll, r); gl.uniform1f(dist, d); gl.uniform1f(light, l); gl.uniform1f(mask, m);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    const loop = (ms) => {
      // drop the resolution if frames stay slow
      slow = ms - last > 28 ? slow + 1 : 0;
      if (slow > 30 && scale > .5) { scale *= .8; slow = 0; size(); }
      draw(ms); raf = requestAnimationFrame(loop);
    };
    const down = (e) => { if (!e.target.closest('a, button, p, h1, h2, h3, h4, li, span, header')) { drag = [e.clientX, e.clientY]; e.preventDefault(); } };
    const move = (e) => {
      if (!drag) { lean = (e.clientX / innerWidth - .5) * .25; return; }
      turn -= (e.clientX - drag[0]) * .006; lift = Math.min(.7, Math.max(-.3, lift + (e.clientY - drag[1]) * .003));
      drag = [e.clientX, e.clientY];
    };
    const up = () => { drag = null; };
    const key = (e) => {
      const d = { ArrowLeft: -.2, ArrowRight: .2 }[e.key];
      if (d) { turn += d; e.preventDefault(); if (still) { yaw = turn; draw(performance.now()); } }
    };
    const lost = (e) => { e.preventDefault(); setFailed(true); };
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !still) { last = performance.now(); raf = requestAnimationFrame(loop); }
    });
    const events = [[window, 'pointerdown', down], [window, 'pointermove', move], [window, 'pointerup', up], [window, 'pointercancel', up], [cv, 'keydown', key], [cv, 'webglcontextlost', lost], [window, 'resize', size]];
    events.forEach(([t, n, f]) => t.addEventListener(n, f));
    size(); seen.observe(cv);
    return () => { cancelAnimationFrame(raf); seen.disconnect(); events.forEach(([t, n, f]) => t.removeEventListener(n, f)); };
  }, []);

  return failed
    ? <img src={`${import.meta.env.BASE_URL}images/blackhole.webp`} alt="" aria-hidden="true" className="hole object-contain object-right-top" />
    : <canvas ref={ref} role="img" tabIndex={0} aria-label="Interactive 3D black hole. Drag, or use the left and right arrow keys, to turn it." className="hole" />;
}