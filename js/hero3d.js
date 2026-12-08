/* Home hero: a steel building (portal frames with roof trusses) made of points.
   Points fly in to form the structure, follow the cursor, can be dragged,
   push away from the pointer, and disintegrate as the hero scrolls away. */
(function () {
  const canvas = document.getElementById('hero3d');
  if (!canvas || !window.THREE) return;
  const T = THREE;
  let renderer;
  try { renderer = new T.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { return; }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = () => innerWidth < 961;
  const PR = Math.min(devicePixelRatio || 1, 2);
  renderer.setPixelRatio(PR);

  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(30, 1, 0.5, 600);
  const DIST = 88;
  const group = new T.Group(); scene.add(group);

  /* ---------- structure as members ---------- */
  const V = (x, y, z) => new T.Vector3(x, y, z);
  const M = [];  // {a,b,h,w,k(kind),d(delay)}
  const add = (a, b, h, w, k, d) => M.push({ a, b, h, w, k, d });
  const XS = [-12, -6, 0, 6, 12], SPAN = 9, EAVE = 7, RIDGE = 9.2, BOT = EAVE - 1;
  const top = (z) => EAVE + (RIDGE - EAVE) * (1 - Math.abs(z) / SPAN);
  XS.forEach((x) => {
    add(V(x, 0, -SPAN), V(x, EAVE, -SPAN), 0.6, 0.3, 0, 0.0);
    add(V(x, 0, SPAN), V(x, EAVE, SPAN), 0.6, 0.3, 0, 0.0);
    add(V(x, EAVE, -SPAN), V(x, RIDGE, 0), 0.4, 0.25, 0, 0.22);
    add(V(x, EAVE, SPAN), V(x, RIDGE, 0), 0.4, 0.25, 0, 0.22);
    add(V(x, BOT, -SPAN), V(x, BOT, SPAN), 0.32, 0.22, 0, 0.26);
    const zs = [-SPAN, -6, -3, 0, 3, 6, SPAN];
    zs.forEach((z, i) => {
      if (i > 0 && i < zs.length - 1) add(V(x, BOT + 0.15, z), V(x, top(z) - 0.15, z), 0.14, 0.12, 1, 0.32);
      if (i < zs.length - 1) {
        const z2 = zs[i + 1], o = Math.abs(z) > Math.abs(z2) ? z : z2, n = o === z ? z2 : z;
        add(V(x, BOT + 0.15, o), V(x, top(n) - 0.15, n), 0.14, 0.12, 1, 0.34);
      }
    });
  });
  for (let i = 0; i <= 5; i++) {
    const t = i / 5.2;
    [-1, 1].forEach((s) => { const y = EAVE + (RIDGE - EAVE) * t + 0.35; add(V(-12.6, y, s * SPAN * (1 - t)), V(12.6, y, s * SPAN * (1 - t)), 0.22, 0.08, 1, 0.48); });
  }
  [-1, 1].forEach((s) => [1.8, 4.0, 6.2].forEach((y) => add(V(-12.6, y, s * (SPAN + 0.35)), V(12.6, y, s * (SPAN + 0.35)), 0.2, 0.07, 1, 0.52)));
  [[-12, -6], [6, 12]].forEach(([a, b]) => [-1, 1].forEach((s) => {
    add(V(a, 0.4, s * SPAN), V(b, EAVE - 0.4, s * SPAN), 0.05, 0.05, 2, 0.6);
    add(V(b, 0.4, s * SPAN), V(a, EAVE - 0.4, s * SPAN), 0.05, 0.05, 2, 0.6);
    add(V(a, EAVE + 0.3, s * SPAN), V(b, RIDGE + 0.3, 0), 0.05, 0.05, 2, 0.64);
    add(V(b, EAVE + 0.3, s * SPAN), V(a, RIDGE + 0.3, 0), 0.05, 0.05, 2, 0.64);
  }));

  /* ---------- evenly spaced dots along member edges (crisp dotted lines, not a random fill) ---------- */
  const TARGET = small() ? 8000 : 15000;
  const tmp = new T.Vector3(), u = new T.Vector3(), v = new T.Vector3(), dir = new T.Vector3();
  const R = Math.random;
  const lines = [];
  M.forEach((m) => {
    dir.subVectors(m.b, m.a).normalize();
    const hint = Math.abs(dir.y) > 0.9 ? V(0, 0, 1) : V(0, 1, 0);
    u.copy(hint).addScaledVector(dir, -hint.dot(dir)).normalize();
    v.crossVectors(dir, u).normalize();
    const h = m.h / 2, w = m.w / 2;
    const offs = m.k === 0 ? [[h, w], [h, -w], [-h, w], [-h, -w], [0, 0]] : m.k === 1 ? [[h, 0], [-h, 0]] : [[0, 0]];
    offs.forEach(([du, dv]) => lines.push({
      a: m.a.clone().addScaledVector(u, du).addScaledVector(v, dv),
      b: m.b.clone().addScaledVector(u, du).addScaledVector(v, dv), m
    }));
  });
  const totalL = lines.reduce((t, l) => t + l.a.distanceTo(l.b), 0);
  const step = totalL / TARGET;
  const N = TARGET + lines.length + 8;
  const pos = new Float32Array(N * 3), sca = new Float32Array(N * 3), rnd = new Float32Array(N), kind = new Float32Array(N), del = new Float32Array(N), siz = new Float32Array(N);
  let i = 0;
  function scatter(j, q) {
    const th = R() * Math.PI * 2, ph = Math.acos(2 * R() - 1), r = 30 + R() * 55;
    sca[j * 3] = q.x * 0.3 + r * Math.sin(ph) * Math.cos(th);
    sca[j * 3 + 1] = Math.abs(q.y + r * Math.cos(ph) * 0.6) + 2;
    sca[j * 3 + 2] = q.z * 0.3 + r * Math.sin(ph) * Math.sin(th);
  }
  function put(q, k, d, sz) {
    pos[i * 3] = q.x; pos[i * 3 + 1] = q.y; pos[i * 3 + 2] = q.z;
    scatter(i, q); rnd[i] = R(); kind[i] = k; del[i] = d + R() * 0.22; siz[i] = sz; i++;
  }
  lines.forEach(({ a, b, m }) => {
    const n = Math.max(2, Math.floor(a.distanceTo(b) / step));
    for (let q = 0; q <= n && i < N; q++) put(tmp.lerpVectors(a, b, q / n), m.k, m.d + (q / n) * 0.08, m.k === 0 ? 1 : m.k === 1 ? 0.85 : 0.75);
  });

  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  geo.setAttribute('aScatter', new T.BufferAttribute(sca, 3));
  geo.setAttribute('aRand', new T.BufferAttribute(rnd, 1));
  geo.setAttribute('aKind', new T.BufferAttribute(kind, 1));
  geo.setAttribute('aDelay', new T.BufferAttribute(del, 1));
  geo.setAttribute('aSize', new T.BufferAttribute(siz, 1));

  const uni = {
    uForm: { value: reduce ? 1 : 0 }, uDisperse: { value: 0 }, uTime: { value: 0 },
    uMouse: { value: new T.Vector2(9, 9) }, uAspect: { value: 1 }, uPR: { value: PR }, uSize: { value: 2.0 }, uZoom: { value: 1 },
    uC0: { value: new T.Color() }, uC1: { value: new T.Color() }, uC2: { value: new T.Color() }, uC3: { value: new T.Color() },
    uAlpha: { value: 1 }
  };
  const mat = new T.ShaderMaterial({
    uniforms: uni, transparent: true, depthWrite: false,
    vertexShader: `
      attribute vec3 aScatter; attribute float aRand; attribute float aKind; attribute float aDelay; attribute float aSize;
      uniform float uForm, uDisperse, uTime, uAspect, uPR, uSize, uZoom; uniform vec2 uMouse;
      varying float vA; varying float vK; varying float vR;
      void main(){
        float t = clamp((uForm * 1.7 - aDelay) / 0.7, 0.0, 1.0);
        t = 1.0 - pow(1.0 - t, 3.0);
        vec3 p = mix(aScatter, position, t);
        float d = clamp(uDisperse * 1.9 - aRand * 0.9, 0.0, 1.0);
        d = d * d * (3.0 - 2.0 * d);
        vec3 swirl = vec3(sin(aRand * 47.0 + uTime * 0.6), 0.6 + fract(aRand * 13.7), cos(aRand * 31.0 + uTime * 0.5));
        p += (aScatter - position) * 0.55 * d + swirl * 9.0 * d;
        float wob = 0.0;
        p += wob * vec3(sin(uTime * 1.2 + aRand * 40.0), cos(uTime * 0.9 + aRand * 22.0), sin(uTime * 0.7 + aRand * 13.0));
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vec4 cl = projectionMatrix * mv;
        vec2 ndc = cl.xy / cl.w;
        vec2 dm = (ndc - uMouse) * vec2(uAspect, 1.0);
        float dist = length(dm);
        float push = 1.0 - smoothstep(0.0, 0.2, dist);
        push = push * push * (1.0 - d);
        mv.xy += normalize(dm + 1e-5) * push * (-mv.z) * 0.012;
        gl_Position = projectionMatrix * mv;
        gl_PointSize = max(1.0, uSize * aSize * uPR * uZoom * (85.0 / -mv.z) * (1.0 + push * 0.2));
        vA = (0.3 + 0.7 * t) * (1.0 - d * 0.92);
        vK = aKind; vR = aRand + push;
      }`,
    fragmentShader: `
      uniform vec3 uC0, uC1, uC2, uC3; uniform float uAlpha;
      varying float vA; varying float vK; varying float vR;
      void main(){
        float r = length(gl_PointCoord - 0.5);
        if (r > 0.5) discard;
        float a = (1.0 - smoothstep(0.4, 0.5, r)) * vA * uAlpha;
        vec3 c = vK < 0.5 ? uC0 : vK < 1.5 ? uC1 : vK < 2.5 ? uC2 : uC3;
        c = mix(c, uC1, clamp(vR - 1.0, 0.0, 1.0) * 0.5);
        gl_FragColor = vec4(c, a);
      }`
  });
  geo.setDrawRange(0, i);
  const points = new T.Points(geo, mat);
  group.add(points);

  /* ambient dust across the whole hero: tiny, faint, drifting, moves aside for the cursor */
  const DN = small() ? 240 : 620;
  const dp = new Float32Array(DN * 3), dv = new Float32Array(DN * 2), ds = new Float32Array(DN);
  for (let k = 0; k < DN; k++) {
    dp[k * 3] = R() * 2.2 - 1.1; dp[k * 3 + 1] = R() * 2.2 - 1.1; dp[k * 3 + 2] = R();
    const an = R() * Math.PI * 2, sp = 0.003 + R() * 0.009;
    dv[k * 2] = Math.cos(an) * sp; dv[k * 2 + 1] = Math.sin(an) * sp; ds[k] = 1.1 + R() * 1.1;
  }
  const dgeo = new T.BufferGeometry();
  dgeo.setAttribute('position', new T.BufferAttribute(dp, 3));
  dgeo.setAttribute('aVel', new T.BufferAttribute(dv, 2));
  dgeo.setAttribute('aSize', new T.BufferAttribute(ds, 1));
  const dmat = new T.ShaderMaterial({
    uniforms: { uTime: uni.uTime, uMouse: uni.uMouse, uAspect: uni.uAspect, uPR: uni.uPR, uShow: uni.uForm, uCol: { value: new T.Color() }, uAlpha: { value: 0.3 } },
    transparent: true, depthWrite: false, depthTest: false,
    vertexShader: `
      attribute vec2 aVel; attribute float aSize;
      uniform float uTime, uAspect, uPR, uShow; uniform vec2 uMouse;
      varying float vA;
      void main(){
        vec2 p = position.xy + aVel * uTime;
        p = mod(p + 1.1, 2.2) - 1.1;
        p.y += sin(uTime * 0.25 + position.z * 40.0) * 0.012;
        vec2 dm = (p - uMouse) * vec2(uAspect, 1.0);
        float f = 1.0 - smoothstep(0.0, 0.26, length(dm));
        f *= f;
        p += normalize(dm + 1e-5) / vec2(uAspect, 1.0) * f * 0.08;
        gl_Position = vec4(p, 0.0, 1.0);
        gl_PointSize = aSize * uPR * (1.0 + f * 0.5);
        vA = (0.35 + 0.65 * position.z) * (1.0 + f * 1.4) * clamp(uShow * 1.5, 0.0, 1.0);
      }`,
    fragmentShader: `
      uniform vec3 uCol; uniform float uAlpha; varying float vA;
      void main(){
        float r = length(gl_PointCoord - 0.5);
        if (r > 0.5) discard;
        gl_FragColor = vec4(uCol, vA * uAlpha * (1.0 - smoothstep(0.3, 0.5, r)));
      }`
  });
  const dust = new T.Points(dgeo, dmat);
  dust.frustumCulled = false; dust.renderOrder = -1;
  scene.add(dust);

  /* faint member axes, like a wireframe that settles in after the points */
  const lp = [];
  M.forEach((m) => { if (m.k !== 2) lp.push(m.a, m.b); });
  const lineMat = new T.LineBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
  group.add(new T.LineSegments(new T.BufferGeometry().setFromPoints(lp), lineMat));

  function theme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    uni.uC0.value.set(dark ? 0xdfe8ff : 0x0a2152);
    uni.uC1.value.set(dark ? 0x7aa2ff : 0x2563eb);
    uni.uC2.value.set(dark ? 0xff8a3d : 0xff6a1a);
    uni.uC3.value.set(dark ? 0x5a6b8f : 0x8a96ad);
    mat.blending = T.NormalBlending;  /* additive blending piled dots into a soft glow */
    uni.uSize.value = dark ? 1.8 : 2.0;
    lineMat.color.set(dark ? 0x7aa2ff : 0x0a2152);
    dmat.uniforms.uCol.value.set(dark ? 0xb4c8ff : 0x0a2152);
    dmat.uniforms.uAlpha.value = dark ? 0.34 : 0.26;
    mat.needsUpdate = true;
  }
  theme();
  addEventListener('themechange', theme);

  /* ---------- size ---------- */
  function resize() {
    const r = canvas.getBoundingClientRect(), W = Math.max(1, r.width), H = Math.max(1, r.height);
    renderer.setSize(W, H, false);
    camera.aspect = W / H; uni.uAspect.value = W / H;
    /* Fit the model into the free space the copy leaves, so text never crosses it.
       Desktop: below the headline and right of the lead/CTAs. Mobile: between headline and lead. */
    const title = document.querySelector('.hero-title'), foot = document.querySelector('.hero-foot');
    let bx0 = W * 0.5, bx1 = W - 24, by0 = H * 0.5, by1 = H - 24;
    if (title && foot) {
      const tb = title.getBoundingClientRect(), fb = foot.getBoundingClientRect();
      const tBottom = tb.bottom - r.top, fTop = fb.top - r.top, fRight = fb.right - r.left;
      if (small()) { bx0 = 12; bx1 = W - 12; by0 = tBottom + 16; by1 = fTop - 12; }
      else {
        const side = Math.max(32, (W - 1320) / 2);
        bx0 = Math.max(fRight + 56, W * 0.46); bx1 = W - side * 0.6; by0 = tBottom + 36; by1 = H - 28;
      }
    }
    const bw = Math.max(60, bx1 - bx0), bh = Math.max(60, by1 - by0);
    /* projected half extents of the frame at zoom 1 (worst case over rotation): 15.7 x 9.4 units */
    const k = H / (2 * DIST * Math.tan(T.MathUtils.degToRad(camera.fov / 2)));
    camera.zoom = Math.max(0.3, Math.min(small() ? 1 : 1.2, (bw / 2) / (15.7 * k), (bh / 2) / (9.4 * k)));
    uni.uZoom.value = Math.max(0.75, camera.zoom);
    camera.setViewOffset(W, H, W / 2 - (bx0 + bx1) / 2, H / 2 - (by0 + by1) / 2, W, H);
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize); resize();
  if (document.fonts) document.fonts.ready.then(resize);
  const heroIn = document.querySelector('.hero-in');
  if (heroIn && window.ResizeObserver) new ResizeObserver(resize).observe(heroIn);

  /* ---------- interaction ---------- */
  const ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  let dragging = false, lastX = 0, yaw = 0, vel = 0;
  const box = () => canvas.getBoundingClientRect();
  addEventListener('pointermove', (e) => {
    const b = box();
    ptr.x = ((e.clientX - b.left) / b.width) * 2 - 1;
    ptr.y = -(((e.clientY - b.top) / b.height) * 2 - 1);
    if (dragging) { const dx = e.clientX - lastX; lastX = e.clientX; vel = dx * 0.006; yaw += vel; }
  }, { passive: true });
  canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; });
  addEventListener('pointerup', () => { dragging = false; });
  canvas.addEventListener('pointerleave', () => { if (!dragging) { ptr.x = 9; ptr.y = 9; } });

  /* ---------- formation + scroll disintegration ---------- */
  const startForm = () => {
    if (reduce || !window.gsap) { uni.uForm.value = 1; return; }
    window.gsap.to(uni.uForm, { value: 1, duration: 3.4, ease: 'power2.inOut', delay: 0.6 });
  };
  if (document.readyState === 'complete') startForm(); else addEventListener('load', startForm);
  if (window.gsap && window.ScrollTrigger && !reduce) {
    window.ScrollTrigger.create({
      trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.8,
      onUpdate: (s) => { uni.uDisperse.value = s.progress; }
    });
  }

  /* ---------- loop ---------- */
  let visible = true;
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; }).observe(canvas);
  const clock = new T.Clock();
  (function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    const t = clock.getElapsedTime();
    uni.uTime.value = t;
    ptr.sx += ((ptr.x > 5 ? 0 : ptr.x) - ptr.sx) * 0.05;
    ptr.sy += ((ptr.y > 5 ? 0 : ptr.y) - ptr.sy) * 0.05;
    uni.uMouse.value.set(ptr.x, ptr.y);
    if (!dragging) { vel *= 0.94; yaw += vel; }
    group.rotation.y = yaw + ptr.sx * 0.55 + (reduce ? 0 : Math.sin(t * 0.15) * 0.12);
    group.rotation.x = -ptr.sy * 0.12;
    const th = 0.78, ph = 0.3, r = DIST;
    camera.position.set(r * Math.cos(ph) * Math.sin(th), 4.7 + r * Math.sin(ph), r * Math.cos(ph) * Math.cos(th));
    camera.lookAt(0, 4.7, 0);
    lineMat.opacity = Math.max(0, uni.uForm.value - 0.75) * 0.6 * (1 - uni.uDisperse.value);
    renderer.render(scene, camera);
  })();
})();
